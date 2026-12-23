# Teaching audit — round 13 (Spanish item feedback)

Live commit tested: `4683a9c7f6f0edaa74ccd56f7419aedc0fb2…` (Vercel `/api/health` confirmed this commit before the live checks below).

## 1. Translated feedback path

- New overlay: `lib/lessons/authored/es/assessment-feedback.ts` exports `ES_ASSESSMENT_FEEDBACK` and `applySpanishAssessmentFeedback(lesson)`. Pairs live in `assessment-feedback-1.ts` … `assessment-feedback-6.ts`, keyed `conceptId:itemId`.
- `lib/lessons/authored/es/index.ts` now maps `BASE_SPANISH_LESSONS → applySpanishTaughtPath → applySpanishAssessmentFeedback` into `SPANISH_LESSONS`. Every Spanish loader reads that array or `spanishLessonFor()`: the public lesson page, the plain HTML route (`app/lesson-html`), `app/api/progress` (item feedback in the verdict and `spanishLessonFor` for grading), `app/api/spanish-lesson`, print (`lib/print-locale.ts`) and the catalogue. No raw Spanish lesson file is loaded directly by any route.
- `lib/lesson-assessment.ts#clientAssessmentItem` now keeps `feedback` in the client view **only for items that carry no server key** (constructed responses and unkeyed short answers), so `SelfCheck` can reveal the feedback with the model answer. Marked items still get their feedback from the server verdict, never in the page payload.
- The plain-lesson client needed no new code: the verdict's `feedbackHtml(verdict)` and the `SelfCheck` checklist already render `verdict.feedback` / `item.feedback` in Spanish.

## 2. Spanish feedback written

- **80 / 80** Spanish short-answer end-check items now have a feedback pair: the 6 from round 11 plus **74 added by hand** in this round. Nothing was machine-translated.
- Correct lines give the working; incorrect lines name the likely slip (sign, borrowed ten dropped, denominator not made common, reversed ratio, forgotten `g`, wrong multiplier, wrong quadrant, etc.) and then the rule.
- Also fixed one English leak found while reading: `addition.ts` prompt `Calcula 76 plus 48.` → `Calcula 76 más 48.`
- Scan of all Spanish feedback strings for English words: 0 real leaks (one false hit, "has sumado", is Spanish).

## 3. Gates (final state)

| Gate | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `scripts/answer-key-check.mjs` | 22488 passed, 0 failed, 609 lessons |
| `scripts/multilingual-check.mjs` | 368 assertions, 0 failures |
| `scripts/verify-engines.mjs` | 5358 passed, 0 failed |
| `scripts/print-english-check.mjs` | PASS |
| `scripts/see-it-card-check.mjs` | pass |
| `scripts/lesson-audio-check.mjs` | pass |
| `scripts/catalogue-check.mjs` | 58 passed, 0 failed |
| `npm run build` | passed |

## 4. Live checks at 360 px

Opened on the live deployment at 360 × 740, local attempts cleared first:

- `concepts/functions?lang=es` — wrong answer `99` on `a1`: "Por qué todavía no está bien: Cambia la x por el valor indicado…" appeared; 360/360. Correct answer `f(3) = 11 y f(−1) = −5`: "Por qué está bien: Sustituye cada valor…"; 360/360.
- `concepts/photosynthesis?lang=es` — unkeyed item `a5` through `SelfCheck`: ticking a box gave "0 de 3 criterios marcados" (later count updates), **Mostrar la respuesta modelo** revealed the model answer and both Spanish feedback lines ("Por qué está bien…", "Por qué todavía no está bien…"); 360/360.
- `concepts/ratio?lang=es` — checklist labels in Spanish, tick + reveal works; 360/360.

Not viewed live: the other ~76 Spanish items and every Spanish page other than these three. The gate scripts cover the data and build; no walk-through saw each screen.

## 5. Still weak

- **The other 10 languages still have 0 item feedback** (ar, am, bn, fr, ha, hi, id, pt, sw, vi — 80 short-answer items each, about 800 pairs). The pattern from this round (one overlay file per language plus a map step in that language's index) can be copied, but no pair has been written for them.
- Feedback is hand-written and unchecked by a second reader or by learners. Some incorrect lines name the most likely slip, not every possible slip.
- The checklist ticks are not saved, so refreshing clears them.
- Five live screens confirm the mechanism; no learner has tested the wording or shown that these texts help a child learn.
