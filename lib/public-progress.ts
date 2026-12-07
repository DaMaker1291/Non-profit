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
//   · the optional assessment summary stores only per-item marks (earned /
//     available), never an answer, a prompt or a model answer. It is what lets
//     the route stop advancing after a failing check without inventing a second
//     server record;
//   · marked answers live on the anonymous server profile created when the
//     learner submits one, and can be claimed by an account at sign-up. The
//     reading checkmarks and this local readiness summary stay on this device.
//
// Every read is defensive. localStorage is shared with other code, can be
// corrupted by an old build, can be disabled, and can be full. A damaged value
// must not brick the lesson page: `readPublicProgress` reports it, and the
// learner can reset it. No personal data is stored: a concept id, timestamps
// and per-item marks out of the authored marks.
// ─────────────────────────────────────────────────────────────────────────────

export const PUBLIC_PROGRESS_KEY = "openmind:public-progress:v1";
export const PUBLIC_PROGRESS_VERSION = 1 as const;
export const MAX_PUBLIC_LESSONS = 500;
/** The review threshold for the route's local readiness check. This is not a
 *  mastery claim or a validated cut score; it is the point below which the
 *  next idea stays closed and the learner is sent back to the explanation and
 *  a fresh marked question. */
export const PUBLIC_REVIEW_THRESHOLD = 0.7;
export const PUBLIC_PROGRESS_EVENT = "openmind:public-progress";

const CONCEPT_ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const ASSESSMENT_ITEM_ID = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,119}$/;
const MAX_TIME = 8_640_000_000_000_000; // ECMAScript Date maximum

export interface PublicAssessmentItem {
  awarded: number;
  marks: number;
  at: number;
}

export interface PublicLessonAssessment {
  /** One row per marked assessment item this device has seen a verdict for. */
  items: Record<string, PublicAssessmentItem>;
  updatedAt: number;
}

export interface PublicLessonProgress {
  /** When the lesson was first opened on this device. */
  visitedAt: number;
  /** When the learner marked it read, or null. Their checkpoint, not a mark. */
  completedAt: number | null;
  /** The marked assessment's local summary. Optional so a record written by an
   *  older build keeps its reading checkpoints. */
  assessment?: PublicLessonAssessment;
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
    let assessment: PublicLessonAssessment | undefined;
    if (raw.assessment !== undefined) {
      if (plainObject(raw.assessment) && plainObject(raw.assessment.items)) {
        const items: Record<string, PublicAssessmentItem> = {};
        const entries = Object.entries(raw.assessment.items).slice(0, 100);
        if (Object.keys(raw.assessment.items).length > 100) repaired = true;
        for (const [itemId, rawItem] of entries) {
          if (!ASSESSMENT_ITEM_ID.test(itemId) || !plainObject(rawItem)) {
            repaired = true;
            continue;
          }
          const marks = rawItem.marks;
          const awarded = rawItem.awarded;
          const at = rawItem.at;
          if (
            typeof marks !== "number" || !Number.isFinite(marks) || marks <= 0 ||
            typeof awarded !== "number" || !Number.isFinite(awarded) || awarded < 0 || awarded > marks ||
            !validTime(at)
          ) {
            repaired = true;
            continue;
          }
          items[itemId] = { awarded, marks, at };
        }
        if (Object.keys(items).length > 0) {
          assessment = {
            items,
            updatedAt: validTime(raw.assessment.updatedAt) ? raw.assessment.updatedAt : now,
          };
        } else {
          repaired = true;
        }
      } else {
        repaired = true;
      }
    }
    lessons[id] = { visitedAt, completedAt, ...(assessment ? { assessment } : {}) };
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
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(PUBLIC_PROGRESS_EVENT));
    }
    return true;
  } catch {
    // A full or disabled store is a real state. The page must not claim the
    // checkpoint was saved when the write threw.
    return false;
  }
}

/** Remember one marked assessment verdict in the device-local record. The
 *  server remains the authority for the answer; this is only what lets the
 *  route say "you have checked this idea" without pretending it measured
 *  mastery. A corrupt record is never overwritten by a verdict. */
