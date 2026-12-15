import type { AccessibilityNeed, AuthoredLesson } from "./lesson-contract";

// The words AROUND an authored lesson: section names, buttons and status lines.
// The lesson text itself is translated in lib/lessons/authored/sw/. Keeping the
// chrome here means a Swahili page does not show a Swahili lesson under English
// headings, and an English page is unchanged.
export interface LessonUi {
  readonly overview: string;
  readonly aboutMinutes: (n: number) => string;
  readonly wordsToRead: (n: string) => string;
  readonly sections: (n: number) => string;
  readonly noReview: string;
  readonly reviewCount: (n: number) => string;
  readonly contents: string;
  readonly lessonSections: string;
  readonly printable: string;
  readonly teacher: string;
  readonly objectives: string;
  readonly before: string;
  readonly priorIntro: string;
  readonly representations: (n: number) => string;
  readonly wrongMove: string;
  readonly guided: string;
  readonly transfer: (n: number) => string;
  readonly modelAnswer: string;
  readonly retrieval: (n: number) => string;
  readonly retrievalNote: string;
  readonly summary: (n: number) => string;
  readonly about: string;
  readonly version: string;
  readonly noReviewVersion: string;
  readonly notTested: string;
  readonly learnerTesting: (n: number) => string;
  readonly provenance: string;
  readonly writtenBy: string;
  readonly noText: string;
  readonly start: string;
  readonly explanation: string;
  readonly worked: string;
  readonly accessibility: string;
  readonly scope: string;
  readonly why: string;
  readonly answer: string;
  readonly step: (n: number) => string;
  readonly listenIntro: string;
  readonly listenSection: string;
  readonly listenExample: string;
  readonly checkMyAnswer: string;
  readonly theAnswer: string;
  readonly wrong: string;
  readonly right: string;
  readonly draftNoticeSw: string;
  readonly draftNoticeEn: string;
}

const EN: LessonUi = {
  overview: "Lesson overview",
  aboutMinutes: (n) => `About ${n} minutes`,
  wordsToRead: (n) => `(${n} words to read, plus the worked examples and the check`,
  sections: (n) => `${n} sections`,
  noReview: "no subject-teacher review yet",
  reviewCount: (n) => `${n} subject-teacher review${n === 1 ? "" : "s"}`,
  contents: "Contents",
  lessonSections: "Lesson sections",
  printable: "Printable worksheet",
  teacher: "Teacher-led / group mode",
  objectives: "By the end you can",
  before: "Before you start",
  priorIntro:
    "These are the ideas this lesson builds on. If an answer feels uncertain, that is the idea to look at first — it is not this lesson failing you.",
  representations: (n) => `What the idea looks like · ${n}`,
  wrongMove: "The wrong move, and why it fails",
  guided: "Let’s do these together",
  transfer: (n) => `Somewhere else · ${n} challenge${n === 1 ? "" : "s"}`,
  modelAnswer: "Model answer and marking",
  retrieval: (n) => `Come back to these · ${n}`,
  retrievalNote:
    "Retrieval works because it is spaced. These are worth answering again later, not now.",
  summary: (n) => `Three things to keep · ${n}`,
  about: "About this lesson",
  version: "Version",
  noReviewVersion: "no subject teacher has reviewed this version yet",
  notTested: "not yet tested with learners",
  learnerTesting: (n) => `${n} learner-testing record${n === 1 ? "" : "s"}`,
  provenance: "Provenance and authorship",
  writtenBy: "Written by",
  noText: "No text reproduced.",
  start: "Start here",
  explanation: "The idea, step by step",
  worked: "Worked examples",
  accessibility: "Ways this lesson adapts",
  scope: "Scope",
  why: "Why",
  answer: "Answer",
  step: (n) => `Step ${n}:`,
  listenIntro: "Listen to the introduction",
  listenSection: "Listen to this section",
  listenExample: "Listen to this example",
  checkMyAnswer: "Check my answer",
  theAnswer: "The answer",
  wrong: "Wrong",
  right: "Right",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
};

