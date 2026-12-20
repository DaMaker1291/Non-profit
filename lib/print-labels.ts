// Labels for the printable pupil worksheet, answer key and teacher guide.
// English defaults are the exact strings these pages printed before
// localisation. A localized page replaces only labels that already exist in
// the project's own translation dictionaries; everything else stays English.
export interface PrintLabels {
  answerWord: string;
  markLabel: (n: number) => string;
  notScored: string;
  kicker: string;
  versionWord: string;
  reviewLabel: (review: string) => string;
  nameLabel: string;
  classLabel: string;
  dateLabel: string;
  objectivesHeading: string;
  evidencePrefix: string;
  priorHeading: string;
  whyHeading: string;
  explanationHeading: string;
  representationsHeading: (n: number) => string;
  workedHeading: string;
  misconceptionHeading: string;
  wrongBeliefPrefix: string;
  whyFailsPrefix: string;
  correctReasoningPrefix: string;
  wrongWord: string;
  rightWord: string;
  guidedHeading: string;
  hintPrefix: string;
  assessmentHeading: string;
  assessmentRule: (marks: number) => string;
  transferHeading: (n: number) => string;
  retrievalHeading: (n: number) => string;
  retrievalNote: string;
  whenLabel: (when: string) => string;
  summaryHeading: (n: number) => string;
  answerPrefix: string;
  whyPrefix: string;
  workingPrefix: string;
  unitPrefix: string;
  checksPrefix: string;
  checksFallback: string;
  lineStepHeading: string;
  valueOutputHeading: string;
  wordBankPrefix: string;
  answerLetterHeading: string;
  orderBox: string;
  labelsPrefix: string;
  diagramInstruction: string;
  readOff: (from: string, at: number) => string;
  gridAria: string;
  provenanceNote: string;
  markingGuidancePrefix: string;
  openAnswerKey: string;
  teacherSignInRequired: string;
  backLabel: string;
  printLabel: string;
  teacherGuideLabel: string;
  teacherAnswerKeyLabel: string;
  teacherLedLabel: string;
}

export const PRINT_LABELS_EN: PrintLabels = {
  answerWord: "Answer",
  markLabel: (n) => `${n} mark${n === 1 ? "" : "s"}`,
  notScored: "Not scored",
  kicker: "OpenMind · printable lesson",
  versionWord: "version",
  reviewLabel: (review) => review.replace(/_/g, " "),
  nameLabel: "Name:",
  classLabel: "Class:",
  dateLabel: "Date:",
  objectivesHeading: "Learning objectives",
  evidencePrefix: "You will show this by:",
  priorHeading: "Before you start",
  whyHeading: "Why this matters",
  explanationHeading: "The explanation",
  representationsHeading: () => "Diagrams and representations",
  workedHeading: "Worked examples",
  misconceptionHeading: "Common mistakes — and why they fail",
  wrongBeliefPrefix: "Wrong belief:",
  whyFailsPrefix: "Why it fails:",
  correctReasoningPrefix: "Correct reasoning:",
  wrongWord: "Wrong",
  rightWord: "Right",
  guidedHeading: "Guided practice",
  hintPrefix: "Hint:",
  assessmentHeading: "Assessment",
  assessmentRule: (marks) => `Answer every question. Show working where it earns marks. Total: ${marks} marks.`,
  transferHeading: () => "Use it in a new situation",
  retrievalHeading: () => "Remember it later",
  retrievalNote: "These questions are for a later lesson, not today.",
  whenLabel: (when) => when.replace("-", " "),
  summaryHeading: () => "Summary",
  answerPrefix: "Answer:",
  whyPrefix: "Why:",
  workingPrefix: "Working:",
  unitPrefix: "Unit:",
  checksPrefix: "Checks:",
  checksFallback: "Write the program described above.",
  lineStepHeading: "Line / step",
  valueOutputHeading: "Value or output",
  wordBankPrefix: "Word bank:",
  answerLetterHeading: "Answer letter",
  orderBox: "order ____",
  labelsPrefix: "Labels:",
  diagramInstruction: "Write the letter of the correct label beside each numbered position.",
  readOff: (from, at) => `Use the graph you drew in part (${from}) at x = ${at}.`,
  gridAria: "Blank coordinate grid for your answer",
  provenanceNote: "OpenMind-authored lesson. Printed from the same authored definition as the digital lesson; no answer key appears on this sheet.",
  markingGuidancePrefix: "Teacher marking guidance:",
  openAnswerKey: "open the separate answer key",
  teacherSignInRequired: "(teacher sign-in required).",
  backLabel: "Back to lesson",
  printLabel: "Print / save as PDF",
  teacherGuideLabel: "Teacher guide",
  teacherAnswerKeyLabel: "Teacher answer key",
  teacherLedLabel: "Teacher-led mode",
};

