// Existing-string lookup for the printable pages.
//
// Only wording that already exists in the project's own dictionaries and
// lesson-UI string tables is used here. If a language has no matching string,
// the helper returns undefined and the caller keeps the English default.
import "./i18n"; // register the server dictionaries
import { DICTS, hasDict } from "./i18n-core";
import { DRAFT_TEACHING_CHROME } from "./i18n-dicts/draft-teaching";
import { lessonStatusLabel, lessonUi } from "./lesson-ui-i18n";
import { studioChrome, taughtChrome } from "./lesson-studio-i18n";
import { assessmentEyebrow } from "./lesson-assessment-i18n";
import type { AuthoredLesson } from "./lesson-contract";
import { PRINT_CHROME } from "./print-chrome";
import { printPhrase } from "./print-phrases";
import {
  ANSWER_KEY_LABELS_EN,
  PRINT_LABELS_EN,
  TEACHER_GUIDE_LABELS_EN,
  type AnswerKeyLabels,
  type PrintLabels,
  type TeacherGuideLabels,
} from "./print-labels";

export type PrintLang = "vi" | "ar" | "am" | "bn" | "es" | "fr" | "ha" | "hi" | "id" | "pt" | "sw";

const GROUP_LEVEL_LABELS: Record<PrintLang, Record<string, string>> = {
  es: { Foundational: "Inicial", Developing: "En desarrollo", Applying: "Aplicación", Extending: "Ampliación" },
  fr: { Foundational: "Fondamental", Developing: "En développement", Applying: "Application", Extending: "Approfondissement" },
  pt: { Foundational: "Inicial", Developing: "Em desenvolvimento", Applying: "Aplicação", Extending: "Ampliação" },
  ar: { Foundational: "تأسيسي", Developing: "نامٍ", Applying: "تطبيقي", Extending: "توسيعي" },
  hi: { Foundational: "आधारभूत", Developing: "विकासशील", Applying: "अनुप्रयोग", Extending: "विस्तार" },
  bn: { Foundational: "ভিত্তি", Developing: "বিকাশমান", Applying: "প্রয়োগ", Extending: "প্রসারণ" },
  sw: { Foundational: "Msingi", Developing: "Kuendeleza", Applying: "Kutumia", Extending: "Kupanua" },
  id: { Foundational: "Dasar", Developing: "Berkembang", Applying: "Penerapan", Extending: "Perluasan" },
  vi: { Foundational: "Nền tảng", Developing: "Đang phát triển", Applying: "Vận dụng", Extending: "Mở rộng" },
  am: { Foundational: "መሠረታዊ", Developing: "እያደገ", Applying: "ተግባራዊ", Extending: "ማስፋፊያ" },
  ha: { Foundational: "Tushe", Developing: "Ci gaba", Applying: "Aiwatarwa", Extending: "Faɗaɗawa" },
};

const RESOURCE_TYPE_PHRASE: Record<string, string> = {
  "core-lesson": "typeCoreLesson",
  lesson: "typeLesson",
  practice: "typePractice",
  "revision-guide": "typeRevisionGuide",
  tutorial: "typeTutorial",
  video: "typeVideo",
  reading: "typeReading",
  activity: "typeActivity",
  article: "typeArticle",
  reference: "typeReference",
  simulation: "typeSimulation",
  diagram: "typeDiagram",
  worksheet: "typeWorksheet",
  "teacher-guide": "typeTeacherGuide",
  "answer-key": "typeAnswerKey",
  "offline-pack": "typeOfflinePack",
  "research-paper": "typeResearchPaper",
  "curriculum-source": "typeCurriculumSource",
  assessment: "typeAssessment",
};

/** A string from the full interface dictionary, or from the draft machine
 *  translation dictionary for vi/am/ha. Undefined means keep English. */
export function dictText(lang: PrintLang, key: string): string | undefined {
  const full = hasDict(lang) ? DICTS[lang]?.[key] : undefined;
  const value = full ?? DRAFT_TEACHING_CHROME[lang]?.[key];
  return typeof value === "string" && value.trim().length > 0 ? value : undefined;
}

