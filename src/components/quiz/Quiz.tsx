import { setDiagrams } from './Diagram.tsx';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { Concept, Grade, Response, Variant } from '../../lib/engine/types.ts';
import { grade, isAnswered } from '../../lib/engine/grade.ts';
import { buildAttempt, findVariant, type QuizItem } from '../../lib/engine/select.ts';
import {
  answerLearn, currentItem, isFinished, isRoundOver, learnCounts, nextRound, startLearn, ROUND_SIZE,
} from '../../lib/engine/learn.ts';
import {
  deleteSession, findResumable, getSession, learnProgress, newId, recordAnswer, saveLearnProgress, savePracticeBest,
  saveSession, seenCounts, type LearnSession, type Mode, type QuizSession, type Session,
} from '../../lib/engine/storage.ts';
import { Feedback, Question, choiceOrder, effectiveResponse, Mark } from './Question.tsx';
import { ReviewItem } from './Review.tsx';

export interface QuizPack {
  id: string;
  title: string;
  lessons: { slug: string; title: string; conceptIds: string[] }[];
  concepts: Concept[];
  /** SVG markup for diagram questions, by id. */
  diagrams?: Record<string, string>;
}
interface Props { pack: QuizPack; base: string }

// Extra fields this UI keeps on stored sessions (plain JSON, ignored by the engine).
type QS = QuizSession & { flagged?: boolean[]; elapsedMs?: number; timedOut?: boolean };
interface Pending { item: QuizItem; response: Response; grade: Grade }
type LS = LearnSession & {
  draft?: Response | null;
  pending?: Pending | null;
  roundResponses?: (Response | null)[];
  totals?: { answered: number; correct: number };
};
type AnySession = QS | LS;

type Boot =
  | { kind: 'loading' }
  | { kind: 'missing' }
  | { kind: 'broken'; id: string }
  | { kind: 'resume'; found: Session; params: Params }
  | { kind: 'mastered'; params: Params }
  | { kind: 'ready' };

interface Params { mode: Mode; lessons: string[]; count?: number; feedback?: 'instant' | 'end'; timer?: number | null }

const seedOf = (s: { id: string }, v: Variant) => `${s.id}:${v.id}`;
const fmtTime = (ms: number) => {
  const t = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};
const pct = (x: number) => `${Math.round(x * 100)}%`;

// ---------- icons ----------
const I = {
  prev: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" /></svg>,
  next: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" /></svg>,
  grid: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h5v5H3zM12 3h5v5h-5zM3 12h5v5H3zM12 12h5v5h-5z" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>,
  flag: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 18V3m0 1h9l-2 3.5 2 3.5H5" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>,
  clock: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M10 7v4l2.5 2M8 2h4" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>,
  exit: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4H3v12h5M12 6l4 4-4 4M16 10H7" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>,
};

// ---------- shared chrome ----------
function Modal({ title, onClose, children, foot, wide }: { title: string; onClose: () => void; children: ComponentChildren; foot?: ComponentChildren; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.open && d.close();
  }, []);
  return (
    <dialog ref={ref} class={`sheet ${wide ? 'wide' : 'small'}`} aria-label={title} onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current!.close(); }}>
      <div class="dlg-head"><div class="t">{title}</div><button type="button" class="dlg-close" aria-label="Close" onClick={() => ref.current!.close()}>×</button></div>
      <div class="dlg-body">{children}</div>
      {foot && <div class="dlg-foot">{foot}</div>}
    </dialog>
  );
}

interface ChromeProps {
  pack: QuizPack;
  base: string;
  mode: string;
  counter: string;
  subRight?: ComponentChildren;
  right?: ComponentChildren;
  progress: number;
  progressLabel: string;
  nav?: ComponentChildren;
  side?: ComponentChildren;
  children: ComponentChildren;
}
function Chrome(p: ChromeProps) {
  return (
    <div class={`console ${p.side ? 'has-side' : ''}`}>
      <header class="qbar">
        <div class="qbar-top">
          <a class="qbar-exit" href={`${p.base}${p.pack.id}/`} aria-label={`Exit to ${p.pack.title} (your progress is saved)`} title="Exit (progress is saved)">{I.exit}</a>
          <div class="qbar-title">
            <span class="qbar-subject">{p.pack.title}</span>
            <span class="qbar-mode">{p.mode}</span>
          </div>
          <div class="qbar-right">{p.right}</div>
        </div>
        <div class="qbar-sub">
          <span class="qbar-count num" aria-live="polite">{p.counter}</span>
          <span class="qbar-subright num">{p.subRight}</span>
        </div>
        <div class="qbar-progress" role="progressbar" aria-label={p.progressLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p.progress * 100)}>
          <span style={{ width: `${Math.min(1, p.progress) * 100}%` }} />
        </div>
      </header>
      <div class="console-body">
        <main class="console-main" id="main">{p.children}</main>
        {p.side && <aside class="qside" aria-label="Question navigator">{p.side}</aside>}
      </div>
      {p.nav && <nav class="qnav" aria-label="Question controls"><div class="qnav-in">{p.nav}</div></nav>}
    </div>
  );
}

function Notice({ pack, base, title, children, actions }: { pack: QuizPack; base: string; title: string; children?: ComponentChildren; actions: ComponentChildren }) {
  return (
    <Chrome pack={pack} base={base} mode="Session" counter={title} progress={0} progressLabel="Progress">
      <div class="panel qpanel notice">
        <h2>{title}</h2>
        {children}
        <div class="btn-row" style={{ marginTop: 16 }}>{actions}</div>
      </div>
    </Chrome>
  );
}

