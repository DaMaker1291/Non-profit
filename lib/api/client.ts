// ─────────────────────────────────────────────────────────────────────────────
// THE LEARNER API, AS OPERATIONS.
//
// This is the seam the whole product talks through. A page asks for a THING —
// "the next task", "one practice question", "this class's roster" — and never
// for a URL. Every route string in the application now exists in this one file,
// which is what makes the remaining work possible:
//
//   · the three-product split ended here. `docs/app.js` (the hand-written
//     static product) and the React app both need the same ~40 operations, and
//     before this file each of them had its own idea of what `/api/progress`
//     meant. Now there is one meaning, and a second front end is a second
//     consumer rather than a second implementation;
//
//   · the same operations run with NO SERVER. lib/api/transport.ts takes a
//     sender, so a static build installs one that answers from the engines
//     in-process. The operations below do not change; the wire does;
//
//   · a response SHAPE is checked once. `{ progress, masteries }` used to be
//     destructured at a dozen call sites, each of which decided for itself what
//     a missing field meant. Here it is a type, so a caller that reads a field
//     the route does not send is a compile error rather than a silent zero.
//
// Nothing here decides anything. Grading, attribution, mode, hint counts,
// retention credit and the next action are all decided server-side, from the
// learner's own record — this file only carries the question and the answer.
// ─────────────────────────────────────────────────────────────────────────────

import { ApiError, buildUrl, capabilityFor, fetchAssetBlob, postAnswer, probe, send, type Probe, type Query } from "./transport";
import { announceRecorded } from "../recorded-work";
import { newSubmissionId } from "../sync-queue";
import { ensureSecret, rememberOnDevice, writeProfileId, writeSecret } from "./identity";
import { readKioskSession } from "../kiosk-session";
import type {
  Assignment, AssignmentMemberProgress, AssignmentMonitor, ClassMemberEvidence,
  ClassroomSessionView, ClassRoster, ConceptProgress, DiagnosticResult, InstructionalStageId, PathStep, ProfileState,
  PublicAccount, Question, StudyPack, StudyRoom, SubjectCourse, SubjectId, WorkedExampleView,
} from "../types";
import type { MatchResult } from "../matcher";
import type { QuestionView } from "../questions";
import type { DiagnosticCoverageLimitation } from "../diagnostic";
import type { BuiltPaper, PaperResult } from "../papers";
import type { CourseField } from "../specifications";
import type { EvidenceEvent, LearnerProjection } from "../evidence";
import type { AuthoredLesson } from "../lesson-contract";
import type { FlarePayload, MicroDiagStatus } from "../microdiag";
import type { StarterReveal, StarterView } from "../starter";
import type { ReviewCriterionId, ReviewDecision, ReviewSubmission } from "../content-platform/types";
import type { EducatorReviewSubmission } from "../validation/types";

export { ApiError };
export type { Probe, Query };

// ── Shared shapes ───────────────────────────────────────────────────────────

/** A question as it is SERVED. `serveView` strips `answer`, `answerValue`,
 *  `choiceValues`, `explanation` and `misconceptionTags` server-side, so the
 *  wire type is exactly the served view — a surface cannot read the key out of
 *  the payload even by accident, because the type says it is not there. */
export type ServedQuestion = QuestionView;

/** One learner's progress snapshot, exactly as `GET /api/progress` answers. */
export interface ProgressSnapshot {
  progress: Record<string, ConceptProgress>;
  masteries: Record<string, number>;
}

/** One subject's course, and what it still has NOT decided. Derived
 *  server-side (lib/specifications.ts#incompleteSubjects) so no surface
 *  recomputes the rule — and named field by field, because "your course is
 *  incomplete" is useless without "which part". */
export interface CourseGap {
  subject: SubjectId;
  missing: CourseField[];
}

/** A learner profile as the door serves it: the record plus the derived gaps. */
export interface ProfileView extends ProfileState {
  courseGaps?: CourseGap[];
}

/** The four-way answer to "is this learner still there?", which a caller that
 *  cannot tell 404 from a dropped packet will get wrong in the learner's face. */
export type ProfileProbe = Probe<ProfileView>;

// ─────────────────────────────────────────────────────────────────────────────
// IDENTITY — accounts and the capability that ties a device to a learner
// ─────────────────────────────────────────────────────────────────────────────

export interface AccountSession {
  account: PublicAccount | null;
  profile: ProfileState | null;
  secret: string | null;
  /** THE RECOVERY CODE, returned exactly once — at sign-up and after a recovery —
   *  because the store keeps only its hash. Absent on every other response: a
   *  session that could re-read it would be a session that could copy it. */
  recoveryCode?: string;
  /** Whether a confirmation link was mailed at sign-up, and if not, why. The
   *  sign-up screen says which: "check your inbox" and "this deployment cannot
   *  send mail" are different sentences and a learner acts differently on each. */
  verification?: { sent: boolean; reason?: string };
}

export const EMPTY_SESSION: AccountSession = { account: null, profile: null, secret: null };

export interface SignUpInput {
  email: string;
  password: string;
  name: string;
  role?: "student" | "teacher" | "org";
  country?: string;
  language?: string;
  subjects?: SubjectId[];
  /** The anonymous profile on this device, if the learner wants its work to
   *  come with them. Captured BEFORE sign-in, because signing in replaces the
   *  device's identity — reading it afterwards would name the account's own
   *  brand-new profile and claim nothing. */
  claim?: { profileId: string; secret: string } | null;
}

/** What this deployment can KEEP, as it states it itself (`/api/health`).
 *
 *  The judgement is `lib/env.ts#storeReadiness`, and it is the ONE owner of the
 *  question — a screen that decided for itself whether a store looked durable
 *  would be a second opinion about a filesystem, which is exactly the kind of
 *  guess two live drills already disproved. `ephemeral` here means the operator
 *  has declared that this instance may lose everything it writes, so a surface
 *  may say so; `durable` and `unknown` are not disclosures a learner needs.
 */
export interface DeploymentHealth {
  status: string;
  service: string;
  version: string;
  store: {
    kind: string;
    durability: "durable" | "ephemeral" | "unknown";
    mode: string;
    writesPermitted: boolean;
  };
}

export function deploymentHealth(): Promise<DeploymentHealth> {
  return send<DeploymentHealth>("/api/health");
}

export function signUp(input: SignUpInput): Promise<AccountSession> {
  return send<AccountSession>("/api/auth/signup", { method: "POST", body: { ...input } });
}

export function signIn(email: string, password: string): Promise<AccountSession> {
  return send<AccountSession>("/api/auth/login", { method: "POST", body: { email, password } });
}

/**
 * Consume an emailed confirmation token.
 *
 * The PAGE posts it; the emailed link only opens the page. That split is what
 * stops a mail scanner or proxy previewing the URL from confirming an address on
 * the learner's behalf — see app/api/auth/verify/route.ts.
 *
 * Tolerated 400: a dead link is an ABSENCE the page must render as its own
 * sentence, not an exception that reads like a broken server.
 */
export function verifyEmail(token: string): Promise<{ verified: boolean }> {
  return send<{ verified: boolean }>("/api/auth/verify", {
    method: "POST",
    body: { token },
    tolerate: [400],
  });
}

/**
 * Ask for the confirmation link again (signed in). `sent: false` carries the
 * reason the deployment could not send — `unconfigured` is the one a learner can
 * act on by ignoring it, because their account works without a proof.
 */
export interface ResendVerificationResult {
  sent: boolean;
  reason?: "unconfigured" | "no_public_url" | "provider_error" | "already_verified" | "unavailable";
}

export function resendVerification(): Promise<ResendVerificationResult> {
  return send<ResendVerificationResult>("/api/auth/resend-verification", { method: "POST", body: {} });
}

