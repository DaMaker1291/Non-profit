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
import {
  ANSWER_KEY_LABELS_EN,
  PRINT_LABELS_EN,
  TEACHER_GUIDE_LABELS_EN,
  type AnswerKeyLabels,
  type PrintLabels,
  type TeacherGuideLabels,
} from "./print-labels";

export type PrintLang = "vi" | "ar" | "am" | "bn" | "es" | "fr" | "ha" | "hi" | "id" | "pt" | "sw";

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
    reviewLabel: (review) => statusLabel(lang, review),
    nameLabel: name ? `${name}:` : PRINT_LABELS_EN.nameLabel,
    classLabel: className ? `${className}:` : PRINT_LABELS_EN.classLabel,
    dateLabel: dateLabel ?? PRINT_LABELS_EN.dateLabel,
    objectivesHeading: ui.objectives,
    evidencePrefix: evidencePrefix ?? PRINT_LABELS_EN.evidencePrefix,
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
    summaryHeading: (n) => ui.summary(n),
    answerWord: ui.answer,
    markLabel: markLabel ? (n) => markLabel.replace(/\{n\}/g, String(n)) : PRINT_LABELS_EN.markLabel,
    assessmentRule: assessmentRule ? (n) => assessmentRule.replace(/\{n\}/g, String(n)) : PRINT_LABELS_EN.assessmentRule,
    answerPrefix: `${ui.answer}:`,
    whyPrefix: `${ui.why}:`,
    workingPrefix: working ? `${working}:` : PRINT_LABELS_EN.workingPrefix,
    unitPrefix: PRINT_LABELS_EN.unitPrefix,
    checksPrefix: PRINT_LABELS_EN.checksPrefix,
    checksFallback: PRINT_LABELS_EN.checksFallback,
    lineStepHeading: PRINT_LABELS_EN.lineStepHeading,
    valueOutputHeading: PRINT_LABELS_EN.valueOutputHeading,
    wordBankPrefix: PRINT_LABELS_EN.wordBankPrefix,
    answerLetterHeading: PRINT_LABELS_EN.answerLetterHeading,
    orderBox: PRINT_LABELS_EN.orderBox,
    labelsPrefix: PRINT_LABELS_EN.labelsPrefix,
    diagramInstruction: PRINT_LABELS_EN.diagramInstruction,
    readOff: PRINT_LABELS_EN.readOff,
    gridAria: PRINT_LABELS_EN.gridAria,
    provenanceNote: provenanceNote ?? PRINT_LABELS_EN.provenanceNote,
    markingGuidancePrefix: markingGuidance ?? PRINT_LABELS_EN.markingGuidancePrefix,
    openAnswerKey: openAnswerKey ?? answerKey ?? PRINT_LABELS_EN.openAnswerKey,
    teacherSignInRequired: teacherSignIn ?? PRINT_LABELS_EN.teacherSignInRequired,
    backLabel: back || PRINT_LABELS_EN.backLabel,
    printLabel: print ?? PRINT_LABELS_EN.printLabel,
    teacherGuideLabel: teacherGuide ?? PRINT_LABELS_EN.teacherGuideLabel,
    teacherAnswerKeyLabel: teacherAnswerKey ?? answerKey ?? PRINT_LABELS_EN.teacherAnswerKeyLabel,
    teacherLedLabel: ui.teacher,
  };
}

export function localizedAnswerKeyLabels(lang: PrintLang): AnswerKeyLabels {
  const ui = lessonUi(lang);
  return {
    ...ANSWER_KEY_LABELS_EN,
    meta: (version, review) => `${ui.version} ${version} · ${statusLabel(lang, review)}`,
    priorHeading: ui.before,
    guidedHeading: ui.guided,
    assessmentHeading: assessmentEyebrow(lang),
    transferHeading: (n) => ui.transfer(n),
    retrievalHeading: (n) => ui.retrieval(n),
    modelAnswerPrefix: `${ui.modelAnswer}:`,
    openWorksheetLabel: ui.printable,
    openGuideLabel: dictText(lang, "print.teacherGuide") ?? ANSWER_KEY_LABELS_EN.openGuideLabel,
    printKeyLabel: dictText(lang, "print.saveKeyPdf") ?? ANSWER_KEY_LABELS_EN.printKeyLabel,
  };
}

export function localizedTeacherGuideLabels(lang: PrintLang): TeacherGuideLabels {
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
    versionWord: ui.version,
    reviewStatePrefix: "",
    reviewLabel: (review) => statusLabel(lang, review),
    overviewHeading: ui.overview,
    minHeading: minWord ?? TEACHER_GUIDE_LABELS_EN.minHeading,
    stepHeading: stepWord ?? TEACHER_GUIDE_LABELS_EN.stepHeading,
    groupHeading: groupWord ?? TEACHER_GUIDE_LABELS_EN.groupHeading,
    focusHeading: focusWord ?? TEACHER_GUIDE_LABELS_EN.focusHeading,
    priorHeading: ui.before,
    expectedAnswerPrefix: studio.answerPrefix,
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
    markSuffix: markSuffix ? (n) => markSuffix.replace(/\{n\}/g, String(n)) : TEACHER_GUIDE_LABELS_EN.markSuffix,
    followUpHeading: (n) => ui.retrieval(n),
    summaryHeading: (n) => ui.summary(n),
    resourcesHeading: ui.provenance,
    sourceHeading: sourceWord ?? TEACHER_GUIDE_LABELS_EN.sourceHeading,
    openWorksheetLabel: ui.printable,
    openKeyLabel: keyWord ?? TEACHER_GUIDE_LABELS_EN.openKeyLabel,
    openGuideLabel: dictText(lang, "print.teacherGuide") ?? TEACHER_GUIDE_LABELS_EN.openGuideLabel,
    printGuideLabel: dictText(lang, "print.saveGuidePdf") ?? TEACHER_GUIDE_LABELS_EN.printGuideLabel,
    printKeyLabel: dictText(lang, "print.saveKeyPdf") ?? TEACHER_GUIDE_LABELS_EN.printKeyLabel,
    teacherLedLabel: ui.teacher,
    stepLabel: (step) => {
      if (step === "Prior knowledge") return ui.before;
      if (step === "Explain") return ui.explanation;
      if (step === "Worked example") return ui.worked;
      if (step === "Guided practice and group task") return ui.guided;
      if (step === "Independent assessment") return assessmentEyebrow(lang);
      return step;
    },
  };
}
