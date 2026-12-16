import type { AuthoredLesson } from "../../../lesson-contract";

import { HAUSA_LESSON as PLACE_VALUE } from "./place-value";
import { HAUSA_LESSON as MULTIPLICATION } from "./multiplication";
import { HAUSA_LESSON as NEGATIVES } from "./negatives";
import { HAUSA_LESSON as FRACTIONS } from "./maths-fractions";
import { HAUSA_LESSON as FRACTION_OPS } from "./fraction-ops";
import { HAUSA_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { HAUSA_LESSON as DECIMALS } from "./decimals";
import { HAUSA_LESSON as PERCENTAGES } from "./percentages";
import { HAUSA_LESSON as ORDER_OPS } from "./order-ops";
import { HAUSA_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { HAUSA_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { HAUSA_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { HAUSA_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { HAUSA_LESSON as COORDINATES } from "./maths-coordinates";
import { HAUSA_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { HAUSA_LESSON as QUADRATICS } from "./maths-quadratics";
import { HAUSA_LESSON as SURDS } from "./maths-surds";
import { HAUSA_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { HAUSA_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { HAUSA_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { HAUSA_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { HAUSA_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { HAUSA_LESSON as CELLS } from "./biology-cells";
import { HAUSA_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";

// THE HAUSA DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the other draft sets: the
// English page and client bundle must not download Hausa lesson text unless the
// learner asks for it.
//
// Every lesson is a machine draft. The translation record says so, the page
// prints a bilingual draft notice, and `reports/HAUSA_REVIEW.md` names what a
// native Hausa-speaking teacher must check. Nothing here is a claim of review.
// Hausa reads left to right; formulas, figures and accepted answers stay as
// authored in English.
const RAW_LESSONS: readonly AuthoredLesson[] = [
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
];

export const HAUSA_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS;

export const HAUSA_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  HAUSA_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const HAUSA_LESSON_IDS: readonly string[] = HAUSA_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Hausa. The genome title stays English, so a Hausa
 *  page would otherwise open with an English heading above Hausa teaching. */
export const HAUSA_TITLES: Readonly<Record<string, string>> = {
  "place-value": "Darajar wuri",
  multiplication: "Ninkawa",
  negatives: "Lambobi marasa kyau",
  fractions: "Juzu'i",
  "fraction-ops": "Ayyuka a kan juzu'i",
  "factors-primes": "Maɓallan lamba, ninkin lamba da lambobin farko",
  decimals: "Adadi na goma",
  percentages: "Kashi cikin ɗari",
  "order-ops": "Tsarin ayyukan lissafi",
  "indices-intro": "Maɗaukaki: gabatarwa",
  "algebra-expressions": "Maganganun aljebra",
  "algebra-expand": "Faɗaɗa maganganun aljebra",
  "linear-equations": "Daidaiton layi",
  coordinates: "Wuraren daidaitawa",
  "straight-lines": "Layi madaidaici da gangara",
  quadratics: "Daidaiton murabba'i",
  surds: "Surds (tushen da ba a iya cika shi ba)",
  "completing-square": "Cika murabba'i",
  "electricity-circuits": "Da'irar lantarki",
  "moles-calcs": "Lissafin mol",
  "equations-stoich": "Daidaiton lissafin sinadari da lissafin adadi",
  "energy-changes": "Canjin makamashi",
  cells: "Ƙwayar halitta",
  photosynthesis: "Photosynthesis (gina abinci da haske)",
};

export function hausaLessonFor(conceptId: string): AuthoredLesson | null {
  return HAUSA_BY_CONCEPT[conceptId] ?? null;
}

export function hausaTitleFor(conceptId: string): string | null {
  return HAUSA_TITLES[conceptId] ?? null;
}
