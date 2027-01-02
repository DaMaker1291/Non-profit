// ─────────────────────────────────────────────────────────────────────────────
// OpenMind as a STATEFUL application, not a set of pages.
//
// The lifecycle is: landing → account → onboarding → baseline diagnostic →
// personal plan → Home → session → result → model updated → new next step.
// Routing is derived from state here, in one pure function, so every surface
// agrees about where a learner actually is — instead of each page guessing and
// a brand-new learner being dropped on a mastery dashboard showing 0%.
//
// Pure and dependency-free: the client derives it for navigation, and the same
// function can gate a server route without a second implementation.
// ─────────────────────────────────────────────────────────────────────────────

import type { ProfileState } from "./types";
import { incompleteSubjects } from "./specifications";

export type AppStage = "welcome" | "onboarding" | "course" | "diagnostic" | "home";

export interface AppStateInput {
  /** Is there an authenticated account on this device? */
  signedIn: boolean;
  /** The learner profile, or null when there is none yet. */
  profile: ProfileState | null;
  /**
   * Is the SESSION's account a teacher (or a school)? A teacher account owns a
   * learner profile like everybody else — but that profile is not who they came
   * here as. Without this input an enrolled teacher with no diagnostic resolved
   * to `stage: "diagnostic"`, `route: "/diagnostic/maths"`: the landing page's
   * resume card offered them a baseline sitting in a subject they may not teach,
   * and every surface that reads the stage treated them as a learner waiting to
   * be measured. See the teacher branch in `deriveAppState`.
   */
  isTeacher?: boolean;
}

export interface AppState {
  stage: AppStage;
  /** Where the learner should be sent next. */
  route: string;
  /** i18n key naming the transition — the screen says WHY it moved you. */
  reasonKey: string;
  /** Enrolment finished (country, course, subjects, language recorded). */
  onboarded: boolean;
  /** At least one diagnostic has been recorded against this profile. */
  diagnosed: boolean;
  /** Subject the baseline diagnostic should be sat in. */
  diagnosticSubject: string;
  /** Questions this learner has answered — evidence of a real history. */
  attempts: number;
  /**
   * IS THERE A COURSE TO TEACH?
   *
   * Enrolment collects where the learner studies and what they study; the
   * QUALIFICATION and its tier are chosen on /curriculum, deliberately later,
   * because three screens of account plus a course picker is the wall the
   * enrolment was cut down to avoid. That leaves a state that did not exist
   * before: enrolled, and holding no course. It is not a lifecycle stage a
   * learner may sit in — a diagnostic sampled against a course nobody chose is
   * a baseline for the wrong curriculum, and every question after it is pitched
   * at that fallback. So it is a required field, and this is where it is
   * enforced: an enrolled learner with an incomplete course goes to /curriculum,
   * which is the only screen that can complete it.
   */
  courseReady: boolean;
}

/**
 * WHAT A COURSE NEEDS, in one place: at least one subject, and every course
 * field the subject's own curriculum asks for (country, year group, and a tier
 * for a qualification that has tiers). `incompleteSubjects` is the same gate the
 * form and the API use, so the lifecycle cannot disagree with the screen about
 * whether a learner is set up.
 */
export function courseIsReady(profile: ProfileState | null | undefined): boolean {
  if (!profile) return false;
  if ((profile.profile.subjects ?? []).length === 0) return false;
  return incompleteSubjects(profile.profile).length === 0;
}

/** WHAT A PUBLIC-LESSON VIEWER MAY BE TOLD ABOUT THEIR RECORD.
 *
 *  The rule had three owners and each guessed: a profile handle was read as
 *  "signed in", so a named device guest was told their marked work was on an
 *  account; then course-readiness was read alone, so a teacher (whose `/progress`
 *  is open without a course) was sent to course selection, and an account with a
 *  course but no `onboardedAt` was sent to evidence the guard refuses. One
 *  predicate now owns the decision, and the routes it names are the guard's own
 *  states: setup finishes onboarding, course finishes the qualification, ready
 *  opens the record. `checking` is a real state, not "guest": no decision may be
 *  made before the session probe and the profile have both answered.
 *
 *  Pure so it can be asserted without a browser. The components render it;
 *  they do not re-derive it. */
export type PublicViewerKind = "checking" | "guest" | "setup" | "course" | "ready";

export interface PublicRecordAction {
  readonly href: string;
  /** The sentence beside a marked answer. */
  readonly label: string;
  /** The shorter label for the public-lesson header button. */
  readonly ctaLabel: string;
}

