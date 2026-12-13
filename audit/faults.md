# Lesson faults — every lesson, 13 December 2026

This file records what a full audit of the 136 authored lessons found, what was
fixed, and what is still wrong. It is not a claim that the lessons teach well.
**No subject teacher has read any of these 136 lessons** (`reviews: []`,
`educator_reviewed: 0`), so nothing here is a teacher's judgement.

## Scope and method

- **136 of 136 lessons**, all five subjects: maths 68, physics 18, chemistry 16,
  biology 16, computing 18.
- `scripts/lesson-full-audit.mjs` (new, repeatable) reads the same compiled
  modules the app serves and writes `audit/lesson-audit.json`. It checks: an
  authored lesson and a plan exist, every audio caption is the lesson's own
  words and at most two sentences, every marked item has a key, accepted answers
  are not duplicated, gap/matching/ordering/diagram items are complete, every
  drawn practice item has four distinct options and a valid key, and every
  instruction sentence is 12 words or fewer.
- Every authored lesson file was read for factual and internal errors, by
  subject. Only a fault defended by a quoted sentence and working was recorded.
- A browser sweep of all 136 lessons at 320 px (`audit/lesson-width-320.json`).
- A throttled-connection load of the three walked lessons (400 kbit/s,
  400 ms latency).
- The blind walk, before and after, in `audit/blind-walk/blind-walk.json`.
- What this cannot do: judge whether a lesson is *true*, at the right depth, or
  well taught. It can find an arithmetic slip, an impossible premise, a key that
  does not answer its own prompt, and a broken screen. It cannot replace a
  teacher reading the lesson.

## Fixed in this pass (24)

