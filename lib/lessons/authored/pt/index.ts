import type { AuthoredLesson } from "../../../lesson-contract";
import { PORTUGUESE_LESSON as PLACE_VALUE } from "./place-value";
import { PORTUGUESE_LESSON as MULTIPLICATION } from "./multiplication";
import { PORTUGUESE_LESSON as NEGATIVES } from "./negatives";
import { PORTUGUESE_LESSON as FRACTIONS } from "./fractions";
import { PORTUGUESE_LESSON as FRACTION_OPS } from "./fraction-ops";
import { PORTUGUESE_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { PORTUGUESE_LESSON as DECIMALS } from "./decimals";
import { PORTUGUESE_LESSON as PERCENTAGES } from "./percentages";
import { PORTUGUESE_LESSON as ORDER_OPS } from "./order-ops";
import { PORTUGUESE_LESSON as INDICES_INTRO } from "./indices-intro";
import { PORTUGUESE_LESSON as ALGEBRA_EXPRESSIONS } from "./algebra-expressions";
import { PORTUGUESE_LESSON as ALGEBRA_EXPAND } from "./algebra-expand";
import { PORTUGUESE_LESSON as LINEAR_EQUATIONS } from "./linear-equations";
import { PORTUGUESE_LESSON as COORDINATES } from "./coordinates";
import { PORTUGUESE_LESSON as STRAIGHT_LINES } from "./straight-lines";
import { PORTUGUESE_LESSON as QUADRATICS } from "./quadratics";
import { PORTUGUESE_LESSON as SURDS } from "./surds";
import { PORTUGUESE_LESSON as COMPLETING_SQUARE } from "./completing-square";
import { PORTUGUESE_LESSON as ELECTRICITY_CIRCUITS } from "./electricity-circuits";
import { PORTUGUESE_LESSON as MOLES_CALCS } from "./moles-calcs";
import { PORTUGUESE_LESSON as EQUATIONS_STOICH } from "./equations-stoich";
import { PORTUGUESE_LESSON as ENERGY_CHANGES } from "./energy-changes";
import { PORTUGUESE_LESSON as CELLS } from "./cells";
import { PORTUGUESE_LESSON as PHOTOSYNTHESIS } from "./photosynthesis";
import { applyPortugueseAssessmentFeedback } from "./assessment-feedback";
import { applyPortugueseTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE PORTUGUESE DRAFT SET — the 24 full authored lessons, in app order.
//
// This module is SERVER-ONLY on purpose. It is imported by the plain lesson
// route, the Portuguese JSON route and the server lesson page, never by the
// English client bundle. A learner reading English must not download 700 KB of
// Portuguese text they did not ask for.
//
// Every lesson here is a machine draft. The translation record says so, the
// page prints a bilingual draft notice, and `reports/PORTUGUESE_REVIEW.md` names
// what a native Portuguese-speaking teacher must check. Nothing in this file is
// a claim of review.
const BASE_PORTUGUESE_LESSONS: readonly AuthoredLesson[] = [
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

export const PORTUGUESE_LESSONS: readonly AuthoredLesson[] = BASE_PORTUGUESE_LESSONS.map(applyPortugueseTaughtPath).map(applyPortugueseAssessmentFeedback);

export const PORTUGUESE_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  PORTUGUESE_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const PORTUGUESE_LESSON_IDS: readonly string[] = PORTUGUESE_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Portuguese. The genome title stays English, so a
 *  Portuguese page would otherwise open with an English heading above
 *  Portuguese teaching. */
export const PORTUGUESE_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "Valor posicional",
  multiplication: "Multiplicação",
  negatives: "Números inteiros",
  fractions: "Frações",
  "fraction-ops": "Operações com frações",
  "factors-primes": "Divisores, múltiplos e números primos",
  decimals: "Números decimais",
  percentages: "Porcentagens",
  "order-ops": "Ordem das operações",
  "indices-intro": "Potências: introdução",
  "algebra-expressions": "Expressões algébricas",
  "algebra-expand": "Desenvolver expressões",
  "linear-equations": "Equações do 1.º grau",
  coordinates: "Coordenadas cartesianas",
  "straight-lines": "Reta e coeficiente angular",
  quadratics: "Equações do 2.º grau",
  surds: "Radicais e raízes quadradas",
  "completing-square": "Completar o quadrado",
  "electricity-circuits": "Circuitos elétricos",
  "moles-calcs": "Cálculos com quantidade de matéria",
  "equations-stoich": "Equações químicas e estequiometria",
  "energy-changes": "Mudanças de energia",
  cells: "Células",
  photosynthesis: "Fotossíntese",
};

export function portugueseLessonFor(conceptId: string): AuthoredLesson | null {
  return PORTUGUESE_BY_CONCEPT[conceptId] ?? null;
}

export function portugueseTitleFor(conceptId: string): string | null {
  return PORTUGUESE_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Portuguese draft sequence. A Portuguese
 *  page must never send a learner to an English fallback merely because the
 *  English genome has a neighbouring concept with no Portuguese lesson yet. */
export function portugueseNextLesson(conceptId: string): AuthoredLesson | null {
  const index = PORTUGUESE_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? PORTUGUESE_LESSONS[index + 1] ?? null : null;
}

export function portuguesePreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = PORTUGUESE_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? PORTUGUESE_LESSONS[index - 1] ?? null : null;
}
