import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { PlacedMap, PlacedNode } from '../lib/maps/layout.ts';
import { wireSourceRefs } from '../lib/source.ts';

interface Props { maps: PlacedMap[]; storeKey: string }

type View = { x: number; y: number; k: number };
const MIN_K = 0.25;
const MAX_K = 2.5;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Copy a lesson section (its heading up to the next heading of the same or higher level) out of the page. */
function sectionNodes(id: string): Node[] {
  const head = document.querySelector<HTMLElement>(`.prose [id="${CSS.escape(id)}"]`);
  if (!head) return [];
  const level = Number(head.tagName.slice(1)) || 2;
  const out: Node[] = [];
  for (let n = head.nextElementSibling; n; n = n.nextElementSibling) {
    if (/^H[1-6]$/.test(n.tagName) && Number(n.tagName.slice(1)) <= level) break;
    const c = n.cloneNode(true) as HTMLElement;
    c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    if (c.id) c.removeAttribute('id');
    c.querySelectorAll<HTMLElement>('[data-wired]').forEach((e) => delete e.dataset.wired);
    out.push(c);
  }
  return out;
}

function headingText(id: string): string {
  return document.querySelector(`.prose [id="${CSS.escape(id)}"]`)?.textContent ?? '';
}

function pathD(pts: [number, number][]): string {
  return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
}

