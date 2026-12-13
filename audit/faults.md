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

## This pass: every instruction, the page, and the check

Three faults the audit and the walk named, cleared at the source.

**437 imperative sentences over 12 words, in 132 lessons.** Every one is now 12
words or fewer, one instruction per sentence; a long instruction was split at a
full stop, never at a comma. No answer, accepted string, mark scheme, option, gap
key, diagram spec, code starter, item id or target changed, and no subject fact
was dropped. The full before/after record is `audit/sentences.md`, one row per
prompt, 437 sentences: 248 marked items, 109 transfer, 65 guided practice, 15
objectives. The machine audit now reports **0**. The 15 objectives are in
`lib/lesson-plans.ts`; the rest are in the lesson that owns them.

**A check that showed every question at once.** The marked check printed all of
its items, so a phone showed four prompts above one answer box, and the check
alone was 4,000 px. It now shows **one question at a time**, numbered, with
`Question n of N` and a `Next question` / `Back` pair after each. The other
items stay mounted and are `hidden`, so a typed answer survives Back, and a
hidden item is out of the layout, the tab order and the accessibility tree. The
read-aloud control stays on each question; the end of the audio keeps its one
next action. `decimals`' first item asked two things in two sentences, which is
two instructions on one screen: it is now one sentence.

**A page that was 30,000 px tall.** Four changes, none of which removes a fact:

- The five **reference** sections of the authored lesson — what the idea looks
  like, the transfer challenge, spaced retrieval, the summary, the provenance —
  are folded behind their own visible headings on the lesson page ("Somewhere
  else · 2 challenges", "Open"). Nothing is deleted; each heading says what it
  holds and one tap opens it. The public lesson page still shows them open.
- Of the authored **worked examples**, the first is open and the rest carry a
  labelled "N more worked examples" heading. Every step and every *why* is kept.
- The phone reading density: 1.62 line height and a 10 px paragraph gap at
  640 px and below, instead of 1.75 and 14 px.
- The check no longer prints its items at once (above), which removed 3,300 px
  from the page on its own.

Measured at 320 px, all 136 lessons, before and after
(`audit/lesson-height-320-before.json` → `audit/lesson-width-320.json`):

| | Before | After |
|---|---|---|
| Tallest page | **38,589 px** (`probability-basics`) | **28,108 px** (`evolution`) |
| Median page | 23,817 px | 18,057 px |
| Shortest page | 17,901 px | 14,546 px |
| Pages over 12,000 px | 136 of 136 | 136 of 136 |
| The three walked lessons | 30,519 / 23,885 / 26,341 px | 20,872 / 18,992 / 21,124 px |
| Pages that scroll sideways, or fail to load | 0 / 0 | 0 / 0 |

**The 12,000 px target was not met, and it cannot be met without a decision.**
The walked lesson `decimals` holds 2,774 visible words after the folds; at 320 px,
with 17 px copy and any readable line height, that is about 14,000 px of text
alone before a single card, figure or button. A page that keeps every fact and
keeps the taught sequence open cannot be 12,000 px. Two honest routes remain,
and both are a person's call, not a text edit: (1) split the read stage into
screens the learner advances through ("1 The idea", "2 Worked example", "3 Try it
with me", "4 Traps", "5 Check"), which makes each screen short and keeps every
fact one Next away, or (2) accept a long page. What I did **not** do is fold the
misconceptions or the guided practice — the two sections that must be read before
the check — to make a number.

## What the audit still finds

| Fault | Count | Where |
|---|---|---|
| Page length before the check | 14,546–28,108 px | Every lesson. See above: the 12,000 px target needs the staged read. |
| Duplicate accepted answer strings | 36 | e.g. `12x7` listed twice in `indices-intro`. Harmless to a learner; not fixed. |
| Instruction sentences over 12 words | **0** | Was 437. Record: `audit/sentences.md`. |
| Marked check shows every item at once | **0** | Now one question at a time. |
| Audio captions over the frame budget | 0 | Was 1 (`completing-square`). |
| Page scrolls sideways at 320 px | 0 of 136 | `audit/lesson-width-320.json`. |
| Page fails to load | 0 of 136 | Same sweep. |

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
| After | **3** — all three are page-length (`decimals` 20,872 px, `atoms-elements` 18,992 px, `cells` 21,124 px) |
| Reading-difficulty variant, after | **0** |

The three that remain are the same three the page-length section explains, and
they cannot be met without the staged-read decision. Nothing else is wrong with
the walk: the check reads aloud, the end of the audio carries one next action,
the small targets are 44 px, and no audio frame is silent.

The harness changed in three ways between the first run and this one, and all
three are recorded because a harness that drifts is not evidence:

1. It looks for the read-aloud control in the item's own block, not only in the
   box that contains the answer input (the control existed in both runs; the
   first harness could not see it).
2. The check shows one item at a time and hides the rest, so the walk now fills
   and presses the first **visible** control. Before, it could press a hidden
   item's button, which failed as "nothing clickable for check my answer".
3. The "By the end you can" card is not counted as instructions. A goal is not
   an action, and counting two goals as two competing instructions reported the
   objective card as the fault.

## Needs a person

- **A subject teacher for every lesson.** None has been reviewed. Depth,
  terminology, exam-board scope and whether an explanation lands are judgements
  no script can make.
- **The staged-read decision** (above): split the read stage into screens to reach
  12,000 px, or keep one long page. This changes the read order the browser walk
  asserts, so it is an owner's decision.
- **The shortened sentences.** The wording is mine, not a teacher's. `immune-health`
  a5, `ecosystems` a3, `genetics` a6, `ionic-bonding` a3 and `covalent-bonding` a6
  are the five where a clause was compressed hardest; each is listed in
  `audit/sentences.md`.
- **The translated lessons.** Two languages (Spanish, French) have whole-lesson
  machine translations, unreviewed by a native-speaking teacher.
- **The audio.** Synthetic voice, English only. No listener has checked the
  pronunciation of formulae.

## What a learner can now do that they could not before

Read a check one question at a time, with a read-aloud on the question in front of
them and a named next step, instead of meeting four prompts at once on a 30,000 px
page.
