# Audio ear-check note — 21 December 2026

## What was checked (no sound was played)

Checked with `node scripts/lesson-audio-check.mjs` and the existing ffmpeg audit in `reports/LESSON_AUDIO_AUDIT.md`.

- **136 lessons, 2,962 frames, 2,977 `.m4a` files, about 125 MB.** Every frame in every audio subject has a file in `public/audio/`.
- **106,943 checks passed, 0 failed.** Every frame has at most two sentences, a picture and its own audio file. Each file exists in the build and is not empty.
- Every lesson's audio is under the 2.5 MB limit at 32 kbps mono. Loudness is about -16 LUFS, true peak is below -1.5 dBFS, and no sample is clipped (see `reports/LESSON_AUDIO_AUDIT.md`).
- The spoken text matches the frame's lesson text: the audit measures 2,966 of 2,966 frames with the same numbers in the caption and the spoken script, in the same order, with 0 unexpected dropped words and 0 raw HTML tags read aloud. 53 computing code-listing frames are shown on screen and are not read aloud; the caption is read instead.
- Each subject's voice is chosen in one place: `lib/lesson-audio-config.ts`. The English renderer prefers the Piper neural voice `en_GB-cori-high`; the fallback is the macOS `say` voice `Samantha`.
- Translated audio exists for the 11 taught languages (`public/audio/<code>/`), rendered by `scripts/render-*-audio.mjs`. The player shows the label "Computer voice. No person has listened to this recording yet." in the lesson's language.

## What is NOT checked, and needs a real ear

**No person has listened to these files, including this agent. A measurement is not a listening test.** A speaker can be clear and still sound wrong, feel too fast, or be hard to follow for a weak reader.

Please listen on a phone speaker at normal volume, in a quiet room and in a noisy room:

1. **English maths `fractions`** (first frame and the whole lesson): is the Piper voice easy to follow, at a good speed?
2. **English chemistry `moles-calcs`** and **computing `variables`**: are symbols, units and code words read in a way a learner can follow? (`×`, `−`, `H₂O`, `stdout`.)
3. **Each translated voice**: Swahili, French, Portuguese, Spanish, Arabic, Hindi, Bengali, Hausa, Amharic, Indonesian, Vietnamese. Check pronunciation, stress and numbers. Arabic and Bengali are the highest risk.
4. **Weak-connection playback**: play "Play all" on a slow 3G phone profile. Does it start on a tap and keep going?

If a voice is wrong, one command re-renders and re-measures one lesson:

```bash
npm run audio:recheck -- --concept=fractions
```

To change the voice or rate, change `voice` / `rate` / `preferredVoices` in `lib/lesson-audio-config.ts`, then re-run the renderer. A human recording can replace the file with the same name; no code change is needed.

## Honest limit

The audio and its engineering are verified. The voice quality is **unverified** until sb listens.
