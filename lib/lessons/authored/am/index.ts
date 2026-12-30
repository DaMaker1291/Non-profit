import type { AuthoredLesson } from "../../../lesson-contract";

import { AMHARIC_LESSON as PLACE_VALUE } from "./place-value";
import { AMHARIC_LESSON as MULTIPLICATION } from "./multiplication";
import { AMHARIC_LESSON as NEGATIVES } from "./negatives";
import { AMHARIC_LESSON as FRACTIONS } from "./maths-fractions";
import { AMHARIC_LESSON as FRACTION_OPS } from "./fraction-ops";
import { AMHARIC_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { AMHARIC_LESSON as DECIMALS } from "./decimals";
import { AMHARIC_LESSON as PERCENTAGES } from "./percentages";
import { AMHARIC_LESSON as ORDER_OPS } from "./order-ops";
import { AMHARIC_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { AMHARIC_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { AMHARIC_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { AMHARIC_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { AMHARIC_LESSON as COORDINATES } from "./maths-coordinates";
import { AMHARIC_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { AMHARIC_LESSON as QUADRATICS } from "./maths-quadratics";
import { AMHARIC_LESSON as SURDS } from "./maths-surds";
import { AMHARIC_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { AMHARIC_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { AMHARIC_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { AMHARIC_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { AMHARIC_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { AMHARIC_LESSON as CELLS } from "./biology-cells";
import { AMHARIC_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";
import { applyAmharicAssessmentFeedback } from "./assessment-feedback";
import { applyAmharicTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE AMHARIC DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the other draft sets: the
// English page and client bundle must not download Amharic lesson text unless the
// learner asks for it. Every lesson is a machine draft. The translation record
// says so, the page prints a bilingual draft notice, and
// `reports/AMHARIC_REVIEW.md` names what a native Amharic-speaking teacher must
// check. Nothing here is a claim of review. Amharic reads left to right and uses
// Ethiopic script; formulas, figures and accepted answers stay as authored.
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

export const AMHARIC_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map((lesson) =>
  applyAmharicAssessmentFeedback(applyAmharicTaughtPath(lesson)),
);

export const AMHARIC_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  AMHARIC_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const AMHARIC_LESSON_IDS: readonly string[] = AMHARIC_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Amharic. The genome title stays English, so an Amharic
 *  page would otherwise open with an English heading above Amharic teaching. */
export const AMHARIC_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "የቦታ እሴት",
  "multiplication": "ማባዛት",
  "negatives": "አሉታዊ ቁጥሮች",
  "fractions": "ክፍልፋዮች",
  "fraction-ops": "በክፍልፋዮች ላይ ሥሌቶች",
  "factors-primes": "ብዜቶች፣ አካፋዮችና ዋና ቁጥሮች",
  "decimals": "የአስርዮሽ ቁጥሮች",
  "percentages": "በመቶኛ",
  "order-ops": "የሥሌት ቅደም ተከተል",
  "indices-intro": "ኢንዴክሶች፦ መግቢያ",
  "algebra-expressions": "የአልጀብራ አገላለጾች",
  "algebra-expand": "የአልጀብራ አገላለጾችን ማስፋት",
  "linear-equations": "የመስመራዊ እኩልታዎች",
  "coordinates": "መጋጠሚያዎች",
  "straight-lines": "ቀጥታ መስመሮችና ቁልቁል",
  "quadratics": "የኳድራቲክ እኩልታዎች",
  "surds": "ሱርዶች (የማይሟሉ ሥሮች)",
  "completing-square": "ካሬውን ማሟላት",
  "electricity-circuits": "የኤሌክትሪክ ዑደቶች",
  "moles-calcs": "የሞል ስሌቶች",
  "equations-stoich": "የኬሚካል እኩልታዎችና ስቶይኪዮሜትሪ",
  "energy-changes": "የኃይል ለውጦች",
  "cells": "ሕዋሳት",
  "photosynthesis": "ፎቶሲንቴሲስ (በብርሃን ምግብ ማዘጋጀት)",
};

export function amharicLessonFor(conceptId: string): AuthoredLesson | null {
  return AMHARIC_BY_CONCEPT[conceptId] ?? null;
}

export const AMHARIC_BLURBS: Readonly<Record<string, string>> = {
  addition: "ብዛቶችን ወደ አንድ ድምር ማጣመር።",
  subtraction: "አንድን ብዛት መቀነስ ወይም ልዩነቱን ማግኘት።",
  division: "ወደ እኩል ቡድኖች መከፋፈል።",
  "ratio": 'ክፍሎችን ከጠቅላላው ሳይሆን እርስ በርሳቸው ማወዳደር።',
  "proportion": 'ሁለት መጠኖች አብረው የሚለኩበት ግንኙነት።',
  "rounding": 'ቁጥሮችን ወደ ተገቢ ትክክለኛነት ማቅለል።',
  "place-value": "የአንድ አሃዝ ዋጋ በሚገኝበት ቦታ ይወሰናል።",
  multiplication: "እኩል ቡድኖችን ደጋግሞ መደመር።",
  negatives: "ከዜሮ በታች ያሉ ቁጥሮችና ሥሌቶቻቸው።",
  fractions: "የአንድ ሙሉ እኩል ክፍሎች፤ የሁለት ቁጥሮች ጥምርታ።",
  "fraction-ops": "በክፍልፋዮች ላይ መደመር፣ መቀነስ፣ ማባዛትና መከፋፈል።",
  "factors-primes": "አካፋዮች፣ ብዜቶች፣ የዋና ቁጥሮች ማባዛት፣ ትልቁ የጋራ አካፋይና ትንሹ የጋራ ብዜት።",
  decimals: "ከአሥር የሚገኙ ክፍልፋዮች በቦታ እሴት ተጽፈዋል።",
  percentages: "ክፍል ከመቶ፤ ማወዳደር፣ መለወጥና ማስላት።",
  "order-ops": "የሥሌት ቅደም ተከተል ለሁሉም አገላለጾች።",
  "indices-intro": "ኢንዴክሶችና የማባዛትና የመከፋፈል ሕጎች።",
  "algebra-expressions": "ለማይታወቁ ቁጥሮችና ተለዋዋጮች የሚያገለግሉ ፊደላት።",
  "algebra-expand": "ቅንፎችን ማስፋት — እና ተቃራኒው ሥራ።",
  "linear-equations": "ተቃራኒ ሥራዎችን በመጠቀም ያልታወቀውን መፈለግ።",
  coordinates: "በቦታው ላይ ያሉ ነጥቦች፤ መስመር እንደ እኩልታ ስዕል።",
  "straight-lines": "ቅልጥፍናና መቋረጫ፦ y = mx + c።",
  quadratics: "የኳድራቲክ እኩልታዎችን መፍታት።",
  surds: "የማይሟሉ ሥሮችና ሕጎቻቸው።",
  "completing-square": "አገላለጽን ወደ ፍጹም ካሬ መለወጥ።",
  "electricity-circuits": "የኤሌክትሪክ ጅረት፣ የኃይል ልዩነትና ተቃውሞ።",
  "moles-calcs": "ሞል፣ የሞል ብዛትና የኬሚካል ስሌቶች።",
  "equations-stoich": "የኬሚካል እኩልታዎችን ማመጣጠንና የሞል ስሌቶች።",
  "energy-changes": "ኤንታልፒ፣ የሙቀት ለውጥና የኃይል ስዕሎች።",
  cells: "የሕዋስ ክፍሎችና ሥራቸው።",
  photosynthesis: "ዕፅዋት በብርሃን ምግብ የሚያዘጋጁበት ሂደት።",
  "pythagoras": "a² + b² = c² በእያንዳንዱ የቀኝ ትሪያንግል።",
  "angles-lines": "የማዕዘን እውነታዎች በመስመሮች፣ በነጥቦች ዙሪያ እና በፖሊጎኖች።",
  "area-perimeter": "ክልሎችን እና ድንበሮቻቸውን መለካት.",
  "volume": "3-D ጠጣርን በመሙላት እና በመጠቅለል።",
};

export function amharicTitleFor(conceptId: string): string | null {
  return AMHARIC_TITLES[conceptId] ?? null;
}

export function amharicNextLesson(conceptId: string): AuthoredLesson | null {
  const index = AMHARIC_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? AMHARIC_LESSONS[index + 1] ?? null : null;
}

export function amharicPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = AMHARIC_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? AMHARIC_LESSONS[index - 1] ?? null : null;
}

export function amharicBlurbFor(conceptId: string): string | null {
  return AMHARIC_BLURBS[conceptId] ?? null;
}
