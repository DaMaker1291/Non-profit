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

Coverage after this batch: **30 of 136 authored lessons are translated in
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