// ---------- session creation ----------
function readParams(pack: QuizPack): Params {
  const q = new URLSearchParams(location.search);
  const m = q.get('mode');
  const mode: Mode = m === 'learn' || m === 'exam' ? m : 'practice';
  const valid = new Set(pack.lessons.map((l) => l.slug));
  const lessons = (q.get('lessons') ?? '').split(',').filter((s) => valid.has(s));
  const count = Number(q.get('count'));
  const timer = Number(q.get('timer'));
  return {
    mode,
    lessons,
    count: Number.isFinite(count) && count > 0 ? count : undefined,
    feedback: q.get('feedback') === 'instant' ? 'instant' : 'end',
    timer: Number.isFinite(timer) && timer > 0 ? timer : null,
  };
}

const scopeOf = (pack: QuizPack, lessons: string[]) => (lessons.length ? pack.concepts.filter((c) => lessons.includes(c.lesson)) : pack.concepts);

function createSession(pack: QuizPack, p: Params): AnySession | null {
  const concepts = scopeOf(pack, p.lessons);
  if (p.mode === 'learn') {
    const state = startLearn(concepts, learnProgress(pack.id));
    if (isFinished(state)) return null;
    const s: LS = { id: newId(), mode: 'learn', packId: pack.id, lessons: p.lessons, state, startedAt: Date.now(), draft: null, pending: null, roundResponses: [], totals: { answered: 0, correct: 0 } };
    return s;
  }
  const count = p.mode === 'practice' ? concepts.length : Math.min(p.count ?? Math.min(10, concepts.length), concepts.length);
  const items = buildAttempt(concepts, count, seenCounts(pack.id));
  const s: QS = {
    id: newId(), mode: p.mode, packId: pack.id, lessons: p.lessons,
    settings: { count: items.length, feedback: p.mode === 'practice' ? 'instant' : p.feedback ?? 'end', timer: p.mode === 'exam' ? p.timer ?? null : null },
    items, responses: items.map(() => null), checked: items.map(() => false), flagged: items.map(() => false),
    index: 0, startedAt: Date.now(), elapsedMs: 0,
  };
  return s;
}

function sessionValid(pack: QuizPack, s: Session): boolean {
  try {
    if (s.mode === 'learn') {
      if (!s.state.conceptIds.every((id) => pack.concepts.some((c) => c.id === id))) return false;
      s.state.items.forEach((it) => findVariant(pack.concepts, it));
      return true;
    }
    s.items.forEach((it) => findVariant(pack.concepts, it));
    return true;
  } catch {
    return false;
  }
}

function urlFor(s: Session) {
  history.replaceState(null, '', `${location.pathname}?mode=${s.mode}&session=${s.id}`);
}

// ---------- the island ----------
export default function Quiz({ pack, base }: Props) {
  setDiagrams(pack.diagrams);
  const [boot, setBoot] = useState<Boot>({ kind: 'loading' });
  const [session, setSession] = useState<AnySession | null>(null);
  const ref = useRef<AnySession | null>(null);

  const commit = (s: AnySession) => {
    ref.current = s;
    saveSession(s);
    setSession(s);
  };
  const update = (fn: (s: AnySession) => AnySession) => commit(fn(ref.current!));

  const begin = (p: Params) => {
    const s = createSession(pack, p);
    if (!s) return setBoot({ kind: 'mastered', params: p });
    commit(s);
    urlFor(s);
    setBoot({ kind: 'ready' });
  };
  const open = (s: Session) => {
    if (!sessionValid(pack, s)) return setBoot({ kind: 'broken', id: s.id });
    ref.current = s as AnySession;
    setSession(s as AnySession);
    urlFor(s);
    setBoot({ kind: 'ready' });
  };

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('session');
    if (id) {
      const s = getSession(id);
      if (!s || s.packId !== pack.id) return setBoot({ kind: 'missing' });
      return open(s);
    }
    const p = readParams(pack);
    const found = findResumable(pack.id, p.mode, p.lessons);
    if (found && sessionValid(pack, found)) return setBoot({ kind: 'resume', found, params: p });
    begin(p);
  }, []);

  const subject = `${base}${pack.id}/`;
  const lessonTitle = (slug: string) => pack.lessons.find((l) => l.slug === slug)?.title ?? slug;
  const scopeText = (lessons: string[]) => (lessons.length ? lessons.map(lessonTitle).join(', ') : 'Whole subject');

  if (boot.kind === 'loading') return <Notice pack={pack} base={base} title="Loading…" actions={null} />;
  if (boot.kind === 'missing')
    return <Notice pack={pack} base={base} title="Session not found" actions={<a class="btn btn-primary" href={subject}>Back to subject</a>}>
      <p>This session isn't saved in this browser. Progress is kept per device.</p>
    </Notice>;
  if (boot.kind === 'broken')
    return <Notice pack={pack} base={base} title="Session out of date" actions={<>
      <button type="button" class="btn btn-primary" onClick={() => { deleteSession(boot.id); location.href = subject; }}>Discard it</button>
      <a class="btn" href={subject}>Back to subject</a></>}>
      <p>The questions in this subject changed since this session started, so it can't be resumed.</p>
    </Notice>;
  if (boot.kind === 'resume') {
    const f = boot.found;
    const detail = f.mode === 'learn'
      ? `Round ${f.state.round} · ${learnCounts(f.state).mastered}/${f.state.conceptIds.length} mastered`
      : `Question ${f.index + 1} of ${f.items.length} · ${f.responses.filter(Boolean).length} answered`;
    return <Notice pack={pack} base={base} title={`Unfinished ${f.mode}`} actions={<>
      <button type="button" class="btn btn-primary" onClick={() => open(f)}>Resume</button>
      <button type="button" class="btn" onClick={() => { deleteSession(f.id); begin(boot.params); }}>Start over</button></>}>
      <p>You have an unfinished {f.mode} for <b>{scopeText(f.lessons)}</b>.</p>
      <p class="hint num">{detail}</p>
    </Notice>;
  }
  if (boot.kind === 'mastered') {
    const p = boot.params;
    const concepts = scopeOf(pack, p.lessons);
    const examUrl = `${subject}study/?mode=exam${p.lessons.length ? `&lessons=${p.lessons.join(',')}` : ''}&count=${concepts.length}&feedback=end`;
    return <Notice pack={pack} base={base} title="Everything here is mastered" actions={<>
      <a class="btn btn-primary" href={examUrl}>Take an exam</a>
      <button type="button" class="btn" onClick={() => {
        saveLearnProgress(pack.id, Object.fromEntries(concepts.map((c) => [c.id, { status: 'new' as const, streak: 0, streakVariants: [] }])));
        begin(p);
      }}>Relearn from scratch</button>
      <a class="btn btn-ghost" href={subject}>Back</a></>}>
      <p>All {concepts.length} concepts in <b>{scopeText(p.lessons)}</b> are mastered on this device.</p>
    </Notice>;
  }
  if (!session) return null;
  return session.mode === 'learn'
    ? <LearnRun pack={pack} base={base} s={session as LS} update={update as (fn: (s: LS) => LS) => void} scopeText={scopeText} />
    : <QuizRun pack={pack} base={base} s={session as QS} update={update as (fn: (s: QS) => QS) => void} scopeText={scopeText} />;
}

