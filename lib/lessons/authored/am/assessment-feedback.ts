import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { AmharicFeedbackPair } from "./assessment-feedback-1";
import { AM_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { AM_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { AM_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Amharic item feedback for the end-check short-answer items. */
export const AM_ASSESSMENT_FEEDBACK: Record<string, AmharicFeedbackPair> = {
  ...AM_ASSESSMENT_FEEDBACK_1,
  ...AM_ASSESSMENT_FEEDBACK_2,
  ...AM_ASSESSMENT_FEEDBACK_3,
};

export function applyAmharicAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = AM_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
