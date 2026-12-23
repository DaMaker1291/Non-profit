# Amharic draft review checklist

**Status: machine draft, not reviewed by a native Amharic-speaking teacher.** All
24 lessons in `lib/lessons/authored/am/` carry a `translations` record with
status `machine`, no reviewer, and no claim of human review. The lessons are
published only as a draft with the Amharic and English draft notice visible. Do
not call the translation ready. No learning gain is claimed.

- **Register and script:** plain school Amharic in Ethiopic script, left to
  right (`lang="am"`, `dir="ltr"`). The machine text is uneven; a teacher must
  rewrite sentences that sound translated. Latin symbols, formulas, units and
  chemical formulae stay left-to-right and isolated from Amharic wrapping.
- **Digits:** prose uses Western digits `0-9`. Ethiopic numerals are **not**
  used; a reviewer should say if any should appear beside them.
- **Unchanged on purpose:** lesson structure, figure geometry, assessment ids,
  marked checks and accepted-answer keys match the English lessons. One lesson
  (`equations-stoich`) adds a third marked check (`a3`, 32 g methane → 88 g
  CO₂) so every lesson has at least three marked checks; the teacher should
  confirm that extra item.
- **Sources:** the source list, term table and recorded uncertainties are in
  `reports/AMHARIC_SOURCES.md`.
- **Audio:** 530 `.m4a` clips (525 lesson frames plus 5 marked-check
  instruction clips) under `public/audio/am/`, rendered with Meta MMS-TTS
  `facebook/mms-tts-amh` (**CC-BY-NC 4.0**), mono AAC 32 kbps at 22.05 kHz.
  Measured 530/530 clips: all decode, 35,586,092 bytes, 8,503.9 seconds in
  total, average 16.05 seconds per clip. **No human has heard the audio.** The
  audit file is `audit/amharic-audio.json`. MMS-TTS accepts letters: its
  tokenizer drops Western digits and mathematical symbols in the caption text,
  and one notation-only frame is read by spelling its symbols in Amharic words.
  A listener must check the speech before classroom use.

A native Amharic-speaking teacher should read every row below, correct the
idiom and term choices, confirm the register at the board, and decide where an
English term in brackets helps or hurts.