// ---------- keyboard ----------
function useKeys(handler: (e: KeyboardEvent) => void) {
  const h = useRef(handler);
  h.current = handler;
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (document.querySelector('dialog[open]')) return;
      // Run Enter after any pending render, so "2 then Enter" typed quickly
      // checks the answer just picked instead of a stale one.
      if (enterIsPrimary(e)) {
        e.preventDefault();
        setTimeout(() => h.current(e), 0);
        return;
      }
      h.current(e);
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
}
/** Enter should trigger the primary action unless a control needs it. */
function enterIsPrimary(e: KeyboardEvent): boolean {
  if (e.key !== 'Enter' || e.repeat) return false;
  const t = e.target as HTMLElement;
  if (t.closest('[data-native-enter]') || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA') return false;
  if ((t.tagName === 'BUTTON' || t.tagName === 'A' || t.tagName === 'SUMMARY') && !t.closest('[data-answer]')) return false;
  return true;
}
const typing = (e: KeyboardEvent) => ['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName);

/** Digits 1–9 pick a choice (mcq) or toggle one (multi). */
function pickByKey(v: Variant, seed: string, r: Response, d: number): Response | null {
  const order = choiceOrder(v, seed);
  const orig = order[d];
  if (orig === undefined) return null;
  if (v.format === 'mcq') return { format: 'mcq', choice: orig };
  if (v.format === 'multi' && r.format === 'multi') {
    if (r.choices.includes(orig)) return { format: 'multi', choices: r.choices.filter((c) => c !== orig) };
    if (r.choices.length < v.answers.length) return { format: 'multi', choices: [...r.choices, orig] };
  }
  return null;
}

// ---------- Practice / Exam ----------
interface QuizRunProps { pack: QuizPack; base: string; s: QS; update: (fn: (s: QS) => QS) => void; scopeText: (l: string[]) => string }

function QuizRun({ pack, base, s, update, scopeText }: QuizRunProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [now, setNow] = useState(Date.now());
  const active = useRef<number | null>(null);
  const sRef = useRef(s);
  sRef.current = s;

  const n = s.items.length;
  const i = Math.min(s.index, n - 1);
  const instant = s.settings.feedback === 'instant';
  const done = !!s.submittedAt;
  const limit = s.settings.timer ? s.settings.timer * 60000 : null;

  // Time on task: counts only while the page is open and visible.
  const flushTime = (keepRunning: boolean) => {
    const since = active.current;
    const t = Date.now();
    active.current = keepRunning ? t : null;
    if (since !== null) update((x) => ({ ...x, elapsedMs: (x.elapsedMs ?? 0) + (t - since) }));
  };
  useEffect(() => {
    if (done) return;
    active.current = document.visibilityState === 'visible' ? Date.now() : null;
    const tick = setInterval(() => setNow(Date.now()), 250);
    const save = setInterval(() => active.current !== null && flushTime(true), 5000);
    const vis = () => (document.visibilityState === 'visible' ? (active.current = Date.now()) : flushTime(false));
    const hide = () => flushTime(false);
    document.addEventListener('visibilitychange', vis);
    addEventListener('pagehide', hide);
    return () => {
      clearInterval(tick);
      clearInterval(save);
      document.removeEventListener('visibilitychange', vis);
      removeEventListener('pagehide', hide);
      if (active.current !== null) flushTime(false);
    };
  }, [done]);
  const elapsed = (s.elapsedMs ?? 0) + (active.current !== null && !done ? Math.max(0, now - active.current) : 0);
  const remaining = limit !== null ? limit - elapsed : null;

  const resolved = useMemo(() => s.items.map((it) => findVariant(pack.concepts, it)), [s.id]);
  const { concept, variant } = resolved[i];
  const seed = seedOf(s, variant);
  const eff = effectiveResponse(variant, s.responses[i], seed);
  const isChecked = s.checked[i] || done;
  const g = isChecked ? grade(variant, eff) : undefined;
  const canCheck = !isChecked && isAnswered(variant, eff);
  const flagged = s.flagged ?? s.items.map(() => false);

  const gradeAt = (k: number, x: QS = s) => {
    const { variant: v } = resolved[k];
    const r = effectiveResponse(v, x.responses[k], seedOf(x, v));
    return { r, g: grade(v, r) };
  };

  useEffect(() => { scrollTo({ top: 0 }); }, [i, done]);

  const setResponse = (r: Response) => {
    if (isChecked) return;
    update((x) => { const responses = [...x.responses]; responses[i] = r; return { ...x, responses }; });
  };
  const go = (k: number) => {
    if (k < 0 || k >= n) return;
    update((x) => ({ ...x, index: k }));
  };
  const check = () => {
    if (!canCheck) return;
    const res = grade(variant, eff);
    recordAnswer({ packId: pack.id, conceptId: concept.id, variantId: variant.id, mode: s.mode, score: res.score, correct: res.correct });
    update((x) => {
      const responses = [...x.responses];
      responses[i] = eff;
      const checked = [...x.checked];
      checked[i] = true;
      return { ...x, responses, checked };
    });
  };
  const toggleFlag = () => update((x) => {
    const f = [...(x.flagged ?? x.items.map(() => false))];
    f[i] = !f[i];
    return { ...x, flagged: f };
  });
  const submit = (timedOut = false) => {
    if (sRef.current.submittedAt) return;
    flushTime(false);
    setConfirm(false);
    setNavOpen(false);
    const cur = sRef.current;
    const results = cur.items.map((_, k) => gradeAt(k, cur));
    cur.items.forEach((it, k) => {
      if (!cur.checked[k]) recordAnswer({ packId: pack.id, conceptId: it.conceptId, variantId: it.variantId, mode: cur.mode, score: results[k].g.score, correct: results[k].g.correct });
    });
    const score = results.reduce((a, x) => a + x.g.score, 0);
    if (cur.mode === 'practice') {
      const byLesson = new Map<string, number[]>();
      cur.items.forEach((_, k) => {
        const l = resolved[k].concept.lesson;
        byLesson.set(l, [...(byLesson.get(l) ?? []), results[k].g.score]);
      });
      for (const [l, xs] of byLesson) savePracticeBest(pack.id, l, xs.reduce((a, b) => a + b, 0) / xs.length);
    }
    update((x) => ({ ...x, responses: results.map((y) => y.r), checked: x.items.map(() => true), submittedAt: Date.now(), score, timedOut }));
  };

  // Time's up.
  useEffect(() => { if (!done && remaining !== null && remaining <= 0) submit(true); }, [remaining !== null && remaining <= 0, done]);

  const unanswered = s.items.filter((_, k) => !s.checked[k] && s.responses[k] === null && resolved[k].variant.format !== 'order').length;
  const unchecked = s.checked.filter((c) => !c).length;
  const finish = () => {
    if (instant && unchecked === 0) return submit();
    setNavOpen(false);
    setConfirm(true);
  };

  const primary = () => {
    if (done) return;
    if (instant) {
      if (!isChecked) return check();
      return i < n - 1 ? go(i + 1) : finish();
    }
    return i < n - 1 ? go(i + 1) : finish();
  };

  useKeys((e) => {
    if (done) return;
    if (enterIsPrimary(e)) { e.preventDefault(); primary(); return; }
    if (typing(e)) return;
    if (/^[1-9]$/.test(e.key) && !isChecked) {
      const r = pickByKey(variant, seed, eff, Number(e.key) - 1);
      if (r) { e.preventDefault(); setResponse(r); }
    } else if (e.key === 'ArrowRight' && !(e.target as HTMLElement).closest('[data-answer]')) go(i + 1);
    else if (e.key === 'ArrowLeft' && !(e.target as HTMLElement).closest('[data-answer]')) go(i - 1);
  });

  const modeLabel = s.mode === 'practice' ? 'Practice' : `Exam · ${instant ? 'instant feedback' : 'feedback at end'}`;
  const answeredCount = s.items.filter((_, k) => s.checked[k] || s.responses[k] !== null).length;

  if (done) return <QuizResults pack={pack} base={base} s={s} resolved={resolved} gradeAt={gradeAt} scopeText={scopeText} />;

  const timer = remaining !== null && (
    <span class={`timer num ${remaining < 60000 ? 'crit' : remaining < 300000 ? 'warn' : ''}`} role="timer" aria-label={`Time remaining ${fmtTime(remaining)}`}>
      {I.clock}{fmtTime(remaining)}
    </span>
  );

  const status = (k: number) => {
    if (s.checked[k]) { const x = gradeAt(k).g; return x.correct ? 'ok' : x.score > 0 ? 'part' : 'bad'; }
    return s.responses[k] !== null ? 'ans' : '';
  };
  const grid = (
    <NavGrid
      count={n}
      current={i}
      status={status}
      flagged={(k) => !instant && !!flagged[k]}
      onPick={(k) => { go(k); setNavOpen(false); }}
      legend={instant ? ['ok', 'part', 'bad', 'ans'] : ['ans', 'flag']}
    />
  );
  const finishLabel = s.mode === 'practice' ? 'Finish practice' : 'Submit exam';

  const side = (
    <div class="panel side-panel">
      <div class="panel-head"><span>Navigator</span><span class="num">{answeredCount}/{n}</span></div>
      <div class="panel-body">
        {grid}
        <button type="button" class="btn btn-block btn-dark" style={{ marginTop: 14 }} onClick={finish}>{finishLabel}</button>
        <p class="hint keys">Keys: <kbd>1</kbd>–<kbd>9</kbd> choose · <kbd>Enter</kbd> {instant ? 'check / next' : 'next'} · <kbd>←</kbd><kbd>→</kbd> move</p>
      </div>
    </div>
  );

  const centre = instant
    ? <button type="button" class="btn btn-primary qnav-main" disabled={!isChecked && !canCheck} onClick={primary}>
        {!isChecked ? 'Check' : i < n - 1 ? <>Next{I.next}</> : s.mode === 'practice' ? 'See results' : 'Finish'}
      </button>
    : <button type="button" class={`btn qnav-main ${flagged[i] ? 'flag-on' : ''}`} aria-pressed={!!flagged[i]} onClick={toggleFlag}>
        {I.flag}{flagged[i] ? 'Flagged' : 'Flag'}
      </button>;

  return (
    <Chrome
      pack={pack} base={base} mode={modeLabel}
      counter={`Question ${i + 1} of ${n}`}
      subRight={<>{answeredCount} answered{!limit && s.mode === 'exam' ? <> · {fmtTime(elapsed)}</> : null}</>}
      right={timer}
      progress={answeredCount / n}
      progressLabel={`${answeredCount} of ${n} answered`}
      side={side}
      nav={<>
        <button type="button" class="btn qnav-btn" disabled={i === 0} onClick={() => go(i - 1)} aria-label="Previous question">{I.prev}<span class="qnav-l">Previous</span></button>
        <button type="button" class="btn qnav-btn qnav-grid" onClick={() => setNavOpen(true)} aria-label={`Question navigator, question ${i + 1} of ${n}`}>{I.grid}<span class="num">{i + 1}/{n}</span></button>
        {centre}
        {instant && isChecked
          ? <span class="qnav-btn qnav-spacer" aria-hidden="true" />
          : i < n - 1
          ? <button type="button" class={`btn qnav-btn ${!instant ? 'btn-primary' : ''}`} onClick={() => go(i + 1)} aria-label={instant ? 'Skip to next question' : 'Next question'}><span class="qnav-l">{instant ? 'Skip' : 'Next'}</span>{I.next}</button>
          : <button type="button" class={`btn qnav-btn ${!instant ? 'btn-primary' : ''}`} onClick={finish} aria-label={finishLabel}><span class="qnav-l">{instant ? 'Finish' : 'Submit'}</span>{I.next}</button>}
      </>}
    >
      <section class="panel qpanel" aria-label={`Question ${i + 1}`} key={variant.id}>
        <Question variant={variant} seed={seed} response={s.responses[i]} onChange={setResponse} checked={isChecked} grade={g} number={i + 1} />
        {isChecked && g && <Feedback v={variant} grade={g} />}
        {!isChecked && instant && <p class="hint q-foot">{canCheck ? 'Press Check (or Enter) to see if you are right.' : variant.format === 'multi' ? `Select ${variant.answers.length} answers to check.` : 'Answer to check.'}</p>}
      </section>

      {navOpen && (
        <Modal title="Navigator" onClose={() => setNavOpen(false)} foot={<>
          <button type="button" class="btn" onClick={() => setNavOpen(false)}>Return</button>
          <button type="button" class="btn btn-dark" onClick={finish}>{finishLabel}</button></>}>
          <p class="hint num" style={{ marginTop: 0 }}>{answeredCount} of {n} answered{!instant && flagged.some(Boolean) ? ` · ${flagged.filter(Boolean).length} flagged` : ''}</p>
          {grid}
        </Modal>
      )}
      {confirm && (
        <Modal title={finishLabel} onClose={() => setConfirm(false)} foot={<>
          <button type="button" class="btn" onClick={() => setConfirm(false)}>Keep working</button>
          <button type="button" class="btn btn-primary" onClick={() => submit()}>{finishLabel}</button></>}>
          {instant
            ? <p>{unchecked} question{unchecked === 1 ? ' has' : 's have'} not been checked. {unchecked === 1 ? 'It' : 'They'} will be scored as {unchecked === 1 ? 'it stands' : 'they stand'}.</p>
            : <>
                <p>Once submitted, answers can't be changed.</p>
                <ul class="confirm-stats num">
                  <li><b>{n - unanswered}</b> answered</li>
                  <li class={unanswered ? 'warn' : ''}><b>{unanswered}</b> unanswered</li>
                  <li><b>{flagged.filter(Boolean).length}</b> flagged</li>
                  {remaining !== null && <li><b>{fmtTime(remaining)}</b> left</li>}
                </ul>
              </>}
        </Modal>
      )}
    </Chrome>
  );
}

function NavGrid({ count, current, status, flagged, onPick, legend }: {
  count: number; current: number; status: (k: number) => string; flagged: (k: number) => boolean; onPick: (k: number) => void; legend: string[];
}) {
  const names: Record<string, string> = { ok: 'Correct', part: 'Partial', bad: 'Incorrect', ans: 'Answered', flag: 'Flagged', '': 'Not answered' };
  return (
    <>
      <ol class="navgrid">
        {Array.from({ length: count }, (_, k) => {
          const st = status(k);
          const f = flagged(k);
          return (
            <li key={k}>
              <button type="button" class={`ng s-${st || 'none'} ${k === current ? 'cur' : ''} ${f ? 'flagged' : ''}`}
                aria-current={k === current ? 'step' : undefined}
                aria-label={`Question ${k + 1}: ${names[st]}${f ? ', flagged' : ''}`} onClick={() => onPick(k)}>
                <span class="num">{k + 1}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <ul class="legend">
        {[...legend, ''].map((l) => <li key={l}><span class={`ng-sw s-${l || 'none'} ${l === 'flag' ? 'flagged' : ''}`} aria-hidden="true" />{names[l]}</li>)}
      </ul>
    </>
  );
}

function QuizResults({ pack, base, s, resolved, gradeAt, scopeText }: {
  pack: QuizPack; base: string; s: QS; resolved: { concept: Concept; variant: Variant }[];
  gradeAt: (k: number) => { r: Response; g: Grade }; scopeText: (l: string[]) => string;
}) {
  const [filter, setFilter] = useState<'all' | 'wrong'>('all');
  const n = s.items.length;
  const results = s.items.map((_, k) => gradeAt(k));
  const score = s.score ?? results.reduce((a, x) => a + x.g.score, 0);
  const frac = score / n;
  const correct = results.filter((x) => x.g.correct).length;
  const partial = results.filter((x) => !x.g.correct && x.g.score > 0).length;
  const lessons = pack.lessons
    .map((l) => {
      const ks = s.items.map((_, k) => k).filter((k) => resolved[k].concept.lesson === l.slug);
      return { l, n: ks.length, score: ks.reduce((a, k) => a + results[k].g.score, 0) };
    })
    .filter((x) => x.n > 0);
  const subject = `${base}${pack.id}/`;
  const again = s.mode === 'practice'
    ? `${subject}study/?mode=practice&lessons=${s.lessons.join(',')}`
    : `${subject}study/?mode=exam${s.lessons.length ? `&lessons=${s.lessons.join(',')}` : ''}&count=${s.settings.count}&feedback=${s.settings.feedback}${s.settings.timer ? `&timer=${s.settings.timer}` : ''}`;
  const shown = s.items.map((_, k) => k).filter((k) => filter === 'all' || !results[k].g.correct);
  const title = s.mode === 'practice' ? 'Practice results' : 'Exam results';

  return (
    <Chrome
      pack={pack} base={base} mode={title}
      counter={`Score report · ${n} question${n === 1 ? '' : 's'}`}
      subRight={<>{correct} correct</>}
      progress={frac}
      progressLabel={`Score ${pct(frac)}`}
      nav={<>
        <a class="btn qnav-btn" href={subject}>{I.prev}<span class="qnav-l">Subject</span></a>
        <a class="btn btn-primary qnav-main" href={again}>{s.mode === 'practice' ? 'Practise again' : 'New exam, same settings'}</a>
      </>}
    >
      <section class="panel qpanel report">
        <div class="report-top">
          <div class="big-score">
            <span class="big-num num">{pct(frac)}</span>
            <span class="hint num">{+score.toFixed(2)} / {n} points</span>
          </div>
          <dl class="report-stats num">
            <div><dt>Correct</dt><dd>{correct}</dd></div>
            <div><dt>Partial</dt><dd>{partial}</dd></div>
            <div><dt>Incorrect</dt><dd>{n - correct - partial}</dd></div>
            <div><dt>Time</dt><dd>{fmtTime(s.elapsedMs ?? 0)}</dd></div>
          </dl>
        </div>
        {s.timedOut && <p class="timeout-note">{I.clock} Time ran out. The exam was submitted automatically.</p>}
        <p class="hint" style={{ margin: '10px 0 0' }}>{scopeText(s.lessons)}{s.mode === 'exam' ? ` · ${s.settings.feedback === 'instant' ? 'instant feedback' : 'feedback at end'}${s.settings.timer ? ` · ${s.settings.timer} min limit` : ''}` : ''} · partial credit counts</p>
        {lessons.length > 1 && (
          <table class="breakdown">
            <caption class="label-sm">By lesson</caption>
            <tbody>
              {lessons.map((x) => (
                <tr key={x.l.slug}>
                  <th scope="row">{x.l.title}</th>
                  <td class="bd-bar"><span class="meter"><span style={{ width: pct(x.score / x.n) }} /></span></td>
                  <td class="num r">{pct(x.score / x.n)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section class="review section" aria-labelledby="rv-h">
        <div class="review-head">
          <h2 id="rv-h" class="label-sm">Review</h2>
          <div class="seg seg-sm">
            <label><input type="radio" name="rvf" checked={filter === 'all'} onChange={() => setFilter('all')} />All {n}</label>
            <label><input type="radio" name="rvf" checked={filter === 'wrong'} onChange={() => setFilter('wrong')} />Not fully right {n - correct}</label>
          </div>
        </div>
        {shown.length === 0 && <p class="panel empty">Every answer was fully right.</p>}
        {shown.map((k) => (
          <ReviewItem key={k} n={k + 1} title={resolved[k].concept.title} lesson={pack.lessons.find((l) => l.slug === resolved[k].concept.lesson)?.title ?? ''}
            v={resolved[k].variant} r={results[k].r} g={results[k].g} open={!results[k].g.correct} />
        ))}
      </section>
    </Chrome>
  );
}

// ---------- Learn ----------
interface LearnRunProps { pack: QuizPack; base: string; s: LS; update: (fn: (s: LS) => LS) => void; scopeText: (l: string[]) => string }

function LearnRun({ pack, base, s, update, scopeText }: LearnRunProps) {
  const [navOpen, setNavOpen] = useState(false);
  const st = s.state;
  const concepts = useMemo(() => pack.concepts.filter((c) => st.conceptIds.includes(c.id)), [s.id]);
  const counts = learnCounts(st);
  const total = st.conceptIds.length;
  const pending = s.pending ?? null;
  const finished = !!s.finishedAt;
  const summary = !finished && !pending && isRoundOver(st);
  const item = pending ? pending.item : currentItem(st);
  const subject = `${base}${pack.id}/`;

  useEffect(() => { scrollTo({ top: 0 }); }, [st.round, st.index, finished, summary]);

  const resolved = item ? findVariant(pack.concepts, item) : null;
  const variant = resolved?.variant;
  const seed = variant ? seedOf(s, variant) : '';
  const eff = variant ? effectiveResponse(variant, pending ? pending.response : s.draft, seed) : null;
  const canCheck = !!variant && !pending && isAnswered(variant, eff!);

  const setDraft = (r: Response) => { if (!pending) update((x) => ({ ...x, draft: r })); };
  const check = () => {
    if (!canCheck || !variant || !item || !eff) return;
    const g = grade(variant, eff);
    recordAnswer({ packId: pack.id, conceptId: item.conceptId, variantId: item.variantId, mode: 'learn', score: g.score, correct: g.correct });
    const rr = [...(s.roundResponses ?? [])];
    rr[st.index] = eff;
    const next = answerLearn(st, g.correct);
    saveLearnProgress(pack.id, next.progress);
    const t = s.totals ?? { answered: 0, correct: 0 };
    update((x) => ({ ...x, state: next, pending: { item, response: eff, grade: g }, draft: null, roundResponses: rr, totals: { answered: t.answered + 1, correct: t.correct + (g.correct ? 1 : 0) } }));
  };
  const cont = () => update((x) => ({ ...x, pending: null, ...(isFinished(x.state) ? { finishedAt: Date.now() } : {}) }));
  const newRound = () => update((x) => ({ ...x, state: nextRound(x.state, concepts), roundResponses: [] }));

  const primary = () => (finished ? undefined : summary ? newRound() : pending ? cont() : check());
  useKeys((e) => {
    if (finished) return;
    if (enterIsPrimary(e)) { e.preventDefault(); primary(); return; }
    if (typing(e) || summary || pending || !variant || !eff) return;
    if (/^[1-9]$/.test(e.key)) {
      const r = pickByKey(variant, seed, eff, Number(e.key) - 1);
      if (r) { e.preventDefault(); setDraft(r); }
    }
  });

  const pos = pending ? st.index : st.index + 1;
  const roundLen = st.items.length;
  const statusBar = <StatusCounts counts={counts} total={total} />;

  const roundStatus = (k: number) => (k < st.results.length ? (st.results[k].correct ? 'ok' : 'bad') : '');
  const grid = <NavGrid count={roundLen} current={summary || finished ? -1 : pending ? st.index - 1 : st.index} status={roundStatus} flagged={() => false} onPick={() => setNavOpen(false)} legend={['ok', 'bad']} />;
  const side = (
    <div class="panel side-panel">
      <div class="panel-head"><span>Round {st.round}</span><span class="num">{st.results.length}/{roundLen}</span></div>
      <div class="panel-body">
        {grid}
        <div class="side-sep" />
        <p class="label-sm">Concepts</p>
        {statusBar}
        <p class="hint keys">Keys: <kbd>1</kbd>–<kbd>9</kbd> choose · <kbd>Enter</kbd> check / continue</p>
      </div>
    </div>
  );

  const nav = finished ? <>
      <a class="btn qnav-btn" href={subject}>{I.prev}<span class="qnav-l">Subject</span></a>
      <a class="btn btn-primary qnav-main" href={`${subject}study/?mode=exam${s.lessons.length ? `&lessons=${s.lessons.join(',')}` : ''}&count=${total}&feedback=end`}>Take an exam</a>
    </> : <>
      <button type="button" class="btn qnav-btn" disabled aria-label="Previous (not available in Learn)">{I.prev}<span class="qnav-l">Previous</span></button>
      <button type="button" class="btn qnav-btn qnav-grid" onClick={() => setNavOpen(true)} aria-label={`Round map, question ${Math.max(1, pos)} of ${roundLen}`}>{I.grid}<span class="num">{summary ? roundLen : Math.max(1, pos)}/{roundLen}</span></button>
      <button type="button" class="btn btn-primary qnav-main" disabled={!summary && !pending && !canCheck} onClick={primary}>
        {summary ? `Start round ${st.round + 1}` : pending ? (isFinished(st) ? 'Finish' : st.index >= roundLen ? 'Round summary' : <>Continue{I.next}</>) : 'Check'}
      </button>
      <button type="button" class="btn qnav-btn" disabled aria-label="Next (answer to continue)"><span class="qnav-l">Next</span>{I.next}</button>
    </>;

  const missed = st.results.map((r, k) => ({ r, k })).filter((x) => !x.r.correct);
  const missedList = missed.length > 0 && (
    <section class="review section" aria-labelledby="missed-h">
      <h2 id="missed-h" class="label-sm">Missed this round · {missed.length}</h2>
      {missed.map(({ r, k }) => {
        const fv = findVariant(pack.concepts, r);
        const resp = s.roundResponses?.[k];
        return <ReviewItem key={k} n={k + 1} title={fv.concept.title} lesson={pack.lessons.find((l) => l.slug === fv.concept.lesson)?.title ?? ''}
          v={fv.variant} r={resp} g={grade(fv.variant, resp ?? undefined)} open />;
      })}
    </section>
  );
  const roundCorrect = st.results.filter((r) => r.correct).length;

  return (
    <Chrome
      pack={pack} base={base}
      mode={`Learn · ${scopeText(s.lessons)}`}
      counter={finished ? 'Complete' : summary ? `Round ${st.round} complete` : `Question ${pos} of ${roundLen}`}
      subRight={<>Round {st.round} · Mastered {counts.mastered}/{total}</>}
      progress={counts.mastered / total}
      progressLabel={`${counts.mastered} of ${total} concepts mastered`}
      side={finished ? undefined : side}
      nav={nav}
    >
      {finished && (
        <section class="panel qpanel report finish">
          <div class="finish-mark"><Mark ok /></div>
          <h2>All {total} concepts mastered</h2>
          <p class="hint">{scopeText(s.lessons)} · each concept answered correctly twice in a row, on different questions.</p>
          <dl class="report-stats num">
            <div><dt>Rounds</dt><dd>{st.round}</dd></div>
            <div><dt>Answers</dt><dd>{s.totals?.answered ?? '—'}</dd></div>
            <div><dt>First-time right</dt><dd>{s.totals ? pct(s.totals.correct / Math.max(1, s.totals.answered)) : '—'}</dd></div>
          </dl>
          <div class="btn-row" style={{ marginTop: 16 }}>
            <a class="btn" href={subject}>Back to subject</a>
          </div>
        </section>
      )}
      {finished && missedList}

      {summary && (
        <>
          <section class="panel qpanel report">
            <p class="eyebrow">Round {st.round} summary</p>
            <h2 class="round-h num">{roundCorrect} of {st.results.length} correct</h2>
            {statusBar}
            <p class="hint" style={{ margin: '12px 0 0' }}>Next round: up to {ROUND_SIZE} questions — retries first, then familiar concepts, then new ones. Retries come back as a different question.</p>
          </section>
          {missedList}
        </>
      )}

      {!finished && !summary && variant && eff && (
        <section class="panel qpanel" aria-label={`Question ${pos}`} key={`${st.round}-${variant.id}`}>
          <Question variant={variant} seed={seed} response={eff} onChange={setDraft} checked={!!pending} grade={pending?.grade} number={pos} />
          {pending && <Feedback v={variant} grade={pending.grade} learn />}
          {pending && <LearnStatusLine st={st} conceptId={pending.item.conceptId} />}
        </section>
      )}

      {navOpen && (
        <Modal title={`Round ${st.round}`} onClose={() => setNavOpen(false)} foot={<button type="button" class="btn" onClick={() => setNavOpen(false)}>Close</button>}>
          <p class="hint" style={{ marginTop: 0 }}>Learn goes forward only. Answered questions in this round:</p>
          {grid}
          <div class="side-sep" />
          {statusBar}
        </Modal>
      )}
    </Chrome>
  );
}

function StatusCounts({ counts, total }: { counts: Record<'new' | 'familiar' | 'retry' | 'mastered', number>; total: number }) {
  const rows = [
    ['mastered', 'Mastered'],
    ['familiar', 'Familiar'],
    ['retry', 'Retry'],
    ['new', 'New'],
  ] as const;
  return (
    <div class="status-counts">
      <div class="stack-bar" aria-hidden="true">
        {rows.map(([k]) => <span key={k} class={`sb-${k}`} style={{ width: `${(counts[k] / total) * 100}%` }} />)}
      </div>
      <dl class="sc-grid num">
        {rows.map(([k, label]) => <div key={k} class={`sc sc-${k}`}><dt><span class={`sw sb-${k}`} aria-hidden="true" />{label}</dt><dd>{counts[k]}</dd></div>)}
      </dl>
    </div>
  );
}

function LearnStatusLine({ st, conceptId }: { st: LS['state']; conceptId: string }) {
  const p = st.progress[conceptId];
  const text = p.status === 'mastered' ? 'Concept mastered.' : p.status === 'familiar' ? 'One more correct answer, on a different question, to master it.' : 'Marked for retry — it comes back next round as a different question.';
  return <p class={`learn-line ll-${p.status}`}><span class={`sw sb-${p.status}`} aria-hidden="true" />{text}</p>;
}
