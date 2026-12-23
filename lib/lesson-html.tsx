// ─────────────────────────────────────────────────────────────────────────────
// THE PLAIN-HTML LESSON PAGE.
//
// The public lesson route used to ship the whole client framework: the first
// view of /concepts/fractions was 472 KB, of which 373 KB was JavaScript. A
// learner on a cheap phone paying for data should not download a React runtime
// to read a page whose text, headings and figures are already server-rendered.
//
// So the Next page stays the single source of truth for the markup (all the
// authored lesson, figures, accessibility alternatives and checks) and this
// module turns its server HTML into plain document HTML:
//   · every framework script and RSC payload script is removed;
//   · the theme preference bootstrap and the JSON-LD metadata stay;
//   · the interactive data (studio frames/cards/quick check, attempt-first
//     answers and assessment item metadata) is embedded as inert JSON;
//   · one small deferred vanilla script (public/lesson-client.js) wires up the
//     studio, audio buttons, marked checks and language chooser.
//
// Reading needs no JavaScript at all: the text, headings, drawings, guided
// practice and constructed responses are ordinary HTML.
// ─────────────────────────────────────────────────────────────────────────────
import { renderToStaticMarkup } from "react-dom/server.edge";
import MathText from "@/components/math-text";
import { FrameFigureView } from "@/components/frame-figure";
import { LessonFigure } from "@/components/lesson-figure";
import { FormulaPanel } from "@/components/formula-panel";
import { studioChrome, taughtChrome } from "@/lib/lesson-studio-i18n";
import { lessonUi } from "@/lib/lesson-ui-i18n";
import { lessonStudioFor } from "@/lib/lesson-storyboard";
import { frameFigureFor } from "@/lib/lesson-frame-figures";
import { vietnameseNextLesson, vietnameseTitleFor } from "@/lib/lessons/authored/vi";
import { vietnamesePlanFigure } from "@/lib/lesson-plan-figures-vi";
import { spanishPlanFigure } from "@/lib/lesson-plan-figures-es";
import { frenchPlanFigure } from "@/lib/lesson-plan-figures-fr";
import { portuguesePlanFigure } from "@/lib/lesson-plan-figures-pt";
import { spanishNextLesson, spanishTitleFor } from "@/lib/lessons/authored/es";
import { frenchNextLesson, frenchTitleFor } from "@/lib/lessons/authored/fr";
import { portugueseNextLesson, portugueseTitleFor } from "@/lib/lessons/authored/pt";
import { swahiliNextLesson, swahiliTitleFor } from "@/lib/lessons/authored/sw";
import { arabicNextLesson, arabicTitleFor } from "@/lib/lessons/authored/ar";
import { arabicPlanFigure } from "@/lib/lesson-plan-figures-ar";
import { hindiNextLesson, hindiTitleFor } from "@/lib/lessons/authored/hi";
import { hindiPlanFigure } from "@/lib/lesson-plan-figures-hi";
import { bengaliNextLesson, bengaliTitleFor } from "@/lib/lessons/authored/bn";
import { hausaNextLesson, hausaTitleFor } from "@/lib/lessons/authored/ha";
import { amharicNextLesson, amharicTitleFor } from "@/lib/lessons/authored/am";
import { indonesianNextLesson, indonesianTitleFor } from "@/lib/lessons/authored/id";
import { bengaliPlanFigure } from "@/lib/lesson-plan-figures-bn";
import { hausaPlanFigure } from "@/lib/lesson-plan-figures-ha";
import { amharicPlanFigure } from "@/lib/lesson-plan-figures-am";
import { indonesianPlanFigure } from "@/lib/lesson-plan-figures-id";
import { ctitle } from "@/lib/content-i18n";
import { assessmentItemMarks, isGradable, orderedAssessmentItems } from "@/lib/lesson-assessment";
import { assessmentIntro, assessmentResultTemplates, nextLessonLabel } from "@/lib/lesson-assessment-i18n";
import { publicLessonPath } from "@/lib/public-lessons";
import { PUBLIC_REVIEW_THRESHOLD } from "@/lib/public-progress";
import { hasRecordedAudio, isAudioSubject } from "@/lib/lesson-audio-config";
import { hasRecordedLessonAudio } from "@/lib/lesson-audio-coverage";
import { audioFramesFor, audioFigureFor } from "@/lib/lesson-audio-frames";
import { planFor } from "@/lib/lesson-plans";
import { audioPlayerLabels } from "@/lib/lesson-audio-labels";
import type { AuthoredLesson } from "@/lib/lesson-contract";
import type { StoryboardFrame } from "@/lib/lesson-storyboard";

