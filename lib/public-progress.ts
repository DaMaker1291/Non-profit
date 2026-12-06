// ─────────────────────────────────────────────────────────────────────────────
// WHAT THIS DEVICE REMEMBERS WITHOUT AN ACCOUNT.
//
// The public lesson library can be read with no profile. That is the right
// default, but a learner who reads three lessons and comes back tomorrow should
// not have to remember which three. This module is the small, versioned,
// device-local reading record behind "Continue where you left off".
//
// It is NOT a mastery record and it is NOT synced:
//   · it records that a lesson was opened or marked read, never that an idea was
//     learned;
//   · a completed flag is the learner's own checkpoint, not a measurement;
//   · marked answers live on the anonymous server profile created when the
//     learner submits one, and can be claimed by an account at sign-up. The
//     reading checkmarks here stay on this device.
//
// Every read is defensive. localStorage is shared with other code, can be
// corrupted by an old build, can be disabled, and can be full. A damaged value
// must not brick the lesson page: `readPublicProgress` reports it, and the
// learner can reset it. No personal data is stored: a concept id and two
// timestamps.
// ─────────────────────────────────────────────────────────────────────────────

export const PUBLIC_PROGRESS_KEY = "openmind:public-progress:v1";
export const PUBLIC_PROGRESS_VERSION = 1 as const;
export const MAX_PUBLIC_LESSONS = 500;

const CONCEPT_ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const MAX_TIME = 8_640_000_000_000_000; // ECMAScript Date maximum

export interface PublicLessonProgress {
  /** When the lesson was first opened on this device. */
  visitedAt: number;
  /** When the learner marked it read, or null. Their checkpoint, not a mark. */
  completedAt: number | null;
}

export interface PublicProgress {
  version: typeof PUBLIC_PROGRESS_VERSION;
  updatedAt: number;
  lessons: Record<string, PublicLessonProgress>;
  lastConceptId: string | null;
}

export type PublicProgressStatus = "ok" | "empty" | "corrupt" | "unavailable";

export interface PublicProgressRead {
  status: PublicProgressStatus;
  progress: PublicProgress;
  /** True when a readable value was normalised (an unknown field dropped, a
   *  timestamp repaired). The learner sees that the record was tidied, not lost. */
  repaired: boolean;
}

export interface PublicProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function emptyPublicProgress(now = Date.now()): PublicProgress {
  return { version: PUBLIC_PROGRESS_VERSION, updatedAt: now, lessons: {}, lastConceptId: null };
}

function validTime(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 && value <= MAX_TIME;
}

function plainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Normalise anything found in storage. Null means "not a public progress
 *  record at all"; a returned record is safe to render and write. */
export function sanitizePublicProgress(
  value: unknown,
  now = Date.now(),
): { progress: PublicProgress; repaired: boolean } | null {
  if (!plainObject(value)) return null;
  if (value.version !== PUBLIC_PROGRESS_VERSION) return null;
  if (!plainObject(value.lessons)) return null;

  let repaired = false;
  const lessons: Record<string, PublicLessonProgress> = {};
  const entries = Object.entries(value.lessons).slice(0, MAX_PUBLIC_LESSONS);
  if (Object.keys(value.lessons).length > MAX_PUBLIC_LESSONS) repaired = true;

  let newest = 0;
  let newestId: string | null = null;
  for (const [id, raw] of entries) {
    if (!CONCEPT_ID.test(id) || !plainObject(raw)) {
      repaired = true;
      continue;
    }
    if (!validTime(raw.visitedAt)) {
      repaired = true;
      continue;
    }
    const visitedAt = raw.visitedAt;
    let completedAt: number | null = null;
    if (raw.completedAt !== undefined && raw.completedAt !== null) {
      if (validTime(raw.completedAt) && raw.completedAt >= visitedAt) completedAt = raw.completedAt;
      else repaired = true;
    }
    lessons[id] = { visitedAt, completedAt };
    if (visitedAt > newest) {
      newest = visitedAt;
      newestId = id;
    }
  }

  if (Object.keys(lessons).length === 0 && Object.keys(value.lessons).length > 0) {
    // The shape was right but every row was unusable. Treat it as corrupt rather
    // than silently presenting an empty history as if the learner had none.
    return null;
  }

  const updatedAt = validTime(value.updatedAt)
    ? value.updatedAt
    : Math.max(now, newest);
  if (updatedAt !== value.updatedAt) repaired = true;

  let lastConceptId: string | null = null;
  if (typeof value.lastConceptId === "string" && CONCEPT_ID.test(value.lastConceptId) && lessons[value.lastConceptId]) {
    lastConceptId = value.lastConceptId;
  } else if (value.lastConceptId !== undefined && value.lastConceptId !== null) {
    repaired = true;
  }
  // A record with lessons but no last lesson (an older build, a partial write)
  // can name the most recently visited one without inventing a lesson.
  if (!lastConceptId) lastConceptId = newestId;

  return {
    progress: { version: PUBLIC_PROGRESS_VERSION, updatedAt, lessons, lastConceptId },
    repaired,
  };
}

function browserStorage(): PublicProgressStorage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

