import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { INDONESIAN_TAUGHT_01 } from "./taught-01";
import { INDONESIAN_TAUGHT_02 } from "./taught-02";
import { INDONESIAN_TAUGHT_03 } from "./taught-03";
import { INDONESIAN_TAUGHT_04 } from "./taught-04";
import { INDONESIAN_TAUGHT_05 } from "./taught-05";
import { INDONESIAN_TAUGHT_06 } from "./taught-06";
import { INDONESIAN_TAUGHT_07 } from "./taught-07";
import { INDONESIAN_TAUGHT_08 } from "./taught-08";
import { INDONESIAN_TAUGHT_09 } from "./taught-09";
import { INDONESIAN_TAUGHT_10 } from "./taught-10";
import { INDONESIAN_TAUGHT_11 } from "./taught-11";
import { INDONESIAN_TAUGHT_12 } from "./taught-12";

/** The Indonesian taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base Amharic lesson keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields.
 *  Indonesian reads left to right, so no isolate wrapping is used. */
export const INDONESIAN_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...INDONESIAN_TAUGHT_01,
  ...INDONESIAN_TAUGHT_02,
  ...INDONESIAN_TAUGHT_03,
  ...INDONESIAN_TAUGHT_04,
  ...INDONESIAN_TAUGHT_05,
  ...INDONESIAN_TAUGHT_06,
  ...INDONESIAN_TAUGHT_07,
  ...INDONESIAN_TAUGHT_08,
  ...INDONESIAN_TAUGHT_09,
  ...INDONESIAN_TAUGHT_10,
  ...INDONESIAN_TAUGHT_11,
  ...INDONESIAN_TAUGHT_12,
};

export function applyIndonesianTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = INDONESIAN_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Indonesian taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