export interface AnswerKeyLabels {
  kicker: string;
  meta: (version: string, review: string) => string;
  intro: string;
  priorHeading: string;
  guidedHeading: string;
  assessmentHeading: string;
  transferHeading: (n: number) => string;
  retrievalHeading: (n: number) => string;
  modelAnswerPrefix: string;
  markingGuidancePrefix: string;
  probesPrefix: string;
  hintGivenPrefix: string;
  kindLabel: (kind: string) => string;
  footer: string;
  openWorksheetLabel: string;
  openGuideLabel: string;
  printKeyLabel: string;
}

export const ANSWER_KEY_LABELS_EN: AnswerKeyLabels = {
  kicker: "OpenMind · teacher answer key · not for pupils",
  meta: (version, review) => `Version ${version} · review state: ${review.replace(/_/g, " ")}`,
  intro: "This key is generated from the same authored lesson as the pupil worksheet. It may be printed or saved as a PDF; it is not part of the pupil handout.",
  priorHeading: "Prior knowledge",
  guidedHeading: "Guided practice",
  assessmentHeading: "Assessment",
  transferHeading: () => "Transfer challenge",
  retrievalHeading: () => "Retrieval",
  modelAnswerPrefix: "Model answer:",
  markingGuidancePrefix: "Marking guidance:",
  probesPrefix: "Probes:",
  hintGivenPrefix: "Hint given:",
  kindLabel: (kind) => {
    const names: Record<string, string> = {
      "short-answer": "Short answer",
      "constructed-response": "Written answer",
      structured: "Structured",
      "gap-fill": "Gap fill",
      matching: "Matching",
      ordering: "Ordering",
      diagram: "Diagram",
      code: "Code",
    };
    return names[kind] ?? kind;
  },
  footer: "OpenMind-authored. Marking criteria are the same criteria the digital assessment uses.",
  openWorksheetLabel: "Pupil worksheet",
  openGuideLabel: "Teacher guide",
  printKeyLabel: "Print / save key as PDF",
};

export interface TeacherGuideLabels {
  kicker: string;
  versionWord: string;
  reviewStatePrefix: string;
  reviewLabel: (review: string) => string;
  classroomConditionPrefix: string;
  overviewHeading: string;
  beforeLessonHeading: string;
  boardPlanHeading: string;
  runHeading: string;
  runNote: string;
  minHeading: string;
  stepHeading: string;
  teacherDoesHeading: string;
  groupsHeading: string;
  groupHeading: string;
  focusHeading: string;
  taskHeading: string;
  checkHeading: string;
  priorHeading: string;
  askPrefix: string;
  expectedAnswerPrefix: string;
  explanationHeading: string;
  workedHeading: string;
  whyPrefix: string;
  answerPrefix: string;
  listenHeading: string;
  wrongBeliefPrefix: string;
  whyFailsPrefix: string;
  sayInsteadPrefix: string;
  wrongWord: string;
  rightWord: string;
  guidedHeading: string;
  hintPrefix: string;
  assessmentHeading: (total: number, marksWord: string) => string;
  marksWord: string;
  assessmentNote: string;
  markSuffix: (n: number) => string;
  exitTicketHeading: string;
  followUpHeading: (n: number) => string;
  summaryHeading: (n: number) => string;
  resourcesHeading: string;
  resourcesIntro: string;
  whyTeachHeading: string;
  researchNotePrefix: string;
  reviewedText: string;
  notReviewedText: string;
  nextResearchStepPrefix: string;
  typeHeading: string;
  resourceHeading: string;
  publisherRightsHeading: string;
  sourceHeading: string;
  notRecordedHeading: string;
  notRecordedNote: string;
  footerGenerated: string;
  closeLessonHeading: string;
  whenLabel: (when: string) => string;
  publisherHeading: string;
  externalSourceNote: string;
  resourceTypeLabel?: (type: string) => string;
  /** False on a translated sheet: English source descriptions and notes are omitted. */
  showSourceNotes?: boolean;
  groupLevelLabel?: (level: string) => string;
  openWorksheetLabel: string;
  openKeyLabel: string;
  openGuideLabel: string;
  teacherLedLabel: string;
  printGuideLabel: string;
  printKeyLabel: string;
  stepLabel: (step: string) => string;
}

