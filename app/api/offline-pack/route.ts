import { NextResponse } from "next/server";
import { statSync } from "node:fs";
import { join } from "node:path";
import { authorisedProfile } from "@/lib/server/auth";
import { newId } from "@/lib/server/store";
import { getConcept } from "@/lib/genome";
import { generateQuestion } from "@/lib/questions";
import { lessonStatus, PILOT_SEQUENCE } from "@/lib/pilot";
import { planFor, teachingLanguages } from "@/lib/lesson-plans";
import { languageProfile } from "@/lib/language-profile";
import { AUTHORED_LESSONS, authoredLessonFor } from "@/lib/lessons/authored";
import { offlineAssessmentItems } from "@/lib/offline-assessment";
import { audioFramesFor } from "@/lib/lesson-audio-frames";
import type { OfflinePack } from "@/lib/offline-pack";

export const dynamic = "force-dynamic";

/**
 * GET /api/offline-pack — a package a learner can keep on the device.
 *
 * WHAT IS SELECTABLE, AND WHY. Every lesson with an OpenMind-authored plan —
 * the original pilot set and the full authored curriculum — is eligible. Their
 * rights basis is the repository's own MIT licence rather than an imported
 * text with unclear permissions. This endpoint does not claim educator
 * approval — `review` says exactly what the lesson's review state is.
 *
 * A lesson authored after the pilot has no `lesson-plans` plan. It is packaged
 * from its AuthoredLesson instead, so the offline copy is still the authored
 * teaching rather than a placeholder. The generated multiple-choice practice
 * is the same bank the rest of the product uses.
 *
 * THE ANSWER KEY IS PART OF THE PACK. That is the point of an offline activity:
 * the device has to mark the answer without a server. The resulting evidence is
 * later ingested with `provenance: "device"` — real work, disclosed as
 * unverified — through /api/evidence. Online serving never uses this path.
 */
const OFFLINE_IDS: readonly string[] = Array.from(new Set([
  ...PILOT_SEQUENCE,
  ...AUTHORED_LESSONS.map((l) => l.conceptId),
]));

type Me = NonNullable<Awaited<ReturnType<typeof authorisedProfile>>>;

/** Bytes of a checked-in audio file. A missing file is 0 here: the download
 *  then fails at that frame with its own message, and the size shown is never
 *  inflated by a guess. */
function audioBytes(path: string): number {
  try { return statSync(join(process.cwd(), "public", path)).size; } catch { return 0; }
}

/** A compact offline plan from the authored contract. It is deliberately a
 *  translation of the same fields the printed sheet uses, not a new summary. */
function authoredOfflinePlan(conceptId: string): OfflinePack["plan"] | null {
  const l = authoredLessonFor(conceptId, "en");
  if (!l) return null;
  return {
    objective: l.objectives[0]?.statement ?? l.curriculum.reference,
    intuition: l.introduction.hook,
    idea: l.explanation.flatMap((e) => [e.heading, ...e.paragraphs]),
    traps: l.misconceptions.map((m) => ({ move: m.belief, why: m.whyItFails })),
    usedFor: l.curriculum.reference,
    figure: null,
    workedExamples: l.workedExamples.map((w) => ({
      prompt: w.prompt,
      steps: w.steps.map((s) => `${s.move} — ${s.why}`),
      answer: w.answer,
    })),
  };
}

/**
 * ONE PACK BUILDER, TWO DOORS.
 *
 * The list used to describe only the lesson's id and title, so the one-tap
 * save control had no honest size to print before a learner spent data on it.
 * Building the same object here lets the list report the exact JSON bytes that
 * the download will store, and lets the download return exactly what was
 * measured. Nothing about the pack's rights, language fallback or review state
 * is relaxed by going through this function.
 */
