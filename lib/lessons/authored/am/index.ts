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
];

export const AMHARIC_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS;

export const AMHARIC_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  AMHARIC_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const AMHARIC_LESSON_IDS: readonly string[] = AMHARIC_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Amharic. The genome title stays English, so an Amharic
 *  page would otherwise open with an English heading above Amharic teaching. */
export const AMHARIC_TITLES: Readonly<Record<string, string>> = {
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

export function amharicTitleFor(conceptId: string): string | null {
  return AMHARIC_TITLES[conceptId] ?? null;
}