/** THE ACTION A VIEWER MAY TAKE, and the words for it, in one place.
 *
 *  The state predicate was unified but its three consumers still chose their
 *  own route and sentence, which is how the wrong-link class returns. This is
 *  the only table: no decision means no action (`null` while checking), a guest
 *  creates an account, an incomplete account finishes setup, a course-less
 *  student chooses a course, and everyone else opens the record. */
export function publicRecordAction(kind: PublicViewerKind): PublicRecordAction | null {
  switch (kind) {
    case "guest":
      return { href: "/onboarding", label: "Create an account to keep this record →", ctaLabel: "Save marked work in an account" };
    case "setup":
      return { href: "/onboarding?return=/progress", label: "Finish setting up to see this record →", ctaLabel: "Finish setting up your record" };
    case "course":
      return { href: "/curriculum?return=/progress", label: "Choose a course to see this record →", ctaLabel: "Choose a course to see your record" };
    case "ready":
      return { href: "/progress", label: "See it in My Evidence →", ctaLabel: "See your saved record" };
    default:
      return null;
  }
}

/** WHAT TO SAY BESIDE A MARK THE SERVER HAS ALREADY KEPT.
 *
 *  The table above is an OFFER for a viewer who has not answered yet: "create an
 *  account to keep this record" is fair while no record exists. Beside a settled
 *  verdict it was false. The route stores the answer against this device's
 *  private profile and returns the verdict only after that write, so a guest's
 *  mark is already kept — measured on the live site: a guest's export at
 *  `/api/my-data` grew from 0 to 2 evidence events after one marked answer.
 *  Telling that learner to create an account "to keep" the mark invited them to
 *  do work for something they already had.
 *
 *  So the sentence beside a mark says where the mark is, and asks for nothing.
 *  Only a guest needs it: `setup` and `course` already link to their own record,
 *  and `ready` links to it directly. */
export function storedRecordNote(kind: PublicViewerKind): string | null {
  return kind === "guest" ? "Saved in this device's private record." : null;
}

export function publicViewerKind(input: {
  accountReady: boolean;
  account: { role?: string } | null | undefined;
  profile: ProfileState | null | undefined;
  profileLoading?: boolean;
}): PublicViewerKind {
  if (!input.accountReady || input.profileLoading) return "checking";
  if (!input.account) return "guest";
  // An account whose profile has not arrived cannot be classified yet; saying
  // "setup" would send it to a wizard it may not need.
  if (!input.profile) return "checking";
  if (typeof input.profile.profile.onboardedAt !== "number") return "setup";
  // A teacher's `/progress` is open without a learner course (MET.onboarded
  // exempts them); sending them to /curriculum for a record they can already
  // open is the same wrong-link defect in a different role. This is the guard's
  // own rule (`lib/client.tsx`: any account that is not a student teaches), so
  // the helper cannot disagree with the door it is naming.
  const teacher = input.account.role !== "student";
  if (teacher || courseIsReady(input.profile)) return "ready";
  return "course";
}

const SUBJECTS = ["maths", "physics", "chemistry", "biology", "computing"];

/**
 * WHICH SUBJECTS THIS LEARNER HAS BEEN DIAGNOSED IN — one entry per subject,
 * however many times they have sat it.
 *
 * A diagnostic's key is `subject:startedAt` (lib/types.ts#diagnostics), so the
 * record is a set of RUNS, not a set of subjects. A surface that reads the keys
 * and prints each one's subject part therefore prints one word per run, and a
 * learner who re-sits the diagnostic — which the product invites — read
 * "Diagnostic · Mathematics · Mathematics · Mathematics · Mathematics" on Home:
 * four identical words and no information. The claim the record supports is
 * WHICH SUBJECTS have been measured; how many runs there were is the progress
 * page's number, shown beside the gain each run measured.
 *
 * Order is first appearance in the record, so a learner's own list is stable
 * rather than dependent on the key order of a map.
 */
export function diagnosedSubjects(
  state: ProfileState | null | undefined,
  /** Only runs that FINISHED. A sitting writes a partial result after every
   *  answer (so a crash cannot lose it), and "a run exists" is not "the check
   *  is done" — Home ticked "Diagnostic" for a learner who had answered one
   *  question and left. */
  completedOnly = false,
): string[] {
  const out: string[] = [];
  for (const [key, result] of Object.entries(state?.diagnostics ?? {})) {
    if (completedOnly && result?.completed === false) continue;
    const subject = key.split(":")[0];
    if (subject && !out.includes(subject)) out.push(subject);
  }
  return out;
}

/**
 * The single source of truth for "where is this learner in the lifecycle".
 *
 * Note the deliberate strictness: enrolment counts as done only when the
 * profile carries `onboardedAt`. A profile that merely exists (created lazily
 * by the wedge) is *not* enrolled, so it is sent through onboarding once —
 * which is what makes the course, tier and board real for the paper engine.
 */
