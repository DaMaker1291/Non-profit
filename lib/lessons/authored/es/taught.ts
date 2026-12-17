import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { SPANISH_TAUGHT_01 } from "./taught-01";
import { SPANISH_TAUGHT_02 } from "./taught-02";
import { SPANISH_TAUGHT_03 } from "./taught-03";
import { SPANISH_TAUGHT_04 } from "./taught-04";
import { SPANISH_TAUGHT_05 } from "./taught-05";
import { SPANISH_TAUGHT_06 } from "./taught-06";
import { SPANISH_TAUGHT_07 } from "./taught-07";
import { SPANISH_TAUGHT_08 } from "./taught-08";
import { SPANISH_TAUGHT_09 } from "./taught-09";
import { SPANISH_TAUGHT_10 } from "./taught-10";
import { SPANISH_TAUGHT_11 } from "./taught-11";
import { SPANISH_TAUGHT_12 } from "./taught-12";

/** The Spanish taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base Spanish lesson keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields. */
export const SPANISH_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...SPANISH_TAUGHT_01,
  ...SPANISH_TAUGHT_02,
  ...SPANISH_TAUGHT_03,
  ...SPANISH_TAUGHT_04,
  ...SPANISH_TAUGHT_05,
  ...SPANISH_TAUGHT_06,
  ...SPANISH_TAUGHT_07,
  ...SPANISH_TAUGHT_08,
  ...SPANISH_TAUGHT_09,
  ...SPANISH_TAUGHT_10,
  ...SPANISH_TAUGHT_11,
  ...SPANISH_TAUGHT_12,
};

export function applySpanishTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = SPANISH_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Spanish taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
