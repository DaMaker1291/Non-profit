// ─────────────────────────────────────────────────────────────────────────────
// WHICH LESSONS HAVE A PUBLIC DOOR.
//
// The registry in `lib/lesson-plans.ts` holds two different things under one
// shape: the lessons an author wrote for this concept, and the supplemental
// plans composed from the genome note (marked `provenance: "supplemental"`, and
// never presented as reviewed teaching).
//
// The public door used to be drawn by PLAN provenance, which meant only the 24
// concepts with a hand-written plan appeared at `/concepts`. The authored
// lesson table is wider: all 136 concepts have a complete `openmind.lesson/1.0`
// lesson. A learner who wanted any of the other 112 ideas could get a challenge
// question but no teaching, with no account and no course. That is the gap this
// module closes: the public door is drawn by the AUTHORED LESSON, which is the
// thing the claim "there is a lesson here" is actually made of.
//
// This is deliberately a separate module from `lib/lesson-plans.ts`: the hub,
// the concept route, the sitemap and the path links all need the same answer,
// and several copies of the rule are how surfaces come to disagree about what
// is published. It is server-only because `AUTHORED_LESSONS` is the content
// registry; no client route imports it.
// ─────────────────────────────────────────────────────────────────────────────

import { CONCEPTS, bySubject, getConcept } from "./genome";
import { BEGINNER_PATHWAY } from "./beginner-pathway";
import { AUTHORED_LESSONS } from "./lessons/authored";
import type { Concept } from "./types";

/** Every concept id with an authored lesson, sorted so the sitemap and the
 *  static route list emit the same order on every build. */
export const PUBLIC_LESSON_IDS: readonly string[] = [...new Set(
  AUTHORED_LESSONS
    .map((lesson) => lesson.conceptId)
    // A lesson for a concept that is not in the genome would render for nobody;
    // the suite already refuses one, and the route must not 500 on it first.
    .filter((id) => CONCEPTS.some((concept) => concept.id === id)),
)].sort();

const PUBLIC_SET = new Set(PUBLIC_LESSON_IDS);

export function hasPublicLesson(conceptId: string): boolean {
  return PUBLIC_SET.has(conceptId);
}

/** The concepts with a public lesson, in GENOME ORDER — the order the subject
 *  pages already teach in. The hub uses this as its reading order, so the list
 *  is a path rather than an alphabetical index. */
export function publicLessons(): Concept[] {
  return CONCEPTS.filter((concept) => PUBLIC_SET.has(concept.id));
}

/** The lessons of one subject, in the genome's teaching order. */
export function publicLessonsFor(subject: Concept["subject"]): Concept[] {
  return bySubject(subject).filter((concept) => PUBLIC_SET.has(concept.id));
}

export interface PublicLessonPath {
  /** The previous idea in this subject, or null at the start. */
  previous: Concept | null;
  /** The next idea in this subject, or null at the end. */
  next: Concept | null;
  /** Zero-based position in the subject's public path. */
  index: number;
  total: number;
  subject: Concept["subject"];
  /** TRUE when `previous`/`next` follow the beginner route rather than the
   *  subject's genome order. A route lesson must not send the learner somewhere
   *  the route itself does not go. */
  route: boolean;
}

/**
 * Where one public lesson sits in its subject's path.
 *
 * The order is the genome's own order, not an alphabetical one: it is the order
 * the authored lessons were written against, and it is already what the subject
 * list and the learning map show. A concept with no public lesson returns null;
 * the page has already refused it.
 */
export function publicLessonPath(conceptId: string): PublicLessonPath | null {
  const concept = getConcept(conceptId);
  if (!concept || !PUBLIC_SET.has(conceptId)) return null;

  // A route step follows the route. The subject's genome order is the right
  // previous/next for a lesson outside the route, but inside it the route is the
  // promise the learner was made — sending averages → data-charts while /start
  // says averages → forces-basics is two recommendations from one product.
  const routeIndex = BEGINNER_PATHWAY.steps.findIndex((step) => step.conceptId === conceptId);
  if (routeIndex >= 0) {
    const at = (index: number) => {
      const id = BEGINNER_PATHWAY.steps[index]?.conceptId;
      return id ? getConcept(id) ?? null : null;
    };
    return {
      previous: at(routeIndex - 1),
      next: at(routeIndex + 1),
      index: routeIndex,
      total: BEGINNER_PATHWAY.steps.length,
      subject: concept.subject,
      route: true,
    };
  }

  const path = publicLessonsFor(concept.subject);
  const index = path.findIndex((entry) => entry.id === conceptId);
  if (index < 0) return null;
  return {
    previous: index > 0 ? path[index - 1] : null,
    next: index < path.length - 1 ? path[index + 1] : null,
    index,
    total: path.length,
    subject: concept.subject,
    route: false,
  };
}
