// ─────────────────────────────────────────────────────────────────────────────
// A LESSON A LEARNER CAN HEAR — FOR EVERY SUBJECT WITH AUDIO.
//
// The authored lessons teach with four to six idea paragraphs, four
// representations, two worked examples, three traps and a summary. That is the
// right depth to READ and the wrong shape to meet first if reading is slow.
//
// This module turns one authored lesson into a short audio-first sequence. It
// is SUBJECT-AGNOSTIC: the subject comes from the lesson itself, and the path is
// `/audio/<subject>/...`. Maths, chemistry, physics, biology and computing use
// the same builder, so a change to one cannot leave the others behind. The
// maths lesson TEXT is untouched: only its audio frames are derived.
//
// Every frame carries:
//   • at most two short sentences on screen and in the voice (the same words),
//   • the concept's own diagram,
//   • its own audio file, rendered ahead of time.
//
// It invents no teaching. Each frame is a trimmed sentence pair from the real
// lesson; the full authored reading, worked examples, flashcards, quick check,
// marked assessment and misconception contrast stay below on the page.
//
// PURE. The renderer and the gate both call this, so the frame a learner hears
// and the frame a check measures cannot be two different sequences.
// ─────────────────────────────────────────────────────────────────────────────

import type { AuthoredLesson } from "./lesson-contract";
import type { LessonFigureSpec } from "./lesson-figure";
import type { FigureSpec } from "./types";
import { firstSentences } from "./lesson-storyboard";
import { LESSON_AUDIO_CONFIG, lessonAudioPath } from "./lesson-audio-config";
import { sentenceCount, spokenText, spokenTextAr, spokenTextBn, spokenTextEs, spokenTextFr, spokenTextHa, spokenTextHi, spokenTextPt, spokenTextSw, spokenTextAm, wordCount } from "./lesson-audio";

export type AudioLessonFigure =
  /** A plan or question figure, drawn by components/question-figure. */
  | { readonly render: "question"; readonly spec: FigureSpec; readonly caption: string }
  /** An authored lesson figure (venn, tree, bar, …), drawn by
   *  components/lesson-figure. The two systems are deliberately separate: a
   *  lesson figure must not leak into a served question. */
  | { readonly render: "lesson"; readonly spec: LessonFigureSpec; readonly caption: string };

/** What a caller has to hand: the plan's figure, an already-chosen audio
 *  figure, or nothing. */
type FigureInput = { readonly spec: FigureSpec; readonly caption: string } | AudioLessonFigure | null | undefined;

export type AudioFrameKind = "start" | "idea" | "see" | "example" | "trap" | "recap";

export interface AudioLessonFrame {
  readonly id: string;
  readonly kind: AudioFrameKind;
  readonly eyebrow: string;
  /** The two sentences shown under the picture and spoken by the voice. */
  readonly caption: string;
  /** What the voice says, after the notation normaliser. */
  readonly speech: string;
  /** A formula or equation shown with the frame. Never a third sentence. */
  readonly notation?: string;
  /** FALSE when the notation is a code listing or a trace. It is shown, and it
   *  is never read aloud: a voice that says a variable name is worse than
   *  silence, and the caption already carries the meaning. */
  readonly readNotation?: boolean;
  readonly audio: string;
  readonly figure: AudioLessonFigure;
}

const MAX_FRAMES = 24;

/** Two sentences, and no more than the configured word budget. The second
 *  sentence is dropped rather than cut in half: a half sentence read aloud is
 *  worse than one whole one. */
export function shortCaption(text: string, maxWords = LESSON_AUDIO_CONFIG.maxWords): string {
  const first = firstSentences(text, 1).trim();
  if (!first) return "";
  if (wordCount(first) >= maxWords) return trimToClause(first, maxWords + 8);
  const two = firstSentences(text, 2).trim();
  if (two && wordCount(two) <= maxWords) return two;
  return first;
}

/** A single sentence longer than a frame is CUT AT A CLAUSE, not mid-phrase.
 *  Some authored sentences are 45 words of conditions separated by commas and
 *  a semicolon; read aloud whole they are a paragraph, not a frame. The last
 *  comma/semicolon/colon before the word budget ends a complete clause, so the
 *  frame stays grammatical and keeps the author's words up to that point. If
 *  the sentence has no such break, it is left alone and the gate says so. */
