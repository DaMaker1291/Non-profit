# Teaching audit — round 11

Date: 2026-12-23. Base commit: `999d9e7a`. Live: https://non-profit-bay.vercel.app

## How this audit was done

- **Chosen lessons (13, different subjects and levels):**
  - Commonly taught: `fractions` (maths, KS3), `linear-equations` (maths, KS3), `forces-basics` (physics, KS3/GCSE).
  - Thin/short early-catalogue lessons: `order-ops` (#30), `sound-acoustics` (#9), `gravity-fields` (#16).
  - Machine-translated Spanish drafts: `es/biodiversity`, `es/sequences`, `es/sim-equations-quad`.
  - Subject/level spread: `cells` (biology), `periodic-table` (chemistry), `variables` (computing), `quadratics` (maths).
- **Reading:** every learner-visible step of all 13 lessons was extracted from the compiled lessons (intro, each taught section: paragraphs, question-first frame, choices with `why`, rule, formula, quickGo; worked examples and step `why`; misconceptions; guided practice prompt/hint/answer/feedback; end-check items, answer keys, model answers and marking; retrieval and transfer) and read.
- **In-app check questions:** the public lesson page (`/concepts/<concept>` and `?lang=es`, served by the plain-lesson client) was opened in a browser at **360 px** width. Wrong answers were submitted on purpose for the marked end-check items of `fractions` (a4), `es/sequences` (a1), `es/sim-equations-quad` (a1) and `es/biodiversity` (a3), and checked for layout overflow. Earlier in the round the `fractions` walkthrough studio (frame 2 wrong choice) and end check (a4) were also tried at 360 px.
- **Honesty note:** this is a walk-through of the lesson flow and the app's feedback, not a test of learning. A walk-through does not prove that a child learned from the lesson. No teacher, learner or native speaker reviewed this round.
- **Not done in the browser:** guided-practice attempt-first prompts and all 13 lessons' end checks were not each clicked through in a browser; those steps were checked from the code and the compiled content.

## Row per lesson

Columns: explains before asking · worked example · feedback reason · re-teach · teach-back / end check · where it fails (before fixes).

| Lesson | Explains before asking | Worked example | Feedback reason | Re-teach | Teach-back / end check | Where it fails (before fixes) |
|---|---|---|---|---|---|---|
| `fractions` | Yes: idea paragraphs, then question-first frame with 4 choices and `why` on every choice | Yes: worked example with step-by-step `why`; formula panel with meaning and example | Yes in the taught path, quickGo and guided practice. End-check a4 wrong answer gave only "Not yet", the model answer (8/12) and marking criteria | Yes: `why`, rule, misconception correction and contrast; quickGo after the frame | Yes: guided practice plus 5-item end check (diagram marked, a4 marked, 3 written with marking) | Marked end-check a4 had no item-level reason for a wrong answer (e.g. 6/12). Fixed. |
| `linear-equations` | Yes: taught frame with 4 choices and reasons; rule and formula | Yes: worked steps with reasons, plus formula meaning/example | Yes in taught path and practice. End-check a2, a3: no item-level wrong-answer reason | Yes: rule, misconception correction and contrast | Yes: guided practice, end check (2 marked short answers, 1 written) and transfer | a2 and a3 missing specific wrong-answer feedback. Fixed. |
| `forces-basics` | Yes: question-first taught frames, 4 choices with reasons | Yes: worked example with step reasons; equation panel | Yes in taught path and practice. End-check a2 had no item-level wrong-answer reason | Yes: rule and misconception correction | Yes: guided practice, end check (a2 marked, diagram marked, 2 written) and transfer | a2 missing specific wrong-answer feedback. Fixed. |
| `order-ops` (early catalogue) | Yes: 4-choice taught frames with `why`, rule panels | Yes: worked example with reasons | Yes in taught path and practice. End-check a1 and a3 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (2 marked short answers, 1 written) and transfer | a1 and a3 missing specific wrong-answer feedback. Fixed. |
| `sound-acoustics` (early catalogue) | Yes: taught frames with choices and reasons, rule and formula | Yes: worked example with reasons | Yes in taught path and practice. End-check a1 and a2 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (2 marked short answers, 2 written) and transfer | a1 and a2 missing specific wrong-answer feedback. Fixed. |
| `gravity-fields` (early catalogue) | Yes: taught frames, choices with reasons, formula | Yes: worked example with step reasons | Yes in taught path and practice. End-check a1 and a2 had no item-level wrong-answer reason | Yes: rule and misconception correction | Yes: guided practice, end check (2 marked short answers, 1 written) and transfer | a1 and a2 missing specific wrong-answer feedback. Fixed. |
| `cells` | Yes: taught frames with 4 choices and reasons | Yes: worked example with reasons | Yes in taught path and practice. End-check a3 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (a3 marked, 3 written) and transfer | a3 missing specific wrong-answer feedback. Fixed. |
| `periodic-table` | Yes: taught frames with choices and reasons | Yes: worked example with reasons | Yes in taught path and practice. End-check a4 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (a4 marked, 3 written) and transfer | a4 missing specific wrong-answer feedback. Fixed. |
| `variables` | Yes: taught frames with choices and reasons | Yes: worked example with trace steps | Yes in taught path and practice. End-check a2 and a3 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (a2 and a3 marked; a4 is written/self-marked with marking criteria) and transfer | a2 and a3 missing specific wrong-answer feedback. Fixed. |
| `quadratics` | Yes: taught frames with choices and reasons; formula | Yes: worked example with reasons | Yes in taught path and practice. End-check a2 and a3 had no item-level wrong-answer reason | Yes: misconception correction and contrast | Yes: guided practice, end check (2 marked short answers, 3 written) and transfer | a2 and a3 missing specific wrong-answer feedback. Fixed. |
| `es/biodiversity` (machine draft) | Yes: Spanish taught frames with 4 choices and reasons | Yes: Spanish worked example with step reasons | Yes in guided practice, but the three `feedback.correct` texts were still English. End-check a2, a3 had no item feedback | Yes: Spanish misconception correction and contrast | Yes: guided practice and 4-item end check | **Broken Spanish/answer keys:** A2 and A3 accepted only English keys, so a Spanish answer ("72 margaritas por metro cuadrado", "bosque x") was marked wrong; A3 prompt said "la especie tiene" (singular), used "Woodland X/Y" and A1 used "Woodland B" and "maderas" for woodland; `cuadrado` was used for *quadrat* (key term is `cuadrantes`); "Variety" heading; "equidad" for evenness; A3 accepted English sentences. Fixed. |
| `es/sequences` (machine draft) | Yes: Spanish taught frames and rule | Yes: Spanish worked example with step reasons | Yes, but GP1–GP3 `feedback.correct` were English; end-check a1, a3 had no item feedback | Yes: Spanish misconception correction and contrast | Yes: guided practice and 3-item end check | **Broken Spanish:** "4norte + 2", "norte + 4", "4norte − 1" (n became "norte"); "proporción"/"relación" for common ratio (should be `razón`); "El próximo trimestre" for next term (`término`); "un puesto" for position (`posición`); "regla de posición a mandato"; English accepted/feedback answers. Fixed. |
| `es/sim-equations-quad` (machine draft) | Yes: Spanish taught frames and rule | Yes: Spanish worked example with step reasons | Yes in guided practice; end-check a1, a3 had no item feedback | Yes: Spanish misconception correction and contrast | Yes: guided practice and 3-item end check | **Broken Spanish:** A3 accepted list contained the full English sentence and English pair; "Reordenalo" missing accent (`Reordénalo`) in GP1 and GP2 hints. Fixed. |

## What was changed

### 1. End-check feedback (app + content)

Found: a wrong answer on a marked short-answer end-check item showed "Not yet — recorded as a wrong first attempt", "Review the wrong move ↑", the model answer and marking criteria, but **no item-level reason why that answer was wrong**. `AssessmentItem.feedback` existed in the contract, but only 2 of 330 short-answer items had it, and it was never sent to the browser or rendered in the marked verdict path.

Fix:
- `app/api/progress/route.ts`: the `lessonCheck` response now returns `item.feedback` **after** the item is answered (it is still withheld from the question payload, so the key is not leaked).
- `lib/api/client.ts`: added optional `feedback` to `LessonCheckResult`.
- `components/authored-assessment.tsx`: renders the item feedback in the marked verdict block ("Why this is right" / "Why this is not yet right"), translated for all interface languages.
- `public/lesson-client.js`: the public lesson page uses its own plain client, so the same feedback paragraph was added there (short-answer, interaction and structured verdicts), with translations for es/fr/pt/sw and the 8 `tr()` languages.
- Added `feedback: { correct, incorrect }` to the short-answer end-check items of the 13 audited lessons: fractions a4; linear-equations a2, a3; forces-basics a2; order-ops a1, a3; sound-acoustics a1, a2; gravity-fields a1, a2; cells a3; periodic-table a4; variables a2, a3; quadratics a2, a3; es/biodiversity a2, a3; es/sequences a1, a3; es/sim-equations-quad a1, a3.

### 2. Machine-translated wording and answer keys (hand edits only)

No model calls were used for translation. Hand edits kept lesson structure, ids, numbers, answers, marks and the recorded key terms in `reports/SPANISH_SOURCES.md` (`diversidad`, `cuadrantes`, `densidad`; `secuencia geométrica`, `secuencia cuadrática`, `segunda diferencia`; `sustitúyela` / `cuadrática` / `raíces` where present). English keys were kept in the accepted lists because the translation gate requires every English key to remain accepted; Spanish keys were **added** alongside them.

- `lib/lessons/authored/es/biodiversity.ts`: localized guided-practice `feedback.correct`; translated "Woodland" as "bosque"; "maderas" → "bosques" / "del bosque"; `cuadrado` → `cuadrante` throughout (including A2, prompt, worked example, retrieval); "contar personas" → "contar individuos"; "Variety" → "La variedad"; "equidad" → "uniformidad"; fixed A3 singular agreement; added Spanish accepted answers for A2 and A3; added a2/a3 feedback.
- `lib/lessons/authored/es/sequences.ts`: fixed "norte" → "n" (choices and answers); `proporción`/`relación` → `razón` for common ratio; "trimestre" → "término siguiente"; "puesto" → "posición"; "mandato" → "término"; localized GP1–GP3 `feedback.correct`; added a1/a3 feedback.
- `lib/lessons/authored/es/sim-equations-quad.ts`: replaced the English accepted sentence in A3 with Spanish variants (the English originals are also accepted for gate compatibility); fixed "Reordenalo" → "Reordénalo" in GP1 and GP2; added a1/a3 feedback.

### 3. What was not changed

- No English lesson was found to be facts-only, missing a worked example, missing re-teaching, or missing an end check. All 136 English lessons have a taught path (18 physics, 16 chemistry, 16 biology, 18 computing, 68 maths), `why` on taught choices, step `why` in worked examples, misconception corrections, guided-practice feedback and an end check. So no lesson needed a new explanation, worked example or end check.
- English lesson content was otherwise left untouched; only `feedback` fields were added to the assessment items listed above.

## Phone check (360 px)

Opened in a browser at viewport 360 × 740 on the public lesson page:

- `concepts/fractions`: scroll width 360 / client width 360 (no horizontal overflow); walkthrough wrong choice and end-check a4 wrong answer worked; after the fix, a4 with `6/12` shows "Why this is not yet right: …".
- `concepts/sequences?lang=es`: overflow 360/360; a1 with `48` shows Spanish verdict, the new reason ("Por qué todavía no está bien: …") and the model answer 58.
- `concepts/sim-equations-quad?lang=es`: overflow 360/360; a1 wrong pair shows the new Spanish reason and (3, 9) y (−2, 4).
- `concepts/biodiversity?lang=es`: overflow 360/360; a3 with "bosque y" shows the new Spanish reason and "El bosque X…".

## Gates (all run after the changes)

| Gate | Result |
|---|---|
| `npx tsc --noEmit` | exit 0 |
| `node scripts/see-it-card-check.mjs` | 2174 cards checked, 0 failures |
| `node scripts/verify-engines.mjs` | 5358 passed, 0 failed |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures (473 translated pairs) |
| `node scripts/print-english-check.mjs` | 0 English leaks (473 pairs, 1443 print pages, 197240 segments) |
| `node scripts/answer-key-check.mjs` | 22488 passed, 0 failed |
| `node scripts/lesson-audio-check.mjs` | 107174 passed, 0 failed |
| `node scripts/catalogue-check.mjs` | 58 passed, 0 failed |
| `npm run build` | completed successfully |

## What is still weak

- **Most end-check items still lack item-level feedback.** Only the short-answer items of the 13 audited lessons (plus 2 genetics items) now carry `feedback`. The other ~310 short-answer items (and the constructed-response items) still show the model answer and marking criteria rather than a targeted "why your answer is wrong". The app now supports it; the content needs authoring lesson by lesson.
- **Constructed-response end-check items are self-marked** (marking criteria + model answer, no computer verdict). That is deliberate, but a learner working unaided may not judge their own answer accurately.
- **The Spanish drafts are still machine drafts.** This round fixed the defects seen in the three audited lessons; the other 40 Spanish lessons were not re-read line by line, and none of the translated lessons has native-teacher review.
- **Browser coverage was partial.** Wrong answers were tried in the app on 4 of the 13 lessons at 360 px; the rest were checked by reading the compiled learner flow and the code. Guided-practice attempt-first prompts were not clicked for every lesson this round.
- **A walk-through does not prove learning.** These checks show the lessons now explain, show worked examples, say why an answer is wrong and re-teach in the tested paths; only learners using the lessons can show whether they learn from them.
