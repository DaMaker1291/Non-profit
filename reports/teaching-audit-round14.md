# Teaching audit — round 14 (item feedback for the other 10 translated languages)

Live commit tested: `32ab7bbe590dfab258b7f55f7cdbf70c7a4960a4` (Vercel `/api/health` returned this commit before the live checks below).

## 1. Feedback overlay per language

Each of the 10 languages now has the same overlay shape as Spanish round 13:

- `lib/lessons/authored/<lang>/assessment-feedback-1.ts` (type `<Lang>FeedbackPair`, items 1–34: number, fractions, algebra, graphs), `-2.ts` (items 35–57: circuits, moles, stoichiometry, energy, cells, photosynthesis, sound, circle area/arc, work/power, addition, subtraction, division, ratio), `-3.ts` (items 58–80: proportion, rounding, standard form, inequalities, simultaneous equations, sequences, quadratic intersection, functions, trig ratios, trig identity, circle theorems, biodiversity).
- `lib/lessons/authored/<lang>/assessment-feedback.ts` aggregates all 80 pairs keyed `conceptId:itemId` and exports `apply<Lang>AssessmentFeedback(lesson)`, which only fills items that have no own feedback.
- `<lang>/index.ts` applies the overlay when the language array is built, so every loader sees it (public page, plain HTML route, progress API, print, catalogue). For Arabic the overlay runs inside `withRtlIsolates(...)`, so feedback prose gets the same directional isolates as the rest of the Arabic lesson; IDs and accepted answers stay byte-for-byte unchanged.
- Item ids, model answers, accepted answers, keys and marks are untouched. No model translation calls were made: all pairs were written by hand from the English and Spanish content model.

Applied in:
- `ar/index.ts`: `withRtlIsolates(applyArabicAssessmentFeedback(applyArabicTaughtPath(lesson)))`
- `am/index.ts`, `bn/index.ts`, `ha/index.ts`, `hi/index.ts`: `apply<Lang>AssessmentFeedback(apply<Lang>TaughtPath(lesson))`
- `id/index.ts`, `vi/index.ts`: `RAW_LESSONS.map(apply<Lang>TaughtPath).map(apply<Lang>AssessmentFeedback)`
- `fr/index.ts`, `pt/index.ts`, `sw/index.ts`: `BASE_<LANG>_LESSONS.map(apply<Lang>TaughtPath).map(apply<Lang>AssessmentFeedback)`

## 2. Pairs per language (short-answer items with feedback)

| Language | Short-answer items | With feedback | Pairs |
| --- | --- | --- | --- |
| ar (Arabic) | 80 | 80 | 80 |
| am (Amharic) | 80 | 80 | 80 |
| bn (Bengali) | 80 | 80 | 80 |
| fr (French) | 80 | 80 | 80 |
| ha (Hausa) | 80 | 80 | 80 |
| hi (Hindi) | 80 | 80 | 80 |
| id (Indonesian) | 80 | 80 | 80 |
| pt (Portuguese) | 80 | 80 | 80 |
| sw (Swahili) | 80 | 80 | 80 |
| vi (Vietnamese) | 80 | 80 | 80 |
| **Total** | **800** | **800** | **800 pairs (1,600 lines)** |

Correct lines give the working; incorrect lines name the likely slip (dropped zero, dropped carry/borrow, denominator not made common, reversed ratio, forgotten unit or `g`, wrong quadrant, wrong sign, forgotten factor of 2, confusing ratio with fraction, etc.) and then the rule.

Checks on the feedback text:
- Latin-word scan across ar, am, bn, hi feedback: only symbols/formulas (`sin`, `cos`, `tan`, `mol`, `IR`, `CO₂`, `SOH`, `ACB`, etc.), no English prose. Hausa/Swahili/Indonesian/Portuguese/Vietnamese/French use Latin script by nature, so the scan there checked for common English words; two slips were found and fixed before commit (`comes` in Bengali multiplication a1; `daisy` in Hausa biodiversity a2).
- Live feedback captured from the page for a wrong answer in all 10 languages contains no English words.

