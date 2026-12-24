"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE SHARED AUDIO PLAYER FOR A LESSON.
//
// One large play button per frame, play all, pause, next, back, and a progress
// line. The same two sentences the voice says are printed under the picture, so
// a deaf learner reads what a hearing learner hears, and a learner in a quiet
// place is not asked to play anything.
//
// Controls: Play, Pause, Play all, Back, Next, audio-progress and audio-caption.
// A missing file says it did not load and falls back to device read-aloud.
//
// THREE PROMISES THIS COMPONENT KEEPS:
//   1. NOTHING PLAYS BY ITSELF. There is no autoplay and no effect that starts
//      sound; every start is a tap.
//   2. A MISSING FILE IS NOT A BROKEN PLAYER. If the audio fails, the frame
//      says so once and offers the device's own read-aloud on the text. The
//      lesson is never dead because one file is missing.
//   3. THE CONTROLS COME FIRST. On a 360 px phone the play button sits above
//      the paragraph, so the learner does not scroll past the text to find the
//      one thing the lesson is built around.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import type { FigureSpec } from "@/lib/types";
import { speak, stopSpeaking } from "@/lib/access";
import SpeakButton from "@/components/speak-button";
import MathText from "@/components/math-text";
import { FigureGraphic } from "@/components/question-figure";
import { LessonFigure } from "@/components/lesson-figure";
import type { AudioLessonFigure } from "@/lib/lesson-audio-frames";
import { audioPlayerLabels, fillAudioLabel } from "@/lib/lesson-audio-labels";

