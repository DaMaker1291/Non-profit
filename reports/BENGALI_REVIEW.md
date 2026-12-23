# Bengali draft review checklist

**Status: machine draft, not reviewed by a native Bengali-speaking teacher.** All 24 lessons in `lib/lessons/authored/bn/` carry a `translations` record with status `machine`, no reviewer, and no claim of human review. The lessons are published only as a draft with the Bengali and English draft notice visible. Do not call the translation ready. No learning gain is claimed.

- **Register:** plain school Bengali at the level a Bengali-medium teacher uses at the board, covering both NCTB (Bangladesh) and WBBSE (West Bengal) school usage where the two agree. English is kept only for symbols, formulae and terms noted in `reports/BENGALI_SOURCES.md` (for example BODMAS, Latin axis letters, `x`, `y`, `m`, `V`, `I`, `R`, chemical formulae and `mol`).
- **Digits:** prose uses Western digits 0-9 for the draft so printed formulae and figures match the English source; numeric, fraction and pair marked checks also accept Bengali digits ০-৯.
- **Unchanged on purpose:** maths notation, formulas, figure geometry and accepted-answer arrays are the same as the English lesson. Check the Bengali wording around them, not the formulas themselves. One lesson (`equations-stoich`) adds a third marked check (`a3`, 88 g) so every lesson has at least three marked check items; the teacher should confirm that extra item.
- **Sources:** the source list, term table and recorded disagreements are in `reports/BENGALI_SOURCES.md`. The main sources are NCTB class 6 and secondary curriculum pages, WBBSE *Ganit Prakash* Class IX and X (read through the Byju's mirror), Khan Academy Bangla, Banglapedia, and supplementary teacher/study-guide pages marked as such.

A native Bengali-speaking teacher should read every row below, correct the register and idiom where it sounds translated, confirm the preferred local textbook word where sources disagree, and check that the draft notice is clear that the lesson has not yet been reviewed.

| # | Concept / file | Lesson title | Sources used for terms | Terms marked uncertain or disputed | What a native teacher must check |
| --- | --- | --- | --- | --- | --- |
| 1 | `place-value` / `place-value.ts` | স্থানীয় মান | NCTB 6; Khan 6 | "Expanded form" is written out in plain words rather than one fixed printed term; place-value column headings and "carry" wording | Confirm the school's preferred phrase for expanded form and column headings (ঘর, স্থানীয় মান); check place-value examples and the carry idiom. |
| 2 | `multiplication` / `multiplication.ts` | গুণ | NCTB 6; Khan 6 | গুণ্য vs গুণক order in the explanation; array, grid and area-model wording | Confirm গুণ্য/গুণক usage is not reversed for young learners; check array/grid/area-model terms and classroom examples. |
| 3 | `negatives` / `negatives.ts` | ঋণাত্মক সংখ্যা | WBBSE IX; Khan 6 | Reading "-3" as ঋণাত্মক তিন vs মাইনাস তিন; number-line direction wording | Confirm whether the classroom reads the sign as ঋণাত্মক/ঋণ or মাইনাস; check "less than"/"greater than" phrasing and number-line direction words. |
| 4 | `fractions` / `maths-fractions.ts` | ভগ্নাংশ | WBBSE IX; Khan 6 | সমতুল্য ভগ্নাংশ vs তুল্য ভগ্নাংশ; প্রকৃত/অপ্রকৃত/মিশ্র ভগ্নাংশ; how fractions are read aloud | Choose the local textbook form between সমতুল্য and তুল্য; confirm proper/improper/mixed fraction labels and how fractions are read aloud. |
| 5 | `fraction-ops` / `fraction-ops.ts` | ভগ্নাংশের হিসাব | Khan 6; WBBSE IX | **Disagreement:** অনোন্যক (reciprocal) vs ব্যস্তক / ব্যস্তানুপাত; সাধারণ হর; simplification/cancelling wording | Confirm the preferred reciprocal term and whether the plain phrase "লব-হর উল্টে দেওয়া" should stay alongside it; check common-denominator wording. |
| 6 | `factors-primes` / `factors-primes.ts` | গুণনীয়ক, গুণিতক ও মৌলিক সংখ্যা | NCTB 6; Khan 6 | গ.সা.গু. and ল.সা.গু. abbreviations and their one-time expansions; 1 is neither prime nor composite; uniqueness of prime factorisation | Confirm abbreviations and full forms expected locally; check the wording of unique prime factorisation and the examples. |
| 7 | `decimals` / `decimals.ts` | দশমিক সংখ্যা | NCTB 6; WBBSE IX | দশমিক সংখ্যা vs দশমিক ভগ্নাংশ; **disputed:** আবৃত্ত দশমিক (recurring decimal); দশমাংশ/শতাংশ where শতাংশ can also mean percentage | Confirm terminating/recurring decimal terms, thousandths wording and how decimals are read in class; check the hundredths/percentage distinction. |
| 8 | `percentages` / `percentages.ts` | শতকরা | NCTB 6; Khan 6 | শতকরা vs শতাংশ; "reverse percentage", whole/part and word order around `%` | Confirm the school's phrasing for percentage of an amount, reverse percentage and whole/part; check the Bengali around the % symbol. |
| 9 | `order-ops` / `order-ops.ts` | হিসাবের ক্রম | Teachers Portal (supplementary); Khan 6 | হিসাবের ক্রম vs সরলের ক্রম; BODMAS retained as an acronym; বন্ধনী vs ব্র্যাকেট | Confirm whether the class says BODMAS or a Bengali order phrase, and the preferred words for brackets, division, multiplication, addition and subtraction. |
| 10 | `indices-intro` / `maths-indices-intro.ts` | সূচক: প্রথম পরিচয় | WBBSE IX | সূচক vs ঘাত for index/power; ভিত্তি for base; how roots are read (বর্গমূল, ঘনমূল) | Confirm the base/index word pair and how powers and roots are read in class; check the index laws examples. |
| 11 | `algebra-expressions` / `maths-algebra-expressions.ts` | বীজগণিতীয় রাশি | NCTB 6; Khan 6 | **Disagreement:** বীজগণিতীয় রাশি (used in draft) vs বীজগাণিতিক রাশি; চল, ধ্রুবক, পদ, সহগ wording | Confirm the local textbook term for algebraic expression and whether to switch to বীজগাণিতিক রাশি; check variable, constant, term and coefficient examples. |
| 12 | `algebra-expand` / `maths-algebra-expand.ts` | রাশির বিস্তৃতি | WBBSE IX | বিস্তৃতি for expansion; অভেদ vs সূত্র; পূর্ণবর্গ and বর্গের অন্তর wording | Confirm expansion wording and identity names; check that bracket multiplication and sign explanations sound natural in Bengali. |
| 13 | `linear-equations` / `maths-linear-equations.ts` | সরল সমীকরণ | NCTB 6; WBBSE IX; Khan 6 | **Disagreement:** সরল সমীকরণ vs একঘাত সমীকরণ; বামপক্ষ/ডানপক্ষ; balancing and inverse-operation wording | Confirm the local term for a one-variable linear equation, the LHS/RHS labels and the balancing explanation. |
| 14 | `coordinates` / `maths-coordinates.ts` | স্থানাঙ্ক | WBBSE IX | ভুজ, কোটি, মূলবিন্দু, চতুর্ভাগ; কার্তেসীয় তল wording | Confirm abscissa/ordinate and quadrant terms and how coordinates are read aloud, especially negative values. |
| 15 | `straight-lines` / `maths-straight-lines.ts` | সরলরেখা ও ঢাল | WBBSE IX | ঢাল vs নতি for gradient; **uncertain:** x-অন্তঃখণ্ড / y-অন্তঃখণ্ড vs ছেদবিন্দু; সমান্তরাল/লম্ব | Confirm the local gradient and intercept terms; check the intercept explanation and the line-plotting instructions. |
| 16 | `quadratics` / `maths-quadratics.ts` | দ্বিঘাত সমীকরণ | WBBSE X | নিরূপক vs নির্ধারক for discriminant; দ্বিঘাত সূত্র; মূল, শীর্ষবিন্দু, সমমিতি অক্ষ | Confirm the discriminant term, quadratic formula reading and the root/vertex/axis-of-symmetry vocabulary. |
| 17 | `surds` / `maths-surds.ts` | করণী | WBBSE IX | করণী vs দ্বিঘাত করণী; **uncertain:** করণী নিরসন vs অমূলদ হরণ; অনুবন্ধী করণী vs যুগ্ম করণী | Confirm surds terminology, rationalising-the-denominator phrasing and the conjugate term; check that the plain-language explanations stay alongside the technical terms. |
| 18 | `completing-square` / `maths-completing-square.ts` | পূর্ণবর্গ পদ্ধতি | WBBSE X | পূর্ণবর্গ পদ্ধতি vs বর্গপূর্ণ করা; পূর্ণবর্গ গঠন; শীর্ষবিন্দু | Confirm the local phrase for completing the square and the vertex term; check the worked algebra steps and signs. |
| 19 | `electricity-circuits` / `physics-circuits.ts` | বৈদ্যুতিক বর্তনী | NCTB Physics index; WBBSE physical science | **Disagreement:** বৈদ্যুতিক বর্তনী vs তড়িৎ বর্তনী; শ্রেণি সমবায় vs শ্রেণি সংযোগ; সমান্তরাল সমবায়; ammeter/voltmeter wording | Confirm circuit, series and parallel terms; check current, potential difference, resistance and Ohm's-law examples, and the series/parallel calculation wording. |
| 20 | `moles-calcs` / `chemistry-moles-calcs.ts` | মোল দিয়ে হিসাব | NCTB Chemistry; WBBSE chemistry | মোল, মোলার ভর, অ্যাভোগাড্রো সংখ্যা, মোলার আয়তন; how the mole and molar mass are explained in class | Confirm the mole, molar mass, Avogadro constant and molar volume terms; check the unit symbols and calculation wording. |
| 21 | `equations-stoich` / `chemistry-equations.ts` | রাসায়নিক সমীকরণ ও স্টয়কিয়োমিতি | NCTB Chemistry; WBBSE chemistry | সহগ vs গুণাঙ্ক; নিচের সংখ্যা (subscript); **uncertain:** সীমিত বিকারক (limiting reagent); স্টয়কিয়োমিতি spelling; added third marked check `a3` (88 g) | Confirm coefficient/subscript wording, the limiting-reagent term and the stoichiometry spelling; confirm the added third check item and its answer. |
| 22 | `energy-changes` / `chemistry-energy-changes.ts` | শক্তির পরিবর্তন | NCTB Chemistry; WBBSE chemistry; Satt Academy (supplementary) | **Disputed:** তাপোৎপাদী/তাপহারী vs তাপশোষী for exothermic/endothermic; এনথালপি; সক্রিয়ণ শক্তি (activation energy) | Confirm the board's preferred exothermic/endothermic pair, the enthalpy spelling and activation-energy wording; check the sign and energy-profile explanation. |
| 23 | `cells` / `biology-cells.ts` | কোষ | NCTB Science; WBBSE life science | **Disagreements:** কোষঝিল্লি vs প্লাজমাঝিল্লি; কোষপ্রাচীর; কোষদেহ vs সাইটোপ্লাজম; রসধারা vs ভ্যাকুওল; গলজি বস্তু vs গলজি যন্ত্র; মাইটোকন্ড্রিয়া | Confirm membrane, Golgi and vacuole terms against the local textbook; check organelle names and the structure/function explanations. |
| 24 | `photosynthesis` / `biology-photosynthesis.ts` | সালোকসংশ্লেষণ | Banglapedia; NCTB Science | **Disputed:** সালোকসংশ্লেষণ vs সালোকসংশ্লেষ; পত্ররন্ধ্র vs স্টোমাটা; আলোক-নির্ভর/আলোক-অনির্ভর দশা vs আলোক/অন্ধকার দশা; সীমায়ক উপাদান or নিয়ন্ত্রক উপাদান; ক্ষতিপূরণ বিন্দু | Confirm the photosynthesis spelling and light/dark stage terms, stoma term, limiting-factor term and compensation point; check the word equation and limiting-factor explanation. |

## Cross-lesson checks for the native teacher

1. Read each lesson aloud once for idiom: the prose should sound like a Bengali-medium teacher explaining at the board, not like English sentences carried over word by word.
2. Confirm every term marked uncertain in the table against the board textbook the school actually uses, especially বীজগণিতীয় vs বীজগাণিতিক, সরল vs একঘাত সমীকরণ, করণী vs দ্বিঘাত করণী, হিসাবের ক্রম vs সরলের ক্রম, দশমিক ভগ্নাংশ vs দশমিক সংখ্যা, and অনোন্যক vs ব্যস্তানুপাত/ব্যস্তক.
3. Check the grammar and number agreement around numbers, fractions and units, and confirm the Bengali reading of signs and symbols (ঋণাত্মক/মাইনাস, সমান, শতকরা, ডিগ্রি) is consistent across lessons.
4. Check that formulas, Latin letters, chemical formulae and figures remain isolated and left to right, and that Bengali vowel signs and conjuncts are not clipped at 320 px or crowded at line breaks.
5. Confirm the draft notice (Bengali and English) and the "machine draft, not reviewed" status remain visible until a teacher signs off. After a teacher review, update the translation record and remove the draft status only then.
6. The lessons use Western digits in prose (0-9) while accepting Bengali digits ০-৯ in marked numeric answers. Confirm whether prose numerals should change to Bengali digits `০-৯` after teacher review.

## Taught edition, audio, figures, wiring and checks (18 December 2026)

**Status: machine draft, still not reviewed by a native Bengali-speaking teacher.** The taught paths, audio, figures and interface wiring do not change that status. Every Bengali lesson still carries a `machine` translation record, no reviewer, and the draft notice; no learning gain is claimed.

- **Taught paths:** all 24 lessons carry a full question-first taught path (`lib/lessons/authored/bn/taught-01.ts` … `taught-12.ts`, wired by `applyBengaliTaughtPath`): an opening problem, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap. The teacher should read the taught paragraphs and the wrong-answer explanations for idiom, not only the base lesson text. The new taught-path terms are listed in `reports/BENGALI_SOURCES.md` and need confirmation.
- **Audio:** 530 clips (525 lesson frames and 5 instruction clips) rendered with the piper voice `bn_BD-google-medium` under `public/audio/bn/`, with the audit in `audit/bengali-audio.json`. Every clip was measured with ffmpeg only; no clip was played aloud on the rendering machine. The tests moved from the old simple render to the shared frame rules used by English, Swahili, Arabic and Hindi (trim/pad, capped gaps, tempo to the 120-145 WPM window, loudness -16 LUFS, true peak below -1.5 dBFS, no clipping). A native Bengali speaker must still listen to the audio; nobody has heard it yet.
- **Figures:** 24 frame figures (`lib/lesson-frame-figures-bn.ts`) and 21 plan figures (`lib/lesson-plan-figures-bn.ts`) now carry short Bengali labels and captions, matching the English and Hindi geometry and numbers. The new figure words are listed in `reports/BENGALI_SOURCES.md`.
- **Wiring:** Bengali pages use `lang="bn"`, `dir="ltr"`, Bengali labels, hints, recaps, taught-path chrome, structured/gap-fill/matching/ordering/diagram feedback, marked-check instructions, next/previous links that stay inside the Bengali sequence, localized metadata and related links, Bengali draft line only, and the Bengali frame and plan figures beside the audio player.
- **English leaks fixed:** the base percentages notation no longer contains `15% of 40`; it reads `40-এর 15% = 6`. The limiting-reagent spelling is aligned to সীমিত বিকারক in the base lesson and the taught path.
- **Checks run:** `npx tsc --noEmit`, `npm run verify`, `node scripts/lesson-audio-check.mjs` and `npm run build` passed. The local browser walk of all 24 Bengali lessons at desktop, phone and 320 px passed 72 of 72 runs with 0 errors: `lang="bn"`, `dir="ltr"`, Bengali labels, draft line, taught path, figures, and audio frames were present on each run, with no English leak or horizontal overflow. The live check against the production site is reported after deployment. A live ear and a teacher's reading remain the two open reviews.
- **What is NOT done:** no native Bengali teacher has reviewed any lesson, word, figure label, feedback sentence or audio clip; no learner testing has been run; nobody has listened to the audio; the recorded audio is machine speech, not a human voice, and the draft status must stay until a teacher signs off.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- অনুদৈর্ঘ্য তরঙ্গ
- সংকোচন
- প্রসারণ
- মাধ্যম
- কম্পাঙ্ক
- তীক্ষ্ণতা
- বিস্তার
- প্রাবল্য
- ডেসিবেল
- প্রতিধ্বনি
- স্থির তরঙ্গ
- নিস্পন্দ বিন্দু
- সুস্পন্দ বিন্দু
- বৃত্তকলা
- ব্যাসার্ধ
- চাপ
- পরিধি
- চাপের দৈর্ঘ্য
- অর্ধবৃত্ত
- ব্যাস
- বর্গ একক
- কাজ
- সরণ
- জুল
- ক্ষমতা
- ওয়াট
- গড় ক্ষমতা
- দক্ষতা
- দরকারি আউটপুট
- মোট ইনপুট
- স্থানীয় মান
- কলাম
- রূপান্তর
- দ্রুত অনুমান
- বিনিময়যোগ্য
- সংযোজনশীল
- অনুমান পদ্ধতি
- বিয়োগ
- পুরো পরিমাণ
- অদলবদল
- উল্টো
- বিপরীত
- ভাগ করে দেওয়া
- দলবদ্ধকরণ
- লিখিত পদ্ধতি
- নিয়ে যাও
- ভাজক
- ভাজ্য
- অনুপাত
- অংশ
- সম্পূর্ণ
- সমতুল্য অনুপাত
- সরলীকরণ
- সবচেয়ে সরল আকার
- বার মডেল
- সরল সমানুপাত
- সমানুপাতিক ধ্রুবক
- একক হার
- ব্যস্ত অনুপাত
- ধ্রুবক গুণফল
- কর্মী-দিন
- সঠিকতা
- নিকটতম
- মাঝামাঝি
- প্রচলিত নিয়ম
- ঠিক মাঝখানে
