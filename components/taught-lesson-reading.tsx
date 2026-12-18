import type { AuthoredLesson, TaughtIdea } from "@/lib/lesson-contract";
import MathText from "./math-text";
import { LessonFigure } from "./lesson-figure";
import { FormulaPanel } from "./formula-panel";
import { accessibilityNeedLabel, lessonUi } from "@/lib/lesson-ui-i18n";
import { taughtChrome } from "@/lib/lesson-studio-i18n";

// THE FULL TEXT OF A TAUGHT-PATH LESSON, SERVER-RENDERED.
//
// The walkthrough above this component plays one frame at a time in the
// browser, so the server HTML used to carry only the opening frame: a learner
// without JavaScript, a crawler, or a very slow phone that has not hydrated yet
// could not read the explanation or the worked examples at all, and the plan's
// process diagrams had stopped being drawn. The taught lessons' own content is
// still question-first: the opening question and its choices come before the
// explanation, and the answer is behind a disclosure so reading the page does
// not hand it over before the learner has thought about it.
//
// It renders `section.taught` (the taught paragraphs), NOT `section.paragraphs`
// — on a taught lesson the latter keeps the pre-taught text so the contract
// and translation structure stay intact. Labels come from the same localised
// UI dictionaries the rest of the lesson uses.

function IdeaReading({
  idea,
  heading,
  language,
}: {
  idea: TaughtIdea;
  heading: string;
  language: string;
}) {
  const ui = lessonUi(language);
  const taught = taughtChrome(language);
  const correct = idea.choices?.filter((choice) => choice.correct) ?? [];
  const quickCorrect = idea.quickGo.choices?.filter((choice) => choice.correct) ?? [];

  return (
    <section className="taught-reading-idea" style={{ marginTop: 18 }}>
      <h2 className="lesson-section-title" style={{ fontSize: "1.02rem", margin: "0 0 6px" }}>
        {heading}
      </h2>
      <div className="taught-reading-question">
        <p className="taught-question-label">{taught.tryThisFirst}</p>
        <p className="taught-question-text"><MathText text={idea.question} /></p>
        {idea.choices && idea.choices.length > 0 && (
          <ul className="reading" style={{ margin: "8px 0 0", paddingInlineStart: 22 }}>
            {idea.choices.map((choice, index) => (
              <li key={`${choice.text}-${index}`} style={{ marginTop: 4 }}><MathText text={choice.text} /></li>
            ))}
          </ul>
        )}
      </div>
      <details className="authored-answer" style={{ marginTop: 8 }}>
        <summary className="reading small disclosure-row">{ui.theAnswer}</summary>
        <p className="reading small" style={{ marginTop: 6 }}>
          {correct.length > 0 ? correct.map((choice, index) => (
            <span key={`${choice.text}-${index}`}>
              <strong><MathText text={choice.text} /></strong> — <MathText text={choice.why} />{" "}
            </span>
          )) : null}
          {idea.answer && correct.length === 0 ? <strong>{idea.answer}. </strong> : null}
          <MathText text={idea.why} />
        </p>
      </details>
      {idea.paragraphs.map((paragraph, index) => (
        <p key={index} className="reading lesson-text"><MathText text={paragraph} /></p>
      ))}
      <p className="reading lesson-text">
        <strong>{taught.rule}:</strong> <MathText text={idea.rule} />
      </p>
      {idea.formula && (
        <FormulaPanel
          notation={idea.formula.notation}
          meaning={idea.formula.meaning}
          example={idea.formula.example}
          label={taught.formula}
        />
      )}
      {idea.quickGo && (
        <div className="taught-reading-question" style={{ marginTop: 12 }}>
          <p className="taught-question-label">{taught.quickGo}</p>
          <p className="reading" style={{ margin: "4px 0 0" }}><MathText text={idea.quickGo.prompt} /></p>
          {idea.quickGo.choices && idea.quickGo.choices.length > 0 && (
            <ul className="reading" style={{ margin: "8px 0 0", paddingInlineStart: 22 }}>
              {idea.quickGo.choices.map((choice, index) => (
                <li key={`${choice.text}-${index}`} style={{ marginTop: 4 }}><MathText text={choice.text} /></li>
              ))}
            </ul>
          )}
          <details className="authored-answer" style={{ marginTop: 8 }}>
            <summary className="reading small disclosure-row">{ui.theAnswer}</summary>
            <p className="reading small" style={{ marginTop: 6 }}>
              {quickCorrect.length > 0 ? quickCorrect.map((choice, index) => (
                <span key={`${choice.text}-${index}`}>
                  <strong><MathText text={choice.text} /></strong> — <MathText text={choice.why} />{" "}
                </span>
              )) : null}
              {idea.quickGo.answer && quickCorrect.length === 0 ? <strong>{idea.quickGo.answer}. </strong> : null}
              <MathText text={idea.quickGo.why} />
            </p>
          </details>
        </div>
      )}
    </section>
  );
}

