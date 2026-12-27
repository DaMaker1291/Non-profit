// ─────────────────────────────────────────────────────────────────────────────
// THE HONEST CATALOGUE (/catalogue).
//
// One public page that tells the truth about every lesson page, every exam
// mapping and every language set, with no overclaiming. It is a server
// component with no client JavaScript and no images, so it stays light on a
// weak phone. Every count is measured in lib/catalogue.ts from the real
// registries and files; nothing on this page is typed in by hand.
//
// WHAT IT MUST NEVER SAY: that any lesson has been reviewed or tested, that any
// language is ready or checked by a native speaker, or that a mapping has a
// source where none is recorded. "not sourced" is a complete answer.
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import {
  CATALOGUE_LANGUAGES,
  CATALOGUE_LANGUAGE_TOTALS,
  CATALOGUE_LESSON_TOTALS,
  CATALOGUE_MAPPINGS,
  CATALOGUE_SUBJECTS,
  lessonStatement,
  type CatalogueLesson,
} from "@/lib/catalogue";
import { LESSON_AUDIO_CONFIG } from "@/lib/lesson-audio-config";

export const metadata: Metadata = pageMetadata({
  title: "Catalogue: what OpenMind has and what is not proven",
  description:
    "Every OpenMind lesson page, all 92 exam mappings, the status of 11 machine-draft languages, and what is not proven.",
  path: "/catalogue",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Catalogue", path: "/catalogue" },
]);

const ALL_LESSONS: readonly CatalogueLesson[] = CATALOGUE_SUBJECTS.flatMap((subject) => subject.lessons);
const INCOMPLETE_LESSONS = ALL_LESSONS.filter((lesson) => lesson.kind === "incomplete");
const ENGLISH_LANGUAGE = CATALOGUE_LANGUAGES.find((language) => language.isEnglish)!;
const DRAFT_LANGUAGES = CATALOGUE_LANGUAGES.filter((language) => !language.isEnglish);
const DRAFT_COUNTS = [...new Set(CATALOGUE_LANGUAGE_TOTALS.draftLessonsPerLanguage)];
const TOTAL_LESSONS = CATALOGUE_LESSON_TOTALS.pages;

