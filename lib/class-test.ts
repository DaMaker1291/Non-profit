// ─────────────────────────────────────────────────────────────────────────────
// THE CLASS TEST PACK (/class-test) — ONE SOURCE FOR THE PAGE AND THE PDF.
//
// This is the only evidence of impact that can be produced without a teacher in
// the room: one class sits the SAME 10 questions before and after the lessons,
// and the teacher sends back two sets of marks. Nothing here claims a learning
// gain, a classroom use or a teacher review. The pack is READY AND NOT YET RUN
// ANYWHERE, and every surface that shows it says so.
//
// The content is typed data, not JSX, for three reasons:
//   1. the pre-test and the post-test are rendered from the SAME array, so they
//      cannot drift in order, wording or marks;
//   2. the printed PDF is generated from the page that renders this data, so
//      the page and the PDF cannot disagree;
//   3. scripts/class-test-check.mjs asserts every fact below against the lesson
//      pages, the mark arithmetic, the one-page teacher sheet and the PDF.
//
// Every question is answerable from the free lesson pages named in `lesson`:
//   Q1–Q2  fractions    (/concepts/fractions)
//   Q3–Q4  decimals     (/concepts/decimals)
//   Q5–Q6  percentages  (/concepts/percentages)
//   Q7–Q8  negatives    (/concepts/negatives)
//   Q9–Q10 ratio        (/concepts/ratio)
//
// Each question is worth 1 mark. Total: 10 marks. The same mark scheme marks
// both sittings. No pupil names are collected. The site has no form, no account
// and no storage for this pack.
// ─────────────────────────────────────────────────────────────────────────────

export type ClassTestTopic = "fractions" | "decimals" | "percentages" | "negatives" | "ratio";

export interface ClassTestQuestion {
  readonly number: number;
  readonly topic: ClassTestTopic;
  readonly topicLabel: string;
  /** The exact words printed on both test sheets. */
  readonly prompt: string;
  /** The answer printed in the mark scheme. */
  readonly correctAnswer: string;
  /** Other forms a teacher should accept for the same mark. */
  readonly accept: readonly string[];
  readonly marks: number;
  /** The free lesson page that teaches this question. */
  readonly lesson: {
    readonly conceptId: string;
    readonly title: string;
    readonly href: string;
  };
}

export const CLASS_TEST_TOPIC_ORDER: readonly ClassTestTopic[] = [
  "fractions",
  "decimals",
  "percentages",
  "negatives",
  "ratio",
];

export const CLASS_TEST_TOPICS: readonly { readonly id: ClassTestTopic; readonly label: string }[] = [
  { id: "fractions", label: "Fractions" },
  { id: "decimals", label: "Decimals" },
  { id: "percentages", label: "Percentages" },
  { id: "negatives", label: "Negatives" },
  { id: "ratio", label: "Ratio" },
];

export const CLASS_TEST_QUESTIONS: readonly ClassTestQuestion[] = [
  {
    number: 1,
    topic: "fractions",
    topicLabel: "Fractions",
    prompt: "Which is larger, 1/3 or 1/8? Both are parts of the same whole.",
    correctAnswer: "1/3",
    accept: ["1/3", "one third"],
    marks: 1,
    lesson: { conceptId: "fractions", title: "Fractions", href: "/concepts/fractions" },
  },
  {
    number: 2,
    topic: "fractions",
    topicLabel: "Fractions",
    prompt: "Write 1/2 as an equivalent fraction with 8 as the denominator.",
    correctAnswer: "4/8",
    accept: ["4/8", "four eighths"],
    marks: 1,
    lesson: { conceptId: "fractions", title: "Fractions", href: "/concepts/fractions" },
  },
  {
    number: 3,
    topic: "decimals",
    topicLabel: "Decimals",
    prompt: "Which is larger, 0.07 or 0.2?",
    correctAnswer: "0.2",
    accept: ["0.2", "0.20", ".2", ".20"],
    marks: 1,
    lesson: { conceptId: "decimals", title: "Decimals", href: "/concepts/decimals" },
  },
  {
    number: 4,
    topic: "decimals",
    topicLabel: "Decimals",
    prompt: "Work out 0.6 × 0.2.",
    correctAnswer: "0.12",
    accept: ["0.12", ".12", "0.120"],
    marks: 1,
    lesson: { conceptId: "decimals", title: "Decimals", href: "/concepts/decimals" },
  },
  {
    number: 5,
    topic: "percentages",
    topicLabel: "Percentages",
    prompt: "Work out 15% of 80.",
    correctAnswer: "12",
    accept: ["12"],
    marks: 1,
    lesson: { conceptId: "percentages", title: "Percentages", href: "/concepts/percentages" },
  },
  {
    number: 6,
    topic: "percentages",
    topicLabel: "Percentages",
    prompt: "A price rises from £50 to £65. What is the percentage increase?",
    correctAnswer: "30%",
    accept: ["30%", "30 %", "30 percent", "30 per cent"],
    marks: 1,
    lesson: { conceptId: "percentages", title: "Percentages", href: "/concepts/percentages" },
  },
  {
    number: 7,
    topic: "negatives",
    topicLabel: "Negatives",
    prompt: "Work out 4 − (−6).",
    correctAnswer: "10",
    accept: ["10", "+10"],
    marks: 1,
    lesson: { conceptId: "negatives", title: "Negative numbers", href: "/concepts/negatives" },
  },
  {
    number: 8,
    topic: "negatives",
    topicLabel: "Negatives",
    prompt: "Work out (−4) × (−3).",
    correctAnswer: "12",
    accept: ["12", "+12"],
    marks: 1,
    lesson: { conceptId: "negatives", title: "Negative numbers", href: "/concepts/negatives" },
  },
  {
    number: 9,
    topic: "ratio",
    topicLabel: "Ratio",
    prompt: "Simplify the ratio 12 : 18.",
    correctAnswer: "2 : 3",
    accept: ["2 : 3", "2:3", "2 to 3"],
    marks: 1,
    lesson: { conceptId: "ratio", title: "Ratio", href: "/concepts/ratio" },
  },
  {
    number: 10,
    topic: "ratio",
    topicLabel: "Ratio",
    prompt: "Share £60 in the ratio 3 : 2.",
    correctAnswer: "£36 and £24",
    accept: ["£36 and £24", "£36, £24", "£24 and £36", "£24, £36", "36 and 24"],
    marks: 1,
    lesson: { conceptId: "ratio", title: "Ratio", href: "/concepts/ratio" },
  },
];