export function recordPublicAssessment(
  conceptId: string,
  itemId: string,
  awarded: number,
  marks: number,
  now = Date.now(),
  store: PublicProgressStorage | null = browserStorage(),
): PublicProgressRead {
  if (!CONCEPT_ID.test(conceptId) || !ASSESSMENT_ITEM_ID.test(itemId)) {
    return readPublicProgress(store, now);
  }
  const current = readPublicProgress(store, now);
  if (current.status === "corrupt" || current.status === "unavailable") return current;
  if (!Number.isFinite(awarded) || !Number.isFinite(marks) || marks <= 0) return current;
  const safeAwarded = Math.max(0, Math.min(marks, awarded));
  const previous = current.progress.lessons[conceptId];
  const previousItems = previous?.assessment?.items ?? {};
  const lesson: PublicLessonProgress = {
    visitedAt: previous?.visitedAt ?? now,
    completedAt: previous?.completedAt ?? null,
    assessment: {
      items: { ...previousItems, [itemId]: { awarded: safeAwarded, marks, at: now } },
      updatedAt: now,
    },
  };
  const next: PublicProgress = {
    ...current.progress,
    lessons: { ...current.progress.lessons, [conceptId]: lesson },
    lastConceptId: conceptId,
    updatedAt: now,
  };
  const saved = writePublicProgress(next, store);
  return { status: saved ? "ok" : "unavailable", progress: next, repaired: current.repaired };
}

export type PublicLessonReadiness = "no-assessment" | "not-started" | "incomplete" | "review" | "ready";

export interface PublicAssessmentSummary {
  status: PublicLessonReadiness;
  attempted: number;
  total: number;
  awarded: number;
  marks: number;
  score: number;
  /** The one answer every resume surface should use. A lesson with no marked
   *  assessment falls back to the learner's reading checkpoint. */
  ready: boolean;
}

export interface PublicAssessmentRef {
  id: string;
  marks: number;
}

/** Summarise the local marked assessment against the lesson's authored total.
 *  All gradable items must be attempted: one right answer out of three is not
 *  a completed check, even if it is 100% of the one attempted. */
export function publicAssessmentSummary(
  lesson: PublicLessonProgress | undefined,
  items: readonly PublicAssessmentRef[],
): PublicAssessmentSummary {
  // COUNT THE CURRENT ITEMS, NOT WHATEVER THE RECORD HOLDS. A stale or renamed
  // item must not satisfy the count, and an item removed from the lesson must
  // not keep contributing its marks. Without this, a learner who answered an
  // old item could be marked ready while a current item is blank.
  const refs = items
    .filter((item) => item && typeof item.id === "string" && item.id.length > 0 && Number.isFinite(item.marks) && item.marks > 0)
    .slice(0, 100);
  const unique = [...new Map(refs.map((item) => [item.id, item])).values()];
  const rows = unique.flatMap((item) => {
    const row = lesson?.assessment?.items[item.id];
    if (!row) return [];
    const marks = item.marks > 0 ? item.marks : row.marks;
    return [{ awarded: Math.min(row.awarded, marks), marks, at: row.at }];
  });
  const attempted = rows.length;
  const awarded = rows.reduce((sum, row) => sum + row.awarded, 0);
  const marks = rows.reduce((sum, row) => sum + row.marks, 0);
  const score = marks > 0 ? awarded / marks : 0;
  const total = unique.length;
  if (total <= 0) {
    return { status: "no-assessment", attempted, total: 0, awarded, marks, score, ready: Boolean(lesson?.completedAt) };
  }
  if (attempted === 0) {
    return { status: "not-started", attempted, total, awarded, marks, score, ready: false };
  }
  if (attempted < total) {
    return { status: "incomplete", attempted, total, awarded, marks, score, ready: false };
  }
  if (score < PUBLIC_REVIEW_THRESHOLD) {
    return { status: "review", attempted, total, awarded, marks, score, ready: false };
  }
  return { status: "ready", attempted, total, awarded, marks, score, ready: true };
}

/** The single route-state helper every resume surface uses. It derives the
 *  count and the next step from the SAME readiness rule the lesson page gates
 *  on, so the home strip, the hub strip and `/start` cannot drift back to a
 *  reading-only definition of "next". */
export function publicRouteState<T extends { conceptId: string; assessmentItems: readonly PublicAssessmentRef[] }>(
  progress: PublicProgress,
  path: readonly T[],
): { last: string | null; next: T | null; done: number; total: number } {
  const ready = (step: T) =>
    publicAssessmentSummary(progress.lessons[step.conceptId], step.assessmentItems).ready;
  return {
    last: lastVisitedLesson(progress),
    next: path.find((step) => !ready(step)) ?? null,
    done: path.filter(ready).length,
    total: path.length,
  };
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
      ...(previous?.assessment ? { assessment: previous.assessment } : {}),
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
      ...(previous?.assessment ? { assessment: previous.assessment } : {}),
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
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(PUBLIC_PROGRESS_EVENT));
    }
    return true;
  } catch {
    return false;
  }
}

export function lastVisitedLesson(progress: PublicProgress): string | null {
  if (progress.lastConceptId && progress.lessons[progress.lastConceptId]) return progress.lastConceptId;
  let best: { id: string; at: number } | null = null;
  for (const [id, lesson] of Object.entries(progress.lessons)) {
    if (!best || lesson.visitedAt > best.at) best = { id, at: lesson.visitedAt };
  }
  return best?.id ?? null;
}
