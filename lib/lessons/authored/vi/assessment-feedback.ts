import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { VietnameseFeedbackPair } from "./assessment-feedback-1";
import { VI_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { VI_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { VI_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Vietnamese item feedback for the end-check short-answer items. */
export const VI_ASSESSMENT_FEEDBACK: Record<string, VietnameseFeedbackPair> = {
  ...VI_ASSESSMENT_FEEDBACK_1,
  ...VI_ASSESSMENT_FEEDBACK_2,
  ...VI_ASSESSMENT_FEEDBACK_3,
};

export function applyVietnameseAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = VI_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
