"use client";

// ─────────────────────────────────────────────────────────────────────────────
// A SUBJECT'S LESSON, HEARD FIRST.
//
// This is the rung above the shared player: the lesson's own authored frames,
// the concept's own diagram, and a spoken statement of what the marked check
// will ask. Nothing here replaces the lesson below — the full read, the
// worked examples, the flashcards, the quick check, the marked assessment and
// the misconception contrast all still render. This is how a learner who reads
// slowly gets INTO that lesson.
//
// The same component serves maths, chemistry, physics, biology and computing. It takes
// the SUBJECT from the lesson itself, so a new subject cannot be half-wired.
// English only, because the authored lessons are English only. A translated
// heading over English teaching is the silent mixture the project forbids.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import type { AuthoredLesson } from "@/lib/lesson-contract";
import { audioFramesFor, type AudioLessonFigure } from "@/lib/lesson-audio-frames";
import { markedCheckAudio, markedCheckInstructions } from "@/lib/lesson-audio-config";
import { speak, stopSpeaking } from "@/lib/access";
import LessonAudioPlayer from "@/components/lesson-audio-player";
import AudioTranscript from "@/components/audio-transcript";

export default function SubjectLesson({
  lesson,
  figure,
  lang = "en",
}: {
  lesson: AuthoredLesson;
  figure: AudioLessonFigure;
  lang?: string;
}) {
  const frames = audioFramesFor(lesson, figure);
  const instructions = markedCheckInstructions(lesson.subject);
  const [instructionsFailed, setInstructionsFailed] = useState(false);
  const [instructionsPlaying, setInstructionsPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => {
    audio.current?.pause();
    stopSpeaking();
  }, []);

  const playInstructions = () => {
    const element = audio.current;
    if (!element || instructionsFailed) {
      speak(instructions, lang);
      return;
    }
    if (element.paused) {
      void element.play().then(() => setInstructionsPlaying(true)).catch(() => {
        setInstructionsFailed(true);
        speak(instructions, lang);
      });
    } else {
      element.pause();
      setInstructionsPlaying(false);
    }
  };

  return (
    <section className="card audio-card" aria-label="Read or listen to this lesson" lang={lang}>
      <p className="eyebrow" style={{ margin: 0 }}>Read or listen</p>
      <h2 className="audio-title">Read the lesson, or hear it one short step at a time</h2>

      {/* THE PLAYER COMES BEFORE THE EXPLANATION. At 360 px the three-line
          explanation pushed Play to y=722 on a 740 px screen, so the one
          control the card exists for was half cut off. The player is the
          teaching; the sentence about how it works can follow it. */}
      <LessonAudioPlayer frames={frames} lang={lang} label={`Listen to ${lesson.conceptId}`} />
      <p className="small muted audio-intro-note">
        Two sentences, one picture and its own voice for each frame. The same words are printed under
        the picture and all of them are written out below. The voice is computer-generated and speaks
        English only. Nothing plays until you tap Play.
      </p>

      <AudioTranscript frames={frames} lang={lang} heading="Read every frame" />

      <div className="audio-marked">

        <p className="audio-marked-title">The marked check is spoken too</p>
        <p className="small muted" style={{ margin: "2px 0 8px" }}>
          Tap play before you start the check. You will hear what the check asks and how your answer is
          marked. The question itself has a sound button beside it.
        </p>
        <audio
          ref={audio}
          src={markedCheckAudio(lesson.subject)}
          preload="none"
          onEnded={() => setInstructionsPlaying(false)}
          onError={() => setInstructionsFailed(true)}
        />
        <button type="button" className="audio-btn" onClick={playInstructions}>
          {instructionsPlaying ? "❚❚ Pause the instructions" : "▶ Play the check instructions"}
        </button>
        {instructionsFailed ? (
          <p className="audio-fallback" role="note">
            The instructions audio did not load. The words are: {instructions}
          </p>
        ) : null}
      </div>
    </section>
  );
}