/** Sign out. The server revokes every session in this account's epoch, so this
 *  is not a client-side fiction — after it, the cookie is worthless. */
export async function signOut(): Promise<void> {
  // Tolerated: a sign-out that reaches a server which has already forgotten the
  // session has still signed the learner out, and refusing to clear the device
  // over it would leave them signed in locally for no reason.
  await send<Record<string, never>>("/api/auth/logout", { method: "POST", body: {}, tolerate: [401] });
}

/**
 * Recover an account with a code — the learner's printed one, or a teacher's
 * fifteen-minute grant.
 *
 * `email` is optional and that is the point: a grant carries its own lookup key, so
 * the learner who cannot remember which address they typed at enrolment can still
 * get back in. When an email IS given it names the account, and the server refuses
 * a code that belongs to a different one (lib/server/auth.ts#recoverAccount).
 */
export function recover(input: {
  email?: string;
  code: string;
  newPassword: string;
}): Promise<AccountSession> {
  return send<AccountSession>("/api/auth/recover", { method: "POST", body: { ...input } });
}

/** Mint a new recovery code from a signed-in session. The current password is
 *  required: a borrowed session must not be able to mint a permanent key. */
export function rotateRecoveryCode(currentPassword: string): Promise<{ recoveryCode: string }> {
  return send<{ recoveryCode: string }>("/api/auth/recovery-code", {
    method: "POST",
    body: { currentPassword },
  });
}

/** A teacher's short-lived reset grant for one learner they actually teach. */
export function requestResetGrant(
  learnerId: string,
): Promise<{ code: string; expiresAt: number; learner: string }> {
  return send<{ code: string; expiresAt: number; learner: string }>("/api/auth/reset-grant", {
    method: "POST",
    body: { learnerId },
  });
}

/** Who is signed in on this device, and which learner profile that is. A failure
 *  is an empty session, not a thrown error: the shell renders signed-out. */
export async function session(): Promise<AccountSession> {
  try {
    const data = await send<AccountSession>("/api/auth/me");
    return data.account ? data : EMPTY_SESSION;
  } catch {
    return EMPTY_SESSION;
  }
}

/** Move an anonymous device's work into the signed-in account. */
export function claimProfile(claim: { profileId: string; secret: string }): Promise<AccountSession> {
  return send<AccountSession>("/api/auth/claim", { method: "POST", body: { ...claim } });
}

/** Change the account itself. The door answers with the SESSION it just changed
 *  — account, profile and capability — rather than an acknowledgement, so the
 *  caller can adopt it instead of reloading. Typed as the session for that
 *  reason: a shape nobody reads is how "we saved your role" and "the app still
 *  thinks you are a student" shipped at the same time. */
export function updateAccount(patch: {
  name?: string; role?: string; currentPassword?: string; newPassword?: string;
}): Promise<AccountSession> {
  return send<AccountSession>("/api/auth/me", { method: "POST", body: { ...patch } });
}

// ─────────────────────────────────────────────────────────────────────────────
// PROFILE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Read one learner profile.
 *
 * A capability is presented only when this device already holds one. That is
 * not a shortcut: `GET /api/profile` binds an unclaimed secret to the profile on
 * first use, so a device that minted one merely to ASK would be CLAIMING the
 * profile it asked about. A genuine read never takes ownership.
 */
export function readProfile(id: string): Promise<ProfileView> {
  return send<ProfileView>("/api/profile", { query: { id } });
}

/** The same read, saying which of the four things happened. */
export function probeProfile(id: string): Promise<ProfileProbe> {
  return probe<ProfileView>("/api/profile", { query: { id } });
}

export interface ProfileInit {
  /** Omitted when the learner chose no name — never minted here. */
  handle?: string;
  country: string;
  language: string;
  teachingLang?: string;
  answerLang?: string;
  schoolLang?: string;
  grade?: string;
  examples?: string;
  /** Optional because the door is: a profile can be created with nothing but a
   *  country and a language (the anonymous practice path does exactly that),
   *  and enrolment fills the rest in as the learner answers. */
  birthYear?: number | null;
  /** Self-declared teaching context, never inferred from `birthYear`. `null`
   *  clears a declaration the learner no longer wants. */
  instructionalStage?: InstructionalStageId | null;
  goal?: string;
  intent?: string;
  subjects?: SubjectId[];
  board?: string;
  learningStyle?: string;
  spec?: string;
  specLevel?: string;
  exam?: string;
  examDate?: string;
  timePerDay?: number;
  /** One course per subject. The flat spec/specLevel above stay the learner's
   *  FIRST subject, so a single-course reader keeps a true one. */
  subjectCourses?: Partial<Record<SubjectId, SubjectCourse>>;
  onboarded?: boolean;
}

/** Create the learner, and adopt it as this device's — id AND secret, because
 *  without the secret every later write to it is refused and a guest has no
 *  session to fall back on. */
export async function createProfile(init: ProfileInit): Promise<ProfileView> {
  const state = await send<ProfileView>("/api/profile", { method: "POST", body: { ...init } });
  adoptProfile(state);
  return state;
}

/** Change the existing learner. Falls back to creating one when the id this
 *  device holds no longer exists, which is what makes enrolment self-healing
 *  after a store reset. */
export async function saveProfile(
  patch: Partial<ProfileInit> & Record<string, unknown>,
  id?: string | null,
): Promise<ProfileView> {
  const state = await send<ProfileView>("/api/profile", {
    method: "POST",
    body: { ...patch, id: id ?? undefined },
  });
  adoptProfile(state);
  return state;
}

/** Erase the learner's record. Requires the confirmation word the route
 *  demands, so no caller can do this by accident. */
// ── THE CLASSROOM DOORS ─────────────────────────────────────────────────────
//
// A supervised classroom does not use the household roster. The teacher issues a
// PIN, the learner exchanges it here for a SHORT-LIVED session, and the server
// (not the phone) decides when it ends. The returned `secret` is that session
// token — not the learner's permanent capability — which is why the same
// plumbing carries it and why the doors that must refuse a classroom session can
// tell the two apart (lib/server/capability.ts).

export interface KioskSession {
  profile: ProfileState;
  secret: string;
  expiresAt: number;
  classId: string;
  className: string;
  handle: string;
}

export function kioskLogin(input: { classId?: string; joinCode?: string; handle: string; pin: string }): Promise<KioskSession> {
  return send<KioskSession>("/api/kiosk/login", { method: "POST", body: { ...input } });
}

/** Hand the device back. The SERVER ends the session (`deleteKioskSession`), so a
 *  token copied off the handset is dead the moment this succeeds — which clearing
 *  localStorage could never achieve on its own. */
export function kioskLeave(token: string): Promise<Record<string, never>> {
  return send<Record<string, never>>("/api/kiosk/leave", { method: "POST", body: { token } });
}

export async function eraseProfile(id: string): Promise<void> {
  await send<Record<string, never>>("/api/profile", { query: { id, confirm: "ERASE" }, method: "DELETE" });
}

/** Write the profile's identity onto this device. One helper so create and save
 *  cannot disagree about which half of the identity they adopt. */
function adoptProfile(state: ProfileView): void {
  if (state.profile?.id) writeProfileId(state.profile.id);
  if (state.secret) writeSecret(state.secret);
  // A learner created (or saved) on this device is also ADDED TO IT, so the
  // shared-handset screen can offer them back later. This is the one place a
  // profile is adopted from a response, so it is the one place that has to say
  // so — a school enrolling a class would otherwise leave every learner after
  // the first unreachable once the next child enrolled.
  //
  // EXCEPT IN A CLASSROOM. A saved profile in kiosk mode carries a SESSION TOKEN,
  // not a capability, and the roster's entry is exactly the thing this mode
  // exists not to keep: it would outlive the lesson and be offered on the switch
  // screen beside household learners. A lesson is not rememberable — the PIN is
  // the way back in, and the teacher can re-issue it.
  if (state.profile?.id && state.secret && !readKioskSession()) rememberOnDevice(state.profile.handle);
}