export function deriveAppState({ signedIn, profile, isTeacher }: AppStateInput): AppState {
  const attempts = profile
    ? Object.values(profile.progress).reduce((s, p) => s + (p.attempts ?? 0), 0)
    : 0;
  const subject = profile?.profile.subjects.find((s) => SUBJECTS.includes(s)) ?? "maths";

  if (!profile) {
    return {
      stage: "welcome",
      route: "/onboarding",
      reasonKey: signedIn ? "state.noProfile" : "state.newLearner",
      onboarded: false,
      diagnosed: false,
      diagnosticSubject: subject,
      attempts: 0,
      courseReady: false,
    };
  }

  const onboarded = typeof profile.profile.onboardedAt === "number";
  const courseReady = courseIsReady(profile);
  if (!onboarded) {
    return {
      stage: "onboarding",
      route: "/onboarding",
      reasonKey: "state.needsOnboarding",
      onboarded,
      diagnosed: false,
      diagnosticSubject: subject,
      attempts,
      courseReady,
    };
  }

  const diagnosed = Object.keys(profile.diagnostics ?? {}).length > 0;
  // A TEACHER'S HOME IS THE WORK THEY SET, AND THEY ARE NOT WAITING TO BE
  // MEASURED. An account that teaches is enrolled and holds a profile; it may
  // never carry a diagnostic, and that is not a step it skipped — it is a
  // measurement it was never for (`teach.entryBody`, in all 15 languages: "You
  // are not put through a learner's setup or a baseline diagnostic").
  //
  // Read AFTER the enrolment check (a teacher still finishes the wizard) and
  // BEFORE the diagnostic check, which is the branch that used to hand them a
  // maths sitting, in a subject they may not teach, for somebody who came here
  // to teach it. "home" then means the same thing for both people: you are where
  // you belong.
  if (isTeacher) {
    return {
      stage: "home",
      route: TEACHER_HOME,
      reasonKey: "state.ready",
      onboarded,
      diagnosed,
      diagnosticSubject: subject,
      attempts,
      courseReady,
    };
  }
  // ── THE COURSE IS A REQUIRED FIELD, AND THIS IS WHERE IT IS ASKED FOR ────
  // Before the diagnostic, because the diagnostic samples the course's own
  // coverage: a baseline sat against a fallback course measures the wrong
  // syllabus and then every recommendation is built on it. `state.needsOnboarding`
  // is the sentence already authored in all fifteen dictionaries for exactly
  // this — "Your course and subjects are not set yet — that is what makes
  // practice match your exam" — so this state adds no new string. /curriculum is
  // the screen that completes it and is public, so the redirect cannot loop.
  if (!courseReady) {
    return {
      stage: "course",
      route: "/curriculum",
      reasonKey: "state.needsOnboarding",
      onboarded,
      diagnosed,
      diagnosticSubject: subject,
      attempts,
      courseReady,
    };
  }
  if (!diagnosed) {
    return {
      stage: "diagnostic",
      route: `/diagnostic/${subject}`,
      reasonKey: "state.needsDiagnostic",
      onboarded,
      diagnosed,
      diagnosticSubject: subject,
      attempts,
      courseReady,
    };
  }

  return {
    stage: "home",
    route: "/dashboard",
    reasonKey: "state.ready",
    onboarded,
    diagnosed,
    diagnosticSubject: subject,
    attempts,
    courseReady,
  };
}

/** A teacher's own platform — the class list they set work from. */
export const TEACHER_HOME = "/teacher";

/**
 * WHERE THIS PERSON'S OWN HOME IS — one question, one owner.
 *
 * `deriveAppState` already answers it for both (the teacher branch above puts an
 * account that teaches on `TEACHER_HOME`, a learner on `/dashboard`). This names
 * the same rule as a function because the NAVIGATION has to ask it as well, and a
 * nav that re-derived it would be the second implementation of a one-line rule —
 * exactly the shape that lets a teacher's Home item point at a learner's
 * dashboard while the lifecycle says otherwise.
 */
export function homeRouteFor(lifecycle: Pick<Lifecycle, "isTeacher">): string {
  return lifecycle.isTeacher ? TEACHER_HOME : "/dashboard";
}

/** Is a stage one we should actively move the learner out of? */
export function isBlockingStage(stage: AppStage): boolean {
  return stage === "onboarding" || stage === "course" || stage === "diagnostic";
}

