import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { VIETNAMESE_TAUGHT_01 } from "./taught-01";
import { VIETNAMESE_TAUGHT_02 } from "./taught-02";
import { VIETNAMESE_TAUGHT_03 } from "./taught-03";
import { VIETNAMESE_TAUGHT_04 } from "./taught-04";
import { VIETNAMESE_TAUGHT_05 } from "./taught-05";
import { VIETNAMESE_TAUGHT_06 } from "./taught-06";
import { VIETNAMESE_TAUGHT_07 } from "./taught-07";
import { VIETNAMESE_TAUGHT_08 } from "./taught-08";
import { VIETNAMESE_TAUGHT_09 } from "./taught-09";
import { VIETNAMESE_TAUGHT_10 } from "./taught-10";
import { VIETNAMESE_TAUGHT_11 } from "./taught-11";
import { VIETNAMESE_TAUGHT_12 } from "./taught-12";

/** The Vietnamese taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base Vietnamese draft keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields.
 *  Vietnamese reads left to right, so no isolate wrapping is used. */
export const VIETNAMESE_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...VIETNAMESE_TAUGHT_01,
  ...VIETNAMESE_TAUGHT_02,
  ...VIETNAMESE_TAUGHT_03,
  ...VIETNAMESE_TAUGHT_04,
  ...VIETNAMESE_TAUGHT_05,
  ...VIETNAMESE_TAUGHT_06,
  ...VIETNAMESE_TAUGHT_07,
  ...VIETNAMESE_TAUGHT_08,
  ...VIETNAMESE_TAUGHT_09,
  ...VIETNAMESE_TAUGHT_10,
  ...VIETNAMESE_TAUGHT_11,
  ...VIETNAMESE_TAUGHT_12,
};

export function applyVietnameseTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = VIETNAMESE_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Vietnamese taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