export function readPublicProgress(
  store: PublicProgressStorage | null = browserStorage(),
  now = Date.now(),
): PublicProgressRead {
  if (!store) return { status: "unavailable", progress: emptyPublicProgress(now), repaired: false };
  let raw: string | null;
  try {
    raw = store.getItem(PUBLIC_PROGRESS_KEY);
  } catch {
    return { status: "unavailable", progress: emptyPublicProgress(now), repaired: false };
  }
  if (!raw) return { status: "empty", progress: emptyPublicProgress(now), repaired: false };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { status: "corrupt", progress: emptyPublicProgress(now), repaired: false };
  }
  const clean = sanitizePublicProgress(parsed, now);
  if (!clean) return { status: "corrupt", progress: emptyPublicProgress(now), repaired: false };
  return { status: "ok", progress: clean.progress, repaired: clean.repaired };
}

export function writePublicProgress(
  progress: PublicProgress,
  store: PublicProgressStorage | null = browserStorage(),
): boolean {
  if (!store) return false;
  try {
    store.setItem(PUBLIC_PROGRESS_KEY, JSON.stringify(progress));
    return true;
  } catch {
    // A full or disabled store is a real state. The page must not claim the
    // checkpoint was saved when the write threw.
    return false;
  }
}

/** Record that a lesson was opened. Preserves the first visit and the completed
 *  flag; it never marks a lesson complete by itself. */
export function recordPublicLessonVisit(
  conceptId: string,
  now = Date.now(),
  store: PublicProgressStorage | null = browserStorage(),
): PublicProgressRead {
  if (!CONCEPT_ID.test(conceptId)) return readPublicProgress(store, now);
  const current = readPublicProgress(store, now);
  const progress = current.status === "corrupt" ? emptyPublicProgress(now) : current.progress;
  const previous = progress.lessons[conceptId];
  const lessons = {
    ...progress.lessons,
    [conceptId]: {
      visitedAt: previous?.visitedAt ?? now,
      completedAt: previous?.completedAt ?? null,
    },
  };
  const next: PublicProgress = { ...progress, lessons, lastConceptId: conceptId, updatedAt: now };
  const saved = writePublicProgress(next, store);
  return { status: saved ? "ok" : "unavailable", progress: next, repaired: current.repaired };
}

/** The learner's own "I have finished reading this" checkpoint. It is not a
 *  mastery claim and is never sent to the server. */
export function markPublicLessonComplete(
  conceptId: string,
  now = Date.now(),
  store: PublicProgressStorage | null = browserStorage(),
): PublicProgressRead {
  if (!CONCEPT_ID.test(conceptId)) return readPublicProgress(store, now);
  const current = readPublicProgress(store, now);
  const progress = current.status === "corrupt" ? emptyPublicProgress(now) : current.progress;
  const previous = progress.lessons[conceptId];
  const lessons = {
    ...progress.lessons,
    [conceptId]: {
      visitedAt: previous?.visitedAt ?? now,
      completedAt: now,
    },
  };
  const next: PublicProgress = { ...progress, lessons, lastConceptId: conceptId, updatedAt: now };
  const saved = writePublicProgress(next, store);
  return { status: saved ? "ok" : "unavailable", progress: next, repaired: current.repaired };
}

export function clearPublicLessonComplete(
  conceptId: string,
  now = Date.now(),
  store: PublicProgressStorage | null = browserStorage(),
): PublicProgressRead {
  const current = readPublicProgress(store, now);
  if (current.status === "corrupt" || current.status === "unavailable") return current;
  const previous = current.progress.lessons[conceptId];
  if (!previous) return current;
  const lessons = { ...current.progress.lessons, [conceptId]: { ...previous, completedAt: null } };
  const next: PublicProgress = { ...current.progress, lessons, updatedAt: now };
  const saved = writePublicProgress(next, store);
  return { status: saved ? "ok" : "unavailable", progress: next, repaired: current.repaired };
}

export function resetPublicProgress(
  store: PublicProgressStorage | null = browserStorage(),
): boolean {
  if (!store) return false;
  try {
    store.removeItem(PUBLIC_PROGRESS_KEY);
    return true;
  } catch {
    return false;
  }
}

/** The lessons the learner has marked read, in path order. Deliberately takes
 *  the path as an argument: this module must not import the genome or the
 *  pathway into every public page. */
export function completedInPath(
  progress: PublicProgress,
  path: readonly { conceptId: string }[],
): string[] {
  return path.filter((step) => Boolean(progress.lessons[step.conceptId]?.completedAt)).map((step) => step.conceptId);
}

export function lastVisitedLesson(progress: PublicProgress): string | null {
  if (progress.lastConceptId && progress.lessons[progress.lastConceptId]) return progress.lastConceptId;
  let best: { id: string; at: number } | null = null;
  for (const [id, lesson] of Object.entries(progress.lessons)) {
    if (!best || lesson.visitedAt > best.at) best = { id, at: lesson.visitedAt };
  }
  return best?.id ?? null;
}

/** One reading of the device record for every resume surface. The home strip,
 *  the hub strip and the route list each used to compute `last`/`next`/`done`
 *  themselves, which is how three screens can disagree about the next step.
 *  A last-opened lesson need not be on the path: a learner can browse the
 *  library and still resume their route at its first unfinished step. */
export function publicResume<T extends { conceptId: string }>(
  progress: PublicProgress,
  path: readonly T[],
): { last: string | null; next: T | null; done: number; total: number } {
  const done = path.filter((step) => Boolean(progress.lessons[step.conceptId]?.completedAt)).length;
  return {
    last: lastVisitedLesson(progress),
    next: path.find((step) => !progress.lessons[step.conceptId]?.completedAt) ?? null,
    done,
    total: path.length,
  };
}
