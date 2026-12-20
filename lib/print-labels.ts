// Labels for the printable pupil worksheet. English values are the exact
// strings the English worksheet has always printed. A translated worksheet
// overrides only labels that already exist in the lesson UI dictionaries.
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
  markingGuidancePrefix: string;
  openAnswerKey: string;
  teacherSignInRequired: string;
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
  markingGuidancePrefix: "Teacher marking guidance:",
  openAnswerKey: "open the separate answer key",
  teacherSignInRequired: "(teacher sign-in required).",
};