export default function LessonMap({ maps, storeKey }: Props) {
  const [mi, setMi] = useState(0);
  // Restore the last map after hydration (the server render always shows the first).
  useEffect(() => {
    try { setMi(clamp(Number(localStorage.getItem(`${storeKey}:map`) ?? 0) || 0, 0, maps.length - 1)); } catch { /* private mode */ }
  }, []);
  const map = maps[mi];
  const [sel, setSel] = useState<string | null>(null);
  const [sheet, setSheet] = useState<'peek' | 'half' | 'full'>('peek');
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 });
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const viewRef = useRef(view);
  viewRef.current = view;

  const byId = useMemo(() => new Map(map.nodes.map((n) => [n.id, n])), [map]);
  const selNode = sel ? byId.get(sel) ?? null : null;
  const near = useMemo(() => {
    if (!sel) return null;
    const s = new Set([sel]);
    for (const e of map.edges) { if (e.from === sel) s.add(e.to); if (e.to === sel) s.add(e.from); }
    return s;
  }, [sel, map]);
  const incoming = selNode ? map.edges.filter((e) => e.to === selNode.id) : [];
  const outgoing = selNode ? map.edges.filter((e) => e.from === selNode.id) : [];

  const fit = (m = map) => {
    const el = stage.current;
    if (!el) return;
    const W = el.clientWidth;
    let H = el.clientHeight;
    // The sheet covers the bottom of the stage on phones.
    if (!matchMedia('(min-width: 900px)').matches) H -= 56;
    const k = clamp(Math.min((W - 24) / m.width, (H - 24) / m.height, 1.15), MIN_K, MAX_K);
    if (k >= 0.62) { setView({ k, x: (W - m.width * k) / 2, y: (H - m.height * k) / 2 }); return; }
    // Too small to read when fitted whole: fit the narrower side if that is
    // readable, else use a readable zoom; start at the top-left (where flows begin).
    const k2 = Math.min(1, Math.max((W - 24) / m.width, (H - 24) / m.height));
    const kr = clamp(k2 >= 0.62 ? k2 : 0.85, MIN_K, MAX_K);
    const x = m.width * kr <= W ? (W - m.width * kr) / 2 : 12;
    const y = m.height * kr <= H ? (H - m.height * kr) / 2 : 12;
    setView({ k: kr, x, y });
  };

  useLayoutEffect(() => { fit(); setSel(null); }, [mi]);
  useEffect(() => {
    try { localStorage.setItem(`${storeKey}:map`, String(mi)); } catch { /* private mode */ }
  }, [mi]);
  useEffect(() => {
    const onResize = () => fit();
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, [mi]);
  // The map starts hidden when the page opens on Text; fit once it is shown.
  useEffect(() => {
    const el = stage.current;
    if (!el || !('ResizeObserver' in window)) return;
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth && el.clientWidth !== w) { w = el.clientWidth; fit(); } });
    ro.observe(el);
    return () => ro.disconnect();
  }, [mi]);

  // Section text for the selected node.
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    el.replaceChildren();
    if (!selNode?.section) return;
    el.append(...sectionNodes(selNode.section));
    wireSourceRefs(el);
    el.scrollTop = 0;
  }, [selNode?.id, mi]);

  const zoomAt = (factor: number, cx: number, cy: number) => {
    const v = viewRef.current;
    const k = clamp(v.k * factor, MIN_K, MAX_K);
    const f = k / v.k;
    setView({ k, x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f });
  };
  const zoomCenter = (factor: number) => {
    const el = stage.current!;
    zoomAt(factor, el.clientWidth / 2, el.clientHeight / 2);
  };

  const centerOn = (n: PlacedNode) => {
    const el = stage.current;
    if (!el) return;
    const v = viewRef.current;
    const wide = matchMedia('(min-width: 900px)').matches;
    const H = wide ? el.clientHeight : el.clientHeight * 0.45;
    setView({ ...v, x: el.clientWidth / 2 - (n.x + n.w / 2) * v.k, y: H / 2 - (n.y + n.h / 2) * v.k });
  };

  const choose = (id: string, recenter = false) => {
    setSel(id);
    setSheet((s) => (s === 'peek' ? 'half' : s));
    const n = byId.get(id);
    if (n && recenter) centerOn(n);
  };

  // Pan (one pointer) and pinch (two pointers). A short press without movement is a tap.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const pts = new Map<number, { x: number; y: number }>();
    let start: { x: number; y: number; v: View; dist?: number; mid?: { x: number; y: number } } | null = null;
    let moved = false;
    const local = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const reset = () => {
      const arr = [...pts.values()];
      const v = viewRef.current;
      if (arr.length === 1) start = { ...arr[0], v };
      else if (arr.length >= 2) {
        const [a, b] = arr;
        start = { x: 0, y: 0, v, dist: Math.hypot(a.x - b.x, a.y - b.y), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
      } else start = null;
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('.lmap-ctl')) return;
      pts.set(e.pointerId, local(e));
      if (pts.size === 1) moved = false;
      reset();
    };
    const move = (e: PointerEvent) => {
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, local(e));
      const arr = [...pts.values()];
      if (arr.length === 1 && start.dist === undefined) {
        const dx = arr[0].x - start.x, dy = arr[0].y - start.y;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (!moved) { moved = true; el.setPointerCapture(e.pointerId); }
        setView({ ...start.v, x: start.v.x + dx, y: start.v.y + dy });
      } else if (arr.length >= 2 && start.dist && start.mid) {
        moved = true;
        const [a, b] = arr;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const k = clamp(start.v.k * (dist / start.dist), MIN_K, MAX_K);
        const f = k / start.v.k;
        setView({ k, x: mid.x - (start.mid.x - start.v.x) * f, y: mid.y - (start.mid.y - start.v.y) * f });
      }
    };
    const up = (e: PointerEvent) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (!moved && pts.size === 0) {
        const t = (e.target as Element).closest<SVGGElement>('[data-node]');
        if (t) choose(t.dataset.node!);
        else setSel(null);
      }
      reset();
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = { x: e.clientX - el.getBoundingClientRect().left, y: e.clientY - el.getBoundingClientRect().top };
      // Trackpad pinch arrives as ctrl+wheel with small deltas.
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), p.x, p.y);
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
  }, [map]);

  const openText = () => {
    if (!selNode?.section) return;
    document.dispatchEvent(new CustomEvent('kb:show-text', { detail: { section: selNode.section } }));
  };

  const label = (id: string) => byId.get(id)?.lines.join(' ') ?? id;

  return (
    <div class={`lmap${sel ? ' has-sel' : ''}`} data-sheet={sheet}>
      <div class="lmap-tabs" role="tablist" aria-label="Flowcharts in this lesson">
        {maps.map((m, i) => (
          <button type="button" role="tab" aria-selected={i === mi} class={`lmap-tab${i === mi ? ' on' : ''}`} onClick={() => setMi(i)}>
            {m.title}
          </button>
        ))}
      </div>
      {map.summary && <p class="lmap-summary hint">{map.summary}</p>}
      <div class="lmap-main">
        <div class="lmap-stage" ref={stage} aria-label={`${map.title} flowchart. Tap a box to read about it.`}>
          <svg class="lmap-svg" width="100%" height="100%" role="group" aria-label={map.title}>
            <defs>
              <marker id={`arr-${map.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" class="lmap-head" />
              </marker>
              <marker id={`arr-on-${map.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" class="lmap-head on" />
              </marker>
            </defs>
            <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
              {map.groups.map((g) => (
                <g class="lmap-group">
                  <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="3" />
                  <text x={g.x + 10} y={g.y + 18}>{g.label}</text>
                </g>
              ))}
              {map.edges.map((e) => {
                const on = !!sel && (e.from === sel || e.to === sel);
                const dim = !!sel && !on;
                return (
                  <g class={`lmap-edge${on ? ' on' : ''}${dim ? ' dim' : ''}${e.style === 'dashed' ? ' dashed' : ''}`}>
                    <path d={pathD(e.points)} marker-end={`url(#${on ? 'arr-on-' : 'arr-'}${map.id})`} />
                    {e.label && (
                      <g class="lmap-elabel">
                        <rect x={e.label.x - 2} y={e.label.y} width={e.label.w + 4} height={e.label.h} rx="2" />
                        {e.label.lines.map((l, i) => (
                          <text x={e.label!.x + 2} y={e.label!.y + 12 + i * 14}>{l}</text>
                        ))}
                      </g>
                    )}
                  </g>
                );
              })}
              {map.nodes.map((n) => {
                const on = sel === n.id;
                const dim = !!near && !near.has(n.id);
                return (
                  <g
                    class={`lmap-node k-${n.kind}${on ? ' on' : ''}${dim ? ' dim' : ''}${n.section ? '' : ' no-text'}`}
                    data-node={n.id}
                    tabIndex={0}
                    role="button"
                    aria-pressed={on}
                    aria-label={n.lines.join(' ')}
                    onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choose(n.id, true); } }}
                  >
                    <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.kind === 'molecule' ? 14 : 2} />
                    {n.lines.map((l, i) => (
                      <text x={n.x + n.w / 2} y={n.y + 9 + 13 + i * 17} text-anchor="middle">{l}</text>
                    ))}
                  </g>
                );
              })}
            </g>
          </svg>
          <div class="lmap-ctl" role="toolbar" aria-label="Zoom">
            <button type="button" class="btn btn-sm" aria-label="Zoom out" onClick={() => zoomCenter(1 / 1.25)}>−</button>
            <button type="button" class="btn btn-sm" aria-label="Zoom in" onClick={() => zoomCenter(1.25)}>+</button>
            <button type="button" class="btn btn-sm" onClick={() => fit()}>Fit</button>
          </div>
        </div>
        <aside class="lmap-panel" aria-label="Lesson text for the selected box" aria-live="polite">
          <div class="lmap-panel-head">
            <button type="button" class="lmap-grip" aria-label={sheet === 'full' ? 'Shrink text panel' : 'Expand text panel'}
              onClick={() => setSheet((s) => (s === 'full' ? 'half' : s === 'half' ? 'full' : 'half'))}>
              <span aria-hidden="true" />
            </button>
            <div class="lmap-panel-title">
              {selNode ? (
                <>
                  <strong>{selNode.lines.join(' ')}</strong>
                  {selNode.section && <small>{headingText(selNode.section)}</small>}
                </>
              ) : (
                <span class="hint">Tap a box to read its part of the lesson.</span>
              )}
            </div>
            {selNode && (
              <button type="button" class="btn btn-sm btn-ghost" aria-label="Close" onClick={() => { setSel(null); setSheet('peek'); }}>×</button>
            )}
          </div>
          <div class="lmap-panel-body">
            {selNode && !selNode.section && <p class="hint">This box has no lesson section of its own.</p>}
            <div class="prose lmap-text" ref={body} />
            {selNode && (incoming.length > 0 || outgoing.length > 0) && (
              <div class="lmap-links">
                {incoming.length > 0 && (
                  <div>
                    <p class="eyebrow">Comes from</p>
                    <div class="btn-row">
                      {incoming.map((e) => (
                        <button type="button" class="btn btn-sm" onClick={() => choose(e.from, true)}>
                          ← {label(e.from)}{e.label ? <small> · {e.label}</small> : null}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {outgoing.length > 0 && (
                  <div>
                    <p class="eyebrow">Leads to</p>
                    <div class="btn-row">
                      {outgoing.map((e) => (
                        <button type="button" class="btn btn-sm" onClick={() => choose(e.to, true)}>
                          {label(e.to)} →{e.label ? <small> · {e.label}</small> : null}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            {selNode?.section && (
              <button type="button" class="btn btn-sm btn-block lmap-open" onClick={openText}>Read this in the full text</button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