// ─────────────────────────────────────────────────────────────────────────────
// LEARNING — the loop itself
// ─────────────────────────────────────────────────────────────────────────────

/** The learner's progress snapshot, optionally for one subject. */
export function progressFor(id: string, subject?: string): Promise<ProgressSnapshot> {
  return send<ProgressSnapshot>("/api/progress", { query: { id, subject } });
}

/**
 * Is this learner still there? THREE answers, not two — and the third is the
 * one that matters offline:
 *
 *   true       the door answered
 *   false      the server answered 404 — a FACT about the learner
 *   "unknown"  we did not reach the server, or it failed to answer (5xx). NO
 *              information at all.
 *
 * Treating "unknown" as "gone" mints a brand-new profile on every flaky
 * connection, which loses the learner the very model the answer was meant to
 * update. Callers that must tell the three apart get them; callers that only
 * want a yes/no can collapse it themselves.
 */
export async function learnerExists(id: string, subject = "maths"): Promise<boolean | "unknown"> {
  try {
    await send<ProgressSnapshot>("/api/progress", { query: { id, subject } });
    return true;
  } catch (e) {
    if (!(e instanceof ApiError)) return "unknown";
    if (e.notFound) return false;
    if (e.unreachable) return "unknown";
    return e.status >= 500 ? "unknown" : false;
  }
}

/** Which rung of the difficulty ladder this draw is at, and whether the
 *  scaffold is OPEN (a learner who is struggling should not have to guess that
 *  help exists). */
export interface ServeTarget {
  reason: "fresh" | "steady" | "stretch" | "repair";
  band: number;
  scaffold: boolean;
  /** DID THIS DRAW ACTUALLY TEST THE LEARNER'S LIVE SLIP?
   *
   *  `reason: "repair"` says the rung was lowered; it does not say the item tests
   *  the belief. Since lib/operations.ts#servePractice started preferring an item
   *  tagged with the learner's live slip, the page can tell the learner that too -
   *  but only when it really happened, which is why this is a fact the SERVE
   *  reports rather than something the page infers from the reason.
   *
   *  A BOOLEAN, NOT THE MISCONCEPTION ID. The tag names the trap the item holds, and
   *  the serve withholds tags with the answer key on purpose (QuestionView); sending
   *  the id would hand the learner a hint about which wrong option is the planted
   *  one. "This one is built to catch your slip" is the part they may know. */
  slipCheck: boolean;
}

export interface ServedQuestionResponse {
  question: ServedQuestion | null;
  /** True when the server re-framed the item for a second surface. */
  reframed?: boolean;
  /** Whether a second surface is possible for this CONCEPT at all — a fact
   *  about the concept rather than a claim about this draw. */
  transferable?: boolean;
  /** Null for a transfer draw and for a due review: there the difficulty is set
   *  by the rule, not by the learner's record, and saying otherwise would be a
   *  reason nobody used. */
  target?: ServeTarget | null;
}

/** Ask for one practice question. `intent: "transfer"` makes the SERVER stage a
 *  re-framed item and attribute transfer credit on grading — the client cannot
 *  claim transfer for an ordinary draw by asking for one. */
export function serveQuestion(id: string, conceptId: string, opts: { lang?: string; intent?: "transfer"; reveal?: boolean } = {}): Promise<ServedQuestionResponse> {
  return send<ServedQuestionResponse>("/api/progress", {
    method: "POST",
    body: { action: "serve", id, conceptId, lang: opts.lang, intent: opts.intent, reveal: opts.reveal },
  });
}

export interface AnswerVerdict {
  correct: boolean;
  answerIndex: number | null;
  explanation: string;
  streak?: number;
  mastery?: number;
  misconceptionId: string | null;
  /** What the option the learner PICKED represents, when the question family
   *  authored a note for it. Absent for a padded near-miss, for a family nobody
   *  has written for, and always absent on a correct answer. */
  choiceNote?: string | null;
  flare?: FlarePayload | null;
  demonstrated?: { mode?: string; hints?: number; source?: string; retained?: boolean };
  /** The ledger already holds this submission (a replayed offline answer).
   *  There is no fresh verdict to show, and the surface says so. */
  duplicate?: boolean;
}

/** What happened to one answer — three outcomes, no fourth. */
export type AnswerOutcome =
  | { kind: "graded"; verdict: AnswerVerdict }
  | { kind: "offline" }
  | { kind: "error"; status: number; code: string };

/**
 * Send one answer. This is the ONLY write that must survive a dead connection,
 * so it goes through the offline queue: a failure the server would repeat is
 * reported, and a failure a later attempt could fix is HELD on the device and
 * replayed through this same operation when the connection returns.
 *
 * The caller never declares mode, hint count or retention credit — the server
 * derives all three from what it actually handed out.
 */
/** One of an authored lesson's own assessment items, graded on the server.
 *
 *  The capability secret travels on the request exactly as it does for every
 *  other write — `send` attaches it — so this door has no separate authority.
 *  The server decides whether the item is gradable at all: an item without a
 *  deterministic key answers 400 "not gradable" and the page shows the marking
 *  criteria instead of inventing a verdict. */
export interface LessonCheckCriterion {
  id: string;
  kind?: "method" | "accuracy" | "evidence";
  label: string;
  awarded: number;
  marks: number;
  met: boolean;
  why: string;
}

export interface LessonCheckPart {
  partId: string;
  awarded: number;
  marks: number;
  correct: boolean;
  criteria: LessonCheckCriterion[];
}

export interface LessonCheckResult {
  correct: boolean;
  /** This submission was already in the ledger, so it was recognised rather
   *  than recorded a second time. The verdict is still the item's. */
  duplicate?: boolean;
  modelAnswer: string;
  marking: string[];
  /** Authored item-level feedback, returned only after the item is answered so
   *  the key is never sent with the question. */
  feedback?: { correct: string; incorrect: string };
  /** Present for a structured item: the total and the independently marked
   *  parts. A partial result is still `correct: false`, but the score says how
   *  much was earned and is what the evidence ledger records. */
  awarded?: number;
  marks?: number;
  parts?: LessonCheckPart[];
}

/** The English authored lesson, fetched after first paint so the lesson page's
 *  client bundle does not carry all 136 lessons. A 404 means this concept has
 *  no authored lesson. */
export async function englishLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/authored-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Swahili draft lesson, fetched only when the learner chose Swahili.
 *  This goes through the same transport as every other read; a page must not
 *  call `fetch` directly. A 404 means this concept has no Swahili draft. */
export async function swahiliLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/swahili-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The French draft lesson, fetched only when the learner chose French.
 *  This goes through the same transport as every other read; a page must not
 *  call `fetch` directly. A 404 means this concept has no French draft. */
export async function frenchLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/french-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Portuguese draft lesson, fetched only when the learner chose Portuguese.
 *  This goes through the same transport as every other read; a page must not
 *  call `fetch` directly. A 404 means this concept has no Portuguese draft. */
export async function portugueseLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/portuguese-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Bengali draft lesson, fetched only when the learner chose Bengali as the
 *  teaching language. A 404 means this concept has no Bengali draft. */
export async function bengaliLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/bengali-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Hausa draft lesson, fetched only when the learner chose Hausa as the
 *  teaching language. A 404 means this concept has no Hausa draft. */