| Lesson | What was wrong | Severity | Fix |
|---|---|---|---|
| `place-value` | Practice feedback said “nine hundred and ninety-nine versus one hundred” for 4,099 vs 4,100. The numbers do not exist in the item. | P2 | Feedback now names 4,099 and 4,100 and the empty hundreds column. |
| `place-value` | Prompt said “no comma”, the key accepted `3,040`. | P2 | Prompt asks for the number; the comma-normalising key is consistent. |
| `multiplication` | “115 … barely more than a quarter” of 322; it is about a third. | P2 | “about a third”. |
| `fractions` | Diagram callouts could not be placed: a label about “the numerator” sat over one shaded cell, with nothing to distinguish it from “one equal part”. | P1 | One callout is above the bar, one below; labels name the shaded count and the whole bar. |
| `fractions` | A marked one-box item asked for the fraction *and* an explanation, so a correct explanation was marked wrong. | P1 | The prompt asks for the fraction; the explanation stays in the marking notes. |
| `chemistry-rates-reaction` | Worked example: 0.080 g of magnesium “loses 0.080 g” — the whole sample, impossible (0.080 g Mg gives at most 0.0066 g H₂). | P1 | Sample is 1.2 g; the arithmetic and answer are unchanged. |
| `chemistry-rates-reaction` | Check item: 0.10 g of magnesium loses 0.10 g — the same impossible premise, and the item is marked. | P1 | Sample is 1.5 g, loss 0.100 g; key still 0.0040 g/s. |
| `biology-breathing-gas` | Model answer called glucose uptake “gas exchange”. | P1 | Carbon dioxide leaves by diffusion; glucose is nutrient uptake, not gas exchange. |
| `biology-photosynthesis` | Model answer said photosynthesis “will eventually stop” and then “a low rate may persist”, contradicting itself; in a sealed lit container it reaches the compensation point. | P1 | Compensation point stated; no claim that photosynthesis stops. |
| `growth-decay` | log(0.2)/log(0.85) printed as 10.2 hours; it is 9.9. | P1 | 9.9 hours (200 × 0.85^9.9 ≈ 40 mg). |
| `transformations` | A 90° clockwise rotation of A(1,1), B(3,1), C(1,2) was described as “still clockwise”; the vertex order is anticlockwise before and after. | P2 | “still turns the same way, anticlockwise” (worked example and model answer). |
| `what-is-code` | The code starter already passed its own test, so the marked code item could be submitted with no work. | P1 | Starter stops at 8; the learner must repair the bound to reach 30. |
| `conditionals` | Prompt asked for a program reading input, the model answer read input, and the test expected `label(90/50/49)` — following the prompt could not pass. | P1 | Prompt asks to repair the boundary bug in the starter; model answer is the repaired function. |
| `algorithms-search` | The “one-item range” listing had no equality check, so as printed it could never return an index. | P1 | The listing now carries `if items[mid] == target: return mid`, leaving only the named bug. |
| `algorithms-search` | “for the three calls shown” — no calls were shown in the prompt. | P2 | “for the three calls in the starter program”. |
| `functions-code` | A trace printed a parameter as a call: `12 × count(5)`. | P2 | `12 × 5 = 60, because count = 5`. |
| `cybersecurity` | “a malicious insiders”. | P2 | “a malicious insider”. |
| `motion-graphs` | The hook's velocity–time description (speeds up, cruises, stops) did not match its own distance–time journey (stops at the light, then cruises). | P2 | Speeds up, stops at the light, waits, accelerates and cruises. |
| `motion-graphs` | One accepted order for a two-part answer; “24 m and 0 m” was marked wrong. | P2 | Both orders accepted. |
| `waves-basics` | “longitudinal and transverse” was marked wrong; only one order accepted. | P2 | Both orders accepted. |
| `energy-conservation` | Sibling items accept a bare number; “117.6” and “118” were marked wrong here. | P2 | Bare values and their unit forms accepted. |
| `decimals`, `atoms-elements`, `cells` | 14 instruction sentences over 12 words in the three lessons the blind walk uses. | P1 (reading) | Split into sentences of 12 words or fewer; words unchanged. |
| all supplemental lessons (121) | The generated objective — `Explain the idea "X", then use it in a problem and say why the method works.` — was 16–19 words and identical for every lesson. | P1 (reading) | `Explain the idea "X". Use it in one problem and say why the method works.` |
| `completing-square` | One audio caption was 33 words, over the 32-word frame budget. | P2 | Its source sentence is now “In x² + 6x + 5 the constant is 5, not 9.” |
| Every lesson at 320 px (7 computing lessons) | The prompt row did not wrap, so the “Read question” control pushed the page to 322–399 px wide. | P1 (layout) | The row wraps and the prompt can shrink; the 7 affected lessons measure 320 px. |

Also fixed in the same pass, in the shared lesson UI (not lesson content):

- Every marked check has a **read-aloud control** beside its prompt (38 px →
  44 px at 320).
- The end of the audio sequence carries **one next action**, “Next: try the
  check”, in the row the learner's thumb is on.
- The cell diagram's callouts carry **position/shape cues** (“the outer edge”,
  “the jelly inside”, “the round centre”, “the bean-shaped body”), so a learner
  can place a word without seeing the answer.
- The lesson map scrolls inside its card instead of widening the page.

## This pass: the read, one step at a time

The owner's decision on page length was: split it. Every lesson is now read in
steps, and the steps are the lesson's own order.

**How it works.** `components/lesson-steps.tsx` renders nine steps:

1. Start here — what the learner already has on this concept, what the lesson
   builds on and leads to, the objective, the opening situation.
2. What this builds on — the authored prior-knowledge checks.
3. See it — the subject figure, the learning map, the interactive model, the
   representation blocks.
4. The idea — the explanation, its terms, the repair for a live slip.
5. Worked example — the live example and the authored ones, each step with its
   *why*.
6. Try it with me — guided practice with a hint per item.
7. Where it goes wrong — the misconceptions, with why each one fails.
8. Recap — transfer, spaced retrieval, the three things to keep, provenance.
9. Your check — the marked check, one question at a time.