export default function CataloguePage() {
  return (
    <main className="page-shell catalogue-page" style={{ maxWidth: 940 }} lang="en" dir="ltr">
      <JsonLd data={BREADCRUMB} />

      <header className="catalogue-head">
        <p className="eyebrow">Public catalogue</p>
        <h1>What OpenMind has, and what it has not proved</h1>
        <p className="lede">
          A plain list of every lesson page, every exam mapping and every language set, with the
          limits of what anyone has checked.
        </p>
        <p className="small" style={{ margin: "0 0 12px", maxWidth: "72ch" }}>
          <strong>What this is for.</strong> Use it to choose a lesson, check an exam-mapping claim,
          or see whether a language has been reviewed before you depend on it.
        </p>
        <p>
          <Link className="btn" href="/concepts">
            Read the free lessons, no account →
          </Link>
        </p>
      </header>

      <nav className="catalogue-nav" aria-label="On this page">
        <a href="#not-proven">What is not proven</a>
        <a href="#lessons">Lessons ({TOTAL_LESSONS})</a>
        <a href="#exam-mappings">Exam mappings ({CATALOGUE_MAPPINGS.total})</a>
        <a href="#languages">Languages ({CATALOGUE_LANGUAGES.length})</a>
        <Link href="/class-test">Class test pack</Link>
      </nav>

      <section id="not-proven" className="alert catalogue-limits" aria-labelledby="not-proven-heading">
        <h2 className="h2" id="not-proven-heading">What is not proven</h2>
        <ul>
          <li>No teacher has reviewed the lessons.</li>
          <li>No learner trial has been run.</li>
          <li>No human has listened to the audio.</li>
          <li>No learning gain is claimed until one teacher and one class are tested before and after.</li>
        </ul>
        <p className="small" style={{ margin: "8px 0 0" }}>
          None of the lesson pages has a named teacher review or a learner-testing record. None of the
          translated drafts has a named reviewer.
        </p>
      </section>

      <section className="card flat catalogue-class-test" aria-labelledby="catalogue-class-test-heading">
        <h2 className="h2" id="catalogue-class-test-heading">
          Class test pack
        </h2>
        <p>
          A printable pre-test and post-test of the same 10 questions, with a mark scheme and a
          one-page teacher sheet. Topics: fractions, decimals, percentages, negatives and ratio.
        </p>
        <p className="small">
          <strong>The test is ready and not yet run anywhere.</strong> No class has used it yet. No
          learning gain is claimed.
        </p>
        <p>
          <Link className="btn secondary" href="/class-test">
            Open the class test pack →
          </Link>
        </p>
      </section>

      {/* ── 1. LESSONS ─────────────────────────────────────────────────────── */}
      <section id="lessons" className="section-block catalogue-section" aria-labelledby="lessons-heading">
        <h2 className="section" id="lessons-heading">
          Lessons: {TOTAL_LESSONS} pages
        </h2>
        <div className="catalogue-facts">
          <p>
            A <strong>full lesson</strong> has authored text, a drawn figure, piper audio and at least
            three marked checks. <strong>{CATALOGUE_LESSON_TOTALS.full} of {TOTAL_LESSONS}</strong>{" "}
            lesson pages are full lessons. <strong>{CATALOGUE_LESSON_TOTALS.coverage}</strong> are
            coverage pages.{" "}
            {INCOMPLETE_LESSONS.length === 0
              ? "No page falls short of the full-lesson test."
              : `${INCOMPLETE_LESSONS.length} ${INCOMPLETE_LESSONS.length === 1 ? "page falls" : "pages fall"} short of the full-lesson test:`}
          </p>
          {INCOMPLETE_LESSONS.length > 0 && (
            <ul className="small catalogue-incomplete-list">
              {INCOMPLETE_LESSONS.map((lesson) => (
                <li key={lesson.conceptId}>
                  <Link href={lesson.href}>{lesson.title}</Link> — {lessonStatement(lesson)}
                </li>
              ))}
            </ul>
          )}
          <p className="small">
            <strong>Marked checks.</strong> The {TOTAL_LESSONS} lesson pages hold{" "}
            {CATALOGUE_LESSON_TOTALS.checks} marked-check items. {CATALOGUE_LESSON_TOTALS.serverMarkedChecks}{" "}
            are marked by the server; {CATALOGUE_LESSON_TOTALS.selfCheckedChecks} are written answers
            that the learner checks against published criteria.{" "}
            {CATALOGUE_LESSON_TOTALS.lessonsWithServerMarked} of {TOTAL_LESSONS} pages have at least
            one server-marked item.
          </p>
          <p className="small">
            <strong>Audio and figures.</strong> All {TOTAL_LESSONS} pages have piper audio:{" "}
            {CATALOGUE_LESSON_TOTALS.audioClips} clips (engine: {LESSON_AUDIO_CONFIG.engine}; voice:{" "}
            {LESSON_AUDIO_CONFIG.piperModel.replace(/^.*\//, "").replace(/\.onnx$/, "")}). All{" "}
            {CATALOGUE_LESSON_TOTALS.lessonsWithFigure} pages draw a figure ({CATALOGUE_LESSON_TOTALS.figureInPlan}{" "}
            in the lesson plan, {CATALOGUE_LESSON_TOTALS.figureInLesson} as a lesson figure block,{" "}
            {CATALOGUE_LESSON_TOTALS.figureInFrames} as a frame drawing; these overlap). No human has
            listened to the audio.
          </p>
        </div>

        {CATALOGUE_SUBJECTS.map((subject) => (
          <section key={subject.id} className="catalogue-subject" aria-labelledby={`subject-${subject.id}`}>
            <h3 id={`subject-${subject.id}`}>
              {subject.label} <span className="catalogue-count">({subject.count})</span>
            </h3>
            <ul className="list-plain catalogue-lesson-list">
              {subject.lessons.map((lesson) => (
                <li key={lesson.conceptId}>
                  <Link href={lesson.href}>{lesson.title}</Link>
                  <span className="catalogue-note"> — {lessonStatement(lesson)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      {/* ── 2. EXAM MAPPINGS ───────────────────────────────────────────────── */}
      <section id="exam-mappings" className="section-block catalogue-section" aria-labelledby="exam-mappings-heading">
        <h2 className="section" id="exam-mappings-heading">
          Exam mappings: {CATALOGUE_MAPPINGS.total} courses
        </h2>
        <p className="catalogue-lede">
          {CATALOGUE_MAPPINGS.sourced.length} of {CATALOGUE_MAPPINGS.total} courses have a recorded
          concept mapping with a real source. <strong>{CATALOGUE_MAPPINGS.notSourced.length}</strong>{" "}
          say <strong>not sourced</strong>. {CATALOGUE_MAPPINGS.reviewed} mappings have been reviewed
          by a person. A mapping places OpenMind concepts under a named syllabus heading; it is not
          an official endorsement and it does not mean the course is covered in depth.
        </p>

        <h3>Sourced mappings ({CATALOGUE_MAPPINGS.sourced.length})</h3>
        <ul className="list-plain">
          {CATALOGUE_MAPPINGS.sourced.map((mapping) => {
            const source = mapping.source!;
            return (
              <li key={mapping.specId} className="card flat catalogue-source-card">
                <p>
                  <strong>{mapping.course}</strong>{" "}
                  <span className="muted small">
                    · {mapping.board}, {mapping.country}
                  </span>
                </p>
                <p className="small">
                  <strong>Source:</strong>{" "}
                  <a href={source.url} rel="noopener noreferrer">
                    {source.title}
                  </a>
                  . {source.publisher}, {source.published}.
                </p>
                <p className="small muted catalogue-url">{source.url}</p>
                {source.note && <p className="small muted">{source.note}</p>}
                <p className="small">
                  {mapping.subject}: {mapping.conceptsMapped} concepts mapped.{" "}
                  {mapping.reviewed
                    ? "Reviewed by a named person."
                    : "Not reviewed by a person."}
                </p>
                {mapping.reviewerNote && <p className="small muted">{mapping.reviewerNote}</p>}
              </li>
            );
          })}
        </ul>

        <h3>Not sourced ({CATALOGUE_MAPPINGS.notSourced.length})</h3>
        <p className="small muted" style={{ maxWidth: "74ch" }}>
          No real source is recorded for these courses yet. This does not mean the course has no
          syllabus. It means OpenMind has not cited one for a mapping, so no mapping claim is made.
        </p>
        <ul className="list-plain catalogue-course-list">
          {CATALOGUE_MAPPINGS.notSourced.map((mapping) => (
            <li key={mapping.specId}>
              {mapping.course}{" "}
              <span className="muted">
                · {mapping.board}, {mapping.country}
              </span>{" "}
              — <strong>Not sourced.</strong>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 3. LANGUAGES ───────────────────────────────────────────────────── */}
      <section id="languages" className="section-block catalogue-section" aria-labelledby="languages-heading">
        <h2 className="section" id="languages-heading">
          Languages: {CATALOGUE_LANGUAGES.length} sets
        </h2>
        <p className="catalogue-lede">
          English is the reference set: {ENGLISH_LANGUAGE.lessonCount} lessons. The other{" "}
          {CATALOGUE_LANGUAGE_TOTALS.translatedCount} languages have machine drafts of{" "}
          {DRAFT_COUNTS.length === 1 ? DRAFT_COUNTS[0] : DRAFT_COUNTS.join(", ")} lessons each, not
          all {TOTAL_LESSONS}. Every draft set is a <strong>machine draft awaiting review by a
          native-speaking teacher</strong>. No reviewer is named on any draft.
        </p>

        <article className="catalogue-language" aria-labelledby="lang-en">
          <h3 id="lang-en">
            English <span className="catalogue-count">— {ENGLISH_LANGUAGE.lessonCount} lessons</span>
          </h3>
          <p className="small">
            Reference set, authored in English. No teacher has reviewed these lessons. These{" "}
            {ENGLISH_LANGUAGE.lessonCount} lesson pages are in English.
          </p>
          <p className="small">
            <Link href={ENGLISH_LANGUAGE.sampleHref}>Open a sample lesson →</Link>
          </p>
        </article>

        {DRAFT_LANGUAGES.map((language) => (
          <article key={language.code} className="catalogue-language" aria-labelledby={`lang-${language.code}`}>
            <h3 id={`lang-${language.code}`}>
              {language.name}{" "}
              <span className="catalogue-count">
                <span lang={language.code}>{language.nativeName}</span> — {language.lessonCount} draft
                lessons
              </span>
            </h3>
            <p className="small">
              <strong>
                Machine draft, awaiting review by a native {language.name}-speaking teacher.
              </strong>{" "}
              {language.lessonCount} of {ENGLISH_LANGUAGE.lessonCount} lessons are drafted; the other{" "}
              {ENGLISH_LANGUAGE.lessonCount - language.lessonCount} have no {language.name} draft.{" "}
              {language.namedReviewers === 0
                ? "No reviewer is named."
                : `${language.namedReviewers} reviewer record(s) are named.`}
            </p>
            <p className="small">
              <Link href={language.sampleHref}>Open a {language.name} draft lesson →</Link>
            </p>
            <details className="catalogue-terms">
              <summary>
                Terms still marked for confirmation in {language.name} ({language.terms.length})
              </summary>
              <p className="small muted" style={{ margin: "4px 0 6px" }}>
                From <span className="mono">{language.report}</span>: {language.basis}
              </p>
              <ul className="catalogue-term-list" dir="auto">
                {language.terms.map((term, index) => (
                  <li key={index}>{term}</li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </section>

      <footer className="catalogue-end">
        <p className="small muted">
          Every count on this page is measured from the lesson files, assessment items, audio frames,
          specification list and language reports when the site is built. If a count or a source is
          wrong, <Link href="/help">tell us</Link>.
        </p>
        <p className="small">
          <Link href="/concepts">Read the free lessons, no account →</Link>
        </p>
      </footer>
    </main>
  );
}
