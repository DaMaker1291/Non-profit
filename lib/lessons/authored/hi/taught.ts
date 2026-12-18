import type { AuthoredLesson } from "../../../lesson-contract";
import type { TaughtLesson } from "../taught";
import { HINDI_TAUGHT_01 } from "./taught-01";
import { HINDI_TAUGHT_02 } from "./taught-02";
import { HINDI_TAUGHT_03 } from "./taught-03";
import { HINDI_TAUGHT_04 } from "./taught-04";
import { HINDI_TAUGHT_05 } from "./taught-05";
import { HINDI_TAUGHT_06 } from "./taught-06";
import { HINDI_TAUGHT_07 } from "./taught-07";
import { HINDI_TAUGHT_08 } from "./taught-08";
import { HINDI_TAUGHT_09 } from "./taught-09";
import { HINDI_TAUGHT_10 } from "./taught-10";
import { HINDI_TAUGHT_11 } from "./taught-11";
import { HINDI_TAUGHT_12 } from "./taught-12";

/** The Hindi taught path, one entry per draft lesson. Each entry mirrors
 *  the English taught path: a hook, a why, one question-first idea per
 *  explanation section, and a recap. The base Hindi lesson keeps its
 *  reading, worked examples, practice and assessment; this overlay adds the
 *  taught fields. Hindi reads left to right, so no isolate wrapping is used. */
export const HINDI_TAUGHT: Readonly<Record<string, TaughtLesson>> = {
  ...HINDI_TAUGHT_01,
  ...HINDI_TAUGHT_02,
  ...HINDI_TAUGHT_03,
  ...HINDI_TAUGHT_04,
  ...HINDI_TAUGHT_05,
  ...HINDI_TAUGHT_06,
  ...HINDI_TAUGHT_07,
  ...HINDI_TAUGHT_08,
  ...HINDI_TAUGHT_09,
  ...HINDI_TAUGHT_10,
  ...HINDI_TAUGHT_11,
  ...HINDI_TAUGHT_12,
};

export function applyHindiTaughtPath(lesson: AuthoredLesson): AuthoredLesson {
  const taught = HINDI_TAUGHT[lesson.conceptId];
  if (!taught) return lesson;
  if (taught.sections.length !== lesson.explanation.length) {
    throw new Error(
      `Hindi taught path for ${lesson.conceptId} has ${taught.sections.length} sections but the lesson has ${lesson.explanation.length}`,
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
