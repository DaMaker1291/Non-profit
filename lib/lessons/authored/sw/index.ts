import type { AuthoredLesson } from "../../../lesson-contract";
import { SWAHILI_LESSON as PLACE_VALUE } from "./place-value";
import { SWAHILI_LESSON as MULTIPLICATION } from "./multiplication";
import { SWAHILI_LESSON as NEGATIVES } from "./negatives";
import { SWAHILI_LESSON as FRACTIONS } from "./fractions";
import { SWAHILI_LESSON as FRACTION_OPS } from "./fraction-ops";
import { SWAHILI_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { SWAHILI_LESSON as DECIMALS } from "./decimals";
import { SWAHILI_LESSON as PERCENTAGES } from "./percentages";
import { SWAHILI_LESSON as ORDER_OPS } from "./order-ops";
import { SWAHILI_LESSON as INDICES_INTRO } from "./indices-intro";
import { SWAHILI_LESSON as ALGEBRA_EXPRESSIONS } from "./algebra-expressions";
import { SWAHILI_LESSON as ALGEBRA_EXPAND } from "./algebra-expand";
import { SWAHILI_LESSON as LINEAR_EQUATIONS } from "./linear-equations";
import { SWAHILI_LESSON as COORDINATES } from "./coordinates";
import { SWAHILI_LESSON as STRAIGHT_LINES } from "./straight-lines";
import { SWAHILI_LESSON as QUADRATICS } from "./quadratics";
import { SWAHILI_LESSON as SURDS } from "./surds";
import { SWAHILI_LESSON as COMPLETING_SQUARE } from "./completing-square";
import { SWAHILI_LESSON as ELECTRICITY_CIRCUITS } from "./electricity-circuits";
import { SWAHILI_LESSON as MOLES_CALCS } from "./moles-calcs";
import { SWAHILI_LESSON as EQUATIONS_STOICH } from "./equations-stoich";
import { SWAHILI_LESSON as ENERGY_CHANGES } from "./energy-changes";
import { SWAHILI_LESSON as CELLS } from "./cells";
import { SWAHILI_LESSON as PHOTOSYNTHESIS } from "./photosynthesis";
import { applySwahiliAssessmentFeedback } from "./assessment-feedback";
import { applySwahiliTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE SWAHILI DRAFT SET — the 24 full authored lessons, in app order.
//
// This module is SERVER-ONLY on purpose. It is imported by the plain lesson
// route, the Swahili JSON route and the server lesson page, never by the
// English client bundle. A learner reading English must not download 600 KB of
// Swahili text they did not ask for.
//
// Every lesson here is a machine draft. The translation record says so, the
// page prints a bilingual draft notice, and `reports/SWAHILI_REVIEW.md` names
// what a native Swahili-speaking teacher must check. Nothing in this file is a
// claim of review.
const BASE_SWAHILI_LESSONS: readonly AuthoredLesson[] = [
  PLACE_VALUE,
  MULTIPLICATION,
  NEGATIVES,
  FRACTIONS,
  FRACTION_OPS,
  FACTORS_PRIMES,
  DECIMALS,
  PERCENTAGES,
  ORDER_OPS,
  INDICES_INTRO,
  ALGEBRA_EXPRESSIONS,
  ALGEBRA_EXPAND,
  LINEAR_EQUATIONS,
  COORDINATES,
  STRAIGHT_LINES,
  QUADRATICS,
  SURDS,
  COMPLETING_SQUARE,
  ELECTRICITY_CIRCUITS,
  MOLES_CALCS,
  EQUATIONS_STOICH,
  ENERGY_CHANGES,
  CELLS,
  PHOTOSYNTHESIS,
  ...R9_LESSONS,
  ...R10_LESSONS,
];

export const SWAHILI_LESSONS: readonly AuthoredLesson[] = BASE_SWAHILI_LESSONS.map(applySwahiliTaughtPath).map(applySwahiliAssessmentFeedback);

export const SWAHILI_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  SWAHILI_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const SWAHILI_LESSON_IDS: readonly string[] = SWAHILI_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Swahili. The genome title stays English, so a Swahili
 *  page would otherwise open with an English heading above Swahili teaching. */
export const SWAHILI_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "Thamani ya nafasi",
  multiplication: "Kuzidisha",
  negatives: "Namba hasi",
  fractions: "Sehemu",
  "fraction-ops": "Shughuli za sehemu",
  "factors-primes": "Vigawo na namba za kwanza",
  decimals: "Desimali",
  percentages: "Asilimia",
  "order-ops": "Mpangilio wa shughuli",
  "indices-intro": "Kipeo: utangulizi",
  "algebra-expressions": "Usemi wa aljebra",
  "algebra-expand": "Kupanua aljebra",
  "linear-equations": "Mlinganyo wa mstari",
  coordinates: "Ratibu",
  "straight-lines": "Mistari iliyonyooka",
  quadratics: "Mlinganyo wa mraba",
  surds: "Namba za mizizi",
  "completing-square": "Kukamilisha mraba",
  "electricity-circuits": "Mizunguko ya umeme",
  "moles-calcs": "Hesabu za moli",
  "equations-stoich": "Milinganyo ya kemikali na stoikimetri",
  "energy-changes": "Mabadiliko ya nishati",
  cells: "Seli",
  photosynthesis: "Usanisinuru",
};

export function swahiliLessonFor(conceptId: string): AuthoredLesson | null {
  return SWAHILI_BY_CONCEPT[conceptId] ?? null;
}

export function swahiliTitleFor(conceptId: string): string | null {
  return SWAHILI_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Swahili draft sequence. A Swahili page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no Swahili lesson yet. */
export function swahiliNextLesson(conceptId: string): AuthoredLesson | null {
  const index = SWAHILI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? SWAHILI_LESSONS[index + 1] ?? null : null;
}

export function swahiliPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = SWAHILI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? SWAHILI_LESSONS[index - 1] ?? null : null;
}
