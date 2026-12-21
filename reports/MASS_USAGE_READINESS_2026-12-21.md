# OpenMind — mass-usage readiness review (21 December 2026)

Branch: `readiness/mass-usage` (from `main`). Live: https://non-profit-bay.vercel.app

This report says what is done, how it was tested, and what still needs sb.
It does not claim what was not measured.

## Changed in this pass

1. **Print phrase table review (11 languages, 107 keys each).**
   `lib/print-phrases-g1..g4.ts`: 56 lines fixed in 10 languages
   (meaning errors, grammar, term consistency with the printed sheet labels).
   Keys and placeholders unchanged; a placeholder-parity check over all
   11 × 107 entries found 0 problems. `reports/PRINT_PHRASE_NATIVE_CHECK.md`
   lists the fixes and the items a native teacher must confirm.
   **All 11 tables are still machine drafts. No native speaker has reviewed them.**
2. **Answer key and teacher guide consistency gate** (`scripts/answer-key-check.mjs`).
   Checks every built answer key and teacher guide against the lesson data:
   answers, marking text, mark totals, exit ticket and retrieval answers.
   Result: **15,271 passed, 0 failed, 400 lessons** (136 English + 264
   translated = 11 languages × 24 lessons). See
   `reports/TEACHER_GUIDE_ANSWER_KEY_CHECK.md`.
3. **Database pool hardening** (`lib/server/pg.ts`). The pool size, connect
   timeout and a new query timeout are now read as clamped integers, so a
   missing or misspelled environment variable cannot turn into `NaN` and hang
   every request. A stuck query is cancelled after 15 s by default
   (`OPENMIND_PG_QUERY_TIMEOUT_MS`).
4. **Read-only load test** (`scripts/load-test.mjs`). Sends GET requests only
   to read paths and checks `/api/ready` before and after. Results are in
   `reports/LOAD_TEST_2026-12-21.md`.
5. **Audio ear-check note** (`reports/AUDIO_EAR_CHECK.md`). Files, counts,
   timing and text agreement are verified; **no person has listened to them.**
   sb must listen (list in the report).
6. **Uncommitted work check.** The pre-existing uncommitted changes in this
   folder (generated reports, screenshots, a section in `AGENTS.md`) do not
   change app code. They were left in place and saved as a patch at
   `~/Downloads/OpenMind-uncommitted-2026-12-21.patch`.
7. **`wip/vietnamese` branch.** Already merged into `main` (same tree). No
   merge was needed and nothing was deleted.

## Gates run (on this branch)

| Check | Result |
| --- | --- |
| `node scripts/multilingual-check.mjs` | 378 assertions, 0 failures (15 interface languages, 264 translated pairs) |
| `node scripts/lesson-audio-check.mjs` | 106,943 passed, 0 failed (136 lessons, 2,962 frames, 2,977 files) |
| `node scripts/print-english-check.mjs` | 0 English leaks over 264 pairs / 816 pages / 113,266 segments |
| `node scripts/answer-key-check.mjs` | 15,271 passed, 0 failed, 400 lessons |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes |

## Live check after deploy (commit `da8fcaa5`)

- Pushed to `main` and deployed to Vercel: "Ready".
- `/api/health`: commit `da8fcaa5`, store PostgreSQL, durability `durable`,
  `writesPermitted: true`.
- `/api/ready`: `ready: true`, AI provider `offline`.
- Load test (read-only): 30, 80, 150 and 250 concurrent readers, all
  requests 200, 0 errors; at 250: 6,111 requests, p95 1.36 s, max 3.56 s.
  See `reports/LOAD_TEST_2026-12-21.md`.
- Headless Chromium on the live site, read-only, fresh browser profile:
  - `/` at 320, 360, 768 and 1440 px: HTTP 200, no sideways scroll, no
    console or page errors. H1 "Free learning that works without a signal."
  - `/concepts` at 320, 360, 1440: 200, no sideways scroll, no errors.
  - `/concepts/fractions` (English and `?lang=fr`): 200, H1 "Fractions",
    no errors. `?lang=sw`: 200, H1 "Sehemu", and the page prints that the
    Swahili text is a machine draft with no native teacher review yet.
  - `/learn/maths` in a fresh profile goes to the account screen
    ("Create your account"): first-run gate works.
  - Screenshots looked at: `/` and `/concepts/fractions?lang=sw` at 360 px.
    Both render cleanly, bottom tab bar fits, text is readable.
- Not done live: sign-up and sign-in, saving an answer, teacher classroom
  flow, offline reload on a phone, six-width full `verify:ui` walk.

## Honest limits — what is NOT ready

1. **112 of 136 authored lessons have no translation** in any of the 11
   taught languages. Only 24 lessons per language are translated. A learner
   who picks another language sees the plan (where one exists) in that
   language, then the English authored lesson, and the screen says so. This
   is 1,232 lessons of content work. Not started.
2. **Zero human review of the machine translations.** Interface text, 24
   lessons × 11 languages, and the 107 print phrases per language are all
   machine drafts. `reports/PRINT_PHRASE_NATIVE_CHECK.md` lists the print
   items; a native teacher must review each language before classroom use.
3. **Audio**: quality is unheard. The synthetic voice (Piper `en_GB-cori-high`,
   fallback macOS `say` Samantha, 11 translated voices) needs sb's ear.
4. **AI tutor** is offline in production: `/api/ready` reports the AI provider
   as not configured, so tutor and AI-marked features do not answer. Free
   models tested through OpenCode CLI are too rate-limited for tutoring
   (Gemini free tier limits, Groq 8k tokens per minute).
5. **FreeCode engine**: the installed engine answers `Model unavailable` for
   every model tried, and `No model is available for session`. OpenCode CLI
   did the work. FreeCode is not fixed.
6. **UX audit in a real browser** (`verify:ui`, `verify:lesson`, six widths,
   screenshots) was **not** run in this pass. It is the next step before
   calling the app visually verified.
7. **Teacher path, class lists, printing on a real printer**: answers and
   guides are checked against data, and print HTML is re-checked for English
   leaks, but no physical print or classroom pilot was run.

## Needs sb

- Listen to the audio samples in `reports/AUDIO_EAR_CHECK.md`.
- Arrange native-speaker review for at least the pilot languages
  (Swahili, French, Arabic, Hindi — sb's choice).
- Decide the translation order for the 112 remaining lessons, or accept
  English fallback and keep the note on screen.
- Provide an AI provider key if the tutor must work in production
  (set as a Vercel environment variable; do not send it in chat).
- Check the app in a browser on a phone and a laptop.
