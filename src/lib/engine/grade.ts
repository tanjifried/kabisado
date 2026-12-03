import type { Grade, Response, Variant } from './types.ts';

export function normalizeTyped(s: string): string {
  return s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/^[\s"'`]+|[\s"'`.!?,;:]+$/g, '')
    .trim();
}

function fromParts(parts: boolean[]): Grade {
  const hits = parts.filter(Boolean).length;
  const score = parts.length ? hits / parts.length : 0;
  return { score, correct: hits === parts.length && parts.length > 0, parts };
}

/** An empty response for a variant, ready for the UI to fill in. */
export function emptyResponse(v: Variant): Response {
  switch (v.format) {
    case 'mcq': return { format: 'mcq', choice: null };
    case 'multi': return { format: 'multi', choices: [] };
    case 'typed': return { format: 'typed', text: '' };
    case 'dropdown': return { format: 'dropdown', picks: v.blanks.map(() => null) };
    case 'tfgrid': return { format: 'tfgrid', picks: v.rows.map(() => null) };
    case 'match': return { format: 'match', placed: v.targets.map(() => null) };
    case 'order': return { format: 'order', order: [] };
    case 'diagram': return { format: 'diagram', picks: v.blanks.map(() => null) };
  }
}

/** Whether the learner has given enough of an answer to submit. */
export function isAnswered(v: Variant, r: Response | undefined): boolean {
  if (!r || r.format !== v.format) return false;
  switch (r.format) {
    case 'mcq': return r.choice !== null;
    case 'multi': return v.format === 'multi' && r.choices.length === v.answers.length;
    case 'typed': return r.text.trim().length > 0;
    case 'dropdown': return r.picks.every((p) => p !== null);
    case 'tfgrid': return r.picks.every((p) => p !== null);
    case 'match': return r.placed.every((p) => p !== null);
    case 'order': return v.format === 'order' && r.order.length === v.itemsHtml.length;
    case 'diagram': return r.picks.every((p) => p !== null);
  }
}

export function grade(v: Variant, r: Response | undefined): Grade {
  if (!r || r.format !== v.format) return { score: 0, correct: false };
  switch (v.format) {
    case 'mcq': {
      const ok = (r as Extract<Response, { format: 'mcq' }>).choice === v.answer;
      return { score: ok ? 1 : 0, correct: ok };
    }
    case 'typed': {
      const given = normalizeTyped((r as Extract<Response, { format: 'typed' }>).text);
      const ok = given.length > 0 && v.answers.some((a) => normalizeTyped(a) === given);
      return { score: ok ? 1 : 0, correct: ok };
    }
    case 'multi': {
      const chosen = new Set((r as Extract<Response, { format: 'multi' }>).choices);
      // One part per correct answer; each wrong pick cancels one hit.
      const hits = v.answers.filter((a) => chosen.has(a)).length;
      const extras = [...chosen].filter((c) => !v.answers.includes(c)).length;
      const score = Math.max(0, (hits - extras) / v.answers.length);
      return { score, correct: hits === v.answers.length && extras === 0, parts: v.answers.map((a) => chosen.has(a)) };
    }
    case 'dropdown': {
      const picks = (r as Extract<Response, { format: 'dropdown' }>).picks;
      return fromParts(v.blanks.map((b, i) => picks[i] === b.answer));
    }
    case 'tfgrid': {
      const picks = (r as Extract<Response, { format: 'tfgrid' }>).picks;
      return fromParts(v.rows.map((row, i) => picks[i] === row.answer));
    }
    case 'match': {
      const placed = (r as Extract<Response, { format: 'match' }>).placed;
      return fromParts(v.targets.map((t, i) => placed[i] === t.answer));
    }
    case 'order': {
      const order = (r as Extract<Response, { format: 'order' }>).order;
      return fromParts(v.itemsHtml.map((_, i) => order[i] === i));
    }
    case 'diagram': {
      const picks = (r as Extract<Response, { format: 'diagram' }>).picks;
      return fromParts(v.blanks.map((b, i) => picks[i] === b.answer));
    }
  }
}
