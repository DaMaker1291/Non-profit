// ─────────────────────────────────────────────────────────────────────────────
// THE LEVEL-MATCHED ROUTE — existing public lessons chosen by the stage they
// already carry, not new content and not the easiest lesson by default.
//
// The original beginner route remains untouched for Skip and "just browsing".
// For a declared year band this picks the public lessons at the band's entry
// stage for every subject in genome order. If a subject has no lesson at that
// stage, it says so and uses that subject's nearest existing stage instead of
// silently falling back to the easiest lesson.
// ─────────────────────────────────────────────────────────────────────────────

import { authoredLessonFor } from "./lessons/authored";
import { lessonScope } from "./lesson-timing";
import { gradableAssessmentRefs } from "./lesson-assessment";
import { publicLessonsFor } from "./public-lessons";
import {
  START_STAGE_LABELS,
  type StartBand,
  type StartLevelRoute,
  type StartRouteRow,
} from "./start-level";
import type { Concept, SubjectId } from "./types";

export const START_ROUTE_SUBJECTS: readonly SubjectId[] = [
  "maths",
  "physics",
  "chemistry",
  "biology",
  "computing",
];

export const START_ROUTE_SUBJECT_LABELS: Record<SubjectId, string> = {
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  computing: "Computing",
};

/** Up to three opening lessons per subject at the band's level. This keeps the
 *  first route screen short without inventing a new curriculum: every row is a
 *  real public authored lesson, in the genome's own teaching order. */
export const START_ROUTE_LESSONS_PER_SUBJECT = 3;

function buildRow(concept: Concept): StartRouteRow | null {
  const lesson = authoredLessonFor(concept.id);
  if (!lesson) return null;
  const buildsOn = concept.prereqs
    .map((id) => publicLessonsFor(concept.subject).find((entry) => entry.id === id)?.title)
    .filter((title): title is string => Boolean(title));
  return {
    conceptId: concept.id,
    title: concept.title,
    blurb: `At ${START_STAGE_LABELS[concept.stage]} level.`,
    strand: concept.subject,
    why: concept.blurb,
    minutes: lessonScope(lesson).minutes,
    buildsOn,
    assessmentItems: gradableAssessmentRefs(lesson),
  };
}

export function levelRouteForBand(band: StartBand): StartLevelRoute {
  if (band.stage === null || band.id === "browse") return { rows: [], notes: [] };
  const rows: StartRouteRow[] = [];
  const notes: string[] = [];

  for (const subject of START_ROUTE_SUBJECTS) {
    const subjectLabel = START_ROUTE_SUBJECT_LABELS[subject];
    const pool = publicLessonsFor(subject);
    if (pool.length === 0) {
      notes.push(`No ${subjectLabel} lesson exists yet at any level.`);
      continue;
    }
    let atStage = pool.filter((concept) => concept.stage === band.stage);
    let usedStage = band.stage;
    if (atStage.length === 0) {
      const nearest = [...pool].sort((a, b) =>
        Math.abs(a.stage - band.stage!) - Math.abs(b.stage - band.stage!) ||
        a.stage - b.stage,
      )[0];
      usedStage = nearest.stage;
      atStage = pool.filter((concept) => concept.stage === usedStage);
      notes.push(
        `${subjectLabel} has no lesson at ${band.label} level yet. Nearest level: ` +
        `${START_STAGE_LABELS[usedStage]} — showing those lessons instead.`,
      );
    }
    for (const concept of atStage.slice(0, START_ROUTE_LESSONS_PER_SUBJECT)) {
      const row = buildRow(concept);
      if (row) rows.push(row);
    }
  }

  return { rows, notes };
}
