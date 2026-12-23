import { NextResponse } from "next/server";
// The learner transaction, through the port-facing door (lib/server/transaction.ts):
// every action below opens ONE learner's record, and the evidence it records
// travels on that transaction's own connection.
import { withLearnerState } from "@/lib/server/transaction";
import { emptyProgress, isRetentionEvidence } from "@/lib/progress";
// ── THE SERVE'S DECISION LIVES IN lib/operations.ts, NOT HERE ──────────────
// Which band, whether the recall is due, which draw, which served keys are
// excluded and what gets staged: one operation, because the published static
// build answers a serve too — with no server and no disk — and the two must not
// be able to disagree about the same learner. This route keeps what is
// genuinely its own: the capability, the persistence of the staging, and what
// crosses the wire.
import { answerDisposition, noteHint, servePractice, type ServeState } from "@/lib/operations";
import { currentSlip } from "@/lib/learner-model";
import { generateQuestion, hasGenerator, serveView } from "@/lib/questions";
import { gradeChoice, gradeFraction, gradeNumeric, gradePair, parseFractionParts, parseNumericInput, parsePairParts } from "@/lib/answer";
import { difficultyBandFor } from "@/lib/question-bank";
import { applyTerminology, servingCourseFor } from "@/lib/specifications";
import { MISCONCEPTIONS_BY_ID } from "@/lib/misconceptions";
import { pushRecentHit, buildFlare, gradeMicroCheck } from "@/lib/microdiag";
import { buildStarter, viewStarter, gradeConnector } from "@/lib/starter";
import { buildHint } from "@/lib/hints";
import { noteActivity, type SessionLedger } from "@/lib/session";
import { isGuestPracticeProfile } from "@/lib/learner-profile";
import { getConcept } from "@/lib/genome";
import { answerEvidence, deviceClaimAt, hintEvidence, submissionEventId, type EvidenceEvent } from "@/lib/evidence";
import { hasEvidence, readEvidence } from "@/lib/server/evidence";
import { commitAndProjectIn } from "@/lib/server/projection";
// A store that cannot keep this write answers 503 with its reason — never a 500.
import { storeWriteRefusal } from "@/lib/server/write-refusal";
import { authorisedProfile } from "@/lib/server/auth";
import { checkPresentedSecret, classroomSessionFor } from "@/lib/server/capability";
import { learnerLimitKey, pace } from "@/lib/server/limits";
import { ANSWERS_PER_LEARNER } from "@/lib/server/rate-limit";
// AN AUTHORED LESSON'S OWN ASSESSMENT IS GRADED AND RECORDED HERE.
//
// The item is not from the bank, so it has no generated tolerance: the lesson
// carries a deterministic key (lib/lesson-contract.ts#AssessmentItem.check) and
// lib/lesson-assessment.ts is the one rule that compares against it. An item
// with no key returns null and is never graded — a constructed response is
// marked against criteria by a person, not scored by vocabulary.
import { authoredLessonFor } from "@/lib/lessons/authored";
import { gradeAuthoredAssessment, gradeStructuredAssessment } from "@/lib/lesson-assessment";
import { swahiliLessonFor } from "@/lib/lessons/authored/sw";
import { frenchLessonFor } from "@/lib/lessons/authored/fr";
import { portugueseLessonFor } from "@/lib/lessons/authored/pt";
import { spanishLessonFor } from "@/lib/lessons/authored/es";
import { arabicLessonFor } from "@/lib/lessons/authored/ar";
import { hindiLessonFor } from "@/lib/lessons/authored/hi";
import { bengaliLessonFor } from "@/lib/lessons/authored/bn";
import { hausaLessonFor } from "@/lib/lessons/authored/ha";
import { amharicLessonFor } from "@/lib/lessons/authored/am";
import { indonesianLessonFor } from "@/lib/lessons/authored/id";
import { vietnameseLessonFor } from "@/lib/lessons/authored/vi";
// The Number checkpoint's own item bank. It is deliberately NOT an authored
// lesson: these items appear on no lesson page, so sitting the checkpoint is
// new evidence rather than a re-read of a model answer the learner could reveal.
import { numberCheckpointItemFor } from "@/lib/number-checkpoint";
import { gradeLessonInteraction } from "@/lib/lesson-interactions";
// Structured lesson activities are marked from the same pure model the page
// draws: a Venn selection, a region probability, or a completed tree. The client
// supplies the response, never the key.
import { gradeProbabilityActivity, probabilityActivityConcept } from "@/lib/probability-activities";
import type { ProfileState, Question } from "@/lib/types";

/** A choice index must be a real array index: anything else is a client bug,
 *  and recording it as a "wrong answer" would corrupt learning data. */
function validChoice(n: unknown): n is number {
  return typeof n === "number" && Number.isInteger(n) && n >= 0;
}



type Session = ServeState & {
  starter?: Record<string, { q: Question; s: ReturnType<typeof buildStarter> }>;
  /** Interface language: localizes served question stems (q.* keys). */
  lang?: string;
  /** Hint ledger, per served question id. Independence (hint-free proof) is
   *  a server-side fact, not a client-declared number (audit §29). */
  hintsByQ?: Record<string, number>;
  /** The open learning session (lib/session.ts). Activity is incremented here,
   *  where the grading actually happens, so the session's "asked/correct"
   *  counters cannot be inflated by the client. */
  learnSession?: SessionLedger;
};

