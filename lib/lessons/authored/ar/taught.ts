import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { ARABIC_TAUGHT_01 } from "./taught-01";
import { ARABIC_TAUGHT_02 } from "./taught-02";
import { ARABIC_TAUGHT_03 } from "./taught-03";
import { ARABIC_TAUGHT_04 } from "./taught-04";
import { ARABIC_TAUGHT_05 } from "./taught-05";
import { ARABIC_TAUGHT_06 } from "./taught-06";
import { ARABIC_TAUGHT_07 } from "./taught-07";
import { ARABIC_TAUGHT_08 } from "./taught-08";
import { ARABIC_TAUGHT_09 } from "./taught-09";
import { ARABIC_TAUGHT_10 } from "./taught-10";
import { ARABIC_TAUGHT_11 } from "./taught-11";
import { ARABIC_TAUGHT_12 } from "./taught-12";

/** The Arabic taught path, one entry per draft lesson. Each entry mirrors
 *  the English taught path: a hook, a why, one question-first idea per
 *  explanation section, and a recap. The base Arabic lesson keeps its
 *  reading, worked examples, practice and assessment; this overlay adds the
 *  taught fields. The whole lesson is wrapped with right-to-left isolates
 *  afterwards, so display strings stay readable while IDs and accepted
 *  answers are unchanged. */
export const ARABIC_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...ARABIC_TAUGHT_01,
  ...ARABIC_TAUGHT_02,
  ...ARABIC_TAUGHT_03,
  ...ARABIC_TAUGHT_04,
  ...ARABIC_TAUGHT_05,
  ...ARABIC_TAUGHT_06,
  ...ARABIC_TAUGHT_07,
  ...ARABIC_TAUGHT_08,
  ...ARABIC_TAUGHT_09,
  ...ARABIC_TAUGHT_10,
  ...ARABIC_TAUGHT_11,
  ...ARABIC_TAUGHT_12,
};

export function applyArabicTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = ARABIC_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Arabic taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
