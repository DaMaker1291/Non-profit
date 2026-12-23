import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { HindiFeedbackPair } from "./assessment-feedback-1";
import { HI_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { HI_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { HI_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";

/** Round 14: Hindi item feedback for the end-check short-answer items. */
export const HI_ASSESSMENT_FEEDBACK: Record<string, HindiFeedbackPair> = {
  ...HI_ASSESSMENT_FEEDBACK_1,
  ...HI_ASSESSMENT_FEEDBACK_2,
  ...HI_ASSESSMENT_FEEDBACK_3,
};

export function applyHindiAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = HI_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
