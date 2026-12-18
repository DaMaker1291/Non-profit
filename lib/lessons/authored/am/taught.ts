import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { AMHARIC_TAUGHT_01 } from "./taught-01";
import { AMHARIC_TAUGHT_02 } from "./taught-02";
import { AMHARIC_TAUGHT_03 } from "./taught-03";
import { AMHARIC_TAUGHT_04 } from "./taught-04";
import { AMHARIC_TAUGHT_05 } from "./taught-05";
import { AMHARIC_TAUGHT_06 } from "./taught-06";
import { AMHARIC_TAUGHT_07 } from "./taught-07";
import { AMHARIC_TAUGHT_08 } from "./taught-08";
import { AMHARIC_TAUGHT_09 } from "./taught-09";
import { AMHARIC_TAUGHT_10 } from "./taught-10";
import { AMHARIC_TAUGHT_11 } from "./taught-11";
import { AMHARIC_TAUGHT_12 } from "./taught-12";

/** The Amharic taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base Amharic lesson keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields.
 *  Amharic reads left to right, so no isolate wrapping is used. */
export const HAUSA_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...AMHARIC_TAUGHT_01,
  ...AMHARIC_TAUGHT_02,
  ...AMHARIC_TAUGHT_03,
  ...AMHARIC_TAUGHT_04,
  ...AMHARIC_TAUGHT_05,
  ...AMHARIC_TAUGHT_06,
  ...AMHARIC_TAUGHT_07,
  ...AMHARIC_TAUGHT_08,
  ...AMHARIC_TAUGHT_09,
  ...AMHARIC_TAUGHT_10,
  ...AMHARIC_TAUGHT_11,
  ...AMHARIC_TAUGHT_12,
};

export function applyAmharicTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = HAUSA_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Amharic taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