function SpeakMarkup({ label, text, lang = "en" }: { label: string; text: string; lang?: string }) {
  return (
    <button
      type="button"
      className="speak-btn with-label"
      aria-label={label}
      title={label}
      data-speak={text}
      data-speak-lang={lang}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M4.5 9.5h3.2L12.5 5.6v12.8L7.7 14.5H4.5z" />
        <path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a7.8 7.8 0 0 1 0 11.2" />
      </svg>
      <span>{label}</span>
    </button>
  );
}

function isDrawnNotation(kind: string | undefined): boolean {
  return Boolean(kind && /^(maths|physics|chemistry)\./.test(kind));
}

interface TextPart {
  readonly text: string;
  readonly bold: boolean;
}

/** Bold the first use of each key term across the idea's paragraphs. */
function paragraphsWithTermsMarkup(paragraphs: readonly string[], terms?: readonly string[]): TextPart[][] {
  const seen = new Set<string>();
  return paragraphs.map((paragraph) => {
    if (!terms || terms.length === 0) return [{ text: paragraph, bold: false }];
    const lower = paragraph.toLowerCase();
    const ranges: { start: number; end: number }[] = [];
    for (const term of terms) {
      const key = term.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      const at = lower.indexOf(key);
      if (at < 0) continue;
      if (ranges.some((range) => at < range.end && at + key.length > range.start)) continue;
      ranges.push({ start: at, end: at + key.length });
      seen.add(key);
    }
    ranges.sort((a, b) => a.start - b.start);
    const parts: TextPart[] = [];
    let cursor = 0;
    for (const range of ranges) {
      if (range.start > cursor) parts.push({ text: paragraph.slice(cursor, range.start), bold: false });
      parts.push({ text: paragraph.slice(range.start, range.end), bold: true });
      cursor = range.end;
    }
    if (cursor < paragraph.length) parts.push({ text: paragraph.slice(cursor), bold: false });
    return parts;
  });
}

/** The question-first frame. The question is visible immediately; the
 *  explanation, rule, formula and quick go stay hidden until the learner has
 *  had one attempt. The plain client reveals the block and marks the answer. */
