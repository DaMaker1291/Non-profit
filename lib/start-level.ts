// ─────────────────────────────────────────────────────────────────────────────
// WHERE THE LEARNER STARTS — a year band and an optional course, remembered on
// this device without an account.
//
// This module is deliberately client-safe and tiny. It owns the answer shape,
// its validation, and the device key; the server-side route builder reads the
// same bands so the step and the route cannot disagree about what "GCSE" means.
// ─────────────────────────────────────────────────────────────────────────────

import type { PublicAssessmentRef } from "./public-progress";
import type { StageId } from "./types";

export type StartBandId = "primary" | "lower" | "gcse" | "alevel" | "browse";

export interface StartBand {
  id: StartBandId;
  /** The full label on the one-tap start step. */
  label: string;
  /** The short name used in the remembered line. */
  shortLabel: string;
  /** The stage the route begins at. Null keeps the original mixed route. */
  stage: StageId | null;
}

/** The one-tap start options, in the order the learner sees them. The stage is
 *  the entry stage the lessons already carry (`Concept.stage`), not a new
 *  difficulty scale. */
export const START_BANDS: readonly StartBand[] = [
  { id: "primary", label: "Year 1–6", shortLabel: "Year 1–6", stage: 0 },
  { id: "lower", label: "Year 7–9", shortLabel: "Year 7–9", stage: 1 },
  { id: "gcse", label: "Year 10–11 (GCSE)", shortLabel: "GCSE", stage: 2 },
  { id: "alevel", label: "Year 12–13 (A-level)", shortLabel: "A-level", stage: 3 },
  { id: "browse", label: "Other / just browsing", shortLabel: "just browsing", stage: null },
];

export const START_COURSE_SKIP = "not-sure";

export interface StartCourse {
  id: string;
  label: string;
}

/** Existing specifications on the site, with the student-facing names a learner
 *  recognises. The ids are real `SPECIFICATIONS` ids; the final choice is the
 *  explicit skip. */
export const START_COURSES: readonly StartCourse[] = [
  { id: "uk-gcse", label: "GCSE" },
  { id: "uk-alevel", label: "A-level" },
  { id: "int-igcse", label: "Cambridge IGCSE" },
  { id: "int-ib", label: "IB" },
  { id: "ng-waec", label: "WAEC / NECO" },
  { id: "ke-kcse", label: "KCSE" },
  { id: "in-cbse", label: "CBSE" },
  { id: "za-nsc", label: "CAPS" },
  { id: START_COURSE_SKIP, label: "Not sure / skip" },
];

export const START_STAGE_LABELS: Record<StageId, string> = {
  0: "Foundations",
  1: "Core",
  2: "Development",
  3: "Advanced",
  4: "Specialist",
  5: "Frontier",
};

export const START_LEVEL_KEY = "openmind:start-level:v1";
export const START_LEVEL_EVENT = "openmind:start-level";

export interface StartAnswer {
  version: 1;
  band: StartBandId;
  course: string;
}

export interface StartStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const BAND_IDS = new Set<string>(START_BANDS.map((band) => band.id));
const COURSE_IDS = new Set<string>(START_COURSES.map((course) => course.id));

export interface StartRouteRow {
  conceptId: string;
  title: string;
  blurb: string;
  strand: string;
  why: string;
  minutes: number;
  buildsOn: string[];
  assessmentItems: PublicAssessmentRef[];
}

export interface StartLevelRoute {
  rows: StartRouteRow[];
  notes: string[];
}

export function startBand(id: StartBandId | string | null | undefined): StartBand | null {
  return START_BANDS.find((band) => band.id === id) ?? null;
}

export function startCourse(id: string | null | undefined): StartCourse | null {
  return START_COURSES.find((course) => course.id === id) ?? null;
}

/** Accept only an answer this build knows. A damaged or stale stored value is
 *  ignored, never reinterpreted as a different year or course. */
export function sanitizeStartAnswer(value: unknown): StartAnswer | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (candidate.version !== 1) return null;
  if (typeof candidate.band !== "string" || !BAND_IDS.has(candidate.band)) return null;
  if (typeof candidate.course !== "string" || !COURSE_IDS.has(candidate.course)) return null;
  return {
    version: 1,
    band: candidate.band as StartBandId,
    course: candidate.course,
  };
}

export function parseStartAnswer(raw: string | null): StartAnswer | null {
  if (!raw) return null;
  try {
    return sanitizeStartAnswer(JSON.parse(raw));
  } catch {
    return null;
  }
}

function browserStore(): StartStorage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readStartAnswer(store?: StartStorage | null): StartAnswer | null {
  const target = store === undefined ? browserStore() : store;
  if (!target) return null;
  try {
    return parseStartAnswer(target.getItem(START_LEVEL_KEY));
  } catch {
    return null;
  }
}

export function saveStartAnswer(answer: StartAnswer, store?: StartStorage | null): boolean {
  const clean = sanitizeStartAnswer(answer);
  if (!clean) return false;
  const target = store === undefined ? browserStore() : store;
  if (!target) return false;
  try {
    target.setItem(START_LEVEL_KEY, JSON.stringify(clean));
  } catch {
    return false;
  }
  if (store === undefined && typeof window !== "undefined") {
    try { window.dispatchEvent(new Event(START_LEVEL_EVENT)); } catch { /* older browsers */ }
  }
  return true;
}

export function clearStartAnswer(store?: StartStorage | null): boolean {
  const target = store === undefined ? browserStore() : store;
  if (!target) return false;
  try {
    target.removeItem(START_LEVEL_KEY);
  } catch {
    return false;
  }
  if (store === undefined && typeof window !== "undefined") {
    try { window.dispatchEvent(new Event(START_LEVEL_EVENT)); } catch { /* older browsers */ }
  }
  return true;
}

/** The small tappable line above the route: "Starting at GCSE · change". */
export function startAnswerLabel(answer: StartAnswer): string {
  if (answer.band === "browse") return "just browsing";
  const band = startBand(answer.band);
  if (!band) return "";
  if (answer.course === START_COURSE_SKIP) return band.shortLabel;
  return startCourse(answer.course)?.label ?? band.shortLabel;
}

/** The stage a selected answer starts at, or null for the original route. */
export function startAnswerStage(answer: StartAnswer): StageId | null {
  return startBand(answer.band)?.stage ?? null;
}