| # | Concept / file | Lesson title | Sources for the reviewer | Terms marked uncertain or disputed | What a native teacher must check |
| --- | --- | --- | --- | --- | --- |
| 1 | `place-value` / `place-value.ts` | የቦታ እሴት | ANRSEB textbooks; Ethiopia Learning Library primary maths; Science & Technology Dictionary | `የቦታ እሴት`, `አሃዝ`, column/place wording | Choose the textbook phrase for place value and columns; check reading of large numbers and the zero explanation. |
| 2 | `multiplication` / `multiplication.ts` | ማባዛት | Ethiopia Learning Library; ANRSEB; dictionary | array/grid wording; repeated addition | Confirm multiplication wording for young pupils and the array example. |
| 3 | `negatives` / `negatives.ts` | አሉታዊ ቁጥሮች | Ethiopia Learning Library; Amharic Wikipedia; dictionary | reading `-3` aloud; number-line direction words | Choose the classroom wording for negative numbers and the sign; check greater/less and left/right. |
| 4 | `fractions` / `maths-fractions.ts` | ክፍልፋዮች | Ethiopia Learning Library; ANRSEB; dictionary | numerator/denominator phrases; mixed number | Confirm fraction terms and how fractions are read aloud; check proper/improper wording. |
| 5 | `fraction-ops` / `fraction-ops.ts` | በክፍልፋዮች ላይ ሥሌቶች | Ethiopia Learning Library; dictionary | reciprocal, common denominator, simplifying | Confirm reciprocal term and common-denominator wording; check the worked steps. |
| 6 | `factors-primes` / `factors-primes.ts` | ብዜቶች፣ አካፋዮችና ዋና ቁጥሮች | Ethiopia Learning Library; ANRSEB; dictionary | factor, multiple, prime; HCF/LCM wording | Confirm factor/multiple/prime words and HCF/LCM sentences; check the sentence that 1 is neither prime nor composite. |
| 7 | `decimals` / `decimals.ts` | የአስርዮሽ ቁጥሮች | Ethiopia Learning Library; ANRSEB; dictionary | decimal point, terminating/recurring wording | Choose the school decimal term and decimal-point wording; check reading decimals aloud. |
| 8 | `percentages` / `percentages.ts` | በመቶኛ | Ethiopia Learning Library; Sefa Meka et al. (2025); dictionary | `መቶኛ` vs other percent phrases; multiplier | Confirm the percent phrase and how `%` is read; check discount examples. |
| 9 | `order-ops` / `order-ops.ts` | የሥሌት ቅደም ተከተል | Ethiopia Learning Library; dictionary | order-of-operations phrase; keeping BODMAS | Confirm whether pupils use BODMAS in English or an Amharic rule; check bracket wording. |
| 10 | `indices-intro` / `maths-indices-intro.ts` | ኢንዴክሶች፦ መግቢያ | Sefa Meka et al. (2025); Amharic Wikipedia; dictionary | index, power, base, reciprocal index | **Uncertain term set.** Confirm the school words for index, power and base; check reading `2³`, `a⁻²`, `27²⁄³` aloud and the index laws. |
| 11 | `algebra-expressions` / `maths-algebra-expressions.ts` | የአልጀብራ አገላለጾች | Ethiopia Learning Library; Amharic Wikipedia; dictionary | expression, term, coefficient, constant, variable | Confirm algebra wording and how pupils name terms, coefficients and constants. |
| 12 | `algebra-expand` / `maths-algebra-expand.ts` | የአልጀብራ አገላለጾችን ማስፋት | Amharic Wikipedia; dictionary | expand, factorise, brackets, outside term | Confirm expand/factorise verbs and bracket wording; check the area figure labels. |
| 13 | `linear-equations` / `maths-linear-equations.ts` | የመስመራዊ እኩልታዎች | Ethiopia Learning Library; Amharic Wikipedia; dictionary | linear equation, solve, both sides, balance | Confirm the linear-equation term and the balance explanation. |
| 14 | `coordinates` / `maths-coordinates.ts` | መጋጠሚያዎች | Ethiopia Learning Library; dictionary | coordinates, origin, axes, quadrant, direction words | Confirm coordinates/origin/axes/quadrant terms and reading `(3, −4)` aloud. |
| 15 | `straight-lines` / `maths-straight-lines.ts` | ቀጥታ መስመሮችና ቁልቁል | Dictionary; Amharic Wikipedia | gradient, intercept, rise/run, parallel, perpendicular | **Uncertain.** Choose gradient and intercept terms; check the rise-over-run story and direction words. |
| 16 | `quadratics` / `maths-quadratics.ts` | የኳድራቲክ እኩልታዎች | Ethiopia Learning Library; dictionary | quadratic, discriminant, turning point, roots, axis of symmetry | **Uncertain term set.** Confirm quadratic terminology and the graph explanation. |
| 17 | `surds` / `maths-surds.ts` | ሱርዶች (የማይሟሉ ሥሮች) | Science & Technology Dictionary; dictionary; no settled term found | keeping `ሱርድ`/English `surd`; rationalise; conjugate | Decide whether to keep `surd` or use an Amharic phrase; check rationalising and conjugate wording. |
| 18 | `completing-square` / `maths-completing-square.ts` | ካሬውን ማሟላት | Ethiopia Learning Library; Amharic Wikipedia; dictionary | completing the square, perfect square, half coefficient, turning point | Confirm method name and check the visual story and sign wording. |
| 19 | `electricity-circuits` / `physics-circuits.ts` | የኤሌክትሪክ ዑደቶች | Science & Technology Dictionary; Amharic Wikipedia; dictionary | circuit, current, voltage, resistance, series/parallel, ammeter/voltmeter | Confirm physics terms for current, voltage and resistance; machine draft sometimes uses borrowings — replace with school terms. Check the V–I graph sentence. |
| 20 | `moles-calcs` / `chemistry-moles-calcs.ts` | የሞል ስሌቶች | Science & Technology Dictionary; Sefa Meka et al. (2025); dictionary | `ሞል`, molar mass, relative formula mass, concentration, limiting reactant | Confirm molar-mass and limiting-reactant wording and how units `g/mol`, `mol/dm³` are read. |
| 21 | `equations-stoich` / `chemistry-equations.ts` | የኬሚካል እኩልታዎችና ስቶይኪዮሜትሪ | Science & Technology Dictionary; Sefa Meka et al. (2025); dictionary | stoichiometry, reactant, product, coefficient, subscript; extra check `a3` | Confirm stoichiometry wording and how equations are read aloud; check the added third marked check (`a3`, 88 g). |
| 22 | `energy-changes` / `chemistry-energy-changes.ts` | የኃይል ለውጦች | Science & Technology Dictionary; Amharic Wikipedia; dictionary | exothermic/endothermic wording, enthalpy, activation energy, ΔH | **Uncertain.** Choose consistent exothermic/endothermic terms; the machine draft uses an English loanword in places and a descriptive phrase in others. Check how ΔH is read. |
| 23 | `cells` / `biology-cells.ts` | ሕዋሳት | Science & Technology Dictionary; Amharic Wikipedia; dictionary | cell, membrane, wall, cytoplasm, nucleus, mitochondrion, chloroplast, vacuole, ribosome | Confirm cell and organelle names against the local textbook; check biconcave and turgidity wording. |
| 24 | `photosynthesis` / `biology-photosynthesis.ts` | ፎቶሲንቴሲስ (በብርሃን ምግብ ማዘጋጀት) | Science & Technology Dictionary; Amharic Wikipedia; dictionary | photosynthesis, chlorophyll, stomata, guard cells, light/dark stage, compensation point | Confirm the photosynthesis term and glossary overrides (`ስቶማታ`, `ዚሌም`, `ክሎሮፊል`, `ግሉኮስ`); check the gap-fill and matching items. |

## Questions for the native Amharic teacher reviewer

