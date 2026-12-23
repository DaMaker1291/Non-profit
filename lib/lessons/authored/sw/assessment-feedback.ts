import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { SwahiliFeedbackPair } from "./assessment-feedback-1";
import { SW_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { SW_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { SW_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Swahili item feedback for the end-check short-answer items. */
export const SW_ASSESSMENT_FEEDBACK: Record<string, SwahiliFeedbackPair> = {
  ...SW_ASSESSMENT_FEEDBACK_1,
  ...SW_ASSESSMENT_FEEDBACK_2,
  ...SW_ASSESSMENT_FEEDBACK_3,
};

export function applySwahiliAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = SW_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
