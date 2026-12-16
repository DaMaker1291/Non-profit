// ─────────────────────────────────────────────────────────────────────────────
// THE CLASS TEST PACK (/class-test).
//
// A printable page and a printable PDF made from the same content (lib/class-test.ts):
//   · a pre-test and a post-test of the SAME 10 questions, in the same order and
//     wording both times, each out of 10;
//   · a mark scheme with the correct answer and 1 mark for each question;
//   · a one-page teacher sheet in plain English;
//   · the exact wording of a short email from sb.
//
// It claims no learning gain, no classroom use and no teacher review. The pack
// is ready and not yet run anywhere. The page has no form, no account, no API
// call and no storage. Nothing a pupil writes on the printed sheet is collected.
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PrintButton } from "@/components/print-button";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import {
  CLASS_TEST_EMAIL,
  CLASS_TEST_MARKING_RULES,
  CLASS_TEST_PDF,
  CLASS_TEST_QUESTIONS,
  CLASS_TEST_RETURN,
  CLASS_TEST_STATUS,
  CLASS_TEST_TEACHER_SHEET,
  CLASS_TEST_TOTAL_MARKS,
} from "@/lib/class-test";

export const metadata: Metadata = pageMetadata({
  title: "Class test pack: the same 10 questions before and after",
  description:
    "A printable pre-test and post-test of the same 10 questions on fractions, decimals, percentages, negatives and ratio, with a mark scheme and a one-page teacher sheet. Not yet tested with a class.",
  path: "/class-test",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Class test pack", path: "/class-test" },
]);

const SHEET_META = `Fractions, decimals, percentages, negatives and ratio · ${CLASS_TEST_QUESTIONS.length} questions · 1 mark each · Total: ${CLASS_TEST_TOTAL_MARKS} marks`;

function TestSheet({ kind, first = false }: { kind: "Pre-test" | "Post-test"; first?: boolean }) {
  const slug = kind.toLowerCase();
  return (
    <section
      id={slug}
      className={`class-test-sheet class-test-test-sheet${first ? " class-test-first" : ""}`}
      aria-labelledby={`sheet-${slug}`}
    >
      <header className="class-test-sheet-head">
        <p className="class-test-kicker">OpenMind class test pack · {CLASS_TEST_STATUS.notTestedLine}</p>
        <h2 id={`sheet-${slug}`}>{kind}</h2>
        <p className="class-test-meta">{SHEET_META}</p>
        <div className="class-test-instructions">
          <p>
            <strong>Answer all {CLASS_TEST_QUESTIONS.length} questions.</strong> Write your answers in the spaces. You
            do not need a calculator.
          </p>
          <p>
            <strong>Do not write your name on this sheet.</strong>
          </p>
          <p className="class-test-score">
            Score: <span className="class-test-score-blank" aria-hidden="true" /> out of {CLASS_TEST_TOTAL_MARKS}
          </p>
        </div>
      </header>
      <ol className="class-test-questions">
        {CLASS_TEST_QUESTIONS.map((question) => (
          <li key={question.number} className="class-test-question">
            <div className="class-test-question-text">
              <span className="class-test-qnum">{question.number}.</span> <span>{question.prompt}</span>
            </div>
            <div className="class-test-answer-lines" aria-hidden="true">
              <span />
              <span />
            </div>
          </li>
        ))}
      </ol>
      <p className="class-test-foot">OpenMind class test pack · {CLASS_TEST_STATUS.notTestedLine}</p>
    </section>
  );
}

