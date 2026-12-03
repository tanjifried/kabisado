// Build-time loader: reads packs/<id>/, validates them, renders Markdown and
// resolves source refs into links. Used by Astro pages and scripts/check-packs.ts.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { marked } from 'marked';
import { LessonFrontmatterSchema, MapFileSchema, PackSchema, QuestionFileSchema, type ConceptInput, type PackManifest, type Source } from './schema.ts';
import { prepareLessonHtml } from './html.ts';
import type { LessonMap } from './schema.ts';
import type { Concept, Lesson, Pack, SourceLink, Variant } from '../engine/types.ts';

/**
 * The packs folder: the nearest `packs/` with a pack in it, searching up from
 * the working directory. (Not import.meta.dirname: after bundling that points
 * into the build output.)
 */
function findPacksRoot(): string {
  let dir = process.cwd();
  for (;;) {
    const candidate = join(dir, 'packs');
    if (existsSync(candidate) && readdirSync(candidate).some((d) => existsSync(join(candidate, d, 'pack.yaml')))) return candidate;
    const parent = dirname(dir);
    if (parent === dir) throw new PackError(`No packs/ folder found above ${process.cwd()}`);
    dir = parent;
  }
}
const BASE = '/kabisado/';

export class PackError extends Error {}

const pad2 = (n: number) => String(n).padStart(2, '0');

function toSeconds(loc: string): number | null {
  const parts = loc.split(':').map(Number);
  if (parts.length < 2 || parts.some((p) => !Number.isFinite(p))) return null;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

export function resolveRef(pack: PackManifest, ref: string, where: string, errors: string[]): SourceLink | null {
  const [sourceId, loc] = ref.split('#');
  const src: Source | undefined = pack.sources.find((s) => s.id === sourceId);
  if (!src || !loc) {
    errors.push(`${where}: source ref "${ref}" does not match a source in pack.yaml`);
    return null;
  }
  const base = { kind: src.kind, sourceTitle: src.title } as const;
  if (src.kind === 'slides') {
    const n = Number(loc);
    if (!Number.isInteger(n) || n < 1) {
      errors.push(`${where}: slide ref "${ref}" needs a slide number`);
      return null;
    }
    return {
      ...base,
      label: `Slide ${n}`,
      href: src.url ? `${src.url}#page=${n}` : undefined,
      image: src.images ? `${BASE}packs/${pack.id}/${src.images}/slide-${pad2(n)}.jpg` : undefined,
    };
  }
  if (src.kind === 'video') {
    const secs = toSeconds(loc);
    if (secs === null) {
      errors.push(`${where}: video ref "${ref}" needs a timestamp like 03:41`);
      return null;
    }
    const href = src.url ? `${src.url}${src.url.includes('?') ? '&' : '?'}t=${secs}` : undefined;
    return { ...base, label: loc, href };
  }
  const page = /^\d+$/.test(loc) ? Number(loc) : null;
  return { ...base, label: page ? `Page ${page}` : loc, href: src.url ? (page ? `${src.url}#page=${page}` : src.url) : undefined };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function refAnchor(link: SourceLink): string {
  const attrs = [
    `class="src-ref"`,
    `data-src-kind="${link.kind}"`,
    `data-src-title="${esc(link.sourceTitle)}"`,
    link.image ? `data-src-image="${esc(link.image)}"` : '',
    link.href ? `href="${esc(link.href)}" target="_blank" rel="noopener"` : '',
  ].filter(Boolean);
  return `<a ${attrs.join(' ')}>${esc(link.label)}</a>`;
}

const inline = (md: string) => marked.parseInline(md, { async: false }) as string;
const block = (md: string) => marked.parse(md, { async: false }) as string;

function splitFrontmatter(raw: string, where: string): { data: unknown; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new PackError(`${where}: missing --- frontmatter ---`);
  return { data: parseYaml(m[1]), body: m[2] };
}

function zodErrors(where: string, issues: { path: PropertyKey[]; message: string }[]): string[] {
  return issues.map((i) => `${where}: ${i.path.join('.') || '(root)'}: ${i.message}`);
}

function buildVariant(pack: PackManifest, concept: ConceptInput, v: ConceptInput['variants'][number], where: string, errors: string[], diagrams: Record<string, string>): Variant | null {
  const w = `${where} > ${v.id}`;
  const base = {
    id: v.id,
    conceptId: concept.id,
    kind: v.kind,
    promptHtml: inline(v.prompt),
    code: v.code,
    explanationHtml: inline(v.explanation),
    source: resolveRef(pack, v.source ?? concept.source, w, errors),
  };
  const inRange = (i: number, len: number, what: string) => {
    if (i >= len) errors.push(`${w}: ${what} index ${i} is out of range (only ${len})`);
  };
  switch (v.format) {
    case 'mcq':
      inRange(v.answer, v.choices.length, 'answer');
      return { ...base, format: 'mcq', choicesHtml: v.choices.map(inline), answer: v.answer };
    case 'multi':
      v.answers.forEach((a) => inRange(a, v.choices.length, 'answers'));
      if (new Set(v.answers).size !== v.answers.length) errors.push(`${w}: duplicate answers`);
      return { ...base, format: 'multi', choicesHtml: v.choices.map(inline), answers: v.answers };
    case 'typed':
      return { ...base, format: 'typed', answers: v.answers };
    case 'dropdown': {
      const segments = v.template.split(/\{\{\d+\}\}/);
      const nums = [...v.template.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1]));
      if (nums.length !== v.blanks.length || nums.some((n, i) => n !== i)) errors.push(`${w}: template must use {{0}}..{{${v.blanks.length - 1}}} once each, in order`);
      v.blanks.forEach((b, i) => inRange(b.answer, b.options.length, `blank ${i} answer`));
      return { ...base, format: 'dropdown', segments, templateStyle: v.templateStyle, blanks: v.blanks };
    }
    case 'tfgrid':
      return { ...base, format: 'tfgrid', labels: v.labels, rows: v.rows.map((r) => ({ statementHtml: inline(r.statement), answer: r.answer })) };
    case 'match':
      v.targets.forEach((t) => inRange(t.answer, v.tiles.length, 'target answer'));
      return { ...base, format: 'match', tilesHtml: v.tiles.map(inline), targets: v.targets.map((t) => ({ labelHtml: inline(t.label), answer: t.answer })) };
    case 'order':
      return { ...base, format: 'order', itemsHtml: v.items.map(inline) };
    case 'diagram': {
      const svg = diagrams[v.diagram];
      if (!svg) errors.push(`${w}: no diagram "${v.diagram}" (expected diagrams/${v.diagram}.svg)`);
      const keys = new Set<string>();
      v.blanks.forEach((b, i) => {
        inRange(b.answer, b.options.length, `blank ${i} answer`);
        if (keys.has(b.key)) errors.push(`${w}: blank "${b.key}" is used twice`);
        keys.add(b.key);
        if (svg && !svg.includes(`data-blank="${b.key}"`)) errors.push(`${w}: diagram "${v.diagram}" has no data-blank="${b.key}" label`);
        if (new Set(b.options).size !== b.options.length) errors.push(`${w}: blank "${b.key}" has duplicate options`);
      });
      return { ...base, format: 'diagram', diagram: v.diagram, blanks: v.blanks };
    }
  }
}