const SW: LessonUi = {
  overview: "Muhtasari wa somo",
  aboutMinutes: (n) => `Takriban dakika ${n}`,
  wordsToRead: (n) => `(maneno ${n} ya kusoma, pamoja na mifano iliyofanyiwa kazi na ukaguzi`,
  sections: (n) => `sehemu ${n}`,
  noReview: "bado hakuna ukaguzi wa mwalimu wa somo",
  reviewCount: (n) => `ukaguzi ${n} wa mwalimu wa somo`,
  contents: "Yaliyomo",
  lessonSections: "Sehemu za somo",
  printable: "Karatasi ya kuchapisha",
  teacher: "Somo la mwalimu / kikundi",
  objectives: "Mwishoni utaweza",
  before: "Kabla ya kuanza",
  priorIntro:
    "Haya ni mawazo ambayo somo hili linajengwa juu yao. Kama jibu linaonekana gumu, wazo hilo ndilo la kwanza la kuangalia — si kushindwa kwako katika somo hili.",
  representations: (n) => `Wazo linaonekanaje · ${n}`,
  wrongMove: "Hatua isiyo sahihi, na kwa nini inashindikana",
  guided: "Tufanye haya pamoja",
  transfer: (n) => `Mahali pengine · changamoto ${n}`,
  modelAnswer: "Jibu la mfano na vigezo vya alama",
  retrieval: (n) => `Rudi kwenye haya · ${n}`,
  retrievalNote:
    "Kukumbuka hufanya kazi kwa sababu kunapangwa kwa vipindi. Haya yanafaa kujibiwa tena baadaye, si sasa.",
  summary: (n) => `Mambo matatu ya kukumbuka · ${n}`,
  about: "Kuhusu somo hili",
  version: "Toleo",
  noReviewVersion: "bado hakuna mwalimu wa somo aliyekagua toleo hili",
  notTested: "bado halijajaribiwa na wanafunzi",
  learnerTesting: (n) => `kumbukumbu ${n} za majaribio ya wanafunzi`,
  provenance: "Chanzo na uandishi",
  writtenBy: "Imeandikwa na",
  noText: "Hakuna maandishi yaliyonakiliwa.",
  start: "Anza hapa",
  explanation: "Wazo, hatua kwa hatua",
  worked: "Mifano iliyofanyiwa kazi",
  accessibility: "Njia somo hili linajirekebisha",
  scope: "Wigo",
  why: "Kwa nini",
  answer: "Jibu",
  step: (n) => `Hatua ${n}:`,
  listenIntro: "Sikiliza utangulizi",
  listenSection: "Sikiliza sehemu hii",
  listenExample: "Sikiliza mfano huu",
  checkMyAnswer: "Kagua jibu langu",
  theAnswer: "Jibu",
  wrong: "Si sahihi",
  right: "Sahihi",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
};

export function lessonUi(language: string | undefined): LessonUi {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return code === "sw" ? SW : EN;
}

export function lessonStatusLabel(status: AuthoredLesson["declaredStatus"], language: string | undefined): string {
  const sw = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0] === "sw";
  switch (status) {
    case "metadata_only":
      return sw ? "maelezo pekee" : "metadata only";
    case "outline":
      return sw ? "muhtasari" : "outline";
    case "draft":
      return sw ? "rasimu" : "draft";
    case "machine_checked":
      return sw ? "imekaguliwa kwa mashine, bado mwalimu hajakagua" : "automatically checked, not yet reviewed by a teacher";
    case "educator_reviewed":
      return sw ? "imekaguliwa na mwalimu wa somo" : "reviewed by a subject teacher";
    case "learner_tested":
      return sw ? "imejaribiwa na wanafunzi" : "tested with learners";
    case "published":
      return sw ? "imechapishwa" : "published";
    case "needs_revision":
      return sw ? "inahitaji marekebisho" : "needs revision";
  }
}

export function accessibilityNeedLabel(need: AccessibilityNeed, language: string | undefined): string {
  const sw = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0] === "sw";
  if (!sw) {
    return {
      "low-vision": "Low vision",
      "screen-reader": "Screen reader",
      dyslexia: "Dyslexia",
      cognitive: "Cognitive access",
      motor: "Motor access",
      "no-audio": "No audio",
      "colour-vision": "Colour vision",
    }[need];
  }
  return {
    "low-vision": "Uoni hafifu",
    "screen-reader": "Kisomaji cha skrini",
    dyslexia: "Dyslexia",
    cognitive: "Ufikivu wa akili",
    motor: "Ufikivu wa mwendo",
    "no-audio": "Bila sauti",
    "colour-vision": "Uoni wa rangi",
  }[need];
}
