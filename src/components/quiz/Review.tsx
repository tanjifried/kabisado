// Score-report rows: "your answer" against "correct answer", per part.
import type { Grade, Response, Variant } from '../../lib/engine/types.ts';
import { Html, Mark } from './Question.tsx';
import { SourceChip } from './SourceChip.tsx';

type Row = { part?: string; yours: string; correct: string; ok: boolean };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const NONE = '<span class="none">No answer</span>';

export function reviewRows(v: Variant, r: Response | null | undefined, g: Grade): Row[] {
  const resp = r && r.format === v.format ? r : null;
  switch (v.format) {
    case 'mcq': {
      const c = resp?.format === 'mcq' ? resp.choice : null;
      return [{ yours: c === null ? NONE : v.choicesHtml[c], correct: v.choicesHtml[v.answer], ok: g.correct }];
    }
    case 'multi': {
      const chosen = resp?.format === 'multi' ? resp.choices : [];
      return [{
        yours: chosen.length ? chosen.map((c) => `<span class="${v.answers.includes(c) ? 'y-ok' : 'y-bad'}">${v.choicesHtml[c]}</span>`).join('<br>') : NONE,
        correct: v.answers.map((a) => v.choicesHtml[a]).join('<br>'),
        ok: g.correct,
      }];
    }
    case 'typed': {
      const t = resp?.format === 'typed' ? resp.text.trim() : '';
      return [{ yours: t ? `<span class="mono">${esc(t)}</span>` : NONE, correct: v.answers.map((a) => `<span class="mono">${esc(a)}</span>`).join(' / '), ok: g.correct }];
    }
    case 'dropdown': {
      const picks = resp?.format === 'dropdown' ? resp.picks : [];
      return v.blanks.map((b, i) => ({
        part: `Blank ${i + 1}`,
        yours: picks[i] == null ? NONE : `<span class="mono">${esc(b.options[picks[i]!])}</span>`,
        correct: `<span class="mono">${esc(b.options[b.answer])}</span>`,
        ok: !!g.parts?.[i],
      }));
    }
    case 'tfgrid': {
      const picks = resp?.format === 'tfgrid' ? resp.picks : [];
      return v.rows.map((row, i) => ({
        part: row.statementHtml,
        yours: picks[i] == null ? NONE : esc(v.labels[picks[i]!]),
        correct: esc(v.labels[row.answer]),
        ok: !!g.parts?.[i],
      }));
    }
    case 'match': {
      const placed = resp?.format === 'match' ? resp.placed : [];
      return v.targets.map((t, i) => ({
        part: t.labelHtml,
        yours: placed[i] == null ? NONE : v.tilesHtml[placed[i]!],
        correct: v.tilesHtml[t.answer],
        ok: !!g.parts?.[i],
      }));
    }
    case 'diagram': {
      const picks = resp?.format === 'diagram' ? resp.picks : [];
      return v.blanks.map((b, i) => ({
        part: `Blank ${i + 1}`,
        yours: picks[i] == null ? NONE : esc(b.options[picks[i]!]),
        correct: esc(b.options[b.answer]),
        ok: !!g.parts?.[i],
      }));
    }
    case 'order': {
      const order = resp?.format === 'order' ? resp.order : [];
      return v.itemsHtml.map((h, i) => ({
        part: `Position ${i + 1}`,
        yours: order[i] == null ? NONE : v.itemsHtml[order[i]],
        correct: h,
        ok: !!g.parts?.[i],
      }));
    }
  }
}

export function ReviewTable({ v, r, g }: { v: Variant; r: Response | null | undefined; g: Grade }) {
  const rows = reviewRows(v, r, g);
  const parts = rows.some((x) => x.part);
  return (
    <div class="rv-table">
      <div class={`rv-row rv-h ${parts ? 'has-part' : ''}`} aria-hidden="true">
        {parts && <span>Item</span>}<span>Your answer</span><span>Correct answer</span>
      </div>
      {rows.map((row, i) => (
        <div class={`rv-row ${parts ? 'has-part' : ''} ${row.ok ? 'ok' : 'bad'}`} key={i}>
          {parts && <span class="rv-part"><Html html={row.part!} /></span>}
          <span class="rv-y"><span class="rv-k">Your answer</span><Mark ok={row.ok} /><Html html={row.yours} /></span>
          <span class="rv-c"><span class="rv-k">Correct</span><Html html={row.correct} /></span>
        </div>
      ))}
    </div>
  );
}

export function ReviewItem({ n, title, lesson, v, r, g, open }: { n: number; title: string; lesson: string; v: Variant; r: Response | null | undefined; g: Grade; open?: boolean }) {
  const kind = g.correct ? 'ok' : g.score > 0 ? 'part' : 'bad';
  return (
    <details class={`rv rv-${kind}`} open={open}>
      <summary>
        <span class="rv-n mono">{String(n).padStart(2, '0')}</span>
        <span class="rv-title"><b>{title}</b><small>{lesson}</small></span>
        <span class={`rv-score num s-${kind}`}>{Math.round(g.score * 100)}%</span>
      </summary>
      <div class="rv-body">
        <Html tag="p" class="rv-prompt" html={v.promptHtml} />
        {v.code && <pre class="code-block"><code>{v.code.text}</code></pre>}
        {v.format === 'dropdown' && <pre class={v.templateStyle === 'code' ? 'code-block' : 'rv-template'}><code>{v.segments.map((s, i) => <>{s}{i < v.blanks.length && <b class="blank-n">[{i + 1}]</b>}</>)}</code></pre>}
        <ReviewTable v={v} r={r} g={g} />
        <div class="rv-exp"><span class="label-sm">Explanation</span><Html tag="p" html={v.explanationHtml} /></div>
        {v.source && <p class="fb-src"><span class="hint">Source</span> <SourceChip link={v.source} /></p>}
      </div>
    </details>
  );
}