The bar says **"Step 3 of 9 · See it"**, a `Read this step` control reads the
step on screen, and **`Next: <the next step>`** both advances and reads the new
step aloud. Back moves one step. The last step IS the check, so the teaching ends
where the questions are, and the audio's end-of-lesson link moves the stepper to
it (`#lesson-assessment`). Only the active step is laid out; every step stays in
the markup, so `hidden` alone decides what is seen and a reload, a print or a
cached copy has all nine. A concept with no authored lesson renders the same
markup flat (`flat` prop): there is no long read to split, and the stepper must
not invent steps for it.

**Every fact is kept.** The step split moved blocks into their step; it removed
none. The one content change is that the first worked example is open and the
second and third carry a labelled "N more worked examples" heading, and the five
reference sections (representations, transfer, retrieval, summary, provenance)
carry their own visible headings. The misconceptions and the guided practice are
open, on their own steps, before the check.

Measured at 320 px, all 136 lessons (`audit/lesson-width-320.json`):

| | Before the step split | After |
|---|---|---|
| Tallest page | **38,589 px** (`probability-basics`) | **8,353 px** (`hormones`) |
| Median page | 23,817 px | 7,450 px |
| Shortest page | 17,901 px | 6,640 px |
| Pages over 12,000 px | 136 of 136 | **0 of 136** |
| Pages that scroll sideways, or fail to load | 0 / 0 | 0 / 0 |

The tallest step that is not the chrome is 9,944 px (`cells`, the idea); the page
height at a step includes the audio player and the lesson studio, which sit
outside the steps and are therefore available on every one.

**The check is still one question at a time**, `Question n of N`, with Next and
Back; the other items stay mounted and hidden so a typed answer survives going
back.

**437 long instructions became 0.** Every imperative sentence over twelve words
in the 136 lessons is now twelve or fewer, one instruction per sentence. No
answer, accepted string, key, option, diagram, code starter or fact changed. The
before/after record is `audit/sentences.md` (437 rows, by subject, plus the 15
plan objectives).

## The blind walk, on the stepped lesson

The walk is rewritten to the new order: it opens a lesson, reads the step count
and the bar, and **walks the steps with the Next a learner presses**, measuring
each screen where it lands — words on the step, height, width, tap targets, the
read-aloud, the instructions on screen, and whether the last step is the check.
Then it plays a frame of audio and answers the check.

| Run | Faults |
|---|---|
| Before (flat page, old harness) | **31** — 3 page-length, 3 check-not-read-aloud, 3 check-far, 3 competing-actions, 18 small targets, 1 silent audio frame |
| Before the step split (flat page, current harness) | **3** — all page length |
| After (stepped lesson) | **0** |
| Reading-difficulty variant, after | **0** |

All three lessons reached nine steps, played audio, and marked a check. The
harness changes are recorded because a harness that drifts is not evidence: it
walks the steps instead of one page; it counts instructions inside the active
step only, and does not count the "By the end you can" card as actions (a goal
is not an instruction); it asks for the **visible** check control, because the
paged check hides the rest.

## The walk is written to the steps, and it runs green

`scripts/lesson-walk.mjs` walks the stepped lesson, not the old flat page: it
reads the bar ("Step 3 of 9 · See it"), presses the same Next a learner presses,
measures each step where it lands, reads every step's words and read-aloud, and
follows the end-of-audio link into the check. Three harness faults had to be
fixed for it to report the page instead of itself:

- The selectors asked for `main h1` and `main …`. The concept page has had no
  `<main>` element since `8a99341`, so every lesson read as "no heading".
- A press could land in the frame where the new step is repainting: the control
  existed and measured 0×0. `goStep` now centres the control, retries three
  times and falls back to `element.click()`, and still fails if the step does not
  move. The navigation can also arrive after the step markup, so it now waits up
  to 5 s for the control before calling it missing, and the practice door reloads
  the page twice before it counts as a fault.
