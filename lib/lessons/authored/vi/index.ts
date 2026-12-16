import type { AuthoredLesson } from "../../../lesson-contract";

import { VIETNAMESE_LESSON as PLACE_VALUE } from "./place-value";
import { VIETNAMESE_LESSON as MULTIPLICATION } from "./multiplication";
import { VIETNAMESE_LESSON as NEGATIVES } from "./negatives";
import { VIETNAMESE_LESSON as FRACTIONS } from "./maths-fractions";
import { VIETNAMESE_LESSON as FRACTION_OPS } from "./fraction-ops";
import { VIETNAMESE_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { VIETNAMESE_LESSON as DECIMALS } from "./decimals";
import { VIETNAMESE_LESSON as PERCENTAGES } from "./percentages";
import { VIETNAMESE_LESSON as ORDER_OPS } from "./order-ops";
import { VIETNAMESE_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { VIETNAMESE_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { VIETNAMESE_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { VIETNAMESE_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { VIETNAMESE_LESSON as COORDINATES } from "./maths-coordinates";
import { VIETNAMESE_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { VIETNAMESE_LESSON as QUADRATICS } from "./maths-quadratics";
import { VIETNAMESE_LESSON as SURDS } from "./maths-surds";
import { VIETNAMESE_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { VIETNAMESE_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { VIETNAMESE_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { VIETNAMESE_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { VIETNAMESE_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { VIETNAMESE_LESSON as CELLS } from "./biology-cells";
import { VIETNAMESE_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";

// THE VIETNAMESE DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the other draft sets: the
// English page and client bundle must not download Vietnamese lesson text unless the
// learner asks for it. Every lesson is a machine draft. The translation record
// says so, the page prints a Vietnamese and English draft notice, and
// `reports/VIETNAMESE_REVIEW.md` names what a native Vietnamese-speaking teacher must
// check. Nothing here is a claim of review. Vietnamese reads left to right and uses
// Latin script with diacritics; formulas, figures and accepted answers stay as authored.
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

export const VIETNAMESE_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS;

export const VIETNAMESE_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  VIETNAMESE_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const VIETNAMESE_LESSON_IDS: readonly string[] = VIETNAMESE_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Vietnamese. The genome title stays English, so a Vietnamese
 *  page would otherwise open with an English heading above Vietnamese teaching. */
export const VIETNAMESE_TITLES: Readonly<Record<string, string>> = {
  "place-value": "Giá trị theo vị trí",
  "multiplication": "Phép nhân",
  "negatives": "Số nguyên âm",
  "fractions": "Phân số",
  "fraction-ops": "Các phép tính với phân số",
  "factors-primes": "Ước, bội và số nguyên tố",
  "decimals": "Số thập phân",
  "percentages": "Tỉ số phần trăm",
  "order-ops": "Thứ tự thực hiện phép tính",
  "indices-intro": "Lũy thừa: nhập môn",
  "algebra-expressions": "Biểu thức đại số",
  "algebra-expand": "Khai triển biểu thức đại số",
  "linear-equations": "Phương trình bậc nhất một ẩn",
  "coordinates": "Tọa độ",
  "straight-lines": "Đường thẳng và hệ số góc",
  "quadratics": "Phương trình bậc hai",
  "surds": "Căn thức",
  "completing-square": "Hoàn thành bình phương",
  "electricity-circuits": "Mạch điện",
  "moles-calcs": "Tính toán số mol",
  "equations-stoich": "Phương trình hóa học và tính theo phương trình hóa học",
  "energy-changes": "Biến đổi năng lượng",
  "cells": "Tế bào",
  "photosynthesis": "Quang hợp",
};

export function vietnameseLessonFor(conceptId: string): AuthoredLesson | null {
  return VIETNAMESE_BY_CONCEPT[conceptId] ?? null;
}

export function vietnameseTitleFor(conceptId: string): string | null {
  return VIETNAMESE_TITLES[conceptId] ?? null;
}
