# Hindi draft review checklist

**Status: machine draft, not reviewed by a native Hindi-speaking teacher.** All 24 lessons in `lib/lessons/authored/hi/` carry a `translations` record with status `machine-draft`, no reviewer, and no claim of human review. The lessons are published only as a draft with the Hindi and English draft notice. Do not call the translation ready. No learning gain is claimed.

- **Register:** Hindi-medium school Hindi (Devanagari), Modern Standard Hindi taught in Indian schools. English is kept only for classroom loanwords/symbols listed in `reports/HINDI_SOURCES.md` (for example BODMAS, Latin axis letters, `x`, `y`, `m`, `V`, `I`, `R`, chemical formulae and `mol`).
- **Digits:** prose uses Western digits 0-9 as NCERT Hindi-medium books do; numeric, fraction and pair marked checks also accept Devanagari digits ०-९.
- **Unchanged on purpose:** maths notation, formulas, figure specs, figures and accepted-answer arrays are the same as the English lesson. Check the Hindi wording around them, not the formulas themselves.
- **Sources:** the source list, term table and recorded disagreements are in `reports/HINDI_SOURCES.md`. The main textbooks are NCERT Hindi-medium mathematics, science and chemistry chapters, SCERT Chhattisgarh Hindi-medium mathematics, and CSTT learner glossaries.

A native Hindi-speaking teacher should read every row below, correct the register and idiom where it sounds translated, confirm the preferred local textbook word where sources disagree, and check that the draft notice is clear that the lesson has not yet been reviewed.

