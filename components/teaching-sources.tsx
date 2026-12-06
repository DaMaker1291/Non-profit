import type { TeachingSourceKind } from "@/lib/teaching-sources";
import {
  TEACHING_SOURCES_VERIFIED_LABEL,
  teachingSourcesFor,
} from "@/lib/teaching-sources";

/**
 * SOURCES THAT TEACH THIS — the second route through the same idea.
 *
 * A lesson is one explanation. A learner who did not follow it needs another
 * explanation of the SAME concept, not a syllabus reference, a search page or a
 * video the page cannot vouch for. These are direct, free pages from publishers
 * that teach the concept, and the lesson is complete without them: this is a
 * second door, not the room.
 *
 * Every link is external and opens the publisher's own page. Nothing is copied,
 * embedded or rehosted here, so the card says whose explanation it is before a
 * learner taps it. The date is printed because a link is a claim that can go
 * stale; the live check re-opens every URL and the structural check runs in
 * `npm run verify`.
 */
const KIND_LABEL: Record<TeachingSourceKind, string> = {
  lesson: "Full lesson",
  "revision-guide": "Revision guide",
  tutorial: "Tutorial",
  video: "Video",
  reading: "Textbook section",
  activity: "Activity",
  article: "Article",
  reference: "Reference",
};

export function TeachingSources({ conceptId }: { conceptId: string }) {
  const sources = teachingSourcesFor(conceptId);
  if (sources.length === 0) return null;

  return (
    <section
      className="card teaching-sources"
      id={`teaching-sources-${conceptId}`}
      aria-labelledby={`teaching-sources-${conceptId}-heading`}
      lang="en"
      dir="ltr"
    >
      <p className="eyebrow" style={{ margin: 0 }}>Sources that teach this</p>
      <h2 id={`teaching-sources-${conceptId}-heading`}>
        A second explanation, from a publisher that teaches it
      </h2>
      <p className="reading small" style={{ marginTop: 8 }}>
        The lesson above is one explanation; this is a second one, from a publisher
        that teaches the same concept. Use it if the lesson&apos;s route did not land.
        Each link opens the publisher&apos;s own page; OpenMind does not host or copy it.
      </p>

      <ul className="teaching-source-list">
        {sources.map((source) => (
          <li className="teaching-source" key={source.url}>
            <div className="teaching-source-copy">
              <p className="teaching-source-kicker">
                <span className="teaching-source-kind">{KIND_LABEL[source.kind]}</span>
                <span>{source.provider} · Free</span>
              </p>
              <h3>{source.pageTitle}</h3>
              <p className="small muted" style={{ marginTop: 4 }}>
                For {source.title}: {source.teaches}
              </p>
            </div>
            <a
              className="btn ghost small teaching-source-open"
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${source.pageTitle} on ${source.provider} in a new tab`}
            >
              Open on {source.provider} ↗
            </a>
          </li>
        ))}
      </ul>

      <p className="small muted" style={{ margin: "10px 0 0" }}>
        Opened and checked on {TEACHING_SOURCES_VERIFIED_LABEL}. Each URL is a direct
        lesson or chapter page, and the page&apos;s own body was checked for this concept,
        not just its title. It is not a homepage or a search result.
      </p>
    </section>
  );
}
