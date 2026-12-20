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
import { PRINT_LABELS_EN, ANSWER_KEY_LABELS_EN, TEACHER_GUIDE_LABELS_EN, type PrintLabels, type AnswerKeyLabels, type TeacherGuideLabels } from "./print-labels";
import { localizedAnswerKeyLabels, localizedLabels as buildLocalizedLabels, localizedTeacherGuideLabels } from "./print-i18n";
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
  answerKeyLabels: AnswerKeyLabels;
  guideLabels: TeacherGuideLabels;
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
        labels: buildLocalizedLabels(language),
        answerKeyLabels: localizedAnswerKeyLabels(language),
        guideLabels: localizedTeacherGuideLabels(language),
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
    answerKeyLabels: ANSWER_KEY_LABELS_EN,
    guideLabels: TEACHER_GUIDE_LABELS_EN,
    subjectName: subjectLabel(english?.subject ?? "", "en"),
  };
}

/** Count the authored lessons that have no existing translation in a language. */
export function untranslatedLessonsFor(language: PrintTranslatedLanguage): string[] {
  const entry = LOOKUP[language];
  return Object.keys(AUTHORED_BY_CONCEPT).filter((id) => !entry.lesson(id)).sort();
}
