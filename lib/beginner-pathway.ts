// ─────────────────────────────────────────────────────────────────────────────
// THE BEGINNER PATHWAY — one route in, without choosing a subject.
//
// The public library answers "where is the lesson on fractions?" It does not
// answer the question a person with little or no formal schooling actually has:
// "what do I do first?" A list of 136 concept pages, however complete each page
// is, asks that person to know the curriculum before they can begin.
//
// This module is deliberately DATA, not a page. It names only concepts that
// really have authored lessons, in an order whose prerequisites are either
// empty or already earlier on the path. `scripts/public-learning-check.mjs`
// checks both facts against the authored registry and the genome, so a step
// cannot be added here merely because the sequence reads well.
//
// The path does not start at "fractions". It starts at place value, then the
// four operations, then the ideas that let a learner describe the world and a
// computer. It is a starting point, not a claim that the path is a complete
// education: the gaps at the end are part of the route, not a footnote.
// ─────────────────────────────────────────────────────────────────────────────

export interface BeginnerStep {
  /** A real concept id. The lesson must be public and authored. */
  readonly conceptId: string;
  /** Why this idea follows the one before it, in language a beginner can use.
   *  Kept short on screen; the lessons carry the teaching. */
  readonly why: string;
  /** A coarse label for orientation, never a school year or qualification. */
  readonly strand: "number" | "reasoning" | "world" | "code";
}

export interface BeginnerPathway {
  readonly version: 1;
  readonly id: string;
  readonly title: string;
  readonly lead: string;
  readonly steps: readonly BeginnerStep[];
  /** Content this route would need and does not have. These are not planned
   *  features dressed as lessons; they are the honest edge of the product. */
  readonly notYetTaught: readonly string[];
  /** What a learner needs in order to use the route at all. */
  readonly access: readonly string[];
}

export const BEGINNER_PATHWAY: BeginnerPathway = {
  version: 1,
  id: "foundations",
  title: "Start from the beginning",
  lead:
    "One route through the first ideas, in order. You do not need an account, a course, a qualification or a subject choice. Each step is a full authored lesson with an example, practice and a marked question.",
  steps: [
    {
      conceptId: "place-value",
      strand: "number",
      why: "A number is not one mark: each position tells you how much it is worth. Everything else in arithmetic depends on this.",
    },
    {
      conceptId: "addition",
      strand: "number",
      why: "Putting amounts together, first with objects and then with digits.",
    },
    {
      conceptId: "subtraction",
      strand: "number",
      why: "Taking away and finding the difference, including when the answer crosses zero.",
    },
    {
      conceptId: "multiplication",
      strand: "number",
      why: "Equal groups and arrays: a faster way to add the same amount repeatedly.",
    },
    {
      conceptId: "division",
      strand: "number",
      why: "Sharing and grouping, the inverse of multiplication.",
    },
    {
      conceptId: "order-ops",
      strand: "reasoning",
      why: "When a calculation has several operations, the order changes the answer. This is the rule that keeps it from being a guess.",
    },
    {
      conceptId: "fractions",
      strand: "number",
      why: "Parts of a whole, and why the same fraction can look different.",
    },
    {
      conceptId: "decimals",
      strand: "number",
      why: "Another way to write parts of a whole, using place value to the right of the point.",
    },
    {
      conceptId: "percentages",
      strand: "reasoning",
      why: "Comparing parts out of one hundred: the form shops, statistics and everyday decisions use.",
    },
    {
      conceptId: "ratio",
      strand: "reasoning",
      why: "Comparing two amounts by division, and keeping the comparison true when both change.",
    },
    {
      conceptId: "averages",
      strand: "reasoning",
      why: "One number for a set of measurements, plus the question of whether that number is representative.",
    },
    {
      conceptId: "forces-basics",
      strand: "world",
      why: "A first scientific model: pushes and pulls, balanced and unbalanced, and what they change.",
    },
    {
      conceptId: "atoms-elements",
      strand: "world",
      why: "The smallest pieces that make up matter, and why different elements behave differently.",
    },
    {
      conceptId: "cells",
      strand: "world",
      why: "The smallest living unit, seen through the same habit of observation and scale.",
    },
    {
      conceptId: "what-is-code",
      strand: "code",
      why: "A precise set of instructions, and why order and exactness matter.",
    },
    {
      conceptId: "variables",
      strand: "code",
      why: "Names for stored values, so a program can remember something and use it later.",
    },
    {
      conceptId: "conditionals",
      strand: "code",
      why: "Making a program choose, using a test whose answer is true or false.",
    },
    {
      conceptId: "loops",
      strand: "code",
      why: "Repeating an instruction without writing it out again, and knowing when to stop.",
    },
  ],
  notYetTaught: [
    "Reading and writing: OpenMind has no phonics, decoding, vocabulary or writing lessons. This route cannot teach someone to read in any language, and it does not pretend that a mathematics lesson does.",
    "Counting and one-to-one correspondence below place value: the lowest authored concept is place value. A learner who cannot yet count a small group of objects reliably needs a teacher or another resource before step 1.",
    "Translated teaching: full lesson text exists in English and 11 other languages (Spanish, French, Portuguese, Swahili, Arabic, Hindi, Bengali, Hausa, Amharic, Indonesian and Vietnamese). Those translations are machine drafts and no teacher has reviewed them. Recorded lesson audio exists in English and in 8 of those languages: Spanish, French, Portuguese, Swahili, Arabic, Hindi, Bengali and Hausa. Amharic, Indonesian and Vietnamese read on screen only.",
    "Validated teaching: no lesson on this path has been reviewed by a named subject teacher, tested with learners, or shown to improve an outcome.",
  ],
  access: [
    "No account, qualification, diagnostic or subject choice is needed to read any step.",
    "A marked question works without an account and keeps its record on this device's anonymous profile, or on your account when you are signed in.",
    "Marked work can be brought into an account at sign-up; reading checkmarks stay on this device.",
    "Controls are reachable by keyboard and labelled, and diagrams carry text alternatives. No screen-reader audit has been run. Lessons exist in English and 11 other languages as machine drafts, and 8 of those languages also have recorded lesson audio; Amharic, Indonesian and Vietnamese read on screen only. Diagrams are used as well as text.",
  ],
};

export function beginnerStep(conceptId: string): BeginnerStep | null {
  return BEGINNER_PATHWAY.steps.find((step) => step.conceptId === conceptId) ?? null;
}

/** The first step whose concept is not in `completed`. A completed set is only
 *  a reading aid; it is not a mastery claim. */
export function nextBeginnerStep(completed: Iterable<string>): BeginnerStep | null {
  const done = new Set(completed);
  return BEGINNER_PATHWAY.steps.find((step) => !done.has(step.conceptId)) ?? null;
}

export function beginnerPathProgress(completed: Iterable<string>): { done: number; total: number } {
  const done = new Set(completed);
  return {
    done: BEGINNER_PATHWAY.steps.filter((step) => done.has(step.conceptId)).length,
    total: BEGINNER_PATHWAY.steps.length,
  };
}
