// Server-side resolution of a printable worksheet's language.
//
// Only uses translations that already exist for the interactive authored
// lessons (the 11 teaching languages). If the requested language has no
// translated version of this lesson, the English lesson is returned unchanged.
import "./i18n"; // register server dictionaries for subjectLabel()
import type { AuthoredLesson } from "./lesson-contract";
import { AUTHORED_BY_CONCEPT, authoredLessonFor } from "./lessons/authored";
import { getConcept } from "./genome";
import { lessonStatusLabel, lessonUi } from "./lesson-ui-i18n";
import { assessmentEyebrow } from "./lesson-assessment-i18n";
import { subjectLabel } from "./subjects";
import { PRINT_LABELS_EN, type PrintLabels } from "./print-labels";
import { vietnameseLessonFor, vietnameseTitleFor } from "./lessons/authored/vi";
import { arabicLessonFor, arabicTitleFor } from "./lessons/authored/ar";
import { amharicLessonFor, amharicTitleFor } from "./lessons/authored/am";
import { bengaliLessonFor, bengaliTitleFor } from "./lessons/authored/bn";
import { spanishLessonFor, spanishTitleFor } from "./lessons/authored/es";
import { frenchLessonFor, frenchTitleFor } from "./lessons/authored/fr";
import { hausaLessonFor, hausaTitleFor } from "./lessons/authored/ha";
import { hindiLessonFor, hindiTitleFor } from "./lessons/authored/hi";
import { indonesianLessonFor, indonesianTitleFor } from "./lessons/authored/id";
import { portugueseLessonFor, portugueseTitleFor } from "./lessons/authored/pt";
import { swahiliLessonFor, swahiliTitleFor } from "./lessons/authored/sw";

export const PRINT_TRANSLATED_LANGUAGES = ["vi", "ar", "am", "bn", "es", "fr", "ha", "hi", "id", "pt", "sw"] as const;
export type PrintTranslatedLanguage = (typeof PRINT_TRANSLATED_LANGUAGES)[number];

export function normalizePrintLang(raw: string | null | undefined): PrintTranslatedLanguage | "en" {
  const code = (raw ?? "").trim().toLowerCase().split(/[-_]/)[0];
  return (PRINT_TRANSLATED_LANGUAGES as readonly string[]).includes(code)
    ? (code as PrintTranslatedLanguage)
    : "en";
}

const LOOKUP: Record<
  PrintTranslatedLanguage,
  { lesson: (conceptId: string) => AuthoredLesson | null; title: (conceptId: string) => string | null }
> = {
  vi: { lesson: vietnameseLessonFor, title: vietnameseTitleFor },
  ar: { lesson: arabicLessonFor, title: arabicTitleFor },
  am: { lesson: amharicLessonFor, title: amharicTitleFor },
  bn: { lesson: bengaliLessonFor, title: bengaliTitleFor },
  es: { lesson: spanishLessonFor, title: spanishTitleFor },
  fr: { lesson: frenchLessonFor, title: frenchTitleFor },
  ha: { lesson: hausaLessonFor, title: hausaTitleFor },
  hi: { lesson: hindiLessonFor, title: hindiTitleFor },
  id: { lesson: indonesianLessonFor, title: indonesianTitleFor },
  pt: { lesson: portugueseLessonFor, title: portugueseTitleFor },
  sw: { lesson: swahiliLessonFor, title: swahiliTitleFor },
};

export interface ResolvedPrintLesson {
  lesson: AuthoredLesson | null;
  title: string;
  language: "en" | PrintTranslatedLanguage;
  dir: "ltr" | "rtl";
  /** True only when a complete existing translation was found and used. */
  translated: boolean;
  labels: PrintLabels;
  subjectName: string;
}

/** Resolve a lesson + title in a requested language, falling back to English
 *  when the lesson (or the language) has no existing translation. */
export function resolvePrintLesson(conceptId: string, requested: string | null | undefined): ResolvedPrintLesson {
  const language = normalizePrintLang(requested);
  const meta = getConcept(conceptId);
  const english = authoredLessonFor(conceptId);
  const fallbackTitle = meta?.title ?? conceptId;

  if (language !== "en") {
    const entry = LOOKUP[language];
    const translatedLesson = entry.lesson(conceptId);
    if (translatedLesson) {
      const translatedTitle = entry.title(conceptId) ?? fallbackTitle;
      return {
        lesson: translatedLesson,
        title: translatedTitle,
        language,
        dir: language === "ar" ? "rtl" : "ltr",
        translated: true,
        labels: localizedLabels(language),
        subjectName: subjectLabel(translatedLesson.subject, language),
      };
    }
  }

  return {
    lesson: english,
    title: fallbackTitle,
    language: "en",
    dir: "ltr",
    translated: false,
    labels: PRINT_LABELS_EN,
    subjectName: subjectLabel(english?.subject ?? "", "en"),
  };
}

/** Localized worksheet labels using only strings that already exist in the
 *  lesson UI / assessment / subject dictionaries. Anything without an existing
 *  translation stays at its English default from PRINT_LABELS_EN. */
export function localizedLabels(language: PrintTranslatedLanguage): PrintLabels {
  const ui = lessonUi(language);
  return {
    ...PRINT_LABELS_EN,
    kicker: `OpenMind · ${ui.printable}`,
    versionWord: ui.version,
    reviewLabel: (review) => {
      const status = review as AuthoredLesson["declaredStatus"];
      try {
        return lessonStatusLabel(status, language);
      } catch {
        return review.replace(/_/g, " ");
      }
    },
    objectivesHeading: ui.objectives,
    priorHeading: ui.before,
    whyHeading: ui.why,
    explanationHeading: ui.explanation,
    representationsHeading: (n) => ui.representations(n),
    workedHeading: ui.worked,
    misconceptionHeading: ui.wrongMove,
    guidedHeading: ui.guided,
    assessmentHeading: assessmentEyebrow(language),
    transferHeading: (n) => ui.transfer(n),
    retrievalHeading: (n) => ui.retrieval(n),
    summaryHeading: (n) => ui.summary(n),
    answerWord: ui.answer,
    answerPrefix: `${ui.answer}:`,
    whyPrefix: `${ui.why}:`,
    wrongWord: ui.wrong,
    rightWord: ui.right,
  };
}

/** Count the authored lessons that have no existing translation in a language. */
export function untranslatedLessonsFor(language: PrintTranslatedLanguage): string[] {
  const entry = LOOKUP[language];
  return Object.keys(AUTHORED_BY_CONCEPT).filter((id) => !entry.lesson(id)).sort();
}
