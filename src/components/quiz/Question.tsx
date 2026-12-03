import { useRef, useState } from 'preact/hooks';
import type { Grade, Response, Variant } from '../../lib/engine/types.ts';
import { emptyResponse } from '../../lib/engine/grade.ts';
import { displayOrder } from '../../lib/engine/select.ts';
import { clickSuppressed, pressDrag } from './drag.ts';
import { SourceChip } from './SourceChip.tsx';
import { DiagramQuestion } from './Diagram.tsx';

type R<F extends Response['format']> = Extract<Response, { format: F }>;
type V<F extends Variant['format']> = Extract<Variant, { format: F }>;

/** Shuffled order for an order question; never starts already solved. */
export function initialOrder(n: number, seed: string): number[] {
  const o = displayOrder(n, `${seed}:order`);
  if (o.every((x, i) => x === i)) o.push(o.shift()!);
  return o;
}

/** What the UI shows when nothing has been answered yet. */
export function effectiveResponse(v: Variant, r: Response | null | undefined, seed: string): Response {
  if (r && r.format === v.format) return r;
  if (v.format === 'order') return { format: 'order', order: initialOrder(v.itemsHtml.length, seed) };
  return emptyResponse(v);
}

/** Display order of choices for mcq/multi, shared with the keyboard handler. */
export const choiceOrder = (v: Variant, seed: string) =>
  v.format === 'mcq' || v.format === 'multi' ? displayOrder(v.choicesHtml.length, `${seed}:choices`) : [];

export const Html = ({ html, class: cls, tag = 'span' }: { html: string; class?: string; tag?: 'span' | 'div' | 'p' }) => {
  const T = tag as 'span';
  return <T class={cls} dangerouslySetInnerHTML={{ __html: html }} />;
};

const Tick = () => <svg class="mk" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.2" /></svg>;
const Cross = () => <svg class="mk" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.2" /></svg>;
export const Mark = ({ ok }: { ok: boolean }) => (ok ? <span class="mark ok"><Tick /><span class="sr-only">correct</span></span> : <span class="mark bad"><Cross /><span class="sr-only">incorrect</span></span>);

interface Props {
  variant: Variant;
  seed: string;
  response: Response | null | undefined;
  onChange: (r: Response) => void;
  /** Show marking and lock the answer. */
  checked: boolean;
  grade?: Grade;
  number: number;
  conceptTitle?: string;
}

export function Question(p: Props) {
  const { variant: v } = p;
  const r = effectiveResponse(v, p.response, p.seed);
  const promptId = `q-${v.id}`;
  return (
    <div class="q" data-format={v.format} data-variant={v.id}>
      <div class="q-meta">
        <span class="q-num mono">Q{String(p.number).padStart(2, '0')}</span>
        <span class="tag">{formatLabel(v)}</span>
        {v.format === 'multi' && <span class="tag tag-strong">Choose {v.answers.length}</span>}
      </div>
      <h2 class="q-prompt" id={promptId} tabIndex={-1} dangerouslySetInnerHTML={{ __html: v.promptHtml }} />
      {v.code && <pre class="code-block" data-lang={v.code.lang}><code>{v.code.text}</code></pre>}
      <div class="q-answer" data-answer>
        {v.format === 'mcq' && <Mcq v={v} r={r as R<'mcq'>} {...p} labelledBy={promptId} />}
        {v.format === 'multi' && <Multi v={v} r={r as R<'multi'>} {...p} labelledBy={promptId} />}
        {v.format === 'typed' && <Typed v={v} r={r as R<'typed'>} {...p} labelledBy={promptId} />}
        {v.format === 'dropdown' && <Dropdown v={v} r={r as R<'dropdown'>} {...p} />}
        {v.format === 'tfgrid' && <TfGrid v={v} r={r as R<'tfgrid'>} {...p} />}
        {v.format === 'match' && <Match v={v} r={r as R<'match'>} {...p} />}
        {v.format === 'order' && <Order v={v} r={r as R<'order'>} {...p} />}
        {v.format === 'diagram' && <DiagramQuestion v={v} r={r as R<'diagram'>} seed={p.seed} checked={p.checked} grade={p.grade} onChange={p.onChange} />}
      </div>
    </div>
  );
}

