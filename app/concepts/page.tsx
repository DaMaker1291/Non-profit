import "@/lib/i18n"; // server: register every language dictionary
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { publicLessons } from "@/lib/public-lessons";
import { BEGINNER_PATHWAY } from "@/lib/beginner-pathway";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { gradableAssessmentRefs } from "@/lib/lesson-assessment";
import ResumeLearning from "@/components/resume-learning";
import { SUBJECT_IDS, subjectLabel } from "@/lib/subjects";
import { lessonMatches, lessonSearchFields, lessonSearchHref } from "@/lib/lesson-search";
import { translator } from "@/lib/i18n";
import { lessonUi } from "@/lib/lesson-ui-i18n";

/**
 * THE PUBLIC LESSON INDEX — every authored lesson, as a path.
 *
 * It used to list only the 24 concepts with an authored PLAN, in alphabetical
 * order, with no search and no starting point. The teaching existed for all 136
 * concepts, but a learner with no account and no course could reach 112 of them
 * only as a challenge question. This hub is now the front door to the whole
 * authored curriculum: all 136 lessons, in genome (teaching) order, with a
 * finder that searches title, blurb, id or subject, a compact eight-lesson
 * preview per subject, and a full-list link for every subject.
 *
 * The search is a plain GET form, not a client autocomplete. It works with
 * JavaScript disabled, it survives a shared link, and the result is a real page
 * a crawler can index — which matters because this is the page that answers
 * "how do I learn fractions?" for someone who has never signed up.
 */

export const metadata: Metadata = pageMetadata({
  title: "Free lessons, topic by topic",
  description:
    "Every authored OpenMind lesson, in teaching order: the idea explained from a concrete example, guided practice, a worked assessment and the wrong moves that cost marks. Free, no account needed to read.",
  path: "/concepts",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Lessons", path: "/concepts" },
]);

const PREVIEW_PER_SUBJECT = 8;

type Query = { q?: string | string[]; subject?: string | string[]; lang?: string | string[] };

