import {
  EXAM_MATERIAL_LABELS,
  EXAM_PAGE_KIND_LABEL,
  EXAM_RESOURCES,
  EXAM_RESOURCES_CHECKED_AT,
} from "@/lib/exam-resources";

/**
 * THE AWARDING BODIES' OWN PAGES, IN ONE PLACE.
 *
 * This is deliberately a short directory, not a paper library. OpenMind's own
 * papers are original practice; the boards publish the past papers, mark
 * schemes and examiner reports. Every link is the board's own finder, opens in
 * a new tab, and says what the learner will and will not find there.
 *
 * It is shared by `/papers` (a learner who is already working) and `/about`
 * (a visitor who has not made a profile yet), so the same seven checked entries
 * cannot drift apart.
 */
export function OfficialExamSources({ heading }: { heading?: string }) {
  return (
    <section className="card soft" style={{ padding: 18 }} aria-labelledby="official-exam-sources">
      <p className="eyebrow" style={{ margin: 0 }}>Official examination resources</p>
      <h2 id="official-exam-sources" style={{ margin: "4px 0 6px", fontSize: "1.1rem" }}>
        {heading ?? "Looking for your board's own papers?"}
      </h2>
      <p className="small muted" style={{ margin: "0 0 8px" }}>
        OpenMind&apos;s own papers are original practice, not past papers. The awarding bodies
        publish their own past papers, mark schemes and examiner reports. OpenMind links to
        their pages and does not host, copy or rehost them.
      </p>
      <ul className="small" style={{ margin: "0 0 0 18px" }}>
        {EXAM_RESOURCES.map((entry) => (
          <li key={entry.id} style={{ marginBottom: 6 }}>
            <a
              href={entry.sourcePage}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${entry.awardingBody} ${entry.qualification}: official examination page (opens in a new tab)`}
            >
              {entry.awardingBody} — {entry.qualification}
            </a>
            <span className="muted">
              {" · "}
              {entry.classification.materialKinds.map((kind) => EXAM_MATERIAL_LABELS[kind]).join(", ")}.
              {" "}{EXAM_PAGE_KIND_LABEL[entry.pageKind]}. {" "}{entry.accessRestriction}
              {" "}Link only; no paper or mark scheme is hosted or copied.
            </span>
          </li>
        ))}
      </ul>
      <p className="small muted" style={{ margin: "8px 0 0" }}>
        Checked {EXAM_RESOURCES_CHECKED_AT}. CBSE publishes sample papers, not past board
        papers. A public page is not a reuse licence.
      </p>
    </section>
  );
}
