// ─────────────────────────────────────────────────────────────────────────────
// HOW LONG A LESSON IS LIKELY TO TAKE — measured, labelled approximate.
//
// The usability test found a learner could not tell how long a lesson would run,
// so there was no moment at which stopping felt legitimate. A precise number
// would be a guess dressed as a fact. This estimates from the authored content
// itself and rounds to five minutes, and every surface that prints it says
// "about": the number is a planning aid, not a promise.
//
// It deliberately counts READING and ANSWERING, not optional provenance. The
// estimate is about the work a learner is asked to do.
// ─────────────────────────────────────────────────────────────────────────────

import type { AuthoredLesson } from "./lesson-contract";

/** A reading pace for careful secondary-level prose. Slower than skim-reading,
 *  faster than reading aloud; the input to an explicitly approximate figure. */
const WORDS_PER_MINUTE = 180;

export interface LessonScope {
  /** Rounded to five minutes. Always at least five. */
  minutes: number;
  /** Whether the number is an estimate (always true today, stated in the type so
   *  a surface cannot print it as exact by accident). */
  approximate: true;
  words: number;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function authoredWords(lesson: AuthoredLesson): number {
  let words = countWords(lesson.introduction.hook) + countWords(lesson.introduction.why);
  for (const objective of lesson.objectives) words += countWords(objective.statement);
  for (const section of lesson.explanation) {
    words += countWords(section.heading);
    for (const paragraph of section.paragraphs) words += countWords(paragraph);
  }
  for (const example of lesson.workedExamples) {
    words += countWords(example.prompt) + countWords(example.answer);
    for (const step of example.steps) words += countWords(step.move) + countWords(step.why);
  }
  for (const misconception of lesson.misconceptions) {
    words += countWords(misconception.belief) + countWords(misconception.whyItFails) + countWords(misconception.correction);
  }
  for (const item of lesson.guidedPractice) words += countWords(item.prompt);
  for (const item of lesson.assessment) words += countWords(item.prompt) + countWords(item.modelAnswer);
  for (const item of lesson.transfer) words += countWords(item.prompt) + countWords(item.whyItTransfers);
  for (const line of lesson.summary) words += countWords(line);
  return words;
}

/**
 * The lesson's likely length, from its own text and the number of things it asks
 * the learner to do. Rounded to five minutes: "about 25 minutes" is a planning
 * aid; "24.3 minutes" would imply a measurement nobody made.
 */
export function lessonScope(lesson: AuthoredLesson): LessonScope {
  const words = authoredWords(lesson);
  const reading = words / WORDS_PER_MINUTE;
  // A worked example is read AND followed; a guided item or an assessment item
  // is answered, which is slower than reading it.
  const worked = lesson.workedExamples.length * 1.5;
  const guided = lesson.guidedPractice.length * 1.5;
  const assessed = lesson.assessment.length * 2;
  const transfer = lesson.transfer.length * 2;
  const raw = reading + worked + guided + assessed + transfer + 1;
  return {
    minutes: Math.max(5, Math.round(raw / 5) * 5),
    approximate: true,
    words,
  };
}

/** The anchors a lesson overview can offer, in the order it renders them. */
export interface LessonSectionLink {
  id: string;
  label: string;
}

/**
 * Which sections this learner will actually see. `complete` is the public
 * lesson page's flag: the interactive page renders the introduction and worked
 * examples elsewhere, so a contents link to them would point at nothing.
 */
export function lessonSections(lesson: AuthoredLesson, complete: boolean, includeObjectives = true): LessonSectionLink[] {
  const out: LessonSectionLink[] = [];
  if (includeObjectives && lesson.objectives.length > 0) out.push({ id: "lesson-objectives", label: "What this lesson teaches" });
  if (complete) {
    out.push({ id: "lesson-start", label: "Start here" });
    if (lesson.explanation.length > 0) out.push({ id: "lesson-explanation", label: "The idea, step by step" });
    if (lesson.workedExamples.length > 0) out.push({ id: "lesson-examples", label: "Worked examples" });
  }
  if (lesson.priorKnowledge.check.length > 0) out.push({ id: "lesson-prior", label: "Before you start" });
  if (lesson.representations.length > 0) out.push({ id: "lesson-representations", label: "What the idea looks like" });
  if (lesson.misconceptions.length > 0) out.push({ id: "lesson-misconceptions", label: "The wrong move, and why it fails" });
  if (lesson.guidedPractice.length > 0) out.push({ id: "lesson-guided", label: "Let's do these together" });
  if (lesson.assessment.length > 0) out.push({ id: "lesson-assessment", label: "On your own" });
  if (lesson.transfer.length > 0) out.push({ id: "lesson-transfer", label: "Somewhere else" });
  if (lesson.retrieval.length > 0) out.push({ id: "lesson-retrieval", label: "Come back to these" });
  if (lesson.summary.length > 0) out.push({ id: "lesson-summary", label: "Three things to keep" });
  out.push({ id: "lesson-about", label: "About this lesson" });
  return out;
}