export default function ClassTestPage() {
  return (
    <main className="page-shell class-test-page" style={{ maxWidth: 940 }} lang="en" dir="ltr">
      <JsonLd data={BREADCRUMB} />

      <header className="class-test-intro print-hide">
        <p className="eyebrow">Class test pack</p>
        <h1>One class test: the same 10 questions before and after</h1>
        <p className="lede">
          A printable pre-test and post-test for fractions, decimals, percentages, negatives and ratio, with a mark
          scheme and a one-page teacher sheet. Give about 20 minutes before the lessons and about 20 minutes after.
        </p>
        <div className="alert class-test-status" role="note">
          <p>
            <strong>{CLASS_TEST_STATUS.readyLine}</strong> {CLASS_TEST_STATUS.readyDetail} {CLASS_TEST_STATUS.noGainLine}
          </p>
          <p className="small">
            This is a small check of one class, not proof that the lessons caused any change. No class, teacher or
            learner has reviewed or tested this pack yet.
          </p>
        </div>
        <div className="class-test-actions">
          <a className="btn" href={CLASS_TEST_PDF.href} download={CLASS_TEST_PDF.downloadName}>
            Download the print pack (PDF, {CLASS_TEST_PDF.pages} pages) ↓
          </a>
          <PrintButton label="Print this page" />
          <Link className="btn ghost" href="/concepts">
            Free lessons →
          </Link>
        </div>
        <p className="small muted class-test-source">
          The PDF and this page use the same {CLASS_TEST_QUESTIONS.length} questions, mark scheme and teacher sheet.
          Topics: 2 fractions, 2 decimals, 2 percentages, 2 negatives, 2 ratio. Total: {CLASS_TEST_TOTAL_MARKS} marks.
        </p>
      </header>

      <nav className="class-test-nav print-hide" aria-label="On this page">
        <a href="#pre-test">Pre-test</a>
        <a href="#post-test">Post-test</a>
        <a href="#mark-scheme">Mark scheme</a>
        <a href="#teacher-sheet">Teacher sheet</a>
        <a href="#email">Email to a teacher</a>
      </nav>

      <TestSheet kind="Pre-test" first />

      <TestSheet kind="Post-test" />

      <section
        id="mark-scheme"
        className="class-test-sheet"
        aria-labelledby="sheet-mark-scheme"
      >
        <header className="class-test-sheet-head">
          <p className="class-test-kicker">OpenMind class test pack · Mark scheme</p>
          <h2 id="sheet-mark-scheme">Mark scheme</h2>
          <p className="class-test-meta">
            One mark per question · Total: {CLASS_TEST_TOTAL_MARKS} marks · Same mark scheme for the pre-test and the
            post-test
          </p>
        </header>
        <ul className="class-test-marking-rules">
          {CLASS_TEST_MARKING_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <table className="class-test-marks-table" role="table" aria-label="Mark scheme">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Question</th>
              <th scope="col" role="columnheader">Correct answer (accepted answers)</th>
              <th scope="col" role="columnheader">Marks</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {CLASS_TEST_QUESTIONS.map((question) => (
              <tr key={question.number} role="row">
                <th scope="row" role="rowheader">
                  {question.number}. <span className="class-test-topic">{question.topicLabel}</span>
                </th>
                <td role="cell">
                  <strong>{question.correctAnswer}</strong>
                  <span className="class-test-accept">Accept: {question.accept.join("; ")}</span>
                </td>
                <td role="cell">{question.marks} mark</td>
              </tr>
            ))}
            <tr className="class-test-total-row" role="row">
              <th scope="row" colSpan={2} role="rowheader">
                Total
              </th>
              <td role="cell">{CLASS_TEST_TOTAL_MARKS} marks</td>
            </tr>
          </tbody>
        </table>
        <p className="class-test-foot">
          OpenMind class test pack · {CLASS_TEST_STATUS.notTestedLine} · {CLASS_TEST_STATUS.noGainLine}
        </p>
      </section>

      <section
        id="teacher-sheet"
        className="class-test-sheet"
        aria-labelledby="sheet-teacher-sheet"
      >
        <header className="class-test-sheet-head">
          <p className="class-test-kicker">OpenMind class test pack · Teacher sheet</p>
          <h2 id="sheet-teacher-sheet">{CLASS_TEST_TEACHER_SHEET.title}</h2>
          <p className="class-test-meta">{CLASS_TEST_TEACHER_SHEET.meta}</p>
        </header>
        <p className="class-test-status-line">
          <strong>{CLASS_TEST_TEACHER_SHEET.status}</strong>
        </p>
        <h3>What this is</h3>
        <p>{CLASS_TEST_TEACHER_SHEET.whatThisIs}</p>
        <h3>What you need</h3>
        <ul className="class-test-plain-list">
          {CLASS_TEST_TEACHER_SHEET.need.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>What to do</h3>
        <ol className="class-test-steps">
          {CLASS_TEST_TEACHER_SHEET.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong> {step.body}
            </li>
          ))}
        </ol>
        <p className="class-test-return print-hide">
          <strong>Downloaded the pack from this website?</strong> There is no message to reply to. Send the marks by email to{" "}
          <a href={CLASS_TEST_RETURN.mailto}>{CLASS_TEST_RETURN.email}</a> or through{" "}
          <a href={CLASS_TEST_RETURN.url} target="_blank" rel="noopener noreferrer">{CLASS_TEST_RETURN.label}</a>.
        </p>
        <h3>No names needed</h3>
        <p>{CLASS_TEST_TEACHER_SHEET.noNames}</p>
        <p className="class-test-limits">{CLASS_TEST_TEACHER_SHEET.limits}</p>
      </section>

      <section id="email" className="class-test-sheet" aria-labelledby="sheet-email">
        <header className="class-test-sheet-head">
          <p className="class-test-kicker">OpenMind class test pack · Email to a teacher</p>
          <h2 id="sheet-email">Email to a teacher</h2>
          <p className="class-test-meta">Exact wording from sb · Short and polite · No deadline · The teacher can say no</p>
        </header>
        <p>
          This is the email sb sends to a teacher. Teachers do not need to send it. The subject and message below are
          the exact words, ready to use as they are.
        </p>
        <div className="class-test-email">
          <p className="class-test-email-line">
            <strong>Subject:</strong> {CLASS_TEST_EMAIL.subject}
          </p>
          <p className="class-test-email-body">{CLASS_TEST_EMAIL.body}</p>
        </div>
        <p className="class-test-foot">
          OpenMind class test pack · {CLASS_TEST_STATUS.notTestedLine} · {CLASS_TEST_STATUS.noGainLine}
        </p>
      </section>

      <footer className="class-test-end print-hide">
        <p className="small muted">
          Every word on the printed pack comes from the same content as this page. It has not been run in a classroom
          yet. If something does not work,{" "}
          <a href={CLASS_TEST_RETURN.mailto}>email sb at {CLASS_TEST_RETURN.email}</a>.
        </p>
        <p className="small">
          <Link href="/catalogue">Honest catalogue</Link> · <Link href="/for-teachers">For teachers</Link> ·{" "}
          <Link href="/concepts">Read the free lessons →</Link>
        </p>
      </footer>
    </main>
  );
}
