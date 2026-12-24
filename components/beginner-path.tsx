"use client";

// The sequenced beginner route, rendered as a list. The data lives in
// lib/beginner-pathway.ts and is checked against the real lessons; this
// component adds device-local readiness and the next unfinished step. Readiness
// is the marked assessment, not merely the reading checkpoint.

import Link from "next/link";
import { useState } from "react";
import { clearAllLessonAttempts } from "@/lib/lesson-attempt-cache";
import {
  PUBLIC_REVIEW_THRESHOLD,
  publicAssessmentSummary,
  publicRouteState,
  resetPublicProgress,
  type PublicAssessmentRef,
} from "@/lib/public-progress";
import usePublicProgress from "@/components/use-public-progress";
import type { StartRouteRow } from "@/lib/start-level";

export type BeginnerPathRow = StartRouteRow;

const STRAND_LABEL: Record<string, string> = {
  number: "Number",
  reasoning: "Reasoning",
  world: "The world",
  code: "Code",
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  computing: "Computing",
};

export default function BeginnerPath({ rows, notes = [] }: { rows: BeginnerPathRow[]; notes?: readonly string[] }) {
  const state = usePublicProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const readiness = (row: BeginnerPathRow) =>
    publicAssessmentSummary(state?.progress.lessons[row.conceptId], row.assessmentItems);
  const route = state ? publicRouteState(state.progress, rows) : null;
  const done = route?.done ?? 0;
  const next = route?.next ?? null;

  return (
    <section aria-labelledby="beginner-path-heading" className="beginner-path">
      <div className="beginner-path-head">
        <div>
          <h2 id="beginner-path-heading" className="visually-small">The route, in order</h2>
          <p className="small muted" style={{ margin: "4px 0 0" }}>
            {state?.status === "unavailable"
              ? "This browser is not saving reading checkpoints. The route still works."
              : state?.status === "corrupt"
                ? "Saved reading progress could not be read. The route still works; reset the damaged record below."
                : state
                  ? `${done} of ${rows.length} lessons ready on this device.`
                  : `${rows.length} steps. Progress is read from this device.`}
          </p>
          <p className="small muted" style={{ margin: "4px 0 0" }}>
            A lesson is ready when every marked assessment item is answered and the result meets
            the {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% review threshold. That is a device-local check, not a validated mastery score;
            below it, the route opens the explanation and a fresh question instead of the next
            topic. Lessons with no marked assessment use their reading checkpoint.
          </p>
        </div>
        {done > 0 && state?.status !== "unavailable" && (
          <details className="public-device-progress-settings">
            <summary className="small">Device progress</summary>
            <p className="small muted" style={{ margin: "6px 0" }}>
              Clears this browser&apos;s reading checkpoints, marked-check summary and cached
              verdicts. It does not delete the server&apos;s marked-answer record or an account.
            </p>
            {confirmReset ? (
              <div className="actions">
                <button
                  type="button"
                  className="btn danger small"
                  onClick={() => {
                    resetPublicProgress();
                    clearAllLessonAttempts();
                    window.location.reload();
                  }}
                >
                  Clear device progress
                </button>
                <button type="button" className="btn ghost small" onClick={() => setConfirmReset(false)}>Cancel</button>
              </div>
            ) : (
              <button type="button" className="btn ghost small" onClick={() => setConfirmReset(true)}>
                Reset device progress
              </button>
            )}
          </details>
        )}
      </div>

      {state?.status === "corrupt" && (
        <div className="card soft" role="alert" style={{ marginBottom: 12 }}>
          <p className="reading" style={{ margin: 0 }}>
            <strong>Saved device progress could not be read.</strong> The record is damaged, not
            empty; the route still works. Resetting clears this browser&apos;s checkpoints and
            cached checks, not a marked answer on the server.
          </p>
          <button
            type="button"
            className="btn ghost small"
            style={{ marginTop: 8 }}
            onClick={() => {
              resetPublicProgress();
              clearAllLessonAttempts();
              window.location.reload();
            }}
          >
            Reset device progress
          </button>
        </div>
      )}

      {notes.length > 0 ? (
        <div className="start-level-notes" role="note">
          {notes.map((note) => <p key={note} className="start-level-note small">{note}</p>)}
        </div>
      ) : null}

      <ol className="beginner-steps">
        {rows.map((row, index) => {
          const summary = readiness(row);
          const isDone = summary.ready;
          const isNext = next?.conceptId === row.conceptId;
          return (
            <li
              key={row.conceptId}
              className={`beginner-step${isDone ? " is-done" : ""}${isNext ? " is-next" : ""}`}
              aria-current={isNext ? "step" : undefined}
            >
              <div className="beginner-step-number" aria-hidden="true">
                {isDone ? "✓" : index + 1}
              </div>
              <div className="beginner-step-body">
                <p className="small muted" style={{ margin: 0 }}>
                  {STRAND_LABEL[row.strand] ?? row.strand}
                  {isNext ? " · start here" : isDone
                    ? row.assessmentItems.length > 0 ? " · assessment passed" : " · marked read"
                    : summary.status === "review" || summary.status === "incomplete" ? " · finish the marked check" : ""}
                  {" · "}{row.minutes} min
                </p>
                <h3 style={{ margin: "2px 0 4px" }}>
                  <Link href={`/concepts/${row.conceptId}`}>{row.title}</Link>
                </h3>
                <p className="small" style={{ margin: 0 }}>{row.why}</p>
                <p className="small muted" style={{ margin: "4px 0 0" }}>
                  {row.blurb}
                  {row.buildsOn.length > 0 ? ` Builds on: ${row.buildsOn.join(", ")}.` : " Starts from no earlier formal idea."}
                </p>
              </div>
              <div className="beginner-step-action">
                <Link className={isNext ? "btn small" : "btn ghost small"} href={`/concepts/${row.conceptId}`}>
                  {isDone
                    ? "Revisit"
                    : summary.status === "review" || summary.status === "incomplete"
                      ? "Finish the check →"
                      : isNext ? "Start this lesson →" : "Open lesson →"}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
