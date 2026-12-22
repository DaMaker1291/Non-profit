# Round 5: division in all 11 languages, plus batch 1 of the remaining lessons

Date: 2026-12-22. Branch `readiness/mass-usage`, pushed to `main`.

## Division lesson — all 11 teaching languages

The division lesson is now translated and wired in all 11 teaching languages
(es, fr, pt, sw, ar, hi, bn, ha, am, id, vi). Each file has
`declaredStatus: "draft"` and one `translations` record with
`status: "machine"`. Nothing claims native or human review, and the draft
notice stays visible on every page.

Work done in this round:

- Wired the 9 existing division drafts (am, ar, bn, es, fr, hi, id, pt, sw)
  into `<language>/batch-r10.ts` and the language title maps.
- Finished `ha/division.ts` and `vi/division.ts` (remaining explanation
  chunks, representations, assessment and figure caption).
- Retranslated the English chunks left in `fr/division` and `id/division`
  (explanation sections 0 and 1, including the taught examples and formula)
  and in `bn/division` (section 0 formula/key terms) and `hi/division`
  (sections 1 and 2 key terms, quick checks).
- Added the division plan figure (a 12 ÷ 3 pie) with translated captions in
  all 11 `lib/lesson-plan-figures-<language>.ts` files. Geometry and numbers
  match the English figure.
- Translation calls used the free model chain: deepseek-v4.1-flash-free
  first, then gemini-3.1-flash-lite, then gemini-3.5-flash-lite, then
  subq-savant-1.4-free. Each prompt includes the terms table from that
  language's `reports/<LANGUAGE>_SOURCES.md`.
- No new audio was added for division: there is no licensed voice for the
  new draft text. No sound was played on this Mac.

Coverage after the division batch: **30 of 136 authored lessons are translated in
each of the 11 languages** (was 29). 330 lesson-language pairs in total.

## Gates (this batch)

| Check | Result |
| --- | --- |
| `node scripts/answer-key-check.mjs --write` | 17615 passed, 0 failed, 466 lessons |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures; 30 lessons per language |
| `node scripts/print-english-check.mjs` | 11 languages, 330 pairs, 1014 print pages, 137334 visible segments, 0 English leaks |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes |

## Honest limits

1. All 330 translated lessons are machine drafts. No native speaker has read
   any of them. Division, in all 11 languages, needs a maths teacher's check.
2. The remaining 106 lessons per language still fall back to English and the
   screen says so.


## Batch 1 of the remaining lessons (ratio, proportion, rounding; standard-form partial)

Date: 2026-12-22 (second run of the day). Three of the four planned Maths
lessons are complete and wired in all 11 languages:

- `ratio` — all 11 languages (has figure).
- `proportion` — all 11 languages (no figure).
- `rounding` — all 11 languages (has figure).

`standard-form` is **not yet complete**: 6 of 11 languages were finished
(es, fr, pt, sw, ar, hi) and are staged outside the tree
(`/tmp/om-r10/staged-sofar/`) because the parity gate needs all 11 languages.
The remaining five languages' chunks (am, bn, ha, id, vi) were still being
filled when the model chain ran out. This lesson is not wired and not counted below.

Work done in batch 1:

- 450 chunk jobs were queued for 44 lesson-language pairs; 425 validated
  before the model limits closed.
- Terms for each prompt came from `reports/<LANGUAGE>_SOURCES.md`.
- Prompts for formula `notation` and `representations[].notation` were
  strengthened so those fields are translated, not left as the English
  formula text.
- Print-english gate fixes: `bn/proportion` had English axis labels
  (`kilograms`, `cost (£)`) and two English answers; `hi/proportion` had the
  same English axis labels; `ha/proportion` had the English axis label
  `kilograms`. All three were translated. The allowlist in
  `scripts/print-english-check.mjs` gained the pure unit conversion
  `1.5 m : 50 cm → 150 cm : 50 cm → 150 : 50 → 3 : 1` and the French
  same-spelling strings `3 parts` and `2 parts`.
- Lesson titles for ratio, proportion and rounding are now in every
  language's `R10_TITLES` map. Hausa, Amharic and Vietnamese also got
  localized concept-card blurbs for these three lessons so the page heading
  and the next-lesson card are not English on `/concepts/<concept>?lang=ha|am|vi`.
- No new audio was added (no licensed voice for the new draft text). No
  sound was played on this Mac.

Coverage after batch 1: **33 of 136 authored lessons are translated in each
of the 11 languages** (was 30). 363 lesson-language pairs in total. 103
lessons per language still fall back to English.

### Gates (after batch 1)

| Check | Result |
| --- | --- |
| `node scripts/answer-key-check.mjs --write` | 18814 passed, 0 failed, 499 lessons |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures; 33 lessons per language |
| `node scripts/print-english-check.mjs` | 11 languages, 363 pairs, 1113 print pages, 150204 visible segments, 0 English leaks |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes |

### Model limits (end of run)

All four models in the required chain were limited when the run stopped:

- `opencode/deepseek-v4.1-flash-free` — "Free usage limit reached".
- `google/gemini-3.1-flash-lite` — 500 requests per day on Free Tier.
- `google/gemini-3.5-flash-lite` — 500 requests per day on Free Tier
  (retry in about 22h46m).
- `opencode/subq-savant-1.4-free` — "Free usage limit reached".

Progress is saved in `reports/LESSON_TRANSLATION_ROUND5_PROGRESS.md`.

## Honest limits

1. All 363 translated lessons are machine drafts. No native speaker has read
   any of them. Division, ratio, proportion and rounding in all 11 languages
   need a maths teacher's check.
2. The remaining 103 lessons per language still fall back to English and the
   screen says so.
3. `standard-form` is unfinished (6 of 11 languages staged, not wired).
4. The hardcoded English pages (/about, /concepts, /catalogue, /for-teachers,
   /subjects) were not started because model capacity ran out.
