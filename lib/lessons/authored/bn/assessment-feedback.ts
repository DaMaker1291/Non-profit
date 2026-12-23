import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { BengaliFeedbackPair } from "./assessment-feedback-1";
import { BN_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { BN_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { BN_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Bengali item feedback for the end-check short-answer items. */
export const BN_ASSESSMENT_FEEDBACK: Record<string, BengaliFeedbackPair> = {
  ...BN_ASSESSMENT_FEEDBACK_1,
  ...BN_ASSESSMENT_FEEDBACK_2,
  ...BN_ASSESSMENT_FEEDBACK_3,
};

export function applyBengaliAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = BN_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
