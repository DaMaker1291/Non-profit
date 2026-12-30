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
import { HAUSA_TAUGHT_01 } from "./taught-01";
import { HAUSA_TAUGHT_02 } from "./taught-02";
import { HAUSA_TAUGHT_03 } from "./taught-03";
import { HAUSA_TAUGHT_04 } from "./taught-04";
import { HAUSA_TAUGHT_05 } from "./taught-05";
import { HAUSA_TAUGHT_06 } from "./taught-06";
import { HAUSA_TAUGHT_07 } from "./taught-07";
import { HAUSA_TAUGHT_08 } from "./taught-08";
import { HAUSA_TAUGHT_09 } from "./taught-09";
import { HAUSA_TAUGHT_10 } from "./taught-10";
import { HAUSA_TAUGHT_11 } from "./taught-11";
import { HAUSA_TAUGHT_12 } from "./taught-12";
import { applyHausaAssessmentFeedback } from "./assessment-feedback";
import { applyHausaTaughtPath } from "./taught";
import { R9_LESSONS, R9_TITLES } from "./batch-r9";
import { R10_LESSONS, R10_TITLES } from "./batch-r10";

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
  ...R9_LESSONS,
  ...R10_LESSONS,
];

export const HAUSA_LESSONS: readonly AuthoredLesson[] = RAW_LESSONS.map((lesson) =>
  applyHausaAssessmentFeedback(applyHausaTaughtPath(lesson)),
);

export const HAUSA_BY_CONCEPT: Readonly<Record<string, AuthoredLesson>> = Object.fromEntries(
  HAUSA_LESSONS.map((lesson) => [lesson.conceptId, lesson] as const),
);

export const HAUSA_LESSON_IDS: readonly string[] = HAUSA_LESSONS.map((lesson) => lesson.conceptId);

/** The lesson title in Hausa. The genome title stays English, so a Hausa
 *  page would otherwise open with an English heading above Hausa teaching. */
export const HAUSA_TITLES: Readonly<Record<string, string>> = {
  ...R10_TITLES,
  ...R9_TITLES,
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


export const HAUSA_BLURBS: Readonly<Record<string, string>> = {
  addition: "Haɗa adadi zuwa jimilla.",
  subtraction: "Cire adadi ɗaya, ko nemo bambanci.",
  division: "Rarraba abu cikin ƙungiyoyi daidai.",
  "ratio": 'Kwatanta sassa da juna maimakon da duka.',
  "proportion": 'Dangantaka inda adadi biyu ke canzawa tare.',
  "rounding": 'Sauƙaƙa lambobi zuwa daidaitaccen mataki da ya dace.',
  "place-value": "Ma'anar lamba ya dogara da wurin da take.",
  multiplication: "Maimaita tarawa na ƙungiyoyi daidai.",
  negatives: "Lambobi ƙasa da sifili da yadda ake lissafinsu.",
  fractions: "Daidai sassan cikakken abu; rabon lambobi biyu.",
  "fraction-ops": "Ƙarawa, ɗebewa, ninkawa da rabawa a kan juzu'i.",
  "factors-primes": "Jodan maɓallai, rarrabawar lambobin farko, HCF da LCM.",
  decimals: "Juzu'i bisa goma, an rubuta su da darajar wuri.",
  percentages: "Juzu'i cikin ɗari; kwatance, canji da ruwa.",
  "order-ops": "Ƙa'idar gama-gari don kimanta maganganu.",
  "indices-intro": "Maɗaukaki da ka'idodin ninkawa da rabawa.",
  "algebra-expressions": "Haruffa don lambobi da ba a sani ba da masu canji.",
  "algebra-expand": "Faɗaɗa baka — da aikin akasinsa.",
  "linear-equations": "Nemo abin da ba a sani ba ta ayyukan juyawa.",
  coordinates: "Wurare a kan fanni; hanya a matsayin hoton daidaito.",
  "straight-lines": "Gangara da yankewa: y = mx + c.",
  quadratics: "Warware daidaiton siffar ax² + bx + c = 0.",
  surds: "Tushen da ba a iya cika shi ba, da ka'idodinsu.",
  "completing-square": "Susa magana zuwa cikakken murabba'i.",
  "electricity-circuits": "Halin lantarki, bambancin ƙarfin lantarki da turance.",
  "moles-calcs": "Mol, nauyin mol da ƙididdigar sinadari.",
  "equations-stoich": "Daidaita lissafin sinadari da lissafin rabo.",
  "energy-changes": "Enthalpy, canjin zafi da shirye-shiryen makamashi.",
  cells: "Sassan ƙwayar halitta da aikinsu.",
  photosynthesis: "Yadda tsirrai ke gina abinci da haske.",
  "pythagoras": "a² + b² = c² a cikin kowane triangle dama.",
  "angles-lines": "Bayanan kusurwa akan layi, kewaye da maki kuma a cikin polygons.",
  "area-perimeter": "Auna yankuna da iyakokin su.",
  "volume": "Cika 3-D daskararru da nannade su.",
};

export function hausaLessonFor(conceptId: string): AuthoredLesson | null {
  return HAUSA_BY_CONCEPT[conceptId] ?? null;
}

export function hausaTitleFor(conceptId: string): string | null {
  return HAUSA_TITLES[conceptId] ?? null;
}

export function hausaNextLesson(conceptId: string): AuthoredLesson | null {
  const index = HAUSA_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index >= 0 ? HAUSA_LESSONS[index + 1] ?? null : null;
}

export function hausaPreviousLesson(conceptId: string): AuthoredLesson | null {
  const index = HAUSA_LESSONS.findIndex((lesson) => lesson.conceptId === conceptId);
  return index > 0 ? HAUSA_LESSONS[index - 1] ?? null : null;
}

export function hausaBlurbFor(conceptId: string): string | null {
  return HAUSA_BLURBS[conceptId] ?? null;
}
