#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// EVERY LESSON, CHECKED AGAINST THE SAME LIST.
//
// This is the whole-catalogue audit, not a sample. It reads the same compiled
// modules the app serves (genome, authored lessons, plans, audio frames,
// assessment rules, question bank) and reports one row per concept with the
// faults a machine can see:
//
//   • a concept with no authored lesson or no plan
//   • an audio frame whose caption is not the lesson's own words, or a caption
//     that is more than two sentences, or a frame with nothing to say
//   • a marked assessment item with no key, a duplicate accepted answer, an
//     incomplete gap/matching/ordering/diagram item
//   • an instruction sentence longer than twelve words
//   • a practice draw with fewer than four distinct options, a key that is not
//     among them, or an explanation that is a formula with no sentence
//
// It cannot judge whether a lesson is TRUE, well judged or well taught. That is
// what a subject teacher is for, and `audit/faults.md` says so.
//
// Run: node scripts/lesson-full-audit.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const G = require("../.verify/genome.js");
const A = require("../.verify/lessons/authored/index.js");
const P = require("../.verify/lesson-plans.js");
const F = require("../.verify/lesson-audio-frames.js");
const CFG = require("../.verify/lesson-audio-config.js");
const AS = require("../.verify/lesson-assessment.js");
const Q = require("../.verify/questions.js");

const MAX_WORDS = CFG.LESSON_AUDIO_CONFIG.maxWords;

