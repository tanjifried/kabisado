// "Label the diagram" questions: a sheet (SVG) you can pan and zoom, with
// numbered blanks over the labels it hides. Tap a blank, then pick its label.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Grade, Response, Variant } from '../../lib/engine/types.ts';
import { displayOrder } from '../../lib/engine/select.ts';

type V = Extract<Variant, { format: 'diagram' }>;
type R = Extract<Response, { format: 'diagram' }>;
type View = { x: number; y: number; k: number };
type Box = { x: number; y: number; w: number; h: number };

// The quiz hands its pack's diagrams over once; questions look them up by id.
let store: Record<string, string> = {};
export const setDiagrams = (d: Record<string, string> | undefined) => { store = d ?? {}; };

const MIN_K = 0.2;
const MAX_K = 3;
const READ_K = 1; // zoom used when a blank is opened
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function viewBox(svg: string): [number, number] {
  const m = /viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)"/.exec(svg);
  return m ? [Number(m[1]), Number(m[2])] : [700, 900];
}

interface Props { v: V; r: R; seed: string; checked: boolean; grade?: Grade; onChange: (r: Response) => void }

export function DiagramQuestion({ v, r, seed, checked, grade, onChange }: Props) {
  const svg = store[v.diagram] ?? '';
  const [w, h] = viewBox(svg);
  const stage = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<(Box | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 0.5 });
  const [anim, setAnim] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const moved = useRef(false);

  const fit = () => {
    const el = stage.current;
    if (!el) return;
    const W = el.clientWidth, H = el.clientHeight;
    const whole = Math.min((W - 16) / w, (H - 16) / h);
    // Phones: fit the width and start at the top; the blanks zoom in when opened.
    const k = clamp(whole >= 0.55 ? whole : (W - 16) / w, MIN_K, MAX_K);
    setView({ k, x: (W - w * k) / 2, y: h * k <= H ? (H - h * k) / 2 : 8 });
  };

  // Mount the sheet, hide the labels that are blanks, and measure where they were.
  useLayoutEffect(() => {
    const host = sheet.current;
    if (!host) return;
    host.innerHTML = svg;
    const el = host.querySelector('svg');
    if (!el) return;
    el.setAttribute('width', String(w));
    el.setAttribute('height', String(h));
    el.setAttribute('aria-hidden', 'true');
    setBoxes(v.blanks.map((b) => {
      const g = el.querySelector<SVGGraphicsElement>(`[data-blank="${CSS.escape(b.key)}"]`);
      if (!g) return null;
      const bb = g.getBBox();
      g.style.visibility = 'hidden';
      return { x: bb.x, y: bb.y, w: bb.width, h: bb.height };
    }));
    setActive(null);
    fit();
  }, [v.id, svg]);

  useEffect(() => {
    const el = stage.current;
    if (!el || !('ResizeObserver' in window)) return;
    let cw = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== cw) { cw = el.clientWidth; fit(); } });
    ro.observe(el);
    return () => ro.disconnect();
  }, [v.id]);

  const zoomAt = (f: number, cx: number, cy: number) => {
    const cur = viewRef.current;
    const k = clamp(cur.k * f, MIN_K, MAX_K);
    setView({ k, x: cx - (cx - cur.x) * (k / cur.k), y: cy - (cy - cur.y) * (k / cur.k) });
  };

  /** Bring blank i to the upper part of the stage (the picker covers the bottom). */
  const focusBlank = (i: number) => {
    const el = stage.current, b = boxes[i];
    if (!el || !b) return;
    const k = Math.max(viewRef.current.k, Math.min(READ_K, (el.clientWidth - 24) / Math.max(b.w, 60)));
    setAnim(true);
    setView({ k, x: el.clientWidth / 2 - (b.x + b.w / 2) * k, y: el.clientHeight * (checked ? 0.5 : 0.3) - (b.y + b.h / 2) * k });
    setTimeout(() => setAnim(false), 260);
  };
  const open = (i: number) => {
    if (moved.current) return;
    setActive(i);
    focusBlank(i);
  };

  const pick = (i: number, opt: number) => {
    const picks = [...r.picks];
    picks[i] = opt;
    onChange({ format: 'diagram', picks });
    // Move on to the next empty blank, if any.
    const next = v.blanks.findIndex((_, j) => j > i && picks[j] === null);
    const wrap = next === -1 ? v.blanks.findIndex((_, j) => picks[j] === null) : next;
    if (wrap === -1) setActive(null);
    else { setActive(wrap); focusBlank(wrap); }
  };

  // Pan with one pointer, pinch with two, ctrl/⌘ + wheel to zoom (plain wheel scrolls the page).
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const pts = new Map<number, { x: number; y: number }>();
    let start: { x: number; y: number; v: View; dist?: number; mid?: { x: number; y: number } } | null = null;
    const local = (e: PointerEvent) => { const b = el.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const reset = () => {
      const arr = [...pts.values()];
      const cur = viewRef.current;
      if (arr.length === 1) start = { ...arr[0], v: cur };
      else if (arr.length >= 2) {
        const [a, b] = arr;
        start = { x: 0, y: 0, v: cur, dist: Math.hypot(a.x - b.x, a.y - b.y), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
      } else start = null;
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('.dg-ctl, .dg-tray')) return;
      pts.set(e.pointerId, local(e));
      if (pts.size === 1) moved.current = false;
      reset();
    };
    const move = (e: PointerEvent) => {
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, local(e));
      const arr = [...pts.values()];
      if (arr.length === 1 && start.dist === undefined) {
        const dx = arr[0].x - start.x, dy = arr[0].y - start.y;
        if (!moved.current && Math.hypot(dx, dy) < 6) return;
        if (!moved.current) { moved.current = true; el.setPointerCapture(e.pointerId); }
        setView({ ...start.v, x: start.v.x + dx, y: start.v.y + dy });
      } else if (arr.length >= 2 && start.dist && start.mid) {
        moved.current = true;
        const [a, b] = arr;
        const k = clamp(start.v.k * (Math.hypot(a.x - b.x, a.y - b.y) / start.dist), MIN_K, MAX_K);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        setView({ k, x: mid.x - (start.mid.x - start.v.x) * (k / start.v.k), y: mid.y - (start.mid.y - start.v.y) * (k / start.v.k) });
      }
    };
    const up = (e: PointerEvent) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      reset();
      // Let the click that follows a drag see `moved`, then clear it.
      if (pts.size === 0) setTimeout(() => { moved.current = false; }, 0);
    };
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const b = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), e.clientX - b.left, e.clientY - b.top);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('wheel', wheel);
    };
  }, [v.id]);

  const center = () => { const el = stage.current!; return [el.clientWidth / 2, el.clientHeight / 2] as const; };
  const state = (i: number) => (checked ? (grade?.parts?.[i] ? 'right' : 'wrong') : r.picks[i] !== null ? 'filled' : 'empty');
  const chipText = (i: number) => {
    const b = v.blanks[i];
    if (checked) return b.options[b.answer];
    return r.picks[i] === null ? '?' : b.options[r.picks[i]!];
  };
  const filled = r.picks.filter((p) => p !== null).length;
  const act = active !== null && !checked ? active : null;
  // Zoomed out, blanks become bigger numbered badges so they stay easy to see and tap.
  const compact = view.k < 0.8;
  const chipScale = compact ? Math.min(1.45, 0.85 / view.k) : 1;

  return (
    <div class="dg" data-native-enter onKeyDown={(e) => { if (e.key === 'Escape' && active !== null) { e.stopPropagation(); setActive(null); } }}>
      <p class="hint how">{checked ? 'Green = right, red = wrong (the correct label is shown). Drag to move, pinch or use + / − to zoom.' : `Tap a numbered blank on the sheet, then choose its label. ${filled} of ${v.blanks.length} filled.`}</p>
      <div class={`dg-stage ${act !== null ? 'picking' : ''}`} ref={stage}>
        <div class={`dg-layer ${anim ? 'anim' : ''}`} style={{ width: `${w}px`, height: `${h}px`, transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}>
          <div class="dg-sheet" ref={sheet} />
          {boxes.map((b, i) => b && (
            <button type="button" key={i} class={`dg-chip ${state(i)} ${act === i ? 'on' : ''} ${compact ? 'compact' : ''}`}
              style={{ left: `${b.x - 4}px`, top: `${b.y + b.h / 2}px`, minWidth: compact ? undefined : `${Math.max(b.w + 8, 34)}px`, transform: `translateY(-50%) scale(${chipScale})` }}
              aria-label={`Blank ${i + 1}: ${checked ? `${grade?.parts?.[i] ? 'correct' : 'incorrect'}, answer ${v.blanks[i].options[v.blanks[i].answer]}` : r.picks[i] === null ? 'empty' : v.blanks[i].options[r.picks[i]!]}`}
              onClick={() => (checked ? focusBlank(i) : open(i))}>
              <span class="dg-n mono">{i + 1}</span><span class="dg-t">{chipText(i)}</span>
            </button>
          ))}
        </div>
        <div class="dg-ctl">
          <button type="button" class="btn btn-sm" aria-label="Zoom in" onClick={() => zoomAt(1.3, ...center())}>+</button>
          <button type="button" class="btn btn-sm" aria-label="Zoom out" onClick={() => zoomAt(1 / 1.3, ...center())}>−</button>
          <button type="button" class="btn btn-sm" onClick={fit}>Fit</button>
        </div>
        {act !== null && (
          <div class="dg-tray" role="dialog" aria-label={`Choose the label for blank ${act + 1}`}>
            <div class="dg-tray-head">
              <b>Blank {act + 1}</b>
              <span class="hint">{act + 1} of {v.blanks.length}</span>
              <button type="button" class="btn btn-sm" onClick={() => setActive(null)}>Close</button>
            </div>
            <div class="dg-opts">
              {displayOrder(v.blanks[act].options.length, `${seed}:blank${act}`).map((o) => (
                <button type="button" key={o} class={`dg-opt ${r.picks[act] === o ? 'on' : ''}`} aria-pressed={r.picks[act] === o} onClick={() => pick(act, o)}>
                  {v.blanks[act].options[o]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <ol class="dg-list">
        {v.blanks.map((b, i) => {
          const s = state(i);
          return (
            <li key={i} class={`dg-row ${s}`}>
              <span class="dg-n mono">{i + 1}</span>
              {checked ? (
                <span class="dg-res">
                  <b>{b.options[b.answer]}</b>
                  {s === 'wrong' && <span class="hint"> (you chose {r.picks[i] === null ? 'nothing' : b.options[r.picks[i]!]})</span>}
                </span>
              ) : (
                <button type="button" class={`dg-pick ${act === i ? 'on' : ''}`} onClick={() => open(i)}>
                  {r.picks[i] === null ? <span class="hint">Choose…</span> : b.options[r.picks[i]!]}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
