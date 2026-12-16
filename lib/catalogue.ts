// ─────────────────────────────────────────────────────────────────────────────
// THE HONEST CATALOGUE.
//
// One place that measures what the site actually has, so the public catalogue
// page cannot drift from the code. Every count is computed from the real
// registries and files: no number on /catalogue is typed by hand.
//
// WHAT A FULL LESSON MEANS HERE. A lesson page is called a full lesson only
// when it has all four things the catalogue promises:
//   1. authored text (objectives and explanation),
//   2. a drawn figure (in its plan, its lesson blocks, or the frame drawing),
//   3. piper audio frames for every spoken part (scripts/catalogue-check.mjs
//      confirms every audio file exists on disk),
//   4. at least three marked checks (its assessment items).
// A page without authored text is a coverage page. A page with authored text
// that misses one of the four tests is listed as not a full lesson, with the
// exact count it does have. Nothing is padded. Batch 54 added the missing third
// marked check to equations-stoich by hand (answerable from the lesson text), so
// all 136 pages now pass the four-part test; the count is still measured here.
//
// EXAM SOURCES. Only mappings in lib/curricula/mappings.ts have a recorded
// source. Every other specification says "not sourced" — a syllabus outline
// or pathway URL is not a mapping source.
//
// LANGUAGES. The eleven translated sets come from lib/lessons/authored/<code>.
// Their status is read from the lessons themselves: declaredStatus and the
// translation record. Every one is a machine draft. No person has reviewed one.
// ─────────────────────────────────────────────────────────────────────────────

import { CONCEPTS } from "./genome";
import { AUTHORED_LESSONS, authoredLessonFor } from "./lessons/authored";
import { planFor } from "./lesson-plans";
import { frameFigureFor } from "./lesson-frame-figures";
import { audioFramesFor } from "./lesson-audio-frames";
import { isGradable } from "./lesson-assessment";
import { SPECIFICATIONS } from "./specifications";
import { mappingForSpec } from "./curricula/mappings";
import { boardName } from "./curriculum";
import { countryName } from "./curricula/availability";
import { LESSON_AUDIO_CONFIG } from "./lesson-audio-config";
import type { AuthoredLesson } from "./lesson-contract";
import type { SubjectId } from "./types";
import { CATALOGUE_TERMS } from "./catalogue-terms";
import { SWAHILI_LESSONS } from "./lessons/authored/sw";
import { FRENCH_LESSONS } from "./lessons/authored/fr";
import { PORTUGUESE_LESSONS } from "./lessons/authored/pt";
import { SPANISH_LESSONS } from "./lessons/authored/es";
import { ARABIC_LESSONS } from "./lessons/authored/ar";
import { HINDI_LESSONS } from "./lessons/authored/hi";
import { BENGALI_LESSONS } from "./lessons/authored/bn";
import { HAUSA_LESSONS } from "./lessons/authored/ha";
import { AMHARIC_LESSONS } from "./lessons/authored/am";
import { INDONESIAN_LESSONS } from "./lessons/authored/id";
import { VIETNAMESE_LESSONS } from "./lessons/authored/vi";

const SUBJECT_ORDER: readonly SubjectId[] = ["maths", "chemistry", "physics", "biology", "computing"];

export const SUBJECT_LABEL: Readonly<Record<SubjectId, string>> = {
  maths: "Maths",
  chemistry: "Chemistry",
  physics: "Physics",
  biology: "Biology",
  computing: "Computing",
};

export type LessonKind = "full" | "incomplete" | "coverage";

export interface CatalogueLesson {
  conceptId: string;
  title: string;
  subject: SubjectId;
  href: string;
  kind: LessonKind;
  hasAuthoredText: boolean;
  hasDrawnFigure: boolean;
  hasPiperAudio: boolean;
  audioClips: number;
  checks: number;
  serverMarkedChecks: number;
  figureInPlan: boolean;
  figureInLesson: boolean;
  figureInFrames: boolean;
}

export interface CatalogueSubject {
  id: SubjectId;
  label: string;
  lessons: readonly CatalogueLesson[];
  count: number;
  fullCount: number;
  incompleteCount: number;
  coverageCount: number;
}