function one(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export default async function ConceptsHubPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const q = one(query.q).trim();
  const subjectParam = one(query.subject);
  const selectedSubject = (SUBJECT_IDS as readonly string[]).includes(subjectParam) ? subjectParam : "";
  // The topbar carries the interface language into a search made in that
  // language. Unknown codes fall back through the translator's English chain,
  // so this is a search hint rather than a trusted localization switch.
  const searchLang = one(query.lang) || "en";
  const localize = translator(searchLang);
  const preview = !q && !selectedSubject;

  const lessons = publicLessons();
  const mathsTopics = lessons.filter((lesson) => lesson.subject === "maths").length;
  const chemistryTopics = lessons.filter((lesson) => lesson.subject === "chemistry").length;
  type LessonRow = (typeof lessons)[number];
  // One pass groups the matches by subject. The chips count what the query
  // finds, and the results show either the chosen subject or every match from
  // the same list, so a count and the lessons under it cannot disagree.
  const matched = new Map<string, LessonRow[]>();
  for (const lesson of lessons) {
    if (!lessonMatches(lessonSearchFields(lesson, searchLang, localize), q)) continue;
    const rows = matched.get(lesson.subject);
    if (rows) rows.push(lesson);
    else matched.set(lesson.subject, [lesson]);
  }
  const subjectCounts = Object.fromEntries(
    SUBJECT_IDS.map((subject) => [subject, matched.get(subject)?.length ?? 0]),
  ) as Record<string, number>;
  const matchingCount = SUBJECT_IDS.reduce((total, subject) => total + subjectCounts[subject], 0);
  const bySubject = SUBJECT_IDS
    .filter((subject) => !selectedSubject || subject === selectedSubject)
    .map((subject) => ({ subject, lessons: matched.get(subject) ?? [] }))
    .filter((group) => group.lessons.length > 0);
  const filteredCount = bySubject.reduce((total, group) => total + group.lessons.length, 0);
  const previewCount = bySubject.reduce(
    (total, group) => total + Math.min(group.lessons.length, PREVIEW_PER_SUBJECT), 0,
  );

  const filterHref = (subject: string) =>
    lessonSearchHref({ q, subject, lang: searchLang, keepResults: Boolean(selectedSubject || q) });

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
      <h1>Find a lesson</h1>
      <p className="lede" style={{ maxWidth: 760 }}>
        {lessons.length} free lessons, in teaching order. Search a topic, or choose the subject
        you are studying.
      </p>
      <p className="small muted swahili-draft-note" style={{ margin: "0 0 10px" }}>
        <span lang="sw">{lessonUi("en").draftNoticeSw}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeEn}</span>
        <br />
        <span lang="fr">{lessonUi("en").draftNoticeFr}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeFrEn}</span>
        <br />
        <span lang="pt">{lessonUi("en").draftNoticePt}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticePtEn}</span>
        <br />
        <span lang="es">{lessonUi("en").draftNoticeEs}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeEsEn}</span>
        <br />
        <span lang="ar">{lessonUi("en").draftNoticeAr}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeArEn}</span>
        <br />
        <span lang="hi">{lessonUi("en").draftNoticeHi}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeHiEn}</span>
        <br />
        <span lang="bn">{lessonUi("en").draftNoticeBn}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeBnEn}</span>
        <br />
        <span lang="ha">{lessonUi("en").draftNoticeHa}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeHaEn}</span>
        <br />
        <span lang="am">{lessonUi("en").draftNoticeAm}</span>{" "}
        <span lang="en">{lessonUi("en").draftNoticeAmEn}</span>
        <br />
        <span lang="id">{lessonUi("id").draftNoticeId}</span>{" "}
        <span lang="en">{lessonUi("id").draftNoticeIdEn}</span>
        <br />
        <span lang="vi">{lessonUi("vi").draftNoticeVi}</span>{" "}
        <span lang="en">{lessonUi("vi").draftNoticeViEn}</span>
      </p>
      <p className="small muted" style={{ margin: "var(--s1) 0 0", maxWidth: 760 }}>
        The subjects cover different ranges. Mathematics has {mathsTopics} lessons from primary
        to A-level; chemistry has {chemistryTopics} lessons at GCSE level. The totals are not a
        like-for-like count.
      </p>
      <p className="small" style={{ margin: "var(--s1) 0 0" }}>
        New here? <Link href="/start">Start with lesson 1 →</Link>
      </p>

      <section id="lesson-library" className="card lesson-finder" aria-labelledby="lesson-finder-title">
        <h2 id="lesson-finder-title">Search the library</h2>
        <p className="small muted" style={{ margin: "4px 0 0" }}>
          Type a topic, or filter to the subject you are studying.
        </p>

        <form className="lesson-search" action="/concepts#lesson-results" method="get" role="search" aria-label="Search the lesson library">
          {searchLang !== "en" && <input type="hidden" name="lang" value={searchLang} />}
          <label className="field" htmlFor="concept-search-q">
            <span>Find a topic</span>
            <input
              id="concept-search-q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="fractions, cells, forces…"
              autoComplete="off"
            />
          </label>
          {selectedSubject && <input type="hidden" name="subject" value={selectedSubject} />}
          <div className="lesson-search-actions">
            <button className="btn" type="submit">Search lessons</button>
            {(q || selectedSubject) && <Link className="btn ghost" href="/concepts">Clear</Link>}
          </div>
        </form>

        <div className="lesson-subject-chips" role="group" aria-label="Filter lessons by subject">
          {matchingCount === 0 ? (
            <span
              className={`chip is-empty ${!selectedSubject ? "on" : ""}`}
              aria-disabled="true"
              aria-current={!selectedSubject ? "true" : undefined}
            >
              All lessons <span className="mono">0</span>
            </span>
          ) : (
            <Link
              className={`chip ${!selectedSubject ? "on" : ""}`}
              href={filterHref("")}
              aria-current={!selectedSubject ? "true" : undefined}
            >
              All lessons <span className="mono">{matchingCount}</span>
            </Link>
          )}
          {SUBJECT_IDS.map((subject) => {
            // (The All chip above is disabled when the query itself matches
            // nothing; clearing the query is the search field's job.)
            const count = subjectCounts[subject];
            const current = selectedSubject === subject;
            const label = <>{subjectLabel(subject)} <span className="mono">{count}</span></>;
            // A zero-match subject is a fact, not a filter: offering a link
            // that reloads into the same empty page is the dead end this
            // finder exists to remove.
            if (count === 0) {
              return (
                <span
                  key={subject}
                  className={`chip is-empty ${current ? "on" : ""}`}
                  aria-disabled="true"
                  aria-current={current ? "true" : undefined}
                >
                  {label}
                </span>
              );
            }
            return (
              <Link
                key={subject}
                className={`chip ${current ? "on" : ""}`}
                href={filterHref(subject)}
                aria-current={current ? "true" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </section>

      <div id="lesson-results" className="lesson-results">
        <p className="small muted" role="status" aria-live="polite" style={{ marginTop: 0 }}>
          {preview
            ? `Showing ${previewCount} of ${filteredCount} lessons: the first ${PREVIEW_PER_SUBJECT} in each subject. Search or choose a subject for the full list.`
            : <>{filteredCount} of {lessons.length} lessons{q ? ` matching “${q}”` : ""}{selectedSubject ? ` in ${subjectLabel(selectedSubject)}` : ""}.</>}
        </p>
        {filteredCount === 0 ? (
          <section className="card soft" style={{ marginTop: "var(--s3)" }}>
            <p style={{ margin: 0 }}>
              <strong>No lesson matches that search.</strong> Try a shorter word, or clear the search
              to browse a subject.
            </p>
            <div className="actions" style={{ marginTop: "var(--s1)" }}>
              <Link className="btn ghost" href="/concepts">All lessons</Link>
              <Link className="btn ghost" href="/solve">Ask about a question</Link>
              <Link className="btn ghost" href="/subjects">Other open courses</Link>
            </div>
          </section>
        ) : (
          bySubject.map(({ subject, lessons: rows }) => (
            <section key={subject} id={subject} style={{ marginTop: "var(--s4)" }}>
              <div className="concept-subject-head">
                <h2>{subjectLabel(subject)}</h2>
              </div>
              <ol className="lesson-grid">
                {(preview ? rows.slice(0, PREVIEW_PER_SUBJECT) : rows).map((lesson, index) => (
                  <li key={lesson.id}>
                    <Link className="lesson-card" href={`/concepts/${lesson.id}`}>
                      <span className="lesson-card-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      <span className="lesson-card-title">{lesson.title}</span>
                      <span className="lesson-card-blurb">{lesson.blurb}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              {preview && rows.length > PREVIEW_PER_SUBJECT && (
                <p style={{ margin: "var(--s1) 0 0" }}>
                  <Link className="btn ghost small" href={filterHref(subject)}>
                    See all {rows.length} {subjectLabel(subject)} lessons →
                  </Link>
                </p>
              )}
            </section>
          ))
        )}
      </div>

      <p className="small muted" style={{ margin: "var(--s2) 0 0", maxWidth: 760 }}>
        Every lesson explains one idea, gives guided practice, then asks you to answer. Graded
        questions are marked automatically; written answers are checked against the criteria shown.
      </p>
      <p className="small muted" style={{ margin: "var(--s1) 0 0", maxWidth: 760 }}>
        These lessons have not been educator-reviewed, learner-tested or outcome-validated yet.
      </p>

      {!q && !selectedSubject && (
        <div style={{ marginTop: "var(--s2)" }}>
          <ResumeLearning steps={pathSteps} />
        </div>
      )}

      <p className="small muted" style={{ marginTop: "var(--s4)" }}>
        Want a question instead of a lesson? Every concept also has a{" "}
        <Link href="/solve">free practice question</Link> that needs no account, and the{" "}
        <Link href="/print">printable worksheets</Link> carry the same teaching onto paper.
        {" "}For subjects outside this curriculum, see the <Link href="/subjects">open-course routes</Link>.
      </p>
    </main>
  );
}