| # | Concept / file | Lesson title | Sources used for terms | Terms marked uncertain or disputed | What a native teacher must check |
| --- | --- | --- | --- | --- | --- |
| 1 | `place-value` / `place-value.ts` | स्थानीय मान | NCERT Class 5 Hindi Maths `ehmm101.pdf`; `ghgp103.pdf` | "Expanded form" is written out as स्थानीय मान के अनुसार अलग-अलग रूप/विस्तृत रूप, not a fixed printed term; place-value columns and "carry" wording | Confirm the school's preferred phrase for expanded form and column headings (इकाई, दहाई, सैकड़ा/सैकड़े, हज़ार); check place-value examples and "carry" idiom. |
| 2 | `multiplication` / `multiplication.ts` | गुणा | NCERT Class 6 Hindi Maths `ghgp108.pdf` (गुण्य, गुणक); `ehmm101.pdf` | Array, grid and area-model wording; गुण्य vs गुणक order in explanation | Confirm गुण्य/गुणक usage is not reversed for young learners; check array/grid/area-model terms and classroom examples. |
| 3 | `negatives` / `negatives.ts` | ऋणात्मक संख्याएँ | NCERT Class 9 Hindi Maths `ihmh103.pdf` (ऋणात्मक, धनात्मक, ऋण चिह्न) | Reading "-3" as ऋण तीन vs माइनस तीन; number-line direction wording | Confirm whether the classroom reads the sign as ऋण or माइनस; check "less than"/"greater than" phrasing and number-line direction words. |
| 4 | `fractions` / `maths-fractions.ts` | भिन्न | NCERT Class 6 `ghgp108.pdf` (भिन्न, मिश्रित भिन्न); Class 9 `ihmh103.pdf` (अंश, हर) | तुल्य भिन्न vs समतुल्य भिन्न; उचित/अनुचित भिन्न and इकाई भिन्न; decimal reading of fractions | Choose the local textbook form between तुल्य and समतुल्य; confirm proper/improper/unit fraction labels and how fractions are read aloud. |
| 5 | `fraction-ops` / `fraction-ops.ts` | भिन्नों पर संक्रियाएँ | NCERT Class 6 `ghgp108.pdf`; `ihmh103.pdf` | व्युत्क्रम (reciprocal) vs पलटा; समान हर (common denominator); "cancel"/simplify wording | Confirm reciprocal and common-denominator terms, and the wording for simplification/cancelling. |
| 6 | `factors-primes` / `factors-primes.ts` | गुणनखंड, गुणज और अभाज्य संख्याएँ | NCERT Class 6 `fhgp105.pdf` (गुणनखंड, गुणज, अभाज्य, अभाज्य गुणनखंडन, सह-अभाज्य, म.स., ल.स.) | Full forms महत्तम समापवर्तक/म.स. and लघुत्तम समापवर्त्य/ल.स.; uniqueness of prime factorisation wording; 1 is neither prime nor composite | Confirm abbreviations and full forms expected locally; check the wording of "unique" prime factorisation and the examples. |
| 7 | `decimals` / `decimals.ts` | दशमलव | NCERT Class 6 `ghgp103.pdf` §3.4 (दशमलव, दशमलव बिंदु, दशांश, शतांश) | सांत / आवर्ती / सहस्रांश and "recurring" wording; place-value columns after the decimal point | Confirm terminating/recurring decimal terms, thousandths wording and how decimals are read in class. |
| 8 | `percentages` / `percentages.ts` | प्रतिशत | NCERT Class 7 `hhgp201.pdf` §1.1 (प्रतिशत, %) | "Reverse percentage", "whole", "part" and notation word order; % reading | Confirm the school's phrasing for percentage of an amount, reverse percentage and whole/part; check the Hindi around the % symbol. |
| 9 | `order-ops` / `order-ops.ts` | संक्रियाओं का क्रम | Standard school Hindi; `ihmh102.pdf` for घात/घातांक | BODMAS retained as an acronym; परिपाटी vs क्रम/स्तर for order; bracket words कोष्ठक vs ब्रैकेट | Confirm whether the class says BODMAS or a Hindi order phrase, and the preferred words for brackets, division, multiplication, addition and subtraction. |
| 10 | `indices-intro` / `maths-indices-intro.ts` | घातांक: परिचय | NCERT Class 9 `ihmh102.pdf` (घात, घातांक, गुणांक/आधार) | आधार vs आधारांक for base; व्युत्क्रम for reciprocal; चौथा मूल/वर्गमूल wording; index/exponent distinction | Confirm base/index word pair and how roots are read (वर्गमूल, घनमूल, चौथा मूल); check powers examples. |
| 11 | `algebra-expressions` / `maths-algebra-expressions.ts` | बीजीय व्यंजक | NCERT Class 9 `ihmh102.pdf`; Class 6 `ghgp104.pdf` | **Disagreement:** बीजीय व्यंजक (used in draft) vs बीजगणितीय व्यंजक; चर/अचर/पद/गुणांक wording | Confirm the local textbook term for algebraic expression and whether to switch to बीजगणितीय व्यंजक; check variable, constant, term and coefficient examples. |
| 12 | `algebra-expand` / `maths-algebra-expand.ts` | बीजीय व्यंजकों का विस्तार | NCERT Class 9 `ihmh104.pdf` (बीजीय सर्वसमिकाएँ); `ihmh102.pdf` | "Cross terms", "difference of two squares" (दो वर्गों का अंतर), FOIL/grid wording | Confirm expansion wording and identity names; check that bracket multiplication and sign explanations sound natural in Hindi. |
| 13 | `linear-equations` / `maths-linear-equations.ts` | रैखिक समीकरण | NCERT Class 9 `ihmh102.pdf`; Class 7 `ghgp207.pdf` (समीकरण, बायाँ पक्ष LHS, दायाँ पक्ष RHS) | प्रतिलोम संक्रिया (inverse operation); प्रसार/विस्तार; balancing wording; `£` kept from the English lesson while the register is Indian | Confirm inverse-operation and balancing wording; check whether the `£` currency example should stay or be adapted to ₹ for Indian classrooms. |
| 14 | `coordinates` / `maths-coordinates.ts` | निर्देशांक | NCERT Class 9 `ihmh101.pdf`; Class 9 `ihmh102.pdf`; SCERT Chhattisgarh Class 10 Hindi Maths; Class 10 `jhmh107.pdf` | क्रमित युग्म (ordered pair), भुज/कोटि, x-अवरोधन/y-अवरोधन; चतुर्थांश names and Roman numerals | Confirm ordered-pair term, abscissa/ordinate pair, intercept terms and quadrant names; check axis letters stay Latin and left-to-right. |
| 15 | `straight-lines` / `maths-straight-lines.ts` | सरल रेखा और ढाल | SCERT Chhattisgarh Class 10 Hindi Maths (ढाल/प्रवणता, ऋणात्मक दिशा); NCERT Class 10 `jhmh103.pdf` | **Disagreement:** ढाल vs प्रवणता (draft uses ढाल with प्रवणता in brackets); अंतःखंड vs अवरोधन; संपाती/समांतर रेखाएँ | Confirm the preferred local term for slope and intercept; check parallel/perpendicular/coincident line wording and rise/run explanation. |
| 16 | `quadratics` / `maths-quadratics.ts` | द्विघात समीकरण | NCERT Class 10 `jhmh104.pdf`; Hindi Exemplar `jhep204.pdf`, `khep205.pdf`; `ihmh102.pdf` | विविक्तकर vs विवेचक (discriminant); मोड़ बिंदु (turning point); x-अंतःखंड (x-intercept); सममिति अक्ष | Confirm discriminant term, turning point, root/zero wording and axis of symmetry; check whether the graph wording matches local textbooks. |
| 17 | `surds` / `maths-surds.ts` | करणी | SCERT Chhattisgarh Class 9 Hindi Maths (करणी, करणी चिह्न, करणीय राशि); CSTT Mathematics glossary | करणी vs मूलक; समरूप करणी (like surds); संयुग्मी (conjugate); परिमेयकरण (rationalising) | Confirm करणी and परिमेयकरण against the local book, and check like/unlike surd and conjugate wording. |
| 18 | `completing-square` / `maths-completing-square.ts` | पूर्ण वर्ग बनाना | SCERT Chhattisgarh Class 10 Hindi Maths; NCERT Class 10 `jhmh104.pdf` | पूर्ण वर्ग बनाना vs पूर्ण वर्ग विधि; आँगन/पट्टी/छूटा कोना visual metaphors; मोड़ बिंदु; प्रसार | Confirm the preferred method name and whether the आँगन/पट्टी visual story reads naturally to pupils; check square-completion steps and signs. |
| 19 | `electricity-circuits` / `physics-circuits.ts` | विद्युत परिपथ | NCERT Class 10 Hindi Science `jhsc111.pdf` (विद्युत धारा, विद्युत परिपथ, विभवांतर, प्रतिरोध, ओम का नियम, श्रेणीक्रम) | अमीटर/वोल्टमीटर; तंतु बल्ब (filament bulb); ढाल for gradient of a V–I graph; समांतर क्रम wording | Confirm ammeter/voltmeter names, filament-bulb wording, series/parallel phrasing and the graph-gradient sentence. |
| 20 | `moles-calcs` / `chemistry-moles-calcs.ts` | मोल से गणनाएँ | NCERT Class 11 Hindi Chemistry `khch101.pdf` (मोल, मोलर द्रव्यमान, अवोगाद्रो संख्या, स्टॉइकियोमिति); CSTT Chemistry glossary | सीमांत अभिकर्मक (limiting reagent) vs सीमाकारी अभिकर्मक; घन डेसीमीटर vs लीटर; सूत्र इकाई (formula unit); विमाहीन (dimensionless) | Confirm limiting-reagent term, formula-unit wording, molar-volume units and whether घन डेसीमीटर is familiar or should be explained with L. |
| 21 | `equations-stoich` / `chemistry-equations.ts` | रासायनिक समीकरण और स्टॉइकियोमिति | NCERT Class 10 Hindi Science `jhsc101.pdf`; Class 11 `khch101.pdf` | गुणांक (coefficient) vs स्टॉइकियोमितीय गुणांक; subscript/नीचे लिखा अंक wording; स्टॉइकियोमिति spelling and hyphenation; state symbols | Confirm the spelling of स्टॉइकियोमिति and the words for subscript, coefficient and balancing; check how equations are read aloud in class. |
| 22 | `energy-changes` / `chemistry-energy-changes.ts` | ऊर्जा परिवर्तन | NCERT Class 10 `jhsc101.pdf` (ऊष्माक्षेपी/ऊष्माशोषी); Class 11 `khch105.pdf` (ऊष्मागतिकी, एन्थैल्पी); CSTT Chemistry glossary | **Disagreement/spelling:** आबंध vs बंध for bond; बंध एन्थैल्पी; कैलोरीमीटर; सक्रियण ऊर्जा (activation energy); एन्थैल्पी vs एन्थाल्पी | Confirm bond spelling (आबंध/बंध), एन्थैल्पी spelling, calorimeter term and activation-energy wording; check exothermic/endothermic sign explanation. |
| 23 | `cells` / `biology-cells.ts` | कोशिका | NCERT Class 9 Hindi Science `ihsc102.pdf` (कोशिका, कोशिका झिल्ली, कोशिका भित्ति, कोशिका द्रव्य, केंद्रक, माइटोकॉन्ड्रिया, रसधानी, लाइसोसोम, अंतर्द्रव्यी जालिका, राइबोसोम, पूर्वकेंद्रकी) | **Disagreements:** कोशिका झिल्ली vs प्लाज्मा झिल्ली; गॉल्जी उपकरण vs गॉल्जीकाय; द्विअवतल (biconcave) and स्फीति (turgidity) wording; प्रोकैरियोटिक/यूकैरियोटिक pair | Confirm membrane and Golgi terms against the local textbook; check cell-organelle names, biconcave spelling and turgidity/turgor wording. |
| 24 | `photosynthesis` / `biology-photosynthesis.ts` | प्रकाश संश्लेषण | NCERT Class 9 `ihsc102.pdf`; Class 10 Hindi Science `jhsc105.pdf`; Class 6 `ghcu110.pdf`; CSTT Biology glossary | **Disagreement:** पर्णहरित vs क्लोरोफिल (draft uses पर्णहरित first with क्लोरोफिल in brackets); सीमाकारी कारक (limiting factor); क्षतिपूर्ति बिंदु (compensation point); क्रियाधार (substrate); रंध्र | Confirm chlorophyll term preference, limiting-factor and compensation-point wording, substrate and stoma/stomata usage; check the photosynthesis word equation and light/dark stage explanation. |