export interface CatalogueTotals {
  pages: number;
  full: number;
  incomplete: number;
  coverage: number;
  checks: number;
  serverMarkedChecks: number;
  selfCheckedChecks: number;
  lessonsWithThreeOrMoreChecks: number;
  lessonsWithServerMarked: number;
  lessonsWithFigure: number;
  audioClips: number;
  figureInPlan: number;
  figureInLesson: number;
  figureInFrames: number;
}

function measureLesson(conceptId: string): CatalogueLesson {
  const concept = CONCEPTS.find((c) => c.id === conceptId);
  if (!concept) throw new Error(`catalogue: concept ${conceptId} is not in the genome`);
  const lesson = authoredLessonFor(concept.id);
  const plan = planFor(concept.id);
  const frames = lesson ? audioFramesFor(lesson, plan?.figure ?? null, "en") : [];
  const figureInPlan = Boolean(plan?.figure);
  const figureInLesson = Boolean(lesson?.representations.some((block) => block.figure));
  const figureInFrames = Boolean(frameFigureFor(concept.id));
  const hasAuthoredText = Boolean(lesson && lesson.objectives.length > 0 && lesson.explanation.length > 0);
  const hasDrawnFigure = figureInPlan || figureInLesson || figureInFrames;
  const hasPiperAudio = LESSON_AUDIO_CONFIG.engine === "piper" && frames.length > 0;
  const checks = lesson?.assessment.length ?? 0;
  const serverMarkedChecks = lesson ? lesson.assessment.filter(isGradable).length : 0;
  const kind: LessonKind = !hasAuthoredText
    ? "coverage"
    : hasAuthoredText && hasDrawnFigure && hasPiperAudio && checks >= 3
      ? "full"
      : "incomplete";
  return {
    conceptId: concept.id,
    title: concept.title,
    subject: concept.subject,
    href: `/concepts/${concept.id}`,
    kind,
    hasAuthoredText,
    hasDrawnFigure,
    hasPiperAudio,
    audioClips: frames.length,
    checks,
    serverMarkedChecks,
    figureInPlan,
    figureInLesson,
    figureInFrames,
  };
}

const LESSON_ROWS: readonly CatalogueLesson[] = CONCEPTS.map((concept) => measureLesson(concept.id));

export const CATALOGUE_SUBJECTS: readonly CatalogueSubject[] = SUBJECT_ORDER.map((id) => {
  const lessons = LESSON_ROWS.filter((row) => row.subject === id);
  return {
    id,
    label: SUBJECT_LABEL[id],
    lessons,
    count: lessons.length,
    fullCount: lessons.filter((lesson) => lesson.kind === "full").length,
    incompleteCount: lessons.filter((lesson) => lesson.kind === "incomplete").length,
    coverageCount: lessons.filter((lesson) => lesson.kind === "coverage").length,
  };
});

export const CATALOGUE_LESSON_TOTALS: CatalogueTotals = {
  pages: LESSON_ROWS.length,
  full: LESSON_ROWS.filter((lesson) => lesson.kind === "full").length,
  incomplete: LESSON_ROWS.filter((lesson) => lesson.kind === "incomplete").length,
  coverage: LESSON_ROWS.filter((lesson) => lesson.kind === "coverage").length,
  checks: LESSON_ROWS.reduce((sum, lesson) => sum + lesson.checks, 0),
  serverMarkedChecks: LESSON_ROWS.reduce((sum, lesson) => sum + lesson.serverMarkedChecks, 0),
  selfCheckedChecks: LESSON_ROWS.reduce((sum, lesson) => sum + (lesson.checks - lesson.serverMarkedChecks), 0),
  lessonsWithThreeOrMoreChecks: LESSON_ROWS.filter((lesson) => lesson.checks >= 3).length,
  lessonsWithServerMarked: LESSON_ROWS.filter((lesson) => lesson.serverMarkedChecks > 0).length,
  lessonsWithFigure: LESSON_ROWS.filter((lesson) => lesson.hasDrawnFigure).length,
  audioClips: LESSON_ROWS.reduce((sum, lesson) => sum + lesson.audioClips, 0),
  figureInPlan: LESSON_ROWS.filter((lesson) => lesson.figureInPlan).length,
  figureInLesson: LESSON_ROWS.filter((lesson) => lesson.figureInLesson).length,
  figureInFrames: LESSON_ROWS.filter((lesson) => lesson.figureInFrames).length,
};

