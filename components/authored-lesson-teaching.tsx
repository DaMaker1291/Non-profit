import type { AccessibilityNeed, AuthoredLesson } from "@/lib/lesson-contract";
import SpeakButton from "./speak-button";

// THE FIRST HALF OF AN AUTHORED LESSON.
//
// `AuthoredLessonReading` renders the contract's second half: objectives,
// prior knowledge, representations, misconceptions, guided practice,
// assessment, transfer, retrieval, summary and provenance. The teaching itself
// — the introduction, the explanation sections and the worked examples — lives
// in this component because the interactive page and the public lesson page
// need to show it in the same order, and a public page that skipped it was a
// fragment with an assessment at the end rather than a lesson.
//
// It is deliberately separate from `AuthoredLessonReading`: the interactive
// page already renders the first half beside its live worked example and
// learning map, while the public page has no such scaffolding. Keeping the
// blocks in one component means a sentence added to the authored lesson appears
// on both surfaces, and the public page cannot drift back to "objectives and a
// quiz".
//
// English-only for the same reason as the rest of the authored contract: there
// is no complete translation record, and mixing a translated heading with an
// English explanation is the failure this avoids.

const NEED_LABEL: Record<AccessibilityNeed, string> = {
  "low-vision": "Low vision",
  "screen-reader": "Screen reader",
  dyslexia: "Dyslexia",
  cognitive: "Cognitive access",
  motor: "Motor access",
  "no-audio": "No audio",
  "colour-vision": "Colour vision",
};

export function AuthoredLessonTeaching({ lesson }: { lesson: AuthoredLesson }) {
  const { introduction, explanation, workedExamples, accessibility, curriculum } = lesson;

  return (
    <>
      <section id="lesson-start" className="card" style={{ marginBottom: 18 }} aria-label="Start here">
        <p className="eyebrow" style={{ margin: 0 }}>Start here</p>
        <p className="reading lesson-lead" style={{ marginTop: 10 }}>{introduction.hook}</p>
        <p className="reading lesson-text">{introduction.why}</p>
        <div style={{ marginTop: 8 }}>
          <SpeakButton
            text={[introduction.hook, introduction.why].join(" ")}
            lang="en"
            label="Listen to the introduction"
          />
        </div>
      </section>

      {explanation.length > 0 && (
        <section id="lesson-explanation" className="card" style={{ marginBottom: 18 }} aria-label="The explanation">
          <p className="eyebrow" style={{ margin: 0 }}>The idea, step by step</p>
          {explanation.map((section, index) => (
            <section key={section.heading} style={{ marginTop: index === 0 ? 10 : 16 }}>
              <h2 className="lesson-section-title" style={{ fontSize: "1.02rem", margin: "0 0 6px" }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="reading lesson-text">{paragraph}</p>
              ))}
              <div style={{ marginTop: 8 }}>
                <SpeakButton
                  text={[section.heading, ...section.paragraphs].join(" ")}
                  lang="en"
                  label="Listen to this section"
                />
              </div>
            </section>
          ))}
        </section>
      )}

      {workedExamples.length > 0 && (
        <section id="lesson-examples" className="card" style={{ marginBottom: 18 }} aria-label="Worked examples">
          <p className="eyebrow" style={{ margin: 0 }}>Worked examples</p>
          {workedExamples.map((example, index) => (
            <div key={example.id} style={{ marginTop: 14 }}>
              <p style={{ margin: 0, fontWeight: 650 }}>{index + 1}. {example.prompt}</p>
              <ol className="lesson-flow-steps">
                {example.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="lesson-flow-step">
                    <span className="lesson-flow-number" aria-hidden>{stepIndex + 1}</span>
                    <div>
                      <span className="visually-hidden">Step {stepIndex + 1}: </span>
                      <p className="lesson-flow-move">{step.move}</p>
                      <p className="small muted">Why: {step.why}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="lesson-flow-answer"><span>Answer</span>{example.answer}</p>
              <div style={{ marginTop: 8 }}>
                <SpeakButton
                  text={[example.prompt, ...example.steps.flatMap((step) => [step.move, step.why]), example.answer].join(" ")}
                  lang="en"
                  label="Listen to this example"
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {accessibility.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label="Accessibility alternatives">
          <p className="eyebrow" style={{ margin: 0 }}>Ways this lesson adapts</p>
          <ul className="reading small" style={{ margin: "10px 0 0", paddingLeft: 20 }}>
            {accessibility.map((alternative) => (
              <li key={alternative.need} style={{ marginBottom: 6 }}>
                <strong>{NEED_LABEL[alternative.need]}:</strong> {alternative.alternative}
              </li>
            ))}
          </ul>
        </section>
      )}

      {curriculum?.reference && (
        <p className="small muted" style={{ margin: "0 0 18px" }}>
          Scope: {curriculum.reference}{curriculum.level ? ` (${curriculum.level})` : ""}.
        </p>
      )}
    </>
  );
}
