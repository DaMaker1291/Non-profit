import "@/lib/i18n"; // server: register every language dictionary
import { NextResponse } from "next/server";
import {
  buildPaper, defaultPaperFor, markPaper, needsPaper, needsPaperId, needsReading,
  paperAllowedFor, paperConceptsTested, paperById, PAPERS, papersForSubject, type BuiltPaperAnswerKey, type PaperBasis,
} from "@/lib/papers";
import { specForProfile, servingCourseFor, explicitCourse, chosenSubjects, type ActiveSpec, type CourseFields } from "@/lib/specifications";
// EVERY READ AND WRITE HERE GOES THROUGH THE STORAGE PORT. These five were the
// file backend's own functions, so on a deployment configured for Postgres a paper
// was saved to a JSON file the learner's account knows nothing about.
import { activeStorage } from "@/lib/server/storage-file";
// The learner transaction, through the port-facing door (lib/server/transaction.ts).
import { withLearnerState } from "@/lib/server/transaction";
import { authorisedProfile } from "@/lib/server/auth";
// A paper is only sittable if it can be MARKED, and marking reads the key this
// route stores — so a store that cannot keep the key refuses the paper rather
// than handing over one that can never be marked.
import { storeWriteRefusalNow } from "@/lib/server/write-refusal";
import { analysePaper } from "@/lib/paper-analysis";
import { answerEvidence, type EvidenceEvent } from "@/lib/evidence";
import { commitAndProjectIn } from "@/lib/server/projection";
import { asQuestion, aiStatus, llmExamQuestions, type QuestionRequest } from "@/lib/llm";
import { subjectLabel } from "@/lib/subjects";
import type { SubjectId } from "@/lib/types";

const SUBJECTS: SubjectId[] = ["maths", "physics", "chemistry", "biology", "computing"];

function subjectFrom(raw: string | null): SubjectId {
  return SUBJECTS.includes(raw as SubjectId) ? (raw as SubjectId) : "maths";
}

/** Resolve the qualification a paper should be written to: the explicit
 *  request first, otherwise the learner's OWN course for this subject — a paper
 *  in physics is written to the physics course, not to whatever qualification
 *  happens to be first on the profile. */
function activeSpecFor(
  specParam: string | null,
  levelParam: string | null,
  profile: CourseFields | null,
  subject: SubjectId,
): ActiveSpec | { error: string } {
  if (specParam) {
    // VALIDATED, NOT TRUSTED. An earlier version accepted any known id and
    // filled a missing tier with `s.levels[0]` — Foundation, for the GCSE — so
    // `?spec=uk-gcse` silently bought a Foundation paper. It also ignored the
    // subject: `?spec=us-sat&subject=biology` named a maths-only qualification
    // and built a biology paper from it.
    const explicit = explicitCourse(specParam, levelParam ?? undefined, subject);
    if (!explicit.ok) return { error: explicit.error };
    return explicit.active;
  }
  return specForProfile(profile ?? {}, subject);
}