// ─────────────────────────────────────────────────────────────────────────────
// THE EXPLICIT LIFECYCLE (P0). `deriveAppState` answers "where does this learner
// belong" — but it takes answers it cannot verify. Both of its inputs are
// nullable in practice: the session probe is in flight, and the profile is
// being fetched. `null` therefore meant several different things at once, and a
// page that treated "no profile yet" as "no learner" bounced a signed-in
// learner back to sign-up. This block makes the difference representable.
//
// The rule this encodes: NOTHING may be concluded about a learner while the
// session is still being probed. Boot is a state, not an absence.
// ─────────────────────────────────────────────────────────────────────────────

/** Where the session probe is. `booting` is the state that must never be
 *  mistaken for `signed_out`. */
export type AuthStatus = "booting" | "signed_out" | "signed_in";

/** Where the profile fetch is. `loading` is a wait, `missing` is a fact. */
export type ProfileStatus = "loading" | "missing" | "incomplete" | "complete";

export interface LifecycleInput {
  auth: AuthStatus;
  profileStatus: ProfileStatus;
  profile: ProfileState | null;
  /**
   * Is the SESSION's account a teacher (or a school)? A teacher account owns a
   * learner profile like everybody else, but it is not a learner to be measured
   * — `teach.entryBody` says so in all 15 languages: "You are not put through a
   * learner's setup or a baseline diagnostic". The guard did not know, so a
   * teacher who clicked Home was refused `/dashboard` and moved to
   * `/diagnostic/maths?return=/dashboard`, in a subject they may not teach.
   */
  isTeacher?: boolean;
}

/** The learner's position, with no null that carries two meanings. */
export interface Lifecycle extends Omit<AppState, "stage"> {
  stage: AppStage;
  /** True until the session probe has answered. Nothing about the learner is
   *  knowable yet, and no surface may act on the rest of these fields. */
  booting: boolean;
  auth: AuthStatus;
  profileStatus: ProfileStatus;
  /** The learner identity in force, once one exists. */
  profileId: string | null;
  /** Set only when the learner exists but the diagnostic has not been sat. */
  diagnosticSubject: string;
  /** The session's account is a teacher/school: never sent to be measured. */
  isTeacher: boolean;
}

export function profileStatusOf(profile: ProfileState | null): ProfileStatus {
  if (!profile) return "missing";
  return typeof profile.profile.onboardedAt === "number" ? "complete" : "incomplete";
}

/**
 * The single derivation every surface reads. `deriveAppState` is still the
 * decision function — this only makes its two unknowable inputs explicit, so a
 * caller can tell "we do not know yet" apart from "we know: no learner".
 */
export function deriveLifecycle({ auth, profileStatus, profile, isTeacher }: LifecycleInput): Lifecycle {
  const teacher = isTeacher === true;
  const booting = auth === "booting" || profileStatus === "loading";
  if (booting) {
    return {
      booting: true,
      auth,
      profileStatus,
      isTeacher: teacher,
      stage: "welcome",
      route: "",
      reasonKey: "state.booting",
      onboarded: false,
      diagnosed: false,
      diagnosticSubject: "maths",
      attempts: 0,
      courseReady: false,
      profileId: null,
    };
  }
  const base = deriveAppState({ signedIn: auth === "signed_in", profile, isTeacher: teacher });
  return {
    ...base,
    booting: false,
    auth,
    profileStatus: profileStatusOf(profile),
    profileId: profile?.profile.id ?? null,
    isTeacher: teacher,
  };
}

// ── The route access contract ────────────────────────────────────────────────
// One vocabulary for "what does this route require", so no page has to invent
// its own `if (!signedIn)`. Longest matching prefix wins, and the DEFAULT for an
// unknown path is `public`: a page we have not classified is better off
// rendering than redirecting, because a wrong redirect is a lost learner while
// a missing gate is only a missing gate. New pages should be classified
// deliberately — see ROUTE_ACCESS.

export type AccessRequirement = "public" | "authenticated" | "onboarded" | "diagnosed";

