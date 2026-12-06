"use client";

// The sequenced beginner route, rendered as a list. The data lives in
// lib/beginner-pathway.ts and is checked against the real lessons; this
// component adds only device-local reading status and the next unfinished step.

import Link from "next/link";
import { useEffect, useState } from "react";
import { publicResume, readPublicProgress, resetPublicProgress, type PublicProgressRead } from "@/lib/public-progress";

export type BeginnerPathRow = {
  conceptId: string;
  title: string;
  blurb: string;
  strand: string;
  why: string;
  minutes: number;
  buildsOn: string[];
};

const STRAND_LABEL: Record<string, string> = {
  number: "Number",
  reasoning: "Reasoning",
  world: "The world",
  code: "Code",
};

export default function BeginnerPath({ rows }: { rows: BeginnerPathRow[] }) {
  const [state, setState] = useState<PublicProgressRead | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => { setState(readPublicProgress()); }, []);
  const complete = (id: string) => Boolean(state?.progress.lessons[id]?.completedAt);
  const resume = state ? publicResume(state.progress, rows) : null;
  const done = resume?.done ?? 0;
  const next = resume?.next ?? null;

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
                  ? `${done} of ${rows.length} marked read on this device.`
                  : `${rows.length} steps. Progress is read from this device.`}
          </p>
          <p className="small muted" style={{ margin: "4px 0 0" }}>
            A reading checkpoint records what you opened, not what you understood. Marked practice
            and lesson questions are separate and are not required to move on.
          </p>
        </div>
        {done > 0 && state?.status !== "unavailable" && (
          <details className="public-device-progress-settings">
            <summary className="small">Device progress</summary>
            <p className="small muted" style={{ margin: "6px 0" }}>
              Clears only the reading checkmarks in this browser.
            </p>
            {confirmReset ? (
              <div className="actions">
                <button
                  type="button"
                  className="btn danger small"
                  onClick={() => {
                    resetPublicProgress();
                    setState(readPublicProgress());
                    setConfirmReset(false);
                  }}
                >
                  Clear reading checkpoints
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
            empty; the route still works. Resetting clears only the reading checkmarks in this
            browser.
          </p>
          <button
            type="button"
            className="btn ghost small"
            style={{ marginTop: 8 }}
            onClick={() => {
              resetPublicProgress();
              setState(readPublicProgress());
            }}
          >
            Reset device progress
          </button>
        </div>
      )}

      <ol className="beginner-steps">
        {rows.map((row, index) => {
          const isDone = complete(row.conceptId);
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
                  {isNext ? " · start here" : isDone ? " · marked read" : ""}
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
                  {isDone ? "Revisit" : isNext ? "Start this lesson →" : "Open lesson →"}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