const words = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const flat = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
const sentences = (s) => {
  const text = String(s || "").replace(/\s+/g, " ").trim();
  if (!text) return [];
  const out = [];
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch !== "." && ch !== "!" && ch !== "?") continue;
    const next = text[i + 1];
    if (next !== undefined && !/\s/.test(next)) continue;
    const after = text.slice(i + 1).trimStart()[0] ?? "";
    if (after && !/[A-Z0-9([“"']/.test(after)) continue;
    out.push(text.slice(start, i + 1).trim());
    start = i + 1;
  }
  const tail = text.slice(start).trim();
  if (tail) out.push(tail);
  return out;
};

function proseOf(lesson) {
  const parts = [];
  const add = (t) => { if (typeof t === "string" && t.trim()) parts.push(t); };
  add(lesson.introduction?.hook);
  add(lesson.introduction?.why);
  for (const section of lesson.explanation ?? []) {
    add(section.heading);
    for (const p of section.paragraphs ?? []) add(p);
  }
  for (const r of lesson.representations ?? []) { add(r.body); add(r.caption); }
  for (const w of lesson.workedExamples ?? []) {
    add(w.prompt);
    for (const s of w.steps ?? []) { add(s.move); add(s.why); }
    add(w.answer);
  }
  for (const m of lesson.misconceptions ?? []) {
    add(m.belief); add(m.whyItFails); add(m.correction);
    add(m.contrast?.wrong); add(m.contrast?.right);
  }
  for (const s of lesson.summary ?? []) add(s);
  for (const p of lesson.guidedPractice ?? []) add(p.prompt);
  for (const a of lesson.assessment ?? []) add(a.prompt);
  for (const t of lesson.transfer ?? []) add(t.prompt);
  return parts.join("\n");
}

// A SCENARIO IS NOT AN INSTRUCTION. "A learner says 999 is larger than 1,000
// because it has three of its digits filled" is a stem the next sentence acts
// on; counting it as a 21-word instruction would report every scenario prompt
// as a reading fault. The rule is about the sentence that TELLS the learner what
// to do, so only an imperative opening counts.
const IMPERATIVE = /^(Choose|Write|Work|Read|Tap|Pick|Answer|Explain|State|Calculate|Estimate|Find|Give|Show|Compare|Put|Use|Round|Name|Say|Look|Label|Match|Complete|Select|Drag|Sort|Describe|List|Draw|Decide|Justify|Suggest|Predict|Solve|Convert|Simplify|Expand|Factorise|Substitute|Repeat|Test|Repair|Trace|Order|Sketch)\b/i;

function instructionSentences(lesson, plan) {
  const out = [];
  const add = (where, text) => {
    for (const s of sentences(text)) {
      if (words(s) > 12 && IMPERATIVE.test(s.trim())) out.push({ where, words: words(s), text: s.slice(0, 220) });
    }
  };
  for (const item of lesson.assessment ?? []) add(`assessment:${item.id}`, item.prompt);
  for (const item of lesson.guidedPractice ?? []) add(`practice:${item.id}`, item.prompt);
  for (const item of lesson.transfer ?? []) add(`transfer:${item.id}`, item.prompt);
  if (plan) { add("objective", plan.objective); for (const t of plan.traps ?? []) add("trap", t.move); }
  return out;
}

function assessmentFaults(lesson) {
  const faults = [];
  for (const item of lesson.assessment ?? []) {
    const where = `assessment:${item.id}`;
    const gradable = AS.isGradable(item);
    const hasKey = Boolean(
      item.check || item.structured || item.gaps || item.matching || item.ordering || item.diagram,
    );
    if (gradable && !hasKey) faults.push({ kind: "check_no_key", where, detail: "marked item has no key at all" });
    if (item.check) {
      const accepted = item.check.accepted ?? [];
      if (accepted.length === 0) faults.push({ kind: "check_no_key", where, detail: "check.accepted is empty" });
      const seen = new Set();
      for (const a of accepted) {
        const key = a.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
        if (seen.has(key)) faults.push({ kind: "check_duplicate_key", where, detail: `"${a}" is accepted twice` });
        seen.add(key);
      }
    }
    if (item.gaps) {
      if (!item.gaps.gaps?.length) faults.push({ kind: "gaps_incomplete", where, detail: "no gaps" });
      for (const g of item.gaps.gaps ?? []) {
        if (!(g.accepted ?? []).length) faults.push({ kind: "gaps_incomplete", where, detail: `gap ${g.id} accepts nothing` });
      }
    }
    if (item.matching) {
      const left = item.matching.left ?? [];
      const pairs = item.matching.pairs ?? {};
      if (left.length < 2) faults.push({ kind: "matching_incomplete", where, detail: "fewer than two pairs" });
      for (const l of left) {
        const key = typeof l === "string" ? l : l.id;
        if (!(key in pairs)) faults.push({ kind: "matching_incomplete", where, detail: `left ${key} has no pair` });
      }
    }
    if (item.ordering) {
      const ids = (item.ordering.items ?? []).map((x) => (typeof x === "string" ? x : x.id));
      const order = (item.ordering.correctOrder ?? []).map((x) => (typeof x === "string" ? x : x.id));
      if (order.length !== ids.length) faults.push({ kind: "ordering_incomplete", where, detail: `${order.length} of ${ids.length} ordered` });
      else if (new Set(order).size !== order.length || order.some((x) => !ids.includes(x))) {
        faults.push({ kind: "ordering_incomplete", where, detail: "correctOrder is not a permutation of the items" });
      }
    }
    if (item.diagram) {
      const targets = new Set((item.diagram.targets ?? []).map((t) => t.id));
      const labels = item.diagram.labels ?? [];
      if (labels.length < 2) faults.push({ kind: "diagram_incomplete", where, detail: "fewer than two labels" });
      for (const l of labels) {
        if (!targets.has(l.targetId)) faults.push({ kind: "diagram_incomplete", where, detail: `label "${l.text}" points at no target` });
      }
    }
  }
  return faults;
}

function audioFaults(lesson, plan) {
  const faults = [];
  let frames = [];
  try {
    frames = F.audioFramesFor(lesson, plan?.figure ?? null);
  } catch (error) {
    faults.push({ kind: "audio_broken", where: "audio", detail: String(error).slice(0, 160) });
    return { faults, frames };
  }
  const source = flat(proseOf(lesson));
  if (frames.length < 6) faults.push({ kind: "audio_frames", where: "audio", detail: `${frames.length} frames` });
  for (const frame of frames) {
    if (!frame.caption?.trim()) faults.push({ kind: "audio_empty", where: frame.id, detail: "no caption" });
    if (!frame.speech?.trim()) faults.push({ kind: "audio_empty", where: frame.id, detail: "nothing to say" });
    const count = sentences(frame.caption).length;
    if (count > 2) faults.push({ kind: "audio_caption_long", where: frame.id, detail: `${count} sentences` });
    if (words(frame.caption) > MAX_WORDS) faults.push({ kind: "audio_caption_long", where: frame.id, detail: `${words(frame.caption)} words` });
    if (frame.caption && source && !source.includes(flat(frame.caption))) {
      faults.push({ kind: "audio_mismatch", where: frame.id, detail: `"${frame.caption.slice(0, 90)}" is not in the lesson text` });
    }
    if (!frame.figure) faults.push({ kind: "audio_no_figure", where: frame.id, detail: "frame has no picture" });
  }
  return { faults, frames };
}

function practiceFaults(id) {
  const faults = [];
  let drawn = 0;
  let numeric = 0;
  let sample = null;
  for (let i = 0; i < 6; i += 1) {
    let q;
    try {
      q = Q.generateQuestionAt(id, 9001 + i * 131, 0.5);
    } catch {
      continue;
    }
    if (!q) continue;
    drawn += 1;
    sample ??= Object.keys(q);
    const choices = q.choices ?? q.options ?? null;
    if (!choices) { numeric += 1; continue; }
    const texts = choices.map((c) => (typeof c === "string" ? c : c.text ?? String(c)));
    if (texts.length < 4) faults.push({ kind: "practice_options", where: `draw ${i + 1}`, detail: `${texts.length} options` });
    if (new Set(texts).size !== texts.length) faults.push({ kind: "practice_options", where: `draw ${i + 1}`, detail: "two identical options" });
    // THE ANSWER IS AN INDEX INTO `choices`, not the option's text. Checking
    // the index's range is the whole rule; comparing the number with the strings
    // reported every numeric concept as broken.
    const keyIndex = typeof q.answer === "number" ? q.answer : Number.NaN;
    if (!Number.isInteger(keyIndex) || keyIndex < 0 || keyIndex >= texts.length) {
      faults.push({ kind: "practice_key", where: `draw ${i + 1}`, detail: `answer index ${String(q.answer)} names no option` });
    }
    if (words(q.explanation) < 6) faults.push({ kind: "practice_explanation", where: `draw ${i + 1}`, detail: `${words(q.explanation)} words` });
  }
  if (drawn === 0) faults.push({ kind: "practice_none", where: "practice", detail: "no item could be drawn" });
  return { faults, drawn, numeric, sample };
}

const rows = [];
const totals = {};
const bump = (kind) => { totals[kind] = (totals[kind] ?? 0) + 1; };

for (const concept of G.CONCEPTS) {
  const id = concept.id;
  const lesson = A.AUTHORED_BY_CONCEPT[id];
  const plan = P.planFor(id);
  const faults = [];
  if (!lesson) faults.push({ kind: "no_lesson", where: id, detail: "no authored lesson" });
  if (!plan) faults.push({ kind: "no_plan", where: id, detail: "no lesson plan" });
  let frames = [];
  if (lesson) {
    const audio = audioFaults(lesson, plan);
    frames = audio.frames;
    faults.push(...audio.faults);
    faults.push(...assessmentFaults(lesson));
    for (const s of instructionSentences(lesson, plan)) {
      faults.push({ kind: "instruction_long", where: s.where, detail: `${s.words} words: ${s.text}` });
    }
  }
  const practice = practiceFaults(id);
  faults.push(...practice.faults);
  for (const f of faults) bump(f.kind);
  rows.push({
    conceptId: id,
    title: concept.title,
    subject: concept.subject,
    audioFrames: frames.length,
    practiceDraws: practice.drawn,
    practiceNumeric: practice.numeric,
    faults,
  });
}

const bySubject = {};
for (const row of rows) {
  const s = (bySubject[row.subject] ??= { lessons: 0, withFaults: 0, faults: 0 });
  s.lessons += 1;
  s.faults += row.faults.length;
  if (row.faults.some((f) => f.kind !== "instruction_long")) s.withFaults += 1;
}

const out = {
  generatedBy: "scripts/lesson-full-audit.mjs",
  at: new Date().toISOString(),
  lessons: rows.length,
  lessonsWithFaults: rows.filter((r) => r.faults.some((f) => f.kind !== "instruction_long")).length,
  lessonsWithLongInstructions: rows.filter((r) => r.faults.some((f) => f.kind === "instruction_long")).length,
  totals,
  bySubject,
  rows,
};
mkdirSync("audit", { recursive: true });
writeFileSync("audit/lesson-audit.json", JSON.stringify(out, null, 2));

const nonInstruction = Object.entries(totals).filter(([k]) => k !== "instruction_long");
console.log(JSON.stringify({
  lessons: out.lessons,
  lessonsWithFaults: out.lessonsWithFaults,
  lessonsWithLongInstructions: out.lessonsWithLongInstructions,
  totals,
  nonInstructionTotal: nonInstruction.reduce((n, [, v]) => n + v, 0),
  bySubject,
  sampleRow: rows.find((r) => r.faults.length) ?? null,
}, null, 2));
