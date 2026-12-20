import type { TeacherGuide } from "@/lib/teacher-guide";
import { TEACHER_GUIDE_LABELS_EN, type TeacherGuideLabels } from "@/lib/print-labels";
import {
  RESOURCE_TYPE_LABEL,
  type LessonResourceSet,
} from "@/lib/resource-set";

/** The teacher's run sheet. Contains prompts and teaching notes, but no
 *  assessment model answers: those stay in the separate authenticated key.
 *
 * The optional resource set is the same record the digital lesson renders. A
 * teacher who prints the guide should not have to go back online to find the
 * second explanation, the research note or the official curriculum heading the
 * lesson was planned against. */
export function TeacherGuideSheet({
  guide,
  resources,
  labels = TEACHER_GUIDE_LABELS_EN,
  subjectName,
}: {
  guide: TeacherGuide;
  resources?: LessonResourceSet;
  labels?: TeacherGuideLabels;
  subjectName?: string;
}) {
  const L = labels;
  return (
    <div className="print-sheet teacher-guide">
      <header className="print-header">
        <p className="print-kicker">{L.kicker}</p>
        <h1>{guide.title}</h1>
        <p className="print-meta">
          {subjectName ?? guide.subject} · {guide.curriculum.reference} · {guide.curriculum.level} · {L.versionWord} {guide.version} · {L.reviewStatePrefix}{L.reviewLabel(guide.review)}
        </p>
        <p className="guide-context">
          <strong>{L.classroomConditionPrefix} {guide.context.label}.</strong> {guide.context.summary}
        </p>
      </header>

      <section>
        <h2>{L.overviewHeading}</h2>
        <ul>{guide.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        <p className="print-small">{guide.context.assumptions.join(" ")}</p>
      </section>

      <section>
        <h2>{L.beforeLessonHeading}</h2>
        <ul>{guide.preparation.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </section>

      <section>
        <h2>{L.boardPlanHeading}</h2>
        <ul>{guide.boardWork.map((b, i) => <li key={i}>{b}</li>)}</ul>
      </section>

      <section>
        <h2>{L.runHeading}</h2>
        <p className="print-small">{L.runNote}</p>
        <table className="guide-table">
          <thead><tr><th>{L.minHeading}</th><th>{L.stepHeading}</th><th>{L.teacherDoesHeading}</th></tr></thead>
          <tbody>
            {guide.sequence.map((s, i) => (
              <tr key={i}><td>{s.minutes}</td><td><strong>{L.stepLabel(s.step)}</strong></td><td>{s.detail}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>{L.groupsHeading}</h2>
        <p className="print-small">{guide.groupNote}</p>
        <table className="guide-table guide-groups">
          <thead><tr><th>{L.groupHeading}</th><th>{L.focusHeading}</th><th>{L.taskHeading}</th><th>{L.checkHeading}</th></tr></thead>
          <tbody>
            {guide.groups.map((g) => (
              <tr key={g.level}><td><strong>{L.groupLevelLabel ? L.groupLevelLabel(g.level) : g.level}</strong></td><td>{g.focus}</td><td>{g.task}</td><td>{g.check}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      {guide.priorKnowledge.length > 0 ? (
        <section>
          <h2>{L.priorHeading}</h2>
          {guide.priorKnowledge.map((q, i) => (
            <article key={i} className="print-item print-break-avoid">
              <p><strong>{L.askPrefix}</strong> {q.question}</p>
              <p className="print-small"><strong>{L.expectedAnswerPrefix}</strong> {q.answer}</p>
            </article>
          ))}
        </section>
      ) : null}

      <section>
        <h2>{L.explanationHeading}</h2>
        {guide.explanation.map((e, i) => (
          <div key={i} className="print-block print-break-avoid">
            <h3>{e.heading}</h3>
            {e.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
          </div>
        ))}
      </section>

      {guide.workedExample ? (
        <section>
          <h2>{L.workedHeading}</h2>
          <p><strong>{guide.workedExample.prompt}</strong></p>
          <ol className="print-steps">
            {guide.workedExample.steps.map((s, i) => (
              <li key={i}><strong>{s.move}</strong><br /><span className="print-small">{L.whyPrefix} {s.why}</span></li>
            ))}
          </ol>
          <p className="print-answer-line"><strong>{L.answerPrefix}</strong> {guide.workedExample.answer}</p>
        </section>
      ) : null}

      {guide.misconceptions.length > 0 ? (
        <section>
          <h2>{L.listenHeading}</h2>
          {guide.misconceptions.map((m, i) => (
            <article key={i} className="print-item print-break-avoid">
              <p><strong>{L.wrongBeliefPrefix}</strong> {m.belief}</p>
              <p><strong>{L.whyFailsPrefix}</strong> {m.whyItFails}</p>
              <p><strong>{L.sayInsteadPrefix}</strong> {m.correction}</p>
              <p className="print-small">{L.wrongWord}: {m.contrast.wrong} · {L.rightWord}: {m.contrast.right}</p>
            </article>
          ))}
        </section>
      ) : null}

      {guide.guidedPractice.length > 0 ? (
        <section>
          <h2>{L.guidedHeading}</h2>
          {guide.guidedPractice.map((g, i) => (
            <article key={i} className="print-item print-break-avoid">
              <p><strong>{g.prompt}</strong></p>
              <p className="print-small"><strong>{L.hintPrefix}</strong> {g.hint}</p>
              <p className="print-small"><strong>{L.expectedAnswerPrefix}</strong> {g.answer}</p>
            </article>
          ))}
        </section>
      ) : null}

      <section>
        <h2>{L.assessmentHeading(guide.assessmentTotal, L.marksWord)}</h2>
        <p className="print-small">{L.assessmentNote}</p>
        <ol>
          {guide.assessment.map((a, i) => (
            <li key={i}>
              {a.prompt} <span className="print-small">{L.markSuffix(a.marks)}</span>
            </li>
          ))}
        </ol>
      </section>

      {guide.exitTicket ? (
        <section className="print-break-avoid">
          <h2>{L.exitTicketHeading}</h2>
          <p><strong>{guide.exitTicket.prompt}</strong></p>
          <p className="print-small">{guide.exitTicket.why}</p>
        </section>
      ) : null}

      {guide.followUp.length > 0 ? (
        <section>
          <h2>{L.followUpHeading(guide.followUp.length)}</h2>
          <ul>{guide.followUp.map((f, i) => <li key={i}>{f.prompt} <span className="print-small">{L.whenLabel(f.when)}</span></li>)}</ul>
        </section>
      ) : null}

      {guide.summary.length > 0 ? (
        <section className="print-break-avoid">
          <h2>{L.closeLessonHeading}</h2>
          <ul>{guide.summary.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </section>
      ) : null}

      {resources ? (
        <section>
          <h2>{L.resourcesHeading}</h2>
          <p className="print-small">{L.resourcesIntro}</p>
          {L.showSourceNotes === false ? <p className="print-small">{L.externalSourceNote}</p> : null}
          {L.showSourceNotes !== false && resources.researchNote ? (
            <div className="print-block print-break-avoid">
              <h3>{L.whyTeachHeading}</h3>
              <p>{resources.researchNote.decision}</p>
              <p className="print-small">
                {L.researchNotePrefix} {resources.researchNote.educatorReview === "reviewed" ? L.reviewedText : L.notReviewedText}.
                {" "}{L.nextResearchStepPrefix} {resources.researchNote.nextStep}
              </p>
            </div>
          ) : null}
          {(() => {
            const listed = resources.resources.filter(
              (resource) => resource.external || resource.origin === "openmind-assessment",
            );
            if (listed.length === 0) return null;
            return (
              <table className="guide-table">
                <thead>
                  <tr><th>{L.typeHeading}</th><th>{L.resourceHeading}</th><th>{L.showSourceNotes === false ? L.publisherHeading : L.publisherRightsHeading}</th><th>{L.sourceHeading}</th></tr>
                </thead>
                <tbody>
                  {listed.map((resource) => (
                    <tr key={resource.id}>
                      <td>{L.resourceTypeLabel ? L.resourceTypeLabel(resource.type) : RESOURCE_TYPE_LABEL[resource.type]}</td>
                      <td>
                        <strong>{resource.title}</strong>
                        {L.showSourceNotes !== false ? <><br /><span className="print-small">{resource.description}</span></> : null}
                      </td>
                      <td>
                        {resource.publisher}
                        {L.showSourceNotes !== false ? <><br /><span className="print-small">{resource.rights.permissions} · {resource.rights.licence}</span></> : null}
                      </td>
                      <td>
                        <span className="print-small" style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}>
                          {resource.url}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          })()}
          {L.showSourceNotes !== false && resources.gaps.length > 0 ? (
            <div className="print-block print-break-avoid">
              <h3>{L.notRecordedHeading}</h3>
              <ul className="print-small">{resources.gaps.map((gap) => <li key={gap}>{gap}</li>)}</ul>
              <p className="print-small">{L.notRecordedNote}</p>
            </div>
          ) : null}
        </section>
      ) : null}

      <footer className="print-footer">
        <p>{L.footerGenerated}</p>
        <p className="print-small">{guide.evidenceNote}</p>
      </footer>
    </div>
  );
}
