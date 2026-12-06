// ─────────────────────────────────────────────────────────────────────────────
// HAS THIS LEARNER DONE ANY WORK HERE?
//
// One question, asked by the greeting, the subject page, the decision engine's
// `unrecorded` basis and the next-action wrapper. It had TWO implementations
// with different tests — one counted `attempts`, the other also counted an
// independent or transfer attempt — so the same learner could be "new" to the
// subject page and "returning" to the card beside it. They agree today by
// luck, not by construction; this module is the construction.
//
// The fact is the model's own: a concept carries `attempts` only once an answer
// has been folded into it. A profile is NOT work — setup creates one, and a
// learner who has just finished setup has nothing to come back TO.
// ─────────────────────────────────────────────────────────────────────────────

import { getConcept } from "./genome";
import type { ProfileState, SubjectId } from "./types";

type ProgressLike = { attempts?: number; independent?: { asked?: number }; transfer?: { asked?: number } } | undefined;

function worked(p: ProgressLike): boolean {
  return (p?.attempts ?? 0) > 0 ||
    // A projection can carry an independence or transfer attempt whose total
    // `attempts` was not written (a migrated record, a hand-built fixture).
    // Counting it is the conservative answer: "you have done something".
    (p?.independent?.asked ?? 0) > 0 ||
    (p?.transfer?.asked ?? 0) > 0;
}

export function hasRecordedWork(
  state: Pick<ProfileState, "progress"> | null | undefined,
): boolean {
  const progress = state?.progress;
  if (!progress) return false;
  return Object.values(progress).some(worked);
}

/** The same question, about ONE subject. A maths-only learner who adds physics
 *  has NOT been measured in physics: the subject page must offer that subject's
 *  check or course opening, not its first concept dressed as a next step. */
export function hasRecordedWorkInSubject(
  state: Pick<ProfileState, "progress"> | null | undefined,
  subject: SubjectId,
): boolean {
  return Object.entries(state?.progress ?? {}).some(
    ([conceptId, p]) => getConcept(conceptId)?.subject === subject && worked(p),
  );
}