export interface AudioPlayerFrame {
  readonly id: string;
  readonly eyebrow: string;
  readonly caption: string;
  readonly speech: string;
  readonly audio: string;
  readonly notation?: string;
  readonly figure?: AudioLessonFigure;
}

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export default function LessonAudioPlayer({
  frames,
  lang = "en",
  label = "Listen to the lesson",
}: {
  frames: readonly AudioPlayerFrame[];
  lang?: string;
  label?: string;
}) {
  const ui = audioPlayerLabels(lang);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [token, setToken] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantPlay = useRef(false);
  const playAll = useRef(false);

  const current = frames[Math.min(index, frames.length - 1)] ?? null;
  const broke = current ? Boolean(failed[current.id]) : true;

  // One effect for every "start this frame" request: load the file, then play
  // only if a tap asked for it. `preload="none"` keeps a lesson from downloading
  // ten minutes of audio a learner never taps.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    try { audio.load(); } catch { /* a browser without media support falls to the text */ }
    setElapsed(0);
    setDuration(0);
    if (wantPlay.current) {
      void audio.play().catch(() => {
        wantPlay.current = false;
        setPlaying(false);
      });
    }
  }, [index, token]);

  // Leaving the lesson stops the sound. A learner who navigates away must never
  // keep hearing a frame they can no longer see.
  useEffect(() => () => {
    audioRef.current?.pause();
    stopSpeaking();
  }, []);

  if (!current) return null;

  const requestPlay = () => {
    wantPlay.current = true;
    setPlaying(true);
    setToken((value) => value + 1);
  };

  const startFrame = () => {
    if (broke) {
      speak(current.speech, lang);
      return;
    }
    const audio = audioRef.current;
    if (!audio) {
      speak(current.speech, lang);
      return;
    }
    if (audio.paused) {
      wantPlay.current = true;
      void audio.play().then(() => setPlaying(true)).catch(() => {
        setFailed((was) => ({ ...was, [current.id]: true }));
        speak(current.speech, lang);
      });
    }
  };

  const pause = () => {
    wantPlay.current = false;
    playAll.current = false;
    audioRef.current?.pause();
    stopSpeaking();
    setPlaying(false);
  };

  const go = (delta: number) => {
    wantPlay.current = false;
    stopSpeaking();
    setPlaying(false);
    setIndex((value) => Math.max(0, Math.min(frames.length - 1, value + delta)));
  };

  const startAll = () => {
    // PLAY ALL CONTINUES FROM THE CURRENT FRAME. Restarting at frame 1 made a
    // child who had tapped Next think the tap was lost; only the final frame
    // goes back to the start so the whole lesson can be replayed.
    playAll.current = true;
    wantPlay.current = true;
    setPlaying(true);
    if (index >= frames.length - 1) setIndex(0);
    setToken((value) => value + 1);
  };

  const onEnded = () => {
    if (playAll.current && index < frames.length - 1) {
      wantPlay.current = true;
      setIndex((value) => value + 1);
      return;
    }
    playAll.current = false;
    wantPlay.current = false;
    setPlaying(false);
  };

  const percent = Math.round(((index + 1) / Math.max(1, frames.length)) * 100);

  const countLabel = fillAudioLabel(ui.frameOf, { n: index + 1, total: frames.length });

  return (
    <div
      className="audio-lesson"
      role="region"
      aria-label={label}
      lang={lang}
      data-audio-player="1"
      data-audio-total={frames.length}
      data-audio-frame={index}
      data-audio-playing={playing ? "1" : "0"}
    >
      {/* NO AUDIO IS FETCHED ON FIRST VIEW. The first frame's file was
          `preload="auto"` and cost 30–68 KB of every cold lesson view before
          any learner asked for sound. Every frame stays `none` until Play or
          the frame's sound button asks for it; the first tap fetches and
          plays then. */}
      <audio
        ref={audioRef}
        data-audio-el="1"
        src={current.audio}
        preload="none"
        playsInline
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={onEnded}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed((was) => ({ ...was, [current.id]: true }))}
      />

      <div className="audio-frame-head">
        <span className="audio-step" data-audio-eyebrow="1">{current.eyebrow}</span>
        <span className="audio-count" data-audio-count="1">{countLabel}</span>
      </div>

      {/* THE CONTROLS COME BEFORE THE PARAGRAPH: the play button is the first
          thing on the frame, not something below the text on a phone. */}
      <div className="audio-controls">
        <button
          type="button"
          className="audio-play"
          data-audio-action="toggle"
          data-audio-play-label={ui.playFrame}
          data-audio-pause-label={ui.pauseFrame}
          onClick={() => (playing ? pause() : startFrame())}
          aria-label={playing ? ui.pauseFrame : ui.playFrame}
        >
          <span aria-hidden="true" data-audio-icon="1">{playing ? "❚❚" : "▶"}</span>
          <span data-audio-label="1">{playing ? ui.pause : ui.play}</span>
        </button>
        <div className="audio-small-controls">
          <button type="button" className="audio-btn" data-audio-action="back" onClick={() => go(-1)} disabled={index === 0}>
            {ui.back}
          </button>
          <button type="button" className="audio-btn" data-audio-action="all" onClick={startAll}>
            {ui.playAll}
          </button>
          <button type="button" className="audio-btn" data-audio-action="next" onClick={() => go(1)} disabled={index >= frames.length - 1}>
            {ui.next}
          </button>
        </div>
      </div>

      {/* THE NEXT ACTION, IN THE ROW THE THUMB IS ALREADY ON. At the end of the
          sound the learner's question is "now what?", and an answer below the
          picture on a 320px screen can sit off-screen. The link replaces the
          disabled Next button's promise at the same height, and it goes to the
          one marked check rather than to the top of a reference page. */}
      <a className="btn audio-finish" href="#lesson-assessment" data-audio-finish="1" hidden={index !== frames.length - 1}>
        {ui.finish}
      </a>

      <div
        className="audio-progress"
        role="progressbar"
        data-audio-progress="1"
        aria-valuemin={1}
        aria-valuemax={frames.length}
        aria-valuenow={index + 1}
        aria-label={countLabel}
      >
        <span data-audio-progress-fill="1" style={{ width: `${percent}%` }} />
      </div>
      <p className="audio-time small muted" data-audio-time="1">
        {fillAudioLabel(ui.timeOf, { elapsed: clock(elapsed), duration: clock(duration), percent })}
      </p>

      <p className="audio-fallback" role="note" data-audio-fallback="1" hidden={!broke}>
        {ui.fallback}{" "}
        <span data-audio-speak="1">
          <SpeakButton text={current.speech} lang={lang} label={ui.readFrame} fallback />
        </span>
      </p>

      {/* THE SAME TWO SENTENCES THE VOICE SAYS. */}
      <p className="audio-caption" data-audio-caption="1">
        <MathText text={current.caption} />
      </p>

      <p className="audio-notation math-notation" lang={lang} data-audio-notation="1" hidden={!current.notation}>
        {current.notation ? <MathText text={current.notation} /> : null}
      </p>

      {current.figure ? (
        <div className="audio-figure" aria-hidden="true">
          {current.figure.render === "lesson" ? (
            <LessonFigure spec={current.figure.spec} caption={current.figure.caption} showCaption={false} />
          ) : (
            <FigureGraphic spec={current.figure.spec} />
          )}
        </div>
      ) : null}

      <p className="small muted audio-unverified" data-audio-unverified="1" role="note">
        {ui.unverified}
      </p>

      <p className="audio-hint small muted" data-audio-hint="1">
        {index < frames.length - 1 ? ui.hintNext : ui.hintEnd}
      </p>

    </div>
  );
}
