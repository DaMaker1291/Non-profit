import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { IndonesianFeedbackPair } from "./assessment-feedback-1";
import { ID_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { ID_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { ID_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Indonesian item feedback for the end-check short-answer items. */
export const ID_ASSESSMENT_FEEDBACK: Record<string, IndonesianFeedbackPair> = {
  ...ID_ASSESSMENT_FEEDBACK_1,
  ...ID_ASSESSMENT_FEEDBACK_2,
  ...ID_ASSESSMENT_FEEDBACK_3,
};

export function applyIndonesianAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = ID_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
