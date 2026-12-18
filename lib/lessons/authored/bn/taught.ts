import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { BENGALI_TAUGHT_01 } from "./taught-01";
import { BENGALI_TAUGHT_02 } from "./taught-02";
import { BENGALI_TAUGHT_03 } from "./taught-03";
import { BENGALI_TAUGHT_04 } from "./taught-04";
import { BENGALI_TAUGHT_05 } from "./taught-05";
import { BENGALI_TAUGHT_06 } from "./taught-06";
import { BENGALI_TAUGHT_07 } from "./taught-07";
import { BENGALI_TAUGHT_08 } from "./taught-08";
import { BENGALI_TAUGHT_09 } from "./taught-09";
import { BENGALI_TAUGHT_10 } from "./taught-10";
import { BENGALI_TAUGHT_11 } from "./taught-11";
import { BENGALI_TAUGHT_12 } from "./taught-12";

/** The Bengali taught path, one entry per draft lesson. Each entry mirrors the
 *  English taught path: a hook, a why, one question-first idea per explanation
 *  section, and a recap. The base Bengali lesson keeps its reading, worked
 *  examples, practice and assessment; this overlay adds the taught fields.
 *  Bengali reads left to right, so no isolate wrapping is used. */
export const BENGALI_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...BENGALI_TAUGHT_01,
  ...BENGALI_TAUGHT_02,
  ...BENGALI_TAUGHT_03,
  ...BENGALI_TAUGHT_04,
  ...BENGALI_TAUGHT_05,
  ...BENGALI_TAUGHT_06,
  ...BENGALI_TAUGHT_07,
  ...BENGALI_TAUGHT_08,
  ...BENGALI_TAUGHT_09,
  ...BENGALI_TAUGHT_10,
  ...BENGALI_TAUGHT_11,
  ...BENGALI_TAUGHT_12,
};

export function applyBengaliTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = BENGALI_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Bengali taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