function statusLabel(lang: PrintLang, review: string): string {
  try {
    return lessonStatusLabel(review as AuthoredLesson["declaredStatus"], lang);
  } catch {
    return review.replace(/_/g, " ");
  }
}

function cleanBack(raw: string): string {
  return raw.replace(/^[←→]\s*/, "").replace(/\s*[←→]$/, "").trim();
}

export function localizedLabels(lang: PrintLang): PrintLabels {
  const chrome = PRINT_CHROME[lang];
  const ui = lessonUi(lang);
  const studio = studioChrome(lang);
  const taught = taughtChrome(lang);
  const name = dictText(lang, "onb.name");
  const className = dictText(lang, "teach.name");
  const working = dictText(lang, "work.label");
  const answerKey = dictText(lang, "pack.keyTitle");
  const print = dictText(lang, "print.savePdf") ?? dictText(lang, "teach.pinsPrint");
  const dateLabel = dictText(lang, "print.dateLabel");
  const evidencePrefix = dictText(lang, "print.evidencePrefix");
  const teacherGuide = dictText(lang, "print.teacherGuide");
  const teacherAnswerKey = dictText(lang, "print.teacherAnswerKey");
  const openAnswerKey = dictText(lang, "print.openAnswerKey");
  const markLabel = dictText(lang, "print.markLabel");
  const assessmentRule = dictText(lang, "print.assessmentRule");
  const markingGuidance = dictText(lang, "print.markingGuidance");
  const teacherSignIn = dictText(lang, "print.teacherSignIn");
  const provenanceNote = dictText(lang, "print.provenanceNote");
  const back = dictText(lang, "learn.back") ?? cleanBack(studio.back);
  return {
    ...PRINT_LABELS_EN,
    kicker: `OpenMind · ${ui.printable}`,
    versionWord: ui.version,
    notScored: chrome.notScored,
    reviewLabel: (review) => statusLabel(lang, review),
    nameLabel: name ? `${name}:` : chrome.name,
    classLabel: className ? `${className}:` : chrome.class,
    dateLabel: dateLabel ?? chrome.date,
    objectivesHeading: ui.objectives,
    evidencePrefix: evidencePrefix ?? printPhrase(lang, "evidencePrefix"),
    priorHeading: ui.before,
    whyHeading: ui.why,
    explanationHeading: ui.explanation,
    representationsHeading: (n) => ui.representations(n),
    workedHeading: ui.worked,
    misconceptionHeading: ui.wrongMove,
    wrongBeliefPrefix: `${taught.wrongIdea}:`,
    whyFailsPrefix: `${taught.whyItFails}:`,
    correctReasoningPrefix: `${taught.theFix}:`,
    wrongWord: ui.wrong,
    rightWord: ui.right,
    guidedHeading: ui.guided,
    hintPrefix: `${studio.hintTitle}:`,
    assessmentHeading: assessmentEyebrow(lang),
    transferHeading: (n) => ui.transfer(n),
    retrievalHeading: (n) => ui.retrieval(n),
    retrievalNote: ui.retrievalNote,
    whenLabel: (when) => (when === "next-day" ? chrome.nextDay : when === "week-later" ? chrome.weekLater : when === "month-later" ? chrome.monthLater : when.replace("-", " ")),
    summaryHeading: (n) => ui.summary(n),
    answerWord: ui.answer,
    markLabel: markLabel ? (n) => markLabel.replace(/\{n\}/g, String(n)) : (n) => chrome.markSuffix.replace(/[\[\]]/g, "").replace(/\{n\}/g, String(n)),
    assessmentRule: assessmentRule ? (n) => assessmentRule.replace(/\{n\}/g, String(n)) : (n) => chrome.rule.replace(/\{n\}/g, String(n)),
    answerPrefix: `${ui.answer}:`,
    whyPrefix: `${ui.why}:`,
    workingPrefix: working ? `${working}:` : printPhrase(lang, "workingPrefix"),
    unitPrefix: printPhrase(lang, "unitPrefix"),
    checksPrefix: printPhrase(lang, "checksPrefix"),
    checksFallback: printPhrase(lang, "checksFallback"),
    lineStepHeading: printPhrase(lang, "lineStepHeading"),
    valueOutputHeading: printPhrase(lang, "valueOutputHeading"),
    wordBankPrefix: printPhrase(lang, "wordBankPrefix"),
    answerLetterHeading: printPhrase(lang, "answerLetterHeading"),
    orderBox: printPhrase(lang, "orderBox"),
    labelsPrefix: chrome.labels,
    diagramInstruction: chrome.diagram,
    readOff: (from, at) => printPhrase(lang, "readOff", { from, at }),
    gridAria: printPhrase(lang, "gridAria"),
    provenanceNote: provenanceNote ?? chrome.provenance,
    markingGuidancePrefix: markingGuidance ?? chrome.teacherMarking,
    openAnswerKey: openAnswerKey ?? chrome.openKey,
    teacherSignInRequired: teacherSignIn ?? chrome.signIn,
    backLabel: back || chrome.back,
    printLabel: print ?? chrome.print,
    teacherGuideLabel: teacherGuide ?? chrome.tg,
    teacherAnswerKeyLabel: teacherAnswerKey ?? answerKey ?? chrome.ak,
    teacherLedLabel: ui.teacher,
  };
}