export async function hausaLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/hausa-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Amharic draft lesson, fetched only when the learner chose Amharic as the
 *  teaching language. A 404 means this concept has no Amharic draft. */
export async function amharicLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/amharic-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Indonesian draft lesson, fetched only when the learner chose Indonesian as the
 *  teaching language. A 404 means this concept has no Indonesian draft. */
export async function indonesianLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/indonesian-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Vietnamese draft lesson, fetched only when the learner chose Vietnamese as the
 *  teaching language. A 404 means this concept has no Vietnamese draft. */
export async function vietnameseLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/vietnamese-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Arabic draft lesson, fetched only when the learner chose Arabic.
 *  This goes through the same transport as every other read; a page must not
 *  call `fetch` directly. A 404 means this concept has no Arabic draft. */
export async function arabicLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/arabic-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Hindi draft lesson, fetched only when the learner chose Hindi as the
 *  teaching language. A 404 means this concept has no Hindi draft. */
export async function hindiLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/hindi-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

/** The Spanish draft lesson, fetched only when the learner chose Spanish.
 *  This goes through the same transport as every other read; a page must not
 *  call `fetch` directly. A 404 means this concept has no Spanish draft. */
export async function spanishLesson(conceptId: string): Promise<AuthoredLesson | null> {
  const json = await send<{ lesson?: AuthoredLesson }>(
    `/api/spanish-lesson/${encodeURIComponent(conceptId)}`,
    { method: "GET", tolerate: [404] },
  );
  return json.lesson ?? null;
}

export function lessonCheck(input: {
  id: string;
  conceptId: string;
  itemId: string;
  answer?: string;
  answers?: readonly string[];
  working?: readonly string[];
  /** The lesson language, so the server marks against the same draft lesson the
   *  learner is reading and returns its model answer and marking. */
  language?: string;
  /** Retained for callers that queue a submission, but a lesson item is one
   *  recorded attempt: the server derives the ledger id from the learner,
   *  concept and item, so a reload or a new browser token cannot count twice. */
  submissionId?: string;
  secret?: string | null;
}): Promise<LessonCheckResult> {
  return send<LessonCheckResult>("/api/progress", {
    method: "POST",
    body: {
      action: "lessonCheck",
      id: input.id,
      conceptId: input.conceptId,
      itemId: input.itemId,
      submissionId: input.submissionId,
      language: input.language,
      answer: input.answer,
      answers: input.answers,
      working: input.working,
      secret: input.secret ?? undefined,
    },
    // A marked lesson item IS recorded learner work: the app re-reads the
    // record on success so the lesson, Home and My Evidence agree at once.
    recorded: true,
    recordedConceptId: input.conceptId,
  });
}

/** Mark one Number checkpoint item.
 *
 *  A SEPARATE DOOR FROM `lessonCheck`, and the separation is the assessment
 *  validity: checkpoint items are written for the paper and appear in no
 *  lesson, and the server records the attempt as `assessment` evidence under a
 *  `checkpoint:` id rather than incrementing the lesson's own counters. */
export function checkpointCheck(input: {
  id: string;
  checkpointId: string;
  itemId: string;
  answer?: string;
  answers?: readonly string[];
  working?: readonly string[];
  secret?: string | null;
}): Promise<LessonCheckResult> {
  return send<LessonCheckResult>("/api/progress", {
    method: "POST",
    body: {
      action: "checkpointCheck",
      id: input.id,
      checkpointId: input.checkpointId,
      itemId: input.itemId,
      answer: input.answer,
      answers: input.answers,
      working: input.working,
      secret: input.secret ?? undefined,
    },
    recorded: true,
  });
}

export interface ProbabilityActivityResult {
  correct: boolean;
  modelAnswer: string;
  feedback: string;
  fields?: { key: string; label: string; correct: boolean; modelAnswer: string }[];
}

/** Submit a structured probability activity (Venn regions or tree values).
 *
 *  The client sends what the learner chose and nothing else. The server owns
 *  the expected regions, the rational comparison and the evidence event, so a
 *  modified browser cannot turn a wrong diagram into a recorded success. */
export function probabilityActivity(input: {
  id: string;
  conceptId: string;
  activityId: string;
  response: string | string[] | Record<string, string>;
  secret?: string | null;
}): Promise<ProbabilityActivityResult> {
  return send<ProbabilityActivityResult>("/api/progress", {
    method: "POST",
    body: {
      action: "probabilityActivity",
      id: input.id,
      conceptId: input.conceptId,
      activityId: input.activityId,
      response: input.response,
      secret: input.secret ?? undefined,
    },
    recorded: true,
    recordedConceptId: input.conceptId,
  });
}

export async function answerQuestion(
  input: {
    id: string;
    conceptId: string;
    questionId: string;
    lang?: string;
    ms?: number;
    /** Minted here by default. Two genuine attempts at one question are two
     *  submissions and stay two ledger events; the same submission replayed is
     *  one — so the token belongs to the ACT of answering, not to the question. */
    submissionId?: string;
    deviceAt?: number;
  } & (
    | { choiceIndex: number }
    | { numericAnswer: string }
    | { fractionAnswer: { numerator: string; denominator: string } }
    | { pairAnswer: { x: string; y: string } }
  ),
): Promise<AnswerOutcome> {
  const { id, conceptId, questionId, lang, ms, ...given } = input;
  const submissionId = input.submissionId ?? newSubmissionId();
  const deviceAt = input.deviceAt ?? Date.now();
  const outcome = await postAnswer(
    "/api/progress",
    { action: "answer", id, conceptId, questionId, lang, ms, ...given },
    submissionId,
    deviceAt,
  );
  if (outcome.kind === "held") return { kind: "offline" };
  if (outcome.kind === "refused") {
    // A refusal retrying cannot fix. The server's own reason rides back so the
    // learner is told what was refused ("that is not a number", "stale or
    // unknown question") rather than shown a status code.
    const refusedBody = (await safeJson(outcome.res)) as { error?: unknown } | null;
    return { kind: "error", status: outcome.status, code: typeof refusedBody?.error === "string" ? refusedBody.error : "" };
  }
  const j = (await safeJson(outcome.res)) as Record<string, unknown> | null;
  if (!j) return { kind: "error", status: outcome.res.status, code: "" };
  // THE SERVER CONFIRMED IT. Announce only now — `held` above is an answer
  // waiting in the offline queue, and telling the rest of the app it is
  // recorded would be a claim the server has not made.
  announceRecorded({ conceptId, source: "practice" });
  if (j.duplicate === true) {
    return {
      kind: "graded",
      verdict: {
        correct: j.correct === true,
        answerIndex: null,
        explanation: "",
        misconceptionId: null,
        flare: null,
        duplicate: true,
      },
    };
  }
  return {
    kind: "graded",
    verdict: {
      correct: j.correct === true,
      answerIndex: typeof j.answerIndex === "number" ? j.answerIndex : null,
      explanation: typeof j.explanation === "string" ? j.explanation : "",
      streak: typeof j.streak === "number" ? j.streak : undefined,
      mastery: typeof j.mastery === "number" ? j.mastery : undefined,
      misconceptionId: typeof j.misconceptionId === "string" ? j.misconceptionId : null,
      choiceNote: typeof j.choiceNote === "string" ? j.choiceNote : null,
      flare: (j.flare as FlarePayload | null) ?? null,
      demonstrated: j.demonstrated as AnswerVerdict["demonstrated"],
    },
  };
}

