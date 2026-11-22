// Tiny pointer-based drag helper. Works for mouse, pen and touch (HTML5 drag
// and drop does not work on phones). A press that moves less than THRESHOLD
// stays a tap, so the element's normal click handler still runs.
const THRESHOLD = 6;

export interface DragOptions {
  /** Called once the press turns into a drag. */
  onStart?: () => void;
  /** Pointer moved while dragging. */
  onMove?: (x: number, y: number) => void;
  /** Released while dragging. `drop` is the nearest [data-drop] under the pointer. */
  onDrop?: (drop: HTMLElement | null, x: number, y: number) => void;
  onEnd?: () => void;
  /** Show a floating copy of the source element under the pointer. */
  ghost?: boolean;
}

let suppressClickUntil = 0;
/** Call at the top of click handlers on draggable things. */
export const clickSuppressed = () => Date.now() < suppressClickUntil;

export function pressDrag(e: PointerEvent, opts: DragOptions): void {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  const src = e.currentTarget as HTMLElement;
  const x0 = e.clientX;
  const y0 = e.clientY;
  let dragging = false;
  let ghost: HTMLElement | null = null;
  let over: HTMLElement | null = null;
  let dx = 0;
  let dy = 0;

  const dropAt = (x: number, y: number) => (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>('[data-drop]') ?? null;

  const move = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return;
    const x = ev.clientX;
    const y = ev.clientY;
    if (!dragging) {
      if (Math.hypot(x - x0, y - y0) < THRESHOLD) return;
      dragging = true;
      if (opts.ghost) {
        const r = src.getBoundingClientRect();
        dx = x0 - r.left;
        dy = y0 - r.top;
        ghost = src.cloneNode(true) as HTMLElement;
        ghost.classList.add('drag-ghost');
        Object.assign(ghost.style, { position: 'fixed', left: '0', top: '0', width: `${r.width}px`, pointerEvents: 'none', zIndex: '100', margin: '0' });
        document.body.append(ghost);
        src.classList.add('drag-src');
      }
      document.documentElement.classList.add('is-dragging');
      opts.onStart?.();
    }
    ev.preventDefault();
    if (ghost) ghost.style.transform = `translate(${x - dx}px, ${y - dy}px)`;
    if (opts.ghost) {
      const d = dropAt(x, y);
      if (d !== over) {
        over?.classList.remove('drop-over');
        d?.classList.add('drop-over');
        over = d;
      }
    }
    opts.onMove?.(x, y);
  };

  const up = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return;
    cleanup();
    if (dragging) {
      suppressClickUntil = Date.now() + 350;
      if (ev.type === 'pointerup') opts.onDrop?.(dropAt(ev.clientX, ev.clientY), ev.clientX, ev.clientY);
      opts.onEnd?.();
    }
  };

  const cleanup = () => {
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', up);
    removeEventListener('pointercancel', up);
    ghost?.remove();
    over?.classList.remove('drop-over');
    src.classList.remove('drag-src');
    document.documentElement.classList.remove('is-dragging');
  };

  addEventListener('pointermove', move, { passive: false });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
}
