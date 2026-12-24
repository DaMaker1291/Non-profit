# Teaching audit — Round 16: ask the learner's year or level first

Date: 2026-12-24
Site: https://non-profit-bay.vercel.app
Code commits: `e38b1173` (feature), `5d2c438c` (phone fold polish), `aef42889` (course grid polish)

## Defect confirmed on the live site before editing

A fresh profile opened `/` → **Start learning** → `/start`. The page rendered
**Start with Place value →** and the original 18-step route. There was no year
or course question anywhere on the page (`/tmp/live-start-check.mjs`).

## What changed

- `/start` now asks one short question before any route lesson:
  **Year 1–6**, **Year 7–9**, **Year 10–11 (GCSE)**, **Year 12–13 (A-level)**,
  **Other / just browsing**. It is one screen; the five choices and Skip all
  fit in the first 360×740 screen (`Skip` bottom at 677 px).
- One optional second question asks which exam or course the learner sits:
  GCSE, A-level, Cambridge IGCSE, IB, WAEC / NECO, KCSE, CBSE, CAPS, and an
  explicit **Not sure / skip**. On a 360 px phone all choices and Back fit in
  the current screen.
- The answer is stored on the device under `openmind:start-level:v1`. No
  account is created or needed. It shows as a small tappable line
  **Starting at GCSE · change** (or the matching band/course label). Change
  reopens the step with the current answer marked; Cancel keeps it.
- The selected route uses the stage public lessons already carry:
  - Year 1–6 → entry stage 0 **Foundations**; first lesson `place-value`;
    11 lessons. Physics has no stage-0 public lesson, so one plain line says:
    **“Physics has no lesson at Year 1–6 level yet. Nearest level: Core — showing those lessons instead.”**
  - Year 7–9 → stage 1 **Core**; first lesson `fraction-ops`; 15 lessons.
  - Year 10–11 (GCSE) → stage 2 **Development**; first lesson `standard-form`;
    15 lessons. It does **not** start at place value.
  - Year 12–13 (A-level) → stage 3 **Advanced**; first lesson `quadratics`;
    15 lessons.
  - Other / just browsing, and **Skip**, keep the original 18-step beginner
    route from `place-value` unchanged. Skip writes no answer and clears none
    of the device's lesson progress.
- No new lessons and no new translations were added. The new copy is English;
  in the Spanish interface run it stays English (the page declares `lang="en"`,
  `dir="ltr"`) with no broken layout, and the existing translated navigation
  remains in Spanish.
- Round 15's lesson first screen was not changed.

Files: `app/start/page.tsx`, `components/start-level.tsx`,
`components/beginner-path.tsx`, `lib/start-level.ts`,
`lib/start-level-routes.ts`, `app/globals.css`,
`scripts/compile-engines.mjs`, `scripts/public-learning-check.mjs`.

## Live deployment evidence after final code commit `aef42889`

`/api/health` returned `aef428898b58…` before the live runs below.

### Start step and route — 360 px and 1280 px, live

`/tmp/start-flow-check.mjs https://non-profit-bay.vercel.app` — **50 passed, 0 failed**
(25 checks at each width):

- fresh profile gets the where-are-you step before any route lesson; no
  `/concepts/` route link is present; no remembered line;
- all five year options are on one screen; optional question lists the
  existing exams plus Not sure / skip;
- Year 10–11 (GCSE) → GCSE: line reads exactly **“Starting at GCSE · change”**,
  first CTA/link is `/concepts/standard-form`, first lesson is **Standard form**,
  15 lessons, answer saved as `{"version":1,"band":"gcse","course":"uk-gcse"}`;
- reload remembers the line and the `standard-form` route;
- change marks the current answer; changing to Year 12–13 (A-level) + Not sure
  changes the line to **“Starting at A-level · change”** and the route to
  `/concepts/quadratics`;
- Skip shows the original 18-step route at `/concepts/place-value`, with no
  line and no stored answer;
- Other / just browsing shows the original 18-step route with
  **“Starting at just browsing · change”**;
- Spanish interface run: document language `es`, new step text in English
  fallback, same five choices, **no horizontal overflow** at either width.

### GCSE learner route through to a marked check — live

`/tmp/gcse-run.mjs https://non-profit-bay.vercel.app … standard-form`:

- route line `Starting at GCSE · change`, CTA **Start with Standard form →**,
  href `/concepts/standard-form`;
- first screen on the lesson: h1 top 168 px, walkthrough counter 1 / 14 at
  303 px, teaching title top **333 px** (inside the first 740 px);
- walkthrough try answers: **4 / 4 correct**
  (`3.6 × 10⁶`, `5,080`, `1.2 × 10⁴`, `1.1 × 10⁴, because its exponent is larger.`);
- marked check: **2 / 2 server-marked questions correct**;
- written self-check: model shown, **3 of 3 criteria ticked**.

One concurrent run of the same script hit a frame-read race and recorded no
walk answers; a clean retry on the same deployment passed 4 / 4.

### Round 15 invariants — all 136 lessons, live

`/tmp/measure-lessons.mjs --base=https://non-profit-bay.vercel.app`:

| Measurement | Live Round 16 |
| --- | --- |
| First teaching title top (px) | min 333 · median 333 · max 365 |
| First frame top (px) | min 288 · median 288 · max 320 |
| Marked assessment top (px) | min 880 · median 1089 · max 1336 |
| First teaching step in first 740 px | **136 / 136** |
| First frame in first 740 px | **136 / 136** |
| One visible marked-check link inside the walkthrough | **136 / 136** |
| Horizontal overflow | **0** |

### Gates and weight

- `npx tsc --noEmit`: exit 0.
- `npm run build`: exit 0.
- `npm run verify`: exit 0 on the final tree (see `/tmp/verify-r16-final.log`);
  includes the no-sound guard and `public-learning-check` **159 passed, 0 failed**.
- `npm run verify:design`: exit 0 (59 routes, ceiling 55 unchanged; no new page).
- `npm run verify:a11y`: **97 passed, 0 failed**.
- Production weight audit on local production server: **136 / 136 PASS**, average
  **102.2 KB**, heaviest `probability-basics` **115.9 KB**, **0 over 150 KB**;
  language sweep 54 checks, 0 failed.
- No sound was played by the checks; the no-sound guard is part of `verify`.

## Screenshots

Live captures in `screenshots/round16/`:

- `start-step-360.png`, `start-step-1280.png`
- `start-course-360.png`, `start-course-1280.png`
- `start-gcse-route-360.png`, `start-gcse-route-1280.png`
- `start-spanish-360.png`, `start-spanish-1280.png`

## Not done / still needed

- The new year/course copy is English-only for now, as required (“no new
  translations”). A Spanish (or other language) translation needs normal
  translation review later; until then English fallback is shown.
- The 136-lesson weight audit was run against local production; the live
  deployment was measured for the Round 15 layout invariants, not re-weighed
  byte-for-byte (lesson pages were unchanged in this round).
- No validated mastery or educator-review claim is made for the new route; it
  is a stage-matched selection of existing public lessons.
