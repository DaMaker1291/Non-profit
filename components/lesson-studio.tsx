"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE LESSON STUDIO — the same lesson, in the modes a child actually uses.
//
// Reading is one way in. This adds a paced, narrated walkthrough, a deck of
// flashcards made from the lesson's own recall and guided questions, and one
// quick check. Nothing here is marked or written to the record; the real
// evidence stays in the lesson's practice. The point is to give a learner who
// will not read four screens of prose a way to see the idea move, rehearse it,
// and try one small thing — without sending them to an unverified video.
//
// It is built from `lib/lesson-storyboard.ts`, which is pure and tested for
// every authored lesson. The server passes only the derived frames/cards/item,
// not the whole authored lesson, so a public visit does not ship three thousand
// words the studio never reads.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import type { LessonStudioData } from "@/lib/lesson-storyboard";
import { studioChrome, taughtChrome } from "@/lib/lesson-studio-i18n";
import { LessonFigure } from "@/components/lesson-figure";
import { FrameFigureView } from "@/components/frame-figure";
import MathText from "@/components/math-text";
import SpeakButton from "@/components/speak-button";
import AttemptFirst from "@/components/attempt-first";
import TaughtFrame, { type TaughtAnswerState } from "@/components/taught-frame";
import { FormulaPanel } from "@/components/formula-panel";

type StudioTab = "walk" | "cards" | "check";

/** Reading pace, not a slideshow: roughly 170 words a minute, with a floor so
 *  a short frame is still readable and a ceiling so a long one cannot park the
 *  player forever. The learner can always pause; this only stops the timer
 *  changing the frame before the words on it have been read. */
function frameDelayMs(speech: string): number {
  const words = speech.trim().split(/\s+/).filter(Boolean).length;
  return Math.min(120000, Math.max(7000, words * 350));
}

/** Mathematical and scientific notation is DRAWN (fractions stacked, powers
 *  raised); a code listing or a trace must stay exactly as typed. */
function isDrawnNotation(kind: string | undefined): boolean {
  return Boolean(kind && /^(maths|physics|chemistry)\./.test(kind));
}

