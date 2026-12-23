import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { HausaFeedbackPair } from "./assessment-feedback-1";
import { HA_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { HA_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { HA_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Hausa item feedback for the end-check short-answer items. */
export const HA_ASSESSMENT_FEEDBACK: Record<string, HausaFeedbackPair> = {
  ...HA_ASSESSMENT_FEEDBACK_1,
  ...HA_ASSESSMENT_FEEDBACK_2,
  ...HA_ASSESSMENT_FEEDBACK_3,
};

export function applyHausaAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = HA_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
