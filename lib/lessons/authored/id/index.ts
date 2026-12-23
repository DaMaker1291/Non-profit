import type { AuthoredLesson } from "../../../lesson-contract";
import { applyIndonesianAssessmentFeedback } from "./assessment-feedback";
import { applyIndonesianTaughtPath } from "./taught";

import { INDONESIAN_LESSON as PLACE_VALUE } from "./place-value";
import { INDONESIAN_LESSON as MULTIPLICATION } from "./multiplication";
import { INDONESIAN_LESSON as NEGATIVES } from "./negatives";
import { INDONESIAN_LESSON as FRACTIONS } from "./maths-fractions";
import { INDONESIAN_LESSON as FRACTION_OPS } from "./fraction-ops";
import { INDONESIAN_LESSON as FACTORS_PRIMES } from "./factors-primes";
import { INDONESIAN_LESSON as DECIMALS } from "./decimals";
import { INDONESIAN_LESSON as PERCENTAGES } from "./percentages";
import { INDONESIAN_LESSON as ORDER_OPS } from "./order-ops";
import { INDONESIAN_LESSON as INDICES_INTRO } from "./maths-indices-intro";
import { INDONESIAN_LESSON as ALGEBRA_EXPRESSIONS } from "./maths-algebra-expressions";
import { INDONESIAN_LESSON as ALGEBRA_EXPAND } from "./maths-algebra-expand";
import { INDONESIAN_LESSON as LINEAR_EQUATIONS } from "./maths-linear-equations";
import { INDONESIAN_LESSON as COORDINATES } from "./maths-coordinates";
import { INDONESIAN_LESSON as STRAIGHT_LINES } from "./maths-straight-lines";
import { INDONESIAN_LESSON as QUADRATICS } from "./maths-quadratics";
import { INDONESIAN_LESSON as SURDS } from "./maths-surds";
import { INDONESIAN_LESSON as COMPLETING_SQUARE } from "./maths-completing-square";
import { INDONESIAN_LESSON as ELECTRICITY_CIRCUITS } from "./physics-circuits";
import { INDONESIAN_LESSON as MOLES_CALCS } from "./chemistry-moles-calcs";
import { INDONESIAN_LESSON as EQUATIONS_STOICH } from "./chemistry-equations";
import { INDONESIAN_LESSON as ENERGY_CHANGES } from "./chemistry-energy-changes";
import { INDONESIAN_LESSON as CELLS } from "./biology-cells";
import { INDONESIAN_LESSON as PHOTOSYNTHESIS } from "./biology-photosynthesis";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

// THE INDONESIAN DRAFT SET — the 24 full authored lessons, in app order.
//
// SERVER-ONLY on purpose, for the same reason as the other draft sets: the
// English page and client bundle must not download Indonesian lesson text unless the
// learner asks for it. Every lesson is a machine draft. The translation record
// says so, the page prints a bilingual draft notice, and
// `reports/INDONESIAN_REVIEW.md` names what a native Indonesian-speaking teacher must
// check. Nothing here is a claim of review. Indonesian reads left to right and uses
// Latin script; formulas, figures and accepted answers stay as authored.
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

export const INDONESIAN_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map(applyIndonesianTaughtPath).map(applyIndonesianAssessmentFeedback);

export const INDONESIAN_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  INDONESIAN_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const INDONESIAN_LESSON_IDS: readonly string[] = INDONESIAN_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Indonesian. The genome title stays English, so an Indonesian
 *  page would otherwise open with an English heading above Indonesian teaching. */
export const INDONESIAN_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
  "place-value": "Nilai tempat",
  "multiplication": "Perkalian",
  "negatives": "Bilangan negatif",
  "fractions": "Pecahan",
  "fraction-ops": "Operasi pecahan",
  "factors-primes": "Faktor, kelipatan, dan bilangan prima",
  "decimals": "Bilangan desimal",
  "percentages": "Persentase",
  "order-ops": "Urutan operasi",
  "indices-intro": "Indeks: pengantar",
  "algebra-expressions": "Ekspresi aljabar",
  "algebra-expand": "Menjabarkan ekspresi aljabar",
  "linear-equations": "Persamaan linear",
  "coordinates": "Koordinat",
  "straight-lines": "Garis lurus dan gradien",
  "quadratics": "Persamaan kuadrat",
  "surds": "Bentuk akar",
  "completing-square": "Melengkapkan kuadrat sempurna",
  "electricity-circuits": "Rangkaian listrik",
  "moles-calcs": "Perhitungan mol",
  "equations-stoich": "Persamaan kimia dan stoikiometri",
  "energy-changes": "Perubahan energi",
  "cells": "Sel",
  "photosynthesis": "Fotosintesis",
};

export function indonesianLessonFor(conceptId: string): AuthoredLesson | null {
  return INDONESIAN_BY_CONCEPT[conceptId] ?? null;
}

export function indonesianTitleFor(conceptId: string): string | null {
  return INDONESIAN_TITLES[conceptId] ?? null;
}


export const INDONESIAN_BLURBS: Readonly<Record<string, string>> = {
  "place-value": "Nilai sebuah angka ditentukan oleh tempatnya.",
  multiplication: "Menjumlahkan kelompok yang sama berulang kali.",
  negatives: "Bilangan di bawah nol dan cara menghitungnya.",
  fractions: "Bagian yang sama dari satu keseluruhan; perbandingan dua bilangan.",
  "fraction-ops": "Menambah, mengurangi, mengalikan dan membagi pecahan.",
  "factors-primes": "Faktor, kelipatan, faktorisasi prima, FPB dan KPK.",
  decimals: "Persepuluhan dan perseratusan ditulis dengan nilai tempat.",
  percentages: "Bagian dari seratus: membandingkan, mengubah dan menghitung.",
  "order-ops": "Urutan operasi untuk semua ekspresi.",
  "indices-intro": "Indeks, pangkat dan hukum perkalian serta pembagian.",
  "algebra-expressions": "Huruf untuk bilangan yang belum diketahui dan variabel.",
  "algebra-expand": "Menjabarkan tanda kurung — dan kebalikannya.",
  "linear-equations": "Menemukan yang belum diketahui dengan operasi kebalikan.",
  coordinates: "Titik pada bidang; garis sebagai gambar persamaan.",
  "straight-lines": "Gradien dan titik potong: y = mx + c.",
  quadratics: "Menyelesaikan persamaan kuadrat.",
  surds: "Akar yang tidak sempurna dan hukumnya.",
  "completing-square": "Mengubah ekspresi menjadi kuadrat sempurna.",
  "electricity-circuits": "Arus listrik, tegangan dan hambatan.",
  "moles-calcs": "Mol, massa molar dan perhitungan kimia.",
  "equations-stoich": "Menyetarakan persamaan kimia dan menghitung mol.",
  "energy-changes": "Entalpi, perubahan panas dan diagram energi.",
  cells: "Bagian sel dan fungsinya.",
  photosynthesis: "Proses tumbuhan membuat makanan dengan cahaya.",
};

export function indonesianNextLesson(conceptId: string): AuthoredLesson | null {
  const index = INDONESIAN_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? INDONESIAN_LESSONS[index + 1] ?? null : null;
}

export function indonesianPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = INDONESIAN_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? INDONESIAN_LESSONS[index - 1] ?? null : null;
}

export function indonesianBlurbFor(conceptId: string): string | null {
  return INDONESIAN_BLURBS[conceptId] ?? null;
}
