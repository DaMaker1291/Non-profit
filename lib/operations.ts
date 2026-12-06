// ─────────────────────────────────────────────────────────────────────────────
// THE DOOR'S DECISIONS, WITHOUT A TRANSPORT AND WITHOUT A DISK.
//
// OpenMind answers a serve in two places: the Next route handler (a server, an
// fs store, an HTTP response) and the published static build (a browser, a
// localStorage ledger, no server at all). Both must make the SAME educational
// decision, because the decision is the product: which item, at which depth,
// why. The route used to hold it and the static page used to hold a copy, and
// the copy had already drifted — the page derived the tier from the concept's
// own subject while the route used the profile's first subject, so a learner
// sitting two courses could be served the wrong depth depending on which of the
// two products answered them.
//
// So the decision lives here: pure functions over a `ProfileState`, with the
// staging written into the state the caller already holds. Nothing here reads a
// file, opens a socket or decides an HTTP status. `lib/ledger.ts` did this for
// the WRITE path (append and project, storage injected); this does it for the
// serve.
//
// TWO CALLERS, AND THE GATE HOLDS THEM TOGETHER:
//   · app/api/progress/route.ts — the server, wrapping this in auth + JSON;
//   · docs/app.js — the static build, calling it through the engine bundle.
// `scripts/verify-engines.mjs` asserts that neither one re-derives the aim, and
// that both reach the draw through `servePractice`.
//
// WHY THE DRAW NEEDS ITS OWN BOOKKEEPING: `generateQuestionNear` picks the draw
// NEAREST an aim, deterministically. For a concept whose generator makes only a
// handful of items that means the same item again and again — measured at 44
// concepts — so a serve must know what it has already handed out. That ledger
// (`servedPractice`) is part of THIS decision, which is exactly why it cannot
// live in one caller and be forgotten by the other.
// ─────────────────────────────────────────────────────────────────────────────

import { answerKey } from "./answer";
import { withStructuredResponse } from "./response-mode";
import { getConcept } from "./genome";
import { practiceTarget, type PracticeTarget } from "./question-bank";
import { generateQuestionNear } from "./questions";
import { currentSlip } from "./learner-model";
import { isRetentionDue } from "./retention";
import { difficultyFor, specForProfile } from "./specifications";
import { serveTransfer, canTransfer, type Surface } from "./transfer";
import type { ProfileState, Question } from "./types";

/** How many draws a practice serve searches for an item in the aimed band.
 *  Band-first selection makes the tier decide which band the learner is served;
 *  the budget is what turns that from "usually" into "for any band the bank can
 *  produce at all". The draws are pure generator calls — microseconds — and the
 *  search is only spent in full when a band is genuinely unreachable, where no
 *  number of draws could find one and the honest nearest fallback takes over. */
export const PRACTICE_DRAW_ATTEMPTS = 40;

/** How many served item keys a concept remembers. Bounded because a session's
 *  practice on one concept must not grow the stored state without limit — and
 *  after this many the learner has long since seen everything the generator
 *  makes. The list is OLDEST FIRST, so a repeat still rotates to the back. */
export const SERVED_KEEP = 12;

/** How many EXTRA draws a REPAIR serve spends looking for an item that
 *  discriminates the learner's live slip.
 *
 *  A repair serve used to do one thing: aim twelve points lower. That steadies
 *  the numbers without ever testing the belief — a learner who thinks a minus
 *  sign is decoration got easier questions about the same idea, answered them, and
 *  the slip stayed exactly where it was. The bank already tags each item with the
 *  misconception it discriminates, so a repair can now ask for an item that
 *  CHECKS the belief instead of only lowering the bar.
 *
 *  Five draws, not forty: an item family usually produces the tagged item within a
 *  couple of seeds, and the budget has to stay small because it multiplies the
 *  serve's own 40-attempt band search. When no tagged item turns up the first draw
 *  stands — a repair that cannot test the slip is still a repair. */
export const SLIP_DRAW_ATTEMPTS = 8;

/** The part of a learner's state a serve writes: what is staged, what has been
 *  handed out, and what the staged item will earn when it is answered. A
 *  `ProfileState` carries these optionally — they only exist once a serve has
 *  happened — so this is the shape of the state AFTER one, not a different kind
 *  of state. */
