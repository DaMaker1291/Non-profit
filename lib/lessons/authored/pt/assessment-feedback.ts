import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { PortugueseFeedbackPair } from "./assessment-feedback-1";
import { PT_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { PT_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { PT_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Portuguese item feedback for the end-check short-answer items. */
export const PT_ASSESSMENT_FEEDBACK: Record<string, PortugueseFeedbackPair> = {
  ...PT_ASSESSMENT_FEEDBACK_1,
  ...PT_ASSESSMENT_FEEDBACK_2,
  ...PT_ASSESSMENT_FEEDBACK_3,
};

export function applyPortugueseAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = PT_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
