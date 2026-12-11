import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { AuthoredLessonReading } from "@/components/authored-lesson";
import { LessonPlanFigure } from "@/components/lesson-plan-figure";
import LessonStudio from "@/components/lesson-studio";
import PublicLessonAccountCta from "@/components/public-lesson-account-cta";
import PublicLessonProgress from "@/components/public-lesson-progress";
import SpeakButton from "@/components/speak-button";
import { LessonResourceSet } from "@/components/lesson-resource-set";
import { lessonStudioFor } from "@/lib/lesson-storyboard";
import { gradableAssessmentRefs } from "@/lib/lesson-assessment";
import { planFor } from "@/lib/lesson-plans";
import { lessonResourceSet } from "@/lib/resource-set";
import { PUBLIC_REVIEW_THRESHOLD } from "@/lib/public-progress";
import { CONCEPTS, getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { subjectLabel } from "@/lib/subjects";
import {
  PUBLIC_LESSON_IDS,
  hasPublicLesson,
  publicLessonPath,
  publicLessonsFor,
} from "@/lib/public-lessons";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { siteOrigin } from "@/lib/server/seo";
import type { Concept } from "@/lib/types";

/**
 * THE PUBLIC LESSON PAGE — the whole lesson, with no account.
 *
 * This route used to publish the readable half of a concept: the plan's
 * objective and paragraphs, then a link to the practice behind the sign-in
 * wall. Two things were wrong with that, and both mattered to a learner with no
 * course and no account:
 *
 *   · it only existed for the 24 concepts with a hand-written PLAN, although
 *     all 136 concepts have a complete authored LESSON;
 *   · even for those 24, it stopped before guided practice, the independent
 *     assessment, the transfer task and spaced retrieval — the parts that turn
 *     reading into learning.
 *
 * The page now renders the authored lesson itself. Nothing is generated, and no
 * plan text is substituted: `authoredLessonFor` answers null when no lesson
 * exists, and the route is a 404 rather than a thin page. `learnerId={null}` is
 * deliberate — a visitor can read, attempt the guided items and compare with the
 * authored answers; the assessment says plainly that recording it needs a
 * profile. Marked practice is one click away at `/try/<concept>`, which creates
 * an anonymous learner only when the visitor answers.
 *
 * Every lesson is also a step in a path. `publicLessonPath` returns the previous
 * and next idea in genome order, so a learner can start at Place value and keep
 * going without a course, a diagnostic or a decision they do not understand.
 */



export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLIC_LESSON_IDS.map((concept) => ({ concept }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ concept: string }> },
): Promise<Metadata> {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? authoredLessonFor(found.id) : null;
  if (!found || !lesson || !hasPublicLesson(found.id)) {
    return { title: "Lesson not found", robots: { index: false, follow: false } };
  }

  return pageMetadata({
    title: `${found.title} — free lesson, worked example and practice`,
    description: `${found.blurb} The complete lesson: the idea explained, guided practice with authored feedback, an independent assessment and a transfer task. Free, no account needed to read.`,
    path: `/concepts/${found.id}`,
    type: "article",
  });
}

/** A link to the public door for a related concept. All authored lessons are
 *  public now; the fallback stays because a related concept without one must
 *  still lead somewhere useful rather than to a 404. */
function relatedHref(concept: Concept): string {
  return hasPublicLesson(concept.id) ? `/concepts/${concept.id}` : `/try/${concept.id}`;
}

