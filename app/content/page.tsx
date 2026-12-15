import "@/lib/i18n"; // server: register every language dictionary
import Link from "next/link";
import LessonView from "@/components/content-platform/lesson-view";
import { allLessonDocuments } from "@/lib/content-platform/flagships";
import { resolveLessonReview } from "@/lib/content-platform/review";
import {
  capabilityMatrix,
  contentPlatformBlockers,
  contentPlatformSummary,
} from "@/lib/content-platform/capability";
import { listContentReviews } from "@/lib/server/content-review-store";
import {
  conceptResourceMatrix,
  resourceSetCoverage,
  researchMetadataAudit,
  VERIFICATION_KEYS,
  type VerificationKey,
} from "@/lib/resource-set";
import {
  EXAM_MATERIAL_LABELS,
  EXAM_PAGE_KIND_LABEL,
  EXAM_RESOURCES,
  EXAM_RESOURCES_CHECKED_AT,
} from "@/lib/exam-resources";
import { ASSESSMENT_BLUEPRINTS } from "@/lib/assessment-serving";
import { subjectLabel } from "@/lib/subjects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Content platform — reviewed lessons",
  description:
    "The typed lesson contract, rights-aware resource records, capability matrix and three lesson drafts built for the OpenMind content platform.",
  path: "/content",
  noIndex: true,
});

// The page reads the append-only review records, so it must be rendered per
// request rather than baked at build time. A status page that showed a cached
// draft after a teacher approved it would be worse than no status page.
export const dynamic = "force-dynamic";

const VERIFICATION_LABEL: Readonly<Record<VerificationKey, string>> = {
  discovered: "Discovered",
  sourceOpened: "Source opened",
  contentInspected: "Content inspected",
  relevanceEvaluated: "Relevance evaluated",
  technicalAccess: "Technical access",
  rightsRecorded: "Rights record exists",
  licenceIdentified: "Licence identified",
  educationalReview: "Educationally reviewed",
  teacherReview: "Teacher reviewed",
};

