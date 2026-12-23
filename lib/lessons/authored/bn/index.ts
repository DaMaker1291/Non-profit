import type { AuthoredLesson } from "../../../lesson-contract";
import { BENGALI_LESSON as PLACE_VALUE } from "./place-value";
import { BENGALI_LESSON as MULTIPLICATION } from "./multiplication";
import { BENGALI_LESSON as NEGATIVES } from "./negatives";
import { BENGALI_LESSON as FRACTIONS } from "./maths-fractions";
import { BENGALI_LESSON as FRACTION_OPS } from "./fraction-ops";
import { BENGALI_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { BENGALI_LESSON as DECIMALS } from "./decimals";
import { BENGALI_LESSON as PERCENTAGES } from "./percentages";
import { BENGALI_LESSON as ORDER_OPS } from "./order-ops";
import { BENGALI_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { BENGALI_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { BENGALI_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { BENGALI_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { BENGALI_LESSON as COORDINATES } from "./maths-coordinates";
import { BENGALI_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { BENGALI_LESSON as QUADRATICS } from "./maths-quadratics";
import { BENGALI_LESSON as SURDS } from "./maths-surds";
import { BENGALI_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { BENGALI_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { BENGALI_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { BENGALI_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { BENGALI_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { BENGALI_LESSON as CELLS } from "./biology-cells";
import { BENGALI_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";
import { applyBengaliAssessmentFeedback } from "./assessment-feedback";
import { applyBengaliTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE BENGALI DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the Hindi, Arabic, Spanish,
// Portuguese and French sets: the English page and client bundle must not
// download Bengali lesson text unless the learner asks for it.
//
// Every lesson is a machine draft. The translation record says so, the page
// prints a bilingual draft notice, and `reports/BENGALI_REVIEW.md` names what a
// native Bengali-speaking teacher must check. Nothing here is a claim of review.
// Bengali reads left to right; formulas, figures and accepted answers stay as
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
  ...R9_LESSONS,
  ...R10_LESSONS,
];

export const BENGALI_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map((lesson) =>
  applyBengaliAssessmentFeedback(applyBengaliTaughtPath(lesson)),
);

export const BENGALI_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  BENGALI_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const BENGALI_LESSON_IDS: readonly string[] = BENGALI_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Bengali. The genome title stays English, so a Bengali
 *  page would otherwise open with an English heading above Bengali teaching. */
export const BENGALI_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "স্থানীয় মান",
  multiplication: "গুণ",
  negatives: "ঋণাত্মক সংখ্যা",
  fractions: "ভগ্নাংশ",
  "fraction-ops": "ভগ্নাংশের হিসাব",
  "factors-primes": "গুণনীয়ক, গুণিতক ও মৌলিক সংখ্যা",
  decimals: "দশমিক সংখ্যা",
  percentages: "শতকরা",
  "order-ops": "হিসাবের ক্রম",
  "indices-intro": "সূচক: প্রথম পরিচয়",
  "algebra-expressions": "বীজগণিতীয় রাশি",
  "algebra-expand": "রাশির বিস্তৃতি",
  "linear-equations": "সরল সমীকরণ",
  coordinates: "স্থানাঙ্ক",
  "straight-lines": "সরলরেখা ও ঢাল",
  quadratics: "দ্বিঘাত সমীকরণ",
  surds: "করণী",
  "completing-square": "পূর্ণবর্গ পদ্ধতি",
  "electricity-circuits": "বৈদ্যুতিক বর্তনী",
  "moles-calcs": "মোল দিয়ে হিসাব",
  "equations-stoich": "রাসায়নিক সমীকরণ ও স্টয়কিয়োমিতি",
  "energy-changes": "শক্তির পরিবর্তন",
  cells: "কোষ",
  photosynthesis: "সালোকসংশ্লেষণ",
};

export function bengaliLessonFor(conceptId: string): AuthoredLesson | null {
  return BENGALI_BY_CONCEPT[conceptId] ?? null;
}

export function bengaliTitleFor(conceptId: string): string | null {
  return BENGALI_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Bengali draft sequence. A Bengali page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no Bengali lesson yet. */
export function bengaliNextLesson(conceptId: string): AuthoredLesson | null {
  const index = BENGALI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? BENGALI_LESSONS[index + 1] ?? null : null;
}

export function bengaliPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = BENGALI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? BENGALI_LESSONS[index - 1] ?? null : null;
}
