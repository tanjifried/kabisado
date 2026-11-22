// Learn mode: master concepts, not single questions.
//
// - A concept is mastered after 2 correct answers in a row on DIFFERENT variants.
// - A wrong answer resets the streak and makes the concept a Retry; the retry
//   always uses a different variant than the one just missed.
// - Only fully correct answers count (no partial credit in Learn).
// - Work happens in Rounds of up to ROUND_SIZE: retries first, then familiar
//   concepts, then new ones.
import type { Concept } from './types.ts';
import { pickVariant, shuffle, type QuizItem, type Rng, type SeenCounts } from './select.ts';

export const ROUND_SIZE = 7;
export const MASTERY_STREAK = 2;

export type ConceptStatus = 'new' | 'familiar' | 'retry' | 'mastered';

export interface ConceptProgress {
  status: ConceptStatus;
  /** Consecutive correct answers, each on a different variant. */
  streak: number;
  /** Variants that make up the current streak. */
  streakVariants: string[];
  /** Last variant shown, to avoid repeating it next time. */
  lastVariant?: string;
}

export interface RoundResult extends QuizItem {
  correct: boolean;
}

export interface LearnState {
  conceptIds: string[];
  progress: Record<string, ConceptProgress>;
  round: number;
  items: QuizItem[];
  index: number;
  results: RoundResult[];
  /** Variant id -> times seen in this session. */
  seen: SeenCounts;
}

export function startLearn(concepts: Concept[], prior: Record<string, ConceptProgress> = {}, rng: Rng = Math.random): LearnState {
  const progress: Record<string, ConceptProgress> = {};
  for (const c of concepts) progress[c.id] = prior[c.id] ?? { status: 'new', streak: 0, streakVariants: [] };
  const state: LearnState = { conceptIds: concepts.map((c) => c.id), progress, round: 0, items: [], index: 0, results: [], seen: {} };
  return nextRound(state, concepts, rng);
}

/**
 * Learn again on a scope that is already fully mastered: everything starts as
 * new, but the stored mastery is only replaced as the new session progresses.
 */
export function startReview(concepts: Concept[], rng: Rng = Math.random): LearnState {
  return startLearn(concepts, {}, rng);
}

export function isFinished(state: LearnState): boolean {
  return state.conceptIds.every((id) => state.progress[id].status === 'mastered');
}

export function isRoundOver(state: LearnState): boolean {
  return state.index >= state.items.length;
}

export function currentItem(state: LearnState): QuizItem | null {
  return state.items[state.index] ?? null;
}

/** Compose the next round. Call when the current round is over. */
export function nextRound(state: LearnState, concepts: Concept[], rng: Rng = Math.random): LearnState {
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const of = (s: ConceptStatus) => shuffle(state.conceptIds.filter((id) => state.progress[id].status === s), rng);
  const order = [...of('retry'), ...of('familiar'), ...of('new')].slice(0, ROUND_SIZE);
  const items = order.map((id) => {
    const p = state.progress[id];
    const avoid = [...p.streakVariants, ...(p.lastVariant ? [p.lastVariant] : [])];
    return { conceptId: id, variantId: pickVariant(byId.get(id)!, state.seen, avoid, rng).id };
  });
  return { ...state, round: state.round + 1, items, index: 0, results: [] };
}

/** Record the answer to the current item and advance. */
export function answerLearn(state: LearnState, correct: boolean): LearnState {
  const item = currentItem(state);
  if (!item) return state;
  const prev = state.progress[item.conceptId];
  let next: ConceptProgress;
  if (correct) {
    const streakVariants = prev.streakVariants.includes(item.variantId) ? prev.streakVariants : [...prev.streakVariants, item.variantId];
    const streak = streakVariants.length;
    next = { status: streak >= MASTERY_STREAK ? 'mastered' : 'familiar', streak, streakVariants, lastVariant: item.variantId };
  } else {
    next = { status: 'retry', streak: 0, streakVariants: [], lastVariant: item.variantId };
  }
  return {
    ...state,
    progress: { ...state.progress, [item.conceptId]: next },
    seen: { ...state.seen, [item.variantId]: (state.seen[item.variantId] ?? 0) + 1 },
    results: [...state.results, { ...item, correct }],
    index: state.index + 1,
  };
}

export function learnCounts(state: LearnState): Record<ConceptStatus, number> {
  const counts: Record<ConceptStatus, number> = { new: 0, familiar: 0, retry: 0, mastered: 0 };
  for (const id of state.conceptIds) counts[state.progress[id].status]++;
  return counts;
}