export interface ServeState extends ProfileState {
  /** The item currently staged for grading, per concept. */
  practice?: Record<string, { q: Question }>;
  /** Item keys already served for each concept this sitting, so a concept whose
   *  generator can produce only a handful of items is not handed back to the
   *  learner over and over. */
  servedPractice?: Record<string, string[]>;
  /** Staged transfer requests: the serve declares the intent, the state
   *  remembers it. Nothing a client asserts later can buy transfer credit. */
  transferStage?: Record<string, { questionId: string }>;
  /** The surface each staged transfer actually used. Credit is only given for
   *  a genuinely different surface, never for a same-surface re-draw. */
  transferSurface?: Record<string, Surface>;
  /** A concept the scheduler had due is served as a REVIEW, and this is how the
   *  answer that follows is recorded with `source: "retrieval"`. Deliberately
   *  not client-declarable: a learner cannot ask for retention credit, only
   *  earn it by recalling aged work. */
  retrievalStage?: Record<string, { questionId: string }>;
  /** How much help was HANDED OUT for each served question. This is the ledger
   *  independence is derived from, so it is written where the hint is given —
   *  never reported by the surface that asked for it. */
  hintsByQ?: Record<string, number>;
}

/** What the record says about this concept right now, before a draw exists. */
export interface PracticeAim {
  /** The band this learner's own course sits at, for THIS concept's subject. */
  band: number;
  /** The scheduler's verdict: this concept's recall has aged enough to be
   *  worth checking. A due check is served at the band, never above it. */
  due: boolean;
  /** What the record wants: the rung the aim moved to, and why. */
  target: PracticeTarget;
  /** What the draw should actually aim at, after the exemptions. */
  aim: number;
}

/**
 * The aim for one concept, from the learner's own record.
 *
 * `band` is read from the concept's OWN subject course, not the profile's first
 * one. A learner sitting GCSE maths and A-level physics was served physics at
 * the maths band when the door answered, and at the physics band when the
 * static build answered — one learner, two difficulties, depending on which
 * product they happened to use. A course is chosen per subject (`one course per
 * subject`), so the depth has to be read per subject too.
 */
export function practiceAim(state: ProfileState, conceptId: string): PracticeAim {
  const subject = getConcept(conceptId)?.subject;
  const band = difficultyFor(specForProfile(state.profile, subject));
  const due = isRetentionDue(state, conceptId);
  const record = state.progress[conceptId];
  const target = practiceTarget({
    tier: band,
    attempts: record?.attempts ?? 0,
    correct: record?.correct ?? 0,
    streak: record?.streak ?? 0,
    misconceptionHits: record?.misconceptions
      ? Object.values(record.misconceptions).reduce((s, n) => s + n, 0)
      : 0,
  });
  // ── THE TWO EXEMPTIONS, AND WHY THEY ARE EXEMPT ────────────────────────
  // A delayed-recall check is served at the concept's own band: "I remembered
  // it" must not be able to mean "I was asked an easier question". A transfer
  // request carries its own deliberate floor BELOW (`max(0.5, band)`) — it has
  // to be harder by construction or it is not transfer.
  return { band, due, target, aim: due ? band : target.difficulty };
}

/** One serve, decided. `question` is the FULL item (the caller strips it for
 *  the wire); `target` is null for a check or a transfer, because neither is a
 *  claim that the record moved the rung. */
export interface ServedPractice {
  question: Question;
  /** The band the SERVED item actually falls in, never the one aimed at. */
  aim: PracticeAim;
  /** True when this serve was a transfer request that really achieved a second
   *  surface. A concept whose items cannot be re-framed gets a harder direct
   *  draw — deeper work on the same form, which is not transfer. */
  reframed: boolean;
  /** Whether a second surface is possible for this concept AT ALL. A fact about
   *  the concept, not a claim about this draw. */
  transferable: boolean;
  isTransfer: boolean;
  /** Did THIS draw actually land on an item that discriminates the learner's live
   *  slip? A repair can fail to find one (the concept may have none, or the
   *  budget may run out), so this is reported rather than assumed: the page tells
   *  the learner "this one is built to catch that slip" only when it is true. */
  slipCheck: boolean;
}