/** Read and check a lesson's optional flowchart file. */
function loadMaps(path: string, lessonHtml: string, errors: string[]): LessonMap[] {
  if (!existsSync(path)) return [];
  const parsed = MapFileSchema.safeParse(parseYaml(readFileSync(path, 'utf8')));
  if (!parsed.success) { errors.push(...zodErrors(path, parsed.error.issues)); return []; }
  const sections = new Set(prepareLessonHtml(lessonHtml).toc.map((t) => t.id));
  const mapIds = new Set<string>();
  for (const m of parsed.data.maps) {
    const w = `${path} > ${m.id}`;
    if (mapIds.has(m.id)) errors.push(`${w}: duplicate map id`);
    mapIds.add(m.id);
    const nodes = new Set<string>();
    const groups = new Set(m.groups.map((g) => g.id));
    for (const n of m.nodes) {
      if (nodes.has(n.id)) errors.push(`${w} > ${n.id}: duplicate node id`);
      nodes.add(n.id);
      if (n.group && !groups.has(n.group)) errors.push(`${w} > ${n.id}: unknown group "${n.group}"`);
      if (n.section && !sections.has(n.section)) errors.push(`${w} > ${n.id}: section "${n.section}" is not a heading id in the lesson (have: ${[...sections].join(', ')})`);
    }
    for (const e of m.edges) {
      if (!nodes.has(e.from) || !nodes.has(e.to)) errors.push(`${w}: edge ${e.from} -> ${e.to} uses an unknown node`);
    }
  }
  return parsed.data.maps;
}