1. Which school terms should replace the provisional machine choices for
   index/power/base, gradient/intercept, discriminant/turning point, surd,
   exothermic/endothermic, activation energy, mole/molar mass and
   stoichiometry?
2. Is Ethiopic script with Western digits `0-9` the right convention here, or
   should Ethiopic numerals appear in headings or figures?
3. Is the register plain enough for an Amharic-medium teacher at the board?
   Should the draft use `እርስዎ`, `አንተ`/`አንቺ` or imperatives consistently?
4. Where does an English term in brackets help, and where does it hurt reading?
   The draft keeps Latin symbols and many science loanwords but does not add
   brackets consistently.
5. Do the Amharic figure captions and labels read naturally, and do long
   Ethiopic words stay clear at 320 px?
6. The audio is rendered with Meta MMS-TTS `facebook/mms-tts-amh` (CC-BY-NC 4.0)
   and is **unplayed by a human**. A reviewer should listen before classroom use
   and check how numbers, symbols and the one spelled-out notation frame sound.


## Taught edition, audio, figures, wiring and checks (18 December 2026)

**Status: machine draft, still not reviewed by a native Amharic-speaking teacher.** The taught paths, audio, figures and interface wiring do not change that status. Every Amharic lesson still carries a `machine` translation record, no reviewer, and the draft notice; no learning gain is claimed.

- **Taught paths:** all 24 lessons carry a full question-first taught path (`lib/lessons/authored/am/taught-01.ts` … `taught-12.ts`, wired by `applyAmharicTaughtPath`): an opening problem, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap. The new terms are listed in `reports/AMHARIC_SOURCES.md` and need confirmation.
- **Audio:** 530 clips (525 lesson frames and 5 instruction clips) under `public/audio/am/`, rendered with the existing Meta MMS-TTS voice `facebook/mms-tts-amh` (CC-BY-NC 4.0, non-commercial). The eight short notation-only clips were re-rendered with Amharic formula speech. Clips were measured only, never played. A native Amharic speaker must listen to them; nobody has heard them yet.
- **Figures:** 24 frame figures and 21 plan figures carry Amharic labels and captions matching the English, Hausa and Bengali geometry and numbers. Two existing draft figure labels were shortened to fit the 320 px frame: the cell Venn labels now read `እንስሳ ሴል` / `ዕፅዋት ሴል`, and the energy number-line mark reads `ምላሽ ሰጪ`. These wording changes also need the native teacher’s check.
- **Wiring:** Amharic pages use `lang="am"`, `dir="ltr"`, Amharic labels, hints, recaps, taught-path chrome, structured/gap-fill/matching/ordering/diagram feedback, marked-check instructions, next/previous links that stay inside the Amharic sequence, localized metadata and related links, the Amharic draft line, and the Amharic frame and plan figures beside the audio player.
- **Checks run:** `npx tsc --noEmit`, `npm run verify`, `node scripts/lesson-audio-check.mjs` and `npm run build`; plus the local browser walk of all 24 Amharic lessons at desktop, phone and 320 px and the live check against the deployed site. Results are reported in the release report. A live ear and a teacher's reading remain the two open reviews.
- **What is NOT done:** no native Amharic teacher has reviewed any lesson, word, figure label, feedback sentence or audio clip; no learner testing has been run; nobody has listened to the audio; the recorded audio is machine speech, not a human voice, and the draft status must stay until a teacher signs off.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- ቁመታዊ ሞገድ
- መጭመቂያ
- መስፋፊያ
- መካከለኛ
- ድግግሞሽ
- የድምጽ ከፍታ
- የድምጽ መጠን
- ዴሲቤል
- ማሚር
- ቆሞ ያለ ሞገድ
- ኖድ
- አንቲኖድ
- ሴክተር
- ራዲየሶች
- ቅስት
- ዙሪያ
- ፔሪሜትር
- የቅስት ርዝመት
- ግማሽ ክብ
- ዲያሜትር
- ካሬ አሃድ
- ራዲየስ
- ሥራ
- መፈናቀል
- ጁል
- ጉልበት
- አማካይ ጉልበት
- ጠቃሚ ውጤት
- ጠቅላላ ግብዓት
- የአሃዝ ቦታ
- አምድ
- መውሰድ
- ግምት
- የመቀያየር ባህሪ
- ተባባሪ
- መቀነስ
- አጠቃላይ
- መቀያየር
- ረድፍ
- ማካፈል
- ቡድን መፍጠር
- ቀሪ
- ውጤት
- የጽሁፍ ዘዴ
- ካፋይ
- የሚካፈል ቁጥር
- ሬሾ
- ጠቅላላ
- ተመጣጣኝ ሬሾ
- ማቃለል
- ቀላል ቅርጽ
- ድርሻ
- የባር ሞዴል
- ቀጥተኛ ምጣኔ
- የተመጣጣኝነት ቋሚ
- የዩኒት መጠን
- ተቃራኒ ምጣኔ
- ቋሚ ውጤት
- የሰራተኛ-ቀናት
- ትክክለኛነት
- ቅርብ
- መሃል ላይ
- ስምምነት
- መሸጋገሪያ
