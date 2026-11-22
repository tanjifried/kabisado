// Progress lives in this browser only (no sync in v1). Every answer is logged
// so a future cross-subject "Today" review can use the history.
import type { ConceptProgress, LearnState } from './learn.ts';
import type { QuizItem, SeenCounts } from './select.ts';
import type { Response } from './types.ts';

const KEY = 'kabisado:v1';

export type Mode = 'practice' | 'learn' | 'exam';

export interface AnswerRecord {
  packId: string;
  conceptId: string;
  variantId: string;
  mode: Mode;
  score: number;
  correct: boolean;
  at: number;
}

export interface ExamSettings {
  count: number;
  feedback: 'instant' | 'end';
  /** Minutes, or null for untimed. */
  timer: number | null;
}

export interface QuizSession {
  id: string;
  mode: 'practice' | 'exam';
  packId: string;
  /** Lessons in scope (empty = whole subject). */
  lessons: string[];
  settings: ExamSettings;
  items: QuizItem[];
  responses: (Response | null)[];
  /** For instant feedback: which items have been checked. */
  checked: boolean[];
  index: number;
  startedAt: number;
  submittedAt?: number;
  /** Sum of per-item scores, set on submit. */
  score?: number;
}

export interface LearnSession {
  id: string;
  mode: 'learn';
  packId: string;
  lessons: string[];
  state: LearnState;
  startedAt: number;
  finishedAt?: number;
}

export type Session = QuizSession | LearnSession;

interface Store {
  version: 1;
  answers: AnswerRecord[];
  sessions: Record<string, Session>;
  /** Learn progress per concept, keyed "<packId>/<conceptId>", kept across sessions. */
  learn: Record<string, ConceptProgress>;
  /** Practice best score per lesson, keyed "<packId>/<lesson>", 0..1. */
  practiceBest: Record<string, number>;
}

const empty = (): Store => ({ version: 1, answers: [], sessions: {}, learn: {}, practiceBest: {} });
/** Used only when localStorage is unavailable (private mode, blocked storage). */
let memory: Store | null = null;

// Always read localStorage fresh: another tab, or a page restored by the Back
// button, may have saved since this page last looked.
function load(): Store {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    if (raw) return { ...empty(), ...JSON.parse(raw) };
    if (globalThis.localStorage) return memory ?? empty();
  } catch {
    /* fall through to memory */
  }
  return (memory ??= empty());
}

function save(store: Store): void {
  memory = store;
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(store));
  } catch {
    /* storage full or blocked: keep working in memory */
  }
}

function update(fn: (s: Store) => void): void {
  const s = load();
  fn(s);
  save(s);
}

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function recordAnswer(rec: Omit<AnswerRecord, 'at'>): void {
  update((s) => s.answers.push({ ...rec, at: Date.now() }));
}

export function seenCounts(packId: string): SeenCounts {
  const out: SeenCounts = {};
  for (const a of load().answers) if (a.packId === packId) out[a.variantId] = (out[a.variantId] ?? 0) + 1;
  return out;
}

export function getSession<T extends Session = Session>(id: string): T | undefined {
  return load().sessions[id] as T | undefined;
}

export function saveSession(session: Session): void {
  update((s) => (s.sessions[session.id] = session));
}

export function deleteSession(id: string): void {
  update((s) => delete s.sessions[id]);
}

/** Sessions for a pack, newest first. */
export function listSessions(packId: string): Session[] {
  return Object.values(load().sessions)
    .filter((x) => x.packId === packId)
    .sort((a, b) => b.startedAt - a.startedAt);
}

/** An unfinished session of this mode and scope, if any, to offer "Resume". */
export function findResumable(packId: string, mode: Mode, lessons: string[]): Session | undefined {
  const key = [...lessons].sort().join(',');
  return listSessions(packId).find((x) => {
    const done = x.mode === 'learn' ? x.finishedAt : x.submittedAt;
    return x.mode === mode && !done && [...x.lessons].sort().join(',') === key;
  });
}

export function learnProgress(packId: string): Record<string, ConceptProgress> {
  const out: Record<string, ConceptProgress> = {};
  const prefix = `${packId}/`;
  for (const [k, v] of Object.entries(load().learn)) if (k.startsWith(prefix)) out[k.slice(prefix.length)] = v;
  return out;
}

export function saveLearnProgress(packId: string, progress: Record<string, ConceptProgress>): void {
  update((s) => {
    for (const [id, p] of Object.entries(progress)) s.learn[`${packId}/${id}`] = p;
  });
}

export function masteredCount(packId: string, conceptIds: string[]): number {
  const p = learnProgress(packId);
  return conceptIds.filter((id) => p[id]?.status === 'mastered').length;
}

export function practiceBest(packId: string, lesson: string): number | undefined {
  return load().practiceBest[`${packId}/${lesson}`];
}

export function savePracticeBest(packId: string, lesson: string, score: number): void {
  update((s) => {
    const k = `${packId}/${lesson}`;
    s.practiceBest[k] = Math.max(s.practiceBest[k] ?? 0, score);
  });
}

/** Forget everything for one pack (settings → reset). */
export function resetPack(packId: string): void {
  update((s) => {
    s.answers = s.answers.filter((a) => a.packId !== packId);
    for (const [id, x] of Object.entries(s.sessions)) if (x.packId === packId) delete s.sessions[id];
    for (const k of Object.keys(s.learn)) if (k.startsWith(`${packId}/`)) delete s.learn[k];
    for (const k of Object.keys(s.practiceBest)) if (k.startsWith(`${packId}/`)) delete s.practiceBest[k];
  });
}

/** Test hook: forget the in-memory fallback. */
export function _resetMemory(): void {
  memory = null;
}
