import { ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";
import { ASSESSMENT_FEEDBACK_4 } from "./assessment-feedback-4";
import { ASSESSMENT_FEEDBACK_5 } from "./assessment-feedback-5";
import { ASSESSMENT_FEEDBACK_6 } from "./assessment-feedback-6";
import { ASSESSMENT_FEEDBACK_7 } from "./assessment-feedback-7";
import { ASSESSMENT_FEEDBACK_8 } from "./assessment-feedback-8";
import { ASSESSMENT_FEEDBACK_9 } from "./assessment-feedback-9";
import { ASSESSMENT_FEEDBACK_10 } from "./assessment-feedback-10";
import { ASSESSMENT_FEEDBACK_11 } from "./assessment-feedback-11";
import { ASSESSMENT_FEEDBACK_12 } from "./assessment-feedback-12";
import { ASSESSMENT_FEEDBACK_13 } from "./assessment-feedback-13";
import { ASSESSMENT_FEEDBACK_14 } from "./assessment-feedback-14";
import { ASSESSMENT_FEEDBACK_15 } from "./assessment-feedback-15";
import { ASSESSMENT_FEEDBACK_16 } from "./assessment-feedback-16";

/** [why this is right, why this is not yet right] for a marked short-answer item. */
export type FeedbackPair = readonly [correct: string, incorrect: string];

/** Item-level feedback keyed by `<conceptId>:<itemId>`.
 *
 *  Round 12: the remaining short-answer end-check items each get a specific
 *  reason for a right answer and for the common wrong move. The overlay is
 *  applied in index.ts only where the item has no feedback of its own, so ids,
 *  answers and marks are untouched and round-11 feedback is never replaced. */
export const ASSESSMENT_FEEDBACK: Readonly<Record<string, FeedbackPair>> = {
  ...ASSESSMENT_FEEDBACK_1,
  ...ASSESSMENT_FEEDBACK_2,
  ...ASSESSMENT_FEEDBACK_3,
  ...ASSESSMENT_FEEDBACK_4,
  ...ASSESSMENT_FEEDBACK_5,
  ...ASSESSMENT_FEEDBACK_6,
  ...ASSESSMENT_FEEDBACK_7,
  ...ASSESSMENT_FEEDBACK_8,
  ...ASSESSMENT_FEEDBACK_9,
  ...ASSESSMENT_FEEDBACK_10,
  ...ASSESSMENT_FEEDBACK_11,
  ...ASSESSMENT_FEEDBACK_12,
  ...ASSESSMENT_FEEDBACK_13,
  ...ASSESSMENT_FEEDBACK_14,
  ...ASSESSMENT_FEEDBACK_15,
  ...ASSESSMENT_FEEDBACK_16,
};