const ACCESS: Record<string, AccessRequirement> = {
  // Public: usable with no learner at all. The wedge (`/solve`, `/try`) is
  // anonymous-first BY DESIGN — gating it would destroy the whole point.
  "/": "public",
  "/about": "public",
  "/help": "public",
  "/solve": "public",
  "/try": "public",
  "/tutor": "public",
  "/access": "public",
  "/offline": "public",
  "/genome": "public",
  "/curriculum": "public",
  // The subject atlas is public CONTENT: it reads no learner record and is the
  // breadth door for a visitor who has not enrolled. Classifying it explicitly
  // keeps "public" a decision rather than a default.
  "/subjects": "public",
  // The five-stage route is public authored study content. It reads no learner
  // record, needs no account, and stores progress in this browser only.
  "/method": "public",
  // The public lesson pages are teaching CONTENT with no learner record: they
  // are the door a search result or a shared link opens, and gating them would
  // hide the teaching from exactly the people it was written for. Explicit here
  // because the default for an unclassified directory is `public`, and an access
  // hole is precisely a page that inherited that default by accident.
  "/concepts": "public",
  // The beginner route is public teaching too. It is a static, account-free
  // sequence of real lessons; classifying it here keeps its public status a
  // decision rather than an inherited default.
  "/start": "public",
  "/rooms": "public",
  "/hub": "public",
  "/teacher": "public",
  // The class test pack is public CONTENT: a printable test and teacher sheet
  // carry no learner record and must open on a school computer before anyone
  // has signed in. Nothing on the page writes learner data.
  "/class-test": "public",
  // Printable lessons are public CONTENT: a worksheet carries no learner record
  // and must open on a school computer before anyone has signed in. The answer
  // key under the same prefix checks a teaching account itself.
  "/print": "public",
  // The presenter contains teacher answers and gates itself on a teaching
  // account; the route contract stays public so a signed-out teacher reaches
  // that explanation rather than a learner redirect.
  "/teach": "public",
  // An invitation link opens before the learner has a profile; the page then
  // sends them through onboarding and returns here. It exposes no class record
  // until the join succeeds, so it must be reachable without a learner.
  "/join": "public",
  // The pilot readiness and teacher-preview pages are public CONTENT: they
  // expose no learner record, start no session and write nothing. A reviewer
  // must be able to open them without an account.
  "/pilot": "public",
  // The content platform's status and review surfaces describe LESSONS, not a
  // learner. A reviewer must be able to read the current state and open a draft
  // without an account; the POST that records a review authenticates separately.
  "/content": "public",
  // The improvement queue and a lesson's review form describe LESSONS, not a
  // learner. The page is public content; the POST that records a review
  // authenticates separately as a teaching account.
  "/lesson-review": "public",
  // Onboarding is where signed-out and un-enrolled learners are SENT, so it
  // can never require anything — otherwise every redirect would loop.
  "/onboarding": "public",
  // The page an emailed confirmation link opens. It must render with no learner
  // at all: the message is often opened on a different device from the one that
  // signed up, which is exactly the case a proof of address exists for.
  "/verify": "public",
  // The owner dashboard describes lesson OPENS, not a learner. Its own
  // env-secret gate is the page's, and it exposes no learner record, so the
  // route contract stays public rather than pretending a learner session would
  // open it.
  "/owner-9c41d7a2": "public",
  // A short guide for a teacher deciding whether to try one lesson. It reads no
  // learner record and must open before anyone has an account.
  "/for-teachers": "public",
  // The honest catalogue describes LESSONS, exam mappings and language drafts,
  // not a learner. It reads no learner record and must open before anyone has an
  // account, like the teacher guide beside it.
  "/catalogue": "public",
  // THE CLASSROOM DOOR. A handset that has been handed back is nobody's device:
  // it must open to a screen that ASKS for a class code and a PIN, so it has to
  // work with no learner at all. Gating it behind a learner would make the
  // hand-back impossible to complete — the screen that starts the next lesson
  // would be the one the guard refuses.
  "/kiosk": "public",

  // Needs an account (or a profile) but no enrolment: the account screen.
  "/account": "authenticated",
  // THE BASELINE DIAGNOSTIC NEEDS A COURSE. It was `authenticated` — a profile,
  // nothing more — which let an enrolled learner who had not chosen a
  // qualification sit it against the fallback syllabus: the questions are
  // sampled from `coverageOf(active)`, so the measurement, and every
  // recommendation built on it afterwards, would describe a course nobody chose.
  // `onboarded` now means "enrolled AND holding a course" (see MET below), which
  // is exactly the condition a sitting requires. Measured live: the walk reached
  // the diagnostic with no course and was served "Quadratic equations".
  "/diagnostic": "onboarded",

  // The live-class door is a pupil's own class work, so it needs the same
  // enrolled learner the rest of the learning surfaces need. It is not public:
  // the page lists the caller's classes and carries no anonymous view.
  "/classroom": "onboarded",

  // Needs a course recorded, because the surface is meaningless without one.
  "/learn": "onboarded",
  // The Mind pages speak about the learner's OWN evidence, so they need both a
  // course and a record — the same gate as the evidence page they extend.
  "/mind": "onboarded",
  "/papers": "onboarded",
  "/assessment": "onboarded",
  "/progress": "onboarded",
  "/projects": "onboarded",
  "/mistakes": "onboarded",

  // HOME IS REACHABLE BEFORE THE DIAGNOSTIC. This was `diagnosed`, which turned
  // the one screen that answers "what should I do now?" into a hard redirect
  // into an unfinished baseline sitting: a learner who had enrolled, chosen a
  // course and answered questions could not reach their own Home until they
  // finished a diagnostic, and the redirect discarded the Home they asked for.
  // The screen itself already handles an unmeasured learner correctly — its
  // decision card is "find your starting point" — so the gate only needs the
  // course. A mastery dashboard of zeros is still not shown to a stranger:
  // `onboarded` means enrolled AND holding a course.
  "/dashboard": "onboarded",
};

