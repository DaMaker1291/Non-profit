import type { AuthoredLesson } from "../../../lesson-contract";
import { FRENCH_LESSON as PLACE_VALUE } from "./place-value";
import { FRENCH_LESSON as MULTIPLICATION } from "./multiplication";
import { FRENCH_LESSON as NEGATIVES } from "./negatives";
import { FRENCH_LESSON as FRACTIONS } from "./fractions";
import { FRENCH_LESSON as FRACTION_OPS } from "./fraction-ops";
import { FRENCH_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { FRENCH_LESSON as DECIMALS } from "./decimals";
import { FRENCH_LESSON as PERCENTAGES } from "./percentages";
import { FRENCH_LESSON as ORDER_OPS } from "./order-ops";
import { FRENCH_LESSON as INDICES_INTRO } from "./indices-intro";
import { FRENCH_LESSON as ALGEBRA_EXPRESSIONS } from "./algebra-expressions";
import { FRENCH_LESSON as ALGEBRA_EXPAND } from "./algebra-expand";
import { FRENCH_LESSON as LINEAR_EQUATIONS } from "./linear-equations";
import { FRENCH_LESSON as COORDINATES } from "./coordinates";
import { FRENCH_LESSON as STRAIGHT_LINES } from "./straight-lines";
import { FRENCH_LESSON as QUADRATICS } from "./quadratics";
import { FRENCH_LESSON as SURDS } from "./surds";
import { FRENCH_LESSON as COMPLETING_SQUARE } from "./completing-square";
import { FRENCH_LESSON as ELECTRICITY_CIRCUITS } from "./electricity-circuits";
import { FRENCH_LESSON as MOLES_CALCS } from "./moles-calcs";
import { FRENCH_LESSON as EQUATIONS_STOICH } from "./equations-stoich";
import { FRENCH_LESSON as ENERGY_CHANGES } from "./energy-changes";
import { FRENCH_LESSON as CELLS } from "./cells";
import { FRENCH_LESSON as PHOTOSYNTHESIS } from "./photosynthesis";
import { applyFrenchAssessmentFeedback } from "./assessment-feedback";
import { applyFrenchTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE FRENCH DRAFT SET — the 24 full authored lessons, in app order.
//
// This module is SERVER-ONLY on purpose. It is imported by the plain lesson
// route, the French JSON route and the server lesson page, never by the English
// client bundle. A learner reading English must not download 700 KB of French
// text they did not ask for.
//
// Every lesson here is a machine draft. The translation record says so, the
// page prints a bilingual draft notice, and `reports/FRENCH_REVIEW.md` names
// what a native French-speaking teacher must check. Nothing in this file is a
// claim of review.
const BASE_FRENCH_LESSONS: readonly AuthoredLesson[] = [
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

export const FRENCH_LESSONS: readonly AuthoredLesson[] = BASE_FRENCH_LESSONS.map(applyFrenchTaughtPath).map(applyFrenchAssessmentFeedback);

export const FRENCH_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  FRENCH_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const FRENCH_LESSON_IDS: readonly string[] = FRENCH_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in French. The genome title stays English, so a French
 *  page would otherwise open with an English heading above French teaching. */
export const FRENCH_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "Valeur positionnelle",
  multiplication: "Multiplication",
  negatives: "Nombres relatifs",
  fractions: "Fractions",
  "fraction-ops": "Opérations sur les fractions",
  "factors-primes": "Diviseurs et nombres premiers",
  decimals: "Nombres décimaux",
  percentages: "Pourcentages",
  "order-ops": "Priorités opératoires",
  "indices-intro": "Puissances : introduction",
  "algebra-expressions": "Expressions littérales",
  "algebra-expand": "Développer une expression",
  "linear-equations": "Équations du premier degré",
  coordinates: "Coordonnées",
  "straight-lines": "Droites et coefficient directeur",
  quadratics: "Équations du second degré",
  surds: "Radicaux et racines carrées",
  "completing-square": "Complétion du carré",
  "electricity-circuits": "Circuits électriques",
  "moles-calcs": "Calculs avec les moles",
  "equations-stoich": "Équations de réaction et stœchiométrie",
  "energy-changes": "Changements d'énergie",
  cells: "Cellules",
  photosynthesis: "Photosynthèse",
};

export function frenchLessonFor(conceptId: string): AuthoredLesson | null {
  return FRENCH_BY_CONCEPT[conceptId] ?? null;
}

export function frenchTitleFor(conceptId: string): string | null {
  return FRENCH_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the French draft sequence. A French page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no French lesson yet. */
export function frenchNextLesson(conceptId: string): AuthoredLesson | null {
  const index = FRENCH_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? FRENCH_LESSONS[index + 1] ?? null : null;
}

export function frenchPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = FRENCH_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? FRENCH_LESSONS[index - 1] ?? null : null;
}