export default async function ContentPlatformPage() {
  const records = await listContentReviews();
  const docs = allLessonDocuments().map((doc) => resolveLessonReview(doc, records));
  const summary = contentPlatformSummary();
  const approved = docs.filter((d) => d.review.state === "approved").length;
  const rows = capabilityMatrix().map((row) => ({
    ...row,
    approvedLessons: docs.filter((d) => d.subject === row.subject && d.review.state === "approved").length,
  }));
  const blockers = contentPlatformBlockers({ approvedLessons: approved });
  const resources = resourceSetCoverage();
  const gapCounts = new Map<string, number>();
  for (const entry of resources.gaps) {
    gapCounts.set(entry.gap, (gapCounts.get(entry.gap) ?? 0) + 1);
  }
  const gapRows = [...gapCounts.entries()].sort((a, b) => b[1] - a[1]);
  const matrix = conceptResourceMatrix();
  const researchAudit = researchMetadataAudit();
  const matrixBySubject = (["maths", "physics", "chemistry", "biology", "computing"] as const).map(
    (subject) => ({
      subject,
      label: subjectLabel(subject),
      rows: matrix.filter((row) => row.subject === subject),
    }),
  );
  const verificationRows = VERIFICATION_KEYS.map((key) => ({
    key,
    label: VERIFICATION_LABEL[key],
    ...resources.verification[key],
  }));
  const blueprints = ASSESSMENT_BLUEPRINTS.map((blueprint) => ({
    id: blueprint.id,
    title: blueprint.title,
    subject: blueprint.subject,
    items: blueprint.items.length,
    marks: blueprint.items.reduce((sum, item) => sum + item.marks, 0),
    review: blueprint.reviewStatus,
    teacherReviewed: blueprint.teacherReviewed,
  }));

  return (
    <main className="container page" style={{ paddingTop: 40 }}>
      <p className="eyebrow">Content Platform 1.0 · review surface</p>
      <h1>From resources to reviewed lessons</h1>
      <p className="lead">
        A typed lesson contract, a rights-aware resource layer, and three end-to-end
        subject slices. Everything here is a draft unless it says otherwise. A schema
        check is not a teacher&apos;s approval.
      </p>

      <section className="card soft" style={{ padding: 20, marginBottom: 18 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Content-platform drafts</p>
        <p className="stat" style={{ margin: "8px 0 2px" }}>
          {summary.richLessons} <span className="small muted">lesson documents</span>{" "}
          · {summary.assessments} <span className="small muted">assessment contracts</span>{" "}
          · {approved} <span className="small muted">approved</span>
        </p>
        <p className="small muted" style={{ margin: 0 }}>
          {summary.authoredPlans} of {summary.concepts} genome concepts have an authored
          lesson plan. This review layer&apos;s own rights register holds {summary.resourceCoverage.ingest} ingest,{" "}
          {summary.resourceCoverage.adapt} adapt, {summary.resourceCoverage.link} link-only,{" "}
          {summary.resourceCoverage.review} rights review and {summary.resourceCoverage.reject} reject records.
          The lesson resource sets further down are a separate register: {resources.totalResources} records composed
          from the authored lessons and inspected sources.
        </p>
      </section>

      <section className="card" style={{ padding: 0, overflowX: "auto", marginBottom: 18 }}>
        <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: "left", padding: 10 }}>Subject</th>
              <th scope="col" style={{ textAlign: "right", padding: 10 }}>Concepts</th>
              <th scope="col" style={{ textAlign: "right", padding: 10 }}>Plans</th>
              <th scope="col" style={{ textAlign: "right", padding: 10 }}>Rich lessons</th>
              <th scope="col" style={{ textAlign: "left", padding: 10 }}>Response contracts</th>
              <th scope="col" style={{ textAlign: "left", padding: 10 }}>Resources</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.subject} style={{ borderTop: "1px solid var(--line)" }}>
                <td style={{ padding: 10 }}><strong>{r.label}</strong></td>
                <td style={{ padding: 10, textAlign: "right" }}>{r.concepts}</td>
                <td style={{ padding: 10, textAlign: "right" }}>{r.authoredPlans}</td>
                <td style={{ padding: 10, textAlign: "right" }}>{r.richLessons}</td>
                <td style={{ padding: 10 }} className="small">{r.responseKinds.join(", ") || "—"}</td>
                <td style={{ padding: 10 }} className="small">
                  {r.usableResources} usable / {r.linkedResources} link / {r.reviewResources} review
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card soft" style={{ padding: 20, marginBottom: 24 }}>
        <p className="eyebrow" style={{ margin: 0 }}>What a learner actually gets</p>
        <p className="stat" style={{ margin: "8px 0 2px" }}>
          {resources.coreWithoutExternal}/{resources.concepts}{" "}
          <span className="small muted">core lessons complete without an external site</span>
        </p>
        <p className="small muted" style={{ margin: "0 0 12px" }}>
          {resources.totalResources} records are provenance, not {resources.totalResources} learning
          resources. {resources.learnerFacing} are learner-facing routes, {resources.citationRecords}{" "}
          are citations, and {resources.external} are external pages that OpenMind links to but does
          not host. The counts below are the routes a learner can use, not the size of the register.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Route</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Concepts</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>What it is</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Core lesson", resources.concepts, "Authored lesson, worked example, diagram and independent check."],
                ["Second explanation", resources.withSecondExplanation, "A different publisher's page on the same concept; link only."],
                ["Interactive model", resources.withModel, "A model whose arithmetic is checked; needs a free profile."],
                ["Verified video", resources.withVideo, "No video has been watched and inspected; candidate videos stay out of the lesson."],
                ["Research read", resources.withResearch, "Inspected papers or reference texts; optional, not school lessons."],
                ["Curriculum heading", resources.withCurriculum, "A published heading, cited. Not a reviewed alignment."],
                ["Printable worksheet", resources.withWorksheet, "Prints without answers; works offline once printed."],
                ["Saved offline pack", resources.withOffline, "Saved before the connection is lost; pilot concepts only."],
                ["Teacher guide and key", resources.withTeacherGuide, "Teacher profile required; the pupil sheet is not gated."],
                ["Assessment blueprint", resources.withAssessmentBlueprint, "Original items, unreviewed, not served as a live assessment."],
                ["Named educator review", resources.recordsWithEducationalReview, "Zero. No record claims one."],
                ["Learner-tested resource", 0, "Zero. No learner trial or outcome study is recorded for any concept."],
              ].map(([label, count, description]) => (
                <tr key={String(label)} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: 10 }}><strong>{label}</strong></td>
                  <td style={{ padding: 10, textAlign: "right" }}>{count}</td>
                  <td style={{ padding: 10 }} className="small muted">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="small" style={{ margin: "18px 0 4px" }}><strong>Source verification, step by step</strong></p>
        <p className="small muted" style={{ margin: "0 0 8px" }}>
          A record can be opened and relevant while nobody has reviewed its teaching. These are
          separate steps, not one <code>verified</code> flag. A learner-facing external record is
          refused unless its source was opened, its content inspected and its rights recorded.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Step</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Verified</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Not checked</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Not applicable</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Blocked</th>
              </tr>
            </thead>
            <tbody>
              {verificationRows.map((row) => (
                <tr key={row.key} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: 10 }}>{row.label}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{row.verified}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{row.notChecked}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{row.notApplicable}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{row.blocked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          Research metadata: {researchAudit.papers} unique papers; {researchAudit.fullTextRead} read in
          full; {researchAudit.doiRecorded} with a DOI recorded; {researchAudit.methodRecorded} with a
          structured method recorded; {researchAudit.peerReviewRecorded} with peer-review status
          recorded. The register also holds one inspected textbook chapter and {resources.researchPaperRecords - researchAudit.papers} extra paper records, because one paper can inform more than one concept. Every paper has a stable source URL. These are gaps, not findings.
        </p>

        <p className="small" style={{ margin: "18px 0 4px" }}><strong>Licence and permission, counted apart</strong></p>
        <p className="small muted" style={{ margin: "0 0 8px" }}>
          A right to link is not a right to reuse. These are two separate facts. An unknown licence is
          never counted as rights-cleared, and no external page is described as reusable.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
          <div>
            <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <caption className="small" style={{ textAlign: "left", paddingBottom: 4 }}>Licence state</caption>
              <thead>
                <tr><th scope="col" style={{ textAlign: "left", padding: 6 }}>State</th><th scope="col" style={{ textAlign: "right", padding: 6 }}>Records</th></tr>
              </thead>
              <tbody>
                {([
                  ["verified", "Licence verified (OpenMind content)"],
                  ["identified", "Licence or basis identified, reuse not evaluated"],
                  ["unknown", "Licence unknown or not recorded"],
                ] as const).map(([key, label]) => (
                  <tr key={key} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: 6 }}>{label}</td>
                    <td style={{ padding: 6, textAlign: "right" }}>{resources.licenceStates[key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <caption className="small" style={{ textAlign: "left", paddingBottom: 4 }}>Permission recorded</caption>
              <thead>
                <tr><th scope="col" style={{ textAlign: "left", padding: 6 }}>State</th><th scope="col" style={{ textAlign: "right", padding: 6 }}>Records</th></tr>
              </thead>
              <tbody>
                {([
                  ["reuse-permitted", "Reuse permitted with attribution"],
                  ["link-only", "Link only"],
                  ["reference-only", "Reference only; not reproduced"],
                  ["citation-only", "Citation only"],
                  ["permission-required", "Permission required; unknown licence"],
                  ["reuse-prohibited", "Reuse prohibited or restricted"],
                ] as const).map(([key, label]) => (
                  <tr key={key} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: 6 }}>{label}</td>
                    <td style={{ padding: 6, textAlign: "right" }}>{resources.permissionStates[key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          Record arithmetic: {resources.external} external + {resources.internal} internal ={" "}
          {resources.totalResources} records. By use: {resources.byUse.learner} learner +{" "}
          {resources.byUse.teacher} teacher + {resources.byUse.research} research = {resources.totalResources}.
          The {resources.byUse.teacher} teacher-use records are {resources.byUse.teacher - resources.curriculumEntries}{" "}
          teacher-only records plus {resources.curriculumEntries} curriculum citations. The {resources.citationRecords}{" "}
          citations are {resources.byUse.research} research references plus {resources.curriculumEntries} curriculum headings. The{" "}
          {resources.researchPaperRecords} research-paper records come from {researchAudit.papers} unique papers, plus one
          inspected textbook chapter, giving {resources.researchReadRecords} research reads. A paper that informs two
          concepts is two records and one source.
        </p>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          Every external page is linked, not copied. The permission table records what reuse the licence permits;
          &ldquo;Link only&rdquo; is one permission state, not a count of every linked page.
        </p>

        <details style={{ marginTop: 18 }}>
          <summary className="small"><strong>Concept-by-concept coverage ({matrix.length} rows)</strong></summary>
          <p className="small muted" style={{ margin: "8px 0" }}>
            A citation is not a teaching route. &ldquo;2nd&rdquo; counts a verified second
            explanation; &ldquo;Research&rdquo; counts an inspected paper or reference text;
            &ldquo;Curriculum&rdquo; counts a published heading, with a tick only if a named
            reviewer checked the alignment. &ldquo;Licence?&rdquo; counts external records with
            no identified licence. &ldquo;Tested&rdquo; is empty for every concept: no learner trial is
            recorded. &ldquo;Uninsp.&rdquo; counts learner-facing external records with no content
            inspection; &ldquo;Oldest&rdquo; is the earliest check date among this concept&apos;s external records.
            Every concept has a core lesson, worked example and diagram (136/136), so those three
            columns are left out; the table shows what differs.
          </p>
          {matrixBySubject.map((group) => (
            <div key={group.subject} style={{ marginBottom: 18 }}>
              <h3 style={{ margin: "10px 0 6px" }}>{group.label}</h3>
              <p className="small muted" style={{ margin: "0 0 6px" }}>
                Scroll sideways for every column; the concept name stays in the first column.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table
                  className="table matrix-table"
                  aria-label={`${group.label} resource coverage: one row per concept`}
                  style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
                >
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: "left", padding: 6 }}>Concept</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>2nd</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Model</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Video</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Research</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Curriculum</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Practice</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Printable</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Offline</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Guide</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Reviewed</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Licence?</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Tested</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Uninsp.</th>
                      <th scope="col" style={{ textAlign: "center", padding: 6 }}>Oldest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={row.conceptId} style={{ borderTop: "1px solid var(--line)" }}>
                        <th scope="row" style={{ padding: 6, textAlign: "left", fontWeight: 400 }}>{row.title}</th>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.secondExplanation || "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.model ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.video ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.researchReads || "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>
                          {row.curriculumHeadings ? `${row.curriculumHeadings}${row.curriculumReviewed ? " ✓" : ""}` : "—"}
                        </td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.practice ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.printable ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.offline ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.teacherGuide ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.reviewedRecords || "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.unknownLicence || "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.learnerTested ? "yes" : "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.uninspectedExternal || "—"}</td>
                        <td style={{ padding: 6, textAlign: "center" }}>{row.oldestExternalCheck ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </details>

        <p className="small" style={{ margin: "14px 0 6px" }}><strong>Recorded gaps</strong></p>
        <ul className="small muted" style={{ margin: "0 0 0 18px" }}>
          {gapRows.map(([gap, count]) => (
            <li key={gap} style={{ marginBottom: 3 }}>{gap} <strong>({count})</strong></li>
          ))}
        </ul>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          A gap is a missing resource type, not an invitation to link a general page. The set
          leaves it out and records it here.
        </p>
      </section>

      <section className="card" style={{ padding: 20, marginBottom: 24 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Official examination resources</p>
        <h2 style={{ margin: "4px 0 6px" }}>Where the awarding bodies publish their own material</h2>
        <p className="small muted" style={{ margin: "0 0 12px" }}>
          Checked {EXAM_RESOURCES_CHECKED_AT}. OpenMind does not host, copy, translate or rehost a
          paper, mark scheme or examiner report. A public page is not a reuse licence. These are
          official finders, not topic-level mappings: no entry claims that an OpenMind lesson
          covers a paper&apos;s questions.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Awarding body</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Qualification</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Subject and level</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Official material</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Page kind</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Access</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Checked</th>
              </tr>
            </thead>
            <tbody>
              {EXAM_RESOURCES.map((entry) => (
                <tr key={entry.id} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: 10 }}><strong>{entry.awardingBody}</strong></td>
                  <td style={{ padding: 10 }}>{entry.qualification}</td>
                  <td style={{ padding: 10 }}>{entry.subject}<br /><span className="small muted">{entry.level}</span></td>
                  <td style={{ padding: 10 }} className="small">
                    {entry.paperType}
                    <br /><span className="muted">
                      {entry.classification.materialKinds.map((kind) => EXAM_MATERIAL_LABELS[kind]).join(" · ")}
                    </span>
                    <br /><span className="muted">{entry.markSchemes} {entry.examinerReports}</span>
                  </td>
                  <td style={{ padding: 10 }} className="small">
                    {EXAM_PAGE_KIND_LABEL[entry.pageKind]}
                    <br /><span className="muted">{entry.year ?? "Contents change; no single year"}</span>
                  </td>
                  <td style={{ padding: 10 }} className="small">
                    <a
                      href={entry.sourcePage}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${entry.awardingBody} ${entry.qualification}: official examination page (opens in a new tab)`}
                    >
                      Official page ↗
                    </a>
                    <br /><span className="muted">{entry.accessRestriction}</span>
                  </td>
                  <td style={{ padding: 10, whiteSpace: "nowrap" }} className="small">{entry.lastAccessCheck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          Keep these apart: official past papers, official mark schemes, official examiner reports,
          official specimen or sample papers, original OpenMind assessment material, and third-party
          preparation material. CBSE publishes sample papers, not past board papers. OpenMind&apos;s
          own papers are original and are never labelled as board papers.
        </p>
      </section>

      <section id="assessment-blueprints" className="card" style={{ padding: 20, marginBottom: 24 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Assessment intelligence</p>
        <h2 style={{ margin: "4px 0 6px" }}>Original blueprints, awaiting review</h2>
        <p className="small muted" style={{ margin: "0 0 12px" }}>
          These are independently authored items, not copied past-paper questions. They record the
          curriculum context, the source of the learning requirement and the marking points. None is
          served as a live assessment until a subject teacher reviews it.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Blueprint</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Subject</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Items</th>
                <th scope="col" style={{ textAlign: "right", padding: 10 }}>Marks</th>
                <th scope="col" style={{ textAlign: "left", padding: 10 }}>Review</th>
              </tr>
            </thead>
            <tbody>
              {blueprints.map((blueprint) => (
                <tr key={blueprint.id} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: 10 }}><strong>{blueprint.title}</strong><br /><span className="small muted">{blueprint.id}</span></td>
                  <td style={{ padding: 10 }}>{subjectLabel(blueprint.subject)}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{blueprint.items}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>{blueprint.marks}</td>
                  <td style={{ padding: 10 }} className="small">
                    {blueprint.review}{blueprint.teacherReviewed ? " · teacher reviewed" : " · not teacher reviewed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card soft" style={{ padding: 20, marginBottom: 24 }}>
        <p className="eyebrow" style={{ margin: 0 }}>What is deliberately not claimed</p>
        <ul className="small" style={{ margin: "8px 0 0 18px" }}>
          {blockers.map((b) => <li key={b} style={{ marginBottom: 4 }}>{b}</li>)}
          <li>No external textbook or simulation is copied. OpenStax and PhET are links or rights-review records, not ingested content.</li>
          <li>The Python lab runs in a sandboxed browser iframe, not on the application server. It has not been validated against an adversarial code corpus here.</li>
          <li>Review records are append-only. A teacher&apos;s approval is bound to the lesson fingerprint and stops applying when the lesson changes.</li>
        </ul>
      </section>

      <h2>Three complete slices</h2>
      <p className="small muted">
        Each document is rendered by the same block renderer. Physics adds a calculation
        and a formula response; Biology adds a labelling activity; Computing adds a
        runnable Python lab. The learner pages are at the links under each title.
      </p>

      {docs.map((doc) => (
        <article key={doc.id} style={{ marginBottom: 30 }} data-document={doc.id}>
          <div className="page-title-row" style={{ alignItems: "baseline" }}>
            <div>
              <p className="eyebrow" style={{ margin: 0 }}>{doc.subject} · {doc.curriculum.specId}</p>
              <h2 style={{ margin: "4px 0" }}>{doc.title}</h2>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Link className="btn ghost small" href={`/learn/${doc.subject}/${doc.conceptId}`}>
                Open learner route →
              </Link>
              <Link className="btn small" href={`/content/review/${doc.id}`}>
                Review this version →
              </Link>
            </div>
          </div>
          <p className="small muted" style={{ margin: "0 0 12px" }}>
            {doc.curriculum.objective} · {doc.estimatedMinutes} minutes · {doc.blocks.length} blocks ·{" "}
            {doc.assessments.length} assessments
          </p>
          <LessonView doc={doc} showSources />
        </article>
      ))}
    </main>
  );
}
