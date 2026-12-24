import type { AuthoredLesson } from "@/lib/lesson-contract";
import { AssessmentBlock } from "./authored-assessment";
import AttemptFirst from "./attempt-first";
import MathText from "./math-text";
import { TaughtLessonFullReading } from "./taught-lesson-reading";
import { clientAssessmentView } from "@/lib/lesson-assessment";
import { authorMethodLabel, lessonStatusLabel, lessonUi, retrievalWhenLabel } from "@/lib/lesson-ui-i18n";
import { studioChrome, taughtChrome } from "@/lib/lesson-studio-i18n";

/** The reading and practice half of a taught-path lesson. The walkthrough
 *  studio above is the paced, interactive route; this renders the lesson's
 *  complete teaching as server HTML (start, step-by-step ideas, worked
 *  examples, accessibility) so reading never depends on hydration, then adds
 *  the guided practice, the marked check, the transfer and retrieval prompts,
 *  and the honest provenance footer. */

export function TaughtLessonReading({
  lesson,
  language = "en",
  nextHref,
  nextTitle,
  showAssessment = true,
}: {
  lesson: AuthoredLesson;
  language?: string;
  nextHref?: string;
  nextTitle?: string;
  /** FALSE on the public lesson page, which renders the marked check directly
   *  after the walkthrough and folds the full read below it. */
  showAssessment?: boolean;
}) {
  const ui = lessonUi(language);
  const taught = taughtChrome(language);
  const chrome = studioChrome(language);
  // Shared with AuthoredLessonReading so every lesson language gets its own
  // retrieval tags (previously this map held only Vietnamese and Indonesian).
  const whenLabel = (when: string) => retrievalWhenLabel(language, when);
  return (
    <div className="taught-lesson" lang={language}>
      <TaughtLessonFullReading lesson={lesson} language={language} />

      {/* THE RE-TEACH THE WRONG-ANSWER FEEDBACK LINKS TO. `AuthoredLessonReading`
          always rendered the authored misconceptions; the taught path did not,
          so on all 136 lessons the marked check's "Review the wrong move" link
          pointed at a section that was not on the page and a learner who got an
          item wrong had nothing to read to repair the idea. Server-rendered so
          it is there before hydration. */}
      {lesson.misconceptions.length > 0 && (
        <section id="lesson-misconceptions" className="card soft" style={{ marginBottom: 18 }} aria-label={ui.wrongMove}>
          <p className="eyebrow" style={{ margin: 0 }}><span className="no">!</span> {ui.wrongMove}</p>
          {lesson.misconceptions.map((misconception) => (
            <div key={misconception.id} style={{ marginTop: 14 }}>
              <p className="reading" style={{ margin: 0 }}><strong>&ldquo;<MathText text={misconception.belief} />&rdquo;</strong></p>
              <p className="reading lesson-text small muted" style={{ marginTop: 6 }}><MathText text={misconception.whyItFails} /></p>
              <p className="reading lesson-text" style={{ marginTop: 6 }}><MathText text={misconception.correction} /></p>
              <p className="small muted reading" style={{ marginTop: 6 }}>
                {ui.wrong}: <MathText text={misconception.contrast.wrong} /> · {ui.right}: <MathText text={misconception.contrast.right} />
              </p>
            </div>
          ))}
        </section>
      )}

      {lesson.guidedPractice.length > 0 && (
        <section id="lesson-guided" className="card" style={{ marginBottom: 18 }} aria-label={ui.guided}>
          <h2 className="eyebrow">{ui.guided}</h2>
          <p className="reading small muted" style={{ marginTop: 0 }}>
            {taught.tryEach}
          </p>
          {lesson.guidedPractice.map((item, index) => (
            <div key={item.id} style={{ marginTop: 14 }}>
              <AttemptFirst
                id={item.id}
                prompt={`${index + 1}. ${item.prompt}`}
                hint={item.hint}
                answer={item.answer}
                correct={item.feedback.correct}
                incorrect={item.feedback.incorrect}
                hintLabel={chrome.hintTitle}
                checkLabel={ui.checkMyAnswer}
                answerLabel={ui.theAnswer}
                yourAnswerLabel={chrome.yourAnswerLabel}
                incorrectLabel={chrome.incorrectLabel}
                compareLabel={chrome.compareLabel}
                ifRightLabel={language === "es" ? "Si tu respuesta coincide" : language === "pt" ? "Se sua resposta corresponder" : language === "sw" ? "Jibu lako likilingana" : language === "ar" ? "إذا طابقت إجابتك" : language === "hi" ? "अगर आपका उत्तर मेल खाता है" : language === "bn" ? "যদি তোমার উত্তর মেলে" : language === "ha" ? "Idan amsarka ta yi daidai" : language === "am" ? "መልስዎ ከሚገጥመው ጋር ከሆነ" : language === "vi" ? "Nếu câu trả lời của bạn khớp" : language === "id" ? "Jika jawaban Anda sesuai" : language === "fr" ? "Si ta réponse correspond" : undefined}
                ifNotLabel={language === "es" ? "Si no coincide" : language === "pt" ? "Se ela não corresponder" : language === "sw" ? "Kama halilingani" : language === "ar" ? "إذا لم تطابق" : language === "hi" ? "अगर मेल नहीं खाता" : language === "bn" ? "যদি না মেলে" : language === "ha" ? "Idan ba ta yi daidai ba" : language === "am" ? "ካልተገጠመ" : language === "vi" ? "Nếu không khớp" : language === "id" ? "Jika tidak sesuai" : language === "fr" ? "Si elle ne correspond pas" : undefined}
              />
            </div>
          ))}
        </section>
      )}

      {showAssessment && (
        <div id="lesson-assessment">
          <AssessmentBlock
            lesson={clientAssessmentView(lesson)}
            learnerId={null}
            anonymous
            language={language}
            nextHref={nextHref}
            nextTitle={nextTitle}
          />
        </div>
      )}

      {(lesson.transfer.length > 0 || lesson.retrieval.length > 0) && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={taught.morePractice}>
          <h2 className="eyebrow">{taught.morePractice}</h2>
          {lesson.transfer.length > 0 && (
            <details className="taught-more">
              <summary className="reading small disclosure-row">{ui.transfer(lesson.transfer.length)}</summary>
              {lesson.transfer.map((item) => (
                <div key={item.id} style={{ marginTop: 10 }}>
                  <p className="reading" style={{ margin: 0 }}>{item.prompt}</p>
                  <p className="reading small muted" style={{ marginTop: 6 }}>{ui.why}: {item.whyItTransfers}</p>
                  <details className="authored-answer" style={{ marginTop: 6 }}>
                    <summary className="reading small disclosure-row">{ui.modelAnswer}</summary>
                    <p className="reading lesson-text small" style={{ marginTop: 6 }}>{item.answer}</p>
                    <ul className="reading small muted" style={{ marginTop: 6 }}>
                      {item.marking.map((criterion) => <li key={criterion}>{criterion}</li>)}
                    </ul>
                  </details>
                </div>
              ))}
            </details>
          )}
          {lesson.retrieval.length > 0 && (
            <details className="taught-more">
              <summary className="reading small disclosure-row">{ui.retrieval(lesson.retrieval.length)}</summary>
              <p className="reading small muted" style={{ marginTop: 8 }}>{ui.retrievalNote}</p>
              <ul className="reading" style={{ marginTop: 8 }}>
                {lesson.retrieval.map((item) => (
                  <li key={item.id} style={{ marginTop: 6 }}>
                    {item.prompt} <span className="tag">{whenLabel(item.when)}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      <section className="card soft" style={{ marginBottom: 18 }} aria-label={ui.about}>
        <h2 className="eyebrow">{ui.about}</h2>
        <p className="reading small muted" style={{ marginTop: 8 }}>
          {ui.version} {lesson.version} · {lessonStatusLabel(lesson.declaredStatus, language)} ·{" "}
          {lesson.reviews.length === 0 ? ui.noReviewVersion : ui.reviewCount(lesson.reviews.length)}{" "}
          · {lesson.learnerTesting.length === 0 ? ui.notTested : ui.learnerTesting(lesson.learnerTesting.length)}
        </p>
        <details style={{ marginTop: 6 }}>
          <summary className="reading small disclosure-row">{ui.provenance}</summary>
          <p className="reading small muted" style={{ marginTop: 6 }}>
            {ui.writtenBy} {lesson.authors.map((a) => `${a.author} (${authorMethodLabel(language, a.method)})`).join(", ")}.{" "}
            {lesson.provenance
              .filter((entry) => entry.basis !== "openmind-authored")
              .map((entry) => `${entry.attribution} ${ui.noText}`)
              .join(" ")}
          </p>
        </details>
      </section>
    </div>
  );
}