/** The one-line statement the catalogue prints for a lesson page. */
export function lessonStatement(lesson: CatalogueLesson): string {
  if (lesson.kind === "coverage") {
    return "Coverage page: no authored text, figure or piper audio yet.";
  }
  if (lesson.kind === "full") {
    return `Full lesson: authored text, drawn figure, piper audio, ${lesson.checks} marked checks (${lesson.serverMarkedChecks} marked by the server).`;
  }
  const present: string[] = [];
  if (lesson.hasAuthoredText) present.push("authored text");
  if (lesson.hasDrawnFigure) present.push("a drawn figure");
  if (lesson.hasPiperAudio) present.push("piper audio");
  const shortfalls: string[] = [];
  if (!lesson.hasAuthoredText) shortfalls.push("no authored text");
  if (!lesson.hasDrawnFigure) shortfalls.push("no drawn figure");
  if (!lesson.hasPiperAudio) shortfalls.push("no complete piper audio");
  if (lesson.checks < 3) shortfalls.push(`${lesson.checks} marked checks, not 3`);
  return `Not a full lesson: ${shortfalls.join("; ")}.${present.length ? ` Present: ${present.join(", ")}.` : ""}`;
}

// ── EXAM MAPPINGS ────────────────────────────────────────────────────────────

export type MappingVerification = "document" | "portal";

export interface CatalogueMappingSource {
  title: string;
  publisher: string;
  published: string;
  url: string;
  verification: MappingVerification;
  note: string;
}

export interface CatalogueMapping {
  specId: string;
  course: string;
  board: string;
  country: string;
  /** Course, board and country in one label for a plain list. */
  label: string;
  sourced: boolean;
  subject: string | null;
  conceptsMapped: number;
  source: CatalogueMappingSource | null;
  reviewed: boolean;
  reviewerNote: string | null;
}

function displayCountry(code: string): string {
  if (code === "INT") return "International";
  return countryName(code);
}

const MAPPING_ROWS: readonly CatalogueMapping[] = SPECIFICATIONS.map((spec) => {
  const mapping = mappingForSpec(spec.id);
  const board = boardName(spec.board);
  const country = displayCountry(spec.country);
  const base = {
    specId: spec.id,
    course: spec.name,
    board,
    country,
    label: `${spec.name} · ${board}, ${country}`,
    conceptsMapped: mapping?.entries.length ?? 0,
    reviewed: Boolean(mapping?.reviewer && mapping?.reviewedAt),
    reviewerNote: mapping?.notes ?? null,
  };
  if (!mapping) {
    return {
      ...base,
      sourced: false,
      subject: null,
      source: null,
    };
  }
  return {
    ...base,
    sourced: true,
    subject: SUBJECT_LABEL[mapping.subject],
    source: {
      title: mapping.source.title,
      publisher: mapping.source.publisher,
      published: mapping.source.published,
      url: mapping.source.url,
      verification: mapping.source.verification,
      note: mapping.source.note ?? "",
    },
  };
});

export const CATALOGUE_MAPPINGS = {
  all: MAPPING_ROWS,
  sourced: MAPPING_ROWS.filter((row) => row.sourced),
  notSourced: MAPPING_ROWS.filter((row) => !row.sourced),
  reviewed: MAPPING_ROWS.filter((row) => row.reviewed).length,
  total: MAPPING_ROWS.length,
};

// ── LANGUAGES ────────────────────────────────────────────────────────────────

const TERMS = CATALOGUE_TERMS.languages;

interface TranslatedSet {
  code: string;
  name: string;
  nativeName: string;
  speaker: string;
  lessons: readonly AuthoredLesson[];
}

const LESSONS_BY_CODE: Readonly<Record<string, readonly AuthoredLesson[]>> = {
  sw: SWAHILI_LESSONS,
  fr: FRENCH_LESSONS,
  pt: PORTUGUESE_LESSONS,
  es: SPANISH_LESSONS,
  ar: ARABIC_LESSONS,
  hi: HINDI_LESSONS,
  bn: BENGALI_LESSONS,
  ha: HAUSA_LESSONS,
  am: AMHARIC_LESSONS,
  id: INDONESIAN_LESSONS,
  vi: VIETNAMESE_LESSONS,
};

