import type { Concept, Variant } from './types.ts';

export type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** How many times the learner has seen each variant (variant id -> count). */
export type SeenCounts = Record<string, number>;

/**
 * Pick one variant of a concept, preferring the least-seen ones and never
 * `avoid` (e.g. the variant just answered) when another exists.
 */
export function pickVariant(concept: Concept, seen: SeenCounts, avoid: string[] = [], rng: Rng = Math.random): Variant {
  const pool = concept.variants.filter((v) => !avoid.includes(v.id));
  const candidates = pool.length ? pool : concept.variants;
  const least = Math.min(...candidates.map((v) => seen[v.id] ?? 0));
  const best = candidates.filter((v) => (seen[v.id] ?? 0) === least);
  return best[Math.floor(rng() * best.length)];
}

export interface QuizItem {
  conceptId: string;
  variantId: string;
}

/**
 * Build a Practice or Exam attempt: one variant per concept, so a concept never
 * appears twice. `count` is capped at the number of concepts. Concepts are
 * spread across lessons before any lesson repeats.
 */
export function buildAttempt(concepts: Concept[], count: number, seen: SeenCounts, rng: Rng = Math.random): QuizItem[] {
  if (!concepts.length) return [];
  const n = Math.max(1, Math.min(count, concepts.length));
  // Round-robin across lessons so a short exam still covers every lesson.
  const byLesson = new Map<string, Concept[]>();
  for (const c of shuffle(concepts, rng)) {
    const list = byLesson.get(c.lesson) ?? [];
    list.push(c);
    byLesson.set(c.lesson, list);
  }
  const queues = shuffle([...byLesson.values()], rng);
  const chosen: Concept[] = [];
  while (chosen.length < n) {
    for (const q of queues) {
      const c = q.shift();
      if (c && chosen.length < n) chosen.push(c);
    }
  }
  return shuffle(chosen, rng).map((c) => ({ conceptId: c.id, variantId: pickVariant(c, seen, [], rng).id }));
}

export function findVariant(concepts: Concept[], item: QuizItem): { concept: Concept; variant: Variant } {
  const concept = concepts.find((c) => c.id === item.conceptId);
  const variant = concept?.variants.find((v) => v.id === item.variantId);
  if (!concept || !variant) throw new Error(`Unknown quiz item ${item.conceptId}/${item.variantId}`);
  return { concept, variant };
}

/** Display order for choices/tiles/items so answer positions are not memorised. Stable per seed. */
export function displayOrder(length: number, seed: string): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rng = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  return shuffle([...Array(length).keys()], rng);
}

/**
 * Starting arrangement for an `order` question (original item indices, top to
 * bottom). Never already correct, so the learner has to actually order it.
 */
export function startingOrder(length: number, seed: string): number[] {
  const order = displayOrder(length, seed);
  return order.every((v, i) => v === i) ? [...order.slice(1), order[0]] : order;
}
