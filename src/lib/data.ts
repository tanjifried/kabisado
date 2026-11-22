// Build-time pack access for this variant. Wraps the root loader with an
// explicit packs folder (see astro.config.mjs for why).
import { loadAllPacks } from './pack/load.ts';
import type { Pack } from './engine/types.ts';

let cache: Pack[] | null = null;
export function getPacks(): Pack[] {
  return (cache ??= loadAllPacks());
}
export function getPack(id: string): Pack {
  const p = getPacks().find((x) => x.id === id);
  if (!p) throw new Error(`No pack "${id}"`);
  return p;
}

/** Text colour (black or white) that reads on top of an accent fill. */
export function onAccent(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.05) ? '#ffffff' : '#0b0d10';
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Add ids to h2/h3 and wrap tables so they scroll inside the column. */
export function prepareLessonHtml(html: string): { html: string; toc: { id: string; text: string; level: number }[] } {
  const toc: { id: string; text: string; level: number }[] = [];
  const used = new Set<string>();
  const out = html
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, lvl: string, inner: string) => {
      let id = slugify(inner) || 'section';
      while (used.has(id)) id += '-x';
      used.add(id);
      const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
      toc.push({ id, text, level: Number(lvl) });
      return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
    })
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html: out, toc };
}
