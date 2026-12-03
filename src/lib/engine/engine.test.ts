import { describe, expect, it } from 'vitest';
import { loadAllPacks } from '../pack/load.ts';
import { grade, emptyResponse, isAnswered } from './grade.ts';
import { buildAttempt } from './select.ts';
import { answerLearn, currentItem, isFinished, isRoundOver, nextRound, startLearn, ROUND_SIZE } from './learn.ts';
import type { Variant } from './types.ts';

const pack = loadAllPacks().find((p) => p.id === "software-engineering")!;
const variant = (id: string) => pack.concepts.flatMap((c) => c.variants).find((v) => v.id === id)! as Variant;

describe('grade', () => {
  it('mcq', () => {
    expect(grade(variant('error-def'), { format: 'mcq', choice: 0 }).correct).toBe(true);
    expect(grade(variant('error-def'), { format: 'mcq', choice: 1 }).score).toBe(0);
  });
  it('typed ignores case, spaces and accepts alternatives', () => {
    expect(grade(variant('levels-id'), { format: 'typed', text: '  User  Acceptance Testing. ' }).correct).toBe(true);
    expect(grade(variant('levels-id'), { format: 'typed', text: 'UAT' }).correct).toBe(true);
    expect(grade(variant('levels-id'), { format: 'typed', text: 'system testing' }).correct).toBe(false);
  });
  it('tfgrid gives partial credit but is only correct when every row is right', () => {
    const g = grade(variant('qaqc-grid'), { format: 'tfgrid', picks: [0, 1, 0, 0] });
    expect(g.score).toBe(0.75);
    expect(g.correct).toBe(false);
    expect(g.parts).toEqual([true, true, true, false]);
  });
  it('multi penalises extra picks', () => {
    expect(grade(variant('box-multi'), { format: 'multi', choices: [0, 1] }).correct).toBe(true);
    expect(grade(variant('box-multi'), { format: 'multi', choices: [0, 2] }).score).toBe(0);
    expect(grade(variant('box-multi'), { format: 'multi', choices: [0] }).score).toBe(0.5);
  });
  it('dropdown, match, order', () => {
    expect(grade(variant('naming-dropdown'), { format: 'dropdown', picks: [0, 1, 0] }).score).toBeCloseTo(2 / 3);
    expect(grade(variant('box-match'), { format: 'match', placed: [0, 1, 2] }).correct).toBe(true);
    expect(grade(variant('levels-order'), { format: 'order', order: [0, 2, 1, 3] }).score).toBe(0.5);
  });
  it('diagram blanks give partial credit, and every blank exists in its diagram', () => {
    const bio = loadAllPacks().find((p) => p.id === 'biochem')!;
    const diagrams = bio.concepts.flatMap((c) => c.variants).filter((v) => v.format === 'diagram');
    expect(diagrams.length).toBeGreaterThan(0);
    const v = diagrams[0] as Extract<Variant, { format: 'diagram' }>;
    const right = v.blanks.map((b) => b.answer);
    expect(grade(v, { format: 'diagram', picks: right }).correct).toBe(true);
    const oneWrong = [...right];
    oneWrong[0] = (right[0] + 1) % v.blanks[0].options.length;
    const g = grade(v, { format: 'diagram', picks: oneWrong });
    expect(g.correct).toBe(false);
    expect(g.score).toBeCloseTo((v.blanks.length - 1) / v.blanks.length);
    expect(isAnswered(v, emptyResponse(v))).toBe(false);
    for (const d of diagrams) for (const b of (d as typeof v).blanks) expect(bio.diagrams[(d as typeof v).diagram]).toContain(`data-blank="${b.key}"`);
  });
  it('emptyResponse is not answered', () => {
    for (const v of pack.concepts.flatMap((c) => c.variants)) expect(isAnswered(v, emptyResponse(v))).toBe(false);
  });
});

describe('buildAttempt', () => {
  it('uses each concept at most once and caps at the concept count', () => {
    const items = buildAttempt(pack.concepts, 999, {});
    expect(items.length).toBe(pack.concepts.length);
    expect(new Set(items.map((i) => i.conceptId)).size).toBe(items.length);
  });
  it('covers every lesson before repeating one', () => {
    const items = buildAttempt(pack.concepts, 2, {});
    const lessons = items.map((i) => pack.concepts.find((c) => c.id === i.conceptId)!.lesson);
    expect(new Set(lessons).size).toBe(2);
  });
  it('prefers unseen variants', () => {
    const c = pack.concepts.find((x) => x.id === 'error')!;
    const items = buildAttempt([c], 1, { 'error-def': 5 });
    expect(items[0].variantId).toBe('error-id');
  });
});

describe('learn', () => {
  it('masters a concept after 2 correct answers on different variants', () => {
    const concepts = pack.concepts.filter((c) => c.id === 'error');
    let s = startLearn(concepts);
    const first = currentItem(s)!.variantId;
    s = answerLearn(s, true);
    expect(s.progress.error.status).toBe('familiar');
    s = nextRound(s, concepts);
    expect(currentItem(s)!.variantId).not.toBe(first);
    s = answerLearn(s, true);
    expect(s.progress.error.status).toBe('mastered');
    expect(isFinished(s)).toBe(true);
  });
  it('a miss makes it a retry with a different variant and resets the streak', () => {
    const concepts = pack.concepts.filter((c) => c.id === 'error');
    let s = startLearn(concepts);
    const missed = currentItem(s)!.variantId;
    s = answerLearn(s, false);
    expect(s.progress.error).toMatchObject({ status: 'retry', streak: 0 });
    s = nextRound(s, concepts);
    expect(currentItem(s)!.variantId).not.toBe(missed);
  });
  it('rounds hold at most ROUND_SIZE items with retries first', () => {
    let s = startLearn(pack.concepts);
    expect(s.items.length).toBe(Math.min(ROUND_SIZE, pack.concepts.length));
    const missedConcept = currentItem(s)!.conceptId;
    s = answerLearn(s, false);
    while (!isRoundOver(s)) s = answerLearn(s, true);
    s = nextRound(s, pack.concepts);
    expect(s.items[0].conceptId).toBe(missedConcept);
  });
  it('finishes when all concepts are mastered', () => {
    let s = startLearn(pack.concepts);
    for (let guard = 0; guard < 50 && !isFinished(s); guard++) {
      while (!isRoundOver(s)) s = answerLearn(s, true);
      if (!isFinished(s)) s = nextRound(s, pack.concepts);
    }
    expect(isFinished(s)).toBe(true);
  });
});

describe('fixes from the UI variants', () => {
  it('buildAttempt with no concepts returns nothing instead of looping', () => {
    expect(buildAttempt([], 5, {})).toEqual([]);
  });
  it('startingOrder is never already correct', async () => {
    const { startingOrder } = await import('./select.ts');
    for (let i = 0; i < 200; i++) {
      const o = startingOrder(3, `seed-${i}`);
      expect(o.every((v, j) => v === j)).toBe(false);
      expect([...o].sort()).toEqual([0, 1, 2]);
    }
  });
  it('storage reads changes made by another tab', async () => {
    const data = new Map<string, string>();
    (globalThis as any).localStorage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => data.set(k, v) };
    const s = await import('./storage.ts');
    s.savePracticeBest('p', 'l', 0.5);
    // another tab writes directly
    const other = JSON.parse(data.get('kabisado:v1')!);
    other.practiceBest['p/l'] = 0.9;
    data.set('kabisado:v1', JSON.stringify(other));
    expect(s.practiceBest('p', 'l')).toBe(0.9);
    delete (globalThis as any).localStorage;
  });
});
