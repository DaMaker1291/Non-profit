"use client";

// ─────────────────────────────────────────────────────────────────────────────
// A SUBJECT'S FIRST LESSON IS A DECISION, NOT A LIST ROW.
//
// The course and its grade decide the opening idea (through lib/subject-start),
// and — for chemistry — a short spoken placement check may move it. A learner
// who has chosen no course is asked for one before any lesson is offered:
// recommending on top of a course nobody picked is the defect the course-first
// work removed.
//
// The same card serves chemistry, physics, biology and computing. Only
// chemistry has a placement bank today; the other subjects open at the idea
// their own course starts with.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ctitle } from "@/lib/content-i18n";
import { speak, stopSpeaking } from "@/lib/access";
import type { AudioSubject } from "@/lib/lesson-audio-config";
import {
  CHEMISTRY_PLACEMENT,
  PLACEMENT_STORE_KEY,
  placementScore,
  placementStart,
} from "@/lib/chemistry-placement";

function readStoredStart(courseIds: readonly string[]): string | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem(PLACEMENT_STORE_KEY);
    return saved && courseIds.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function QuestionAudio({ text, src, onFail }: { text: string; src: string; onFail: () => void }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => ref.current?.pause(), []);

  const play = () => {
    const audio = ref.current;
    if (!audio || failed) {
      speak(text, "en");
      return;
    }
    if (audio.paused) {
      void audio.play().then(() => setPlaying(true)).catch(() => {
        setFailed(true);
        onFail();
        speak(text, "en");
      });
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <span className="placement-audio">
      <audio
        ref={ref}
        src={src}
        preload="none"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); onFail(); }}
      />
      <button type="button" className="audio-btn" onClick={play}>
        {playing ? "❚❚ Pause" : "▶ Hear the question"}
      </button>
    </span>
  );
}

export default function SubjectStart({
  subject,
  hasCourse,
  courseIds,
  startId,
  lang = "en",
}: {
  subject: AudioSubject;
  hasCourse: boolean;
  courseIds: readonly string[];
  startId: string | null;
  lang?: string;
}) {
  const withPlacement = subject === "chemistry";
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() => CHEMISTRY_PLACEMENT.map(() => null));
  const [chosen, setChosen] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);
  const [audioNote, setAudioNote] = useState(false);

  // `courseIds` is rebuilt on every render by the page; depend on its CONTENT
  // so reading the device's saved start is not an infinite render loop.
  const courseKey = courseIds.join(",");
  useEffect(() => { setChosen(readStoredStart(courseIds)); }, [courseKey]);

  useEffect(() => () => stopSpeaking(), []);

  const finish = () => {
    const next = placementStart(placementScore(answers), courseIds) ?? startId;
    setChosen(next);
    setOpen(false);
    if (typeof window !== "undefined" && next) {
      try { window.localStorage.setItem(PLACEMENT_STORE_KEY, next); } catch { /* a private window keeps the link only */ }
    }
  };

  const skip = () => {
    setOpen(false);
    setSkipped(true);
  };

  if (!hasCourse) {
    return (
      <section className="card subject-start" aria-label="Choose your course">
        <p className="eyebrow" style={{ margin: 0 }}>Before the first {subject} lesson</p>
        <p className="subject-start-lead">
          Choose your course and year group first. The course decides where you start; the list below is
          a dependency order, not a route.
        </p>
        <Link className="btn" href="/curriculum">Choose my course →</Link>
      </section>
    );
  }

  const start = chosen && courseIds.includes(chosen) ? chosen : startId;
  const title = start ? ctitle(lang, start) : null;

  return (
    <section className="card subject-start" aria-label={`Where to start ${subject}`}>
      <p className="eyebrow" style={{ margin: 0 }}>Your {subject} route</p>
      <p className="subject-start-lead">
        Your course and year group chose this first lesson. It is not the first row of the list.
      </p>
      {title && start ? (
        <Link className="btn" href={`/learn/${subject}/${start}`}>Start: {title} →</Link>
      ) : (
        <p className="small muted">This course has no complete {subject} lesson to start yet.</p>
      )}
      {withPlacement ? (
        <>
          <p className="small muted subject-start-note">
            {chosen
              ? "Your placement check moved this start. You can check again at any time."
              : skipped
                ? "The check was skipped, so the course's own opening lesson stands."
                : "Already know some chemistry? A six-question listening check can move your start."}
          </p>
          <button type="button" className="audio-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "Close the check" : "Check where to start · 6 spoken questions"}
          </button>

          {open ? (
            <div className="placement" role="group" aria-label="Placement check">
              <p className="small">
                Listen to each question. Tap one answer. You can skip the whole check: nothing is scored and
                nothing is saved except the idea you start at.
              </p>
              {CHEMISTRY_PLACEMENT.map((question, index) => (
                <div className="placement-q" key={question.id}>
                  <div className="placement-head">
                    <span className="audio-step">Question {index + 1} of {CHEMISTRY_PLACEMENT.length}</span>
                    <QuestionAudio
                      text={`${question.prompt} ${question.options.join(". ")}`}
                      src={question.audio}
                      onFail={() => setAudioNote(true)}
                    />
                  </div>
                  <p className="placement-prompt">{question.prompt}</p>
                  <div className="placement-options">
                    {question.options.map((option, optionIndex) => (
                      <button
                        key={option}
                        type="button"
                        className={`placement-option ${answers[index] === optionIndex ? "on" : ""}`}
                        aria-pressed={answers[index] === optionIndex}
                        onClick={() => setAnswers((was) => was.map((value, at) => (at === index ? optionIndex : value)))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {audioNote ? (
                <p className="audio-fallback" role="note">
                  One question&apos;s audio did not load. The words are on screen, and the lesson below is
                  still complete.
                </p>
              ) : null}
              <div className="placement-actions">
                <button type="button" className="btn" onClick={finish}>Use my answers →</button>
                <button type="button" className="btn ghost" onClick={skip}>Skip the check</button>
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <p className="small muted subject-start-note">
          The list below is a dependency order. This start comes from your course and year group, and it
          is where the teaching begins.
        </p>
      )}
    </section>
  );
}
