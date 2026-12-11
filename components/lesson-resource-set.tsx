import Link from "next/link";
import {
  lessonResourceSet,
  RESOURCE_TYPE_LABEL,
  type LessonResource,
  type LessonResourceSet,
} from "@/lib/resource-set";

/**
 * THE LESSON'S RESOURCE SET, IN THE LESSON.
 *
 * This is deliberately not a directory. The core lesson, worked example,
 * diagram, marked practice and independent check are already on the page; a
 * second copy of them here would be a wall of links beside a wall of text. What
 * this panel adds is the material the page cannot show in place:
 *
 *   · a verified second explanation of the SAME concept;
 *   · an interactive model or a concept-specific video, where one exists;
 *   · the inspected research and published curriculum heading behind the
 *     lesson's design, for a learner who wants the source and a teacher who
 *     wants the provenance;
 *   · the printable pack and the original assessment blueprint, kept in a
 *     closed teacher section so a learner is not handed a staffroom list.
 *
 * Every external item is link-only and says so before the tap. Every record is
 * built from `lib/resource-set.ts`, which is the same table the gate checks —
 * the panel cannot show a resource the gate would refuse.
 */

function isSecondExplanation(resource: LessonResource): boolean {
  return resource.origin === "external-teaching" && resource.id.startsWith("second:");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function shortDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return `${day} ${MONTHS[month - 1] ?? ""} ${year}`.trim();
}

/** THE LICENCE AND THE PERMISSION ARE TWO FACTS, and the card prints both.
 *  "Publicly accessible" used to read as "reusable"; an unknown licence now
 *  says so before the learner leaves the page. */
function rightsLabel(resource: LessonResource): string | null {
  if (!resource.external) return null;
  switch (resource.rights.permissionState) {
    case "permission-required":
      return "licence unknown · reuse needs permission";
    case "reuse-prohibited":
      return "reuse restricted · link only";
    case "link-only":
      return "licence identified · link only";
    case "reference-only":
      return "reference only · not reproduced";
    case "citation-only":
      return "citation only · not reproduced";
    case "reuse-permitted":
      return "reuse permitted with attribution";
  }
}

function meta(resource: LessonResource): string[] {
  const parts: string[] = [RESOURCE_TYPE_LABEL[resource.type], resource.publisher];
  if (resource.durationMinutes) parts.push(`about ${resource.durationMinutes} min`);
  const rights = rightsLabel(resource);
  if (rights) parts.push(rights);
  if (resource.access.accountRequired) parts.push("sign-in needed");
  if (resource.offlineClass === "printable") parts.push("prints offline");
  else if (resource.offlineClass === "saved-pack") parts.push("saved for offline use");
  else if (resource.offlineClass === "works-offline") parts.push("works offline");
  if (
    resource.external &&
    resource.verification.contentInspected.state === "verified" &&
    resource.verification.lastCheckedAt
  ) {
    parts.push(`source checked ${shortDate(resource.verification.lastCheckedAt)}`);
  }
  if (resource.linkStatus?.health === "blocked") parts.push("publisher blocked automated check");
  else if (resource.linkStatus?.health === "unreachable") parts.push("not reachable at last check");
  return parts;
}

function actionLabel(resource: LessonResource): string {
  if (!resource.external) return "Open in OpenMind →";
  if (resource.origin === "research-reference") return "Open at the publisher ↗";
  if (resource.origin === "curriculum-source") return "Open the official document ↗";
  return `Open on ${resource.publisher} ↗`;
}

