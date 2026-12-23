import type { AuthoredLesson } from "../../../lesson-contract";
import { HINDI_LESSON as PLACE_VALUE } from "./place-value";
import { HINDI_LESSON as MULTIPLICATION } from "./multiplication";
import { HINDI_LESSON as NEGATIVES } from "./negatives";
import { HINDI_LESSON as FRACTIONS } from "./maths-fractions";
import { HINDI_LESSON as FRACTION_OPS } from "./fraction-ops";
import { HINDI_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { HINDI_LESSON as DECIMALS } from "./decimals";
import { HINDI_LESSON as PERCENTAGES } from "./percentages";
import { HINDI_LESSON as ORDER_OPS } from "./order-ops";
import { HINDI_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { HINDI_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { HINDI_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { HINDI_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { HINDI_LESSON as COORDINATES } from "./maths-coordinates";
import { HINDI_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { HINDI_LESSON as QUADRATICS } from "./maths-quadratics";
import { HINDI_LESSON as SURDS } from "./maths-surds";
import { HINDI_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { HINDI_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { HINDI_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { HINDI_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { HINDI_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { HINDI_LESSON as CELLS } from "./biology-cells";
import { HINDI_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";
import { applyHindiAssessmentFeedback } from "./assessment-feedback";
import { applyHindiTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE HINDI DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the Portuguese, Spanish and
// Arabic sets: the English page and client bundle must not download Hindi
// lesson text unless the learner asks for it.
//
// Every lesson is a machine draft. The translation record says so, the page
// prints a bilingual draft notice, and `reports/HINDI_REVIEW.md` names what a
// native Hindi-speaking teacher must check. Nothing here is a claim of review.
// Hindi reads left to right; formulas, figures and accepted answers stay as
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

export const HINDI_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map((lesson) =>
  applyHindiAssessmentFeedback(applyHindiTaughtPath(lesson)),
);

export const HINDI_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  HINDI_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const HINDI_LESSON_IDS: readonly string[] = HINDI_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Hindi. The genome title stays English, so a Hindi
 *  page would otherwise open with an English heading above Hindi teaching. */
export const HINDI_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "स्थानीय मान",
  multiplication: "गुणा",
  negatives: "ऋणात्मक संख्याएँ",
  fractions: "भिन्न",
  "fraction-ops": "भिन्नों पर संक्रियाएँ",
  "factors-primes": "गुणनखंड, गुणज और अभाज्य संख्याएँ",
  decimals: "दशमलव",
  percentages: "प्रतिशत",
  "order-ops": "संक्रियाओं का क्रम",
  "indices-intro": "घातांक: परिचय",
  "algebra-expressions": "बीजीय व्यंजक",
  "algebra-expand": "बीजीय व्यंजकों का विस्तार",
  "linear-equations": "रैखिक समीकरण",
  coordinates: "निर्देशांक",
  "straight-lines": "सरल रेखा और ढाल",
  quadratics: "द्विघात समीकरण",
  surds: "करणी",
  "completing-square": "पूर्ण वर्ग बनाना",
  "electricity-circuits": "विद्युत परिपथ",
  "moles-calcs": "मोल से गणनाएँ",
  "equations-stoich": "रासायनिक समीकरण और स्टॉइकियोमिति",
  "energy-changes": "ऊर्जा परिवर्तन",
  cells: "कोशिका",
  photosynthesis: "प्रकाश संश्लेषण",
};

export function hindiLessonFor(conceptId: string): AuthoredLesson | null {
  return HINDI_BY_CONCEPT[conceptId] ?? null;
}

export function hindiTitleFor(conceptId: string): string | null {
  return HINDI_TITLES[conceptId] ?? null;
}

/** The next and previous lesson in the Hindi draft sequence. A Hindi page
 *  must never send a learner to an English fallback merely because the English
 *  genome has a neighbouring concept with no Hindi lesson yet. */
export function hindiNextLesson(conceptId: string): AuthoredLesson | null {
  const index = HINDI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? HINDI_LESSONS[index + 1] ?? null : null;
}

export function hindiPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = HINDI_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? HINDI_LESSONS[index - 1] ?? null : null;
}