// One entry per translated language, in the order the catalogue prints them.
// Declared after LESSONS_BY_CODE: these tables are evaluated at module load.
const TRANSLATED_SETS: readonly TranslatedSet[] = [
  { code: "sw", name: "Swahili", nativeName: "Kiswahili", speaker: "Swahili-speaking", lessons: LESSONS_BY_CODE.sw },
  { code: "fr", name: "French", nativeName: "Français", speaker: "French-speaking", lessons: LESSONS_BY_CODE.fr },
  { code: "pt", name: "Portuguese", nativeName: "Português", speaker: "Portuguese-speaking", lessons: LESSONS_BY_CODE.pt },
  { code: "es", name: "Spanish", nativeName: "Español", speaker: "Spanish-speaking", lessons: LESSONS_BY_CODE.es },
  { code: "ar", name: "Arabic", nativeName: "العربية", speaker: "Arabic-speaking", lessons: LESSONS_BY_CODE.ar },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", speaker: "Hindi-speaking", lessons: LESSONS_BY_CODE.hi },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", speaker: "Bengali-speaking", lessons: LESSONS_BY_CODE.bn },
  { code: "ha", name: "Hausa", nativeName: "Hausa", speaker: "Hausa-speaking", lessons: LESSONS_BY_CODE.ha },
  { code: "am", name: "Amharic", nativeName: "አማርኛ", speaker: "Amharic-speaking", lessons: LESSONS_BY_CODE.am },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", speaker: "Indonesian-speaking", lessons: LESSONS_BY_CODE.id },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", speaker: "Vietnamese-speaking", lessons: LESSONS_BY_CODE.vi },
];

export interface CatalogueLanguage {
  code: string;
  name: string;
  nativeName: string;
  speaker: string;
  /** English is the reference set; every other language is a machine draft. */
  isEnglish: boolean;
  lessonCount: number;
  allDeclaredDraft: boolean;
  allMachine: boolean;
  namedReviewers: number;
  sampleHref: string;
  report: string | null;
  basis: string | null;
  terms: readonly string[];
}

function countNamedReviewers(lessons: readonly AuthoredLesson[]): number {
  return lessons.reduce(
    (sum, lesson) =>
      sum + lesson.translations.filter((record) => Boolean(record.reviewer)).length + lesson.reviews.length,
    0,
  );
}

export const CATALOGUE_LANGUAGES: readonly CatalogueLanguage[] = (() => {
  const english: CatalogueLanguage = {
    code: "en",
    name: "English",
    nativeName: "English",
    speaker: "English-speaking",
    isEnglish: true,
    lessonCount: AUTHORED_LESSONS.length,
    allDeclaredDraft: false,
    allMachine: false,
    namedReviewers: countNamedReviewers(AUTHORED_LESSONS),
    sampleHref: "/concepts/place-value",
    report: null,
    basis: null,
    terms: [],
  };
  const translated = TRANSLATED_SETS.map((set): CatalogueLanguage => {
    const terms = TERMS[set.code];
    if (!terms) throw new Error(`catalogue: no terms data for ${set.code}`);
    const translatedRecords = set.lessons.flatMap((lesson) =>
      lesson.translations.filter((record) => record.language === set.code),
    );
    return {
      code: set.code,
      name: set.name,
      nativeName: set.nativeName,
      speaker: set.speaker,
      isEnglish: false,
      lessonCount: set.lessons.length,
      allDeclaredDraft: set.lessons.every((lesson) => lesson.declaredStatus === "draft"),
      allMachine:
        translatedRecords.length === set.lessons.length &&
        translatedRecords.every((record) => record.status === "machine"),
      namedReviewers: countNamedReviewers(set.lessons),
      sampleHref: `/concepts/place-value?lang=${set.code}`,
      report: terms.report,
      basis: terms.basis,
      terms: terms.terms,
    };
  });
  return [english, ...translated];
})();

export const CATALOGUE_LANGUAGE_TOTALS = {
  englishLessons: AUTHORED_LESSONS.length,
  translatedCount: CATALOGUE_LANGUAGES.filter((language) => !language.isEnglish).length,
  draftLessonsPerLanguage: TRANSLATED_SETS.map((set) => set.lessons.length),
  allDraft: CATALOGUE_LANGUAGES.filter((language) => !language.isEnglish).every(
    (language) => language.allDeclaredDraft && language.allMachine,
  ),
  namedReviewers: CATALOGUE_LANGUAGES.reduce((sum, language) => sum + language.namedReviewers, 0),
};
