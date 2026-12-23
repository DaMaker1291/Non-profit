# Teaching audit — round 12 (item feedback, Spanish keys, guided self-check)

Live commit tested: `044a7d1076808819120c5177a81c57719a35…` (Vercel `/api/health` confirmed this commit before the live checks below).

## 1. Item-level feedback

- **330 / 330** short-answer end-check items in the English catalogue now carry a `feedback: { correct, incorrect }` pair. 18 had feedback before round 12 (16 added in round 11 plus 2 genetics); 312 were added in this round.
- The new pairs live in `lib/lessons/authored/assessment-feedback.ts` and batch files `assessment-feedback-1.ts` … `assessment-feedback-16.ts`, keyed `conceptId:itemId`. `lib/lessons/authored/index.ts` attaches them to `AUTHORED_LESSONS` only where an item has no feedback of its own, so no lesson file, id, answer, mark or key was edited for this part, and round-11 feedback is untouched.
- Each pair was written by hand: the incorrect side names the likely slip (sign, unit, wrong operation, reversed ratio, dropped term, etc.) and then gives the rule or a short re-teach; the correct side states the working. Language is the lesson language (English for these items).
- 51 of the 330 have no accepted keys. They render through the self-check component, which now shows the same feedback when the model answer is revealed; they are still not auto-marked.
- A working counter (`scripts/tmp-check-feedback.cjs`, removed before commit) reported `short-answer with feedback: 330 / 330` and `still missing: 0`.

## 2. Spanish fixes

All 43 `lib/lessons/authored/es/` lesson files were scanned for (a) short-answer items whose accepted keys are English-only on a Spanish lesson, (b) English guided-practice feedback, (c) the flagged wording.

Six Spanish files were fixed:

| File | Fix |
| --- | --- |
| `es/ratio.ts` | `a1` accepted `3 a 4`; `a3` accepted `40 y 32`, `40 y 32 libras` (English keys kept, as the draft gate requires) |
| `es/equations-stoich.ts` | `a2`, `a3` accepted the Spanish prose versions of the worked sentence (English prose kept) |
| `es/functions.ts` | 3 English `guidedPractice.feedback.correct` strings translated |
| `es/trig-ratios.ts` | 3 English `guidedPractice.feedback.correct` strings translated; "pecado" for sine replaced with "sen / seno" |
| `es/trig-identity.ts` | 3 English `guidedPractice.feedback.correct` strings translated; "pecado" replaced with "sen / seno" |
| `es/circle-theorems.ts` | 3 English `guidedPractice.feedback.correct` strings translated |

Re-scan result: English-looking strings (outside accepted keys) **0**, feedback leaks **0**, `pecado` **0**. `Woodland` remains only inside intentionally retained English accepted keys of `biodiversity` (Spanish keys are present beside them). `cuadrado` hits are legitimate ("square"); the quadrat is "cuadrante"/"cuadrante de marco". Other flagged terms from round 11 have 0 hits.

## 3. Guided self-check

- `components/authored-assessment.tsx#SelfCheck` now shows the marking criteria as a checklist with one tick box per criterion and a live "n of N criteria ticked" count. The model answer (and the item's feedback, where present) is hidden until the learner presses **Show model answer**.
- The public signed-out constructed-response branch, which still had the old `<details>` block with the model answer first, was switched to the same `SelfCheck`.
- The public `/concepts/<id>` page is plain server HTML plus `public/lesson-client.js`. Because React state does not run there, the model block is rendered hidden in the HTML and `lesson-client.js` got delegated handlers for the tick count and the reveal button (`initSelfCheck`). Labels exist in all 15 interface languages.
- Ticks are deliberately not stored or sent anywhere; nothing is scored or recorded.

## 4. Gates (final state)

| Gate | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `scripts/answer-key-check.mjs` | 22488 passed, 0 failed, 609 lessons |
| `scripts/multilingual-check.mjs` | 368 assertions, 0 failures |
| `scripts/verify-engines.mjs` | 5358 passed, 0 failed |
| `scripts/print-english-check.mjs` | PASS, no English leaks |
| `scripts/see-it-card-check.mjs` | pass |
| `scripts/lesson-audio-check.mjs` | pass |
| `scripts/catalogue-check.mjs` | 58 passed, 0 failed |
| `npm run build` | passed |

## 5. Live checks at 360 px (what was actually opened)

Opened on the live deployment with a 360 × 740 viewport, cleared local attempts first:

- `concepts/functions` — wrong answer `99` on item `a1`: "Why this is not yet right: Replace x with the input each time…" appeared; `scrollWidth = clientWidth = 360`.
- `concepts/quadratic-graphs` — wrong answer `-3 and -4` on `a1`: the roots feedback appeared; 360/360.
- `concepts/ratio` — constructed-response `a2`: 3 tick boxes; ticking gave "1 of 3 criteria ticked"; **Show model answer** revealed the model answer; 360/360.
- `concepts/ratio?lang=es` — `a1` accepted `3 a 4` ("Correcto"); constructed-response checklist showed Spanish labels, "1 de 3 criterios marcados" and the Spanish model answer; 360/360.
- `concepts/trig-ratios?lang=es` — page text has no "pecado"; "sen/seno" present; 360/360.

**Not checked live:** the other ~320 changed items and the other 10 languages' pages. The gate scripts cover them for data and build integrity, but no human or browser walk-through saw each screen.

## 6. Still weak

- **Translated lessons still have almost no item feedback.** The round-12 overlay is English only. The 43 Spanish lessons have 80 short-answer items with only 6 feedback pairs; the 10 other translated languages have 80 short-answer items and 0 feedback each. A Spanish learner who answers wrongly still sees only the model answer and criteria, not a reason. Translating ~1,040 feedback pairs by hand is the largest remaining gap.
- The overlay is a data registry, not inline in lesson files. It works through `AUTHORED_LESSONS`, but any code path that imports a raw lesson file directly instead of the exported `AUTHORED_LESSONS` will not see the feedback (the Spanish path is one such case and is why translated items show none).
- Feedback quality is hand-written and unverified by a second reader or by learners. Some items were written from the item's prompt, answer and marking; where the wrong answer could fail in several ways, the incorrect text names the most likely slip rather than every one.
- 51 unkeyed short-answer items are still not auto-marked: feedback is shown only after the learner reveals the model answer.
- The checklist ticks are not saved. Refreshing clears them, and teachers receive no record of which criteria a learner thought they met.
- A live walk-through on five screens confirms the mechanism works; it does **not** prove that a child learned anything, nor that these texts read well to a 12-year-old. That needs learner testing.