export function TaughtLessonFullReading({
  lesson,
  language = "en",
}: {
  lesson: AuthoredLesson;
  language?: string;
}) {
  const ui = lessonUi(language);
  // The representation panel's label was the hardcoded English "Formula" on
  // translated pages; the walkthrough studio already used taughtChrome's word.
  const taught = taughtChrome(language);
  const { introduction, explanation, workedExamples, representations, accessibility, curriculum } = lesson;

  return (
    <>
      <section id="lesson-start" className="card" style={{ marginBottom: 18 }} aria-label={ui.start}>
        <p className="eyebrow" style={{ margin: 0 }}>{ui.start}</p>
        <p className="reading lesson-lead" style={{ marginTop: 10 }}><MathText text={introduction.hook} /></p>
        <p className="reading lesson-text"><MathText text={introduction.why} /></p>
      </section>

      {explanation.length > 0 && (
        <section id="lesson-explanation" className="card" style={{ marginBottom: 18 }} aria-label={ui.explanation}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.explanation}</p>
          {explanation.map((section, index) => (
            section.taught ? (
              <IdeaReading key={section.heading} idea={section.taught} heading={section.heading} language={language} />
            ) : (
              <section key={section.heading} className="taught-reading-idea" style={{ marginTop: index === 0 ? 10 : 18 }}>
                <h2 className="lesson-section-title" style={{ fontSize: "1.02rem", margin: "0 0 6px" }}>
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="reading lesson-text"><MathText text={paragraph} /></p>
                ))}
              </section>
            )
          ))}
        </section>
      )}

      {workedExamples.length > 0 && (
        <section id="lesson-examples" className="card" style={{ marginBottom: 18 }} aria-label={ui.worked}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.worked}</p>
          {workedExamples.map((example, index) => (
            <div key={example.id} style={{ marginTop: 14 }}>
              <p style={{ margin: 0, fontWeight: 650 }}>{index + 1}. <MathText text={example.prompt} /></p>
              <ol className="lesson-flow-steps">
                {example.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="lesson-flow-step">
                    <span className="lesson-flow-number" aria-hidden>{stepIndex + 1}</span>
                    <div>
                      <span className="visually-hidden">{ui.step(stepIndex + 1)} </span>
                      <p className="lesson-flow-move"><MathText text={step.move} /></p>
                      <p className="small muted">{ui.why}: <MathText text={step.why} /></p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="lesson-flow-answer"><span>{ui.answer}</span><MathText text={example.answer} /></p>
            </div>
          ))}
        </section>
      )}

      {/* THE AUTHORED WAYS OF SEEING THE IDEA. The studio shows these one frame
          at a time in the browser, so the server HTML used to carry none of
          them: a learner reading without JavaScript, or before hydration on a
          slow phone, lost every authored drawing (the depreciation scatter,
          the fraction bar, the notation), and the lesson's contents list still
          named the section. Same markup as the complete authored reading. */}
      {representations.length > 0 && (
        <section
          id="lesson-representations"
          className="card"
          style={{ marginBottom: 18 }}
          aria-label={ui.representations(representations.length)}
        >
          <p className="eyebrow" style={{ margin: 0 }}>{ui.representations(representations.length)}</p>
          {representations.map((block) => {
            const drawn = Boolean(block.notation && /^(maths|physics|chemistry)\./.test(block.kind));
            return (
              <figure key={block.id} className="authored-block" data-block={block.kind} style={{ marginTop: 14 }}>
                {drawn ? (
                  <FormulaPanel notation={block.notation ?? ""} meaning={block.body} example={block.caption} label={taught.formula} />
                ) : (
                  <>
                    <p className="reading" style={{ marginBottom: 8 }}><MathText text={block.body} /></p>
                    {block.notation && (
                      <pre className="code-block small" style={{ whiteSpace: "pre-wrap", margin: 0 }}>{block.notation}</pre>
                    )}
                  </>
                )}
                {block.figure && (
                  <LessonFigure spec={block.figure.spec} caption={block.figure.caption} />
                )}
                {!drawn && block.caption && (
                  <figcaption className="small muted reading" style={{ marginTop: 8 }}><MathText text={block.caption} /></figcaption>
                )}
              </figure>
            );
          })}
        </section>
      )}

      {accessibility.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={ui.accessibility}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.accessibility}</p>
          <ul className="reading small" style={{ margin: "10px 0 0", paddingInlineStart: 20 }}>
            {accessibility.map((alternative) => (
              <li key={alternative.need} style={{ marginBottom: 6 }}>
                <strong>{accessibilityNeedLabel(alternative.need, language)}:</strong> {alternative.alternative}
              </li>
            ))}
          </ul>
        </section>
      )}

      {curriculum?.reference && (
        <p className="small muted" style={{ margin: "0 0 18px" }}>
          {ui.scope}: {curriculum.reference}{curriculum.level ? ` (${curriculum.level})` : ""}.
        </p>
      )}
    </>
  );
}
