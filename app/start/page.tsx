import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import StartLevelFlow from "@/components/start-level";
import { BEGINNER_PATHWAY } from "@/lib/beginner-pathway";
import { getConcept } from "@/lib/genome";
import { lessonScope } from "@/lib/lesson-timing";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { gradableAssessmentRefs } from "@/lib/lesson-assessment";
import { hasPublicLesson } from "@/lib/public-lessons";
import { START_BANDS, type StartBandId, type StartLevelRoute, type StartRouteRow } from "@/lib/start-level";
import { levelRouteForBand } from "@/lib/start-level-routes";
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
// Before the route starts, a fresh visitor is asked where they are in school and,
// optionally, which exam or course they sit. The answer stays on the device and
// starts the route at the matching stage. Skip keeps the original route exactly.
// ─────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = pageMetadata({
  title: "Start from the beginning — free foundational lessons",
  description:
    "A sequenced first route through number, reasoning, science and code. Complete lessons with examples and marked practice. No account or subject choice needed.",
  path: "/start",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Lessons", path: "/concepts" },
  { name: "Start from the beginning", path: "/start" },
]);

function beginnerRows(): StartRouteRow[] {
  return BEGINNER_PATHWAY.steps.flatMap((step) => {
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
      assessmentItems: gradableAssessmentRefs(lesson),
    }];
  });
}

export default function StartPage() {
  const base = siteOrigin();
  const rows = beginnerRows();
  const levelRoutes = Object.fromEntries(
    START_BANDS.map((band) => {
      if (band.id === "browse") {
        return [band.id, { rows, notes: [] } satisfies StartLevelRoute];
      }
      return [band.id, levelRouteForBand(band)];
    }),
  ) as Record<StartBandId, StartLevelRoute>;

  return (
    <main className="container" style={{ maxWidth: 980 }} lang="en" dir="ltr">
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

      <StartLevelFlow
        beginnerRows={rows}
        levelRoutes={levelRoutes}
        accessLines={BEGINNER_PATHWAY.access}
        lead={BEGINNER_PATHWAY.lead}
      />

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
          Full lesson text exists in English and 11 other languages as machine drafts; no teacher
          has reviewed those translations. Recorded lesson audio exists in English and 8 of those
          languages; Amharic, Indonesian and Vietnamese read on screen only. The{" "}
          <Link href="/access">access page</Link> explains the read-aloud and keyboard options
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