export function formatLabel(v: Variant): string {
  return ({ mcq: 'Multiple choice', multi: 'Multiple response', typed: 'Type the answer', dropdown: 'Fill the blanks', tfgrid: 'Grid', match: 'Drag and drop', order: 'Build list', diagram: 'Label the diagram' } as const)[v.format];
}

type Sub<F extends Variant['format']> = Props & { v: V<F>; r: R<F>; labelledBy?: string };

function Mcq({ v, r, seed, checked, onChange, labelledBy }: Sub<'mcq'>) {
  const order = choiceOrder(v, seed);
  return (
    <div class="opts" role="radiogroup" aria-labelledby={labelledBy}>
      {order.map((orig, d) => {
        const on = r.choice === orig;
        const state = checked ? (orig === v.answer ? 'right' : on ? 'wrong' : '') : '';
        return (
          <button type="button" key={orig} role="radio" aria-checked={on} aria-disabled={checked}
            class={`opt ${on ? 'on' : ''} ${state}`}
            onClick={() => !checked && onChange({ format: 'mcq', choice: orig })}>
            <span class="opt-key mono" aria-hidden="true">{d + 1}</span>
            <span class="opt-ind radio" aria-hidden="true" />
            <Html class="opt-text" html={v.choicesHtml[orig]} />
            {state === 'right' && <span class="opt-note ok"><Tick />{on ? 'Your answer' : 'Correct answer'}</span>}
            {state === 'wrong' && <span class="opt-note bad"><Cross />Your answer</span>}
          </button>
        );
      })}
    </div>
  );
}

