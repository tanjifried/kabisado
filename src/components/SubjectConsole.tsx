import { useEffect, useMemo, useState } from 'preact/hooks';
import {
  deleteSession, findResumable, learnProgress, listSessions, masteredCount, practiceBest, resetPack,
  type Session,
} from '../lib/engine/storage.ts';

export interface LessonInfo { slug: string; title: string; summary: string; conceptIds: string[] }
interface Props { packId: string; title: string; base: string; lessons: LessonInfo[] }

type Tab = 'learn' | 'exam';

const ago = (t: number) => {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
};

const pct = (x: number | undefined) => (x === undefined ? '—' : `${Math.round(x * 100)}%`);

export default function SubjectConsole({ packId, base, lessons }: Props) {
  const [ready, setReady] = useState(false);
  const [tick, setTick] = useState(0); // bump to re-read storage
  const [tab, setTab] = useState<Tab>('learn');
  const [scopeAll, setScopeAll] = useState(true);
  const [chosen, setChosen] = useState<string[]>([]);
  const [count, setCount] = useState(10);
  const [feedback, setFeedback] = useState<'instant' | 'end'>('end');
  const [timerOn, setTimerOn] = useState(false);
  const [minutes, setMinutes] = useState(15);

  useEffect(() => {
    setReady(true);
    try {
      const saved = JSON.parse(localStorage.getItem(`kabisado-console:setup:${packId}`) ?? 'null');
      if (saved) {
        setTab(saved.tab ?? 'learn');
        setFeedback(saved.feedback ?? 'end');
        setTimerOn(!!saved.timerOn);
        setMinutes(saved.minutes ?? 15);
        if (saved.count) setCount(saved.count);
      }
    } catch { /* ignore */ }
    const onShow = () => setTick((t) => t + 1);
    addEventListener('pageshow', onShow);
    return () => removeEventListener('pageshow', onShow);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(`kabisado-console:setup:${packId}`, JSON.stringify({ tab, feedback, timerOn, minutes, count })); } catch { /* ignore */ }
  }, [ready, tab, feedback, timerOn, minutes, count]);

  const scope = scopeAll ? [] : lessons.filter((l) => chosen.includes(l.slug)).map((l) => l.slug);
  const scopeLessons = scopeAll ? lessons : lessons.filter((l) => chosen.includes(l.slug));
  const scopeConcepts = scopeLessons.flatMap((l) => l.conceptIds);
  const max = scopeConcepts.length;
  const n = Math.max(1, Math.min(count, max || 1));
  const scopeEmpty = !scopeAll && scope.length === 0;

  const stats = useMemo(() => {
    if (!ready) return null;
    const progress = learnProgress(packId);
    return {
      progress,
      lessons: lessons.map((l) => ({ mastered: masteredCount(packId, l.conceptIds), best: practiceBest(packId, l.slug) })),
      open: listSessions(packId).filter((s) => (s.mode === 'learn' ? !s.finishedAt : !s.submittedAt)),
    };
  }, [ready, tick]);

  const resumable = ready && !scopeEmpty ? findResumable(packId, tab, scope) : undefined;
  const scopeMastered = stats ? scopeConcepts.filter((id) => stats.progress[id]?.status === 'mastered').length : 0;

  const studyUrl = (q: Record<string, string>) => `${base}${packId}/study/?${new URLSearchParams(q).toString()}`;
  const startUrl = () => {
    const q: Record<string, string> = { mode: tab };
    if (scope.length) q.lessons = scope.join(',');
    if (tab === 'exam') {
      q.count = String(n);
      q.feedback = feedback;
      if (timerOn) q.timer = String(minutes);
    }
    return studyUrl(q);
  };

  const lessonName = (slug: string) => lessons.find((l) => l.slug === slug)?.title ?? slug;
  const describe = (s: Session) => {
    const scopeText = s.lessons.length ? s.lessons.map(lessonName).join(', ') : 'Whole subject';
    if (s.mode === 'learn') {
      const ids = s.state.conceptIds;
      const m = ids.filter((id) => s.state.progress[id]?.status === 'mastered').length;
      return { title: 'Learn', scopeText, detail: `Round ${s.state.round} · ${m}/${ids.length} mastered` };
    }
    const answered = s.responses.filter(Boolean).length;
    const title = s.mode === 'exam' ? 'Exam' : 'Practice';
    const extra = s.mode === 'exam' ? ` · ${s.settings.feedback === 'instant' ? 'instant feedback' : 'feedback at end'}${s.settings.timer ? ` · ${s.settings.timer} min` : ''}` : '';
    return { title, scopeText, detail: `Q${s.index + 1} · ${answered}/${s.items.length} answered${extra}` };
  };

  const discard = (id: string) => { deleteSession(id); setTick((t) => t + 1); };
  const toggle = (slug: string) => setChosen((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]));

  return (
    <div class="subject-grid">
      <div>
        <section class="panel" aria-labelledby="lessons-h">
          <div class="panel-head"><span id="lessons-h">Lessons</span><span class="num">{lessons.length}</span></div>
          <ol class="lgrid" role="list">
            <li class="lgrid-row lgrid-head" aria-hidden="true">
              <span>#</span><span>Lesson</span><span class="r">Mastered</span><span class="r">Best practice</span><span></span>
            </li>
            {lessons.map((l, i) => {
              const st = stats?.lessons[i];
              const m = st?.mastered ?? 0;
              return (
                <li class="lgrid-row" key={l.slug}>
                  <span class="lg-n mono">{String(i + 1).padStart(2, '0')}</span>
                  <div class="lg-main">
                    <a class="lesson-title" href={`${base}${packId}/${l.slug}/`}>{l.title}</a>
                    <div class="lesson-sum">{l.summary}</div>
                  </div>
                  <div class="lg-stat r">
                    <span class="lg-k">Mastered</span>
                    <span class="num"><b>{m}</b>/{l.conceptIds.length}</span>
                    <span class="meter mini" aria-hidden="true"><span style={{ width: `${(m / l.conceptIds.length) * 100}%` }} /></span>
                  </div>
                  <div class="lg-stat r">
                    <span class="lg-k">Best practice</span>
                    <span class="num"><b>{pct(st?.best)}</b></span>
                  </div>
                  <div class="lg-act">
                    <a class="btn btn-sm" href={`${base}${packId}/${l.slug}/`}>Read</a>
                    <a class="btn btn-sm" href={studyUrl({ mode: 'practice', lessons: l.slug })}>Practice</a>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {stats && stats.open.length > 0 && (
          <section class="panel section" aria-labelledby="open-h">
            <div class="panel-head"><span id="open-h">Unfinished sessions</span><span class="num">{stats.open.length}</span></div>
            {stats.open.map((s) => {
              const d = describe(s);
              return (
                <div class="sess" key={s.id}>
                  <div class="sess-info">
                    <b>{d.title}</b> · {d.scopeText}
                    <div class="sub num">{d.detail} · started {ago(s.startedAt)}</div>
                  </div>
                  <div class="btn-row">
                    <a class="btn btn-sm btn-primary" href={studyUrl({ mode: s.mode, session: s.id })}>Resume</a>
                    <button type="button" class="btn btn-sm btn-ghost" onClick={() => discard(s.id)}>Discard</button>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>

      <aside class="subject-side">
        <section class="panel" aria-label="Start a session">
          <div class="tabs" role="tablist">
            <button type="button" role="tab" id="tab-learn" aria-controls="tabpanel" aria-selected={tab === 'learn'} onClick={() => setTab('learn')}>Learn</button>
            <button type="button" role="tab" id="tab-exam" aria-controls="tabpanel" aria-selected={tab === 'exam'} onClick={() => setTab('exam')}>Exam</button>
          </div>
          <div class="panel-body" id="tabpanel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            <p class="hint" style={{ marginTop: 0 }}>
              {tab === 'learn'
                ? 'Master concepts in rounds of up to 7. A concept is mastered after 2 correct answers in a row on different questions.'
                : 'One question per concept, spread across lessons. Partial credit counts.'}
            </p>

            <fieldset>
              <legend class="label">Scope</legend>
              <div class="seg">
                <label><input type="radio" name="scope" checked={scopeAll} onChange={() => setScopeAll(true)} />Whole subject</label>
                <label><input type="radio" name="scope" checked={!scopeAll} onChange={() => setScopeAll(false)} />Choose lessons</label>
              </div>
              {!scopeAll && (
                <div class="scope-list">
                  {lessons.map((l) => (
                    <label key={l.slug}>
                      <span class="check"><input type="checkbox" checked={chosen.includes(l.slug)} onChange={() => toggle(l.slug)} /><span class="box" /></span>
                      <span>{l.title}</span>
                      <span class="cnt">{l.conceptIds.length}</span>
                    </label>
                  ))}
                </div>
              )}
              <p class="hint num" style={{ margin: '8px 0 0' }}>
                {scopeEmpty ? 'Choose at least one lesson.' : `${max} concepts in scope${tab === 'learn' && stats ? ` · ${scopeMastered} mastered` : ''}`}
              </p>
            </fieldset>

            {tab === 'exam' && (
              <>
                <div class="field">
                  <span class="label" id="count-l">Questions</span>
                  <div class="stepper" role="group" aria-labelledby="count-l">
                    <button type="button" aria-label="Fewer questions" disabled={n <= 1} onClick={() => setCount(n - 1)}>−</button>
                    <input type="number" inputMode="numeric" min={1} max={max} value={n} aria-labelledby="count-l"
                      onInput={(e) => { const v = parseInt((e.target as HTMLInputElement).value, 10); if (Number.isFinite(v)) setCount(v); }} />
                    <button type="button" aria-label="More questions" disabled={n >= max} onClick={() => setCount(n + 1)}>+</button>
                  </div>
                  <span class="hint num">Max {max} (one per concept)</span>
                </div>
                <fieldset>
                  <legend class="label">Feedback</legend>
                  <div class="seg">
                    <label><input type="radio" name="fb" checked={feedback === 'instant'} onChange={() => setFeedback('instant')} />Instant</label>
                    <label><input type="radio" name="fb" checked={feedback === 'end'} onChange={() => setFeedback('end')} />After submitting</label>
                  </div>
                </fieldset>
                <fieldset>
                  <legend class="label">Timer</legend>
                  <div class="timer-row">
                    <div class="seg">
                      <label><input type="radio" name="tm" checked={!timerOn} onChange={() => setTimerOn(false)} />Off</label>
                      <label><input type="radio" name="tm" checked={timerOn} onChange={() => setTimerOn(true)} />On</label>
                    </div>
                    {timerOn && (
                      <div class="stepper" role="group" aria-label="Minutes">
                        <button type="button" aria-label="Less time" disabled={minutes <= 1} onClick={() => setMinutes(Math.max(1, minutes - (minutes > 5 ? 5 : 1)))}>−</button>
                        <input type="number" inputMode="numeric" min={1} max={300} value={minutes} aria-label="Minutes"
                          onInput={(e) => { const v = parseInt((e.target as HTMLInputElement).value, 10); if (Number.isFinite(v) && v > 0) setMinutes(Math.min(300, v)); }} />
                        <button type="button" aria-label="More time" onClick={() => setMinutes(Math.min(300, minutes < 5 ? minutes + 1 : minutes + 5))}>+</button>
                      </div>
                    )}
                  </div>
                  {timerOn && <span class="hint">Minutes. Pauses while the exam is closed; submits itself at 0:00.</span>}
                </fieldset>
              </>
            )}

            {resumable && (
              <div class="resume-box">
                <p><b>Unfinished {tab} for this scope.</b><br /><span class="num">{describe(resumable).detail}</span> · started {ago(resumable.startedAt)}</p>
                <div class="btn-row">
                  <a class="btn btn-primary" href={studyUrl({ mode: tab, session: resumable.id })}>Resume</a>
                  <a class="btn" href={startUrl()} onClick={() => deleteSession(resumable.id)}>Start over</a>
                </div>
              </div>
            )}
            {!resumable && (
              <a class={`btn btn-primary btn-block${scopeEmpty ? '' : ''}`} aria-disabled={scopeEmpty || !ready} href={scopeEmpty ? undefined : startUrl()}>
                {tab === 'learn' ? 'Start Learn' : `Start exam · ${n} question${n === 1 ? '' : 's'}`}
              </a>
            )}
          </div>
        </section>
        <p class="reset-line">
          <button type="button" class="btn btn-sm btn-ghost btn-danger" onClick={() => {
            if (confirm('Reset all progress for this subject on this device? Mastery, best scores, answer history and unfinished sessions will be deleted.')) { resetPack(packId); setTick((t) => t + 1); }
          }}>Reset progress for this subject</button>
        </p>
      </aside>
    </div>
  );
}
