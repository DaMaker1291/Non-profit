import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { FrenchFeedbackPair } from "./assessment-feedback-1";
import { FR_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { FR_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { FR_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: French item feedback for the end-check short-answer items. */
export const FR_ASSESSMENT_FEEDBACK: Record<string, FrenchFeedbackPair> = {
  ...FR_ASSESSMENT_FEEDBACK_1,
  ...FR_ASSESSMENT_FEEDBACK_2,
  ...FR_ASSESSMENT_FEEDBACK_3,
};

export function applyFrenchAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = FR_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