function trimToClause(text: string, limit: number): string {
  let cut = -1;
  for (const match of text.matchAll(/[,;:،؛]\s/g)) {
    const prefix = text.slice(0, match.index).trim();
    const words = wordCount(prefix);
    if (words >= 6 && words <= limit) cut = match.index ?? -1;
  }
  if (cut < 0) return text;
  return `${text.slice(0, cut).trim()}.`;
}

function line(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** The picture is the concept's authored diagram, on every frame. It is the one
 *  drawing the lesson already owns and the caption under it does the naming, so
 *  a learner who cannot read still has a picture that belongs to the words.
 *
 *  A maths plan may deliberately declare no plan figure (the prose-heavy
 *  lessons: decimals, percentages, probability). Those lessons still OWN an
 *  authored representation figure, so the builder falls back to it rather than
 *  refusing the lesson a picture it already has. No figure is invented and no
 *  lesson word is touched. */
export function audioFigureFor(lesson: AuthoredLesson, figure: FigureInput): AudioLessonFigure | null {
  if (figure) {
    return "render" in figure ? figure : { render: "question", spec: figure.spec, caption: figure.caption };
  }
  const authored = lesson.representations.find((block) => block.figure?.spec)?.figure;
  return authored ? { render: "lesson", spec: authored.spec, caption: authored.caption } : null;
}

export function audioFramesFor(lesson: AuthoredLesson, planFigure: FigureInput, language = "en"): AudioLessonFrame[] {
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const figure = audioFigureFor(lesson, planFigure);
  // A frame without a picture is not an audio-first frame. The caller reports
  // the lesson instead of rendering a pictureless sequence.
  if (!figure) return [];
  const frames: Omit<AudioLessonFrame, "audio" | "speech" | "figure">[] = [];
  const add = (frame: Omit<AudioLessonFrame, "audio" | "speech" | "figure">) => {
    const caption = line(frame.caption);
    if (!caption) return;
    frames.push({ ...frame, caption });
  };

  add({ id: "start", kind: "start", eyebrow: vi ? "Bắt đầu tại đây" : id ? "Mulai di sini" : am ? "ከዚህ ይጀምሩ" : ha ? "Fara a nan" : bn ? "এখান থেকে শুরু" : es ? "Empieza aquí" : sw ? "Anza hapa" : ar ? "ابدأ من هنا" : pt ? "Comece aqui" : fr ? "Commence ici" : hi ? "यहाँ से शुरू करें" : "Start here", caption: shortCaption(lesson.introduction.hook) });
  add({ id: "why", kind: "start", eyebrow: vi ? "Vì sao điều này quan trọng" : id ? "Mengapa ini penting" : am ? "ለምን ጠቃሚ ነው" : ha ? "Dalilin da ya sa yake da muhimmanci" : bn ? "কেন এটা দরকার" : es ? "Por qué importa" : sw ? "Kwa nini ni muhimu" : ar ? "لماذا هذا مهم" : pt ? "Por que isso importa" : fr ? "Pourquoi c'est important" : hi ? "यह क्यों ज़रूरी है" : "Why it matters", caption: shortCaption(lesson.introduction.why) });

  lesson.explanation.forEach((section, index) => {
    add({
      id: `idea-${index + 1}`,
      kind: "idea",
      eyebrow: vi ? `Ý tưởng · ${index + 1}` : id ? `Gagasan · ${index + 1}` : am ? `ሐሳብ · ${index + 1}` : ha ? `Ra'ayin · ${index + 1}` : bn ? `ভাবটি · ${index + 1}` : es ? `Idea · ${index + 1}` : sw ? `Wazo · ${index + 1}` : ar ? `الفكرة · ${index + 1}` : pt ? `Ideia · ${index + 1}` : fr ? `Idée · ${index + 1}` : hi ? `विचार · ${index + 1}` : `The idea · ${index + 1}`,
      caption: shortCaption(section.paragraphs[0] ?? ""),
    });
  });

  lesson.representations.slice(0, 3).forEach((block, index) => {
    // THE CARD'S OWN EXPLANATION, NOT A SEPARATE EXAMPLE. Every "See it" card
    // body is now the plain-language key: each symbol is named in words with
    // its unit before the formula is used, and the body says what the formula
    // means. The voice must say those same words, not an earlier caption that
    // used the symbols before naming them. Cards are held to the two-sentence,
    // 40-word frame budget by scripts/see-it-card-check.mjs.
    // A COMPUTING LISTING IS SHOWN, NOT SPOKEN. The body says what the code
    // does; reading `for i in range(3):` aloud teaches nothing.
    const readNotation = !/^computing\.(code|trace|test|debug)$/.test(block.kind);
    add({
      id: `see-${index + 1}`,
      kind: "see",
      eyebrow: vi ? "Xem hình này" : id ? "Lihat ini" : am ? "ይመልከቱት" : ha ? "Duba shi" : bn ? "চোখে দেখুন" : es ? "Míralo" : sw ? "Tazama" : ar ? "شاهدها" : pt ? "Veja" : fr ? "Regarde" : hi ? "इसे देखिए" : "See it",
      caption: line(block.body || block.caption || ""),
      notation: block.notation ? line(block.notation) : undefined,
      readNotation,
    });
  });

  // ONE FRAME PER MOVE. A move and its reason are exactly two sentences, which
  // is the frame limit — and the reason is the part a learner cannot guess.
  lesson.workedExamples.slice(0, 2).forEach((example, exampleIndex) => {
    example.steps.slice(0, 3).forEach((step, stepIndex) => {
      add({
        id: `example-${exampleIndex + 1}-${stepIndex + 1}`,
        kind: "example",
        eyebrow: vi
          ? (exampleIndex === 0 ? `Xem ví dụ · bước ${stepIndex + 1}` : `Xem ví dụ khác · bước ${stepIndex + 1}`)
          : id
          ? (exampleIndex === 0 ? `Lihat satu contoh · langkah ${stepIndex + 1}` : `Lihat contoh lain · langkah ${stepIndex + 1}`)
          : am
          ? (exampleIndex === 0 ? `አንዱን ይመልከቱ · ደረጃ ${stepIndex + 1}` : `ሌላውን ይመልከቱ · ደረጃ ${stepIndex + 1}`)
          : ha
          ? (exampleIndex === 0 ? `Kalli ɗaya · mataki ${stepIndex + 1}` : `Kalli wani · mataki ${stepIndex + 1}`)
          : bn
          ? (exampleIndex === 0 ? `একটি দেখুন · ধাপ ${stepIndex + 1}` : `আরেকটি দেখুন · ধাপ ${stepIndex + 1}`)
          : es
          ? (exampleIndex === 0 ? `Mira uno · paso ${stepIndex + 1}` : `Mira otro · paso ${stepIndex + 1}`)
          : sw
          ? (exampleIndex === 0 ? `Tazama mfano · hatua ${stepIndex + 1}` : `Tazama mwingine · hatua ${stepIndex + 1}`)
          : ar
          ? (exampleIndex === 0 ? `شاهد مثالًا · خطوة ${stepIndex + 1}` : `شاهد مثالًا آخر · خطوة ${stepIndex + 1}`)
          : pt
          ? (exampleIndex === 0 ? `Veja um exemplo · passo ${stepIndex + 1}` : `Veja outro · passo ${stepIndex + 1}`)
          : fr
          ? (exampleIndex === 0 ? `Regarde un exemple · étape ${stepIndex + 1}` : `Regarde un autre · étape ${stepIndex + 1}`)
          : hi
          ? (exampleIndex === 0 ? `एक उदाहरण देखिए · चरण ${stepIndex + 1}` : `दूसरा उदाहरण देखिए · चरण ${stepIndex + 1}`)
          : exampleIndex === 0 ? "Watch one · move " + (stepIndex + 1) : "Watch another · move " + (stepIndex + 1),
        caption: shortCaption(`${step.move} ${step.why}`),
      });
    });
  });

  // A TRAP IS THREE SHORT FRAMES, not one long one: the wrong belief, why it
  // fails, and the correction. Joined together they ran to 48 words in one
  // frame — two long sentences is not what "short" means to a slow reader.
  lesson.misconceptions.slice(0, 1).forEach((trap) => {
    add({ id: "trap-belief", kind: "trap", eyebrow: vi ? "Chú ý" : id ? "Awas" : am ? "ተጠንቀቁ" : ha ? "A hankali" : bn ? "সাবধান" : es ? "Cuidado" : sw ? "Angalia" : ar ? "انتبه" : pt ? "Atenção" : fr ? "Attention" : hi ? "ध्यान दें" : "Watch out", caption: shortCaption(`“${trap.belief}”`) });
    add({ id: "trap-why", kind: "trap", eyebrow: vi ? "Vì sao điều đó sai" : id ? "Mengapa itu salah" : am ? "ለምን አይሠራም" : ha ? "Dalilin da ya sa wannan ba daidai ba ne" : bn ? "কেন এটা ভুল" : es ? "Por qué falla" : sw ? "Kwa nini hilo halifanyi kazi" : ar ? "لماذا يفشل" : pt ? "Por que isso falha" : fr ? "Pourquoi ça ne marche pas" : hi ? "यह क्यों गलत है" : "Why that fails", caption: shortCaption(trap.whyItFails) });
    add({ id: "trap-fix", kind: "trap", eyebrow: vi ? "Cách sửa" : id ? "Perbaikannya" : am ? "ማስተካከያው" : ha ? "Gyara" : bn ? "ঠিক করার উপায়" : es ? "La corrección" : sw ? "Suluhisho" : ar ? "التصحيح" : pt ? "A correção" : fr ? "La correction" : hi ? "सही तरीका" : "The fix", caption: shortCaption(trap.contrast.right) });
  });

  lesson.summary.slice(0, 4).forEach((entry, index) => {
    add({
      id: `recap-${index + 1}`,
      kind: "recap",
      eyebrow: vi ? (index === 0 ? "Ghi nhớ điều này" : `Ghi nhớ · ${index + 1}`) : id ? (index === 0 ? "Ingat ini" : `Ingat ini · ${index + 1}`) : am ? (index === 0 ? "ይህን ያስታውሱ" : `ይህን ያስታውሱ · ${index + 1}`) : ha ? (index === 0 ? "Riƙe wannan" : `Riƙe wannan · ${index + 1}`) : bn ? (index === 0 ? "এগুলো মনে রাখুন" : `মনে রাখুন · ${index + 1}`) : es ? (index === 0 ? "Quédate con esto" : `Quédate con esto · ${index + 1}`) : sw ? (index === 0 ? "Kumbuka hili" : `Kumbuka hili · ${index + 1}`) : ar ? (index === 0 ? "احتفظ بهذا" : `احتفظ بهذا · ${index + 1}`) : pt ? (index === 0 ? "Guarde isto" : `Guarde isto · ${index + 1}`) : fr ? (index === 0 ? "À retenir" : `À retenir · ${index + 1}`) : hi ? (index === 0 ? "इसे याद रखिए" : `इसे याद रखिए · ${index + 1}`) : index === 0 ? "Keep this" : `Keep this · ${index + 1}`,
      caption: shortCaption(entry),
    });
  });

  return frames.slice(0, MAX_FRAMES).map((frame) => {
    const spokenNotation = frame.readNotation === false ? undefined : frame.notation;
    // Spanish, Portuguese and Swahili captions often already quote the formula; do not read it twice.
    const notationForSpeech = ((es || fr || pt || sw || ar || hi || bn || ha || am) && spokenNotation && frame.caption.includes(spokenNotation)) || ((fr || pt || sw || ar || hi || bn || ha || am) && spokenNotation && /→/.test(spokenNotation) && /→/.test(frame.caption)) ? undefined : spokenNotation;
    // Vietnamese keeps its original symbols, digits and superscripts in `speech`
    // so the Vietnamese renderer can write every one of them as spoken Vietnamese
    // words. The English-only spokenText pass would otherwise turn them into
    // English words such as "times" and "two".
    const rawSpeech = line([frame.caption, notationForSpeech].filter(Boolean).join(". "));
    const speech = vi || id ? rawSpeech : hi ? spokenTextHi(rawSpeech) : bn ? spokenTextBn(rawSpeech) : ha ? spokenTextHa(rawSpeech) : am ? spokenTextAm(rawSpeech) : ar ? spokenTextAr(rawSpeech) : es ? spokenTextEs(rawSpeech) : sw ? spokenTextSw(rawSpeech) : pt ? spokenTextPt(rawSpeech) : fr ? spokenTextFr(rawSpeech) : spokenText(rawSpeech);
    return {
      ...frame,
      figure,
      speech: speech || (vi || id ? line(frame.caption) : hi ? spokenTextHi(frame.caption) : bn ? spokenTextBn(frame.caption) : ha ? spokenTextHa(frame.caption) : am ? spokenTextAm(frame.caption) : ar ? spokenTextAr(frame.caption) : es ? spokenTextEs(frame.caption) : sw ? spokenTextSw(frame.caption) : pt ? spokenTextPt(frame.caption) : fr ? spokenTextFr(frame.caption) : spokenText(frame.caption)),
      audio: lessonAudioPath(lesson.subject, lesson.conceptId, frame.id, language),
    };
  });
}

/** The gate's rule, in one place: a frame may show at most this many sentences. */
export function frameFits(caption: string): boolean {
  return sentenceCount(caption) <= LESSON_AUDIO_CONFIG.maxSentences;
}