/** Longest-prefix match, with `/` exact. Returns `public` for anything unknown. */
export function accessFor(path: string): AccessRequirement {
  const clean = normalizePath(path);
  if (ACCESS[clean]) return ACCESS[clean];
  let best: { prefix: string; requirement: AccessRequirement } | null = null;
  for (const [prefix, requirement] of Object.entries(ACCESS)) {
    if (prefix === "/") continue;
    if (clean === prefix || clean.startsWith(prefix + "/")) {
      if (!best || prefix.length > best.prefix.length) best = { prefix, requirement };
    }
  }
  return best?.requirement ?? "public";
}

/** The paths the contract knows about — used by the harness to prove loop
 *  freedom across the whole table rather than on examples we happened to pick. */
export const ACCESS_RULES: { path: string; requirement: AccessRequirement }[] =
  Object.entries(ACCESS).map(([path, requirement]) => ({ path, requirement }));

function normalizePath(path: string): string {
  const noQuery = path.split("?")[0].split("#")[0];
  if (noQuery.length > 1 && noQuery.endsWith("/")) return noQuery.slice(0, -1);
  return noQuery || "/";
}

/**
 * A return target that came from the URL is untrusted input. This keeps only
 * a same-origin absolute path — `//evil.com` and `https://…` are dropped,
 * because a redirect we perform is a redirect we are responsible for.
 */
export function safeReturnPath(raw: string | null | undefined, fallback = "/dashboard"): string {
  if (typeof raw !== "string" || !raw) return fallback;
  const v = raw.trim();
  if (!v.startsWith("/")) return fallback;
  if (v.startsWith("//") || v.startsWith("/\\")) return fallback;
  if (v.includes("://")) return fallback;
  return v;
}

/** Build the redirect target, keeping the learner's intent. */
export function withReturn(to: string, path: string): string {
  const clean = normalizePath(path);
  if (clean === "/" || clean === "") return to;
  const sep = to.includes("?") ? "&" : "?";
  return `${to}${sep}return=${encodeURIComponent(clean)}`;
}

/** Where a learner with no account and no profile begins.
 *
 * The enrolment page carries the sign-in form, so signing in and enrolling share
 * one screen — but they are NOT the same destination, and this constant used to
 * conflate them. A learner who has never had an account was sent to
 * `/onboarding?mode=signin`, which asks them for credentials they do not have;
 * and because the enrolment page reads `mode=signin` as "start on the sign-in
 * form", the redirect also silently replaced whatever they had already chosen
 * (including "continue without an account") and dropped them back at step 1.
 * The sign-in form is still reachable the way it always was — the landing
 * page's own Sign in link — which is a deliberate choice, not a bounce. */
export const SETUP_ROUTE = "/onboarding";

export interface RouteDecision {
  action: "allow" | "boot" | "redirect";
  /** Where to send them when `action === "redirect"`. */
  to?: string;
  /** i18n key explaining WHY they moved — the screen never moves silently. */
  reasonKey: string;
  requirement: AccessRequirement;
}

const MET: Record<AccessRequirement, (l: Lifecycle) => boolean> = {
  public: () => true,
  authenticated: (l) => l.auth === "signed_in" || l.profileStatus === "complete" || l.profileStatus === "incomplete",
  // A COURSE IS PART OF BEING SET UP. `/learn`, `/papers`, `/progress` and the
  // rest are gated on `onboarded`, and before this an enrolled learner with no
  // chosen qualification passed that gate and was served the fallback course —
  // the exact thing the enrolment used to ask for and now defers. A teacher is
  // exempt for the same reason they are exempt from the diagnostic.
  onboarded: (l) => l.onboarded && (l.isTeacher || l.courseReady),
  // A teacher is not a learner waiting to be measured. `/dashboard` was gated on
  // evidence so that nobody is shown a mastery board of zeros for work they have
  // never been asked to do — which is exactly the argument for NOT sending a
  // teacher to the diagnostic the gate redirects to. Their own platform is
  // `/teacher`, and their learner Home is theirs to open if they want it.
  diagnosed: (l) => l.diagnosed || l.isTeacher,
};