async function safeJson(res: Response): Promise<unknown> {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

/** One hint level. A string is ready to show; the object form carries a
 *  dictionary key so the SAME hint renders in the learner's language instead of
 *  the language the hint table happened to be authored in. */
export interface HintPayload {
  hint?: string | { text?: string; key?: string };
  [k: string]: unknown;
}

/** Open one hint level. The server counts what it hands out; that count is what
 *  decides whether a later correct answer counts as independent work, so the
 *  client never reports it. */
export function hint(id: string, conceptId: string, questionId: string, level: number): Promise<HintPayload> {
  return send("/api/progress", { method: "POST", body: { action: "hint", id, conceptId, questionId, level } });
}

/** Grade one micro-diagnostic probe: did the learner miss the CONCEPT or just
 *  the execution? That distinction is the whole point of asking. */
export function microCheck(
  id: string, conceptId: string, misconceptionId: string, questionId: string, choiceIndex: number,
): Promise<{ status: MicroDiagStatus; correct: boolean; explanation: string }> {
  return send("/api/progress", {
    method: "POST",
    body: { action: "micro", id, conceptId, misconceptionId, questionId, choiceIndex },
  });
}

/** Open Starter Mode for a served question: the four-step problem-initiation
 *  scaffold. The learner's own givens/goal text stays on the device. */
export function starterView(id: string, conceptId: string, questionId: string): Promise<StarterView> {
  return send<StarterView>("/api/progress", { method: "POST", body: { action: "starter", id, conceptId, questionId } });
}

/** Grade the bridge pick. A wrong pick still completes the flow — teaching, not
 *  gating. */
export function starterPick(id: string, conceptId: string, questionId: string, choiceIndex: number): Promise<StarterReveal> {
  return send<StarterReveal>("/api/progress", {
    method: "POST",
    body: { action: "starterPick", id, conceptId, questionId, choiceIndex },
  });
}

/** ONE ITEM, WORKED IN FULL, for the lesson's worked example.
 *
 *  Profile-less and ungraded on purpose: it returns the key and the explanation
 *  because that is what a worked example IS, and it takes no seed so it cannot
 *  be turned into an oracle for the question on screen. The route
 *  (app/api/worked-example/route.ts) carries the reasoning. */
export function workedExample(conceptId: string, lang: string, target?: number): Promise<WorkedExampleView> {
  return send<WorkedExampleView>("/api/worked-example", { query: { conceptId, lang, target } });
}

/** A peer's own words about whether they can explain this concept. */
export function peerMark(id: string, conceptId: string, strong: boolean): Promise<Record<string, unknown>> {
  return send("/api/progress", { method: "POST", body: { action: "peer", id, conceptId, strong } });
}

// ── The decision, the plan, the record ──────────────────────────────────────

/** One recommended action, as the decision door emits it. */
export interface NextAction {
  conceptId: string;
  kind?: string;
  reason?: string;
  evidenceIds?: string[];
  projectionVersion?: number;
  [k: string]: unknown;
}

export interface NextTask {
  actions: NextAction[];
  decision: { projectionVersion: number; evidenceEvents: number; unprojectable: number };
  snapshot: { touched: number; strong: number; due: number };
  /** Subjects whose course is still unchosen, named field by field: their plan
   *  is provisional until one is picked, and the consumer is told rather than
   *  left to trust the fallback. */
  courseGaps: CourseGap[];
}

/** What should this learner do next — decided from their own record. */
export function nextTask(id: string): Promise<NextTask> {
  return send<NextTask>("/api/next", { query: { id } });
}

/** The mastery map and its narrative for one subject: which concepts THIS
 *  learner is weak at, in the order the engine would teach them. */
export function pathFor(id: string, subject: string): Promise<{ path: PathStep[] }> {
  return send<{ path: PathStep[] }>("/api/path", { query: { id, subject } });
}

export interface LedgerPage {
  learnerId: string;
  cursor: number;
  count: number;
  total: number;
  events: EvidenceEvent[];
  projection: LearnerProjection;
  deepReconcile: { compared: number; projectionVersion: number; differences: number; unprojectable: number; note: string };
  impact: unknown;
  provenanceNote: string;
}

/** The learner's own ledger. Held to the capability exactly as a write is: a
 *  wrong token is a refusal, never an empty record. */
export function ledger(id: string, since?: number): Promise<LedgerPage> {
  return send<LedgerPage>("/api/evidence", { query: { id, since } });
}

export interface StudySession {
  conceptId: string;
  kind?: string;
  /** How many answers the session is for. Always present on a live session —
   *  the resume chip counts against it. */
  target: number;
  startedAt: number;
  asked: number;
  correct: number;
  independentCorrect: number;
  complete: boolean;
  /** The metrics the session STARTED from, so "did this session move the
   *  model?" is answerable. The ledger itself is never exposed. */
  before?: Record<string, unknown>;
}

export interface SessionView {
  session: StudySession | null;
  /** The previous finished session, as a summary rather than a live session. */
  lastSession: Record<string, unknown> | null;
}

export function sessionState(id: string): Promise<SessionView> {
  return send<SessionView>("/api/session", { query: { id } });
}

export function startSession(id: string, conceptId: string, opts: { kind?: string; target?: number } = {}): Promise<{ session: StudySession; resumed: boolean; lifecycle: string }> {
  return send("/api/session", { method: "POST", body: { action: "start", id, conceptId, ...opts } });
}

export function finishSession(id: string, conceptId: string): Promise<Record<string, unknown> & { lifecycle?: string }> {
  return send("/api/session", { method: "POST", body: { action: "finish", id, conceptId } });
}

// ── The diagnostic ──────────────────────────────────────────────────────────

export interface DiagnosticQuestion {
  /** The question this step serves, or null when the ladder for this concept is
   *  exhausted and the sitting moves on. */
  question?: ServedQuestion | null;
  /** TRUE when the server refused to start: the learner's course is not
   *  complete. `missing` names the fields the course screen must collect. A
   *  diagnostic is never started from a fallback tier. */
  courseIncomplete?: boolean;
  missing?: CourseField[];
  /** Present when the course could supply fewer than the minimum number of
   *  eligible concepts. The sitting still uses what the course HAS; it does not
   *  borrow concepts from outside the course. */
  limitation?: DiagnosticCoverageLimitation;
  /** The NEXT question, offered after an answer so the feedback can be read
   *  before the screen moves — the client never serves its own sequence. */
  next?: ServedQuestion | null;
  conceptId?: string;
  ladder?: unknown;
  sessionKey?: string;
  /** True when this call picked up a sitting already in progress. */
  resumed?: boolean;
  /** How many questions this sitting has asked so far. */
  asked?: number;
  /** The server's simulated length for an adaptive sitting: a MEASURED
   *  estimate, not a fiction, and "about" is exactly what it means. */
  estimate?: number;
  correct?: boolean;
  explanation?: string;
  answerIndex?: number | null;
  [k: string]: unknown;
}

export interface DiagnosticResultPayload {
  sessionKey?: string;
  /** The report the sitting produced. Committed server-side as ONE
   *  `diagnostic_completed` event before this is returned. */
  result?: DiagnosticResult | null;
  [k: string]: unknown;
}

export type DiagnosticAction = "start" | "answer" | "skip" | "finish";

/**
 * One call into the adaptive diagnostic.
 *
 * `start` RESUMES rather than replaces — a learner who leaves and returns
 * continues the measurement instead of silently beginning a second one — and
 * `finish` commits exactly one `diagnostic_completed` event.
 */
export function diagnose(input: {
  id: string;
  subject: string;
  action: DiagnosticAction;
  lang?: string;
  kind?: "baseline" | "retest" | "probe";
  reveal?: boolean;
  questionId?: string;
  chosen?: number;
  certainty?: "sure" | "unsure";
}): Promise<DiagnosticQuestion & DiagnosticResultPayload> {
  return send("/api/diagnostic", {
    method: "POST",
    body: { ...input },
    // An answered, skipped or closed sitting moves the learner's record; a
    // served question does not. A starting point that has just been measured
    // must reach Home without a reload.
    recorded: input.action === "answer" || input.action === "skip" || input.action === "finish",
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT AND PRODUCTION — questions, papers, packs
// ─────────────────────────────────────────────────────────────────────────────

export interface PaperBundle {
  paper: BuiltPaper;
  /** The qualification's own name (a proper noun — never translated). */
  qualification: string;
  level: string;
  specId: string;
  /** "engine" means the deterministic bank wrote every question. Anything the
   *  model added is counted and disclosed; nothing is presented as AI that is
   *  not. */
  source: "engine" | "ai" | "mixed";
  aiQuestions: number;
  engineQuestions: number;
  ai?: unknown;
  specs?: unknown;
}

/** One paper a learner can sit, as the list offers it. `authored` distinguishes
 *  a real board paper from the generic paper built for a course that has none:
 *  the two look identical on screen otherwise. */
export interface PaperListEntry {
  id: string;
  name: string;
  subject: SubjectId;
  minutes: number;
  marks: number;
  calculator: boolean;
  /** The awarding body, when this is one board's paper. AQA and Edexcel publish
   *  identically named GCSE maths papers, so without it the picker showed two
   *  rows a learner could not tell apart. */
  board?: string | null;
  authored: boolean;
  /** WHAT THE SHAPE IS (lib/papers#PaperBasis): "published" means the awarding
   *  body publishes this structure and `source` cites it; "modelled" means
   *  OpenMind built it to the qualification's band and no board structure is
   *  claimed. The picker says which, per row, because the two are otherwise
   *  identical on screen and only one of them is the learner's exam. */
  basis?: "published" | "modelled";
  /** The URL a published shape was read from, where one is on file. NOT `source`
   *  — that is the CONTENT ORIGIN the licence model reads (lib/content-rights.ts). */
  shapeSource?: string | null;
  /** One line of caveat about the shape, where it needs one (a body that
   *  publishes its papers and hours but not its item counts). */
  shapeNote?: string | null;
  /** Built from THIS learner's own record — the one paper on the list whose
   *  questions depend on what they have answered, so the picker says so rather
   *  than leaving its name to carry the whole claim. */
  needs?: boolean;
}

export interface PaperListBundle {
  qualification: string;
  level: string;
  papers: PaperListEntry[];
  /** Whether a model is configured at all — the page never promises an AI paper
   *  a deployment cannot write. */
  ai?: { enabled: boolean; provider: string | null; model: string | null } | null;
}

/** The papers this deployment can serve for one course. */
export function paperList(query: { id?: string; subject?: string; lang?: string; spec?: string; level?: string }): Promise<PaperListBundle> {
  return send<PaperListBundle>("/api/paper", { query: { ...query, list: 1 } });
}

/** Build one paper. Deterministic first; AI only fills slots the engine could
 *  not, and anything the AI wrote is disclosed as such. */
export function paperFor(query: Query): Promise<PaperBundle> {
  return send<PaperBundle>("/api/paper", { query });
}

export interface PaperMarking {
  result: PaperResult;
  /** The misconception-level analysis, in the shape lib/paper-analysis.ts
   *  defines for the panel that renders it. Opaque here on purpose: the api
   *  layer carries it, it does not interpret it. */
  analysis: unknown;
  conceptsTested: Array<{ id: string; title: string; subject: string }>;
  name: string;
  minutes: number;
  calculator: boolean;
  /** Present only when the sitting was recorded against a learner. */
  recorded?: boolean;
  /** Always true: a marked paper is an estimate, and the UI says so rather than
   *  presenting a grade as a result. */
  gradeIsEstimate: true;
}

/** Mark a paper. With an id the result is also recorded as evidence; without
 *  one the paper is still marked and nothing is stored. */
export function markPaper(input: { paperId: string; answers: Record<string, number>; numericAnswers?: Record<string, string>; structuredAnswers?: Record<string, string[]>; structuredWorking?: Record<string, string[]>; id?: string; lang?: string }): Promise<PaperMarking> {
  return send<PaperMarking>("/api/paper", { method: "POST", body: { ...input } });
}

export interface PersonalPaperEntry {
  id: string;
  title: string;
  board?: string;
  /** The learner typed this, so it is whatever they typed — not normalised. */
  year?: string | number;
  questionCount: number;
  createdAt?: number;
}

export interface MyPaperBundle {
  papers: PersonalPaperEntry[];
  rights: unknown;
}

export function myPapers(id: string): Promise<MyPaperBundle> {
  return send<MyPaperBundle>("/api/my-paper", { query: { id } });
}

/** Create or mark one of the learner's OWN papers. The route accepts marks and
 *  concept tags only — never question text — so a personal paper cannot become
 *  a content store by accident. */
export function myPaperAction(input: { action: "create" | "mark"; id: string; [k: string]: unknown }): Promise<Record<string, unknown>> {
  return send("/api/my-paper", { method: "POST", body: { ...input } });
}

export interface PackBundle {
  packs: StudyPack[];
}

export function packsFor(conceptId: string): Promise<PackBundle> {
  return send<PackBundle>("/api/packs", { query: { conceptId } });
}

export function packAction(input: { action: "create" | "fork" | "helpful"; id: string; [k: string]: unknown }): Promise<Record<string, unknown>> {
  return send("/api/packs", { method: "POST", body: { ...input } });
}

/** Everything this learner can take offline, in one payload: the decision,
 *  today's actions, weak areas, the review queue, progress and the lessons.
 *  `summary` is what the offline page reports, and a learner who downloads a
 *  pack deserves it to be the pack they got. */
export interface MyPack {
  exportedAt: number;
  profile: Record<string, unknown>;
  summary?: { activities?: number; due?: number };
  today: unknown[];
  weakAreas: unknown[];
  decision: unknown;
  review: unknown;
  progress: unknown;
  lessons: unknown;
  note: string;
  [k: string]: unknown;
}

export function myPack(id: string): Promise<MyPack> {
  return send<MyPack>("/api/my-pack", { query: { id } });
}

/**
 * The teacher's class pack, as a DOWNLOAD.
 *
 * The browser must fetch this one itself (it is an `<a href>`, not a `fetch`),
 * so it cannot go through `send` and the capability has to be built here rather
 * than spelled out at the link. It was spelled out at the link once, and a
 * teacher pressing Print got `{"error":"missing id"}` in a new tab — the pack
 * carries the week's answer key, so the door answers a member of the class and
 * nobody else, and a link that forgets the token fails in a way that looks like
 * the product being broken.
 */
export function classPackUrl(clsId: string, me: string, format: "html" | "json"): string {
  return buildUrl("/api/pack-export", { id: clsId, me, format }, capabilityFor("/api/pack-export", "GET"), "GET");
}

/** Free-text → the concept the learner means, plus the runners-up. `confident`
 *  is false when nothing cleared the signal floor: an honest "not sure" rather
 *  than the best of a bad set presented as an answer. */
export function matchText(text: string): Promise<{ match: MatchResult | null; alternatives: MatchResult[] }> {
  return send("/api/match", { method: "POST", body: { text } });
}

/** One tutor turn. Context is the SERVER's to assemble from the learner's own
 *  record; the client sends the question, not the history. */
export function tutorTurn(input: {
  conceptId: string;
  message: string;
  language: string;
  /** The question AS THE SCREEN SHOWS IT — context for the reply, never a fact
   *  about the serve, which is computed from the learner's own projection. */
  question?: string;
  /** Whose turn this is. Omitted for a signed-out visitor, who gets a
   *  concept-grounded reply; presenting an id without its capability is a
   *  refusal rather than a quiet downgrade. */
  id?: string | null;
}): Promise<{
  reply: string; mode?: string; answerSource?: string; labelKey?: string;
  aiUnavailable?: boolean; ai?: unknown; grounding?: unknown;
}> {
  return send("/api/tutor", { method: "POST", body: { ...input } });
}

/** The public concept genome: prerequisites, unlocks, generators, misconceptions. */
export function concepts(query: { concept?: string; subject?: string }): Promise<Record<string, unknown>> {
  return send("/api/concepts", { query });
}

// ─────────────────────────────────────────────────────────────────────────────
// PEOPLE — classes, assignments, rooms
// ─────────────────────────────────────────────────────────────────────────────

/** The classes this learner belongs to (as a teacher, or as a member).
 *
 *  WHAT EACH ONE CONTAINS DEPENDS ON WHAT THE CALLER IS TO IT, and that is the
 *  server's decision, not this call's: a class they TEACH arrives with its full
 *  live roster and its join code, one they merely attend arrives sanitised to
 *  their own row (lib/server/class-view#memberRoster). `teaching` is the
 *  server's answer to "is there a teacher console here at all?" — the page uses
 *  it to decide between the console and the teacher door, so a learner is never
 *  shown a join code or a classmate's evidence to begin with. */
export function classes(me: string): Promise<{ classes: ClassRoster[]; teaching: boolean }> {
  return send("/api/classes", { query: { me } });
}

// ── PAPER ASSESSMENT ────────────────────────────────────────────────────────
// The printable lesson and its key are content; the mark is a write about a
// learner. All three therefore go through the same operation seam as the rest
// of the product, so the form cannot invent a route of its own.
export interface AuthoredLessonIndexItem {
  conceptId: string;
  title: string;
  subject: string;
  version: string;
  review: string;
}

export interface AuthoredLessonPaperItems {
  conceptId: string;
  title: string;
  subject: string;
  version: string;
  review: string;
  items: { id: string; prompt: string; kind: string; max: number; section: string }[];
}

export function authoredLessons(): Promise<{ lessons: AuthoredLessonIndexItem[] }> {
  return send("/api/authored-lessons");
}

export function authoredLessonPaperItems(conceptId: string): Promise<AuthoredLessonPaperItems> {
  return send("/api/authored-lessons", { query: { concept: conceptId } });
}

export function recordPaperMarks(input: {
  clsId: string;
  learnerId: string;
  conceptId: string;
  assessmentVersion: string;
  rubric: string;
  observed: boolean;
  evidenceQuality: "high" | "medium" | "low";
  groupId?: string | null;
  items: { questionId: string; awarded: number; max: number }[];
}): Promise<{ accepted: number; duplicates: number; provenance: string; observed: boolean; countsTowardsMastery: boolean; note: string }> {
  return send("/api/teacher/paper", { method: "POST", body: { ...input } });
}

export function classById(id: string, me: string): Promise<{ cls: ClassRoster }> {
  return send("/api/classes", { query: { id, me } });
}

// ── THE LIVE CLASSROOM ──────────────────────────────────────────────────────
// The room is read from the server and mutated only through this operation.
// The stream URL is an operation too, so no component has to know a route name
// (or accidentally build a second one).

export interface ClassroomData {
  session: ClassroomSessionView | null;
  availableConcepts: { id: string; title: string }[];
  reviewGate: string | null;
}

export interface ClassroomActionResult {
  session?: ClassroomSessionView | null;
  error?: string;
}

export function classroom(clsId: string): Promise<ClassroomData> {
  return send<ClassroomData>("/api/classroom", { query: { cls: clsId } });
}

/** The 409 body is an ANSWER (paused, ended, already live), not a transport
 *  failure, so it is tolerated and returned to the screen that explains it. */
export function classroomAction(clsId: string, body: Record<string, unknown>): Promise<ClassroomActionResult> {
  return send<ClassroomActionResult>("/api/classroom", {
    method: "POST",
    body: { clsId, ...body },
    tolerate: [409],
  });
}

export function classroomStreamUrl(clsId: string): string {
  return buildUrl("/api/classroom/stream", { cls: clsId }, capabilityFor("/api/classroom/stream", "GET"), "GET");
}

/** The evidence door used by an offline queue. Its URL belongs here, beside
 *  every other route name; an offline page must not spell it again. */
export const EVIDENCE_DOOR = "/api/evidence";

export interface OfflinePackList {
  concepts: {
    id: string;
    title: string;
    subject: string | null;
    review: string;
    language?: string;
    requestedLanguage?: string;
    teachingTranslated?: boolean;
    questionLanguage?: string;
    complete?: boolean;
    /** Exact UTF-8 bytes of the JSON pack the download returns. Present so a
     *  learner sees the data cost before tapping, rather than after. */
    bytes?: number;
  }[];
  requestedLanguage?: string;
  rights?: string;
}

export function offlinePackList(id: string, secret: string | null): Promise<OfflinePackList> {
  return send<OfflinePackList>("/api/offline-pack", { query: { list: "1", id, secret: secret ?? undefined } });
}

export function offlinePack(id: string, secret: string | null, concept: string): Promise<Record<string, unknown>> {
  return send<Record<string, unknown>>("/api/offline-pack", { query: { concept, id, secret: secret ?? undefined } });
}

/** The exact data cost of one lesson: pack JSON plus its checked-in audio. */
export interface OfflineLessonMeta {
  conceptId: string;
  jsonBytes: number;
  audioBytes: number;
  totalBytes: number;
  frames: { id: string; bytes: number }[];
}

export function offlinePackMeta(id: string, secret: string | null, concept: string): Promise<OfflineLessonMeta> {
  return send<OfflineLessonMeta>("/api/offline-pack", { query: { meta: "1", concept, id, secret: secret ?? undefined } });
}

/** One saved lesson's audio file, fetched through the transport seam. */
export function lessonAudioBlob(path: string): Promise<Blob> {
  return fetchAssetBlob(path);
}

/** ONE member's evidence in detail — the "what can this student demonstrate?"
 *  read. The door answers the class's TEACHER only (a member who is not the
 *  teacher is a 403), which is the server's rule, not this call's: a surface
 *  cannot widen it by asking. `learnerId` is identity — never a handle, since a
 *  class can hold two learners under one name. */
export function classMember(me: string, clsId: string, learnerId: string): Promise<{ member: ClassMemberEvidence }> {
  return send("/api/classes", { query: { me, id: clsId, learner: learnerId } });
}

export function classAction(input: {
  /** `provision` and `revoke` are the classroom credential's two acts. They are
   *  in the union because the school console needs them, not because a learner
   *  route may ask for them: the door authorises them by ACCOUNT
   *  (lib/server/authority.ts) and refuses a profile capability outright. */
  action: "create" | "join" | "report" | "update" | "provision" | "revoke"
    | "invite-teacher" | "remove-teacher" | "rotate-code" | "revoke-code"
    | "remove-member" | "leave";
  id?: string;
  [k: string]: unknown;
}): Promise<Record<string, unknown>> {
  return send("/api/classes", { method: "POST", body: { ...input } });
}

/** One learner's own row on an assignment — a projection of THEIR ledger, so a
 *  panel can never carry a number the client computed differently, and never
 *  another member's work. */
export interface AssignedWork {
  assignment: Assignment;
  className: string;
  subject: SubjectId;
  mine: AssignmentMemberProgress;
}

/** A class the caller OWNS, with the concepts it may be set work on — computed
 *  by the door from the class's own declared curriculum, so a picker cannot
 *  offer something the door would refuse. */
export interface AssignableClass {
  id: string;
  name: string;
  subject: string | null;
  specificationId: string | null;
  assignable: string[];
  /** Curriculum concepts that exist but are waiting for educator review.
   *  The picker uses this to distinguish "no curriculum" from "the curriculum
   *  is here, but the content gate is closed" — two different teacher actions. */
  awaitingReview?: number;
}

export interface AssignmentBundle {
  assigned: AssignedWork[];
  monitor: AssignmentMonitor[];
  classes: AssignableClass[];
}

export function assignments(me: string): Promise<AssignmentBundle> {
  return send<AssignmentBundle>("/api/assignments", { query: { me } });
}

export function assignmentAction(input: { action: "create" | "remove" | "publish" | "close"; id: string; clsId?: string; [k: string]: unknown }): Promise<Record<string, unknown>> {
  return send("/api/assignments", { method: "POST", body: { ...input } });
}

// §8 · THE EVIDENCE-TO-INTERVENTION LOOP. A teacher's door: the findings are
// derived SERVER-SIDE from the members' own ledgers, and every action answers
// the class's own teacher only. The shapes here are the DOOR's — local
// interfaces, because lib/types.ts stays free of anything a surface cannot read.

/** One finding, as the door derives it (lib/server/needs.ts). */
export interface ClassNeedView {
  id: string;
  conceptId: string;
  kind: "misconception" | "weak_rate" | "hint_dependent" | "prereq_gap" | "unmeasured";
  misconceptionId?: string;
  eligible: number;
  withEvidence: number;
  unmeasured: number;
  showing: number;
  unaidedRate: number | null;
  handles: string[];
  evIds: string[];
  thin: boolean;
  from: number;
  nowMs: number;
}

/** The record behind an open intervention, as the door stores it. */
export interface InterventionView {
  id: string;
  conceptId: string;
  kind: ClassNeedView["kind"];
  status: "proposed" | "assigned" | "declined" | "resolved" | "superseded";
  /** The intervention definition version the record was proposed under. */
  version: number;
  ownerId: string;
  createdAt: number;
  assignedAt?: number;
  baseAt?: number;
  assignmentId?: string;
  targetHandles?: string[];
  /** What the assignment actually covered, stamped at assign. */
  assignedConceptIds?: string[];
  /** The idea the outcome is read against, stamped at assign. */
  objectiveId?: string;
  finding: ClassNeedView;
}

/** Who needs what, across the classes the caller owns, for Teacher Home. */
export interface CrossClassNeed extends ClassNeedView {
  className: string;
  clsId: string;
}

export interface NeedsBundle {
  needs: ClassNeedView[];
  records: InterventionView[];
  /** Present when the class's curriculum exists but no lesson in it has passed
   *  educator review. The panel must say that instead of claiming the class has
   *  recorded no answers. */
  reviewGate?: { awaitingReview: number } | null;
}

export function needs(me: string, clsId?: string): Promise<NeedsBundle & { className?: string }> {
  return send("/api/needs", { query: clsId ? { me, cls: clsId } : { me } });
}

export interface OutcomeView {
  verdict: "no_baseline" | "incomplete_followup" | "improved" | "no_change" | "still_difficult" | "not_enough_evidence";
  /** The idea the before/after comparison was made on. */
  objectiveId: string;
  members: Array<{
    handle: string;
    learnerId: string;
    before: { asked: number; correct: number };
    after: { asked: number; correct: number; unaided: { asked: number; correct: number }; hinted: { asked: number; correct: number } };
    untouchedAfter: boolean;
  }>;
  unmeasured: string[];
  baseAt: number;
}

export function needAction(input: {
  action: "propose" | "assign" | "decline" | "read" | "decide";
  id: string;
  clsId: string;
  [k: string]: unknown;
}): Promise<Record<string, unknown>> {
  return send("/api/needs", { method: "POST", body: { ...input } });
}

export function rooms(): Promise<{ rooms: StudyRoom[] }> {
  return send("/api/rooms");
}

export function roomAction(input: { action: "create" | "join" | "message" | "fork"; id?: string; [k: string]: unknown }): Promise<Record<string, unknown>> {
  return send("/api/rooms", { method: "POST", body: { ...input } });
}

// ─────────────────────────────────────────────────────────────────────────────
// DEPLOYMENT
// ─────────────────────────────────────────────────────────────────────────────

/** What this deployment is, and what it can actually do offline. Public by
 *  design: it describes the DEPLOYMENT, never a learner. */
export function hubStatus(): Promise<{
  hub: string; version: string; now: number; learners: number; rooms: number;
  classes: number; deployment?: Record<string, unknown>;
}> {
  return send("/api/hub-status");
}

/**
 * One anonymous lesson open.
 *
 * NOT a learner door: the id is a random tab token, and the route stores the
 * subject, lesson and language it is given and nothing else. It presents no
 * capability and the answer carries no learner data, so it does not belong in
 * LEARNER_DOORS.
 */
export interface UsageOpenInput {
  sessionId: string;
  subject: string;
  conceptId: string;
  lang: string;
}

export function recordUsageOpen(input: UsageOpenInput): Promise<{ ok: boolean; counted: boolean }> {
  return send<{ ok: boolean; counted: boolean }>("/api/usage", { method: "POST", body: { ...input } });
}

/** The capability the operations above present, exposed for the two places that
 *  genuinely need the raw token (a download link, a diagnostic read). */
export { ensureSecret };

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT REVIEWS
// ─────────────────────────────────────────────────────────────────────────────

/** A review as the PUBLIC door returns it. The reviewer's account id and email
 *  stay on the server; the display name is enough for a status page. */
export interface ContentReviewView {
  id: string;
  documentId: string;
  decision: ReviewDecision;
  criteria: Record<ReviewCriterionId, boolean>;
  notes: string;
  fingerprint: string;
  reviewer: { name: string; role: string };
  createdAt: number;
}

export interface ContentReviewBundle {
  criteria: readonly { id: ReviewCriterionId; label: string; help: string }[];
  reviews: ContentReviewView[];
}

/** Public review records and the questions a reviewer must answer. */
export function contentReviews(): Promise<ContentReviewBundle> {
  return send("/api/content-review");
}

/** Record a review. Authority is the signed-in teacher account; the body carries
 *  no reviewer identity, so the route cannot be told who to credit. */
export function submitContentReview(
  input: ReviewSubmission,
): Promise<{ review: ContentReviewView; state: "approved" | "draft" }> {
  return send("/api/content-review", { method: "POST", body: { ...input } });
}

/** The assessment layer's current gate status and the test-only fixture list. */
export function assessmentCatalog(): Promise<unknown> {
  return send("/api/assessment");
}

/** One assessment item WITHOUT its key. The server refuses an unservable
 *  blueprint; the fixture door is separately and explicitly named. */
export function assessmentItem(input: { itemId: string; fixture: boolean; blueprintId?: string }): Promise<unknown> {
  const query = new URLSearchParams({ itemId: input.itemId });
  if (input.fixture) query.set("fixture", "1");
  else if (input.blueprintId) query.set("blueprintId", input.blueprintId);
  return send(`/api/assessment?${query.toString()}`);
}

/** Submit a structured assessment response. The server decides marking; this
 *  operation carries the learner's capability and their answers only. */
export function submitAssessment(input: {
  id: string; secret: string; blueprintId: string; itemId: string; fixture: boolean;
  responses: string[]; working: string[]; submissionId?: string;
}): Promise<unknown> {
  return send("/api/assessment", { method: "POST", body: { ...input } });
}

/** Record a human review of an authored lesson. The route derives the reviewer
 *  from the signed-in teaching account; this body carries no identity. */
export function submitLessonReview(
  input: EducatorReviewSubmission,
): Promise<{ review: Record<string, unknown>; tasks: Record<string, unknown>[]; state: ReviewDecision }> {
  return send("/api/lesson-review", { method: "POST", body: { ...input } });
}
