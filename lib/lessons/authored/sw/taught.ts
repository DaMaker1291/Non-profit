import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { SWAHILI_TAUGHT_01 } from "./taught-01";
import { SWAHILI_TAUGHT_02 } from "./taught-02";
import { SWAHILI_TAUGHT_03 } from "./taught-03";
import { SWAHILI_TAUGHT_04 } from "./taught-04";
import { SWAHILI_TAUGHT_05 } from "./taught-05";
import { SWAHILI_TAUGHT_06 } from "./taught-06";
import { SWAHILI_TAUGHT_07 } from "./taught-07";
import { SWAHILI_TAUGHT_08 } from "./taught-08";
import { SWAHILI_TAUGHT_09 } from "./taught-09";
import { SWAHILI_TAUGHT_10 } from "./taught-10";
import { SWAHILI_TAUGHT_11 } from "./taught-11";
import { SWAHILI_TAUGHT_12 } from "./taught-12";

/** The Swahili taught path, one entry per draft lesson. Each entry mirrors
 *  the English taught path: a hook, a why, one question-first idea per
 *  explanation section, and a recap. The base Swahili lesson keeps its
 *  reading, worked examples, practice and assessment; this overlay adds the
 *  taught fields. */
export const SWAHILI_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...SWAHILI_TAUGHT_01,
  ...SWAHILI_TAUGHT_02,
  ...SWAHILI_TAUGHT_03,
  ...SWAHILI_TAUGHT_04,
  ...SWAHILI_TAUGHT_05,
  ...SWAHILI_TAUGHT_06,
  ...SWAHILI_TAUGHT_07,
  ...SWAHILI_TAUGHT_08,
  ...SWAHILI_TAUGHT_09,
  ...SWAHILI_TAUGHT_10,
  ...SWAHILI_TAUGHT_11,
  ...SWAHILI_TAUGHT_12,
};

export function applySwahiliTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = SWAHILI_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Swahili taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
