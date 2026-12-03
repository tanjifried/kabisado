// The pack format. One source of truth for authors (via check-packs), the
// build-time loader, and the client engine. See docs/pack-format.md.
import { z } from 'zod';

const id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'ids are lowercase-kebab-case');

export const SourceSchema = z.object({
  id,
  kind: z.enum(['slides', 'doc', 'video']),
  title: z.string().min(1),
  /** Public link: a PDF (slides/doc) or the YouTube watch URL (video). */
  url: z.string().url().optional(),
  /** Folder under public/packs/<pack-id>/ holding slide-NN.jpg images, if published. */
  images: z.string().optional(),
});
export type Source = z.infer<typeof SourceSchema>;

export const PackSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().min(1),
  /** Accent colour for this subject, as a hex value. */
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  sources: z.array(SourceSchema).min(1),
  /** Lesson slugs in teaching order; each has lessons/<slug>.md and questions/<slug>.yaml. */
  lessons: z.array(id).min(1),
});
export type PackManifest = z.infer<typeof PackSchema>;

export const LessonFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
});

const text = z.string().min(1);
/** A source reference such as "testing-slides#4" (slide 4) or "automata-video#03:41". */
const sourceRef = z.string().regex(/^[a-z0-9-]+#.+$/, 'source refs look like "<source-id>#<location>"');

const common = {
  id,
  prompt: text,
  /** Optional code block shown under the prompt. */
  code: z.object({ lang: z.string().default('text'), text }).optional(),
  explanation: text,
  source: sourceRef.optional(),
};

const Mcq = z.object({ format: z.literal('mcq'), choices: z.array(text).min(2), answer: z.number().int().min(0) });
const Multi = z.object({ format: z.literal('multi'), choices: z.array(text).min(3), answers: z.array(z.number().int().min(0)).min(2) });
const Typed = z.object({ format: z.literal('typed'), answers: z.array(text).min(1) });
const Dropdown = z.object({
  format: z.literal('dropdown'),
  /** Text or code with blanks written as {{0}}, {{1}}, ... */
  template: text,
  /** "code" renders the template as a monospace block; "text" as a sentence. */
  templateStyle: z.enum(['code', 'text']).default('text'),
  blanks: z.array(z.object({ options: z.array(text).min(2), answer: z.number().int().min(0) })).min(1),
});
const TfGrid = z.object({
  format: z.literal('tfgrid'),
  labels: z.tuple([text, text]).default(['True', 'False']),
  /** answer is the index into labels (0 = first label). */
  rows: z.array(z.object({ statement: text, answer: z.union([z.literal(0), z.literal(1)]) })).min(2),
});
const Match = z.object({
  format: z.literal('match'),
  /** Tiles to drag (or tap) into targets. Extra tiles act as distractors. */
  tiles: z.array(text).min(2),
  targets: z.array(z.object({ label: text, answer: z.number().int().min(0) })).min(2),
});
const Order = z.object({
  format: z.literal('order'),
  /** Items in the CORRECT order; the UI shuffles them. */
  items: z.array(text).min(3),
});

const Diagram = z.object({
  format: z.literal('diagram'),
  /** A sheet in diagrams/<id>.svg. Labels that can be blanked are <g data-blank="key"> groups. */
  diagram: id,
  /** Each blank hides one labelled group and asks for it from options. */
  blanks: z.array(z.object({ key: z.string().min(1), options: z.array(text).min(2), answer: z.number().int().min(0) })).min(1),
});

const application = { kind: z.literal('application') };

export const VariantSchema = z.union([
  // definition and situational are always single-answer multiple choice
  Mcq.extend(common).extend({ kind: z.enum(['definition', 'situational']) }),
  // identification is always a typed answer
  Typed.extend(common).extend({ kind: z.literal('identification') }),
  // application uses any Pearson-style format
  Mcq.extend(common).extend(application),
  Multi.extend(common).extend(application),
  Typed.extend(common).extend(application),
  Dropdown.extend(common).extend(application),
  TfGrid.extend(common).extend(application),
  Match.extend(common).extend(application),
  Order.extend(common).extend(application),
  Diagram.extend(common).extend(application),
]);
export type Variant = z.infer<typeof VariantSchema>;
export type VariantKind = Variant['kind'];
export type VariantFormat = Variant['format'];

export const ConceptSchema = z.object({
  id,
  /** Short name of the thing to know, e.g. "Black-box testing". */
  title: text,
  source: sourceRef,
  variants: z.array(VariantSchema).min(2, 'every concept needs at least 2 variants'),
});
export type ConceptInput = z.infer<typeof ConceptSchema>;

export const QuestionFileSchema = z.object({ concepts: z.array(ConceptSchema).min(1) });

// Flowcharts ("maps"): optional packs/<id>/maps/<lesson-slug>.yaml.
// Each node can point at a lesson heading, whose text opens beside the map.
const MapNodeSchema = z.object({
  id,
  /** Box text. Keep it short: a name, a molecule, a step. */
  label: text,
  /** Styling only: step (default), process, molecule, enzyme, test, result, note. */
  kind: z.enum(['step', 'process', 'molecule', 'enzyme', 'test', 'result', 'note']).default('step'),
  /** Id of an h2/h3 in the lesson (the heading text, slugified). Tapping the node shows that section. */
  section: z.string().optional(),
  /** Id of a group box this node sits in. */
  group: id.optional(),
});
const MapEdgeSchema = z.object({
  from: id,
  to: id,
  /** Short arrow text, e.g. an enzyme or "+ NADPH". */
  label: z.string().optional(),
  style: z.enum(['solid', 'dashed']).default('solid'),
});
export const MapSchema = z.object({
  id,
  title: text,
  /** One line under the title. */
  summary: z.string().optional(),
  direction: z.enum(['down', 'right']).default('down'),
  groups: z.array(z.object({ id, label: text })).default([]),
  nodes: z.array(MapNodeSchema).min(2),
  edges: z.array(MapEdgeSchema).min(1),
});
export type LessonMap = z.infer<typeof MapSchema>;
export const MapFileSchema = z.object({ maps: z.array(MapSchema).min(1) });