function taughtFrameMarkup(frame: StoryboardFrame, language: string, chrome: ReturnType<typeof studioChrome>) {
  const taught = frame.taught!;
  const labels = taughtChrome(language);
  const hasChoices = Boolean(taught.choices && taught.choices.length > 0);
  const quickHasChoices = Boolean(taught.quickGo.choices && taught.quickGo.choices.length > 0);
  const paragraphs = paragraphsWithTermsMarkup(taught.paragraphs, taught.keyTerms);
  const speechBefore = [taught.question, ...(taught.choices?.map((choice) => choice.text) ?? [])].filter(Boolean).join(" ");
  const speechAfter = [
    taught.question,
    ...taught.paragraphs,
    taught.rule,
    taught.formula?.notation,
    taught.formula?.meaning,
    taught.formula?.example,
    taught.quickGo.prompt,
    ...(taught.quickGo.choices?.map((choice) => choice.text) ?? []),
  ].filter(Boolean).join(" ");
  return (
    <>
      <div className="lesson-frame-top">
        <span className="lesson-frame-step" data-frame-step="1" />
        <span className="lesson-frame-kind">{frame.eyebrow}</span>
      </div>
      <h2 className="lesson-frame-title" lang={language} data-taught-title="1" data-title-after={frame.title}>{labels.yourTurn}</h2>
      <div className="taught-frame">
        <div className="taught-question">
          <p className="taught-question-label">{labels.tryThisFirst}</p>
          <p className="taught-question-text"><MathText text={taught.question} /></p>
          {hasChoices ? (
            <div className="taught-choices" role="group" aria-label={labels.chooseAnswer}>
              {taught.choices!.map((choice, index) => (
                <button
                  key={index}
                  type="button"
                  className="taught-choice"
                  data-taught-choice="1"
                  data-correct={choice.correct ? "true" : "false"}
                  data-why={choice.why}
                >
                  <MathText text={choice.text} />
                </button>
              ))}
            </div>
          ) : (
            <div className="taught-typed">
              <label className="reading small" htmlFor={`taught-answer-${frame.id}`}>{labels.yourAnswer}</label>
              <div className="taught-typed-row">
                <input
                  id={`taught-answer-${frame.id}`}
                  className="input"
                  data-taught-input="1"
                  data-accepted={JSON.stringify([...(taught.accepted ?? []), ...(taught.answer ? [taught.answer] : [])])}
                  data-answer={taught.answer ?? ""}
                  data-why={taught.why}
                />
                <button type="button" className="btn small taught-check" data-taught-check="1" disabled>
                  {chrome.checkLabel}
                </button>
              </div>
            </div>
          )}
          <p className="taught-feedback" data-taught-feedback="1" role="status" hidden />
        </div>
        <div className="taught-reveal" data-taught-reveal="1" hidden>
          <div className="taught-explanation">
            {paragraphs.map((parts, index) => (
              <p key={index} className="reading lesson-text taught-paragraph">
                {parts.map((part, partIndex) =>
                  part.bold ? (
                    <strong key={partIndex}><MathText text={part.text} /></strong>
                  ) : (
                    <MathText key={partIndex} text={part.text} />
                  ),
                )}
              </p>
            ))}
          </div>
          <div className="taught-rule">
            <p className="taught-rule-label">{labels.rule}</p>
            <p className="taught-rule-text"><MathText text={taught.rule} /></p>
          </div>
          {taught.formula && (
            <FormulaPanel notation={taught.formula.notation} meaning={taught.formula.meaning} example={taught.formula.example} label={labels.formula} />
          )}
          <div className="taught-quickgo">
            <p className="taught-quickgo-label">{labels.quickGo}</p>
            <p className="taught-quickgo-prompt"><MathText text={taught.quickGo.prompt} /></p>
            {quickHasChoices ? (
              <div className="taught-choices" role="group" aria-label={labels.quickGo}>
                {taught.quickGo.choices!.map((choice, index) => (
                  <button
                    key={index}
                    type="button"
                    className="taught-choice"
                    data-taught-quick-choice="1"
                    data-correct={choice.correct ? "true" : "false"}
                    data-why={choice.why}
                  >
                    <MathText text={choice.text} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="taught-typed">
                <label className="reading small" htmlFor={`taught-quick-${frame.id}`}>{labels.yourAnswer}</label>
                <div className="taught-typed-row">
                  <input
                    id={`taught-quick-${frame.id}`}
                    className="input"
                    data-taught-quick-input="1"
                    data-accepted={JSON.stringify([...(taught.quickGo.accepted ?? []), ...(taught.quickGo.answer ? [taught.quickGo.answer] : [])])}
                    data-answer={taught.quickGo.answer ?? ""}
                    data-why={taught.quickGo.why ?? ""}
                  />
                  <button type="button" className="btn small taught-check" data-taught-quick-check="1" disabled>
                    {chrome.checkLabel}
                  </button>
                </div>
              </div>
            )}
            <p className="taught-feedback" data-taught-quick-feedback="1" role="status" hidden />
          </div>
        </div>
      </div>
      <div className="lesson-frame-audio" data-speak-after={speechAfter}>
        <SpeakMarkup label={chrome.readFrame} text={speechBefore} lang={language} />
      </div>
    </>
  );
}

/** The inner markup of one walkthrough frame, rendered by the SAME components
 *  as the React studio so maths, figures and accessible names cannot drift. */
function frameMarkup(frame: StoryboardFrame, language: string, chrome: ReturnType<typeof studioChrome>): string {
  const labels = taughtChrome(language);
  if (frame.taught) return renderToStaticMarkup(taughtFrameMarkup(frame, language, chrome));
  if (frame.trap) {
    return renderToStaticMarkup(
      <>
        <div className="lesson-frame-top">
          <span className="lesson-frame-step" data-frame-step="1" />
          <span className="lesson-frame-kind">{frame.eyebrow}</span>
        </div>
        <h2 className="lesson-frame-title" lang={language}>{labels.watchOut}</h2>
        <div className="taught-trap">
          <div className="taught-trap-row">
            <p className="taught-trap-label">{labels.wrongIdea}</p>
            <p className="taught-trap-belief"><MathText text={frame.trap.belief} /></p>
          </div>
          <div className="taught-trap-row">
            <p className="taught-trap-label">{labels.whyItFails}</p>
            <p className="reading taught-trap-text"><MathText text={frame.trap.why} /></p>
          </div>
          <div className="taught-trap-row">
            <p className="taught-trap-label">{labels.theFix}</p>
            <p className="reading taught-trap-text"><MathText text={frame.trap.fix} /></p>
          </div>
        </div>
        <div className="lesson-frame-audio">
          <SpeakMarkup label={chrome.readFrame} text={[frame.trap.belief, frame.trap.why, frame.trap.fix].join(" ")} lang={language} />
        </div>
      </>,
    );
  }
  if (frame.example) {
    return renderToStaticMarkup(
      <>
        <div className="lesson-frame-top">
          <span className="lesson-frame-step" data-frame-step="1" />
          <span className="lesson-frame-kind">{frame.eyebrow}</span>
        </div>
        <h2 className="lesson-frame-title" lang={language}>{frame.example.prompt}</h2>
        <ol className="lesson-flow-steps taught-example-steps">
          {frame.example.steps.map((step, index) => (
            <li key={index} className="lesson-flow-step">
              <span className="lesson-flow-number" aria-hidden>{index + 1}</span>
              <div>
                <span className="visually-hidden">{labels.step(index + 1)} </span>
                <p className="lesson-flow-move"><MathText text={step.move} /></p>
                <p className="small muted taught-example-why">{labels.why} <MathText text={step.why} /></p>
              </div>
            </li>
          ))}
        </ol>
        <p className="lesson-flow-answer"><span>{labels.answer}</span><MathText text={frame.example.answer} /></p>
        <div className="lesson-frame-audio">
          <SpeakMarkup label={chrome.readFrame} text={[frame.example.prompt, ...frame.example.steps.flatMap((step) => [step.move, step.why]), frame.example.answer].join(" ")} lang={language} />
        </div>
      </>,
    );
  }
  if (frame.notation && isDrawnNotation(frame.notationKind)) {
    return renderToStaticMarkup(
      <>
        <div className="lesson-frame-top">
          <span className="lesson-frame-step" data-frame-step="1" />
          <span className="lesson-frame-kind">{frame.eyebrow}</span>
        </div>
        <h2 className="lesson-frame-title" lang={language}>{frame.title}</h2>
        <FormulaPanel notation={frame.notation} meaning={frame.body} example={frame.caption} label={labels.formula} />
        {frame.figure && (
          <div lang={language}>
            <LessonFigure spec={frame.figure.spec} caption={frame.figure.caption} />
          </div>
        )}
        <div className="lesson-frame-audio">
          <SpeakMarkup label={chrome.readFrame} text={frame.speech} lang={language} />
        </div>
      </>,
    );
  }
  return renderToStaticMarkup(
    <>
      <div className="lesson-frame-top">
        <span className="lesson-frame-step" data-frame-step="1" />
        <span className="lesson-frame-kind">{frame.eyebrow}</span>
      </div>
      <h2 className="lesson-frame-title" lang={language}>
        {frame.title}
      </h2>
      <p className="lesson-frame-body" lang={language}>
        <MathText text={frame.body} />
      </p>
      {frame.notation && (
        <pre className="code-block small lesson-frame-notation" lang={language} style={{ whiteSpace: "pre-wrap" }}>
          {frame.notation}
        </pre>
      )}
      {frame.caption && !frame.figure && (
        <p className="lesson-frame-caption" lang={language}>
          <MathText text={frame.caption} />
        </p>
      )}
      {frame.note && (
        <p className="lesson-frame-note" lang={language}>
          <MathText text={frame.note} />
        </p>
      )}
      {frame.frameFigure && <FrameFigureView figure={frame.frameFigure} />}
      {frame.figure && (
        <div lang={language}>
          <LessonFigure spec={frame.figure.spec} caption={frame.figure.caption} />
        </div>
      )}
      <div className="lesson-frame-audio">
        <SpeakMarkup label={chrome.readFrame} text={frame.speech} lang={language} />
      </div>
    </>,
  );
}

export function buildLessonData(lesson: AuthoredLesson, language = "en") {
  const conceptId = lesson.conceptId;
  const studio = lessonStudioFor(lesson, language, frameFigureFor(conceptId, language));
  const chrome = studioChrome(language);

  const framesHtml = studio.frames.map((frame) => frameMarkup(frame, studio.language, chrome));
  const framesMeta = studio.frames.map((frame) => {
    const words = frame.speech.trim().split(/\s+/).filter(Boolean).length;
    return {
      kind: frame.kind,
      taught: Boolean(frame.taught),
      speech: frame.speech,
      delay: Math.min(120000, Math.max(7000, words * 350)),
    };
  });

  const cards = studio.cards.map((card) => ({
    id: card.id,
    kind: card.kind,
    kindLabel:
      card.kind === "recall" ? chrome.recall : card.kind === "practice" ? chrome.guidedQuestion : chrome.misconception,
    frontHtml: renderToStaticMarkup(<MathText text={card.front} />),
    backHtml: renderToStaticMarkup(<MathText text={card.back} />),
    hint: card.hint ?? "",
    showLabel: chrome.showAnswer(card.front),
    hideLabel: chrome.hideAnswer(card.front),
  }));

  const quickItems = studio.quickItems.map((item) => ({
    id: item.id,
    prompt: item.prompt,
    hint: item.hint ?? "",
    answer: item.answer,
    incorrect: item.feedback.incorrect,
    correct: item.feedback.correct,
  }));

  const attempts: Record<string, { answer: string; correct?: string; incorrect?: string; incorrectLabel?: string }> =
    {};
  for (const check of lesson.priorKnowledge.check) {
    attempts[check.id] = { answer: check.answer };
  }
  for (const item of lesson.guidedPractice) {
    attempts[item.id] = {
      answer: item.answer,
      correct: item.feedback.correct,
      incorrect: item.feedback.incorrect,
    };
  }

  const orderedAssessment = orderedAssessmentItems(lesson);
  const assessment = orderedAssessment.map((item, index) => {
    let interaction: { kind: string; order: string[] } | undefined;
    if (item.gaps) interaction = { kind: "gaps", order: item.gaps.gaps.map((gap) => gap.id) };
    else if (item.matching) interaction = { kind: "matching", order: item.matching.left.map((left) => left.id) };
    else if (item.ordering) interaction = { kind: "ordering", order: item.ordering.items.map((entry) => entry.id) };
    else if (item.diagram) interaction = { kind: "diagram", order: item.diagram.labels.map((label) => label.id) };
    const gradable = isGradable(item);
    return {
      id: item.id,
      step: index + 1,
      kind: item.kind,
      gradable,
      marks: gradable ? assessmentItemMarks(item) : 0,
      interaction,
      structured: item.structured ? item.structured.parts.map((part) => part.id) : undefined,
      code: item.kind === "code",
      codeLab: item.code
        ? {
            starterCode: item.code.starterCode,
            timeoutMs: item.code.timeoutMs ?? 12000,
            tests: item.code.tests.map((test) => ({ name: test.name, expectedStdout: test.expectedStdout })),
          }
        : undefined,
    };
  });
  const markedItems = orderedAssessment.filter(isGradable);
  const markedCount = markedItems.length;
  const writtenCount = orderedAssessment.length - markedCount;
  const totalMarks = markedItems.reduce((sum, item) => sum + assessmentItemMarks(item), 0);
  const navigation = publicLessonPath(conceptId);
  const nextLessonId = language === "es"
    ? spanishNextLesson(conceptId)?.conceptId ?? null
    : language === "fr"
      ? frenchNextLesson(conceptId)?.conceptId ?? null
      : language === "pt"
        ? portugueseNextLesson(conceptId)?.conceptId ?? null
        : language === "sw"
          ? swahiliNextLesson(conceptId)?.conceptId ?? null
          : language === "ar"
            ? arabicNextLesson(conceptId)?.conceptId ?? null
            : language === "hi"
              ? hindiNextLesson(conceptId)?.conceptId ?? null
              : language === "bn"
                ? bengaliNextLesson(conceptId)?.conceptId ?? null
                : language === "ha"
                  ? hausaNextLesson(conceptId)?.conceptId ?? null
                  : language === "am"
                    ? amharicNextLesson(conceptId)?.conceptId ?? null
                    : language === "id"
                      ? indonesianNextLesson(conceptId)?.conceptId ?? null
                      : language === "vi"
                        ? vietnameseNextLesson(conceptId)?.conceptId ?? null
                        : navigation?.next?.id ?? null;
  const nextHref = nextLessonId ? `/concepts/${nextLessonId}${language === "es" ? "?lang=es" : language === "fr" ? "?lang=fr" : language === "pt" ? "?lang=pt" : language === "sw" ? "?lang=sw" : language === "ar" ? "?lang=ar" : language === "hi" ? "?lang=hi" : language === "bn" ? "?lang=bn" : language === "ha" ? "?lang=ha" : language === "am" ? "?lang=am" : language === "id" ? "?lang=id" : language === "vi" ? "?lang=vi" : ""}` : null;
  const nextTitle = nextLessonId
    ? language === "es"
      ? spanishTitleFor(nextLessonId) ?? ctitle("es", nextLessonId)
      : language === "fr"
        ? frenchTitleFor(nextLessonId) ?? ctitle("fr", nextLessonId)
        : language === "pt"
          ? portugueseTitleFor(nextLessonId) ?? ctitle("pt", nextLessonId)
          : language === "sw"
            ? swahiliTitleFor(nextLessonId) ?? ctitle("sw", nextLessonId)
            : language === "ar"
              ? arabicTitleFor(nextLessonId) ?? ctitle("ar", nextLessonId)
              : language === "hi"
                ? hindiTitleFor(nextLessonId) ?? ctitle("hi", nextLessonId)
                : language === "bn"
                  ? bengaliTitleFor(nextLessonId) ?? ctitle("bn", nextLessonId)
                  : language === "ha"
                    ? hausaTitleFor(nextLessonId) ?? ctitle("ha", nextLessonId)
                    : language === "am"
                      ? amharicTitleFor(nextLessonId) ?? ctitle("am", nextLessonId)
                      : language === "id"
                        ? indonesianTitleFor(nextLessonId) ?? ctitle("id", nextLessonId)
                        : language === "vi"
                          ? vietnameseTitleFor(nextLessonId) ?? ctitle("vi", nextLessonId)
                          : navigation?.next?.title ?? ""
    : "";
  const passPercent = Math.round(PUBLIC_REVIEW_THRESHOLD * 100);
  const resultTemplates = assessmentResultTemplates(language);
  const assessmentSummary = {
    intro: assessmentIntro(language, { marked: markedCount, written: writtenCount, anonymous: true, signedIn: false }),
    marked: markedCount,
    written: writtenCount,
    totalMarks,
    passPercent,
    passTemplate: resultTemplates.pass,
    failTemplate: resultTemplates.fail,
    nextHref,
    nextTitle,
    nextLabel: nextLessonLabel(language),
  };

  const audioFigure = audioFigureFor(lesson, language === "ar" ? arabicPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "hi" ? hindiPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "bn" ? bengaliPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "ha" ? hausaPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "am" ? amharicPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "id" ? indonesianPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "vi" ? vietnamesePlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "es" ? spanishPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "fr" ? frenchPlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "pt" ? portuguesePlanFigure(conceptId, planFor(conceptId)?.figure ?? null) : language === "en" || language === "sw" ? planFor(conceptId)?.figure ?? null : null);
  const audioFrames = isAudioSubject(lesson.subject) && hasRecordedAudio(language) && hasRecordedLessonAudio(lesson.subject, conceptId, language) && audioFigure
    ? audioFramesFor(lesson, audioFigure, language)
    : [];
  const audioFrameData = audioFrames.map((frame) => ({
    id: frame.id,
    eyebrow: frame.eyebrow,
    captionHtml: renderToStaticMarkup(<MathText text={frame.caption} />),
    notationHtml: frame.notation ? renderToStaticMarkup(<MathText text={frame.notation} />) : "",
    hasNotation: Boolean(frame.notation),
    audio: frame.audio,
    speech: frame.speech,
  }));
  const audioLabels = audioPlayerLabels(language);

  const headSpeech = [studio.frames[0]?.speech ?? "", studio.frames[studio.frames.length - 1]?.speech ?? ""]
    .join(" ")
    .trim();

  const taughtLabels = taughtChrome(language);
  const chromeData = {
    taughtYes: taughtLabels.yes,
    taughtNo: taughtLabels.notQuite,
    taughtAnswerPrefix: language === "es" ? "La respuesta es " : language === "fr" ? "La réponse est " : language === "pt" ? "A resposta é " : language === "sw" ? "Jibu ni " : language === "ar" ? "الإجابة هي " : language === "hi" ? "उत्तर " : language === "bn" ? "উত্তর " : language === "ha" ? "Amsar ita ce " : language === "am" ? "መልሱ " : language === "id" ? "Jawabannya " : language === "vi" ? "Đáp án là " : "The answer is ",
    title: chrome.title,
    lead: chrome.lead,
    listenRecap: chrome.listenRecap,
    modesLabel: chrome.modesLabel,
    tabWalk: chrome.tabWalk,
    tabCards: chrome.tabCards,
    tabCheck: chrome.tabCheck,
    walkRegion: chrome.walkRegion,
    readFrame: chrome.readFrame,
    back: chrome.back,
    play: chrome.play,
    pause: chrome.pause,
    playAgain: chrome.playAgain,
    next: chrome.next,
    walkNote: chrome.walkNote,
    cardsRegion: chrome.cardsRegion,
    answer: chrome.answer,
    tapReveal: chrome.tapReveal,
    hintTitle: chrome.hintTitle,
    previous: chrome.previous,
    nextCard: chrome.nextCard,
    again: chrome.again,
    gotIt: chrome.gotIt,
    cardsNote: chrome.cardsNote,
    checkRegion: chrome.checkRegion,
    checkLead: chrome.checkLead,
    checkLabel: chrome.checkLabel,
    incorrectLabel: chrome.incorrectLabel,
    answerLabel: chrome.answerLabel,
    yourAnswerLabel: chrome.yourAnswerLabel,
    compareLabel: chrome.compareLabel,
    anotherQuestion: chrome.anotherQuestion,
    tryAgain: chrome.tryAgain,
    checkNote: chrome.checkNote,
    noCheck: chrome.noCheck,
    answerPrefix: chrome.answerPrefix,
  };

  return {
    conceptId,
    language: studio.language,
    headHtml: renderToStaticMarkup(
      <SpeakMarkup label={chrome.listenRecap} text={headSpeech} lang={studio.language} />,
    ),
    framesHtml,
    framesMeta,
    cards,
    quickItems,
    attempts,
    assessment,
    assessmentSummary,
    audioFrames: audioFrameData,
    audioLabels,
    chrome: chromeData,
  };
}

function escapeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/** Strip the Next client runtime from a server-rendered lesson page and inject
 *  the inert data and the single small deferred script. */
export function buildLessonHtml(
  raw: string,
  lesson: AuthoredLesson,
  options: { language?: string; hasSwahili?: boolean; hasFrench?: boolean; hasPortuguese?: boolean; hasSpanish?: boolean; hasArabic?: boolean; hasHindi?: boolean; hasBengali?: boolean; hasHausa?: boolean; hasAmharic?: boolean; hasIndonesian?: boolean; hasVietnamese?: boolean } = {},
): string {
  const language = options.language ?? "en";
  const ui = lessonUi(language);
  let html = raw;

  // Keep only the theme/access bootstrap and JSON-LD. Every other script is a
  // framework chunk, RSC payload or streaming bootstrap the plain page does
  // not need. JSON-LD is type="application/ld+json" so it is data, not code.
  html = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (match, attrs: string) => {
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) return match;
    if (
      match.length < 1500 &&
      !/\bsrc\s*=/.test(attrs) &&
      !/\btype\s*=/.test(attrs) &&
      /^<script\b[^>]*>\s*try\{var t=localStorage\.getItem\(["']openmind:theme["']\)/.test(match)
    ) {
      return match;
    }
    return "";
  });

  // Arabic is a right-to-left document. Set the root attributes here so the
  // plain lesson view opens right to left even when the raw page was rendered
  // with English site chrome; the lesson's own formulas are isolated LTR in
  // the lesson data.
  if (language === "ar") {
    html = html.replace(/<html\b[^>]*>/i, '<html lang="ar" dir="rtl">');
  } else if (language === "hi") {
    // Hindi is left to right; marking the document language keeps Devanagari
    // shaping and read-aloud voices correct without any RTL attributes.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="hi" dir="ltr">');
  } else if (language === "id") {
    // Indonesian uses Latin script and reads left to right. The language
    // attribute keeps Indonesian shaping and read-aloud voices correct, while
    // formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="id" dir="ltr">');
  } else if (language === "vi") {
    // Vietnamese uses Latin script with diacritics and reads left to right.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="vi" dir="ltr">');
    const viTitle = vietnameseTitleFor(lesson.conceptId);
    if (viTitle) {
      html = html.replace(/<title>[^<]*<\/title>/i, `<title>${viTitle} — bài học tiếng Việt (bản nháp)</title>`);
    }
  } else if (language === "am") {
    // Amharic uses Ethiopic script and reads left to right. The language
    // attribute keeps Ethiopic shaping and read-aloud voices correct, while
    // formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="am" dir="ltr">');
  } else if (language === "ha") {
    // Hausa is left to right. The language attribute keeps Hausa shaping and
    // read-aloud voices correct, while formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="ha" dir="ltr">');
  } else if (language === "bn") {
    // Bengali is left to right. The language attribute keeps Bengali shaping
    // and read-aloud voices correct, while formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="bn" dir="ltr">');
  } else if (language === "es") {
    // Spanish uses Latin script and reads left to right. The language attribute
    // keeps Spanish shaping and read-aloud voices correct, while formula blocks
    // stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="es" dir="ltr">');
  } else if (language === "fr") {
    // French uses Latin script and reads left to right. The language attribute
    // keeps French shaping and read-aloud voices correct, while formula blocks
    // stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="fr" dir="ltr">');
  } else if (language === "pt") {
    // Portuguese uses Latin script and reads left to right. The language
    // attribute keeps Portuguese shaping and read-aloud voices correct, while
    // formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="pt" dir="ltr">');
  } else if (language === "sw") {
    // Swahili uses Latin script and reads left to right. The language
    // attribute keeps Swahili shaping and read-aloud voices correct, while
    // formula blocks stay isolated LTR.
    html = html.replace(/<html\b[^>]*>/i, '<html lang="sw" dir="ltr">');
  }

  // Framework preloads/modulepreloads would still make the browser fetch JS.
  html = html.replace(/<link\b[^>]*\brel\s*=\s*["'](?:preload|modulepreload|prefetch)["'][^>]*>/gi, "");

  // The React page shows a probe status while it resolves the account. The
  // plain page resolves identity only on first submission, so the status would
  // otherwise be a permanent lie.
  // The status paragraph is localized (Indonesian, Vietnamese, Amharic, …),
  // so match the exact class/role pair rather than only the English sentence.
  // The progress line has an extra class (assessment-progress) and is kept.
  html = html.replace(/<p class="small muted" role="status">[^<]*<\/p>/g, "");

  // The hidden Python sandbox iframe would start loading on first view even
  // though no learner has pressed Run. The plain client creates it on first use.
  html = html.replace(/<iframe\b[^>]*title="Sandboxed Python runner"[^>]*><\/iframe>/g, "");

  // Read-aloud controls were rendered null on the server by the React
  // component's mount gate. Their wrapper divs are still in the server HTML, so
  // fill them with the same read-aloud control and the exact lesson text.
  const teachingSpeaks: { label: string; text: string }[] = [
    {
      label: ui.listenIntro,
      text: [lesson.introduction.hook, lesson.introduction.why].join(" "),
    },
    ...lesson.explanation.map((section) => ({
      label: ui.listenSection,
      text: [section.heading, ...section.paragraphs].join(" "),
    })),
    ...lesson.workedExamples.map((example) => ({
      label: ui.listenExample,
      text: [example.prompt, ...example.steps.flatMap((step) => [step.move, step.why]), example.answer].join(" "),
    })),
  ];
  let speakIndex = 0;
  html = html.replace(/<div style="margin-top:8px"><\/div>/g, (empty) => {
    const entry = teachingSpeaks[speakIndex];
    speakIndex += 1;
    if (!entry) return empty;
    const button = renderToStaticMarkup(<SpeakMarkup label={entry.label} text={entry.text} lang={language} />);
    return `<div style="margin-top:8px">${button}</div>`;
  });

  const data = {
    ...buildLessonData(lesson, language),
    hasSwahili: Boolean(options.hasSwahili),
    hasFrench: Boolean(options.hasFrench),
    hasPortuguese: Boolean(options.hasPortuguese),
    hasSpanish: Boolean(options.hasSpanish),
    hasArabic: Boolean(options.hasArabic),
    hasHindi: Boolean(options.hasHindi),
    hasBengali: Boolean(options.hasBengali),
    hasHausa: Boolean(options.hasHausa),
    hasAmharic: Boolean(options.hasAmharic),
    hasIndonesian: Boolean(options.hasIndonesian),
    hasVietnamese: Boolean(options.hasVietnamese),
  };
  const trailing = `<script type="application/json" id="lesson-data">${escapeJson(data)}</script><script src="/lesson-client.js" defer></script>`;
  if (html.includes("</body>")) html = html.replace("</body>", `${trailing}</body>`);
  else html = `${html}${trailing}`;
  return html;
}

