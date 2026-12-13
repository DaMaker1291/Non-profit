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

## What the audit still finds

Measured after the fixes, on 136 lessons. The 320 px sweep of all 136 lessons
(`audit/lesson-width-320.json`) reports **0 pages wider than 320 px and 0 pages
that failed to load**. On a throttled connection (400 kbit/s, 400 ms latency) the
three walked lessons reached a readable heading and a working audio control in
1.6–2.6 s, with no blank page.

| Fault | Count | Where |
|---|---|---|
| Instruction sentences over 12 words | **437** | 248 assessment prompts, 109 transfer prompts, 65 guided-practice prompts, 15 objectives. 132 lessons have at least one. |
| Duplicate accepted answer strings | 36 | e.g. `12x7` listed twice in `indices-intro`. Harmless to a learner; not fixed. |
| Page length before the marked check | 22,497–30,519 px | `decimals`, `atoms-elements`, `cells` (the walked lessons). Every lesson renders its full reference material flat. |
| Marked check lists every item on one screen | 1 lesson measured | `decimals`: four instructions visible at once. A one-item-at-a-time check is a design change, not a text edit. |
| Diagram placeability | all authored diagrams checked | The cell diagram and the fractions bar now carry position cues. Diagrams drawn from a figure spec (physics force arrows, circuits) label the parts whose positions the drawing already states; no case was found of a callout that could only be matched from a key. |

The 437 long instructions are the largest remaining reading fault. They are a
content-writing job: each prompt has to be rewritten so one instruction lands in
one short sentence, without losing the scenario it depends on. The list, with
word counts and lesson ids, is in `audit/lesson-audit.json`, and
`node scripts/lesson-full-audit.mjs` regenerates it.

## The blind walk

A learner with an empty profile, no subject knowledge and no access to lesson
source, keys or answer data walks three lessons at 320 px: what the screen says,
what the voice says, what the learner would do next. A step fails if it needs
outside knowledge, if the next action is unclear, or if the check can be guessed
from the layout. The second run is the reading-difficulty variant: one
instruction per screen, no timed screen, one-thumb reach at 320, check read
aloud.

| Run | Faults |
|---|---|
| Before (old code, same harness) | **31** — 3 page-length, 3 check-not-read-aloud, 3 check-far, 3 competing-actions, 18 small targets, 1 silent audio frame |
| After | **4** — 3 page-length, 1 multiple-instructions (decimals: four check prompts on one screen) |

The harness was changed in one way between the runs: the read-aloud control is
now looked for in the item's own block, not only in the box that contains the
answer input. The control exists in both runs' code paths; the first harness
could not see it. Everything else is the same file.

The remaining 4 are real. The page is long, and the check shows all its items at
once; neither is fixed by a text edit.

## Needs a person

- **A subject teacher for every lesson.** None has been reviewed. Depth,
  terminology, exam-board scope and whether an explanation lands are judgements
  no script or audit agent can make. The curriculum citation on each lesson
  names a specification; nobody has checked it against the specification.
- **The two chemistry rate fixes.** The premise is now physically possible
  (1.5 g of magnesium can lose 0.100 g of hydrogen). Whether a teacher would
  choose that mass and that precision for the class is a teacher's call.
- **The 437 long instruction prompts.** They need an author who knows what each
  item is testing to split the instruction without dropping the scenario.
- **The translated lessons.** Two languages (Spanish, French) have whole-lesson
  machine translations, unreviewed by a native-speaking teacher.
- **The audio.** Synthetic voice, English only. No listener has checked the
  pronunciation of formulae, and no learner has tested the audio-first route.

## What a learner can now do that they could not before

Read the marked check aloud, reach it from the end of the audio in one tap, and
label the cell diagram from the picture — instead of hunting a 30,000 px page
with no read-aloud and no positional cue.