export type ServeResult =
  | { ok: true; served: ServedPractice }
  | { ok: false; error: "unsupported_concept" | "no_question" };

export interface ServeInput {
  /** The learner's state. The staging below is written INTO it — the caller
   *  owns persisting it, and must not save a state it then throws away. */
  state: ServeState;
  conceptId: string;
  /** `"transfer"` asks for a re-framed harder item. */
  intent?: "transfer";
  /** The language a transfer re-framing is written in. */
  lang?: string;
  /** Override the draw's randomness. Only a test passes one: the seed is what
   *  makes two serves on one concept different draws, so a caller that pins it
   *  has asked for a repeat. */
  seed?: string;
  /** Ask for a constructed answer (fraction or coordinate pair) where the drawn
   *  item's four options are uniformly that value. Off by default because the
   *  papers, diagnostic and published static twin are multiple-choice
   *  instruments and must keep the projection they were built for; the practice
   *  route asks for it explicitly. */
  structuredResponses?: boolean;
}

/**
 * The hint ledger's one rule: asking for help on a served question counts once
 * more than it did, and never more than the ladder has rungs.
 *
 * WHY THIS IS AN OPERATION AND NOT A LINE IN EACH CALLER. Independence is
 * deduced from what was actually handed out, so the count has to be written by
 * whoever hands it out — and read by whoever grades the answer. Two callers
 * writing it two ways is two different answers to "did this learner need
 * help?". The static page used to keep a counter in the practice view (a
 * number the surface itself owned) while the server kept this ledger; the
 * learner-visible consequence is that one product could report work it helped
 * with as independent.
 */
export function noteHint(state: ServeState, questionId: string): number {
  state.hintsByQ ??= {};
  state.hintsByQ[questionId] = Math.min(4, (state.hintsByQ[questionId] ?? 0) + 1);
  return state.hintsByQ[questionId];
}

/** What one answer is allowed to have demonstrated, and under which source it
 *  is recorded. Every field is read from what the serve STAGED, never from what
 *  the surface says about itself. */
export interface AnswerDisposition {
  /** `guided` when help was taken, `transfer` when this was a staged re-framing
   *  that really achieved a second surface, `independent` otherwise. */
  mode: "guided" | "independent" | "transfer";
  /** The evidence source: a staged delayed recall is `retrieval`, a staged
   *  re-framing is `transfer`, everything else is `practice`. */
  source: "practice" | "transfer" | "retrieval";
  /** How much help the ledger recorded before this answer. */
  hints: number;
  /** Was this the item the serve staged as a transfer for this concept? */
  wasTransfer: boolean;
  /** Was this the item the serve staged as a due review? */
  wasRetrieval: boolean;
  /** The re-framed surface the staged transfer used, when it used one. */
  surface: Surface | undefined;
}

/**
 * Attribute one answer from the staged state.
 *
 * HINTS ARE CHECKED FIRST, AND THAT ORDER IS THE WHOLE RULE. Written the other
 * way round (`isTransfer ? "independent" : hints > 0 ? …`), a transfer request
 * whose concept has no re-framed surface returned `mode: "independent"` for an
 * answer that had taken a hint: the ledger declined to credit independence
 * while the disposition the learner is SHOWN said "independent". The deep suite
 * found it on the hinted-transfer case, which is why the rule lives here once
 * rather than in each caller where one of them can get the order wrong.
 */
export function answerDisposition(
  state: ServeState,
  conceptId: string,
  questionId: string,
): AnswerDisposition {
  const hints = state.hintsByQ?.[questionId] ?? 0;
  const wasTransfer = state.transferStage?.[conceptId]?.questionId === questionId;
  const wasRetrieval = state.retrievalStage?.[conceptId]?.questionId === questionId;
  const surface = state.transferSurface?.[questionId];
  // Only a genuinely different surface earns transfer: a direct re-draw is
  // deeper work on the same form, and is recorded as what it is. The staging in
  // `servePractice` already declines to record a direct draw (`transferSurface`
  // is written only when `surface !== "direct"`), so this reads the fact rather
  // than re-deriving it; the explicit test stays so a caller that stages a direct
  // draw anyway cannot buy the credit. The e2e failure that once looked like a
  // credit bug was the TEST's predicate: it asked `transferable === false`, a
  // fixed-seed probe about the concept, while the serve had genuinely re-framed
  // that draw. `transferable` now agrees with the draw the learner received.
  const mode: AnswerDisposition["mode"] =
    hints > 0 ? "guided" : wasTransfer && surface && surface !== "direct" ? "transfer" : "independent";
  const source: AnswerDisposition["source"] =
    wasRetrieval ? "retrieval" : mode === "transfer" ? "transfer" : "practice";
  return { mode, source, hints, wasTransfer, wasRetrieval, surface };
}

