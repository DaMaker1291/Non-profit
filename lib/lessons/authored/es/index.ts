import type { AuthoredLesson } from "../../../lesson-contract";
import { SPANISH_LESSON as PLACE_VALUE } from "./place-value";
import { SPANISH_LESSON as MULTIPLICATION } from "./multiplication";
import { SPANISH_LESSON as NEGATIVES } from "./negatives";
import { SPANISH_LESSON as FRACTIONS } from "./fractions";
import { SPANISH_LESSON as FRACTION_OPS } from "./fraction-ops";
import { SPANISH_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { SPANISH_LESSON as DECIMALS } from "./decimals";
import { SPANISH_LESSON as PERCENTAGES } from "./percentages";
import { SPANISH_LESSON as ORDER_OPS } from "./order-ops";
import { SPANISH_LESSON as INDICES_INTRO } from "./indices-intro";
import { SPANISH_LESSON as ALGEBRA_EXPRESSIONS } from "./algebra-expressions";
import { SPANISH_LESSON as ALGEBRA_EXPAND } from "./algebra-expand";
import { SPANISH_LESSON as LINEAR_EQUATIONS } from "./linear-equations";
import { SPANISH_LESSON as COORDINATES } from "./coordinates";
import { SPANISH_LESSON as STRAIGHT_LINES } from "./straight-lines";
import { SPANISH_LESSON as QUADRATICS } from "./quadratics";
import { SPANISH_LESSON as SURDS } from "./surds";
import { SPANISH_LESSON as COMPLETING_SQUARE } from "./completing-square";
import { SPANISH_LESSON as ELECTRICITY_CIRCUITS } from "./electricity-circuits";
import { SPANISH_LESSON as MOLES_CALCS } from "./moles-calcs";
import { SPANISH_LESSON as EQUATIONS_STOICH } from "./equations-stoich";
import { SPANISH_LESSON as ENERGY_CHANGES } from "./energy-changes";
import { SPANISH_LESSON as CELLS } from "./cells";
import { SPANISH_LESSON as PHOTOSYNTHESIS } from "./photosynthesis";
import { applySpanishTaughtPath } from "./taught";
import { applySpanishAssessmentFeedback } from "./assessment-feedback";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE SPANISH DRAFT SET — the 24 full authored lessons, in app order.
//
// This module is SERVER-ONLY on purpose. It is imported by the plain lesson
// route, the Spanish JSON route and the server lesson page, never by the
// English client bundle. A learner reading English must not download 700 KB of
// Spanish text they did not ask for.
//
// Every lesson here is a machine draft. The translation record says so, the
// page prints a bilingual draft notice, and `reports/SPANISH_REVIEW.md` names
// what a native Spanish-speaking teacher must check. Nothing in this file is
// a claim of review.
const BASE_SPANISH_LESSONS: readonly AuthoredLesson[] = [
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

export const SPANISH_LESSONS: readonly AuthoredLesson[] = BASE_SPANISH_LESSONS.map(applySpanishTaughtPath).map(applySpanishAssessmentFeedback);

export const SPANISH_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  SPANISH_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const SPANISH_LESSON_IDS: readonly string[] = SPANISH_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Spanish. The genome title stays English, so a Spanish
 *  page would otherwise open with an English heading above Spanish teaching. */
export const SPANISH_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "Valor posicional",
  multiplication: "Multiplicación",
  negatives: "Números enteros",
  fractions: "Fracciones",
  "fraction-ops": "Operaciones con fracciones",
  "factors-primes": "Divisores, múltiplos y números primos",
  decimals: "Números decimales",
  percentages: "Porcentajes",
  "order-ops": "Jerarquía de las operaciones",
  "indices-intro": "Potencias: introducción",
  "algebra-expressions": "Expresiones algebraicas",
  "algebra-expand": "Desarrollar expresiones",
  "linear-equations": "Ecuaciones de primer grado",
  coordinates: "Coordenadas cartesianas",
  "straight-lines": "Recta y pendiente",
  quadratics: "Ecuaciones de segundo grado",
  surds: "Radicales y raíces cuadradas",
  "completing-square": "Completar el cuadrado",
  "electricity-circuits": "Circuitos eléctricos",
  "moles-calcs": "Cálculos con moles",
  "equations-stoich": "Ecuaciones químicas y estequiometría",
  "energy-changes": "Cambios de energía",
  cells: "Células",
  photosynthesis: "Fotosíntesis",
};

export function spanishLessonFor(conceptId: string): AuthoredLesson | null {
  return SPANISH_BY_CONCEPT[conceptId] ?? null;
}

export function spanishTitleFor(conceptId: string): string | null {
  return SPANISH_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Spanish draft sequence. A Spanish page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no Spanish lesson yet. */
export function spanishNextLesson(conceptId: string): AuthoredLesson | null {
  const index = SPANISH_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? SPANISH_LESSONS[index + 1] ?? null : null;
}

export function spanishPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = SPANISH_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? SPANISH_LESSONS[index - 1] ?? null : null;
}