export default function LessonStudio({
  studio,
  mode = "all",
  checkHref,
  checkLabel,
}: {
  studio: LessonStudioData;
  /** "walk" is the public lesson's main path (the walkthrough alone, first).
   *  "cards" / "check" render one study mode on its own inside a folded
   *  section. "all" is the original tabbed studio used by /learn. */
  mode?: "all" | "walk" | "cards" | "check";
  /** The one-tap door from the walkthrough to the marked check. */
  checkHref?: string;
  checkLabel?: string;
}) {
  const { frames, cards, quickItems, conceptId, language } = studio;
  const chrome = studioChrome(language);
  const taught = taughtChrome(language);

  const [tab, setTab] = useState<StudioTab>(mode === "cards" ? "cards" : mode === "check" ? "check" : "walk");
  const showTabs = mode === "all";
  const sectionId = mode === "cards" ? "lesson-study-cards" : mode === "check" ? "lesson-study-check" : "lesson-studio";
  const sectionLabel = mode === "walk" ? chrome.tabWalk : mode === "cards" ? chrome.tabCards : mode === "check" ? chrome.tabCheck : chrome.title;
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);
  const [checkAttempt, setCheckAttempt] = useState(0);
  const [quickIndex, setQuickIndex] = useState(0);
  const [taughtAnswers, setTaughtAnswers] = useState<Map<number, TaughtAnswerState>>(new Map());

  const current = frames[Math.min(frame, frames.length - 1)] ?? null;
  const currentCard = cards[Math.min(cardIndex, cards.length - 1)] ?? null;
  const currentQuick = quickItems[Math.min(quickIndex, quickItems.length - 1)] ?? null;
  const delay = current ? frameDelayMs(current.speech) : 7000;

  useEffect(() => {
    setFrame(0);
    setCardIndex(0);
    setFlipped(false);
    setPlaying(false);
    setKnown(0);
    setAgain(0);
    setCheckAttempt(0);
    setQuickIndex(0);
    setTaughtAnswers(new Map());
  }, [conceptId, language]);

  useEffect(() => {
    if (!playing || tab !== "walk" || frames.length < 2) return;
    if (frame >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    // A taught frame waits for the learner's first attempt. Play still sets
    // aria-live to off, but the timer does not carry the learner past the
    // question before they have tried it.
    if (current?.taught && !taughtAnswers.has(frame)) return;
    const timer = setTimeout(() => setFrame((currentFrame) => Math.min(currentFrame + 1, frames.length - 1)), delay);
    return () => clearTimeout(timer);
  }, [playing, frame, frames.length, tab, delay, current, taughtAnswers]);

  const choose = (next: StudioTab) => {
    setTab(next);
    if (next !== "walk") setPlaying(false);
  };

  const moveCard = (delta: number) => {
    setFlipped(false);
    setCardIndex((index) => {
      if (cards.length === 0) return 0;
      const next = index + delta;
      if (next < 0) return cards.length - 1;
      if (next >= cards.length) return 0;
      return next;
    });
  };

  return (
    <section id={sectionId} className="card lesson-studio" aria-label={sectionLabel} lang={language} dir={language === "ar" ? "rtl" : undefined}>
      {showTabs && (
        <>
          <div className="lesson-studio-head">
            <div>
              <p className="eyebrow" style={{ margin: 0 }}>{chrome.title}</p>
              <p className="lesson-studio-lead">{chrome.lead}</p>
            </div>
            <SpeakButton
              text={[frames[0]?.speech ?? "", frames[frames.length - 1]?.speech ?? ""].join(" ")}
              lang={language}
              label={chrome.listenRecap}
            />
          </div>

          <div className="lesson-studio-tabs" role="group" aria-label={chrome.modesLabel}>
            <button
              type="button"
              data-tab="walk"
              aria-pressed={tab === "walk"}
              className={`chip ${tab === "walk" ? "on" : ""}`}
              onClick={() => choose("walk")}
            >
              {chrome.tabWalk}
            </button>
            <button
              type="button"
              data-tab="cards"
              aria-pressed={tab === "cards"}
              className={`chip ${tab === "cards" ? "on" : ""}`}
              onClick={() => choose("cards")}
            >
              {chrome.tabCards}
            </button>
            <button
              type="button"
              data-tab="check"
              aria-pressed={tab === "check"}
              className={`chip ${tab === "check" ? "on" : ""}`}
              onClick={() => choose("check")}
            >
              {chrome.tabCheck}
            </button>
          </div>
        </>
      )}

      {(showTabs || mode === "walk") && tab === "walk" && current && (
        <div className="lesson-walk" role="region" aria-label={chrome.walkRegion}>
          <div className={`lesson-frame kind-${current.kind}`} aria-live={playing ? "off" : "polite"}>
            <div className="lesson-frame-top">
              <span className="lesson-frame-step">{frame + 1} / {frames.length}</span>
              <span className="lesson-frame-kind">{current.eyebrow}</span>
            </div>
            {current.taught ? (
              <>
                <h2 className="lesson-frame-title" lang={language}>
                  {taughtAnswers.has(frame) ? current.title : taught.yourTurn}
                </h2>
                <TaughtFrame
                  key={current.id}
                  taught={current.taught}
                  language={language}
                  readFrameLabel={chrome.readFrame}
                  checkLabel={chrome.checkLabel}
                  initialAnswer={taughtAnswers.get(frame)}
                  onAnswer={(answer) =>
                    setTaughtAnswers((prev) => {
                      const next = new Map(prev);
                      next.set(frame, answer);
                      return next;
                    })
                  }
                />
              </>
            ) : current.trap ? (
              <>
                <h2 className="lesson-frame-title" lang={language}>{taught.watchOut}</h2>
                <div className="taught-trap">
                  <div className="taught-trap-row">
                    <p className="taught-trap-label">{taught.wrongIdea}</p>
                    <p className="taught-trap-belief"><MathText text={current.trap.belief} /></p>
                  </div>
                  <div className="taught-trap-row">
                    <p className="taught-trap-label">{taught.whyItFails}</p>
                    <p className="reading taught-trap-text"><MathText text={current.trap.why} /></p>
                  </div>
                  <div className="taught-trap-row">
                    <p className="taught-trap-label">{taught.theFix}</p>
                    <p className="reading taught-trap-text"><MathText text={current.trap.fix} /></p>
                  </div>
                </div>
                <div className="lesson-frame-audio" onClick={() => setPlaying(false)}>
                  <SpeakButton text={[current.trap.belief, current.trap.why, current.trap.fix].join(" ")} lang={language} label={chrome.readFrame} />
                </div>
              </>
            ) : current.example ? (
              <>
                <h2 className="lesson-frame-title" lang={language}>{current.example.prompt}</h2>
                <ol className="lesson-flow-steps taught-example-steps">
                  {current.example.steps.map((step, index) => (
                    <li key={index} className="lesson-flow-step">
                      <span className="lesson-flow-number" aria-hidden>{index + 1}</span>
                      <div>
                        <span className="visually-hidden">{taught.step(index + 1)} </span>
                        <p className="lesson-flow-move"><MathText text={step.move} /></p>
                        <p className="small muted taught-example-why">{taught.why} <MathText text={step.why} /></p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="lesson-flow-answer"><span>{taught.answer}</span><MathText text={current.example.answer} /></p>
                <div className="lesson-frame-audio" onClick={() => setPlaying(false)}>
                  <SpeakButton text={[current.example.prompt, ...current.example.steps.flatMap((step) => [step.move, step.why]), current.example.answer].join(" ")} lang={language} label={chrome.readFrame} />
                </div>
              </>
            ) : current.notation && isDrawnNotation(current.notationKind) ? (
              <>
                <h2 className="lesson-frame-title" lang={language}>{current.title}</h2>
                <FormulaPanel notation={current.notation} meaning={current.body} example={current.caption} label={taught.formula} />
                {current.figure && (
                  <div lang={language}>
                    <LessonFigure spec={current.figure.spec} caption={current.figure.caption} />
                  </div>
                )}
                <div className="lesson-frame-audio" onClick={() => setPlaying(false)}>
                  <SpeakButton text={current.speech} lang={language} label={chrome.readFrame} />
                </div>
              </>
            ) : (
              <>
                <h2 className="lesson-frame-title" lang={language}>{current.title}</h2>
                <p className="lesson-frame-body" lang={language}>
                  <MathText text={current.body} />
                </p>
                {current.notation && (
                  <pre className="code-block small lesson-frame-notation" lang={language} style={{ whiteSpace: "pre-wrap" }}>
                    {current.notation}
                  </pre>
                )}
                {current.caption && !current.figure && (
                  <p className="lesson-frame-caption" lang={language}>
                    <MathText text={current.caption} />
                  </p>
                )}
                {current.note && (
                  <p className="lesson-frame-note" lang={language}>
                    <MathText text={current.note} />
                  </p>
                )}
                {current.frameFigure && (
                  <FrameFigureView figure={current.frameFigure} />
                )}
                {current.figure && (
                  <div lang={language}>
                    <LessonFigure spec={current.figure.spec} caption={current.figure.caption} />
                  </div>
                )}
                <div className="lesson-frame-audio" onClick={() => setPlaying(false)}>
                  <SpeakButton text={current.speech} lang={language} label={chrome.readFrame} />
                </div>
              </>
            )}
          </div>

          <div className="lesson-frame-dots" aria-hidden="true">
            {frames.map((entry, index) => (
              <span key={entry.id} className={`lesson-dot ${index === frame ? "on" : ""}`} />
            ))}
          </div>

          <div className="lesson-frame-controls">
            <button
              type="button"
              data-walk="back"
              className="btn ghost small"
              onClick={() => { setFrame((value) => Math.max(0, value - 1)); setPlaying(false); }}
              disabled={frame === 0}
            >
              {chrome.back}
            </button>
            <button
              type="button"
              data-walk="play"
              className="btn small"
              onClick={() => {
                if (frame >= frames.length - 1) setFrame(0);
                setPlaying((value) => !value);
              }}
            >
              {playing && !(current?.taught && !taughtAnswers.has(frame))
                ? chrome.pause
                : frame >= frames.length - 1
                  ? chrome.playAgain
                  : chrome.play}
            </button>
            <button
              type="button"
              data-walk="next"
              className="btn ghost small"
              onClick={() => { setFrame((value) => Math.min(frames.length - 1, value + 1)); setPlaying(false); }}
              disabled={frame >= frames.length - 1}
            >
              {chrome.next}
            </button>
          </div>
          {checkHref && checkLabel && (
            <div className="lesson-walk-next">
              <a className="btn" href={checkHref}>{checkLabel}</a>
            </div>
          )}
          <p className="lesson-studio-note">{chrome.walkNote}</p>
        </div>
      )}

      {(showTabs || mode === "cards") && tab === "cards" && currentCard && (
        <div className="lesson-cards" role="region" aria-label={chrome.cardsRegion}>
          <p className="lesson-studio-note" style={{ marginTop: 0 }}>
            {chrome.answered(known, again)}
          </p>
          <button
            type="button"
            className={`lesson-flashcard ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped((value) => !value)}
            aria-expanded={flipped}
            aria-label={flipped ? chrome.hideAnswer(currentCard.front) : chrome.showAnswer(currentCard.front)}
          >
            <span className="lesson-flashcard-kind">
              {currentCard.kind === "recall" ? chrome.recall : currentCard.kind === "practice" ? chrome.guidedQuestion : chrome.misconception}
            </span>
            <span className="lesson-flashcard-front" lang={language}>
              <MathText text={currentCard.front} />
            </span>
            {flipped ? (
              <span className="lesson-flashcard-back" lang={language}>
                <span className="lesson-flashcard-label">{chrome.answer}</span>
                <MathText text={currentCard.back} />
              </span>
            ) : (
              <span className="lesson-flashcard-prompt">{chrome.tapReveal}</span>
            )}
          </button>
          <span className="visually-hidden" aria-live="polite">
            {flipped ? `${chrome.answerPrefix} ${currentCard.back}` : ""}
          </span>

          {!flipped && currentCard.hint && (
            <details className="lesson-card-hint">
              <summary className="small">{chrome.hintTitle}</summary>
              <p className="reading small" style={{ margin: "6px 0 0" }}>{currentCard.hint}</p>
            </details>
          )}

          <div className="lesson-card-controls">
            <button type="button" className="btn ghost small" onClick={() => moveCard(-1)}>{chrome.previous}</button>
            <button type="button" className="btn ghost small" onClick={() => moveCard(1)}>{chrome.nextCard}</button>
          </div>
          {flipped && (
            <div className="lesson-card-controls">
              <button
                type="button"
                className="btn secondary small"
                onClick={() => { setAgain((value) => value + 1); moveCard(1); }}
              >
                {chrome.again}
              </button>
              <button
                type="button"
                className="btn small"
                onClick={() => { setKnown((value) => value + 1); moveCard(1); }}
              >
                {chrome.gotIt}
              </button>
            </div>
          )}
          <p className="lesson-studio-note">{chrome.cardsNote}</p>
        </div>
      )}

      {(showTabs || mode === "check") && tab === "check" && (
        <div className="lesson-quickcheck" role="region" aria-label={chrome.checkRegion}>
          {currentQuick ? (
            <>
              <p className="lesson-studio-note" style={{ marginTop: 0 }}>{chrome.checkLead}</p>
              <AttemptFirst
                key={`${currentQuick.id}-${language}-${checkAttempt}`}
                id={`studio-${currentQuick.id}-${language}-${checkAttempt}`}
                prompt={currentQuick.prompt}
                hint={currentQuick.hint}
                answer={currentQuick.answer}
                /* The authored "correct" feedback is written as if the learner
                   did that reasoning ("You converted both…"). We cannot know
                   that from a typed sentence, so show only the common-slip
                   repair, which is honest for every attempt. */
                incorrect={currentQuick.feedback.incorrect}
                incorrectLabel={chrome.incorrectLabel}
                checkLabel={chrome.checkLabel}
                answerLabel={chrome.answerLabel}
                yourAnswerLabel={chrome.yourAnswerLabel}
                compareLabel={chrome.compareLabel}
                hintLabel={chrome.hintTitle}
                dir={language === "ar" ? "auto" : undefined}
              />
              <button
                type="button"
                className="btn ghost small"
                style={{ marginTop: 10 }}
                onClick={() => {
                  setQuickIndex((value) => (value + 1) % Math.max(1, quickItems.length));
                  setCheckAttempt((value) => value + 1);
                }}
              >
                {quickItems.length > 1 ? chrome.anotherQuestion : chrome.tryAgain}
              </button>
              <p className="lesson-studio-note">{chrome.checkNote}</p>
            </>
          ) : (
            <p className="small muted">{chrome.noCheck}</p>
          )}
        </div>
      )}
    </section>
  );
}