## Cross-lesson checks for the native teacher

1. Read each lesson aloud once for idiom: the prose should sound like a Hindi-medium teacher explaining at the board, not like English sentences carried over word by word.
2. Confirm every term marked uncertain in the table against the state textbook the school actually uses, especially बीजीय vs बीजगणितीय, ढाल vs प्रवणता, झिल्ली variants, गॉल्जी variants, and पर्णहरित vs क्लोरोफिल.
3. Check the gender and number agreement around numbers, fractions and units, and confirm the Hindi reading of signs and symbols (ऋण/माइनस, बराबर, प्रतिशत, डिग्री) is consistent across lessons.
4. Check that formulas, Latin letters, chemical formulae and figures remain isolated and left to right, and that Devanagari matras are not clipped at 320 px or crowded at line breaks.
5. Confirm the draft notice (Hindi and English) and the "machine draft, not reviewed" status remain visible until a teacher signs off. After a teacher review, update the translation record and remove the draft status only then.
6. The lessons also use Western digits in prose (0-9) as NCERT Hindi-medium maths does while accepting Devanagari digits in marked numeric answers. Confirm this matches the school's classroom convention.

## Taught edition, audio, figures and checks

- **Taught paths:** all 24 Hindi lessons now carry a full question-first taught path (`lib/lessons/authored/hi/taught-01.ts` … `taught-12.ts`, wired by `applyHindiTaughtPath`). Each section has a try-it question with four marked choices, worked reasoning, a rule, an optional formula panel (only where the English lesson has one) and a quick check, plus a recap. The wording uses the terms already recorded above and in `HINDI_SOURCES.md`; no new term was introduced. A native teacher must read every taught sentence and key term with the same care as the draft prose.
- **Audio:** 530 clips (525 lesson frames, 20–23 per lesson, plus 5 marked-check instruction clips) are in `public/audio/hi/`. They were rendered with the piper voice `rhasspy/piper-voices hi_IN/pratham medium` (`hi_IN-pratham-medium.onnx`), processed with the same frame rules as English and Arabic (trim/pad 0.05/0.10 s, gap ≤ 0.28 s, per-lesson atempo to about 134 WPM inside 120–145, EBU R128 −16 LUFS, true peak below −1.5 dBFS, no clipping, ≤ 2.5 MB per lesson) and measured with ffmpeg only. No sound was played on the rendering machine, and no human has listened. The Hindi spoken form writes numbers, symbols, units and Latin variables as Hindi words; a native ear must check pronunciation, stress, phrasing and the reading of formulae and numbers.
- **Figures:** 24 frame figures (`lib/lesson-frame-figures-hi.ts`) and 21 plan/audio figures (`lib/lesson-plan-figures-hi.ts`) are localized into short labels and Hindi captions; geometry, weights and numbers match English. The three prose maths plans without a plan figure fall back to the authored Hindi representation figure. Labels were kept short so they fit a 320 px frame and were measured in the browser check.
- **Layout and digits:** Hindi pages open left to right (`lang="hi"`, `dir="ltr"`) with Devanagari text and Western digits 0-9 in prose, following the NCERT Hindi-medium books. Devanagari digits (०-९) are accepted in marked numeric checks, and that acceptance is checked by `npm run verify`.
- **Draft line:** Hindi pages show only the Hindi draft line `हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।` The English repeat is not printed on the Hindi page.
- **Navigation and checks:** Hindi next/previous links stay inside the Hindi sequence. Source checks cover the taught path, key-term recording, localized figures, navigation, Hindi audio frames and the audit, and a browser live check covers desktop, phone and 320 px, left-to-right direction, Western digits, few English leaks and figure/label fit.

