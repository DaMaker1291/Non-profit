// ─────────────────────────────────────────────────────────────────────────────
// EVERY LESSON, IN MORE THAN ONE MODE.
//
// The authored lesson is a long read. That is the right shape for a learner who
// is already reading, and the wrong shape for a child who needs to see the idea
// move, hear it, or be asked one small thing at a time. The content already has
// the ingredients: a hook, an idea broken into headings, authored
// representations, a worked example, the traps, and a summary. This module
// turns those ingredients into a paced storyboard and a deck of retrieval cards,
// with no new teaching invented.
//
// PURE. No React, no DOM, no speech. The component chooses how to show a frame;
// this module decides what the frames ARE, so the suite can assert that every
// authored lesson produces a usable sequence rather than trusting a renderer.
// ─────────────────────────────────────────────────────────────────────────────

import type { AuthoredLesson, GuidedPractice, LessonBlock, TaughtIdea } from "./lesson-contract";
import { studioChrome, taughtChrome } from "./lesson-studio-i18n";
import type { FrameFigure } from "./lesson-frame-figures";

export type StoryboardKind = "hook" | "idea" | "representation" | "example" | "trap" | "recap";

export interface StoryboardFrame {
  readonly id: string;
  readonly kind: StoryboardKind;
  /** The small label above the title, e.g. "The idea" or "Watch out". */
  readonly eyebrow: string;
  readonly title: string;
  /** The sentence(s) that carry this frame. Deliberately short: the full lesson
   *  remains below, and a walkthrough that reproduces it is a wall on a timer. */
  readonly body: string;
  /** An optional second line, used for the reason a trap fails or an answer. */
  readonly note?: string;
  /** A code listing, expression or trace, exactly as the author wrote it. */
  readonly notation?: string;
  /** The authored block's kind, so the renderer can draw mathematical notation
   *  rather than printing every block as a code listing. */
  readonly notationKind?: LessonBlock["kind"];
  /** The author's sentence that makes a notation block teach something. */
  readonly caption?: string;
  /** A drawn representation, where the lesson authored one for this idea. */
  readonly figure?: NonNullable<LessonBlock["figure"]>;
  /** A drawing built for the FRAME's own narrow width, on the opening frame. It
   *  is a different type from `figure` because it is a different constraint — see
   *  `lib/lesson-frame-figures.ts`. */
  readonly frameFigure?: FrameFigure;
  /** The taught-path fields for an idea frame. Present only on lessons that
   *  have been rewritten as a question-first path; the generic fields above
   *  stay populated so the existing storyboard checks keep working. */
  readonly taught?: TaughtIdea;
  /** The structured trap, so the renderer can show the wrong idea, why it
   *  fails and the fix in that order without parsing the prose fields. */
  readonly trap?: { readonly belief: string; readonly why: string; readonly fix: string };
  /** The structured worked example, so the renderer can draw the numbered
   *  flow without re-parsing the joined body string. */
  readonly example?: {
    readonly prompt: string;
    readonly steps: readonly { readonly move: string; readonly why: string }[];
    readonly answer: string;
  };
  readonly speech: string;
}

export type FlashcardKind = "recall" | "practice" | "misconception";

export interface LessonFlashcard {
  readonly id: string;
  readonly kind: FlashcardKind;
  readonly front: string;
  readonly back: string;
  /** Opt-in help from the authored guided practice, never the answer. */
  readonly hint?: string;
}

export interface LessonStudioData {
  readonly conceptId: string;
  /** The language of the lesson text, so read-aloud and the lang attribute do
   *  not hand Spanish prose to an English voice. */
  readonly language: string;
  readonly frames: readonly StoryboardFrame[];
  readonly cards: readonly LessonFlashcard[];
  readonly quick: GuidedPractice | null;
  /** Every authored guided question, so the quick-check mode is not a single
   *  reveal a learner can never return to. */
  readonly quickItems: readonly GuidedPractice[];
}

const MAX_FRAMES = 24;
const MAX_CARDS = 10;

/** The first `count` sentences, without cutting a decimal in half. A full stop
 *  ends a sentence only when whitespace follows, and the next character must be
 *  a capital or an opening bracket — the same two guards the lesson fade uses,
 *  because both are deciding where prose stops. */
