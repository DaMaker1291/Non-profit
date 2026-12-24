"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE FIRST QUESTION ON /start.
//
// A fresh visitor is asked one short question before any route lesson appears:
// where they are in school. One tap answers it. A second, optional screen asks
// which exam or course they sit, with an explicit "Not sure / skip". The answer
// stays on this device, shows as a small "Starting at GCSE · change" line, and
// can be changed at any time. Skip shows the original route with nothing lost.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { useEffect, useState } from "react";
import BeginnerPath from "@/components/beginner-path";
import StartRouteCta from "@/components/start-route-cta";
import {
  clearStartAnswer,
  readStartAnswer,
  saveStartAnswer,
  START_BANDS,
  START_COURSES,
  START_COURSE_SKIP,
  startAnswerLabel,
  type StartAnswer,
  type StartBand,
  type StartBandId,
  type StartLevelRoute,
} from "@/lib/start-level";

type Phase = "step" | "course" | "route" | "skipped";

export default function StartLevelFlow({
  beginnerRows,
  levelRoutes,
  accessLines,
  lead,
}: {
  beginnerRows: StartLevelRoute["rows"];
  levelRoutes: Record<StartBandId, StartLevelRoute>;
  accessLines: readonly string[];
  lead: string;
}) {
  const [phase, setPhase] = useState<Phase>("step");
  const [answer, setAnswer] = useState<StartAnswer | null>(null);
  const [draftBand, setDraftBand] = useState<StartBandId | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const saved = readStartAnswer();
    if (!saved) return;
    setAnswer(saved);
    setDraftBand(saved.band);
    setPhase("route");
  }, []);

  const commit = (next: StartAnswer) => {
    saveStartAnswer(next);
    setAnswer(next);
    setEditing(false);
    setPhase("route");
  };

  const chooseBand = (band: StartBand) => {
    setDraftBand(band.id);
    if (band.id === "browse") {
      commit({ version: 1, band: "browse", course: START_COURSE_SKIP });
      return;
    }
    setPhase("course");
  };

  const chooseCourse = (courseId: string) => {
    if (!draftBand) return;
    commit({ version: 1, band: draftBand, course: courseId });
  };

  const skip = () => {
    clearStartAnswer();
    setAnswer(null);
    setEditing(false);
    setDraftBand(null);
    setPhase("skipped");
  };

  const openChange = () => {
    setDraftBand(answer?.band ?? null);
    setEditing(true);
    setPhase("step");
  };

  const cancelEdit = () => {
    if (!answer) return;
    setDraftBand(answer.band);
    setEditing(false);
    setPhase("route");
  };

  const activeRoute = answer ? levelRoutes[answer.band] : levelRoutes.browse;
  const route = activeRoute.rows.length > 0 ? activeRoute : levelRoutes.browse;

  if (phase === "step" || phase === "course") {
    return (
      <section className="card soft start-level" aria-labelledby="start-level-heading">
        <p className="eyebrow" style={{ margin: 0 }}>Before the route</p>
        {phase === "step" ? (
          <>
            <h2 id="start-level-heading" style={{ margin: "4px 0 4px" }}>Where are you in school?</h2>
            <p className="small muted" style={{ margin: "0 0 10px" }}>
              One tap. The route starts at the matching level. This stays on this device;
              no account is needed.
            </p>
            <div className="start-level-options" role="group" aria-labelledby="start-level-heading">
              {START_BANDS.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  className={`btn ghost start-level-option${draftBand === band.id ? " is-on" : ""}`}
                  aria-pressed={draftBand === band.id}
                  onClick={() => chooseBand(band)}
                >
                  {band.label}
                </button>
              ))}
            </div>
            <div className="actions" style={{ marginTop: 8 }}>
              {editing && answer ? (
                <button type="button" className="btn ghost small" onClick={cancelEdit}>
                  Cancel
                </button>
              ) : null}
              <button type="button" className="btn ghost small" onClick={skip}>
                Skip — show the original route
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="start-level-heading" style={{ margin: "4px 0 4px" }}>Which exam or course do you sit?</h2>
            <p className="small muted" style={{ margin: "0 0 10px" }}>
              Optional. Tap one, or choose not sure / skip. It only names your start;
              your year band stays the same.
            </p>
            <div className="start-level-options start-level-courses" role="group" aria-labelledby="start-level-heading">
              {START_COURSES.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  className={`btn ghost start-level-option${course.id === START_COURSE_SKIP ? " is-skip" : ""}`}
                  onClick={() => chooseCourse(course.id)}
                >
                  {course.label}
                </button>
              ))}
            </div>
            <div className="actions" style={{ marginTop: 12 }}>
              <button type="button" className="btn ghost small" onClick={() => setPhase("step")}>
                ← Back
              </button>
              {editing && answer ? (
                <button type="button" className="btn ghost small" onClick={cancelEdit}>
                  Cancel
                </button>
              ) : null}
            </div>
          </>
        )}
      </section>
    );
  }

  return (
    <>
      <p className="lede" style={{ maxWidth: 780 }}>
        {lead}
      </p>
      {phase === "route" && answer ? (
        <p className="start-level-line">
          <button type="button" className="start-level-line-btn" onClick={openChange}>
            Starting at {startAnswerLabel(answer)} · <span className="start-level-change">change</span>
          </button>
        </p>
      ) : null}

      <div className="actions" style={{ marginTop: 16 }}>
        <StartRouteCta steps={route.rows} />
        <Link className="btn ghost" href="#the-route">See all {route.rows.length} steps</Link>
        <Link className="btn ghost" href="/concepts">Browse the whole library</Link>
      </div>

      <section className="card soft" style={{ marginTop: 22 }} aria-labelledby="before-you-start">
        <p className="eyebrow" id="before-you-start" style={{ margin: 0 }}>Before you start</p>
        <ul className="reading" style={{ margin: "8px 0 0", paddingInlineStart: 20 }}>
          {accessLines.map((line) => <li key={line} style={{ marginTop: 4 }}>{line}</li>)}
        </ul>
      </section>

      <section id="the-route" style={{ marginTop: 26 }}>
        <BeginnerPath rows={route.rows} notes={route.notes} />
      </section>
    </>
  );
}
