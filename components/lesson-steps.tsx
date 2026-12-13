"use client";

// ── THE READ, ONE STEP AT A TIME ───────────────────────────────────────────
//
// A lesson page carried its whole teaching at once: 20,000–28,000 px at 320 px,
// because every section the lesson owns was open below the one before it. That
// is not a lesson a learner can hold; it is a document they scroll past.
//
// This splits the read into steps. Each step is one part of the teaching with
// its own picture, one `Next` that says where it goes, and a count that says
// how far through the lesson the learner is ("Step 3 of 9"). Every step is in
// the markup and only the active one is laid out, so nothing is fetched twice
// and a saved offline lesson carries all of them.
//
// THE RULES THIS KEEPS:
//   • the lesson's own order, unchanged: what you bring, the idea, the picture,
//     the worked example, we-do, the wrong moves, the recap, the check;
//   • one `Next`, not a menu, and it reads the new step aloud as it opens it;
//   • the last step IS the check, so the teaching ends where the questions are;
//   • all steps exist in the DOM, so `hidden` alone decides what a learner sees
//     and the offline pack needs nothing extra.

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { speak, speechSupported } from "@/lib/access";
import { Icon } from "@/components/icons";

const StepContext = createContext<{ active: number; total: number; flat: boolean }>({ active: 0, total: 1, flat: false });

/** One step of the read. `index` is zero-based; the screen says one-based. */
export function LessonStep({ index, children }: { index: number; children: ReactNode }) {
  const { active, flat } = useContext(StepContext);
  // A concept with no authored lesson has no long read to split, so the same
  // markup renders flat: no wrapper, no count, nothing to advance. One page,
  // one route, and the stepper cannot take over a lesson that does not exist.
  if (flat) return <>{children}</>;
  // `hidden` removes it from layout, the tab order and the accessibility tree;
  // it stays in the DOM so a reload, a print or an offline copy has every step.
  return (
    <div data-lesson-step={index + 1} hidden={index !== active} className="lesson-step">
      {children}
    </div>
  );
}

export function LessonSteps({
  labels,
  lang,
  flat = false,
  children,
}: {
  /** One short label per step, in teaching order. The last is the check. */
  labels: string[];
  lang: string;
  /** TRUE for a concept with no authored lesson: render the read once. */
  flat?: boolean;
  children: ReactNode;
}) {
  const total = Math.max(1, labels.length);
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const textOf = (n: number) =>
    (document.querySelector(`[data-lesson-step="${n + 1}"]`) as HTMLElement | null)?.innerText?.trim() ?? "";

  // THE STEP IS THE WHOLE SCREEN. Advancing puts the learner at the top of the
  // new step, not 3,000 px down the old one, and the new step is read aloud.
  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      setStep(clamped);
      window.scrollTo({ top: 0, behavior: "auto" });
      // The step is hidden until React has painted it, so read after the frame.
      requestAnimationFrame(() => {
        const text = textOf(clamped);
        if (text && speechSupported()) speak(text, lang);
        // Focus follows the new screen for a keyboard or screen-reader learner.
        nextRef.current?.focus({ preventScroll: true });
      });
    },
    [lang, total],
  );

  // THE AUDIO'S OWN NEXT ACTION GOES TO THE CHECK. `#lesson-assessment` is
  // inside the last step, which is hidden until the learner gets there — so the
  // hash has to move the stepper, not scroll to an element that is not laid out.
  useEffect(() => {
    const toCheck = () => {
      if (location.hash === "#lesson-assessment") {
        setStep(total - 1);
        requestAnimationFrame(() => document.getElementById("lesson-assessment")?.scrollIntoView());
      }
    };
    toCheck();
    window.addEventListener("hashchange", toCheck);
    return () => window.removeEventListener("hashchange", toCheck);
  }, [total]);

  const readAloud = () => {
    const text = textOf(step);
    if (text) speak(text, lang);
  };

  if (flat) return <StepContext.Provider value={{ active: 0, total: 1, flat: true }}>{children}</StepContext.Provider>;

  const last = step >= total - 1;
  return (
    <StepContext.Provider value={{ active: step, total, flat: false }}>
      <div className="lesson-steps" ref={root} data-step={step + 1} data-steps={total}>
        <div className="lesson-step-bar">
          <ol className="lesson-step-dots" aria-hidden="true">
            {labels.map((label, i) => (
              <li key={label} className={i < step ? "done" : i === step ? "on" : ""} />
            ))}
          </ol>
          <p className="lesson-step-count" role="status" aria-live="polite">
            <strong>Step {step + 1} of {total}</strong>
            <span className="lesson-step-name"> · {labels[step]}</span>
          </p>
          <button type="button" className="speak-btn with-label lesson-step-read" onClick={readAloud}>
            <Icon name="sound" />
            <span>Read this step</span>
          </button>
        </div>

        {children}

        <div className="lesson-step-nav">
          <button
            type="button"
            className="btn ghost"
            disabled={step === 0}
            onClick={() => go(step - 1)}
          >
            ← Back
          </button>
          {last ? (
            <p className="small muted lesson-step-end" role="note">
              This is the check. Answer one question at a time.
            </p>
          ) : (
            <button ref={nextRef} type="button" className="btn lesson-step-next" onClick={() => go(step + 1)}>
              Next: {labels[step + 1]} →
            </button>
          )}
        </div>
      </div>
    </StepContext.Provider>
  );
}