type ServeBody = { action: "serve"; id: string; conceptId: string; intent?: "transfer"; reveal?: boolean; lang?: string; secret?: string };
interface AnswerBody {
  action: "answer"; id: string; conceptId: string; questionId: string;
  /** Multiple-choice: the picked option's index. Exactly one of this and
   *  `numericAnswer` is present, and which one is decided by the question the
   *  SERVER staged — the client cannot pick the grading rule. */
  choiceIndex?: number;
  /** Numeric entry: the learner's typed text, graded against the item's own
   *  tolerance. Sent as text rather than a parsed number so the server, not the
   *  browser, decides whether it was a number at all. */
  numericAnswer?: string;
  /** A constructed fraction answer: two whole numbers, marked by
   *  cross-multiplication so 2/4 and 1/2 are the same answer. */
  fractionAnswer?: { numerator: string; denominator: string };
  /** A constructed coordinate answer: ordered, because (3, 5) and (5, 3) are
   *  different points. */
  pairAnswer?: { x: string; y: string };
  ms?: number; lang?: string; secret?: string;
  /** The device's name for THIS submission (§ offline sync). Present on every
   *  answer the client sends, so a lost response cannot turn one answer into
   *  two: the ledger event's id is derived from it. */
  submissionId?: string;
  /** The device's claim about when the learner answered. Recorded and
   *  disclosed; never read by the projection. */
  deviceAt?: number;
}
interface PeerBody { action: "peer"; id: string; conceptId: string; strong: boolean; secret?: string }
interface LessonCheckBody {
  action: "lessonCheck"; id: string; conceptId: string; itemId: string;
  /** A single-answer item. Kept for every existing lesson assessment. */
  answer?: string;
  /** A structured item: one entry per part, in the item's own order. */
  answers?: string[];
  /** Optional working for each structured part; a missing entry is no working. */
  working?: string[];
  /** The device's name for THIS attempt at the item. The ledger event id is
   *  derived from it, so a double click, a retry after a dropped response or a
   *  second tab submitting the same attempt is ONE record rather than two. */
  submissionId?: string;
  secret?: string;
  /** The lesson language. A Swahili draft may accept a Swahili word answer that
   *  the English key does not; the item ids and marks are the same. */
  language?: string;
}
interface CheckpointCheckBody {
  action: "checkpointCheck"; id: string; checkpointId: string; itemId: string;
  /** A single-answer item. */
  answer?: string;
  /** A structured item: one entry per part, in the item's own order. */
  answers?: string[];
  /** Optional working for each structured part; a missing entry is no working. */
  working?: string[];
  secret?: string;
}
interface ProbabilityActivityBody {
  action: "probabilityActivity"; id: string; conceptId: string; activityId: string;
  response: unknown; secret?: string;
}
interface HintBody { action: "hint"; id: string; conceptId: string; questionId: string; level: number; secret?: string }
interface MicroBody { action: "micro"; id: string; conceptId: string; misconceptionId: string; questionId: string; choiceIndex: number; secret?: string }
interface StarterBody { action: "starter"; id: string; conceptId: string; questionId: string; secret?: string }
interface StarterPickBody { action: "starterPick"; id: string; conceptId: string; questionId: string; choiceIndex: number; secret?: string }