export function localizedAnswerKeyLabels(lang: PrintLang): AnswerKeyLabels {
  const chrome = PRINT_CHROME[lang];
  const ui = lessonUi(lang);
  const kinds: Record<string, string> = {
    "short-answer": chrome.kindShort,
    "constructed-response": chrome.kindConstructed,
    structured: chrome.kindStructured,
    "gap-fill": chrome.kindGap,
    matching: chrome.kindMatching,
    ordering: chrome.kindOrdering,
    diagram: chrome.kindDiagram,
    code: chrome.kindCode,
  };
  return {
    ...ANSWER_KEY_LABELS_EN,
    kicker: chrome.ka,
    intro: chrome.ik,
    probesPrefix: chrome.probes,
    hintGivenPrefix: chrome.hintGiven,
    kindLabel: (kind) => kinds[kind] ?? kind,
    footer: chrome.fk,
    meta: (version, review) => `${ui.version} ${version} · ${statusLabel(lang, review)}`,
    priorHeading: ui.before,
    guidedHeading: ui.guided,
    assessmentHeading: assessmentEyebrow(lang),
    transferHeading: (n) => ui.transfer(n),
    retrievalHeading: (n) => ui.retrieval(n),
    modelAnswerPrefix: `${ui.modelAnswer}:`,
    markingGuidancePrefix: dictText(lang, "print.markingGuidance") ?? chrome.mg,
    openWorksheetLabel: ui.printable,
    openGuideLabel: dictText(lang, "print.teacherGuide") ?? chrome.tg,
    printKeyLabel: dictText(lang, "print.saveKeyPdf") ?? chrome.print,
  };
}

