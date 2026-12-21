# Lesson translation batch R10 — round 3 (21 December 2026)

Branch: `readiness/mass-usage`. Started from `76804c03`.

## What is done

### Job 1 — translated lessons

- `addition` (Maths, "Addition") is now translated in all 11 teaching
  languages (es, fr, pt, sw, ar, hi, bn, ha, am, id, vi): 11 lesson files.
- Each file keeps the English structure, ids, numbers, answers, marks and
  mark totals. It has `declaredStatus: "draft"` and one `translations`
  record with `status: "machine"`. Nothing claims native or human review,
  and the draft notice shows on the page.
- The `addition` plan figure (number-line) has translated captions in all
  11 `lib/lesson-plan-figures-<lang>.ts` files. Geometry and numbers match
  the English figure.
- Each language index now includes the new lesson and title through
  `<language>/batch-r10.ts`.
- Files were produced by OpenCode CLI with `google/gemini-3.1-flash-lite`
  (free tier). The model quota was the limit for the rest of the 109
  lessons.
- A structure/answer check over all 11 new files found 0 differences other
  than the required `translations` entry.

### Job 2 — shared navigation and footer English fallbacks

- `public/lesson-client.js`: the plain lesson page script now translates
  the "Skip to the work" link, the sidebar logo "Free" stamp, the footer
  text, the aria labels for the main menu, bottom navigation, overflow
  "More pages" summary and the "How should OpenMind teach you?" button.
  It also translates the overflow menu links (`.sidebar a`).
- `lib/i18n-dicts/draft-teaching.ts`: added the missing ha, am and vi keys
  (`a11y.skip`, `common.free`, `access.open`, `nav.moreAria`,
  `nav.mainAria`, `nav.bottomAria`, `footer.brand`, `footer.noAccounts`,
  `home.offline`, `home.languages`). The other 8 teaching-language
  dictionaries already had these keys.

## Coverage after this batch

- 28 of 136 authored lessons are translated in each of the 11 languages
  (was 27). 308 lesson-language pairs in total.
- **108 authored lessons per language still have no translation** (1,188
  lesson-language pairs). They still fall back to English, and the screen
  says so.

## Checks

| Check | Result |
| --- | --- |
| `node scripts/answer-key-check.mjs --write` | 16,779 passed, 0 failed, 444 lessons |
| `node scripts/multilingual-check.mjs` | 368 assertions, 0 failures; 308 pairs |
| `node scripts/print-english-check.mjs` | 0 English leaks over 308 pairs / 948 pages / 129,062 segments |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes |

## Fix found by the gates

The first `tsc` run failed on four translated files because the model
translated typed code values (`when` in retrieval items, `need` in
accessibility alternatives, `reproduction` in provenance). These are
contract codes, not prose. They were restored to the English code values
(`next-day`, `screen-reader`, `none`, and so on). The validator now keeps
all contract code keys unchanged. The gates then passed.

## Honest limits

1. **All 308 translated lessons are machine drafts.** No native speaker
   has read any of them. The new `addition` lesson in each language needs
   a maths teacher's check.
2. **108 of 136 lessons remain untranslated in every language.**
3. Only one lesson was added in this pass because the free model quota
   ran out. The other 109 lessons are still to do.