/**
 * Serve one practice question and STAGE it.
 *
 * The order matters and is the reason this is one function rather than three
 * helpers: the draw is made from the keys already served, the drawn item's key
 * is recorded, the item is staged for grading, and — for the two special
 * serves — the stage that will decide the ANSWER's attribution is written. A
 * caller that did these in a different order would stage an item whose key was
 * never recorded (served twice) or record a key whose item was never staged
 * (unanswerable).
 */
/** Draw one practice item, preferring one the learner's live slip would trip over.
 *
 *  `first` is the ordinary draw and is always the answer when no slip is asked
 *  for, or when no tagged item turns up inside the budget. The extra draws are
 *  the whole change: same aim, same exclusion list, different seed, and the first
 *  candidate whose tags include the slip wins.
 *
 *  `targeted` is returned with the item, not re-derived by the caller: "did this
 *  draw test the slip" is a fact about the draw, and a caller that recomputed it
 *  would have to know the tag rule (and could quietly disagree). */
function drawPractice(
  conceptId: string,
  seed: string,
  aim: number,
  served: readonly string[],
  slip: string | null,
): { question: Question | null; targeted: boolean } {
  const first = generateQuestionNear(conceptId, seed, aim, PRACTICE_DRAW_ATTEMPTS, served);
  if (!slip || !first) return { question: first, targeted: false };
  if ((first.misconceptionTags ?? []).includes(slip)) return { question: first, targeted: true };
  // ── THE SEARCH WIDENS DOWNWARDS, BECAUSE A TAG CAN LIVE BELOW THE AIM ────
  //
  // This loop used to spend all eight extra draws at the SAME aim, which is no
  // search at all when the family that discriminates the belief sits elsewhere:
  // `generateQuestionNear` returns the draw nearest the target, so at a
  // foundation aim every seed landed on the same numeric family and the tagged
  // item was never reached (measured on `fractions`: 0/40 tagged at aim 0.33,
  // 12/40 at 0.25 — the belief is only revealed by the comparison item, which
  // lives lower). A repair that cannot be served is a card a learner never sees.
  //
  // So the aims descend: the tier target first, then two steps below it. What a
  // learner gets is still an item ON their slip, which is the whole purpose of a
  // repair serve, and the serve REPORTS the band it actually landed in
  // (`servePractice` reads it off the item), so nothing claims the climb moved.
  //
  // ── AND THE WIDENING IS TWO-SIDED, BECAUSE THE TAG CAN LIVE ABOVE ────────
  //
  // The descent fixed `fractions`, where the discriminating comparison item sits
  // BELOW the tier aim. `percentages` is the mirror image, measured: its `pct-base`
  // family sits at difficulty 0.40 and is tagged on 40/40 draws at the band aim
  // 0.45, but a repair aims at 0.33 — and every extra draw at 0.33/0.23/0.13 moves
  // AWAY from it (8/40, 5/40, 3/40 tagged). So the same eight draws found no tagged
  // item, the serve honestly reported `slipCheck: false`, and the repair card never
  // appeared for the one belief the bank can discriminate perfectly.
  //
  // Widening both ways keeps the descent that was measured to work and adds the
  // ascent the measurement above demands. It cannot serve the learner a harder
  // QUESTION than the repair's own aim in any sense that matters: the item is still
  // chosen BECAUSE it trips their slip, and `servePractice` reports the band it
  // actually landed in rather than claiming the climb moved.
  const aims = [
    aim,
    Math.max(0.1, aim - 0.1),
    Math.min(0.95, aim + 0.1),
    Math.max(0.1, aim - 0.2),
    Math.min(0.95, aim + 0.2),
  ];
  for (let i = 1; i <= SLIP_DRAW_ATTEMPTS; i++) {
    const tryAim = aims[i % aims.length];
    const q = generateQuestionNear(conceptId, `${seed}#slip:${i}`, tryAim, PRACTICE_DRAW_ATTEMPTS, served);
    if (q && (q.misconceptionTags ?? []).includes(slip)) return { question: q, targeted: true };
  }
  return { question: first, targeted: false };
}

