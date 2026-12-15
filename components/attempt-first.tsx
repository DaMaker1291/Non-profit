"use client";

import { useId, useState } from "react";
import { compareAttempt } from "@/lib/attempt-feedback";

// ─────────────────────────────────────────────────────────────────────────────
// AN AUTHORED PROMPT THAT ASKS BEFORE IT TELLS.
//
// The defect this exists for: the authored lesson's prior-knowledge checks and
// guided-practice items were `<details>` disclosures. A learner could open the
// model answer without committing to one of their own, so a section headed
// "Let's do these together" was read, not attempted — a worked example wearing
// guided practice's heading.
//
// This component makes the attempt a precondition of the reveal. The learner
// types an answer, presses Check, and only then sees the authored answer and
// feedback. The hint is separate and still opt-in, because a hint is help and
// the answer is the thing being withheld.
//
// WHAT IT IS NOT. Nothing here is marked, scored or written to the record. An
// exact or purely numeric answer can be compared safely (see
// lib/attempt-feedback.ts); a prose answer cannot, so its two authored
// paragraphs are shown as conditional self-check rather than as a verdict. That
// is the same reason lib/peer-review.ts scores no prose. Recorded retrieval is
// the generated serve on this page, which has a real key, a tolerance and an
// evidence trail. Calling an unmarked self-check "retrieval practice" is exactly
// the confusion this project's content strategy forbids.
//
// The authored prompt and answer are already in the lesson's language; the
// labels around them are passed in, so a Spanish or French lesson does not get
// an English "Your answer" above Spanish prose.
// ─────────────────────────────────────────────────────────────────────────────

export default function AttemptFirst({
  id,
  prompt,
  answer,
  hint,
  correct,
  incorrect,
  hintLabel = "A hint, not the answer",
  checkLabel = "Check my answer",
  answerLabel = "The answer",
  incorrectLabel,
  ifRightLabel = "If your answer matches",
  ifNotLabel = "If it doesn't",
  yourAnswerLabel = "Your answer",
  compareLabel = "Compare your working with this. Nothing here is marked or recorded.",
  dir,
}: {
  /** Stable per item, so a label points at the right input. */
  id: string;
  prompt: string;
  /** The authored answer, revealed only after an attempt. */
  answer: string;
  /** Opt-in help. Never contains the answer. */
  hint?: string;
  /** Authored feedback, shown with the answer. */
  correct?: string;
  incorrect?: string;
  hintLabel?: string;
  checkLabel?: string;
  answerLabel?: string;
  /** When a repair paragraph needs to name what it is, without implying the
   *  component knows which answer the learner gave. */
  incorrectLabel?: string;
  /** Conditional headings used when the answer is prose and the component
   *  cannot honestly decide whether the learner matched it. */
  ifRightLabel?: string;
  ifNotLabel?: string;
  /** The input's visible label, in the lesson's language. */
  yourAnswerLabel?: string;
  /** The closing honesty line, in the lesson's language. */
  compareLabel?: string;
  /** Text direction for the answer input; omitted for English so its DOM is unchanged. */
  dir?: "auto" | "rtl" | "ltr";
}) {
  const [draft, setDraft] = useState("");
  const [checked, setChecked] = useState(false);
  const inputId = useId();
  const attempted = draft.trim() !== "";
  // Only a comparable answer earns a verdict. For prose, both authored
  // paragraphs are shown under "if your answer matches" / "if it doesn't", so
  // a learner is never told they reasoned correctly when they did not (or the
  // reverse). See lib/attempt-feedback.ts for the measured limits.
  const comparison = checked ? compareAttempt(draft, answer) : null;

  return (
    <div className="attempt-first" data-attempt-first={id} data-attempted={checked ? "true" : "false"}>
      <p className="reading" style={{ margin: 0, whiteSpace: "pre-wrap" }}>{prompt}</p>

      {hint && !checked && (
        <details className="authored-hint" style={{ marginTop: 8 }}>
          <summary className="reading small disclosure-row">{hintLabel}</summary>
          <p className="reading lesson-text small" style={{ marginTop: 6 }}>{hint}</p>
        </details>
      )}

      <label className="reading small" htmlFor={inputId} style={{ display: "block", marginTop: 10 }}>
        {yourAnswerLabel}
      </label>
      <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
        <input
          id={inputId}
          className="input"
          dir={dir}
          value={draft}
          disabled={checked}
          onChange={(event) => setDraft(event.target.value)}
          style={{ maxWidth: 320 }}
        />
        {/* THE GATE: no answer typed, no solution revealed. Disabled rather than
            hidden so the learner can see what is being asked of them. */}
        <button
          type="button"
          className="btn small"
          disabled={!attempted || checked}
          onClick={() => setChecked(true)}
        >
          {checkLabel}
        </button>
      </div>

      {checked && (
        <div className="note" style={{ marginTop: 10 }} role="status" data-attempt-feedback={comparison ?? "unknowable"}>
          <strong>{answerLabel}</strong>{" "}
          <span className="reading" data-attempt-answer="1" style={{ whiteSpace: "pre-wrap" }}>{answer}</span>
          {comparison === "unknowable" ? (
            <>
              {correct && (
                <p className="reading small muted" style={{ margin: "6px 0 0" }}>
                  <strong>{ifRightLabel}: </strong>{correct}
                </p>
              )}
              {incorrect && (
                <p className="reading small muted" style={{ margin: "4px 0 0" }}>
                  <strong>{incorrectLabel ?? ifNotLabel}: </strong>{incorrect}
                </p>
              )}
            </>
          ) : comparison === "match" && correct ? (
            <p className="reading small muted" style={{ margin: "6px 0 0" }}>{correct}</p>
          ) : comparison === "mismatch" && incorrect ? (
            <p className="reading small muted" style={{ margin: "4px 0 0" }}>
              {incorrectLabel && <strong>{incorrectLabel}: </strong>}
              {incorrect}
            </p>
          ) : null}
          <p className="reading small muted" style={{ margin: "8px 0 0" }}>
            {compareLabel}
          </p>
        </div>
      )}
    </div>
  );
}
