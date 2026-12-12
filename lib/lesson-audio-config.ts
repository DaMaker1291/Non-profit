// ─────────────────────────────────────────────────────────────────────────────
// THE ONE PLACE A LESSON'S VOICE IS CHOSEN, FOR EVERY SUBJECT WITH AUDIO.
//
// The audio is rendered ahead of time by scripts/render-lesson-audio.mjs and
// checked into public/. Nothing calls a voice service at runtime: a phone with
// no network and no API key can still hear a lesson.
//
// A human recording replaces this file's output, not this file's contract. The
// renderer writes one file per frame at a fixed path, so a recorded take with
// the same name is used without a code change. Change `voice` and `rate` here
// and re-run the renderer; change nothing else.
//
// `voice` must be a voice installed on the rendering machine (`say -v '?'`).
// `preferredVoices` is the order the renderer tries: an Enhanced or Premium
// voice is used when one is installed, and the script says which one it used.
// A missing enhanced voice is reported, never hidden.
// ─────────────────────────────────────────────────────────────────────────────

export interface LessonAudioConfig {
  /** The voice actually used now. A human recording may replace the audio. */
  readonly voice: string;
  /** Words per minute. 165 is a calm reading pace for a slow reader. */
  readonly rate: number;
  /** Tried in order when `voice` is not installed. Enhanced/Premium first. */
  readonly preferredVoices: readonly string[];
  readonly language: string;
  readonly format: "m4a";
  readonly codec: "aac";
  /** 32 kbps mono: the budget the phone and offline limits are built on. */
  readonly bitrate: string;
  readonly sampleRate: number;
  readonly channels: 1;
  /** EBU R128 loudness, so one frame is not louder than the next. */
  readonly loudness: {
    readonly integratedLufs: number;
    readonly truePeakDb: number;
    readonly rangeLu: number;
  };
  /** 2.5 MB per lesson, at 32 kbps mono. */
  readonly maxLessonBytes: number;
  /** The sentence limit a frame may show and speak. */
  readonly maxSentences: number;
  readonly maxWords: number;
}

export const LESSON_AUDIO_CONFIG: LessonAudioConfig = {
  voice: "Samantha",
  rate: 165,
  // macOS lists an installed Enhanced voice as e.g. "Samantha (Enhanced)". The
  // renderer matches on the base name, so either tier is accepted.
  preferredVoices: ["Daniel (Enhanced)", "Daniel (Premium)", "Serena (Enhanced)", "Serena", "Kate (Enhanced)", "Kate", "Samantha (Enhanced)", "Samantha", "Daniel"],
  language: "en-GB",
  format: "m4a",
  codec: "aac",
  bitrate: "32k",
  sampleRate: 22050,
  channels: 1,
  loudness: { integratedLufs: -16, truePeakDb: -1.5, rangeLu: 11 },
  maxLessonBytes: 2_621_440,
  maxSentences: 2,
  maxWords: 32,
};

/** The subjects whose authored lessons are audio-first. Maths is included: its
 *  lesson TEXT is unchanged, and the audio is derived from it. */
export type AudioSubject = "maths" | "chemistry" | "physics" | "biology" | "computing";

export const AUDIO_SUBJECTS: readonly AudioSubject[] = ["maths", "chemistry", "physics", "biology", "computing"];

export function isAudioSubject(value: string): value is AudioSubject {
  return (AUDIO_SUBJECTS as readonly string[]).includes(value);
}

/** Where a subject's audio lives. The name is a contract with the renderer and
 *  with a human recording. */
export function audioRoot(subject: AudioSubject | string): string {
  return `/audio/${subject}`;
}

export function lessonAudioPath(subject: AudioSubject | string, conceptId: string, frameId: string): string {
  return `${audioRoot(subject)}/${conceptId}/${frameId}.${LESSON_AUDIO_CONFIG.format}`;
}

/** The placement check is chemistry's entry point today. */
export function placementAudioPath(questionId: string): string {
  return `${audioRoot("chemistry")}/placement/${questionId}.${LESSON_AUDIO_CONFIG.format}`;
}

export function markedCheckAudio(subject: AudioSubject | string): string {
  return `${audioRoot(subject)}/instructions/marked-check.${LESSON_AUDIO_CONFIG.format}`;
}

/** Spoken before a marked check in THIS subject. It says what the check asks,
 *  how to hear it again, and that the page explains the answer. */
export function markedCheckInstructions(subject: AudioSubject | string): string {
  return `This is the marked ${subject} check. Listen to the question, then choose one answer. ` +
    "You can hear the question and the answers again with the sound button beside it. " +
    "Your answer is marked as soon as you choose it. The page then tells you what your answer means.";
}