export function loadPack(dir: string): { pack: Pack | null; errors: string[] } {
  const errors: string[] = [];
  const manifestPath = join(dir, 'pack.yaml');
  const parsed = PackSchema.safeParse(parseYaml(readFileSync(manifestPath, 'utf8')));
  if (!parsed.success) return { pack: null, errors: zodErrors(manifestPath, parsed.error.issues) };
  const manifest = parsed.data;

  // Diagrams: diagrams/<id>.svg, used by "diagram" questions and [[diagram:<id>]] in lessons.
  const diagrams: Record<string, string> = {};
  const diagramDir = join(dir, 'diagrams');
  if (existsSync(diagramDir)) {
    for (const f of readdirSync(diagramDir).filter((n) => n.endsWith('.svg')).sort()) {
      const svg = readFileSync(join(diagramDir, f), 'utf8').trim();
      if (!/^<svg[\s>]/.test(svg) || /<script|\son\w+=/i.test(svg)) errors.push(`${join(diagramDir, f)}: must be a plain <svg> with no scripts or event handlers`);
      diagrams[f.slice(0, -4)] = svg;
    }
  }

  const lessons: Lesson[] = [];
  const concepts: Concept[] = [];
  const seenConcepts = new Set<string>();
  const seenVariants = new Set<string>();

  for (const slug of manifest.lessons) {
    const lessonPath = join(dir, 'lessons', `${slug}.md`);
    const questionsPath = join(dir, 'questions', `${slug}.yaml`);
    if (!existsSync(lessonPath)) { errors.push(`${lessonPath}: missing lesson file`); continue; }
    if (!existsSync(questionsPath)) { errors.push(`${questionsPath}: missing questions file`); continue; }

    const { data, body } = splitFrontmatter(readFileSync(lessonPath, 'utf8'), lessonPath);
    const fm = LessonFrontmatterSchema.safeParse(data);
    if (!fm.success) { errors.push(...zodErrors(lessonPath, fm.error.issues)); continue; }
    const withRefs = body.replace(/\[\[src:([^\]]+)\]\]/g, (_, ref: string) => {
      const link = resolveRef(manifest, ref.trim(), lessonPath, errors);
      return link ? refAnchor(link) : '';
    });

    const q = QuestionFileSchema.safeParse(parseYaml(readFileSync(questionsPath, 'utf8')));
    if (!q.success) { errors.push(...zodErrors(questionsPath, q.error.issues)); continue; }

    const conceptIds: string[] = [];
    for (const c of q.data.concepts) {
      const where = `${questionsPath} > ${c.id}`;
      if (seenConcepts.has(c.id)) errors.push(`${where}: duplicate concept id`);
      seenConcepts.add(c.id);
      const variants: Variant[] = [];
      for (const v of c.variants) {
        if (seenVariants.has(v.id)) errors.push(`${where} > ${v.id}: duplicate variant id`);
        seenVariants.add(v.id);
        const built = buildVariant(manifest, c, v, where, errors, diagrams);
        if (built) variants.push(built);
      }
      concepts.push({ id: c.id, title: c.title, lesson: slug, source: resolveRef(manifest, c.source, where, errors), variants });
      conceptIds.push(c.id);
    }
    const html = block(withRefs).replace(/(?:<p>)?\[\[diagram:([a-z0-9-]+)\]\](?:<\/p>)?/g, (_, d: string) => {
      if (!diagrams[d]) { errors.push(`${lessonPath}: no diagram "${d}"`); return ''; }
      return `<figure class="sheet-fig">${diagrams[d]}</figure>`;
    });
    const maps = loadMaps(join(dir, 'maps', `${slug}.yaml`), html, errors);
    lessons.push({ slug, title: fm.data.title, summary: fm.data.summary, html, conceptIds, maps });
  }

  const pack: Pack = { id: manifest.id, title: manifest.title, description: manifest.description, accent: manifest.accent, lessons, concepts, diagrams };
  return { pack: errors.length ? null : pack, errors };
}

export function packDirs(root = findPacksRoot()): string[] {
  if (!existsSync(root)) throw new PackError(`Packs folder ${root} does not exist`);
  return readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(root, d.name, 'pack.yaml')))
    .map((d) => join(root, d.name));
}

/** All packs, or throw with every error found. */
export function loadAllPacks(root = findPacksRoot()): Pack[] {
  const packs: Pack[] = [];
  const errors: string[] = [];
  for (const dir of packDirs(root)) {
    const r = loadPack(dir);
    errors.push(...r.errors);
    if (r.pack) packs.push(r.pack);
  }
  if (errors.length) throw new PackError(`Pack errors:\n- ${errors.join('\n- ')}`);
  if (!packs.length) throw new PackError(`No packs found in ${root}`);
  return packs;
}
