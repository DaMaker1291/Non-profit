import type { AuthoredLesson, AssessmentItem } from "../../../lesson-contract";
import type { SpanishFeedbackPair } from "./assessment-feedback-1";
import { ES_ASSESSMENT_FEEDBACK_1 } from "./assessment-feedback-1";
import { ES_ASSESSMENT_FEEDBACK_2 } from "./assessment-feedback-2";
import { ES_ASSESSMENT_FEEDBACK_3 } from "./assessment-feedback-3";
import { ES_ASSESSMENT_FEEDBACK_4 } from "./assessment-feedback-4";
import { ES_ASSESSMENT_FEEDBACK_5 } from "./assessment-feedback-5";
import { ES_ASSESSMENT_FEEDBACK_6 } from "./assessment-feedback-6";

/** Round 13: Spanish item feedback for the end-check short-answer items.
 *  Keyed `conceptId:itemId`; attached to every Spanish lesson loaded through
 *  the Spanish module (public page, plain HTML, API, print, catalogue),
 *  anywhere an item has no feedback of its own. */
export const ES_ASSESSMENT_FEEDBACK: Record<string, SpanishFeedbackPair> = {
  ...ES_ASSESSMENT_FEEDBACK_1,
  ...ES_ASSESSMENT_FEEDBACK_2,
  ...ES_ASSESSMENT_FEEDBACK_3,
  ...ES_ASSESSMENT_FEEDBACK_4,
  ...ES_ASSESSMENT_FEEDBACK_5,
  ...ES_ASSESSMENT_FEEDBACK_6,
};

export function applySpanishAssessmentFeedback(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    assessment: lesson.assessment.map((item: AssessmentItem) => {
      if (item.feedback) return item;
      const pair = ES_ASSESSMENT_FEEDBACK[`${lesson.conceptId}:${item.id}`];
      return pair ? { ...item, feedback: { correct: pair[0], incorrect: pair[1] } } : item;
    }),
  };
}