function RelatedList({ title, concepts }: { title: string; concepts: Concept[] }) {
  if (concepts.length === 0) return null;
  return (
    <section style={{ marginTop: 22 }}>
      <h2 className="visually-small" style={{ fontSize: "1.05rem" }}>{title}</h2>
      <ul className="lesson-list">
        {concepts.map((concept) => (
          <li key={concept.id}>
            <Link href={relatedHref(concept)}>{concept.title}</Link>
            <span className="small muted"> · {concept.blurb}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function PublicLessonPage(
  { params }: { params: Promise<{ concept: string }> },
) {
  const { concept } = await params;
  const c = getConcept(concept);
  const lesson = c ? authoredLessonFor(c.id) : null;
  const path = c ? publicLessonPath(c.id) : null;
  const plan = c ? planFor(c.id) : null;

  if (!c || !lesson || !path) notFound();

  const base = siteOrigin();
  const subjectName = subjectLabel(c.subject);
  const assessmentItems = gradableAssessmentRefs(lesson);
  const resourceSet = lessonResourceSet(c.id);
  const hasTeachingSources = resourceSet?.resources.some(
    (resource) => resource.origin === "external-teaching" && resource.id.startsWith("second:"),
  ) ?? false;

  const prerequisites = c.prereqs
    .map((id) => getConcept(id))
    .filter((x): x is Concept => Boolean(x))
    .slice(0, 6);

  // Keep the authored ordering of the whole genome: a concept's dependents are
  // already returned in curriculum order by the source list.
  const unlocks = CONCEPTS
    .filter((x) => x.prereqs.includes(c.id))
    .sort((a, b) => Number(hasPublicLesson(b.id)) - Number(hasPublicLesson(a.id)))
    .slice(0, 6);

  const moreInSubject = publicLessonsFor(c.subject)
    .filter((x) => x.id !== c.id)
    .slice(0, 6);

  // WHAT THE DEVICE READS ALOUD. The objectives and the summary are the claims
  // a learner should be able to hear without reading the whole page; the
  // representations carry the concrete situation. The full lesson remains for
  // reading, and every section is still visible — this is a second way in, not a
  // replacement for the text.
  const spoken = [
    ...lesson.objectives.map((objective) => objective.statement),
    ...lesson.representations.map((block) => block.body),
    ...lesson.summary,
  ].filter(Boolean).join(" ");

  return (
    <main className="page-shell" style={{ maxWidth: 900 }} lang="en" dir="ltr">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Lessons", path: "/concepts" },
        { name: c.title, path: `/concepts/${c.id}` },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: c.title,
        description: c.blurb,
        url: `${base}/concepts/${c.id}`,
        learningResourceType: "Lesson",
        teaches: c.title,
        about: { "@type": "Thing", name: subjectName },
        isAccessibleForFree: true,
        inLanguage: "en",
        provider: { "@type": "EducationalOrganization", name: "OpenMind", url: `${base}/` },
      }} />

      <p className="eyebrow">
        <Link href="/concepts">Lessons</Link> · {subjectName}
      </p>
      <h1>{c.title}</h1>
      <p className="lede" style={{ maxWidth: 760 }}>{c.blurb}</p>

      <p className="small muted" style={{ margin: "0 0 10px" }}>
        {path.route
          ? `Step ${path.index + 1} of ${path.total} on the beginner route · ${subjectName}`
          : `${path.index + 1} of ${path.total} in ${subjectName} · teaching order`}
      </p>

      <section className="card soft public-lesson-note" aria-label="How to use this lesson">
        <p className="reading" style={{ margin: 0 }}>
          <strong>Free. No account needed.</strong> This is a teaching sequence, not a page to
          skim: a walkthrough, flashcards and a quick check first, then the full explanation,
          worked example and a marked assessment. It uses worked examples, faded guidance,
          misconception contrast and retrieval prompts labelled for the next day, week and
          month. Where an item has a
          deterministic key, the server marks it against this device&apos;s anonymous profile, or
          against your account when you are signed in, and shows you the reasoning. A constructed
          response is checked against its criteria, never given a made-up score. The sequence is
          authored by OpenMind; publisher links are a second explanation, not its source. None of
          this has been validated in a learner trial yet.
        </p>
        <p className="small" style={{ margin: "10px 0 0" }}>
          <strong>Don&apos;t start with the wall of text.</strong>{" "}
          <a href="#lesson-studio">Open the guided walkthrough, flashcards and quick check →</a>{" "}
          The marked check below decides whether this route&apos;s next step opens: every marked item must be
          answered and at least {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% of the marks met. Reading alone is not the
          route&apos;s checkpoint. This is a local review gate, not a validated mastery score.
        </p>
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          The teaching text is in English, and the read-aloud voice speaks English. OpenMind&apos;s
          interface is available in 15 languages; these complete lesson texts are not translated.{" "}
          {hasTeachingSources && (
            <a href={`#teaching-sources-${c.id}`}>Need a second explanation? See the sources below.</a>
          )}
        </p>
        <div className="actions" style={{ marginTop: 10 }}>
          <Link className="btn small" href={`/try/${c.id}`}>Try another marked question →</Link>
          {spoken && (
            <SpeakButton
              text={spoken}
              lang="en"
              label="Listen to the key idea in English"
              fallback
            />
          )}
          <PublicLessonAccountCta />
        </div>
      </section>

      {/* EVERY VISITOR GETS MORE THAN A WALL OF TEXT: a paced walkthrough, a
          flashcard deck and a quick check built from this lesson, before the
          full read. Nothing is marked here, and nothing is sent away to an
          unverified third-party resource. */}
      <LessonStudio studio={lessonStudioFor(lesson)} />

      {/* THE PLAN'S OWN PICTURE, WHERE THE AUTHORED LESSON HAS NO DRAWING OF
          THAT KIND. Thirty-one
          plans carry a diagram that states a relationship prose has to assert —
          the direction of a negative jump, the atom count on each side of an
          equation. The interactive route already drew it; the public lesson did
          not, so a visitor could read the same words with no picture at all.
          An authored figure wins only when it draws the SAME kind, because two
          drawings of one relationship are duplication; a different kind is a
          second thing to see, not a replacement. */}
      {plan?.figure && !lesson.representations.some((block) =>
        block.figure?.spec.kind === plan.figure?.spec.kind
      ) && (
        <LessonPlanFigure spec={plan.figure.spec} caption={plan.figure.caption} />
      )}

      <AuthoredLessonReading lesson={lesson} learnerId={null} anonymous complete />

      <LessonResourceSet conceptId={c.id} />

      {/* THE RESULT COMES AFTER THE WORK. The route used to show a reading
          checkpoint above the lesson and a second, unconditional Next link at
          the bottom. A learner could mark the page read, get half the marked
          questions wrong, and still be handed the next topic. This card now
          reads the marked assessment and is the route's only next-step control;
          the bottom navigation no longer carries a competing Next link. Related
          concept lists remain browseable on purpose: the gate stops the route
          advancing, not a learner choosing another door. */}
      <PublicLessonProgress
        conceptId={c.id}
        assessmentItems={assessmentItems}
        nextHref={path.next ? `/concepts/${path.next.id}` : undefined}
        nextTitle={path.next?.title}
      />

      <section className="card" style={{ marginTop: 22 }} aria-label="Keep learning">
        <p className="eyebrow" style={{ margin: 0 }}>Keep learning</p>
        <p className="reading" style={{ marginTop: 8 }}>
          A marked question is checked by the server and can be answered without an account.
          The interactive lesson adds adaptive practice and a record; it needs a free profile.
          Creating one can bring this device&apos;s anonymous marked answers with you.
        </p>
        <div className="actions" style={{ marginTop: 10 }}>
          <Link className="btn" href={`/try/${c.id}`}>Practise this idea →</Link>
          <Link className="btn secondary" href={`/learn/${c.subject}/${c.id}`}>
            Adaptive lesson and record
          </Link>
          <Link className="btn ghost" href={`/print/${c.subject}/${c.id}`}>
            Printable worksheet
          </Link>
        </div>
      </section>

      {/* THE PATH, NOT A DEAD END. The previous/next links are the whole
          difference between a library of pages and a course a person can
          follow without already knowing what to search for. */}
      <nav className="actions" aria-label="Lesson path" style={{ marginTop: 20, flexWrap: "wrap" }}>
        {path.previous && (
          <Link className="btn ghost" href={`/concepts/${path.previous.id}`}>
            ← {path.previous.title}
          </Link>
        )}
        {/* NO SECOND NEXT LINK. The progress card above owns the gate; a
            competing link here was how a learner could skip the check without
            noticing there was one. */}
        <Link className="btn ghost" href="/concepts">All lessons</Link>
        <a className="btn ghost" href="#lesson-assessment">Back to the marked check ↑</a>
      </nav>

      <RelatedList title="Before this" concepts={prerequisites} />
      <RelatedList title="What this unlocks" concepts={unlocks} />
      <RelatedList title={`More in ${subjectName}`} concepts={moreInSubject} />

      <p className="small muted" style={{ marginTop: 28 }}>
        <Link href="/concepts">All lessons</Link> · <Link href={`/try/${c.id}`}>Practise this concept</Link> ·{" "}
        <Link href="/print">Worksheets</Link>
      </p>
    </main>
  );
}