export function firstSentences(text: string, count: number): string {
  const clean = text.trim();
  if (!clean || count <= 0) return "";
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < clean.length && out.length < count; i += 1) {
    const char = clean[i];
    if (char !== "." && char !== "!" && char !== "?" && char !== "؟" && char !== "।") continue;
    const next = clean[i + 1];
    if (next !== undefined && !/\s/.test(next)) continue;
    // `2.6. The answer` must not stop at `2.`; `e.g. this` must not stop at `g.`.
    const after = clean.slice(i + 1).trimStart()[0] ?? "";
    if (after && !/[A-Z0-9([“‘"'\u0600-\u06FF\u0900-\u097F\u0980-\u09FF\u1200-\u137F\u0181\u0189\u0198\u01B4]/.test(after)) continue;
    out.push(clean.slice(start, i + 1).trim());
    start = i + 1;
  }
  const rest = clean.slice(start).trim();
  if (rest && out.length < count) out.push(rest);
  return out.join(" ");
}

function line(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** A reading-shaped label for an authored block kind, in the lesson's language.
 *  The subject is already obvious from the lesson; the learner needs to know what
 *  they are looking at. */
export function representationLabel(kind: LessonBlock["kind"], language = "en"): string {
  return studioChrome(language).kindLabel(kind);
}

/** The representation that earns a walkthrough frame. A drawn figure first,
 *  then one with notation, then the first: the point is to put the lesson's
 *  actual material — an equation, a trace, a number line — in front of a learner
 *  who will not read the prose block below. */
function representationBlocks(lesson: AuthoredLesson): LessonBlock[] {
  const withFigure = lesson.representations.filter((block) => block.figure);
  const withNotation = lesson.representations.filter((block) => block.notation && !block.figure);
  const rest = lesson.representations.filter((block) => !block.figure && !block.notation);
  return [...withFigure, ...withNotation, ...rest];
}

/**
 * A paced sequence through THIS lesson. The first frame is the concrete hook,
 * the middle frames are the authored idea headings and representations, then
 * the full worked example, one trap, and the summary. Prose paragraphs are
 * trimmed to their first two sentences; the reader can always go back to the
 * full lesson below. A worked example is NOT trimmed: its steps and reasons are
 * the method, and a version missing the middle is a different example.
 */
export function storyboardFor(
  lesson: AuthoredLesson,
  language = "en",
  frameFigure?: FrameFigure,
): StoryboardFrame[] {
  const chrome = studioChrome(language);
  const taught = taughtChrome(language);
  const frames: StoryboardFrame[] = [];

  const hook = line(lesson.introduction.hook);
  const why = line(lesson.introduction.why);
  if (hook || why) {
    /* A HOOK IS A COMPARISON, AND TWO SENTENCES CAN CUT ONE IN HALF. Measured
       on `percentages` frame 1 of 12: "Two shops both say 15% off. One takes it
       off a £40 item." and then the note "That is what makes percentages
       useful." — the second shop, which is the whole point, had been trimmed
       away, so "That" pointed at nothing. A short hook (60 words or fewer) is
       therefore shown whole; only a long one is trimmed to its first two
       sentences, and the full lesson stays below either way. */
    const hookWords = hook.split(/\s+/).filter(Boolean).length;
    /* A DRAWING DOES NOT GO ON THIS FRAME, AND THAT IS MEASURED. The audit asked
       for the opening frame's missing picture (`percentages`, `algebra-expressions`),
       so the plan's drawing was rendered here — and the browser walk measured
       every plan figure at 320 px reporting labels of 7.5 px, because a walkthrough
       frame is narrower than the page and the SVG scales with it: 62 failures, all
       legible labels turned unreadable. A picture a learner cannot read is worse
       than none, so the drawing stays where it is drawn at full width (the read
       below, and the frame that owns it), and this frame carries the whole hook
       instead — which is the half of the audit's point that survived.
    */
    frames.push({
      id: "hook",
      kind: "hook",
      eyebrow: chrome.startEyebrow,
      title: firstSentences(lesson.objectives[0]?.statement ?? "", 1) || chrome.fallbackHookTitle,
      body: hook && hookWords <= 60 ? hook : firstSentences(hook, 2),
      note: firstSentences(why, 2),
      frameFigure,
      speech: "",
    });
  }

  // EVERY authored idea. The walkthrough is not an abridged lesson: dropping a
  // section is how a learner who trusts it misses an idea the author wrote.
  lesson.explanation.forEach((section, index) => {
    const body = firstSentences(section.taught?.paragraphs[0] ?? section.paragraphs[0] ?? "", 2);
    if (!section.heading && !body) return;
    frames.push({
      id: `idea-${index + 1}`,
      kind: "idea",
      eyebrow: section.taught
        ? taught.ideaOf(index + 1, lesson.explanation.length)
        : index === 0 ? chrome.ideaEyebrow : chrome.ideaNumbered(index + 1),
      title: line(section.heading) || chrome.fallbackIdeaTitle,
      body,
      taught: section.taught,
      speech: "",
    });
  });

  representationBlocks(lesson).forEach((block, index) => {
    frames.push({
      id: `representation-${index + 1}`,
      kind: "representation",
      eyebrow: block.notation && (language === "en" || language === "es") ? taught.formula : chrome.seeEyebrow,
      // THE DRAWING'S OWN NAME, not the authored block's kind. A part-whole bar
      // can sit in a `maths.area-model` block, and a Venn in a `maths.graph`
      // block; titling the frame from the block would label the picture wrong.
      title: block.figure
        ? chrome.figureLabel(block.figure.spec.kind)
        : representationLabel(block.kind, language),
      body: line(block.body),
      notation: block.notation,
      notationKind: block.kind,
      caption: block.caption,
      figure: block.figure,
      speech: "",
    });
  });

  // EVERY worked example, not a sample. The lessons that need the studio most
  // are the ones whose method needs watching more than once.
  lesson.workedExamples.forEach((example, exampleIndex) => {
    // EVERY move and EVERY reason. A learner watching a method needs the step
    // that does the work, not the setup and the answer with a gap between.
    const moves = example.steps.map((step, index) => `${index + 1}. ${line(step.move)}\n   ${line(step.why)}`);
    frames.push({
      id: `example-${exampleIndex + 1}`,
      kind: "example",
      eyebrow: language === "en" ? `Worked example ${exampleIndex + 1}` : exampleIndex === 0 ? chrome.watchOne : chrome.watchAnotherNumbered(exampleIndex + 1),
      title: firstSentences(example.prompt, 1) || chrome.fallbackExampleTitle,
      body: moves.join("\n"),
      note: `${chrome.answerPrefix} ${line(example.answer)}`,
      example: {
        prompt: line(example.prompt),
        steps: example.steps.map((step) => ({ move: line(step.move), why: line(step.why) })),
        answer: line(example.answer),
      },
      speech: "",
    });
  });

  const trap = lesson.misconceptions[0];
  if (trap) {
    // The belief is in QUOTES and the title says what it is. A learner skimming
    // a large heading must not read a misconception as the lesson's claim.
    frames.push({
      id: "trap",
      kind: "trap",
      eyebrow: chrome.trapEyebrow,
      title: `“${line(trap.belief)}”`,
      body: firstSentences(trap.correction, 2),
      note: firstSentences(trap.whyItFails, 2),
      trap: {
        belief: line(trap.belief),
        why: line(trap.whyItFails),
        fix: line(trap.correction),
      },
      speech: "",
    });
  }

  if (lesson.summary.length > 0) {
    const taughtPath = lesson.explanation.some((section) => Boolean(section.taught));
    frames.push({
      id: "recap",
      kind: "recap",
      eyebrow: taughtPath ? taught.checkYourself : chrome.keepEyebrow,
      title: chrome.recapTitle(lesson.summary.length),
      body: lesson.summary.map((entry) => `• ${line(entry)}`).join("\n"),
      speech: "",
    });
  }

  // ONE definition of what a frame SAYS. Timing and read-aloud read exactly
  // what is on screen, including the notation a code/equation frame shows. A
  // speech field built from hidden paragraphs would let the timer outrun the
  // visible text and the voice read something the learner cannot see.
  // A FIGURE REPLACES ITS BLOCK'S CAPTION ON SCREEN. The studio renders
  // `figure.caption` when a figure exists and hides `caption`, so speech and
  // pacing must read the same one — otherwise a learner hears a sentence that
  // is not visible while the visible caption is never spoken.
  return frames.slice(0, MAX_FRAMES).map((frame) => ({
    ...frame,
    speech: [
      frame.title,
      frame.body,
      frame.notation,
      frame.figure ? frame.figure.caption : frame.caption,
      frame.frameFigure?.description,
      frame.note,
    ].filter(Boolean).join(" "),
  }));
}

/**
 * A deck a learner can actually use: the lesson's own recall questions first,
 * then its guided prompts, then the wrong beliefs it names. No generated
 * questions, no invented answers. The front never contains the back.
 */
export function flashcardsFor(lesson: AuthoredLesson, language = "en"): LessonFlashcard[] {
  const chrome = studioChrome(language);
  const cards: LessonFlashcard[] = [];
  const seen = new Set<string>();

  const add = (card: LessonFlashcard) => {
    const front = line(card.front);
    const back = line(card.back);
    if (!front || !back || front === back || seen.has(front)) return;
    seen.add(front);
    cards.push({ ...card, front, back });
  };

  for (const item of lesson.retrieval) {
    add({ id: `recall-${item.id}`, kind: "recall", front: item.prompt, back: item.answer });
  }
  for (const item of lesson.guidedPractice) {
    add({ id: `practice-${item.id}`, kind: "practice", front: item.prompt, back: item.answer, hint: item.hint });
  }
  for (const item of lesson.misconceptions) {
    add({ id: `misconception-${item.id}`, kind: "misconception", front: `${chrome.trueOrFalse} ${item.belief}`, back: item.correction });
  }

  return cards.slice(0, MAX_CARDS);
}

/** One quick-check item for the studio: the first guided prompt, which is the
 *  lesson's own authored "we do" question. Null when a lesson has none (the
 *  contract requires it, so this is a defensive answer, not a normal state). */
export function quickCheckFor(lesson: AuthoredLesson): GuidedPractice | null {
  return lesson.guidedPractice[0] ?? null;
}

/** Build exactly what the client needs. The public lesson page is a server
 *  component; passing the whole authored lesson across the boundary would send
 *  three thousand words the studio never reads. */
export function lessonStudioFor(
  lesson: AuthoredLesson,
  language = "en",
  frameFigure?: FrameFigure,
): LessonStudioData {
  return {
    conceptId: lesson.conceptId,
    language,
    frames: storyboardFor(lesson, language, frameFigure),
    cards: flashcardsFor(lesson, language),
    quick: quickCheckFor(lesson),
    quickItems: lesson.guidedPractice,
  };
}
