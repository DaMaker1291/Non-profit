import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { ArabicFeedbackPair } from "./assessment-feedback-1";
import { AR_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { AR_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { AR_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Arabic item feedback for the end-check short-answer items. */
export const AR_ASSESSMENT_FEEDBACK: Record<string, ArabicFeedbackPair> = {
  ...AR_ASSESSMENT_FEEDBACK_1,
  ...AR_ASSESSMENT_FEEDBACK_2,
  ...AR_ASSESSMENT_FEEDBACK_3,
};

export function applyArabicAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = AR_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