export function localizedTeacherGuideLabels(lang: PrintLang): TeacherGuideLabels {
  const chrome = PRINT_CHROME[lang];
  const ui = lessonUi(lang);
  const studio = studioChrome(lang);
  const taught = taughtChrome(lang);
  const marks = dictText(lang, "pp.marks") ?? TEACHER_GUIDE_LABELS_EN.marksWord;
  const stepWord = dictText(lang, "goal.step") ?? dictText(lang, "onb.step");
  const minWord = dictText(lang, "pp.min");
  const groupWord = dictText(lang, "plan.group");
  const sourceWord = dictText(lang, "pp.shapeSource");
  const keyWord = dictText(lang, "pack.keyTitle");
  const focusWord = dictText(lang, "teach.focus");
  const markSuffix = dictText(lang, "print.markSuffix");
  return {
    ...TEACHER_GUIDE_LABELS_EN,
    kicker: chrome.kg,
    versionWord: ui.version,
    reviewStatePrefix: "",
    reviewLabel: (review) => statusLabel(lang, review),
    classroomConditionPrefix: chrome.cc,
    overviewHeading: ui.overview,
    beforeLessonHeading: chrome.bl,
    boardPlanHeading: chrome.bp,
    runHeading: chrome.rh,
    runNote: chrome.rn,
    teacherDoesHeading: chrome.td,
    minHeading: minWord ?? TEACHER_GUIDE_LABELS_EN.minHeading,
    stepHeading: stepWord ?? TEACHER_GUIDE_LABELS_EN.stepHeading,
    groupsHeading: chrome.gh,
    groupHeading: groupWord ?? TEACHER_GUIDE_LABELS_EN.groupHeading,
    focusHeading: focusWord ?? TEACHER_GUIDE_LABELS_EN.focusHeading,
    taskHeading: chrome.tk,
    checkHeading: chrome.wc,
    priorHeading: ui.before,
    askPrefix: chrome.ask,
    expectedAnswerPrefix: chrome.exp,
    explanationHeading: ui.explanation,
    workedHeading: ui.worked,
    whyPrefix: taught.why,
    answerPrefix: studio.answerPrefix,
    listenHeading: ui.wrongMove,
    wrongBeliefPrefix: `${taught.wrongIdea}:`,
    whyFailsPrefix: `${taught.whyItFails}:`,
    sayInsteadPrefix: `${taught.theFix}:`,
    wrongWord: ui.wrong,
    rightWord: ui.right,
    guidedHeading: ui.guided,
    hintPrefix: `${studio.hintTitle}:`,
    assessmentHeading: (total, marksWord) => `${assessmentEyebrow(lang)} · ${total} ${marksWord}`,
    marksWord: marks,
    assessmentNote: chrome.an,
    markSuffix: markSuffix ? (n) => markSuffix.replace(/\{n\}/g, String(n)) : (n) => chrome.markSuffix.replace(/\{n\}/g, String(n)),
    exitTicketHeading: chrome.et,
    followUpHeading: (n) => ui.retrieval(n),
    summaryHeading: (n) => ui.summary(n),
    resourcesHeading: ui.provenance,
    resourcesIntro: chrome.ri,
    whyTeachHeading: chrome.wt,
    researchNotePrefix: chrome.rnote,
    reviewedText: chrome.reviewed,
    notReviewedText: chrome.notReviewed,
    nextResearchStepPrefix: chrome.nextStep,
    typeHeading: chrome.ty,
    resourceHeading: chrome.rs,
    publisherRightsHeading: chrome.pr,
    sourceHeading: sourceWord ?? TEACHER_GUIDE_LABELS_EN.sourceHeading,
    notRecordedHeading: chrome.nrh,
    notRecordedNote: chrome.nrn,
    footerGenerated: chrome.fg,
    closeLessonHeading: printPhrase(lang, "closeLesson"),
    whenLabel: (when) => (when === "next-day" ? chrome.nextDay : when === "week-later" ? chrome.weekLater : when === "month-later" ? chrome.monthLater : when),
    publisherHeading: printPhrase(lang, "publisherHeading"),
    externalSourceNote: printPhrase(lang, "externalSourceNote"),
    resourceTypeLabel: (type) => printPhrase(lang, RESOURCE_TYPE_PHRASE[type] ?? "typeLesson"),
    showSourceNotes: false,
    groupLevelLabel: (level) => GROUP_LEVEL_LABELS[lang][level] ?? level,
    openWorksheetLabel: ui.printable,
    openKeyLabel: keyWord ?? chrome.ak,
    openGuideLabel: dictText(lang, "print.teacherGuide") ?? chrome.tg,
    printGuideLabel: dictText(lang, "print.saveGuidePdf") ?? chrome.print,
    printKeyLabel: dictText(lang, "print.saveKeyPdf") ?? chrome.print,
    teacherLedLabel: ui.teacher,
    stepLabel: (step) => {
      if (step === "Prior knowledge") return chrome.stepPrior;
      if (step === "Explain") return chrome.stepExplain;
      if (step === "Worked example") return chrome.stepWorked;
      if (step === "Guided practice and group task") return chrome.stepGuided;
      if (step === "Independent assessment") return chrome.stepAssessment;
      if (step === "Exit ticket and close") return chrome.stepExit;
      return step;
    },
  };
}
