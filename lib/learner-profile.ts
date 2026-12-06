// ─────────────────────────────────────────────────────────────────────────────
// THE PROFILE'S OWN SHAPE, WITHOUT A FILESYSTEM.
//
// Two facts about a learner profile are pure arithmetic and two callers need
// them: what a brand-new learner state looks like, and what must be stripped
// before a profile crosses a wire. They used to live in lib/server/store.ts,
// which imports `fs` — so the static build (the one published to GitHub Pages,
// which has no server at all) would have had to write its own copy of both, and
// a copy of a default is a divergence waiting to happen: a profile born with
// `subjects: []` instead of `["maths"]` decides differently from the server's
// on the very first action.
//
// So the shape lives here, the store re-exports it, and both builds call the
// same two functions.
// ─────────────────────────────────────────────────────────────────────────────

import type { ProfileState, StudentProfile } from "./types";

/** A brand-new learner state. Used by the anonymous path (POST /api/profile),
 *  account sign-up and the static build, so a learner is born with a real,
 *  empty profile rather than a dangling id. */
export function newProfileState(id: string, init: Partial<StudentProfile> = {}): ProfileState {
  return {
    profile: {
      id,
      handle: "student",
      country: "XX",
      birthYear: null,
      language: "en",
      teachingLang: "en",
      answerLang: "en",
      schoolLang: "en",
      examLang: "en",
      secondaryLang: "",
      bilingualTerms: false,
      dataPreference: "balanced",
      goal: "",
      intent: "",
      subjects: ["maths"],
      createdAt: Date.now(),
      ...init,
    },
    progress: {},
    diagnostics: {},
    masteries: {},
    secret: "",
  };
}

/**
 * Is this the lazy practice identity the anonymous wedge creates?
 *
 * The wedge (`/solve`, `/try`) creates a profile with a language and nothing
 * else. It has no course because it never claimed one, which is a different
 * state from an enrolled learner who chose a qualification and left its tier
 * unanswered. The serving door must distinguish them: refusing the guest turned
 * every public "try a question" link into a 409, while serving the enrolled
 * learner at a fallback tier is the silent course the gate exists to stop.
 *
 * The display handle is the convention the anonymous path already uses
 * (`lib/anon-practice.ts` creates it), and the course fields are checked as
 * well so a real learner who happens to be called "anon" and later enrols is
 * not exempt once they have chosen anything. This is deliberately a pure
 * predicate: it can be tested without a request, a store or a route.
 */
export function isGuestPracticeProfile(profile: StudentProfile): boolean {
  return profile.handle === "anon" &&
    !profile.onboardedAt &&
    !profile.spec &&
    Object.keys(profile.subjectCourses ?? {}).length === 0;
}

/** KEEP THE FLAT COURSE FIELDS IN STEP WITH THE FIRST SUBJECT'S COURSE.
 *
 *  The flat fields are a legacy mirror for readers that genuinely have one
 *  course in hand. They must follow the first subject's entry, but they must
 *  NOT be cleared by an unrelated save: a profile that predates per-subject
 *  courses has a flat course and no entries, and changing a preference would
 *  otherwise erase a real choice.
 *
 *  `firstTouched` is true when the request wrote (or cleared) the first
 *  subject's entry, or changed the subject list. Only then may an absent entry
 *  clear the mirror — that is what makes "I cleared the course" mean the flat
 *  field is gone too, instead of the old course surviving behind an empty
 *  per-subject table and resolving as the learner's qualification again.
 */
export function syncFlatCourse(profile: StudentProfile, firstTouched: boolean): void {
  const first = profile.subjects[0];
  const firstCourse = first ? profile.subjectCourses?.[first] : undefined;
  if (!firstCourse) {
    if (!firstTouched) return;
    delete profile.spec;
    delete profile.specLevel;
    delete profile.board;
    delete profile.exam;
    delete profile.examDate;
    return;
  }
  if (firstCourse.spec) profile.spec = firstCourse.spec;
  if (firstCourse.specLevel) profile.specLevel = firstCourse.specLevel;
  if (firstCourse.board) profile.board = firstCourse.board;
  if (firstCourse.exam) profile.exam = firstCourse.exam;
  // Only a field the entry actually declares is mirrored. Writing absence back
  // would clear a learner's exam date because they set a tier.
  if (firstCourse.examDate) profile.examDate = firstCourse.examDate;
}

/* * Strip transient server-only state before a profile crosses the wire: live
 *  diagnostic sessions (keys containing ":session"), pending practice
 *  questions, whose answer keys must never reach the client, and the open
 *  learning session's ledger — which holds the baseline the result is compared
 *  against, so a client that could read or edit it could fake adaptation.
 *
 * `projectionBase` (lib/server/projection.ts) is stripped for a different
 * reason: it is not secret, but it is server-side bookkeeping — a duplicate of
 * `progress` as it stood at cutover, plus the note of what the ledger could
 * not rebuild. It is the server's account of its own architecture, not the
 * learner's state, and nothing in the UI has a use for it. */
export function publicProfileState(state: ProfileState): ProfileState {
  const out: Record<string, unknown> = { ...state };
  // NORMALISE LEGACY PARTIALS BEFORE THE SESSION IS STRIPPED. Runs written
  // before `completed` existed carry no marker, and the client would treat them
  // as finished measurements — the exact Home/TODAY contradiction, still live
  // for a learner mid-sitting at deploy. The server's live session is the fact
  // that settles it, and this is the last point where both are in one place.
  if (state.diagnostics) {
    let changed = false;
    const diagnostics: typeof state.diagnostics = { ...state.diagnostics };
    for (const [key, result] of Object.entries(diagnostics)) {
      if (result.completed !== undefined) continue;
      const subject = key.split(":")[0];
      const live = (state as unknown as Record<string, { startedAt?: number } | undefined>)[`${subject}:session`];
      if (live && live.startedAt === result.startedAt) {
        diagnostics[key] = { ...result, completed: false };
        changed = true;
      }
    }
    if (changed) out.diagnostics = diagnostics;
  }
  for (const k of Object.keys(out)) {
    if (k.includes(":session") || k === "practice" || k === "learnSession" || k === "projectionBase") delete out[k];
  }
  return out as unknown as ProfileState;
}
