"use client";

// The lesson-page checkpoint. It records an OPEN, and lets the learner mark the
// reading finished. It is intentionally separate from the assessment record:
// finishing a page is not evidence of learning, and this control never says it
// is. See lib/public-progress.ts for the storage contract.

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearAllLessonAttempts } from "@/lib/lesson-attempt-cache";
import { useAccount, useProfile } from "@/lib/client";
import { publicViewerKind } from "@/lib/app-state";
import {
  PUBLIC_PROGRESS_EVENT,
  PUBLIC_REVIEW_THRESHOLD,
  clearPublicLessonComplete,
  markPublicLessonComplete,
  publicAssessmentSummary,
  readPublicProgress,
  recordPublicLessonVisit,
  resetPublicProgress,
  type PublicProgressRead,
  type PublicAssessmentRef,
} from "@/lib/public-progress";

type Props = {
  conceptId: string;
  /** The next lesson in the public path, for a learner who wants to keep going. */
  nextHref?: string;
  nextTitle?: string;
  /** The current marked assessment item IDs. Readiness matches these IDs, so a
   *  stale or renamed item cannot satisfy the count. Empty means the lesson has
   *  no marked check and the reading checkpoint remains the fallback. */
  assessmentItems: PublicAssessmentRef[];
};

export default function PublicLessonProgress({ conceptId, nextHref, nextTitle, assessmentItems }: Props) {
  // ONE PREDICATE OWNS WHAT THIS VIEWER IS. A guest who set a name and a course
  // on this device has a profile and no account; reading the handle made that
  // guest "signed in" and told them marked work was on an account it was never
  // on. The session and the profile decide together, and "checking" is said as
  // itself rather than guessed as either.
  const { session, ready: accountReady } = useAccount();
  const { state: viewer, loading: viewerLoading } = useProfile();
  const viewerKind = publicViewerKind({ accountReady, account: session.account, profile: viewer, profileLoading: viewerLoading });
  const [state, setState] = useState<PublicProgressRead | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const read = readPublicProgress();
    setState(read);
    // Do not overwrite a damaged record merely because the page opened. The
    // learner is told and can reset it deliberately; opening a lesson must not
    // silently destroy the only copy of their checkpoints.
    if (read.status === "ok" || read.status === "empty") {
      setState(recordPublicLessonVisit(conceptId));
    }
    // The assessment records a verdict in a sibling component. Re-read when
    // that write lands, so the gate changes without a page reload.
    const sync = () => setState(readPublicProgress());
    window.addEventListener(PUBLIC_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(PUBLIC_PROGRESS_EVENT, sync);
  }, [conceptId]);

  if (!state) return null;
  const record = state.progress.lessons[conceptId];
  const completed = Boolean(record?.completedAt);
  const assessment = publicAssessmentSummary(record, assessmentItems);
  const hasAssessment = assessmentItems.length > 0;
  const percent = assessment.marks > 0 ? Math.round(assessment.score * 100) : 0;
  const ready = assessment.ready;
  const unavailable = state.status === "unavailable";

  if (unavailable) {
    return (
      <section id="device-progress" className="card soft public-device-progress" aria-label="Progress on this device">
        <p className="small" style={{ margin: 0 }}>
          <strong>This browser is not saving device progress.</strong> You can still read and
          answer. The route&apos;s next-step link needs storage to know your marked result, so it
          is not shown here; the lesson library remains open.
        </p>
      </section>
    );
  }

  return (
    <section id="device-progress" className="card soft public-device-progress" aria-label="Progress on this device">
      <div className="public-device-progress-row">
        <div>
          <p className="eyebrow" style={{ margin: 0 }}>On this device</p>
          <p className="small" role="status" aria-live="polite" style={{ margin: "6px 0 0" }}>
            {hasAssessment ? (
              assessment.status === "ready"
                ? `Marked check: ${assessment.awarded}/${assessment.marks} (${percent}%). You met the ${Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% review threshold, so this route's next step is open. This is a device-local check, not a validated mastery score.`
                : assessment.status === "review"
                  ? `Marked check: ${assessment.awarded}/${assessment.marks} (${percent}%). That is below the ${Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% review threshold, so this route's next step stays closed until you review and try again. You can still open another lesson from the library. This is a device-local check, not a validated mastery score.`
                  : assessment.status === "incomplete"
                    ? `Marked check: ${assessment.attempted} of ${assessment.total} items answered. Finish the check before this route's next step opens.`
                    : `Before this route's next step: answer the marked check above. The route uses this check to decide whether to move on, not how long you spent reading.`
            ) : (
              completed
                ? "You marked this lesson as read. That is a reading checkpoint, not a mastery score."
                : "This lesson is saved as opened, so you can find it again. Mark it read when you are finished. This lesson has no marked check, so reading is the route's checkpoint."
            )}
          </p>
          {hasAssessment && completed && !ready && (
            <p className="small muted" style={{ margin: "4px 0 0" }}>
              Reading is checked. Moving on is separate: {assessment.status === "not-started"
                ? "the marked assessment has not been attempted."
                : assessment.status === "incomplete"
                  ? "some marked items are still unanswered."
                  : "the marked result is below the review threshold."}
            </p>
          )}
          {hasAssessment && (
            <p className="small muted" style={{ margin: "4px 0 0" }}>
              A retry is allowed after you read the feedback. The evidence record keeps the first
              attempt; this local readiness check uses your latest marked result.
            </p>
          )}
          <p className="small muted" style={{ margin: "4px 0 0" }}>
            {viewerKind === "checking"
              ? "Reading checkpoints are device-only and not synced."
              : viewerKind === "guest"
                ? "Reading checkpoints are device-only and not synced. Marked answers use a separate anonymous record and can be brought into an account at sign-up."
                : "Reading checkpoints are device-only and not synced. Marked answers are recorded on your account."}
          </p>
        </div>
        <div className="public-device-progress-actions">
          {completed ? (
            <button
              type="button"
              className="btn ghost small"
              onClick={() => {
                const next = clearPublicLessonComplete(conceptId);
                setState(next);
                setNotice("Reading checkpoint cleared.");
              }}
            >
              Mark not finished
            </button>
          ) : (
            <button
              type="button"
              className="btn small"
              onClick={() => {
                const next = markPublicLessonComplete(conceptId);
                setState(next);
                setNotice("Marked read on this device.");
              }}
            >
              Mark lesson read
            </button>
          )}
          {!ready && hasAssessment && (
            <>
              <a className="btn secondary small" href="#lesson-assessment">
                {assessment.status === "not-started" ? "Go to the marked check ↑" : "Review and try again ↑"}
              </a>
              {assessment.status === "review" && (
                <Link className="btn ghost small" href={`/try/${conceptId}`}>
                  Try a fresh marked question →
                </Link>
              )}
            </>
          )}
          {ready && nextHref && (
            <Link className="btn secondary small" href={nextHref}>
              {nextTitle ? `Next: ${nextTitle} →` : "Next lesson →"}
            </Link>
          )}
        </div>
      </div>

      {state.status === "corrupt" && (
        <div className="public-device-progress-warning" role="alert">
          <p className="small" style={{ margin: 0 }}>
            <strong>Saved progress on this device could not be read.</strong> It has been left
            untouched so it cannot overwrite anything. You can reset it below; that removes only
            these reading checkpoints on this device.
          </p>
        </div>
      )}
      {notice && <p className="small muted" role="status" aria-live="polite" style={{ margin: "8px 0 0" }}>{notice}</p>}

      <details className="public-device-progress-settings">
        <summary className="small disclosure-row">Device progress settings</summary>
        <p className="small muted" style={{ margin: "6px 0" }}>
          This clears this browser&apos;s reading checkpoints, marked-check summary and cached
          verdicts for the public lessons. It does not delete a marked answer on the server, a
          profile or an account.
        </p>
        {confirmReset ? (
          <div className="actions" style={{ marginTop: 6 }}>
            <button
              type="button"
              className="btn danger small"
              onClick={() => {
                const ok = resetPublicProgress();
                if (ok) {
                  clearAllLessonAttempts();
                  // The assessment has already painted its verdicts. Reloading
                  // is the one atomic way to clear every mounted item's state;
                  // leaving them painted while the card says "nothing attempted"
                  // is two records disagreeing on screen.
                  window.location.reload();
                  return;
                }
                setConfirmReset(false);
                setNotice("The browser refused to clear this device's progress.");
              }}
            >
              Yes, clear this device&apos;s checkpoints
            </button>
            <button type="button" className="btn ghost small" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" className="btn ghost small" onClick={() => setConfirmReset(true)}>
            Reset device progress
          </button>
        )}
      </details>
    </section>
  );
}