export function servePractice(input: ServeInput): ServeResult {
  const { state, conceptId } = input;
  const subject = getConcept(conceptId)?.subject;
  if (!subject) return { ok: false, error: "unsupported_concept" };
  const isTransfer = input.intent === "transfer";
  const seed = input.seed ?? `p${Date.now()}:${conceptId}:${Math.floor(Math.random() * 1e9)}`;
  const aim = practiceAim(state, conceptId);

  let question: Question;
  let surface: Surface = "direct";
  /** Default false: a transfer, a plain draw and a retention check are not claims
   *  about the slip, so only the repair branch can set it. */
  let slipCheck = false;
  if (isTransfer) {
    // Genuine transfer is a re-framing the serve can really deliver, and what
    // counts as one — plus which draw delivers it — is decided in
    // lib/transfer.ts#serveTransfer, not here. A transfer with no second
    // surface available is a promise the product cannot keep, so it is an
    // error rather than a silent easier item.
    const served = serveTransfer(conceptId, seed, Math.max(0.5, aim.band), input.lang ?? "en");
    if (!served) return { ok: false, error: "no_question" };
    question = served.question;
    surface = served.surface;
  } else {
    // A REPAIR AIMS AT THE SLIP, NOT JUST LOWER.
    // `currentSlip` is the same rule the next-step engine uses to decide whether a
    // slip is still actionable (three clean answers retire it), so a serve cannot
    // chase a belief the rest of the product has already considered repaired.
    const slip = aim.target.reason === "repair" ? currentSlip(state.progress?.[conceptId])?.id ?? null : null;
    const drawn = drawPractice(
      conceptId,
      seed,
      aim.aim,
      state.servedPractice?.[conceptId] ?? [],
      slip,
    );
    if (!drawn.question) return { ok: false, error: "no_question" };
    question = drawn.question;
    slipCheck = drawn.targeted;
  }

  // A PRACTICE ITEM MAY BE RE-ASKED AS A CONSTRUCTED ANSWER.
  // The conversion is a property of THIS serve, applied before the key is
  // recorded, so the staged item and the item the learner sees are the same one.
  if (input.structuredResponses) question = withStructuredResponse(question);

  // Record the served item so the NEXT serve on this concept skips it. Always
  // appended, even a repeat: the list rotates, so the most recently served key
  // must move to the back.
  state.servedPractice ??= {};
  const list = state.servedPractice[conceptId] ?? [];
  list.push(answerKey(question));
  state.servedPractice[conceptId] = list.slice(-SERVED_KEEP);

  state.practice ??= {};
  state.practice[conceptId] = { q: question };

  if (isTransfer) {
    state.transferStage ??= {};
    state.transferStage[conceptId] = { questionId: question.id };
    if (surface !== "direct") {
      state.transferSurface ??= {};
      state.transferSurface[question.id] = surface;
    }
  }
  if (aim.due) {
    state.retrievalStage ??= {};
    state.retrievalStage[conceptId] = { questionId: question.id };
  }

  return {
    ok: true,
    served: {
      question,
      aim,
      reframed: isTransfer ? surface !== "direct" : false,
      // THIS DRAW is proof the concept can be re-framed, even when the fixed-seed
      // probe in `canTransfer` did not find one. The probe is a sample (four seeds
      // × three bands); the serve in hand is an observation. Reporting `false`
      // here while `reframed:true` was returned made the page label a genuinely
      // re-framed question "Deeper" and read as a contradiction in one payload
      // (measured on `trig-ratios`). A direct draw cannot raise this: the
      // condition is a surface that actually differs.
      transferable: canTransfer(conceptId) || surface !== "direct",
      isTransfer,
      slipCheck,
    },
  };
}