## 3. Gates (final state)

| Gate | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `scripts/answer-key-check.mjs` | 22488 passed, 0 failed, 609 lessons |
| `scripts/multilingual-check.mjs` | 368 assertions, 0 failures |
| `scripts/verify-engines.mjs` | 5358 passed, 0 failed |
| `scripts/print-english-check.mjs` | PASS — 11 languages, 473 translated lesson pairs, 197240 segments, 0 English leaks |
| `scripts/see-it-card-check.mjs` | 2174 cards checked, 0 failures |
| `scripts/lesson-audio-check.mjs` | 107174 passed, 0 failed |
| `scripts/catalogue-check.mjs` | 58 passed, 0 failed |
| `npm run build` | passed |

## 4. Live checks at 360 px (360 × 740)

Opened on the live deployment with local storage cleared first. Pages actually opened, per language:

- `concepts/functions?lang=<lang>` — deliberately wrong answer `99` on item `a1` (checked input enabled, typed through the native value setter and submitted with the visible check button). The verdict's feedback line matched that language's `functions:a1` incorrect line in all 10 languages, and the page width was 360/360 in all 10. Captured lines sampled: ar "لماذا ليس صحيحًا بعد…", am "ለምን እስካሁን ትክክል አይደለም…", bn "এটি এখনও সঠিক নয় কেন…", fr "Pourquoi ce n'est pas encore juste…", ha "Dalilin da yasa wannan bai dace ba tukuna…", hi "यह अभी सही क्यों नहीं है…", id "Mengapa ini belum benar…", pt "Por que ainda não está certo…", sw "Kwa nini bado si sahihi…", vi "Vì sao chưa đúng…". No English words in the captured text.
- `concepts/ratio?lang=<lang>` — advanced to the constructed-response step (saved step index 2) and opened the SelfCheck. Ticking a criterion updated the localized count ("1 critère(s) coché(s) sur 3", "3 में से 1 मानदंड चिह्नित", "1 dari 3 kriteria dicentang", "1 de 3 critérios marcados", "1 kati ya 3 vigezo vimetiwa alama", "1/3 tiêu chí đã đánh dấu", "3টির মধ্যে 1টি নিয়মে টিক পড়েছে", "1 من 3 معايير معلَّمة", "ከ3 መስፈርቶች 1 ተመርጠዋል", "1 cikin 3 ma'auni an yi alama"), and "show model answer" revealed the model block; width stayed 360/360 in all 10. (The ratio a2 self-check is a constructed-response item, so it shows the model answer only; no item feedback pair applies there.)
- `concepts/photosynthesis?lang=<lang>` — advanced to the unkeyed short-answer item `a5` step (saved step index 4) and used its SelfCheck. Ticking a criterion updated the localized count, and "show model answer" revealed the model answer **plus both localized feedback lines** for `photosynthesis:a5` in all 10 languages (verified against the compiled correct and incorrect strings); width 360/360 in all 10.

That is 30 page loads (3 pages × 10 languages), all on the live deployment at commit `32ab7bbe`.

Not viewed live: the other 79 feedback items per language, and every other public page or route. The gate scripts and the compiled-data check cover the data and build; no walk-through saw each screen.

## 5. Still weak

- **No second reader.** All 800 pairs were written by one hand (this round, no model translation). A native-speaker teacher has not checked the wording, terminology or tone in any of the 10 languages; in particular the Hausa and Amharic technical terms were chosen carefully but are unreviewed.
- **No learner check.** No learner has used any of these lines, so nothing shows that a child learns from them or that the named slip matches what children actually do.
- **Checklist ticks are not saved.** Ticking criteria is client-side only; a reload clears them. The assessment step position and typed drafts are saved on the device by the existing client, but the checklist ticks are not.
- **Only three live pages per language were inspected**; the remaining items and loaders (plain HTML route, progress API, print, catalogue) rely on the shared array and gates, not on a per-page look.
- **Some incorrect lines name the most likely slip, not every possible slip**; a wrong answer that came from a different cause may get a reason that only partly fits.