/** GET /api/progress?id=...&subject=... — progress snapshot for the UI. */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });
  const secret = searchParams.get("secret");
  if (!secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  // The read presents the capability too, and a WRONG one is answered exactly
  // the way every other door answers it. `checkPresentedSecret` throws from inside the
  // mutator, and this handler — unlike POST and /api/evidence — had no catch
  // around it, so a wrong secret left Next with an unhandled error and the
  // caller with a bare 500 and no body. The rule is the same on a read as on a
  // write; the difference in status code was the only thing hiding it.
  try {
    // A classroom session is a credential for ITS OWN learner (lib/server/
    // capability.ts#classroomSessionFor): resolved here, on the request thread,
    // because the mutator below is synchronous and the port is not.
    const kioskFor = await classroomSessionFor(id, secret);
    const state = await withLearnerState(id, (_ctx, s) => {
      checkPresentedSecret(s, secret, kioskFor);
      return { progress: s.progress, masteries: s.masteries };
    });
    if (!state) return NextResponse.json({ error: "not found" }, { status: 404 });
    return NextResponse.json(state.result);
  } catch (e) {
    // A READ can still write here — `checkPresentedSecret` binds a legacy profile's
    // capability secret on its first authenticated read — so this door has the
    // same refusal as the POST below rather than answering it as a bad request.
    const refusal = storeWriteRefusal(e);
    if (refusal) return refusal;
    if (e instanceof Error && e.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

/** POST /api/progress — serve a practice question, or grade an answer. */
/** A stable 8–48 character token for one learner's attempt at one authored
 *  lesson item. It deliberately does not include a browser-generated id: the
 *  item is the unit of record, and a reload must not manufacture another one. */
function lessonAttemptToken(learnerId: string, conceptId: string, itemId: string): string {
  // Two independent 32-bit accumulators, so an item collision is a 64-bit
  // event rather than a birthday problem across a long course.
  let a = 2166136261;
  let b = 0x811c9dc5;
  for (const ch of `${learnerId}:${conceptId}:${itemId}`) {
    const c = ch.codePointAt(0) ?? 0;
    a = Math.imul(a ^ c, 16777619);
    b = Math.imul(b ^ c, 2246822519);
  }
  return `les_${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`;
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body = (await req.json()) as ServeBody | AnswerBody | HintBody | MicroBody | StarterBody | StarterPickBody | PeerBody | LessonCheckBody | CheckpointCheckBody | ProbabilityActivityBody;
    if (!body?.id) return NextResponse.json({ error: "bad request" }, { status: 400 });

    // ── BOUND THE WORK BEFORE IT RUNS ──────────────────────────────────────
    // Every action below spends CPU (a serve draws an item, an answer runs the
    // grader and reprojects the model) and writes the learner's record, so this
    // is the door a script would loop on. The bound is keyed on the learner the
    // caller PROVES — never on the id alone, which is not a credential — so an
    // attacker cannot spend somebody else's budget, and the only way to spend
    // one is to hold that learner's secret. `authorisedProfile` is the same
    // check the transaction below performs (it also accepts a signed-in owner
    // and binds a legacy profile's first secret), so this adds no new authority.
    const caller = await authorisedProfile(req, body.id, (body as { secret?: string }).secret ?? null);
    if (!caller) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    // …and WHICH KIND of credential it was decides what the mutators below will
    // accept. A classroom session is valid for this learner only, it is never
    // bound as their capability, and every action (serve, answer, hint, flare,
    // starter, peer) needs it: refusing these was a provisioned learner being
    // signed in and then unable to practise.
    const kioskFor = await classroomSessionFor(body.id, (body as { secret?: string }).secret ?? null);
    const progressGate = await pace(learnerLimitKey("progress", caller.profile.id), ANSWERS_PER_LEARNER);
    if (progressGate) return progressGate;

    if (body.action === "serve") {
      const conceptId = body.conceptId;
      if (typeof conceptId !== "string" || !conceptId) return NextResponse.json({ error: "bad request" }, { status: 400 });
      if (!hasGenerator(conceptId)) return NextResponse.json({ error: "no generator for concept" }, { status: 404 });
      // Transfer must be a genuinely different challenge (audit P0-B / §10):
      // serve a question at the top of the concept's difficulty range, not
      // another draw from the same distribution. Attribution stays server-side.
      const isTransfer = body.intent === "transfer";
      const upd = await withLearnerState(body.id, (_ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        // ── THE PRACTICE DOOR IS A SERVING DOOR ─────────────────────────────
        //
        // `specForProfile` keeps a deterministic fallback so a label can always
        // name a course. That fallback is not an answer to "what should this
        // learner be taught?": a multi-tier qualification with no tier chosen
        // resolves to its FIRST tier (Foundation, for the GCSE), and this door
        // used to serve from it — so a Year 11 Higher learner could be given
        // Foundation work without any surface saying a choice was missing. The
        // diagnostic already refuses; practice did not, which made the strict
        // resolution a property of one screen rather than of the product.
        //
        // The refusal is NAMED, with the fields still unanswered, so the page
        // can ask for exactly those instead of guessing a course.
        const conceptForCourse = getConcept(conceptId);
        if (!conceptForCourse) return { error: "no generator for concept" as const };
        const course = servingCourseFor(state.profile, conceptForCourse.subject);
        // ── A GUEST IS NOT AN UNFINISHED COURSE ──────────────────────────────
        // The wedge (`/solve`, `/try`) creates a profile with nothing but a
        // language: it has no course because it never claimed one, not because
        // it abandoned a choice. The course gate above is for an ENROLLED
        // learner whose chosen qualification is missing its tier — refusing a
        // guest there turned the public "Try a marked question" link into a
        // 409 and left every anonymous surface saying "something went wrong".
        // The e2e wedge contract creates exactly this profile (`handle: "anon"`,
        // no onboarding, no course) and requires a served question, so the
        // exemption is stated here rather than inferred from an HTTP status.
        //
        // It is deliberately NARROW: as soon as the profile carries onboarding,
        // a qualification or any per-subject course, the ordinary refusal
        // applies, so a learner who chose GCSE without a tier is still sent to
        // finish that choice instead of being taught at Foundation.
        const guestPractice = isGuestPracticeProfile(state.profile);
        if (!course.ok && !guestPractice) {
          return {
            refusal: {
              error: "course_incomplete" as const,
              courseIncomplete: true as const,
              // WHY it cannot serve: a question the learner still has to answer
              // (`incomplete`) or a pathway OpenMind has not authored yet
              // (`curriculum_not_authored`). The remedies are different, so the
              // surface must not have to guess from an empty `missing` list.
              reason: course.reason,
              missing: course.missing,
              subject: conceptForCourse.subject,
            },
          };
        }
        const sess = (state as Session);
        const served = servePractice({
          state: sess,
          conceptId,
          intent: isTransfer ? "transfer" : undefined,
          lang: body.lang,
          // The practice door asks for a constructed answer where the drawn
          // item's options are uniformly a fraction or a coordinate pair.
          structuredResponses: true,
        });
        if (!served.ok) return { error: "no question" as const };
        const { question: q, aim, reframed, transferable, slipCheck } = served.served;
        const due = aim.due;
        // Answers never leave the server before grading. The only exception is
        // an explicit test-hook request on a non-production server, which the
        // E2E suite uses to build known mastery state. In production builds
        // (NODE_ENV=production) this branch does not exist.
        const reveal = (body as { reveal?: boolean }).reveal === true && process.env.NODE_ENV !== "production";
        // ── WHY THIS QUESTION, IN THE PAYLOAD ──────────────────────────────
        // The band is the one the SERVED item actually falls in (never the one
        // that was aimed at), and only a practice serve carries a target, so no
        // surface can show an adaptive reason for a check or a stretch.
        return {
          question: reveal ? q : serveView(q, body.lang, state.profile.board),
          // Did the transfer serve actually achieve a SECOND SURFACE? The
          // learner is about to be told what this stage is, and the honest
          // answer is decided by the OPERATION, not by the client's intent: a
          // concept whose questions cannot be re-framed gets a harder direct
          // draw, which is deeper work on the same form — not transfer.
          reframed: isTransfer ? reframed : undefined,
          // Is a SECOND SURFACE possible for this concept at all? A fact about
          // the concept, not a claim about this draw — so the page can label the
          // stage from the first question instead of promising "Transfer" until
          // the serve contradicts it. Asked of the re-framer itself.
          transferable,
          target: isTransfer || due ? null : {
            reason: aim.target.reason,
            band: difficultyBandFor(q.difficulty),
            scaffold: aim.target.scaffold,
            // Did this draw land on an item that discriminates the learner's
            // live slip? Reported by the operation, never inferred here: the
            // page prints "this one is built to catch that slip" only when the
            // draw really did, so the sentence cannot outrun the evidence.
            slipCheck,
          },
        };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as {
        error?: string;
        question?: Question;
        refusal?: { courseIncomplete: true; missing: string[]; subject: string };
      };
      if (r.refusal) {
        // 409: the learner's course is not wrong, it is unfinished. 400 would
        // read as a malformed request and hide the missing choice.
        return NextResponse.json(r.refusal, { status: 409 });
      }
      if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
      return NextResponse.json(r);
    }

    if (body.action === "answer") {
      const { conceptId, questionId, choiceIndex } = body;
      // A TYPED (numeric) ANSWER NAMES NO OPTION. Requiring a valid `choiceIndex`
      // here refused every numeric submission with "bad request" before the
      // staged question could decide how it is marked — so no `responseKind:
      // "numeric"` item could be answered at all. The presence check accepts
      // EITHER form; which one is legal is still decided by the question the
      // SERVER staged (see `q.responseKind` below), never by the client.
      const hasChoice = validChoice(choiceIndex);
      const hasNumeric = typeof (body as AnswerBody).numericAnswer === "string";
      const hasFraction = !!((body as AnswerBody).fractionAnswer && typeof (body as AnswerBody).fractionAnswer === "object");
      const hasPair = !!((body as AnswerBody).pairAnswer && typeof (body as AnswerBody).pairAnswer === "object");
      if (typeof conceptId !== "string" || !conceptId || typeof questionId !== "string" || !questionId || (!hasChoice && !hasNumeric && !hasFraction && !hasPair)) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      // ── A REPLAYED SUBMISSION IS THE SAME EVENT, NOT A SECOND ANSWER ──
      // An answer taken offline comes back through THIS route, naming its own
      // submission; so does an answer whose response was lost after the server
      // recorded it. The event id is derived from that name, so the second
      // delivery is recognised here — before the staged-question check, which
      // the first delivery has already consumed — and answered as what it is
      // instead of being re-graded or refused as a stale question.
      const replayId = submissionEventId((body as AnswerBody).submissionId);
      if (replayId && (await hasEvidence(body.id, replayId))) {
        const prior = (await readEvidence(body.id)).find((e) => e.id === replayId);
        return NextResponse.json({
          duplicate: true,
          recorded: true,
          // The verdict comes from the LEDGER, not from a re-grade: this answer
          // was recorded once and this is what it said.
          correct: prior && prior.type === "answer_submitted" ? prior.correct : null,
          answerIndex: null,
          explanation: "",
          misconceptionId: null,
          flare: null,
        });
      }
      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const practice = (state as Session).practice;
        const q = practice?.[conceptId]?.q;
        if (!q || q.id !== questionId) {
          return { error: "stale or unknown question" as const };
        }
        // ── THE STAGED QUESTION DECIDES HOW IT IS MARKED ────────────────────
        // Not the client, and not a guess from which field happens to be
        // present. A numeric item is graded against its own declared tolerance
        // by lib/answer.ts; a choice item by the shared value rule, which reads
        // a numeric item's options as the same numbers so the two ways of
        // answering it agree. An unparseable typed answer is REFUSED rather
        // than recorded as wrong — a keystroke is not evidence about a
        // learner's mathematics, and marking it would write a false fact into
        // the ledger.
        let correct: boolean;
        // What the learner actually gave, in the form the ledger records it:
        // a picked option is its index, a typed answer its canonical NUMBER.
        let givenValue: number | null = null;
        if (q.responseKind === "fraction") {
          const given = parseFractionParts(
            (body as AnswerBody).fractionAnswer?.numerator ?? "",
            (body as AnswerBody).fractionAnswer?.denominator ?? "",
          );
          if (!given || !q.answerFraction) return { error: "not a fraction" as const };
          // The decimal is recorded for analytics; the VERDICT is exact
          // (cross-multiplication), so 2/4 is marked as 1/2.
          givenValue = given.numerator / given.denominator;
          correct = gradeFraction(given, q.answerFraction);
        } else if (q.responseKind === "pair") {
          const given = parsePairParts(
            (body as AnswerBody).pairAnswer?.x ?? "",
            (body as AnswerBody).pairAnswer?.y ?? "",
          );
          if (!given || !q.answerPair) return { error: "not a pair" as const };
          givenValue = null;
          correct = gradePair(given, q.answerPair);
        } else if (q.responseKind === "numeric") {
          // A NUMERIC ITEM CAN BE ANSWERED EITHER WAY, and the two ways must
          // agree (lib/answer.ts rule 3). Its four options carry the same
          // numbers the typed form names, so a learner who TAPS "0.75" instead
          // of typing it has done the same mathematics. Requiring the typed
          // field alone refused every picked numeric item with "not a number"
          // — even though the option the learner touched names exactly the
          // number `gradeChoice` would mark it against. Only the TYPED form can
          // be unparseable; a picked option names a value the server itself
          // computed from the item's own choice strings.
          if (typeof (body as AnswerBody).numericAnswer === "string") {
            const parsed = parseNumericInput(
              (body as AnswerBody).numericAnswer as string,
              q.tolerance?.unit,
            );
            if (parsed === null) return { error: "not a number" as const };
            givenValue = parsed;
            correct = gradeNumeric(parsed, q.answerValue ?? NaN, q.tolerance);
          } else {
            if (!validChoice(choiceIndex) || choiceIndex >= q.choices.length) {
              return { error: "choice out of range" as const };
            }
            // The option's own value, read from the numbers the item built it
            // from. A filler option that names no number (one could survive
            // into a padded set) is never the answer — the correct option
            // always reads back as `answerValue` — but it IS the pick the
            // learner made, so it is recorded as wrong, not refused.
            const picked = Array.isArray(q.choiceValues) ? q.choiceValues[choiceIndex] : undefined;
            givenValue = typeof picked === "number" && Number.isFinite(picked) ? picked : null;
            correct = gradeChoice(q, choiceIndex);
          }
        } else {
          if (!validChoice(choiceIndex) || choiceIndex >= q.choices.length) {
            return { error: "choice out of range" as const };
          }
          correct = gradeChoice(q, choiceIndex);
        }
        const ms = typeof (body as AnswerBody).ms === "number" ? Math.max(0, Math.min(3600000, (body as AnswerBody).ms as number)) : undefined;
        const langRaw = (body as AnswerBody).lang;
        // ── ATTRIBUTION IS NOT DECIDED HERE EITHER ──────────────────────
        // What an answer demonstrated — guided, independent or transfer, and
        // under which source — is read from what the SERVE staged (the hint
        // ledger, the transfer stage, the retrieval stage), never from what a
        // client says about itself. That rule is one operation now
        // (lib/operations.ts#answerDisposition), because the published static
        // page grades its own answers and used to derive this from a counter in
        // its own view: two products, two answers to "did this learner need
        // help?" for the same answer.
        const sess = state as Session;
        const disposition = answerDisposition(sess, conceptId, questionId);
        const { hints: hintCount, mode, source } = disposition;
        const isTransfer = disposition.wasTransfer;
        const isRetrieval = disposition.wasRetrieval;
        const transferSurface = disposition.surface;
        // One clock for this answer: the event and the model the ledger
        // projects from it carry the SAME stamp, so a replay reproduces
        // lastSeen exactly.
        const at = Date.now();
        // The device's claim about WHEN it answered, or null. Judged by the same
        // rule the ingestion door uses (lib/evidence.ts#deviceClaimAt) and kept
        // on the event as a claim: the projection reads `at`, above.
        const deviceAt = deviceClaimAt((body as AnswerBody).deviceAt, at);
        // `source` — the name this answer is recorded under — came back from the
        // disposition above, derived from the same staged facts that decided the
        // mode, so the event and the grade's own explanation cannot disagree
        // about what the answer WAS.
        // Was this answer delayed recall? Read from the model BEFORE the answer
        // moves it, through the ONE retention rule (lib/progress.ts) shared with
        // the live model and the ledger projection — so the sentence the learner
        // is shown is the same claim the ledger will go on to record.
        const priorRecord = state.progress[conceptId];
        const hadPriorEvidence = (priorRecord?.attempts ?? 0) > 0;
        // ── DELAYED RECALL IS NOT THE SAME QUESTION AS RECALL THAT HELD ─────
        // `isRetentionEvidence` answers the first: this answer was a delayed,
        // unaided recall ATTEMPT, because the scheduler had the concept due.
        // The ledger counts it either way — a failed delayed recall is retention
        // ASKED but not correct (lib/progress.ts), because forgetting is the
        // measurement that dimension exists for. The disposition the learner is
        // shown must answer the SECOND question, and reporting the first as the
        // second told a learner who had just failed a due review that their
        // delayed recall was retained. The acceptance battery's fail branch
        // measured `retained: true` on a wrong answer; this is that fix.
        const wasDelayedRecall = isRetentionEvidence({
          source,
          hints: hintCount,
          sinceLast: hadPriorEvidence ? at - (priorRecord?.lastSeen ?? at) : null,
        });
        const retained = wasDelayedRecall && correct;
        // WHICH BELIEF THIS ANSWER IS EVIDENCE FOR, if any.
        //
        // The item's `misconceptionTags` are the slips it was BUILT to catch,
        // not proof that every wrong option represents all of them. For a
        // multiple-choice answer the bank can now name one belief per option
        // (`choiceMisconceptions`, aligned after the shuffle). When that map
        // exists, only the chosen option's belief is recorded; an untagged
        // option is a slip, not a diagnosis. Questions without the map keep the
        // old item-level behaviour rather than losing their existing repair.
        // A TYPED ANSWER IS MATCHED TO THE OPTION IT EQUALS, not assumed to be
        // the item's headline slip. Numeric draws still carry the same four
        // authored values (the MCQ twin), so the chosen-option map can say which
        // wrong value the learner actually produced. A wrong number that matches
        // no authored distractor is an unexplained slip: the item-level tag says
        // the question CAN reveal a belief, not that this answer did.
        let diagnosedTags: string[] = [];
        if (!correct && q.choiceMisconceptions) {
          let attributed = typeof choiceIndex === "number" ? choiceIndex : -1;
          if (attributed < 0 && givenValue !== null && Array.isArray(q.choiceValues)) {
            attributed = q.choiceValues.findIndex(
              (v) => typeof v === "number" && Number.isFinite(v) && Math.abs(v - givenValue) <= 1e-9,
            );
          }
          const tag = attributed >= 0 ? q.choiceMisconceptions[attributed] : "";
          diagnosedTags = tag ? [tag] : [];
        } else if (!correct) {
          // Legacy questions have no per-option map. Their item-level tag is the
          // only evidence available and is kept, but it is not upgraded into a
          // claim about a specific option.
          diagnosedTags = q.misconceptionTags ?? [];
        }
        const event = answerEvidence({
          learnerId: body.id,
          at,
          // The submission-derived id when the client named one: this is what
          // makes a replay idempotent rather than merely unlikely.
          id: replayId ?? undefined,
          deviceAt,
          source,
          subject: getConcept(conceptId)?.subject ?? null,
          conceptId,
          specificationId: state.profile.spec ?? null,
          questionId,
          correct,
          // −1 marks "the learner typed their answer": there is no option to
          // have chosen, and 0 is a real index so it cannot double as a marker.
          chosen: q.responseKind && q.responseKind !== "choice" ? -1 : (choiceIndex as number),
          givenValue,
          mode,
          hints: hintCount,
          ms: ms ?? null,
          tags: diagnosedTags,
        }) as EvidenceEvent;

        // ── THE CUTOVER: WRITE EVENT → CONFIRM APPEND → REPLAY → RESPOND ──
        // The model is no longer mutated here. The ledger is written and
        // CONFIRMED first, and the learner model is then projected FROM the
        // ledger (lib/server/projection.ts). If the append fails the model
        // does not move — and the staged question is left in place, so the
        // learner can answer again rather than losing the answer to a model
        // that moved for no auditable reason.
        try {
          await commitAndProjectIn(ctx, state, [event]);
        } catch {
          // Nothing has been spent: the transfer credit and the staged question
          // are still here, so a retry records this answer properly rather than
          // degrading it to ordinary practice.
          return { error: "evidence_not_recorded" as const };
        }
        // The credit is spent only once the evidence is safely on the ledger.
        if (isTransfer) delete sess.transferStage![conceptId];
        if (isRetrieval) delete sess.retrievalStage![conceptId];
        if (transferSurface) delete sess.transferSurface![questionId];
        const projected = state.progress[conceptId];
        const rec = { streak: projected?.streak ?? 0, mastery: projected?.mastery ?? 0 };
        // The closed loop: this answer is part of an open session, so it counts
        // towards that session's activity record (and only if it belongs to the
        // concept the session is about).
        if (sess.learnSession) noteActivity(sess.learnSession, { correct, mode, hints: hintCount, conceptId, ms });
        const misc = !correct && diagnosedTags[0] ? MISCONCEPTIONS_BY_ID[diagnosedTags[0]] : undefined;
        // Track the recent hit/miss window per tagged misconception — this is
        // what lets the system notice a *pattern* rather than one mistake.
        // An ANNOTATION the ledger does not carry, so the projection preserves
        // it and this is where the live answer keeps it current.
        const p = state.progress[conceptId];
        if (p && !correct) for (const tag of diagnosedTags) pushRecentHit(p, tag, true);
        // §4–5: when a misconception flares, the response carries a named
        // pattern, the coaching line and a one-question micro-diagnostic —
        // the system asking "why", not just "wrong". Built AFTER the
        // projection, from the model the evidence just produced.
        const flare =
          !correct && diagnosedTags[0]
            ? buildFlare(state, conceptId, diagnosedTags[0], (body as { reveal?: boolean }).reveal === true, body.lang)
            : null;
        delete sess.practice![conceptId]; // one grading per served question
        // The hint ledger for this question has done its job.
        if (sess.hintsByQ) delete sess.hintsByQ[questionId];
        // WHAT THE ANSWER DEMONSTRATED, in the server's own words (§10).
        // The verdict above says whether the answer was right; these three facts
        // say what it PROVED — and every one of them is attributed server-side
        // (the staged serve, the server's hint ledger, the model before this
        // answer moved it), never asserted by the client. A learner therefore
        // reads "that was independent" only when the server watched it happen,
        // and a hinted answer can never be told it demonstrates autonomy.
        //
        // Deliberately NOT named `evidence`: the ledger EVENT's shape must never
        // cross the wire, because a client that can read the shape a graded
        // answer takes can author one (asserted in the e2e suite). This block is
        // four scalars about one answer — no id, no clock, no provenance.
        return {
          correct,
          answerIndex: q.answer, // post-grade only, for marking the right choice
          // The marking explanation is the surface where a student actually
          // reads maths words ("gradient", "indices", "factorise"), so the
          // curriculum's own vocabulary is applied here too — otherwise the
          // terminology layer would never be visible (§4).
          explanation: body.lang && body.lang !== "en"
            ? q.explanation
            : applyTerminology(q.explanation, state.profile.board),
          streak: rec.streak,
          mastery: rec.mastery,
          misconceptionId: misc?.id ?? null,
          // WHAT THE OPTION THEY PICKED REPRESENTS, when the family authored a
          // note for it. Sent WITH THE GRADE and never with the serve, and only
          // on a wrong answer: a note about a correct option is a hint about the
          // ones the learner did not choose.
          choiceNote: !correct && typeof body.choiceIndex === "number"
            ? q.choiceNotes?.[body.choiceIndex] || null
            : null,
          flare,
          demonstrated: { mode, hints: hintCount, source, retained },
        };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) {
        // A ledger that could not be written is a real failure, not a bad
        // request: the answer is intact and unrecorded, and the learner is
        // told so rather than shown a model that moved without evidence.
        return NextResponse.json(
          { error: r.error },
          { status: r.error === "evidence_not_recorded" ? 503 : 400 },
        );
      }
      return NextResponse.json(upd.result);
    }

    if (body.action === "hint") {
      const { conceptId, questionId, level } = body;
      if (
        typeof conceptId !== "string" || !conceptId ||
        typeof questionId !== "string" || !questionId ||
        typeof level !== "number" || !Number.isInteger(level) || level < 1 || level > 4
      ) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      // A hint is ACTIVITY, not measurement: the count that reaches the
      // learner model is the one attached to the graded answer (the server
      // kept that ledger while the question was served). The request itself is
      // still evidence — "asked for help here, twice, before getting it" — so
      // it is recorded as a hint_requested event, which the fold deliberately
      // ignores. See lib/evidence.ts#hintEvidence.
      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const state_ = state as Session;
        const q = state_.practice?.[conceptId]?.q;
        if (!q || q.id !== questionId) {
          return { error: "stale or unknown question" as const };
        }
        // Server-side hint ledger: independence is deduced from what the server
        // actually handed out, never from what the client reports. The rule is
        // the operation's (lib/operations.ts#noteHint) because the static build
        // hands hints out too, and one of the two writing its own count is one
        // of the two being wrong about the same learner.
        noteHint(state_, questionId);
        // Scaffolding demand is learner-model data: record it per concept.
        // Create the entry if needed — a student who asks for help before
        // their first answer still leaves a learner-model trace.
        const p = (state.progress[conceptId] ??= {
          attempts: 0,
          correct: 0,
          streak: 0,
          mastery: 0,
          lastSeen: Date.now(),
          misconceptions: {},
        });
        p.hints ??= {};
        p.hints[String(level)] = (p.hints[String(level)] ?? 0) + 1;
        const hintEvent = hintEvidence({
          learnerId: body.id,
          at: Date.now(),
          source: "practice",
          subject: getConcept(conceptId)?.subject ?? null,
          conceptId,
          specificationId: state.profile.spec ?? null,
          questionId,
          level,
        }) as EvidenceEvent;
        // THE ACTION LOG TRAVELS ON THE TRANSACTION. Asking for a hint is
        // evidence — "asked for help here, before getting it" — but it is not a
        // graded answer: the fold deliberately ignores it, so it moves no model
        // field and the hint must not be lost with it. Appended through the
        // CONTEXT (the transaction's own connection, §14.1) and tolerated
        // exactly as it was when this append ran outside the lock.
        try {
          await ctx.appendEvents([hintEvent]);
        } catch { /* the hint was served; the action log gap is reported, not hidden */ }
        // A HINT ON A CONCEPT THE LEARNER HAS SLIPPED ON TALKS ABOUT THAT SLIP.
        // `currentSlip` is the product's one rule for "this belief is still
        // live" — the same rule the serve chases and the repair card renders —
        // and the repair catalogue holds the authored sentences the hint then
        // prints. A slip with no authored repair falls back to the general
        // ladder inside buildHint, so this can never invent a diagnosis.
        const slip = currentSlip(state_.progress?.[conceptId])?.id ?? null;
        return { hint: buildHint(q, level, { conceptId, slip }), level };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
      return NextResponse.json(upd.result);
    }

    if (body.action === "micro") {
      const { conceptId, misconceptionId, questionId, choiceIndex } = body;
      if (
        typeof conceptId !== "string" || !conceptId || typeof misconceptionId !== "string" || !misconceptionId ||
        typeof questionId !== "string" || !questionId || !validChoice(choiceIndex)
      ) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const graded = gradeMicroCheck(state, conceptId, misconceptionId, questionId, choiceIndex);
        if (!graded) return { error: "no flare to grade" as const };
        // A micro-check IS a graded answer on the misconception's home concept
        // — real learning data — but it never re-tags the misconception (the
        // micro-diagnosis itself is the record).
        const m = MISCONCEPTIONS_BY_ID[misconceptionId];
        const home = m.concepts.find((cid) => cid !== conceptId) ?? conceptId;
        const at = Date.now();
        const event = answerEvidence({
          learnerId: body.id,
          at,
          source: "practice",
          subject: getConcept(home)?.subject ?? null,
          conceptId: home,
          specificationId: state.profile.spec ?? null,
          questionId,
          correct: graded.correct,
          chosen: choiceIndex,
          // A micro-check is served without hints and graded against the
          // flare the server staged — independent evidence either way.
          mode: "independent",
          hints: 0,
          tags: [],
        }) as EvidenceEvent;
        // Event first, model second — the same order as every other write.
        try {
          await commitAndProjectIn(ctx, state, [event]);
        } catch {
          return { error: "evidence_not_recorded" as const };
        }
        // A failed check gets the full walk-through: the point is repairing
        // the belief, not withholding help from someone we just diagnosed.
        const hint = graded.correct ? undefined : buildHint({ prompt: graded.prompt, explanation: graded.explanation }, 4);
        return { ...graded, hint };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) {
        return NextResponse.json({ error: r.error }, { status: r.error === "evidence_not_recorded" ? 503 : 400 });
      }
      return NextResponse.json(upd.result);
    }

    // ── Starter Mode (§6/§15): teach problem initiation, never solve. ──
    if (body.action === "starter") {
      const { conceptId, questionId } = body;
      if (typeof conceptId !== "string" || !conceptId || typeof questionId !== "string" || !questionId) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const upd = await withLearnerState(body.id, (_ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const sess = (state as Session);
        const q = sess.practice?.[conceptId]?.q;
        if (!q || q.id !== questionId) return { error: "stale or unknown question" as const };
        const s = buildStarter(conceptId, q);
        // Asking for the scaffold is learner-model data — like a hint request,
        // it creates the progress entry if this is the student's first touch.
        // Asking for the scaffold creates the entry, not a measurement:
        // mastery starts at the honest 0.2 prior, never a fabricated 0.
        const p = (state.progress[conceptId] ??= emptyProgress());
        p.starter = { asked: (p.starter?.asked ?? 0) + 1, correct: p.starter?.correct ?? 0 };
        sess.starter ??= {};
        sess.starter[conceptId] = { q, s };
        return viewStarter(s);
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
      return NextResponse.json(upd.result);
    }

    if (body.action === "starterPick") {
      const { conceptId, questionId, choiceIndex } = body;
      if (typeof conceptId !== "string" || !conceptId || typeof questionId !== "string" || !questionId || !validChoice(choiceIndex)) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const upd = await withLearnerState(body.id, (_ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const sess = (state as Session);
        const entry = sess.starter?.[conceptId];
        if (!entry || entry.q.id !== questionId) return { error: "no starter flow for question" as const };
        const reveal = gradeConnector(conceptId, entry.s, choiceIndex, entry.q);
        // Bridge-recognition is learner-model data: record the outcome.
        const p = state.progress[conceptId];
        if (p && reveal.correct) p.starter = { asked: p.starter?.asked ?? 1, correct: (p.starter?.correct ?? 0) + 1 };
        delete sess.starter![conceptId]; // one reveal per flow
        return reveal;
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
      return NextResponse.json(upd.result);
    }

    // ── A checkpoint item, marked but never counted as lesson evidence ─────
    //
    // The checkpoint has its OWN items (lib/number-checkpoint.ts), written for
    // this paper and shown in no lesson. Marks are recorded as assessment
    // evidence with a `checkpoint:` question id. Two things this branch must
    // never do, because the previous version did both: mark a lesson's own item
    // (whose model answer is on the lesson page) and increment
    // `progress.<concept>.lessonCheck`. A sitting must not make a lesson look as
    // though its own assessment had been attempted.
    if (body.action === "checkpointCheck") {
      const { checkpointId, itemId, answer } = body;
      if (
        typeof checkpointId !== "string" || !checkpointId ||
        typeof itemId !== "string" || !itemId
      ) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const record = numberCheckpointItemFor(checkpointId, itemId);
      if (!record) return NextResponse.json({ error: "no such checkpoint item" }, { status: 404 });
      const { item, conceptId } = record;

      let graded = false;
      let structuredGrade: ReturnType<typeof gradeStructuredAssessment> = null;
      if (item.structured) {
        // One answer per part and no more: a shorter or longer array would
        // silently shift a correct part's mark onto its neighbour.
        if (
          !Array.isArray(body.answers) ||
          body.answers.length !== item.structured.parts.length ||
          body.answers.some((a) => typeof a !== "string")
        ) {
          return NextResponse.json({ error: "bad request" }, { status: 400 });
        }
        const working = Array.isArray(body.working)
          ? body.working.slice(0, item.structured.parts.length).map((w) => typeof w === "string" ? w : "")
          : [];
        structuredGrade = gradeStructuredAssessment(item, body.answers, working);
        // An all-blank submission is a client bug, not a zero-mark answer.
        if (!structuredGrade || structuredGrade.answered === 0) {
          return NextResponse.json({ error: "not gradable" }, { status: 400 });
        }
        graded = structuredGrade.awarded === structuredGrade.marks;
      } else {
        if (typeof answer !== "string") {
          return NextResponse.json({ error: "bad request" }, { status: 400 });
        }
        const marked = gradeAuthoredAssessment(item, answer);
        if (marked === null) return NextResponse.json({ error: "not gradable" }, { status: 400 });
        graded = marked;
      }

      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        // NO `p.lessonCheck` WRITE HERE, DELIBERATELY. The projection below
        // still folds this answer into the concept's mastery as assessment
        // evidence, but the lesson's own counter remains a record of the
        // lesson's items alone.
        const event = answerEvidence({
          learnerId: body.id,
          at: Date.now(),
          // "assessment" MEASURES; it is not practice and not a lesson check.
          // The impact report reads this source as a measured sitting.
          source: "assessment",
          subject: getConcept(conceptId)?.subject ?? null,
          conceptId,
          specificationId: state.profile.spec ?? null,
          questionId: `checkpoint:${checkpointId}:${itemId}`,
          correct: graded,
          ...(structuredGrade
            ? { score: { awarded: structuredGrade.awarded, max: structuredGrade.marks } }
            : {}),
          // −1 is "typed", never a real option index.
          chosen: -1,
          mode: "independent",
          hints: 0,
          tags: [],
        }) as EvidenceEvent;
        try {
          await commitAndProjectIn(ctx, state, [event]);
        } catch {
          return { error: "evidence_not_recorded" as const };
        }
        return {
          correct: graded,
          modelAnswer: item.modelAnswer,
          marking: item.marking,
          ...(structuredGrade
            ? {
                awarded: structuredGrade.awarded,
                marks: structuredGrade.marks,
                parts: structuredGrade.parts,
              }
            : {}),
        };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) {
        return NextResponse.json({ error: r.error }, { status: r.error === "evidence_not_recorded" ? 503 : 400 });
      }
      return NextResponse.json(upd.result);
    }

    // ── A lesson's own assessment, graded and recorded ─────────────────────
    // The evidence event is a real graded answer on the concept: it names the
    // authored item (`lesson:<concept>:<item>`), records no hints and counts as
    // independent, because the learner answered it unaided. A lesson check that
    // was not recorded would be a quiz nobody can measure.
    if (body.action === "lessonCheck") {
      const { conceptId, itemId, answer } = body;
      if (
        typeof conceptId !== "string" || !conceptId ||
        typeof itemId !== "string" || !itemId
      ) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const lesson =
        (body.language === "ar" ? arabicLessonFor(conceptId) : null) ??
        (body.language === "hi" ? hindiLessonFor(conceptId) : null) ??
        (body.language === "bn" ? bengaliLessonFor(conceptId) : null) ??
        (body.language === "sw" ? swahiliLessonFor(conceptId) : null) ??
        (body.language === "fr" ? frenchLessonFor(conceptId) : null) ??
        (body.language === "pt" ? portugueseLessonFor(conceptId) : null) ??
        (body.language === "es" ? spanishLessonFor(conceptId) : null) ??
        (body.language === "ha" ? hausaLessonFor(conceptId) : null) ??
        (body.language === "am" ? amharicLessonFor(conceptId) : null) ??
        (body.language === "id" ? indonesianLessonFor(conceptId) : null) ??
        (body.language === "vi" ? vietnameseLessonFor(conceptId) : null) ??
        authoredLessonFor(conceptId);
      const item = lesson?.assessment.find((a) => a.id === itemId);
      if (!lesson || !item) return NextResponse.json({ error: "no such assessment" }, { status: 404 });

      let graded = false;
      let structuredGrade: ReturnType<typeof gradeStructuredAssessment> = null;
      if (item.gaps || item.matching || item.ordering || item.diagram) {
        if (
          !Array.isArray(body.answers) ||
          body.answers.some((a) => typeof a !== "string")
        ) {
          return NextResponse.json({ error: "bad request" }, { status: 400 });
        }
        structuredGrade = gradeLessonInteraction(item, body.answers, typeof body.language === "string" ? body.language : "en");
        if (!structuredGrade || structuredGrade.answered === 0) {
          return NextResponse.json({ error: "not gradable" }, { status: 400 });
        }
        graded = structuredGrade.awarded === structuredGrade.marks;
      } else if (item.structured) {
        // One answer per part and no more: a shorter or longer array would
        // silently shift a correct part's mark onto its neighbour.
        if (
          !Array.isArray(body.answers) ||
          body.answers.length !== item.structured.parts.length ||
          body.answers.some((a) => typeof a !== "string")
        ) {
          return NextResponse.json({ error: "bad request" }, { status: 400 });
        }
        const working = Array.isArray(body.working)
          ? body.working.slice(0, item.structured.parts.length).map((w) => typeof w === "string" ? w : "")
          : [];
        structuredGrade = gradeStructuredAssessment(item, body.answers, working, typeof body.language === "string" ? body.language : "en");
        // An item with no parts or an unscored reflection is not gradable. An
        // all-blank submission is a client bug, not a zero-mark answer: it is
        // refused rather than recorded as a failed attempt.
        if (!structuredGrade || structuredGrade.answered === 0) {
          return NextResponse.json({ error: "not gradable" }, { status: 400 });
        }
        graded = structuredGrade.awarded === structuredGrade.marks;
      } else {
        if (typeof answer !== "string") {
          return NextResponse.json({ error: "bad request" }, { status: 400 });
        }
        const marked = gradeAuthoredAssessment(item, answer);
        // Null means this item has no key: the page offers the marking criteria
        // instead, and the server refuses to invent a verdict.
        if (marked === null) return NextResponse.json({ error: "not gradable" }, { status: 400 });
        graded = marked;
      }
      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const event = answerEvidence({
          learnerId: body.id,
          at: Date.now(),
          source: "practice",
          subject: getConcept(conceptId)?.subject ?? null,
          conceptId,
          specificationId: state.profile.spec ?? null,
          questionId: `lesson:${conceptId}:${itemId}`,
          correct: graded,
          // A structured item's partial credit is evidence, not an annotation:
          // the score is what the projection carries into marksAwarded /
          // marksAvailable. A full-mark answer is also `correct`; a partial one
          // is deliberately not, and its score says how much was earned.
          ...(structuredGrade
            ? { score: { awarded: structuredGrade.awarded, max: structuredGrade.marks } }
            : {}),
          // −1 is "typed", never a real option index.
          chosen: -1,
          mode: "independent",
          hints: 0,
          tags: [],
          // THE IDEMPOTENCE SEAM IS THE ITEM, NOT THE TAB. A lesson item has
          // ONE recorded attempt; a reload used to mint a new browser token, so
          // the same answer submitted after refreshing became a second event
          // and moved `lessonCheck.asked` twice. Deriving the id from the
          // learner, concept and item makes a reload, a retry or a second tab
          // the same event. A learner who wants another try uses practice — the
          // page already says so — rather than silently re-recording this item.
          id: submissionEventId(lessonAttemptToken(body.id, conceptId, itemId))!,
        }) as EvidenceEvent;
        let append;
        try {
          append = await commitAndProjectIn(ctx, state, [event]);
        } catch {
          return { error: "evidence_not_recorded" as const };
        }
        // THE LESSON'S OWN COUNTER MOVES ONLY WHEN THE LEDGER ACCEPTED THE
        // EVENT. It used to be incremented before the append, so a duplicate
        // submission left the lesson reporting two attempts for one piece of
        // work while the evidence record correctly held one.
        const recorded = append.accepted.includes(event.id);
        if (recorded) {
          const p = (state.progress[conceptId] ??= emptyProgress());
          p.lessonCheck ??= { asked: 0, correct: 0 };
          p.lessonCheck.asked += 1;
          if (graded) p.lessonCheck.correct += 1;
        }
        return {
          correct: graded,
          duplicate: !recorded,
          modelAnswer: item.modelAnswer,
          marking: item.marking,
          ...(item.feedback ? { feedback: item.feedback } : {}),
          ...(structuredGrade
            ? {
                awarded: structuredGrade.awarded,
                marks: structuredGrade.marks,
                parts: structuredGrade.parts,
              }
            : {}),
        };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) {
        return NextResponse.json({ error: r.error }, { status: r.error === "evidence_not_recorded" ? 503 : 400 });
      }
      return NextResponse.json(upd.result);
    }

    // ── A STRUCTURED PROBABILITY ACTIVITY, MARKED SERVER-SIDE ──────────────
    // The expected regions and tree values live in lib/probability-activities,
    // not in the request. The submitted response is compared there, the attempt
    // is reported per field, and the result enters the same evidence ledger as
    // an authored lesson check. This is a graded attempt; an unscored
    // reflection has no activity id and cannot arrive here.
    if (body.action === "probabilityActivity") {
      const { conceptId, activityId, response } = body;
      if (
        typeof conceptId !== "string" || !conceptId ||
        typeof activityId !== "string" || !activityId ||
        probabilityActivityConcept(activityId) !== conceptId
      ) {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const graded = gradeProbabilityActivity(activityId, response);
      // Null is malformed input or an unknown activity, not a wrong answer.
      // Recording it as a failed attempt would punish a keyboard slip as if it
      // were a mathematical misconception.
      if (graded === null) return NextResponse.json({ error: "bad request" }, { status: 400 });

      const upd = await withLearnerState(body.id, async (ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        const p = (state.progress[conceptId] ??= emptyProgress());
        p.lessonCheck ??= { asked: 0, correct: 0 };
        p.lessonCheck.asked += 1;
        if (graded.correct) p.lessonCheck.correct += 1;
        const event = answerEvidence({
          learnerId: body.id,
          at: Date.now(),
          source: "practice",
          subject: getConcept(conceptId)?.subject ?? null,
          conceptId,
          specificationId: state.profile.spec ?? null,
          questionId: `activity:${conceptId}:${activityId}`,
          correct: graded.correct,
          chosen: -1,
          mode: "independent",
          hints: 0,
          tags: [],
        }) as EvidenceEvent;
        try {
          await commitAndProjectIn(ctx, state, [event]);
        } catch {
          return { error: "evidence_not_recorded" as const };
        }
        return graded;
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string };
      if (r.error) {
        return NextResponse.json({ error: r.error }, { status: r.error === "evidence_not_recorded" ? 503 : 400 });
      }
      return NextResponse.json(upd.result);
    }

    if (body.action === "peer") {
      const { conceptId, strong } = body;
      if (typeof conceptId !== "string" || !conceptId || typeof strong !== "boolean") {
        return NextResponse.json({ error: "bad request" }, { status: 400 });
      }
      const upd = await withLearnerState(body.id, (_ctx, state) => {
        checkPresentedSecret(state, body.secret, kioskFor);
        // Same rule as starter: creating the entry is not a measurement.
        const p = (state.progress[conceptId] ??= emptyProgress());
        p.peer ??= { checks: 0, strong: 0 };
        p.peer.checks += 1;
        if (strong) p.peer.strong += 1;
        return { checks: p.peer.checks, strong: p.peer.strong };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      return NextResponse.json(upd.result);
    }

    return NextResponse.json({ error: "unknown action" }, { status: 400 });
  } catch (e) {
    const refusal = storeWriteRefusal(e);
    if (refusal) return refusal;
    if (e instanceof Error && e.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
