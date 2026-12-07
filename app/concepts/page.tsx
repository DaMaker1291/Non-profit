import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { publicLessons, publicLessonsFor } from "@/lib/public-lessons";
import { BEGINNER_PATHWAY } from "@/lib/beginner-pathway";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { gradableAssessmentRefs } from "@/lib/lesson-assessment";
import ResumeLearning from "@/components/resume-learning";
import { SUBJECT_IDS, subjectLabel } from "@/lib/subjects";

/**
 * THE PUBLIC LESSON INDEX — every authored lesson, as a path.
 *
 * It used to list only the 24 concepts with an authored PLAN, in alphabetical
 * order, with no search and no starting point. The teaching existed for all 136
 * concepts, but a learner with no account and no course could reach 112 of them
 * only as a challenge question. This hub is now the front door to the whole
 * authored curriculum: all 136 lessons, in genome (teaching) order, searchable
 * by topic or subject, with the first idea of each subject one click away.
 *
 * The search is a plain GET form, not a client autocomplete. It works with
 * JavaScript disabled, it survives a shared link, and the result is a real page
 * a crawler can index — which matters because this is the page that answers
 * "how do I learn fractions?" for someone who has never signed up.
 */



export const metadata: Metadata = pageMetadata({
  title: "Free lessons, concept by concept",
  description:
    "Every authored OpenMind lesson, in teaching order: the idea explained from a concrete example, guided practice, a worked assessment and the wrong moves that cost marks. Free, no account needed to read.",
  path: "/concepts",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Lessons", path: "/concepts" },
]);

type Query = { q?: string | string[]; subject?: string | string[] };