/** GET /api/paper — build (and store) a paper.
 *
 *  `ai=1` asks the model for exam-style questions in the learner's own
 *  qualification; every one is validated against the four-choice contract and
 *  anything malformed is dropped and backfilled from the deterministic engine,
 *  so the paper is never incomplete and never wrong. Results are cached on
 *  disk, so the second learner to sit that paper needs no connection at all. */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const subject = subjectFrom(searchParams.get("subject"));
  const lang = searchParams.get("lang") ?? "en";
  const seed = searchParams.get("seed") ?? `p${Date.now().toString(36)}`;
  const profile = await authorisedProfile(req, searchParams.get("id"), searchParams.get("secret"));
  const resolved = activeSpecFor(searchParams.get("spec"), searchParams.get("level"), profile?.profile ?? null, subject);
  if ("error" in resolved) return NextResponse.json({ error: resolved.error }, { status: 400 });
  const active = resolved;

  // ?list=1 — what papers exist for this qualification.
  if (searchParams.get("list") === "1") {
    // A VALID STAGE WITH NO AUTHORED CURRICULUM HAS NO PAPERS TO OFFER. The
    // display resolver would name the country's first qualification and this
    // list would then offer its papers — the GCSE Foundation answer for a Key
    // Stage 3 learner. An empty list is the truth: the pathway is recorded and
    // the teaching content is not authored yet.
    const listCourse = profile ? servingCourseFor(profile.profile, subject) : null;
    // THE LIST IS STILL A MENU FOR THIS LEARNER'S COURSE. It used to guard only
    // `curriculum_not_authored`, so a learner who had chosen GCSE but not its
    // tier fell through to the display resolver — Foundation — and was offered
    // Foundation papers by a list that never said a tier had been chosen. The
    // build path below refuses the same record with `course_incomplete`; the
    // list now refuses it the same way, and an explicit `?spec=&level=` (a
    // teacher or a shared link) remains a complete, deliberate request.
    if (!searchParams.get("spec") && listCourse && !listCourse.ok) {
      if (listCourse.reason === "incomplete") {
        return NextResponse.json(
          { error: "course_incomplete", courseIncomplete: true, reason: listCourse.reason, missing: listCourse.missing, subject },
          { status: 409 },
        );
      }
      return NextResponse.json({
        qualification: "",
        level: listCourse.resolution.stage?.name ?? "",
        stage: listCourse.resolution.stage?.id ?? null,
        unmapped: true,
        papers: [],
        ai: aiStatus(),
      });
    }
    // THE LEARNER'S OWN BOARD COMES FIRST, and every row says which board it is.
    // Two GCSE maths papers (AQA and Edexcel) carry the same published name, so
    // an unordered list of them read as the same paper listed twice — and an AQA
    // learner's "first" paper was whichever happened to be declared first in
    // lib/papers.ts. The ordering is explicit and the label is on the row.
    const mine = active.spec.board;
    // WHAT THE PAPER IS travels with every row: a blueprint read from the
    // awarding body's own structure says so and cites it, and the shape
    // OpenMind built to the qualification's band says that instead. Before this,
    // both were presented under one sentence that claimed the learner's board
    // "specification and format" — true for the boards and false for everyone
    // else, which is the one thing a picker must not do.
    // ── ONLY THE SUBJECTS THIS LEARNER STUDIES ───────────────────────────
    //
    // This read the qualification's COVERAGE, so a learner who chose maths and
    // nothing else was offered physics, chemistry, biology and computing papers
    // — 28 rows across five subjects for a course of one. Coverage answers "what
    // can this qualification teach"; the learner's subjects answer "what am I
    // sitting" (`chosenSubjects`), and only the second is the picker's question.
    const subjects = chosenSubjects(profile?.profile ?? null, active.spec);
    // ONE SET PER SUBJECT: the board's own papers where the qualification has
    // them, OpenMind's exam-shaped set where it does not (`papersForSubject`).
    // The two used to be added together, so GCSE maths appeared ten times — six
    // board papers (two boards publish the same three) and three modelled ones.
    const all = subjects
      .flatMap((s) => papersForSubject(active, s, lang).map((p) => ({
        id: p.id, name: p.name, subject: s, minutes: p.minutes, marks: p.marks,
        calculator: p.calculator, board: p.board ?? null,
        authored: (p.basis ?? "published") === "published",
        basis: (p.basis ?? "published") as PaperBasis,
        shapeSource: p.shapeSource ?? null,
        shapeNote: p.shapeNote ?? null,
      })))
      // The learner's own board first, and the order inside each board is the
      // board's own paper order.
      .sort((a, b) => (a.board === mine ? 0 : 1) - (b.board === mine ? 0 : 1));
    const authored = all.filter((p) => p.basis === "published");
    const modelled = all.filter((p) => p.basis !== "published");
    // ── THE PAPER BUILT FROM THIS LEARNER'S OWN RECORD ────────────────────
    // Offered only where the record actually says something: a learner who has
    // established everything they have met is not handed a paper "for their weak
    // ideas", because there are none. Read with `getProfile` — a READ — so
    // opening the picker never writes the learner's record, and read ONCE for
    // every subject rather than once per subject. The row's length is the
    // paper's real length, so the marks and minutes shown are the ones sat.
    const record = profile ? await activeStorage().getProfile(profile.profile.id) : null;
    const needs = record
      ? subjects
        .map((s) => ({ subject: s, reading: needsReading(record, active, s) }))
        .filter((x) => x.reading.weak.length > 0)
        .map((x) => {
          const tpl = needsPaper(active, x.subject, lang, x.reading.slots);
          return {
            id: tpl.id, name: tpl.name, subject: x.subject, minutes: tpl.minutes,
            marks: tpl.marks, calculator: tpl.calculator, board: null,
            authored: false as const, needs: true as const,
            basis: "modelled" as const, shapeSource: null, shapeNote: null,
          };
        })
      : [];
    // ORDER, and it is a decision: the board's own paper leads, because that is
    // the one a learner actually sits (the picker is grouped by subject and keeps
    // this order inside each group), then the paper built from their own record —
    // more theirs than anything below it — and only then the specification's
    // generic sets. A record-built paper can be SHORT (it is as long as the
    // unfinished work it is about), so leading with it would open a learner's
    // papers page on a two-question paper above a real mock.
    const list = [...authored, ...needs, ...modelled];
    return NextResponse.json({
      qualification: active.spec.name,
      level: active.level.name || active.level.id,
      papers: list,
      ai: aiStatus(),
    });
  }

  // ── A PAPER IS SERVED WORK, SO IT IS GATED LIKE THE SERVE ──────────────
  //
  // The list above is a menu and may name the course the record holds. Building
  // a paper puts questions on a desk, so it needs a FINISHED course: a learner
  // who chose a multi-tier qualification and no tier has not said what they
  // sit, and `specForProfile` would answer with the first tier (Foundation).
  // An explicit `spec` parameter is a named request — a teacher or a shared
  // link asking for a particular paper — and is honoured as such.
  if (!searchParams.get("spec") && profile) {
    const course = servingCourseFor(profile.profile, subject);
    if (!course.ok) {
      return NextResponse.json(
        { error: "course_incomplete", courseIncomplete: true, reason: course.reason, missing: course.missing, subject },
        { status: 409 },
      );
    }
  }
  const templateId = searchParams.get("templateId") ?? searchParams.get("template");
  // THE RECORD-BUILT PAPER IS READ, NOT LOOKED UP. It is in neither PAPERS nor
  // the built set — its length follows the learner's own record — so it is
  // recognised by its id, and when it is asked for the record is the only thing
  // that can say what the paper is about.
  const wantsNeeds = templateId !== null && templateId === needsPaperId(active, subject);
  const book = wantsNeeds && profile ? await activeStorage().getProfile(profile.profile.id) : null;
  const needsRead = book ? needsReading(book, active, subject) : null;
  if (wantsNeeds && (!needsRead || needsRead.weak.length === 0)) {
    // Asked for by name, but this record holds nothing to target. Refused rather
    // than quietly answered with the ordinary paper: the learner asked for their
    // own weak ground, and a generic mock is not that.
    return NextResponse.json({ error: "no_evidence_to_target" }, { status: 400 });
  }
  // A paper named by id is still bounded by WHOSE paper it is. `paperById` reads
  // the catalogue without knowing who is asking, so a link saved by a Core
  // IGCSE candidate (or by a learner who has since changed qualification) would
  // otherwise build the Extended paper, or another country's paper, for a
  // learner who cannot sit it. `paperAllowedFor` is the same rule the picker
  // filtered with, so what can be started and what is offered cannot disagree.
  const named = templateId ? paperById(templateId) : null;
  const template =
    (needsRead ? needsPaper(active, subject, lang, needsRead.slots) : null)
    ?? (named && paperAllowedFor(named, active) ? named : null)
    // A specification-built paper's id is DERIVED from the qualification, so it
    // is not in PAPERS — and without this lookup every choice in the picker
    // built Paper 1, whatever the learner had chosen.
    ?? (templateId ? papersForSubject(active, subject, lang).find((p) => p.id === templateId) ?? null : null)
    ?? defaultPaperFor(active, subject, lang);

  let built = buildPaper({
    active, subject, seed, lang, template,
    // The record's own candidates, in its own order, for the record-built paper.
    ...(needsRead ? { concepts: needsRead.candidates } : {}),
  });
  let aiUsed = 0;
  const status = aiStatus();

  if (searchParams.get("ai") === "1" && status.enabled) {
    const slots = built.paper.sections.flatMap((s) => s.questions.map((q) => ({ section: s.name, q })));
    // Bounded on purpose: a paper is written at the start of a sitting, and a
    // learner on a slow connection should not wait for thirty model calls.
    const capped = slots.slice(0, 12);
    const reqs: QuestionRequest[] = capped.map((s) => ({
      conceptId: s.q.conceptId,
      qualification: `${active.spec.name}${active.level.name ? ` ${active.level.name}` : ""} — ${subjectLabel(subject, "en")}`,
      difficulty: s.q.difficulty,
      language: lang,
      marks: s.q.marks,
      avoid: slots.map((x) => x.q.view.prompt),
    }));

    const cacheKey = `paper:${active.spec.id}:${active.level.id}:${subject}:${lang}:${seed}:${capped.length}`;
    let generated: Awaited<ReturnType<typeof llmExamQuestions>> =
      ((await activeStorage().cacheGet(cacheKey)) as Awaited<ReturnType<typeof llmExamQuestions>> | null) ?? [];
    if (generated.length === 0) {
      generated = await llmExamQuestions(reqs);
      if (generated.length) await activeStorage().cacheSet(cacheKey, generated);
    }

    // Pair each returned question with the first still-unclaimed slot for its
    // concept — an AI answer attached to the wrong concept would be recorded
    // against the wrong node of the learner model.
    const used = new Set<string>();
    const replacements: Record<string, { conceptId: string; question: ReturnType<typeof asQuestion> }> = {};
    for (const g of generated) {
      const slot = capped.find((s) => s.q.conceptId === g.conceptId && !used.has(s.q.id));
      if (!slot) continue;
      used.add(slot.q.id);
      replacements[slot.q.id] = {
        conceptId: g.conceptId,
        question: asQuestion(g, g.conceptId, slot.q.difficulty),
      };
      aiUsed++;
    }
    if (Object.keys(replacements).length) {
      built = buildPaper({ active, subject, seed, lang, template, replacements });
    }
  }

  const refusal = storeWriteRefusalNow();
  if (refusal) return refusal;
  await activeStorage().saveStoredPaper(built.key);

  return NextResponse.json({
    paper: built.paper,
    qualification: active.spec.name,
    level: active.level.name || active.level.id,
    specId: active.spec.id,
    // Honest provenance: the learner is told which questions a model wrote and
    // which the offline engine assembled, and that this is exam-style practice
    // written to their qualification rather than a scan of a copyrighted paper.
    source: aiUsed === 0 ? "engine" : aiUsed === built.paper.questionCount ? "ai" : "mixed",
    aiQuestions: aiUsed,
    engineQuestions: built.paper.questionCount - aiUsed,
    ai: status,
    specs: PAPERS.map((p) => p.id).length,
  });
}