function buildPack(me: Me, conceptId: string): OfflinePack | null {
  if (!OFFLINE_IDS.includes(conceptId)) return null;

  const requestedLanguage = languageProfile(me.profile).teaching;
  // A pack is labelled with the language its teaching is ACTUALLY in. When a
  // complete translation does not exist, `planFor` falls back to English; the
  // pack says so rather than relabelling English text as the learner's language.
  const language = teachingLanguages(conceptId).includes(requestedLanguage) ? requestedLanguage : "en";
  const teachingTranslated = language === requestedLanguage;
  const questionsTranslated = requestedLanguage === "en";
  const authored = authoredLessonFor(conceptId, "en");
  // THE AUTHORED WORKED EXAMPLES ARE PART OF THE TEACHING, NOT AN EXTRA.
  // A plan record carries the explanation and the traps, but not always the
  // worked examples; the authored contract does. For `fractions` the plan's
  // examples were empty, so the offline pack taught the idea and then gave the
  // learner practice without a single modelled step. Merge them when the pack
  // is English (the authored contract is English); never inject English steps
  // into a translated plan.
  const authoredPlan = language === "en" && authored ? authoredOfflinePlan(conceptId) : null;
  const rawPlan = planFor(conceptId, language) ?? authoredPlan;
  if (!rawPlan) return null;
  const workedExamples = ((rawPlan.workedExamples ?? []).length > 0
    ? rawPlan.workedExamples
    : authoredPlan?.workedExamples) ?? [];
  // Normalise the two plan shapes (a generated LessonPlan and an authored one)
  // to the exact offline payload. This is the original route's translation,
  // kept in one place now that the list measures the same object.
  const plan: OfflinePack["plan"] = {
    objective: rawPlan.objective,
    intuition: rawPlan.intuition,
    idea: [...rawPlan.idea],
    traps: rawPlan.traps.map((t) => ({ move: t.move, why: t.why })),
    usedFor: rawPlan.usedFor,
    figure: rawPlan.figure ?? null,
    workedExamples: workedExamples.map((w) => ({
      prompt: w.prompt,
      steps: [...w.steps],
      answer: w.answer,
    })),
  };

  const assessments = authored ? offlineAssessmentItems(authored) : [];
  // EVERY SPOKEN FRAME, WITH ITS PICTURE AND ITS WORDS. The audio itself is
  // fetched separately by the download control and kept as a Blob; this is the
  // manifest the reader needs to draw the frame before any file is played.
  const frames = authored
    ? audioFramesFor(authored, planFor(conceptId)?.figure ?? null).map((frame) => ({
        id: frame.id,
        eyebrow: frame.eyebrow,
        caption: frame.caption,
        speech: frame.speech,
        notation: frame.notation,
        figure: frame.figure,
        audio: frame.audio,
        bytes: audioBytes(frame.audio),
      }))
    : [];
  const concept = getConcept(conceptId);
  const questions = [0, 1, 2]
    .map((i) => generateQuestion(conceptId, `offline:${me.profile.id}:${conceptId}:${i}`))
    .filter((q): q is NonNullable<typeof q> => q !== null);

  return {
    packId: newId("opack"),
    conceptId,
    title: concept?.title ?? conceptId,
    subject: concept?.subject ?? null,
    language,
    requestedLanguage,
    questionLanguage: "en",
    teachingTranslated,
    questionsTranslated,
    complete: teachingTranslated && questionsTranslated,
    rights: {
      basis: "OpenMind-authored",
      licence: "MIT",
      note: "Only lessons authored in this repository are packaged. No third-party text is included.",
    },
    review: lessonStatus(conceptId).state,
    issuedAt: Date.now(),
    plan,
    questions,
    assessments,
    frames,
    audioBytes: frames.reduce((sum, frame) => sum + (frame.bytes ?? 0), 0),
  };
}

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const me = await authorisedProfile(req, url.searchParams.get("id"), url.searchParams.get("secret"));
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const requestedLanguage = languageProfile(me.profile).teaching;

  if (url.searchParams.get("list") === "1") {
    const concepts = OFFLINE_IDS.flatMap((id) => {
      const pack = buildPack(me, id);
      if (!pack) return [];
      return [{
        id,
        title: pack.title,
        subject: pack.subject,
        review: pack.review,
        language: pack.language,
        requestedLanguage: pack.requestedLanguage,
        teachingTranslated: pack.teachingTranslated,
        questionLanguage: pack.questionLanguage,
        complete: pack.complete,
        // Exact UTF-8 bytes of the JSON the download returns. The control prints
        // this before the learner taps, so a "2 MB" promise is measured, not guessed.
        bytes: Buffer.byteLength(JSON.stringify(pack), "utf8"),
      }];
    });
    return NextResponse.json({
      concepts,
      requestedLanguage,
      rights: "OpenMind-authored lessons, MIT-licensed; no third-party text is packaged.",
    });
  }

  const conceptId = url.searchParams.get("concept") ?? "";
  const pack = buildPack(me, conceptId);
  if (!pack) {
    if (!OFFLINE_IDS.includes(conceptId)) {
      return NextResponse.json({ error: "not an offline lesson" }, { status: 400 });
    }
    return NextResponse.json({ error: "no complete lesson" }, { status: 404 });
  }

  // THE SIZE BEFORE THE DOWNLOAD. JSON bytes plus the measured audio files; the
  // control prints this exact figure before a learner spends data.
  if (url.searchParams.get("meta") === "1") {
    const audio = (pack.frames ?? []).reduce((sum, frame) => sum + (frame.bytes ?? 0), 0);
    const json = Buffer.byteLength(JSON.stringify(pack), "utf8");
    return NextResponse.json({
      conceptId,
      jsonBytes: json,
      audioBytes: audio,
      totalBytes: json + audio,
      frames: (pack.frames ?? []).map((frame) => ({ id: frame.id, bytes: frame.bytes ?? 0 })),
    }, { headers: { "Cache-Control": "no-store" } });
  }

  // The pack carries the answer key: it must never sit in a shared HTTP cache.
  return NextResponse.json(pack, { headers: { "Cache-Control": "no-store" } });
}