function one(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export default async function ConceptsHubPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const q = one(query.q).trim();
  const subjectParam = one(query.subject);
  const selectedSubject = (SUBJECT_IDS as readonly string[]).includes(subjectParam) ? subjectParam : "";
  const needle = q.toLowerCase();

  const lessons = publicLessons();
  const filtered = lessons.filter((lesson) => {
    if (selectedSubject && lesson.subject !== selectedSubject) return false;
    if (!needle) return true;
    return `${lesson.title} ${lesson.blurb} ${lesson.id} ${subjectLabel(lesson.subject)}`
      .toLowerCase()
      .includes(needle);
  });

  const bySubject = SUBJECT_IDS.map((subject) => ({
    subject,
    lessons: filtered.filter((lesson) => lesson.subject === subject),
    first: publicLessonsFor(subject)[0] ?? null,
  })).filter((group) => group.lessons.length > 0);

  // The device-local resume strip names real lessons from the sequenced route,
  // never a second "recommended" order. The pathway data is checked against the
  // authored set by scripts/public-learning-check.mjs.
  const pathSteps = BEGINNER_PATHWAY.steps.flatMap((step) => {
    const concept = getConcept(step.conceptId);
    const lesson = concept ? authoredLessonFor(concept.id) : null;
    return concept ? [{
      conceptId: concept.id,
      title: concept.title,
      assessmentItems: lesson ? gradableAssessmentRefs(lesson) : [],
    }] : [];
  });

  return (
    <main className="page-shell" style={{ maxWidth: 980 }} lang="en" dir="ltr">
      <JsonLd data={BREADCRUMB} />
      <p className="eyebrow">Free lessons</p>
      <h1>Learn the first ideas, from the very beginning</h1>
      <p className="lede" style={{ maxWidth: 760 }}>
        Every lesson below is a complete authored lesson: the idea explained from a concrete
        situation, guided practice with feedback, an independent assessment, and the wrong moves
        that cost marks. Read without an account. Graded assessment items are marked by the
        server against a private device profile, or against your account when you are signed in;
        constructed responses are checked against their criteria and are not auto-scored.
      </p>

      <div className="actions" style={{ marginTop: 14 }}>
        <Link className="btn" href="/start">New here? Start from the beginning →</Link>
        <Link className="btn ghost" href="#lesson-library">Browse all {lessons.length} lessons</Link>
      </div>

      <div style={{ marginTop: 18 }}>
        <ResumeLearning steps={pathSteps} />
      </div>

      <h2 id="lesson-library" className="visually-small" style={{ marginTop: 28, fontSize: "1.05rem" }}>
        Lesson library
      </h2>
      <p className="small muted" style={{ marginTop: -2 }}>
        Teaching order, not alphabetical. Every lesson is authored in full; the sequence is a
        route, not a requirement. None has been educator-reviewed, learner-tested or
        outcome-validated yet.
      </p>

      <form className="concept-search" action="/concepts" method="get" role="search">
        <label className="field" htmlFor="concept-search-q">
          <span>Find a topic</span>
          <input
            id="concept-search-q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="fractions, forces, cells, quadratics…"
            autoComplete="off"
          />
        </label>
        <label className="field" htmlFor="concept-search-subject">
          <span>Subject</span>
          <select id="concept-search-subject" name="subject" defaultValue={selectedSubject}>
            <option value="">All subjects</option>
            {SUBJECT_IDS.map((subject) => (
              <option key={subject} value={subject}>{subjectLabel(subject)}</option>
            ))}
          </select>
        </label>
        <div className="concept-search-actions">
          <button className="btn" type="submit">Search lessons</button>
          {(q || selectedSubject) && <Link className="btn ghost" href="/concepts">Clear</Link>}
        </div>
      </form>

      <p className="small muted" role="status" aria-live="polite" style={{ marginTop: 10 }}>
        {filtered.length} of {lessons.length} lessons
        {q ? ` matching “${q}”` : ""}
        {selectedSubject ? ` in ${subjectLabel(selectedSubject)}` : ""}.
        {" "}Teaching order, not alphabetical.
      </p>

      {!q && !selectedSubject && (
        <section aria-labelledby="start-zero" style={{ marginTop: 24 }}>
          <h2 className="eyebrow" id="start-zero">Or start with one subject</h2>
          <p className="small muted" style={{ marginTop: -4 }}>
            The beginner route above is the recommended first door. If you already know which
            subject you want, these are its first ideas. The lessons are written in English; the
            interface is available in 15 languages.
          </p>
          <div className="grid cols2">
            {SUBJECT_IDS.map((subject) => {
              const first = publicLessonsFor(subject)[0];
              if (!first) return null;
              return (
                <Link key={subject} href={`/concepts/${first.id}`} className="card feature-card">
                  <b>{subjectLabel(subject)}</b>
                  <span className="blurb">Start with {first.title} — {first.blurb}</span>
                  <span className="go">Open the first lesson →</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {filtered.length === 0 ? (
        <section className="card soft" style={{ marginTop: 24 }}>
          <p style={{ margin: 0 }}>
            <strong>No lesson matches that search.</strong> Try a shorter word, or browse a subject.
          </p>
          <div className="actions" style={{ marginTop: 10 }}>
            <Link className="btn ghost" href="/concepts">All lessons</Link>
            <Link className="btn ghost" href="/solve">Ask about a question</Link>
            <Link className="btn ghost" href="/subjects">Other open courses</Link>
          </div>
        </section>
      ) : (
        bySubject.map(({ subject, lessons: rows, first }) => (
          <section key={subject} id={subject} style={{ marginTop: 30 }}>
            <div className="concept-subject-head">
              <h2>{subjectLabel(subject)}</h2>
              {first && (
                <Link className="small" href={`/concepts/${first.id}`}>
                  Start with {first.title} →
                </Link>
              )}
            </div>
            <ol className="lesson-list" style={{ listStyle: "decimal", paddingInlineStart: "1.5em", listStylePosition: "inside" }}>
              {rows.map((lesson) => (
                <li key={lesson.id}>
                  <Link href={`/concepts/${lesson.id}`}>{lesson.title}</Link>
                  <span className="small muted"> · {lesson.blurb}</span>
                </li>
              ))}
            </ol>
          </section>
        ))
      )}

      <p className="small muted" style={{ marginTop: 30 }}>
        Want a question instead of a lesson? Every concept also has a{" "}
        <Link href="/solve">free practice question</Link> that needs no account, and the{" "}
        <Link href="/print">printable worksheets</Link> carry the same teaching onto paper.
        {" "}For subjects outside this curriculum, see the <Link href="/subjects">open-course routes</Link>.
      </p>
    </main>
  );
}
