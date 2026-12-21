# Lesson translation batch R10 — round 3 (21 December 2026)

Branch: `readiness/mass-usage`. Started from `76804c03`.

## What is done

### Job 1 — translated lessons

Two Maths lessons are now translated in all 11 teaching languages
(es, fr, pt, sw, ar, hi, bn, ha, am, id, vi): 22 lesson files.

- `addition` ("Addition") — 11 files (first batch).
- `subtraction` ("Subtraction") — 11 files (second batch).

Each file keeps the English structure, ids, numbers, answers, marks and
mark totals. It has `declaredStatus: "draft"` and one `translations`
record with `status: "machine"`. Nothing claims native or human review,
and the draft notice shows on the page.

The plan figures for `addition` and `subtraction` (number lines) have
translated captions in all 11 `lib/lesson-plan-figures-<lang>.ts` files.
Geometry and numbers match the English figures.

Each language index includes the new lessons and titles through
`<language>/batch-r10.ts`.

Files were produced by OpenCode CLI with `google/gemini-3.1-flash-lite`
(free tier). The free model quota was the limit for the other 107 lessons.

A structure/answer check over all 22 new files found 0 differences other
than the required `translations` entry.

### Job 2 — shared navigation and footer English fallbacks

- `public/lesson-client.js`: the plain lesson page script now translates
  the "Skip to the work" link, the sidebar logo "Free" stamp, the footer
  text, the aria labels for the main menu, bottom navigation and overflow
  "More pages" summary, and the "How should OpenMind teach you?" button.
  It also translates the overflow menu links (`.sidebar a`).
- `lib/i18n-dicts/draft-teaching.ts`: added the missing ha, am and vi keys
  (`a11y.skip`, `common.free`, `access.open`, `nav.moreAria`,
  `nav.mainAria`, `nav.bottomAria`, `footer.brand`, `footer.noAccounts`,
  `home.offline`, `home.languages`). The other 8 teaching-language
  dictionaries already had these keys.

## Coverage after this batch

- 29 of 136 authored lessons are translated in each of the 11 languages
  (was 27). 319 lesson-language pairs in total.
- **107 authored lessons per language still have no translation** (1,177
  lesson-language pairs). They still fall back to English, and the screen
  says so.

## Checks

| Check | Result |
| --- | --- |
| `node scripts/answer-key-check.mjs --write` | 17,186 passed, 0 failed, 455 lessons |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures; 319 pairs |
| `node scripts/print-english-check.mjs` | 0 English leaks over 319 pairs / 981 pages / 133,154 segments |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes |

## Fixes found by the checks

- The first `tsc` run failed on four translated files because the model
  translated typed code values (`when` in retrieval items, `need` in
  accessibility alternatives, `reproduction` in provenance). These are
  contract codes, not prose. They were restored to the English code values
  (`next-day`, `screen-reader`, `none`, and so on). The validator now keeps
  all contract code keys unchanged.
- The validator now rejects a changed decimal mark (for example `23.5` to
  `23,5`), because numeric choices are auto-marked. The prompt now tells
  the model to keep decimal dots.
- The live browser check found the Hausa page heading still said
  "Addition". The Hausa title is now "Ƙari".

## Live browser check (Chromium)

- Home page at 360 px and 1440 px: HTTP 200, no sideways scroll, no console
  errors.
- `/concepts/addition?lang=<code>` for all 11 languages at 360 px and
  1440 px: HTTP 200, no sideways scroll, no console errors, translated
  heading and draft notice, translated skip link, sidebar "Free" stamp,
  footer text, overflow summary, overflow link and access button.
- The public lesson page for `addition` shows the number-line figure with
  numbers only; its translated caption is in the figure files and print
  pages (print check: 0 English leaks).

## Honest limits

1. **All 319 translated lessons are machine drafts.** No native speaker
   has read any of them. The new `addition` and `subtraction` lessons in
   each language need a maths teacher's check.
2. **107 of 136 lessons remain untranslated in every language.**
3. Only two lessons were added in this pass because the free model quota
   ran out. The other 107 lessons are still to do.
