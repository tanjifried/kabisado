// Client-facing data: what the build hands to the browser. Markdown is
// already rendered to HTML; source refs are already resolved to links.

export type VariantKind = 'definition' | 'situational' | 'identification' | 'application';
export type VariantFormat = 'mcq' | 'multi' | 'typed' | 'dropdown' | 'tfgrid' | 'match' | 'order' | 'diagram';

export interface SourceLink {
  kind: 'slides' | 'doc' | 'video';
  /** e.g. "Slide 4", "03:41", "Page 12" */
  label: string;
  sourceTitle: string;
  href?: string;
  /** Slide image URL, when the pack publishes slide images. */
  image?: string;
}

interface VariantBase {
  id: string;
  conceptId: string;
  kind: VariantKind;
  promptHtml: string;
  code?: { lang: string; text: string };
  explanationHtml: string;
  source: SourceLink | null;
}

export type Variant = VariantBase &
  (
    | { format: 'mcq'; choicesHtml: string[]; answer: number }
    | { format: 'multi'; choicesHtml: string[]; answers: number[] }
    | { format: 'typed'; answers: string[] }
    | {
        format: 'dropdown';
        /** Raw template pieces between blanks: segments.length === blanks.length + 1 */
        segments: string[];
        templateStyle: 'code' | 'text';
        blanks: { options: string[]; answer: number }[];
      }
    | { format: 'tfgrid'; labels: [string, string]; rows: { statementHtml: string; answer: 0 | 1 }[] }
    | { format: 'match'; tilesHtml: string[]; targets: { labelHtml: string; answer: number }[] }
    | { format: 'order'; itemsHtml: string[] }
    /** Label-the-diagram: `diagram` keys into Pack.diagrams; each blank hides the <g data-blank=key> label. */
    | { format: 'diagram'; diagram: string; blanks: { key: string; options: string[]; answer: number }[] }
  );

export interface Concept {
  id: string;
  title: string;
  lesson: string;
  source: SourceLink | null;
  variants: Variant[];
}

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  /** Rendered lesson body. Source refs are <a class="src-ref"> elements carrying data-src-* attributes. */
  html: string;
  conceptIds: string[];
  /** Flowcharts from maps/<slug>.yaml (raw; laid out at build time by the lesson page). */
  maps: import('../pack/schema.ts').LessonMap[];
}

export interface Pack {
  id: string;
  title: string;
  description: string;
  accent: string;
  lessons: Lesson[];
  concepts: Concept[];
  /** SVG markup of each diagram in diagrams/<id>.svg, by id. */
  diagrams: Record<string, string>;
}

/** A learner's answer. The shape depends on the variant format. */
export type Response =
  | { format: 'mcq'; choice: number | null }
  | { format: 'multi'; choices: number[] }
  | { format: 'typed'; text: string }
  | { format: 'dropdown'; picks: (number | null)[] }
  | { format: 'tfgrid'; picks: (0 | 1 | null)[] }
  /** placed[t] = tile index placed on target t */
  | { format: 'match'; placed: (number | null)[] }
  /** order = indices into the shown (shuffled) items, top to bottom, mapped back to original indices */
  | { format: 'order'; order: number[] }
  /** picks[i] = option index chosen for blank i */
  | { format: 'diagram'; picks: (number | null)[] };

export interface Grade {
  /** 0..1, partial credit for multi-part formats. */
  score: number;
  /** True only when every part is right. Learn mode uses this. */
  correct: boolean;
  /** Per-part correctness where the format has parts (rows, blanks, targets, positions, choices). */
  parts?: boolean[];
}