## Review status

Every lesson carries `translations: [{ language: "hi", status: "machine", translator: "OpenMind research-based Hindi draft; awaiting native Hindi teacher check", ... }]` and `declaredStatus: "draft"`. No human review is recorded and no learning-improvement claim is made. Every taught sentence, key term and spoken clip still needs a native Hindi-speaking teacher and a human ear.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- अनुदैर्ध्य तरंग
- संपीडन
- विरलन
- माध्यम
- आवृत्ति
- तारत्व
- आयाम
- प्रबलता
- डेसिबल
- प्रतिध्वनि
- अप्रगामी तरंग
- निस्पंद
- प्रस्पंद
- त्रिज्यखंड
- त्रिज्याएँ
- चाप
- परिधि
- परिमाप
- चाप की लंबाई
- अर्धवृत्त
- व्यास
- वर्ग इकाइयाँ
- त्रिज्या
- कार्य
- विस्थापन
- जूल
- शक्ति
- वाट
- औसत शक्ति
- दक्षता
- उपयोगी निर्गत
- कुल निवेश
- कॉलम
- हासिल
- विनिमय
- अनुमान
- क्रमविनिमेय
- साहचर्य
- पूरा
- आदान-प्रदान
- उल्टा
- साझा करना
- समूहन
- शेष
- भागफल
- लिखित विधि
- कैरी
- भाजक
- अनुपात
- समतुल्य अनुपात
- सरल बनाएं
- सरलतम रूप
- बार मॉडल
- सीधा समानुपात
- समानुपातिकता का नियतांक
- इकाई दर
- व्युत्क्रमानुपात
- अचल गुणनफल
- श्रमिक-दिन
- सटीकता
- निकटतम
- ठीक बीच में
- बराबरी की स्थिति