export const TEACHER_GUIDE_LABELS_EN: TeacherGuideLabels = {
  kicker: "OpenMind · teacher guide · not for pupils",
  versionWord: "version",
  reviewStatePrefix: "review state: ",
  reviewLabel: (review) => review.replace(/_/g, " "),
  classroomConditionPrefix: "Classroom condition:",
  overviewHeading: "At a glance",
  beforeLessonHeading: "Before the lesson",
  boardPlanHeading: "Board plan",
  runHeading: "Suggested run of show — 40 minutes",
  runNote: "Adapt the timings to the period you actually have. The order matters more than the minutes.",
  minHeading: "Min",
  stepHeading: "Step",
  teacherDoesHeading: "What the teacher does",
  groupsHeading: "Temporary groups for this lesson",
  groupHeading: "Group",
  focusHeading: "Focus",
  taskHeading: "Task",
  checkHeading: "What to check",
  priorHeading: "Prior-knowledge check",
  askPrefix: "Ask:",
  expectedAnswerPrefix: "Expected answer:",
  explanationHeading: "Teacher explanation",
  workedHeading: "Worked example on the board",
  whyPrefix: "Why:",
  answerPrefix: "Answer:",
  listenHeading: "What to listen for",
  wrongBeliefPrefix: "Likely wrong belief:",
  whyFailsPrefix: "Why it fails:",
  sayInsteadPrefix: "Say instead:",
  wrongWord: "Wrong",
  rightWord: "Right",
  guidedHeading: "Let us do one together",
  hintPrefix: "Hint if stuck:",
  assessmentHeading: (total) => `Independent assessment · ${total} marks`,
  marksWord: "marks",
  assessmentNote: "Pupils answer these independently on the worksheet. Mark with the separate answer key; a group answer is not individual evidence.",
  markSuffix: (n) => `[${n} mark${n === 1 ? "" : "s"}]`,
  exitTicketHeading: "Exit ticket",
  followUpHeading: () => "Follow-up later",
  summaryHeading: () => "Summary",
  resourcesHeading: "Resources and provenance",
  resourcesIntro: "The digital lesson carries the same set. External items are link-only: OpenMind does not host, copy or embed them. Research is cited as reference only. Curriculum documents are cited by heading, not reproduced. Nothing below is required to teach the lesson.",
  whyTeachHeading: "Why this lesson teaches it this way",
  researchNotePrefix: "Research note:",
  reviewedText: "recorded as educator-reviewed in the dossier",
  notReviewedText: "no educator review recorded",
  nextResearchStepPrefix: "Next research step:",
  typeHeading: "Type",
  resourceHeading: "Resource",
  publisherRightsHeading: "Publisher and rights",
  sourceHeading: "Source",
  notRecordedHeading: "Not recorded for this concept",
  notRecordedNote: "A missing type is left out rather than replaced with a general link.",
  footerGenerated: "Generated from the same authored lesson as the pupil worksheet and the digital lesson. Assessment answers are in the separate teacher answer key.",
  closeLessonHeading: "Close the lesson",
  whenLabel: (when) => when.replace("-", " "),
  publisherHeading: "Publisher and rights",
  externalSourceNote: "",
  showSourceNotes: true,
  openWorksheetLabel: "Pupil worksheet",
  openKeyLabel: "Answer key",
  openGuideLabel: "Teacher guide",
  teacherLedLabel: "Teacher-led mode",
  printGuideLabel: "Print / save guide as PDF",
  printKeyLabel: "Print / save key as PDF",
  stepLabel: (step) => step,
};