function ResourceCard({ resource }: { resource: LessonResource }) {
  const external = resource.external && resource.url;
  const internal = !resource.external && resource.url;
  return (
    <li className="resource-card">
      <div className="resource-copy">
        <p className="resource-kicker">
          {meta(resource).map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>
        <h4>{resource.title}</h4>
        <p className="resource-description">{resource.description}</p>
        {resource.limitations.length > 0 && (
          <p className="resource-limit">
            {resource.limitations[0]}
          </p>
        )}
      </div>
      {external && (
        <a
          className="btn ghost small resource-action"
          href={resource.url ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${actionLabel(resource)} in a new tab`}
        >
          {actionLabel(resource)}
        </a>
      )}
      {internal && (
        <Link className="btn ghost small resource-action" href={resource.url ?? "#"}>
          {resource.access.accountRequired && resource.audience === "teacher"
            ? "Teacher sign-in →"
            : actionLabel(resource)}
        </Link>
      )}
    </li>
  );
}

function Group({
  id,
  title,
  intro,
  resources,
}: {
  id: string;
  title: string;
  intro?: string;
  resources: readonly LessonResource[];
}) {
  if (resources.length === 0) return null;
  return (
    <section className="resource-group" aria-labelledby={`${id}-heading`}>
      <h3 id={`${id}-heading`}>{title}</h3>
      {intro && <p className="small muted resource-group-intro">{intro}</p>}
      <ul className="resource-list">
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </ul>
    </section>
  );
}

export function LessonResourceSet({
  conceptId,
  surface = "public",
}: {
  conceptId: string;
  surface?: "public" | "learn";
}) {
  const set: LessonResourceSet | null = lessonResourceSet(conceptId);
  if (!set) return null;

  const resources = set.resources;
  const learner = resources.filter((resource) => resource.use === "learner");
  const second = learner.filter(isSecondExplanation);
  // Research papers and reference texts are reads; a video or a simulation is
  // something to watch or use. Both were inspected while researching the
  // concept, but calling a school video a "research reference" is false. The
  // record's own `use` field draws that line once, in lib/resource-set.ts.
  const research = resources.filter(
    (resource) =>
      resource.use === "research" &&
      (resource.type === "research-paper" || resource.type === "reading"),
  );
  const media = learner.filter(
    (resource) =>
      (resource.type === "simulation" || resource.id.startsWith("video:")) &&
      !(surface === "learn" && resource.type === "simulation"),
  );
  const teacherResearch = resources.filter(
    (resource) => resource.use === "research" && !research.includes(resource),
  );
  const teacher = resources
    .filter((resource) => resource.use === "teacher")
    .concat(teacherResearch);
  const hasCurriculum = resources.some((resource) => resource.origin === "curriculum-source");
  const hasBlueprint = resources.some((resource) => resource.origin === "openmind-assessment");
  const teacherParts = ["printable pack", "answer key"];
  if (hasCurriculum) teacherParts.push("curriculum source");
  if (hasBlueprint) teacherParts.push("assessment blueprint");
  if (teacherResearch.length > 0) teacherParts.push("additional inspected sources");
  if (set.researchNote) teacherParts.push("research note");
  const teacherSummary = `For teachers: ${teacherParts.join(", ")}`;
  const reviewed = resources.filter(
    (resource) => resource.review.subject === "reviewed" || resource.review.educator === "reviewed",
  ).length;

  return (
    <section
      className="card lesson-resources"
      id={`teaching-sources-${conceptId}`}
      aria-labelledby={`teaching-sources-${conceptId}-heading`}
      lang="en"
      dir="ltr"
    >
      <p className="eyebrow" style={{ margin: 0 }}>Lesson resources</p>
      <h2 id={`teaching-sources-${conceptId}-heading`}>
        More ways into {set.title}
      </h2>
      <p className="reading small resource-intro">
        The lesson above is complete on its own. These routes are optional: a second
        explanation, and a model or video where one is checked. External pages open on the
        publisher&apos;s site; OpenMind does not host or copy them.
      </p>

      <Group
        id={`${conceptId}-see`}
        title="See it another way"
        intro="A model or video shows a relationship the prose can only assert. Neither is needed to finish the lesson."
        resources={media}
      />

      <Group
        id={`${conceptId}-second`}
        title="A second explanation"
        intro="The same idea explained differently, not a different topic or a search page."
        resources={second}
      />

      {research.length > 0 && (
        <details className="resource-research-list">
          <summary>
            Where this idea comes from — {research.length} research and reference read{research.length === 1 ? "" : "s"}
          </summary>
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            Optional deeper reading: research papers, reviews and reference texts, not school
            lessons. The lesson does not depend on them. Each is linked and cited only, so the
            source&apos;s expression is not reproduced. Some publishers require institutional access.
          </p>
          <ul className="resource-list">
            {research.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </ul>
        </details>
      )}

      {teacher.length > 0 && (
        <details className="resource-teacher-pack">
          <summary>{teacherSummary}</summary>
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            The worksheet is safe to print without answers. The guide and key ask for a teacher
            profile.
            {hasCurriculum && " The curriculum document is cited by heading, not copied."}
            {hasBlueprint && " The assessment blueprint is original and unreviewed; it is not a live examination."}
            {teacherResearch.length > 0 && " Additional inspected sources are listed for provenance; they are not part of this lesson."}
          </p>
          {set.researchNote && (
            <div className="resource-research-note">
              <p className="resource-kicker">
                <span>Research note</span>
                <span>
                  {set.researchNote.educatorReview === "reviewed"
                    ? "educator reviewed"
                    : "not yet educator reviewed"}
                </span>
              </p>
              <p className="resource-research-decision">{set.researchNote.decision}</p>
              <p className="small muted" style={{ margin: "6px 0 0" }}>
                Why the lesson teaches it this way, supported by the inspected sources listed
                here. Next research step: {set.researchNote.nextStep}
              </p>
            </div>
          )}
          <ul className="resource-list">
            {teacher.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </ul>
          {set.gaps.length > 0 && (
            <div className="resource-gaps">
              <p className="small" style={{ margin: 0 }}><strong>Not recorded for this concept</strong></p>
              <ul className="small muted">
                {set.gaps.map((gap) => (
                  <li key={gap}>{gap}</li>
                ))}
              </ul>
              <p className="small muted" style={{ margin: 0 }}>
                A missing type is left out rather than filled with a general link.
              </p>
            </div>
          )}
        </details>
      )}

      <p className="small muted resource-footer">
        You do not need any external site to finish this lesson. The lesson, worksheet and
        practice work here; the printable sheet works once it is printed.{" "}
        {reviewed === 0
          ? "No resource here has a named subject-teacher review."
          : `${reviewed} resource(s) record a human review; learner testing is still not recorded.`}{" "}
        Missing types are left out, not filled with a general link.
      </p>
    </section>
  );
}
