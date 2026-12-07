"use client";

// A small, honest resume strip for the public lesson hub. It reads the
// device-local readiness record; it does not fetch a profile, and it does not
// imply that the local review threshold is a measured mastery result.

import Link from "next/link";
import { clearAllLessonAttempts } from "@/lib/lesson-attempt-cache";
import {
  PUBLIC_REVIEW_THRESHOLD,
  publicRouteState,
  resetPublicProgress,
  type PublicAssessmentRef,
} from "@/lib/public-progress";
import usePublicProgress from "@/components/use-public-progress";

type Step = { conceptId: string; title: string; assessmentItems: PublicAssessmentRef[] };

export default function ResumeLearning({ steps }: { steps: Step[] }) {
  const state = usePublicProgress();
  if (!state || state.status === "unavailable") return null;

  const titleOf = (id: string) => steps.find((step) => step.conceptId === id)?.title ?? id;
  const route = publicRouteState(state.progress, steps);
  const { done, next, last } = route;

  if (state.status === "corrupt") {
    return (
      <section className="card soft public-resume" aria-label="Continue learning">
        <p className="small" style={{ margin: 0 }}>
          <strong>Saved device progress could not be read.</strong> You can still start from the
          beginning; resetting the damaged record clears only this device&apos;s checkpoints and
          cached checks, not the server&apos;s marked answers.
        </p>
        <div className="actions" style={{ marginTop: 8 }}>
          <Link className="btn small" href="/start">Start from the beginning →</Link>
          <button
            type="button"
            className="btn ghost small"
            onClick={() => {
              resetPublicProgress();
              clearAllLessonAttempts();
              window.location.reload();
            }}
          >
            Reset device progress
          </button>
        </div>
      </section>
    );
  }

  if (!last && done === 0) {
    return (
      <section className="card public-resume" aria-label="Start learning">
        <p className="eyebrow" style={{ margin: 0 }}>New here?</p>
        <p className="reading" style={{ margin: "8px 0 10px" }}>
          Take the first step on a sequenced route. No account, subject choice or diagnostic is
          required.
        </p>
        <div className="actions">
          <Link className="btn" href="/start">Start from the beginning →</Link>
          <Link className="btn ghost" href="#lesson-library">Browse all lessons</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="card public-resume" aria-label="Continue learning">
      <div className="public-device-progress-row">
        <div>
          <p className="eyebrow" style={{ margin: 0 }}>Continue on this device</p>
          <p className="reading" style={{ margin: "8px 0 0" }}>
            {last ? <>Last opened: <strong>{titleOf(last)}</strong>.</> : null}{" "}
            {done > 0 ? `${done} of ${steps.length} lessons ready.` : "No lesson has met the marked check yet."}
          </p>
          <p className="small muted" style={{ margin: "4px 0 0" }}>
            Saved in this browser only. A lesson is ready when every marked assessment item is
            answered at the {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% review threshold; this is
            not a mastery score.
          </p>
        </div>
        <div className="public-device-progress-actions">
          {last && <Link className="btn small" href={`/concepts/${last}`}>Reopen {titleOf(last)} →</Link>}
          {next && next.conceptId !== last && (
            <Link className="btn secondary small" href={`/concepts/${next.conceptId}`}>
              Next on the route: {next.title} →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
