# Translation progress — last saved 2026-12-23 08:25 GMT (round 7)

## Round 7 so far

### Stage 1 — standard-form, all 11 languages: DONE

- Added the five missing languages (`am`, `bn`, `ha`, `id`, `vi`) and restored
  the six staged files (`ar`, `es`, `fr`, `hi`, `pt`, `sw`). All 11 validate
  with `LESSON_OK fig-ok`.
- Fixed see-it card wording/gate for `am`, `ha`, `vi` standard-form:
  - `scripts/see-it-card-check.mjs`: added the local words actually used in
    the lessons (`ያሳያሉ`, `suna nuna`, `cho thấy`, `maɗaukaki`/`maɗaukarin`,
    `ኃይል`/`ኃይሎች`/`አርእስት`).
  - `vi/standard-form.ts`: shortened r2/r3 audio-frame bodies to 40 words or
    fewer.
  - `sw`/`ar` standard-form: translated the provenance attribution/note
    strings to match the other lessons.
- Gates after stage 1:
  - `scripts/lesson-audio-check.mjs`: 107075 passed, 0 failed (translation
    count constants moved from 33 to 34 for all 11 languages).
  - `scripts/lesson-audio-coverage.mjs --check`: roster matches `public/audio`.
  - `scripts/multilingual-check.mjs`: 368 assertions, 0 failures; 374 pairs.
  - `scripts/answer-key-check.mjs`: 19177 passed, 0 failed.
  - `scripts/print-english-check.mjs`: 0 English leaks.
  - `scripts/see-it-card-check.mjs --isolated --lang=<code>`: 118 cards, 0
    failures for all 11 languages.
  - `npx tsc --noEmit`: pass.

### Next

- Batch 3 onward: remaining 102 lessons × 11 languages, 4 lessons per batch,
  committed and pushed per batch (queues `queue-b03.txt` … `queue-b28.txt`).
- Standard-form has no translated recorded audio; the player is hidden by the
  audio roster. All translated audio remains machine-generated and unreviewed.
- Native-speaker review of every machine draft is still open.