export const CLASS_TEST_TOTAL_MARKS = CLASS_TEST_QUESTIONS.reduce((sum, q) => sum + q.marks, 0);

export const CLASS_TEST_MARKING_RULES = [
  "Give 1 mark for a correct answer or an accepted equivalent.",
  "Give 0 marks otherwise. Do not give half marks.",
  "Use the same mark scheme for the pre-test and the post-test.",
] as const;

export const CLASS_TEST_PDF = {
  href: "/class-test/class-test-pack.pdf",
  downloadName: "openmind-class-test-pack.pdf",
  pages: 5,
} as const;

export const CLASS_TEST_STATUS = {
  /** The short line the catalogue and this page must carry. */
  readyLine: "The test is ready and not yet run anywhere.",
  /** The plain statement the printed pack and teacher sheet must carry. */
  notTestedLine: "Not yet tested with a class.",
  noGainLine: "No learning gain is claimed.",
  readyDetail: "No class has used this pack yet.",
} as const;

/** The one-page teacher sheet, in plain English and in one place. */
export const CLASS_TEST_TEACHER_SHEET = {
  title: "Teacher sheet: one class test",
  meta: "One page · Plain English · About 20 minutes before and about 20 minutes after",
  status:
    "Not yet tested with a class. This pack is ready to print and has not been used in a classroom. No learning gain is claimed.",
  whatThisIs:
    "This is a short test on five maths topics: fractions, decimals, percentages, negatives and ratio. There are 10 questions. Each question is worth 1 mark, so the total is out of 10. The pre-test and the post-test use the same 10 questions, in the same order and the same words, so the two marks can be compared.",
  need: [
    "Time: about 20 minutes for the pre-test and about 20 minutes for the post-test.",
    "The lessons are free at https://non-profit-bay.vercel.app/concepts.",
    "The class can use a phone or a computer. No account is needed.",
    "Print the pre-test sheet and the post-test sheet for pupils, and keep the mark scheme for marking.",
  ],
  steps: [
    {
      title: "Give the pre-test.",
      body: "Hand out the pre-test sheet and allow about 20 minutes. Collect the sheets.",
    },
    {
      title: "Teach with the lessons for the agreed time.",
      body: "Use the free lessons on the five topics. This can be in class, at home, or both. You choose the time.",
    },
    {
      title: "Give the post-test.",
      body: "Hand out the post-test sheet. It has the same 10 questions in the same order and the same words. Allow about 20 minutes. Collect the sheets.",
    },
    {
      title: "Send back the two sets of marks.",
      body: "Mark each sheet out of 10 using the mark scheme. Send back the two sets of marks to sb by reply to the message that brought this pack. You can send two totals, or a list of scores per pupil if you prefer.",
    },
  ],
  noNames:
    "No names are needed. Only two totals or a list of scores per pupil are needed. Neither sb nor OpenMind keeps any pupil data from this test. The test sheets do not ask for names, and this site does not collect or store answers or marks.",
  limits:
    "This is one small check with one class. It cannot prove that the lessons caused any change. It only gives two marks for the same 10 questions, before and after. Not yet tested with a class.",
} as const;

/** The exact email wording. No dashes. No deadline. The teacher can say no. */
export const CLASS_TEST_EMAIL = {
  to: "A teacher",
  subject: "One class for a short maths test",
  body: [
    "Hello,",
    "",
    "I am sb. I am building OpenMind, a free set of maths and science lessons for phones and computers.",
    "",
    "Could one class help me with a short test? Pupils would answer the same 10 questions before and after the lessons. Each round takes about 20 minutes. The lessons are free, and no account is needed. You can choose the class and the time.",
    "",
    "No names are needed. You can send two totals, or a list of scores if you prefer. You can say no, and that is fine.",
    "",
    "If you can help, please reply and I will send the short pack.",
    "",
    "Thank you,",
    "sb",
  ].join("\n"),
} as const;

/** Full plain-text email, for copying and for the check gate. */
export function classTestEmailText(): string {
  return `Subject: ${CLASS_TEST_EMAIL.subject}\n\n${CLASS_TEST_EMAIL.body}`;
}