interface MarkBody {
  paperId?: string;
  answers?: Record<string, number>;
  /** Typed answers for constructed-response items, one entry per part. */
  structuredAnswers?: Record<string, string[]>;
  /** Typed working for those parts: the only evidence a method mark can rest on. */
  structuredWorking?: Record<string, string[]>;
  /** Answers to the bank's numeric-response questions, keyed by question id. */
  numericAnswers?: Record<string, string>;
  id?: string;
  secret?: string;
  lang?: string;
}

/** POST /api/paper — mark a sitting, and record the evidence.
 *
 *  A paper is sat under exam conditions: no hints, no scaffolding, so every
 *  answer is recorded as *independent* evidence. That is exactly the signal the
 *  learner model is starved of, and it is why a past paper is worth more to
 *  OpenMind than thirty practice questions. */
export async function POST(req: Request): Promise<NextResponse> {
  let body: MarkBody = {};
  try {
    body = (await req.json()) as MarkBody;
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  if (!body.paperId) return NextResponse.json({ error: "missing paperId" }, { status: 400 });

  const key: BuiltPaperAnswerKey | null = await activeStorage().getStoredPaper(body.paperId);
  if (!key) return NextResponse.json({ error: "paper not found" }, { status: 404 });

  const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
  const structuredAnswers = body.structuredAnswers && typeof body.structuredAnswers === "object"
    ? body.structuredAnswers : {};
  const structuredWorking = body.structuredWorking && typeof body.structuredWorking === "object"
    ? body.structuredWorking : {};
  const numericAnswers = body.numericAnswers && typeof body.numericAnswers === "object"
    ? body.numericAnswers : {};
  const result = markPaper(key, answers, structuredAnswers, structuredWorking, numericAnswers);

  // Feed the learner model when we know whose paper it is.
  const profile = await authorisedProfile(req, body.id ?? null, body.secret ?? null);
  let recorded = 0;
  if (profile) {
    // ── A PAPER IS MARKED AS THIS LEARNER'S COURSE, OR NOT AS EVIDENCE ────
    //
    // The list and build paths resolve an incomplete course, but marking did
    // not: a learner whose GCSE tier was still unanswered could mark a Higher
    // paper by id and its eight answers became mastery evidence. The stored key
    // carries the course it was built for, so the two declarations can be
    // compared. A learner who has not chosen a tier is asked for it; a paper
    // from another course or tier is refused by name instead of being recorded
    // as this learner's work.
    const course = servingCourseFor(profile.profile, key.subject);
    if (!course.ok) {
      return NextResponse.json(
        { error: "course_incomplete", courseIncomplete: true, reason: course.reason, missing: course.missing, subject: key.subject },
        { status: 409 },
      );
    }
    if (key.spec !== course.active.spec.id || key.level !== course.active.level.id) {
      return NextResponse.json(
        {
          error: "paper_not_in_course",
          paper: { spec: key.spec, level: key.level, subject: key.subject },
          course: { spec: course.active.spec.id, level: course.active.level.id, subject: key.subject },
        },
        { status: 409 },
      );
    }
    // The marking below is computed from the key, but its whole point is the
    // EVIDENCE it records — so the refusal is asked before the work rather than
    // suffered after it.
    const refusal = storeWriteRefusalNow();
    if (refusal) return refusal;
    const learnerId = profile.profile.id;
    // One clock for the sitting: every model write and every event below
    // carries it, so replay reproduces the paper's model footprint exactly.
    const paperAt = Date.now();
    const pending: EvidenceEvent[] = [];
    await withLearnerState(learnerId, async (ctx, state) => {
      for (const q of result.perQuestion) {
        if (q.correct === null) continue; // unanswered is not evidence
        // Carry the key's misconception tags into the learner model. Without
        // them a paper says which IDEAS cost marks but never WHY — and the
        // tags are the one thing the mark scheme knows that the score does not.
        const tags = key.questions.find((k) => k.id === q.id)?.tags ?? [];
        // The answer reaches the ledger first and the model is projected from
        // it (below). One event per question, carrying the mark scheme's tags:
        // a paper question IS graded evidence, so it must survive a replay as
        // well as a model write, and it must say WHY. The whole sitting shares
        // ONE clock, so its model footprint replays as one sitting rather than
        // as answers spread over real time.
        pending.push(answerEvidence({
          learnerId,
          at: paperAt,
          source: "past_paper",
          subject: key.subject ?? null,
          conceptId: q.conceptId,
          specificationId: key.spec ?? null,
          questionId: `${key.id}:${q.id}`,
          correct: q.correct,
          chosen: q.chosen ?? -1,
          mode: "independent",
          hints: 0,
          score: { awarded: q.awarded, max: q.marks },
          tags,
        }) as EvidenceEvent);
        recorded++;
      }
      // ── THE CUTOVER: WRITE EVENT → CONFIRM APPEND → REPLAY → RESPOND ──
      // The sitting is written and confirmed BEFORE the learner model moves, and
      // the events travel on the transaction's own connection (§14.1).
      try {
        await commitAndProjectIn(ctx, state, pending);
      } catch {
        // The paper is still marked and the diagnosis is still returned — the
        // marking is computed from the key. What is honest is that NOTHING was
        // recorded: a model that moved without evidence is the one outcome
        // this path must not produce.
        recorded = 0;
      }
      return recorded;
    });
  }

  return NextResponse.json({
    result,
    // A paper is diagnostic evidence, not a score: which ideas cost marks,
    // which recurred, and what to drill. Computed server-side so the client
    // never has to re-derive the diagnosis (and cannot flatter it).
    analysis: analysePaper(key, result),
    conceptsTested: paperConceptsTested(key),
    name: key.name,
    minutes: key.minutes,
    calculator: key.calculator,
    recorded,
    // Marking here is exact for OpenMind's own questions (the key is known), so
    // the result is a mark, not an estimate. The *grade* is the estimate.
    gradeIsEstimate: true,
  });
}
