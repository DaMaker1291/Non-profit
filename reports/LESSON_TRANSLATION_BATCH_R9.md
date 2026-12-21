# Lesson translation batch — 3 physics lessons × 11 languages (21 December 2026)

Branch: `readiness/mass-usage`. Started from `da8fcaa5`.

## What is done

- Three English lessons had no translation in any of the 11 taught languages.
  They are now translated in all 11 languages (33 translated lessons):
  - `sound-acoustics` (Sound)
  - `circle-area-arc` (Arcs, sectors and circles)
  - `work-power` (Work, power and efficiency)
- Each new lesson is a whole lesson file in
  `lib/lessons/authored/<language>/<lesson>.ts`. It has the same structure,
  ids, numbers, answers, marks and mark totals as the English lesson. A
  structure check over all 33 files found 0 differences other than the
  required `translations` entry.
- Files were produced by OpenCode CLI with free models
  (`opencode/deepseek-v4.1-flash-free` for 25 files,
  `opencode/subq-savant-1.4-free` for 8 files after the first model reached
  its free daily limit).
- Each lesson carries `declaredStatus: "draft"` and one translation record
  with `status: "machine"`. Nothing claims native or human review.
- Each language index now includes the new lessons and their titles through
  `<language>/batch-r9.ts`.

## Coverage after this batch

- 27 of 136 authored lessons are translated in each of the 11 languages
  (was 24). 297 lesson-language pairs in total.
- **109 authored lessons per language still have no translation** (1,199
  lesson-language pairs). They still fall back to English, and the screen
  says so.

## Checks

| Check | Result |
| --- | --- |
| Structure check of the 33 new files | 33 valid, 0 problems |
| `npx tsc --noEmit` | passes |
| `node scripts/answer-key-check.mjs` | 16,372 passed, 0 failed, 433 lessons (136 English + 297 translated) |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures; 297 pairs |
| `node scripts/print-english-check.mjs` | 0 English leaks over 297 pairs / 915 pages / 124,948 segments |

The print check found one issue in the first Spanish draft of
`circle-area-arc` (formula labels still in English: "Area of sector",
"Arc length", "Perimeter of sector"). They were translated to Spanish and
the check now passes.

The answer-key and multilingual gates used to require exactly 24 lessons
per language. They now require the same number in every language (at least
24), so a language cannot fall behind silently.

## Honest limits

1. **All 297 translated lessons are machine drafts.** No native speaker has
   read any of them. The three new lessons need a physics teacher's check in
   each language, especially terms, units and formulas.
2. **109 of 136 lessons remain untranslated in every language.**
3. Only three lessons were done in this pass because the free model quota
   ran out after 25 files and the remaining 8 needed a slower model. This is
   one batch, not the full job.
4. No real-browser check was done on `/learn` with a signed-in learner for
   the new lessons. The live check uses the public lesson pages.

## Fix from the live browser check

The first live check showed the new lessons' page text in the right
language, with the draft notice, but the diagram labels were still English
(for example "quarter", "time (s)", "work done (J)", "compression",
"rarefaction"). Those labels come from the shared lesson-plan figure files,
`lib/lesson-plan-figures-<language>.ts`, which had no entry for the three
new concepts and so fell back to the English plan figure.

All 11 figure files now hold translated labels and captions for
`sound-acoustics`, `circle-area-arc` and `work-power`, with the same
geometry, numbers and formulas as the English figures. Like the lessons,
these figure captions are machine drafts with no native check.
`npx tsc --noEmit` passes after the change.
