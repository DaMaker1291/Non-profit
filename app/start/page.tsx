import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import BeginnerPath, { type BeginnerPathRow } from "@/components/beginner-path";
import { BEGINNER_PATHWAY } from "@/lib/beginner-pathway";
import { getConcept } from "@/lib/genome";
import { lessonScope } from "@/lib/lesson-timing";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { hasPublicLesson } from "@/lib/public-lessons";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { siteOrigin } from "@/lib/server/seo";

// ─────────────────────────────────────────────────────────────────────────────
// THE BEGINNER'S FRONT DOOR.
//
// `/concepts` is a library: complete lessons, in teaching order, for someone who
// already knows what they want to look up. This page is the other entrance, for
// the learner the product's mission is actually about: someone who does not know
// which subject to choose, what a prerequisite is, or whether they are allowed
// to begin.
//
// It is short on purpose. It does not ask for a year group or a qualification,
// and it does not decorate the route as a children's app. It says what the route
// is, what it cannot teach yet, and then starts.
// ─────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = pageMetadata({
  title: "Start from the beginning — free foundational lessons",
  description:
    "A sequenced first route through number, reasoning, science and code. Complete lessons with examples and marked practice. No account, course, qualification or subject choice needed.",
  path: "/start",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Lessons", path: "/concepts" },
  { name: "Start from the beginning", path: "/start" },
]);

export default function StartPage() {
  const base = siteOrigin();
  const rows: BeginnerPathRow[] = BEGINNER_PATHWAY.steps.flatMap((step) => {
    const concept = getConcept(step.conceptId);
    const lesson = concept ? authoredLessonFor(concept.id) : null;
    if (!concept || !lesson || !hasPublicLesson(concept.id)) return [];
    const buildsOn = concept.prereqs
      .map((id) => getConcept(id)?.title)
      .filter((title): title is string => Boolean(title));
    return [{
      conceptId: concept.id,
      title: concept.title,
      blurb: concept.blurb,
      strand: step.strand,
      why: step.why,
      minutes: lessonScope(lesson).minutes,
      buildsOn,
    }];
  });
  const first = rows[0] ?? null;
  const firstConcept = first ? getConcept(first.conceptId) : null;

  return (
    <main className="page-shell" style={{ maxWidth: 980 }} lang="en" dir="ltr">
      <JsonLd data={BREADCRUMB} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: BEGINNER_PATHWAY.title,
        description: BEGINNER_PATHWAY.lead,
        provider: { "@type": "EducationalOrganization", name: "OpenMind", url: `${base}/` },
        isAccessibleForFree: true,
        inLanguage: "en",
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: `PT${rows.reduce((minutes, row) => minutes + row.minutes, 0)}M`,
        },
      }} />

      <p className="eyebrow"><Link href="/concepts">Free lessons</Link> · Beginner pathway</p>
      <h1>Start from the beginning</h1>
      <p className="lede" style={{ maxWidth: 780 }}>
        {BEGINNER_PATHWAY.lead}
      </p>

      <div className="actions" style={{ marginTop: 16 }}>
        {first && (
          <Link className="btn" href={`/concepts/${first.conceptId}`}>
            {firstConcept ? `Start with ${firstConcept.title}` : "Start the first lesson"} →
          </Link>
        )}
        <Link className="btn ghost" href="#the-route">See all {rows.length} steps</Link>
        <Link className="btn ghost" href="/concepts">Browse the whole library</Link>
      </div>

      <section className="card soft" style={{ marginTop: 22 }} aria-labelledby="before-you-start">
        <p className="eyebrow" id="before-you-start" style={{ margin: 0 }}>Before you start</p>
        <ul className="reading" style={{ margin: "8px 0 0", paddingInlineStart: 20 }}>
          {BEGINNER_PATHWAY.access.map((line) => <li key={line} style={{ marginTop: 4 }}>{line}</li>)}
        </ul>
      </section>

      <section id="the-route" style={{ marginTop: 26 }}>
        <BeginnerPath rows={rows} />
      </section>

      <section className="card" style={{ marginTop: 30 }} aria-labelledby="route-limits">
        <p className="eyebrow" id="route-limits" style={{ margin: 0 }}>What this route does not yet do</p>
        <p className="reading" style={{ margin: "8px 0 0" }}>
          A route is not a claim that the product can teach everything a person needs. These are
          real limits, not future-tense promises:
        </p>
        <ul className="reading" style={{ margin: "10px 0 0", paddingInlineStart: 20 }}>
          {BEGINNER_PATHWAY.notYetTaught.map((line) => <li key={line} style={{ marginTop: 8 }}>{line}</li>)}
        </ul>
        <p className="small muted" style={{ margin: "12px 0 0" }}>
          If reading English is the barrier, the lessons are not yet the right tool on their own.
          The <Link href="/access">access page</Link> explains the read-aloud and keyboard options
          that do exist, honestly labelled.
        </p>
      </section>

      <section className="card soft" style={{ marginTop: 18 }} aria-labelledby="after-route">
        <p className="eyebrow" id="after-route" style={{ margin: 0 }}>If you already know where you want to go</p>
        <p className="small" style={{ margin: "8px 0 10px" }}>
          The route is optional. Every one of these lessons can be opened directly from the{" "}
          <Link href="/concepts">lesson library</Link>, and every concept has a free, marked
          question at its own page.
        </p>
        <div className="actions">
          <Link className="btn ghost small" href="/concepts">All lessons</Link>
          <Link className="btn ghost small" href="/solve">Try one question</Link>
          <Link className="btn ghost small" href="/print">Printable worksheets</Link>
        </div>
      </section>
    </main>
  );
}
