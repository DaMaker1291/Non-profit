"use client";

// The marked check is spoken before it is answered. A learner who cannot read
// the instruction "choose one answer, it is marked when you choose" cannot be
// expected to answer it; this is the one button that tells them, in the
// practice view where the check actually happens.
//
// One line of chrome, deliberately: the question must stay high on a phone.
// The subject is a prop, so each subject's own instruction file is played.

import { useEffect, useRef, useState } from "react";
import { markedCheckAudio, markedCheckInstructions, type AudioSubject } from "@/lib/lesson-audio-config";
import { speak } from "@/lib/access";

export default function SubjectCheckInstructions({ subject }: { subject: AudioSubject }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const text = markedCheckInstructions(subject);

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
        speak(text, "en");
      });
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="audio-marked-inline">
      <audio
        ref={ref}
        src={markedCheckAudio(subject)}
        preload="none"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button type="button" className="audio-btn" onClick={play}>
        {playing ? "❚❚ Pause the instructions" : "▶ How this check works"}
      </button>
      {failed ? <span className="small muted"> The words are: {text}</span> : null}
    </div>
  );
}
