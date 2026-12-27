"use client";

import { useId, useState } from "react";
import type { TaughtChoice, TaughtIdea } from "@/lib/lesson-contract";
import MathText from "@/components/math-text";
import SpeakButton from "@/components/speak-button";
import { FormulaPanel } from "@/components/formula-panel";
import { taughtChrome } from "@/lib/lesson-studio-i18n";
import { normaliseNotation } from "@/lib/answer";

function normalize(value: string): string {
  return normaliseNotation(value)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\.$/, "");
}

function matchesAnswer(input: string, accepted?: readonly string[], answer?: string): boolean {
  const got = normalize(input);
  const options = [...(accepted ?? []), ...(answer ? [answer] : [])].map(normalize);
  return options.includes(got);
}

interface TextPart {
  readonly text: string;
  readonly bold: boolean;
}

/** Bold the first use of each key term across the idea's paragraphs. The
 *  comparison is case-insensitive and the original casing is kept. */
function paragraphsWithTerms(paragraphs: readonly string[], terms?: readonly string[]): TextPart[][] {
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

function ChoiceButtons({
  choices,
  selected,
  answered,
  onChoose,
  label,
}: {
  choices: readonly TaughtChoice[];
  selected: number | null;
  answered: boolean;
  onChoose: (index: number) => void;
  label: string;
}) {
  return (
    <div className="taught-choices" role="group" aria-label={label}>
      {choices.map((choice, index) => {
        const isSelected = selected === index;
        const state = answered
          ? choice.correct
            ? " correct"
            : isSelected
              ? " wrong"
              : ""
          : "";
        return (
          <button
            key={`${choice.text}-${index}`}
            type="button"
            className={`taught-choice${isSelected ? " selected" : ""}${state}`}
            onClick={() => onChoose(index)}
            disabled={answered}
            aria-pressed={isSelected}
          >
            <MathText text={choice.text} />
          </button>
        );
      })}
    </div>
  );
}

/** The learner's first answer to the opening question, kept by the studio so
 *  Next then Back restores the same choice and feedback. */
export interface TaughtAnswerState {
  readonly selected: number | null;
  readonly correct: boolean;
  readonly why: string;
}

export default function TaughtFrame({
  taught,
  language,
  readFrameLabel,
  checkLabel,
  initialAnswer,
  onAnswer,
}: {
  taught: TaughtIdea;
  language: string;
  readFrameLabel: string;
  checkLabel: string;
  initialAnswer?: TaughtAnswerState;
  onAnswer?: (answer: TaughtAnswerState) => void;
}) {
  const labels = taughtChrome(language);
  const inputId = useId();
  const quickInputId = useId();
  const [selected, setSelected] = useState<number | null>(initialAnswer?.selected ?? null);
  const [typed, setTyped] = useState("");
  const [answered, setAnswered] = useState(Boolean(initialAnswer));
  const [questionCorrect, setQuestionCorrect] = useState<boolean | null>(initialAnswer?.correct ?? null);
  const [questionWhy, setQuestionWhy] = useState(initialAnswer?.why ?? "");

  const [quickSelected, setQuickSelected] = useState<number | null>(null);
  const [quickTyped, setQuickTyped] = useState("");
  const [quickAnswered, setQuickAnswered] = useState(false);
  const [quickCorrect, setQuickCorrect] = useState<boolean | null>(null);
  const [quickWhy, setQuickWhy] = useState("");

  const hasChoices = Boolean(taught.choices && taught.choices.length > 0);
  const quickHasChoices = Boolean(taught.quickGo.choices && taught.quickGo.choices.length > 0);
  const paragraphs = paragraphsWithTerms(taught.paragraphs, taught.keyTerms);

  const chooseQuestion = (index: number) => {
    if (answered || !taught.choices) return;
    const choice = taught.choices[index];
    setSelected(index);
    setAnswered(true);
    setQuestionCorrect(choice.correct);
    setQuestionWhy(choice.why);
    onAnswer?.({ selected: index, correct: choice.correct, why: choice.why });
  };

  const submitQuestion = () => {
    if (answered || !typed.trim()) return;
    const ok = matchesAnswer(typed, taught.accepted, taught.answer);
    const why = ok ? taught.why : `${taught.answer ? `${labels.answerIs(taught.answer)} ` : ""}${taught.why}`;
    setAnswered(true);
    setQuestionCorrect(ok);
    setQuestionWhy(why);
    onAnswer?.({ selected: null, correct: ok, why });
  };

  const chooseQuick = (index: number) => {
    if (quickAnswered || !taught.quickGo.choices) return;
    const choice = taught.quickGo.choices[index];
    setQuickSelected(index);
    setQuickAnswered(true);
    setQuickCorrect(choice.correct);
    setQuickWhy(choice.why);
  };

  const submitQuick = () => {
    if (quickAnswered || !quickTyped.trim()) return;
    const ok = matchesAnswer(quickTyped, taught.quickGo.accepted, taught.quickGo.answer);
    setQuickAnswered(true);
    setQuickCorrect(ok);
    setQuickWhy(
      ok
        ? taught.quickGo.why
        : `${taught.quickGo.answer ? `${labels.answerIs(taught.quickGo.answer)} ` : ""}${taught.quickGo.why}`,
    );
  };

  const speech = answered
    ? [
        taught.question,
        ...taught.paragraphs,
        taught.rule,
        taught.formula?.notation,
        taught.formula?.meaning,
        taught.formula?.example,
        taught.quickGo.prompt,
        ...(taught.quickGo.choices?.map((choice) => choice.text) ?? []),
        quickAnswered && quickWhy ? quickWhy : "",
      ]
        .filter(Boolean)
        .join(" ")
    : [taught.question, ...(taught.choices?.map((choice) => choice.text) ?? [])].filter(Boolean).join(" ");

  return (
    <div className="taught-frame">
      <div className="taught-question">
        <p className="taught-question-label">{labels.tryThisFirst}</p>
        <p className="taught-question-text">
          <MathText text={taught.question} />
        </p>
        {hasChoices ? (
          <ChoiceButtons
            choices={taught.choices ?? []}
            selected={selected}
            answered={answered}
            onChoose={chooseQuestion}
            label={labels.chooseAnswer}
          />
        ) : (
          <div className="taught-typed">
            <label className="reading small" htmlFor={inputId}>
              {labels.yourAnswer}
            </label>
            <div className="taught-typed-row">
              <input
                id={inputId}
                className="input"
                value={typed}
                disabled={answered}
                onChange={(event) => setTyped(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    submitQuestion();
                  }
                }}
              />
              <button type="button" className="btn small taught-check" disabled={!typed.trim() || answered} onClick={submitQuestion}>
                {checkLabel}
              </button>
            </div>
          </div>
        )}
        {answered && questionCorrect !== null && (
          <p className={`taught-feedback ${questionCorrect ? "correct" : "wrong"}`} role="status">
            <strong>{questionCorrect ? labels.yes : labels.notQuite}</strong> <MathText text={questionWhy} />
          </p>
        )}
      </div>

      {answered && (
        <>
          <div className="taught-explanation">
            {paragraphs.map((parts, index) => (
              <p key={index} className="reading lesson-text taught-paragraph">
                {parts.map((part, partIndex) =>
                  part.bold ? (
                    <strong key={partIndex}>
                      <MathText text={part.text} />
                    </strong>
                  ) : (
                    <MathText key={partIndex} text={part.text} />
                  ),
                )}
              </p>
            ))}
          </div>

          <div className="taught-rule">
            <p className="taught-rule-label">{labels.rule}</p>
            <p className="taught-rule-text">
              <MathText text={taught.rule} />
            </p>
          </div>

          {taught.formula ? (
            <FormulaPanel
              notation={taught.formula.notation}
              meaning={taught.formula.meaning}
              example={taught.formula.example}
              label={labels.formula}
            />
          ) : null}

          <div className="taught-quickgo">
            <p className="taught-quickgo-label">{labels.quickGo}</p>
            <p className="taught-quickgo-prompt">
              <MathText text={taught.quickGo.prompt} />
            </p>
            {quickHasChoices ? (
              <ChoiceButtons
                choices={taught.quickGo.choices ?? []}
                selected={quickSelected}
                answered={quickAnswered}
                onChoose={chooseQuick}
                label={labels.chooseQuick}
              />
            ) : (
              <div className="taught-typed">
                <label className="reading small" htmlFor={quickInputId}>
                  {labels.yourAnswer}
                </label>
                <div className="taught-typed-row">
                  <input
                    id={quickInputId}
                    className="input"
                    value={quickTyped}
                    disabled={quickAnswered}
                    onChange={(event) => setQuickTyped(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        submitQuick();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn small taught-check"
                    disabled={!quickTyped.trim() || quickAnswered}
                    onClick={submitQuick}
                  >
                    {checkLabel}
                  </button>
                </div>
              </div>
            )}
            {quickAnswered && quickCorrect !== null && (
              <p className={`taught-feedback ${quickCorrect ? "correct" : "wrong"}`} role="status">
                <strong>{quickCorrect ? labels.yes : labels.notQuite}</strong> <MathText text={quickWhy} />
              </p>
            )}
          </div>
        </>
      )}

      <div className="lesson-frame-audio" onClick={() => undefined}>
        <SpeakButton text={speech} lang={language} label={readFrameLabel} />
      </div>
    </div>
  );
}
