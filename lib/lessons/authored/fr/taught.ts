import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { FRENCH_TAUGHT_01 } from "./taught-01";
import { FRENCH_TAUGHT_02 } from "./taught-02";
import { FRENCH_TAUGHT_03 } from "./taught-03";
import { FRENCH_TAUGHT_04 } from "./taught-04";
import { FRENCH_TAUGHT_05 } from "./taught-05";
import { FRENCH_TAUGHT_06 } from "./taught-06";
import { FRENCH_TAUGHT_07 } from "./taught-07";
import { FRENCH_TAUGHT_08 } from "./taught-08";
import { FRENCH_TAUGHT_09 } from "./taught-09";
import { FRENCH_TAUGHT_10 } from "./taught-10";
import { FRENCH_TAUGHT_11 } from "./taught-11";
import { FRENCH_TAUGHT_12 } from "./taught-12";

/** The French taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base French lesson keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields. */
export const FRENCH_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...FRENCH_TAUGHT_01,
  ...FRENCH_TAUGHT_02,
  ...FRENCH_TAUGHT_03,
  ...FRENCH_TAUGHT_04,
  ...FRENCH_TAUGHT_05,
  ...FRENCH_TAUGHT_06,
  ...FRENCH_TAUGHT_07,
  ...FRENCH_TAUGHT_08,
  ...FRENCH_TAUGHT_09,
  ...FRENCH_TAUGHT_10,
  ...FRENCH_TAUGHT_11,
  ...FRENCH_TAUGHT_12,
};

export function applyFrenchTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = FRENCH_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `French taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
