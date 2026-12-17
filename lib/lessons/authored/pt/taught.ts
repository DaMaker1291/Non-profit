import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { PORTUGUESE_TAUGHT_01 } from "./taught-01";
import { PORTUGUESE_TAUGHT_02 } from "./taught-02";
import { PORTUGUESE_TAUGHT_03 } from "./taught-03";
import { PORTUGUESE_TAUGHT_04 } from "./taught-04";
import { PORTUGUESE_TAUGHT_05 } from "./taught-05";
import { PORTUGUESE_TAUGHT_06 } from "./taught-06";
import { PORTUGUESE_TAUGHT_07 } from "./taught-07";
import { PORTUGUESE_TAUGHT_08 } from "./taught-08";
import { PORTUGUESE_TAUGHT_09 } from "./taught-09";
import { PORTUGUESE_TAUGHT_10 } from "./taught-10";
import { PORTUGUESE_TAUGHT_11 } from "./taught-11";
import { PORTUGUESE_TAUGHT_12 } from "./taught-12";

/** The Portuguese taught path, one entry per draft lesson. Each entry mirrors
 *  the English taught path: a hook, a why, one question-first idea per
 *  explanation section, and a recap. The base Portuguese lesson keeps its
 *  reading, worked examples, practice and assessment; this overlay adds the
 *  taught fields. */
export const PORTUGUESE_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...PORTUGUESE_TAUGHT_01,
  ...PORTUGUESE_TAUGHT_02,
  ...PORTUGUESE_TAUGHT_03,
  ...PORTUGUESE_TAUGHT_04,
  ...PORTUGUESE_TAUGHT_05,
  ...PORTUGUESE_TAUGHT_06,
  ...PORTUGUESE_TAUGHT_07,
  ...PORTUGUESE_TAUGHT_08,
  ...PORTUGUESE_TAUGHT_09,
  ...PORTUGUESE_TAUGHT_10,
  ...PORTUGUESE_TAUGHT_11,
  ...PORTUGUESE_TAUGHT_12,
};

export function applyPortugueseTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = PORTUGUESE_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Portuguese taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
    );
  }
  return {
    ...lesson,
    introduction: { hook: taught.hook, why: taught.why },
    explanation: lesson.explanation.map((original, index) => {
      const section = taught.sections[index];
      if (!section) return original;
      const { heading, ...taughtIdea } = section;
      return { ...original, heading, taught: taughtIdea };
    }),
    summary: taught.summary ?? lesson.summary,
  };
}