/**
 * The whole routing decision, pure and testable: given where the learner is in
 * the lifecycle and the path they asked for, allow them, wait, or redirect.
 *
 * Two invariants hold by construction, and the harness asserts them over the
 * entire table rather than on examples:
 *   1. a redirect target is never itself blocked (no redirect loop), and
 *   2. a PUBLIC path is never redirected, whatever the lifecycle says — which
 *      is what makes the wedge and the landing page immune to this system.
 */
/**
 * WHERE ENROLMENT SENDS THE LEARNER — the second half of the guard, and the
 * branch that used to hand a TEACHER a baseline diagnostic.
 *
 * `resolveRoute` answers "may you open this page"; this answers "where does
 * finishing setup put you". They are separate decisions because enrolment
 * happens BEFORE the shell has re-read the profile, so the guard cannot be
 * asked — the page has to know its own destination.
 *
 * It was inline in `finish()`, and it had grown three jobs: a teacher's own
 * platform, a ticket that points at a page the guard will REFUSE (a new learner
 * is `onboarded`, never `diagnosed`, so pushing `/dashboard` guarantees a bounce
 * that re-attaches the ticket — the redirect loop), and the baseline diagnostic
 * a never-measured learner is actually for. The teacher case was wrong in the
 * way that is hardest to notice: it required the ticket to be ABSENT, and the
 * ticket is almost never absent (the guard attaches `?return=`, and the landing
 * page's "Go to your dashboard" is itself a ticket into a diagnosed-gated
 * page). So a signed-in teacher who followed either fell through to the learner
 * path, whose only outcomes are `/dashboard` or a baseline diagnostic, and
 * arrived at question 01 of a maths sitting in a subject they may not teach.
 *
 * Pure, and therefore sweepable over the cases that matter — a teacher with a
 * ticket, a teacher without one, a teacher asking for their own learner Home,
 * and a learner at both ends of `already`. A teacher is never SENT to be
 * measured; a learner the system has not measured is.
 */
export interface SettlementInput {
  /** The SESSION's account is a teacher/school, not this form's role picker. */
  isTeacher: boolean;
  /**
   * Did this learner already hold a complete course when they finished?
   *
   * The enrolment no longer asks for a qualification, so for a new learner the
   * answer is NO and the next screen is /curriculum — not the diagnostic, which
   * samples a course and would otherwise measure the fallback syllabus. A
   * returning learner who patched their subjects keeps their course and is not
   * sent back through a screen they already completed.
   */
  courseComplete: boolean;
  /** Enrolling without an account: there is no role to read, never a teacher. */
  guest: boolean;
  /** The sanitised `?return=` ticket, or `""` when there is none. */
  wanted: string;
  /** The learner's fresh profile already carries a diagnostic. */
  already: boolean;
  /** Subject the baseline diagnostic should be sat in. */
  subject: string;
}

export function settlementTarget({ isTeacher, guest, wanted, already, subject, courseComplete }: SettlementInput): string {
  // A teacher's platform is the default, and a ticket to it is honoured.
  const teacherHome = isTeacher && !guest;
  if (teacherHome && !(wanted && !wanted.startsWith("/teacher"))) return "/teacher";
  // THE REQUIRED COURSE COMES BEFORE ANY MEASUREMENT, and before the ticket:
  // a learner sent to `/learn/maths/quadratics` with no course chosen would be
  // served the fallback syllabus under a page that looks finished. /curriculum
  // is public, so honouring it cannot loop, and it carries the ticket so the
  // learner lands where they asked once the course exists.
  if (!teacherHome && !already && !courseComplete) return withReturn("/curriculum", wanted);
  // A destination the guard would immediately refuse is not a destination.
  // `accessFor` is a static contract and cannot see the account's role, so the
  // teacher case is subtracted here exactly as `MET.diagnosed` subtracts it.
  const unreachable = wanted && !teacherHome ? accessFor(wanted) === "diagnosed" : false;
  if (wanted && (already || !unreachable)) return wanted;
  // Carry the ticket forward, so the diagnostic returns the learner to what they
  // actually asked for instead of stranding them at a default.
  return already ? withReturn("/dashboard", wanted) : withReturn(`/diagnostic/${subject}`, wanted);
}