function Multi({ v, r, seed, checked, onChange, labelledBy }: Sub<'multi'>) {
  const order = choiceOrder(v, seed);
  const need = v.answers.length;
  const full = r.choices.length >= need;
  return (
    <>
      <p class="sel-count num" aria-live="polite">{r.choices.length} of {need} selected</p>
      <div class="opts" role="group" aria-labelledby={labelledBy}>
        {order.map((orig, d) => {
          const on = r.choices.includes(orig);
          const isAns = v.answers.includes(orig);
          const state = checked ? (isAns ? (on ? 'right' : 'missed') : on ? 'wrong' : '') : '';
          const blocked = !checked && full && !on;
          return (
            <button type="button" key={orig} role="checkbox" aria-checked={on} aria-disabled={checked || blocked}
              class={`opt ${on ? 'on' : ''} ${state} ${blocked ? 'blocked' : ''}`}
              onClick={() => {
                if (checked) return;
                if (on) onChange({ format: 'multi', choices: r.choices.filter((c) => c !== orig) });
                else if (!full) onChange({ format: 'multi', choices: [...r.choices, orig] });
              }}>
              <span class="opt-key mono" aria-hidden="true">{d + 1}</span>
              <span class="opt-ind box" aria-hidden="true" />
              <Html class="opt-text" html={v.choicesHtml[orig]} />
              {state === 'right' && <span class="opt-note ok"><Tick />Correct</span>}
              {state === 'missed' && <span class="opt-note ok"><Tick />Missed</span>}
              {state === 'wrong' && <span class="opt-note bad"><Cross />Your answer</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Typed({ v, r, checked, onChange, labelledBy, grade }: Sub<'typed'>) {
  return (
    <div class="typed">
      <input class={`text-input typed-input ${checked ? (grade?.correct ? 'right' : 'wrong') : ''}`} type="text" value={r.text}
        aria-labelledby={labelledBy} placeholder="Type your answer" readOnly={checked}
        autoComplete="off" autoCapitalize="off" autoCorrect="off" spellcheck={false} enterKeyHint="done"
        onInput={(e) => onChange({ format: 'typed', text: (e.target as HTMLInputElement).value })} />
      {checked && (
        <p class="accepted">
          {grade?.correct ? <Mark ok /> : <Mark ok={false} />}
          <span>Accepted answer{v.answers.length > 1 ? 's' : ''}: {v.answers.map((a, i) => <><b class="mono">{a}</b>{i < v.answers.length - 1 ? ', ' : ''}</>)}</span>
        </p>
      )}
    </div>
  );
}

function Dropdown({ v, r, seed, checked, onChange, grade }: Sub<'dropdown'>) {
  const set = (i: number, val: string) => {
    const picks = [...r.picks];
    picks[i] = val === '' ? null : Number(val);
    onChange({ format: 'dropdown', picks });
  };
  const pieces: preact.ComponentChildren[] = [];
  v.segments.forEach((seg, i) => {
    pieces.push(seg);
    if (i < v.blanks.length) {
      const b = v.blanks[i];
      const order = displayOrder(b.options.length, `${seed}:blank${i}`);
      const ok = grade?.parts?.[i];
      pieces.push(
        <span class={`dd ${checked ? (ok ? 'right' : 'wrong') : ''}`} key={`b${i}`}>
          {checked && <span class="dd-n mono" aria-hidden="true">{i + 1}</span>}
          <select aria-label={`Blank ${i + 1}`} value={r.picks[i] === null ? '' : String(r.picks[i])} disabled={checked}
            onChange={(e) => set(i, (e.target as HTMLSelectElement).value)}>
            <option value="">{v.templateStyle === 'code' ? '…' : 'Select…'}</option>
            {order.map((o) => <option value={String(o)} key={o}>{b.options[o]}</option>)}
          </select>
        </span>,
      );
    }
  });
  return (
    <>
      {v.templateStyle === 'code'
        ? <pre class="dd-code"><code>{pieces}</code></pre>
        : <p class="dd-text">{pieces}</p>}
      {checked && grade && !grade.correct && (
        <ol class="fix-list">
          {v.blanks.map((b, i) => (
            <li key={i}><Mark ok={!!grade.parts?.[i]} /> <span class="mono">Blank {i + 1}</span>: <b class="mono">{b.options[b.answer]}</b>
              {!grade.parts?.[i] && r.picks[i] !== null && <span class="hint"> (you chose {b.options[r.picks[i]!]})</span>}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

function TfGrid({ v, r, checked, onChange, grade }: Sub<'tfgrid'>) {
  const set = (i: number, k: 0 | 1) => {
    const picks = [...r.picks];
    picks[i] = k;
    onChange({ format: 'tfgrid', picks });
  };
  return (
    <table class="tf">
      <thead>
        <tr><th scope="col">Statement</th><th scope="col">{v.labels[0]}</th><th scope="col">{v.labels[1]}</th></tr>
      </thead>
      <tbody>
        {v.rows.map((row, i) => {
          const ok = grade?.parts?.[i];
          return (
            <tr key={i} class={checked ? (ok ? 'right' : 'wrong') : ''}>
              <td class="tf-s">
                <span class="tf-sn mono" aria-hidden="true">{i + 1}</span>
                <Html html={row.statementHtml} />
                {checked && !ok && <span class="tf-fix">Correct: <b>{v.labels[row.answer]}</b></span>}
              </td>
              {([0, 1] as const).map((k) => {
                const on = r.picks[i] === k;
                const right = checked && row.answer === k;
                return (
                  <td class="tf-c" key={k}>
                    <button type="button" role="radio" aria-checked={on} aria-disabled={checked}
                      class={`tf-b ${on ? 'on' : ''} ${right ? 'is-ans' : ''}`}
                      aria-label={`${v.labels[k]}: row ${i + 1}`}
                      onClick={() => !checked && set(i, k)}>
                      <span class="opt-ind radio" aria-hidden="true" />
                      <span class="tf-l">{v.labels[k]}</span>
                    </button>
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

type Sel = { tile: number; from: number | 'bank' } | null;

function Match({ v, r, seed, checked, onChange, grade }: Sub<'match'>) {
  const [sel, setSel] = useState<Sel>(null);
  const [dragTile, setDragTile] = useState<number | null>(null);
  const order = displayOrder(v.tilesHtml.length, `${seed}:tiles`);
  const placed = r.placed;
  const bank = order.filter((t) => !placed.includes(t));

  const place = (tile: number, from: number | 'bank', to: number | 'bank') => {
    const next = [...placed];
    if (to === 'bank') {
      if (from !== 'bank') next[from] = null;
    } else {
      const there = next[to];
      if (from !== 'bank') next[from] = there; // swap between targets
      next[to] = tile;
    }
    onChange({ format: 'match', placed: next });
    setSel(null);
  };

  const tapTile = (tile: number, from: number | 'bank') => {
    if (checked || clickSuppressed()) return;
    if (sel && sel.tile === tile) return setSel(null);
    if (sel && from !== 'bank' && sel.from !== from) return place(sel.tile, sel.from, from);
    setSel({ tile, from });
  };
  const tapTarget = (t: number) => {
    if (checked || clickSuppressed()) return;
    if (sel) place(sel.tile, sel.from, t);
  };
  const tapBank = () => {
    if (checked || clickSuppressed()) return;
    if (sel && sel.from !== 'bank') place(sel.tile, sel.from, 'bank');
  };
  const drag = (e: PointerEvent, tile: number, from: number | 'bank') => {
    if (checked) return;
    pressDrag(e, {
      ghost: true,
      onStart: () => { setSel(null); setDragTile(tile); },
      onDrop: (el) => {
        const to = el?.dataset.drop;
        if (to === 'bank') place(tile, from, 'bank');
        else if (to !== undefined) place(tile, from, Number(to));
      },
      onEnd: () => setDragTile(null),
    });
  };

  const tileEl = (tile: number, from: number | 'bank') => (
    <button type="button" key={`t${tile}`} class={`tile ${sel?.tile === tile ? 'sel' : ''} ${dragTile === tile ? 'lifted' : ''}`}
      aria-pressed={sel?.tile === tile} disabled={checked}
      aria-label={`${stripTags(v.tilesHtml[tile])}${from === 'bank' ? '' : `, placed on target ${from + 1}`}`}
      onPointerDown={(e) => drag(e as unknown as PointerEvent, tile, from)}
      onClick={() => tapTile(tile, from)}>
      <span class="grip" aria-hidden="true" />
      <Html html={v.tilesHtml[tile]} />
    </button>
  );

  return (
    <div class="match" data-native-enter>
      <p class="hint how">{checked ? '' : sel ? 'Now tap a target to place it.' : 'Drag a tile onto a target, or tap a tile and then tap a target.'}</p>
      <div class={`bank ${sel && sel.from !== 'bank' ? 'armed' : ''}`} data-drop="bank" onClick={(e) => { if (e.target === e.currentTarget) tapBank(); }}>
        <span class="bank-label">Tiles</span>
        {bank.length === 0 && <span class="hint bank-empty">All tiles placed</span>}
        {bank.map((t) => tileEl(t, 'bank'))}
        {sel && sel.from !== 'bank' && <button type="button" class="btn btn-sm bank-return" onClick={tapBank}>Return tile here</button>}
      </div>
      <ol class="targets">
        {v.targets.map((t, i) => {
          const tile = placed[i];
          const ok = grade?.parts?.[i];
          return (
            <li key={i} class={`target ${checked ? (ok ? 'right' : 'wrong') : ''}`}>
              <div class="target-label"><span class="mono tn">{i + 1}</span><Html html={t.labelHtml} /></div>
              <div class={`slot ${tile === null ? 'empty' : ''} ${sel && !checked ? 'armed' : ''}`} data-drop={String(i)}
                role={tile === null ? 'button' : undefined} tabIndex={tile === null && !checked ? 0 : undefined}
                aria-label={tile === null ? `Empty target ${i + 1}${sel ? ', tap to place' : ''}` : undefined}
                onClick={(e) => { if (tile === null || e.target === e.currentTarget) tapTarget(i); }}
                onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && tile === null) { e.preventDefault(); tapTarget(i); } }}>
                {tile === null ? <span class="slot-ph">Drop here</span> : tileEl(tile, i)}
                {checked && <Mark ok={!!ok} />}
              </div>
              {checked && !ok && <div class="target-fix">Correct: <Html html={v.tilesHtml[t.answer]} /></div>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Order({ v, r, checked, onChange, grade }: Sub<'order'>) {
  const [lifted, setLifted] = useState<number | null>(null);
  const order = r.order;
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    const [x] = next.splice(from, 1);
    next.splice(to, 0, x);
    onChange({ format: 'order', order: next });
  };
  const listRef = useRef<HTMLOListElement>(null);
  const drag = (e: PointerEvent, item: number) => {
    if (checked) return;
    e.preventDefault();
    let cur = order.indexOf(item);
    let live = [...order];
    pressDrag(e, {
      onStart: () => setLifted(item),
      onMove: (_x, y) => {
        const rows = [...(listRef.current?.querySelectorAll<HTMLElement>('.ord-row') ?? [])];
        let to = rows.findIndex((row) => { const b = row.getBoundingClientRect(); return y < b.top + b.height / 2; });
        if (to === -1) to = rows.length - 1;
        if (to !== cur) {
          const [x] = live.splice(cur, 1);
          live.splice(to, 0, x);
          cur = to;
          live = [...live];
          onChange({ format: 'order', order: live });
        }
      },
      onEnd: () => setLifted(null),
    });
  };
  return (
    <div class="order" data-native-enter>
      {!checked && <p class="hint how">Drag the handle, or use the arrows, to put the items in order (top = first).</p>}
      <ol class="ord" ref={listRef}>
        {order.map((item, pos) => {
          const ok = grade?.parts?.[pos];
          return (
            <li key={item} class={`ord-row ${lifted === item ? 'lifted' : ''} ${checked ? (ok ? 'right' : 'wrong') : ''}`}>
              <button type="button" class="ord-grip" aria-label={`Drag ${stripTags(v.itemsHtml[item])}`} disabled={checked}
                onPointerDown={(e) => drag(e as unknown as PointerEvent, item)} tabIndex={-1}>
                <span class="grip" aria-hidden="true" />
              </button>
              <span class="ord-pos mono">{pos + 1}</span>
              <Html class="ord-text" html={v.itemsHtml[item]} />
              {checked ? <Mark ok={!!ok} /> : (
                <span class="ord-btns">
                  <button type="button" class="ord-btn" aria-label={`Move ${stripTags(v.itemsHtml[item])} up`} disabled={pos === 0} onClick={() => move(pos, pos - 1)}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                  </button>
                  <button type="button" class="ord-btn" aria-label={`Move ${stripTags(v.itemsHtml[item])} down`} disabled={pos === order.length - 1} onClick={() => move(pos, pos + 1)}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {checked && grade && !grade.correct && (
        <div class="fix-order">
          <p class="label-sm">Correct order</p>
          <ol>{v.itemsHtml.map((h, i) => <li key={i}><Html html={h} /></li>)}</ol>
        </div>
      )}
    </div>
  );
}

export const stripTags = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Feedback panel shown after Check. */
export function Feedback({ v, grade, learn }: { v: Variant; grade: Grade; learn?: boolean }) {
  const kind = grade.correct ? 'ok' : grade.score > 0 && !learn ? 'part' : 'bad';
  const title = grade.correct ? 'Correct' : grade.score > 0 ? (learn ? 'Not quite' : 'Partially correct') : 'Incorrect';
  return (
    <div class={`fb fb-${kind}`} role="status">
      <div class="fb-head">
        {kind === 'ok' ? <Mark ok /> : <Mark ok={false} />}
        <b>{title}</b>
        {grade.parts && grade.parts.length > 1 && <span class="fb-score num">{grade.parts.filter(Boolean).length}/{grade.parts.length} parts{!learn && grade.score > 0 && !grade.correct ? ` · ${Math.round(grade.score * 100)}% credit` : ''}</span>}
        {learn && !grade.correct && grade.score > 0 && <span class="fb-score">Learn counts only fully correct answers</span>}
      </div>
      <Html tag="p" class="fb-exp" html={v.explanationHtml} />
      {v.source && <p class="fb-src"><span class="hint">Source</span> <SourceChip link={v.source} /></p>}
    </div>
  );
}
