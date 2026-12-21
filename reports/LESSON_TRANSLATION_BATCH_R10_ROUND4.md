# Round 4: English chrome fixes (Job 3) and division progress (Job 2)

Date: 2026-12-21. Branch `readiness/mass-usage`, pushed to `main`.

## Shipped this round

### Job 3: remaining English chrome (interface languages)

Fixed in the React interface, in all 15 interface dictionaries (plus English):

- Home page "My lessons" card (`components/my-lessons.tsx`): eyebrow, heading, free-profile link and sentence, empty state, saved-count line, Delete button and its aria-label. New keys `my.*`.
- Home page catalogue link (`components/landing.tsx`): new key `home.catalogueLink`.
- Plain lesson page: Spanish `aria-label` "Cómo usar esta lección" (the ternary had every language except `es`).
- Lesson-page concept blurbs for the draft teaching languages: added `addition`, `subtraction` and `division` entries to `HAUSA_BLURBS`, `AMHARIC_BLURBS` and `VIETNAMESE_BLURBS`. These pages were showing the English genome blurb for the new lessons.

Still English on non-English pages (content, not chrome; not fixed this round):

- `/about`: the "Who runs this" block (operator/funding), "Ask a question or report a problem", and the `OfficialExamSources` directory on `/about` and `/papers` (headings, paragraph and source metadata from `lib/exam-resources.ts`). Operator/funding values are deployment environment values.
- Server-rendered pages `/concepts`, `/catalogue`, `/for-teachers` are authored English pages (`lang="en"`); `/subjects` shows English concept titles/blurbs and subject descriptions in its list.
- Plain lesson pages: the frame-figure screen-reader descriptions (`lib/lesson-frame-figures*.ts`) exist for es/fr/pt for `addition` only; other languages fall back to the English description as `aria-label`. `curriculum.reference/level/note` and some `provenance` fields stay English in several translated lessons (already accepted by the print gate).

### Job 2: division drafts (not wired yet)

- Figures generated for `am/division` and `pt/division`; both validate `LESSON_OK fig-ok`.
- Division lesson files now exist in the worktree for 9 of 11 languages: am, ar, es, pt, sw (the five existing drafts) plus fr, hi, bn, id (new). All 9 have figures and pass structural validation.
- Missing: `ha/division.ts` and `vi/division.ts` (chunk work was in progress).
- fr, id, bn and hi still need one or two explanation chunks retranslated: `print-english-check` flagged English paragraphs in `fr/division` and `id/division` worksheets, and manual chunk checks found English formula/key-term strings in `bn/division` and `hi/division`.
- Not wired: the parity gate requires all 11 languages to carry the same lesson set. Wiring 9/11 broke it, so `batch-r10.ts` and the plan-figure files are left at the round-3 state (addition + subtraction, 29 lessons per language). The division files stay untracked in the worktree ready for the next pass.

### Job 1: remaining lessons

No new full lesson was completed this round. Free model capacity ran out during the round:

- `opencode/deepseek-v4.1-flash-free`: "Free usage limit reached" (intermittent; worked briefly around 15:23–15:25).
- `google/gemini-3.1-flash-lite`: 500 requests per day on Free Tier (next reset in ~16 h).
- `google/gemini-3.5-flash-lite`: 500 requests per day on Free Tier (next reset in ~16 h 14 m).
- `opencode/subq-savant-1.4-free`: "Free usage limit reached".

A chunked translation pipeline was built in `/tmp/om-r10/` (small JSON parts per lesson with structural repair and feedback retries) and used for the division lesson files above.

## Gates (final, clean tree without division wired)

- `node scripts/answer-key-check.mjs --write`: 17,186 passed, 0 failed, 455 lessons.
- `node scripts/multilingual-check.mjs`: 368 assertions, 0 failures.
- `node scripts/print-english-check.mjs`: 11 languages, 319 translated lesson pairs, 981 print pages, 133,154 visible segments, 0 English leaks.
- `npx tsc --noEmit`: pass.
- `npm run build`: pass.

## What still needs sb / next round

- Native-speaker teacher review of every machine draft (all languages), including the new interface strings `my.*` and `home.catalogueLink`.
- Translation of the remaining content-level English listed above (about/papers exam directory, `/concepts`, `/catalogue`, `/for-teachers`, `/subjects` list, frame-figure descriptions for languages outside es/fr/pt).
- Finish and wire division in all 11 languages (ha and vi lessons; fix fr/id/bn/hi English chunks), then continue the remaining lessons in `jobs.tsv` when free model quota resets.
