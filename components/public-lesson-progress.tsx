"use client";

// The lesson-page checkpoint. It records an OPEN, and lets the learner mark the
// reading finished. It is intentionally separate from the assessment record:
// finishing a page is not evidence of learning, and this control never says it
// is. See lib/public-progress.ts for the storage contract.

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccount, useProfile } from "@/lib/client";
import { publicViewerKind } from "@/lib/app-state";
import {
  clearPublicLessonComplete,
  markPublicLessonComplete,
  readPublicProgress,
  recordPublicLessonVisit,
  resetPublicProgress,
  type PublicProgressRead,
} from "@/lib/public-progress";

type Props = {
  conceptId: string;
  /** The next lesson in the public path, for a learner who wants to keep going. */
  nextHref?: string;
  nextTitle?: string;
};

export default function PublicLessonProgress({ conceptId, nextHref, nextTitle }: Props) {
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
  }, [conceptId]);

  if (!state) return null;
  const record = state.progress.lessons[conceptId];
  const completed = Boolean(record?.completedAt);
  const unavailable = state.status === "unavailable";

  if (unavailable) {
    return (
      <section className="card soft public-device-progress" aria-label="Progress on this device">
        <p className="small" style={{ margin: 0 }}>
          <strong>This browser is not saving device progress.</strong> You can still read and
          answer; nothing on this page depends on storage being available.
        </p>
      </section>
    );
  }

  return (
    <section className="card soft public-device-progress" aria-label="Progress on this device">
      <div className="public-device-progress-row">
        <div>
          <p className="eyebrow" style={{ margin: 0 }}>On this device</p>
          <p className="small" style={{ margin: "6px 0 0" }}>
            {completed
              ? "You marked this lesson as read. That is a reading checkpoint, not a mastery score."
              : "This lesson is saved as opened, so you can find it again. Mark it read when you are finished."}
          </p>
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
          {completed && nextHref && (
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
        <summary className="small">Device progress settings</summary>
        <p className="small muted" style={{ margin: "6px 0" }}>
          This clears every reading checkpoint this browser holds for the public lessons. It does
          not delete a marked answer, a profile or an account.
        </p>
        {confirmReset ? (
          <div className="actions" style={{ marginTop: 6 }}>
            <button
              type="button"
              className="btn danger small"
              onClick={() => {
                const ok = resetPublicProgress();
                setConfirmReset(false);
                setNotice(ok ? "Device reading checkpoints cleared." : "The browser refused to clear them.");
                setState(readPublicProgress());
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