/** THE TWO RETURNING-LEARNER CASES, NAMED SO THEY CANNOT BE CONFLATED.
 *
 *  A SIGN-IN IS NOT A STEP OF ENROLMENT. The wizard used to treat it as one:
 *  `steps` shrinks when the session arrives (the account step disappears), so
 *  the step INDEX the form was holding advanced past "about" and an enrolled
 *  pupil signing in on a second device was shown the subjects screen again —
 *  and was then sent onward by the finish button while still holding no
 *  course. Changing the walk's expectation to match that made the test agree
 *  with the defect; it did not make the journey right.
 *
 *  There are two cases, and they are decided from the learner's RECORD, not
 *  from the screen that happened to be open:
 *
 *    CASE A — the record has not finished setup (`onboardedAt` absent). Resume
 *             at the step whose answer is actually missing: the name ("about")
 *             or the subject list ("subjects"). A record with both answers but
 *             no completion marker is a sign-up that closed before its final
 *             confirmation, so it resumes on the last step — never on step 1.
 *
 *    CASE B — setup is complete. This learner goes to their own home (or the
 *             page they asked for), and onboarding is not shown again. Their
 *             evidence is already on the server and `/progress` opens it;
 *             changing subjects is an explicit control on `/curriculum`, not a
 *             reason to replay the wizard.
 *
 *  Enrolment without a course is neither: the qualification is `/curriculum`'s
 *  job, and sending an enrolled learner back through the wizard would ask for
 *  answers the record already holds. Pure, so both cases are swept in
 *  `npm run verify` rather than pinned by the browser walk that found them.
 */
export type EnrolmentStep = "about" | "subjects";

export type ReturningLearnerDestination =
  | { kind: "onboarding"; step: EnrolmentStep; route: string }
  | { kind: "course"; route: string }
  | { kind: "home"; route: string };

export function returningLearnerDestination(input: {
  profile: ProfileState | null;
  isTeacher: boolean;
  /** The sanitised `?return=` ticket, or "" when there is none. */
  wanted?: string;
}): ReturningLearnerDestination {
  const { profile, isTeacher } = input;
  // A ticket back to the wizard would loop — the wizard is where this decision
  // is made. Every other same-origin path is the learner's own intent and is
  // kept, so signing in resumes what they were reading instead of Home.
  const raw = safeReturnPath(input.wanted ?? "", "");
  const ticket = raw && !(raw === "/onboarding" || raw.startsWith("/onboarding?")) ? raw : "";
  const onboarded = typeof profile?.profile.onboardedAt === "number";
  if (!profile || !onboarded) {
    const hasName = (profile?.profile.handle ?? "").trim().length > 0;
    // A teacher's setup has no subject screen — the curriculum is declared per
    // class, not on the person who teaches it — so their one step is "about".
    const step: EnrolmentStep = !isTeacher && hasName ? "subjects" : "about";
    return { kind: "onboarding", step, route: "/onboarding" };
  }
  const home = isTeacher ? TEACHER_HOME : "/dashboard";
  if (isTeacher || courseIsReady(profile)) {
    return { kind: "home", route: ticket || home };
  }
  // Enrolled, but the qualification and tier are not chosen: that is the one
  // thing still missing, and /curriculum is the only screen that can complete
  // it. The ticket keeps where they were going once it exists.
  return { kind: "course", route: withReturn("/curriculum", ticket || home) };
}

export function resolveRoute(lifecycle: Lifecycle, path: string): RouteDecision {
  const requirement = accessFor(path);
  // Public content renders immediately — it never waits on the probe, because
  // there is nothing to decide.
  if (requirement === "public") return { action: "allow", reasonKey: "state.ready", requirement };
  // Everything below here is a decision, and no decision may be made on
  // unknown state. Boot is not "signed out".
  if (lifecycle.booting) return { action: "boot", reasonKey: "state.booting", requirement };
  if (MET[requirement](lifecycle)) return { action: "allow", reasonKey: "state.ready", requirement };
  if (lifecycle.auth !== "signed_in" && lifecycle.profileStatus === "missing") {
    // "New here?" — so begin setup; do not ask a stranger to sign in.
    return { action: "redirect", to: withReturn(SETUP_ROUTE, path), reasonKey: "state.newLearner", requirement };
  }
  if (!lifecycle.onboarded) {
    return { action: "redirect", to: withReturn("/onboarding", path), reasonKey: "state.needsOnboarding", requirement };
  }
  if (!lifecycle.courseReady && !lifecycle.isTeacher) {
    return { action: "redirect", to: withReturn("/curriculum", path), reasonKey: "state.needsOnboarding", requirement };
  }
  return {
    action: "redirect",
    to: withReturn(`/diagnostic/${lifecycle.diagnosticSubject}`, path),
    reasonKey: "state.needsDiagnostic",
    requirement,
  };
}