- The list of typed answers copied keys the lessons no longer carried: 37 of 46
  lessons were answered with a value their own `a1` refuses, so the walk waited
  for a verdict that never came and the run ended there. Each key is now the
  lesson's own first accepted spelling, and a refused answer records one fault
  and moves to the next lesson instead of ending the run.

| Run | Result |
|---|---|
| Before the rewrite (flat page, current harness) | 31 faults — 3 page-length, 3 check-not-read-aloud, 3 check-far, 3 competing-actions, 18 small targets, 1 silent frame |
| After, first stepped runs | failures at 3,192–3,288 assertions, 1–3 faults, all harness or stale-key |
| **Final: `npm run test:isolated -- --only lesson`** | **3,290 passed, 0 failed, RC 0** |

## A downloaded lesson teaches in steps with the network off

The stepped read needs the server: the steps and their audio are composed on
`/learn`, so a cached copy of that route cannot carry them. The downloaded page
(`app/offline/study/page.tsx`) therefore renders the **same `LessonSteps`
component** with four steps built from the stored pack — Start here, The idea,
See it, Where it goes wrong — and the saved check stays below them, never hidden.

Measured with the network actually off (`.freebuff/offline-steps.mjs`, production
build, cold browser restart, page and service-worker targets both cut):

| Claim | Measured |
|---|---|
| The cached page opens with no connection | ✓ |
| It is stepped, and the bar says where the learner is | 4 steps, "Step 1 of 4 · Start here" |
| Next moves through all four steps | Step 1 → 4, each named |
| Next reads the new step aloud | 3 utterances, 609 words |
| The saved check marks offline | ✓, still offline while it marked |
| **Total** | **20 passed, 0 failed** |

`OPENMIND_BASE=http://127.0.0.1:4173 npm run verify:offline-assessment-browser`
also passed on the same build: **49 passed, 0 failed**.

The service worker registers only in a production build, so both measurements
ran against `.next/standalone/server.js`, not `next dev`.

**Layout fix, measured:** the scatter plot's tick labels overlapped by 2 px at
320 px on `quadratic-graphs` (`-2` over `-1`). The x-axis label row moved from
`plot.y + plot.h + 17` to `+30` in `components/lesson-figure.tsx`; measured on
`quadratic-graphs`, `scatter-correlation` and `data-charts` at 320 px, no two
labels overlap and every label is still drawn.

## What the audit still finds

| Fault | Count | Where |
|---|---|---|
| Page over 12,000 px at 320 px | **0 of 136** | Was 136. |
| Instruction sentences over 12 words | **0** | Was 437. |
| Marked check shows every item at once | **0** | One question at a time. |
| Duplicate accepted answer strings | 36 | e.g. `12x7` twice in `indices-intro`. Harmless; not fixed. |
| Page scrolls sideways at 320 px | 0 of 136 | `audit/lesson-width-320.json`. |
| Page fails to load | 0 of 136 | Same sweep. |

## Needs a person

- **A subject teacher for every lesson.** None has been reviewed. Depth,
  terminology, exam-board scope and whether an explanation lands are judgements
  no script can make.
- **The step labels.** Nine labels are the same words on every lesson ("See it",
  "The idea"). They are honest, and a teacher may want a subject-specific label
  where the step is doing something particular.
- **The shortened sentences.** The wording is mine, not a teacher's.
  `immune-health` a5, `ecosystems` a3, `genetics` a6, `ionic-bonding` a3 and
  `covalent-bonding` a6 are the five compressed hardest; each is in
  `audit/sentences.md`.
- **The translated lessons.** Two languages (Spanish, French) have whole-lesson
  machine translations, unreviewed by a native-speaking teacher.
- **The audio.** Synthetic voice, English only. No listener has checked how the
  formulae are pronounced.

## What a learner can now do that they could not before

Read one step of the lesson at a time, know they are on step 4 of 9, have that
step read aloud, and press one Next that takes them to the worked example —
instead of scrolling a 28,000 px page to find where the idea ends.
