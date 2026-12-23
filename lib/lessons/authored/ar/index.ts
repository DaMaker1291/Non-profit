import type { AuthoredLesson } from "../../../lesson-contract";
import { withRtlIsolates } from "../../../rtl";
import { ARABIC_LESSON as PLACE_VALUE } from "./place-value";
import { ARABIC_LESSON as MULTIPLICATION } from "./multiplication";
import { ARABIC_LESSON as NEGATIVES } from "./negatives";
import { ARABIC_LESSON as FRACTIONS } from "./fractions";
import { ARABIC_LESSON as FRACTION_OPS } from "./fraction-ops";
import { ARABIC_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { ARABIC_LESSON as DECIMALS } from "./decimals";
import { ARABIC_LESSON as PERCENTAGES } from "./percentages";
import { ARABIC_LESSON as ORDER_OPS } from "./order-ops";
import { ARABIC_LESSON as INDICES_INTRO } from "./indices-intro";
import { ARABIC_LESSON as ALGEBRA_EXPRESSIONS } from "./algebra-expressions";
import { ARABIC_LESSON as ALGEBRA_EXPAND } from "./algebra-expand";
import { ARABIC_LESSON as LINEAR_EQUATIONS } from "./linear-equations";
import { ARABIC_LESSON as COORDINATES } from "./coordinates";
import { ARABIC_LESSON as STRAIGHT_LINES } from "./straight-lines";
import { ARABIC_LESSON as QUADRATICS } from "./quadratics";
import { ARABIC_LESSON as SURDS } from "./surds";
import { ARABIC_LESSON as COMPLETING_SQUARE } from "./completing-square";
import { ARABIC_LESSON as ELECTRICITY_CIRCUITS } from "./electricity-circuits";
import { ARABIC_LESSON as MOLES_CALCS } from "./moles-calcs";
import { ARABIC_LESSON as EQUATIONS_STOICH } from "./equations-stoich";
import { ARABIC_LESSON as ENERGY_CHANGES } from "./energy-changes";
import { ARABIC_LESSON as CELLS } from "./cells";
import { ARABIC_LESSON as PHOTOSYNTHESIS } from "./photosynthesis";
import { applyArabicAssessmentFeedback } from "./assessment-feedback";
import { applyArabicTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE ARABIC DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the Portuguese and Spanish
// sets: the English page and client bundle must not download Arabic lesson
// text unless the learner asks for it.
//
// Every lesson is a machine draft. The translation record says so, the page
// prints a bilingual draft notice, and `reports/ARABIC_REVIEW.md` names what a
// native Arabic-speaking teacher must check. Nothing here is a claim of review.
// Display strings pass through `withRtlIsolates` so formulas and numbers stay
// left to right inside right-to-left prose; IDs and accepted answers are left
// byte-for-byte as authored.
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

export const ARABIC_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map((lesson) =>
  withRtlIsolates(applyArabicAssessmentFeedback(applyArabicTaughtPath(lesson))),
);

export const ARABIC_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  ARABIC_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const ARABIC_LESSON_IDS: readonly string[] = ARABIC_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Arabic. The genome title stays English, so an Arabic
 *  page would otherwise open with an English heading above Arabic teaching. */
export const ARABIC_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "القيمة المكانية",
  multiplication: "الضرب",
  negatives: "الأعداد الصحيحة",
  fractions: "الكسور",
  "fraction-ops": "العمليات على الكسور",
  "factors-primes": "القواسم والمضاعفات والأعداد الأولية",
  decimals: "الأعداد العشرية",
  percentages: "النسب المئوية",
  "order-ops": "ترتيب العمليات",
  "indices-intro": "القوى: مقدمة",
  "algebra-expressions": "المقادير الجبرية",
  "algebra-expand": "نشر المقادير",
  "linear-equations": "المعادلات الخطية",
  coordinates: "الإحداثيات الديكارتية",
  "straight-lines": "المستقيم والميل",
  quadratics: "المعادلات التربيعية",
  surds: "الجذور والجذور التربيعية",
  "completing-square": "إكمال المربع",
  "electricity-circuits": "الدوائر الكهربية",
  "moles-calcs": "الحسابات بالمول",
  "equations-stoich": "المعادلات الكيميائية والحساب الكيميائي",
  "energy-changes": "تغيرات الطاقة",
  cells: "الخلايا",
  photosynthesis: "البناء الضوئي",
};

export function arabicLessonFor(conceptId: string): AuthoredLesson | null {
  return ARABIC_BY_CONCEPT[conceptId] ?? null;
}

export function arabicTitleFor(conceptId: string): string | null {
  return ARABIC_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Arabic draft sequence. An Arabic page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no Arabic lesson yet. */
export function arabicNextLesson(conceptId: string): AuthoredLesson | null {
  const index = ARABIC_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? ARABIC_LESSONS[index + 1] ?? null : null;
}

export function arabicPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = ARABIC_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? ARABIC_LESSONS[index - 1] ?? null : null;
}
