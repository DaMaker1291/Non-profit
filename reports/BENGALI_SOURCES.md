# Bengali (bn) lesson sources and terminology

Batch 48, 16 December 2026. Status: **draft awaiting a native Bengali teacher check**.
No reviewer has signed off these lessons. This file records the sources checked for
the Bengali wording and the choices that a teacher should confirm.

## Register and script

- **Register:** plain school Bengali, at the level a Bengali-medium teacher uses at
  the board: short sentences, everyday examples, and the technical Bengali term
  followed by a short explanation. We avoid literary Bengali and avoid English
  sentences with Bengali words substituted in.
- **Two school traditions:** NCTB (Bangladesh) and WBBSE (West Bengal) both use
  Bengali-medium mathematics and science books, but a few technical terms differ.
  Where they differ, the lessons use one term consistently and this file records
  the other. The draft does not claim to follow one board exclusively.
- **Script:** Bengali prose uses Bengali script. Mathematical notation, formulae,
  variable names, Latin chemical symbols and formula subscripts stay left-to-right
  and unchanged from the English lesson, so `H₂O`, `2x + 3 = 11`, `(a + b)²` and
  `√2` are not transliterated. Prose numerals use Western digits `0-9` for the draft
  so printed formulae and figures stay identical to the English source; marked
  numeric checks accept both Western digits and Bengali digits `০-৯` (U+09E6 to
  U+09EF). A reviewer should say whether prose numerals should be changed to
  Bengali digits.
- **Figures:** every lesson has one drawn figure. Figure geometry and numbers are
  the same kind as the English lesson, with Bengali captions and labels. Bengali
  vowel signs and conjuncts need extra line height; the stylesheet adds Bengali
  line-height rules at narrow widths.
- **No learning-gain claim:** these are draft lessons. No learner testing or
  teacher review has been completed, so this batch makes no claim of learning gain.

## Sources checked

The links below were checked on 16 December 2026. NCTB's official page for the
class 6 curriculum and the secondary curriculum index returned HTTP 200. The WBBSE
Ganit Prakash PDFs were read through the Byju's mirror listed below (the mirror
returned HTTP 200). The Teachers Portal pages were visible in search results but
returned HTTP 521 when opened directly on the check date; they are listed as
supplementary, not as the sole source for a term.

1. **NCTB, official curriculum and textbook index (Bangladesh).**
   Class 6: https://nctb.gov.bd/pages/static-pages/6922dbdd933eb65569e0d181
   Secondary: https://nctb.gov.bd/pages/static-pages/695b99afc4774958d7b70612
   Used for the class 6 mathematics syllabus (place value, multiplication,
   factors, fractions, decimals, percentages, simple equations) and the secondary
   science and mathematics sequence.
2. **WBBSE, *Ganit Prakash*, Class X (West Bengal), chapters 1-5 mirror.**
   https://cdn1.byjus.com/wp-content/uploads/2019/10/West-Bengal-Class-10-Maths-Textbook-Ganit-Prakash-Chapters-1-5.pdf
   Used for quadratic equations, surds, indices, coordinate geometry and
   completing the square vocabulary.
3. **WBBSE, *Ganit Prakash*, Class IX (West Bengal), chapters 1-14 mirror.**
   https://cdn1.byjus.com/wp-content/uploads/2019/10/West-Bengal-Board-Class-9-Maths-Textbook-Ganit-Prakash-Chapters-1-14.pdf
   Used for real numbers, laws of indices, linear equations, coordinate geometry,
   straight lines, surds and quadratic surds.
4. **Khan Academy Bangla, NCTB-aligned class 6 mathematics.**
   https://bn.khanacademy.org/math/bn-sixth-grade-math-nctb-new
   Used for plain classroom wording on integers, fractions, factors and multiples,
   percentages, order of operations and algebraic expressions.
5. **Banglapedia (Bangla), "সালোকসংশ্লেষণ".**
   https://bn.banglapedia.org/index.php?title=সালোকসংশ্লেষণ
   Used for photosynthesis terminology (সালোকসংশ্লেষণ, ক্লোরোফিল, পত্ররন্ধ্র).
6. **Teachers Portal (Bangladesh), teacher-authored school notes (supplementary).**
   Order of operations / BODMAS: https://www.teachers.gov.bd/blog/details/722842
   Limiting reactant: https://www.teachers.gov.bd/content/details/1704845
   Cell: https://teachers.gov.bd/content/details/917645
   Photosynthesis: https://www.teachers.gov.bd/content/details/1736974
   These pages came up in search for Bengali-medium classroom wording. They were
   not reachable when opened directly on 16 December 2026 (HTTP 521), so they are
   supplementary and the draft flags any term that depends on them.
7. **Satt Academy Bangla study guides (supplementary, not textbooks).**
   Enthalpy: https://sattacademy.com/guide/প্রমাণ-গঠন-এনথালপি
   Exothermic and endothermic reactions:
   https://sattacademy.com/guide/তাপোউৎপাদী-বিক্রিয়া-ও-তাপহারী-বিক্রিয়ার-সক্রিয়ণ-শক্তি
   Used only to confirm Bengali classroom wording for enthalpy and reaction
   energy; the draft marks the thermochemistry terms for teacher check.

## Terms by lesson

The table lists the Bengali wording used in the draft, the English label, the
source(s) that show or support it, and any alternative or dispute. A dash in the
"disputed" column means the term is standard in both school traditions, subject to
the teacher's sign-off.

| Lesson | Bengali term in the draft | English | Source | Disputed / note |
|---|---|---|---|---|
| place-value | স্থানীয় মান | place value | NCTB 6; Khan 6 | — |
| place-value | ঘর | place / place column | NCTB 6 | — |
| place-value | অঙ্ক | digit | NCTB 6 | — |
| multiplication | গুণ, গুণ্য, গুণক, গুণফল | multiply, multiplicand, multiplier, product | NCTB 6; Khan 6 | — |
| negatives | ঋণাত্মক সংখ্যা, ধনাত্মক সংখ্যা, পূর্ণসংখ্যা | negative number, positive number, integer | WBBSE IX; Khan 6 | — |
| negatives | সংখ্যারেখা | number line | Khan 6 | — |
| fractions | ভগ্নাংশ, লব, হর | fraction, numerator, denominator | WBBSE IX; Khan 6 | — |
| fractions | সমতুল্য ভগ্নাংশ | equivalent fraction | WBBSE IX | West Bengal also uses তুল্য ভগ্নাংশ; draft uses সমতুল্য |
| fractions | মিশ্র ভগ্নাংশ, প্রকৃত ভগ্নাংশ, অপ্রকৃত ভগ্নাংশ | mixed, proper, improper fraction | WBBSE IX; NCTB 6 | — |
| fraction-ops | সাধারণ হর | common denominator | Khan 6 | — |
| fraction-ops | অনোন্যক | reciprocal | Bengali mathematical usage; English-Bangla dictionary shows ব্যস্তানুপাত for reciprocal ratio | Teacher to confirm অনোন্যক / ব্যস্তক / "লব-হর উল্টে দেওয়া"; lessons explain the flip in plain words |
| factors-primes | গুণনীয়ক, গুণিতক | factor, multiple | NCTB 6; Khan 6 | — |
| factors-primes | মৌলিক সংখ্যা, যৌগিক সংখ্যা | prime number, composite number | NCTB 6 | — |
| factors-primes | গ.সা.গু., ল.সা.গু. | HCF, LCM | NCTB 6 | Expanded once as গরিষ্ঠ সাধারণ গুণনীয়ক and লঘিষ্ঠ সাধারণ গুণিতক |
| decimals | দশমিক সংখ্যা, দশমিক ভগ্নাংশ, দশমিক বিন্দু | decimal number, decimal fraction, decimal point | NCTB 6; Khan 6 | West Bengal often says দশমিক সংখ্যা where NCTB says দশমিক ভগ্নাংশ; both understood |
| decimals | দশমাংশ, শতাংশ | tenths, hundredths | NCTB 6 | শতাংশ here means hundredths, not percentage |
| decimals | সসীম দশমিক, আবৃত্ত দশমিক | terminating, recurring decimal | WBBSE IX | Teacher to confirm আবৃত্ত / আবর্তক spelling in school usage |
| percentages | শতকরা, শতকরা হার | percent, percentage rate | NCTB 6; Khan 6 | শতাংশ also means percent in West Bengal; draft uses শতকরা |
| order-ops | হিসাবের ক্রম, সরলের ক্রম | order of operations | Teachers Portal BODMAS; Khan 6 | Draft says হিসাবের ক্রম first and notes BODMAS; teacher to choose board-preferred phrase |
| order-ops | বন্ধনী | bracket | NCTB 6 | — |
| indices-intro | সূচক, ভিত্তি, ঘাত | exponent/index, base, power | WBBSE IX | সূচক is the common school term; ঘাত is the synonym used in the definition |
| indices-intro | বর্গমূল, ঘনমূল | square root, cube root | WBBSE IX | — |
| algebra-expressions | বীজগণিতীয় রাশি | algebraic expression | NCTB 6; Khan 6 | West Bengal uses বীজগাণিতিক রাশি; draft uses NCTB form and flags it |
| algebra-expressions | চল, ধ্রুবক, পদ, সহগ | variable, constant, term, coefficient | NCTB 6; WBBSE IX | — |
| algebra-expand | বিস্তৃতি, রাশির বিস্তৃতি | expansion | WBBSE IX | The dedicated school page was not located; term is standard in WBBSE algebra chapters; teacher to confirm |
| algebra-expand | অভেদ, সূত্র | identity, formula | WBBSE IX | — |
| algebra-expand | পূর্ণবর্গ, বর্গের অন্তর | perfect square, difference of squares | WBBSE IX | — |
| linear-equations | সরল সমীকরণ | linear equation (one variable) | NCTB 6; WBBSE IX | West Bengal often says একঘাত সমীকরণ; draft uses সরল সমীকরণ |
| linear-equations | বামপক্ষ, ডানপক্ষ | left-hand side, right-hand side | WBBSE IX; Khan 6 | — |
| linear-equations | এক চলক | one variable | NCTB 6 | — |
| coordinates | স্থানাঙ্ক, স্থানাঙ্ক জ্যামিতি | coordinate, coordinate geometry | WBBSE IX | — |
| coordinates | কার্তেসীয় তল | Cartesian plane | WBBSE IX | — |
| coordinates | ভুজ, কোটি, মূলবিন্দু, চতুর্ভাগ | abscissa, ordinate, origin, quadrant | WBBSE IX | ভুজ/কোটি are standard WBBSE terms |
| straight-lines | সরলরেখা, ঢাল | straight line, slope/gradient | WBBSE IX | নতি is also used for gradient; draft uses ঢাল |
| straight-lines | x-অন্তঃখণ্ড, y-অন্তঃখণ্ড | x-intercept, y-intercept | WBBSE IX | Teacher to confirm অন্তঃখণ্ড / ছেদবিন্দু; draft explains the intercept in words |
| straight-lines | সমান্তরাল, লম্ব | parallel, perpendicular | WBBSE IX | — |
| quadratics | দ্বিঘাত সমীকরণ | quadratic equation | WBBSE X | — |
| quadratics | দ্বিঘাত সূত্র | quadratic formula | WBBSE X | — |
| quadratics | নিরূপক | discriminant | WBBSE X | Some books say নির্ধারক; draft uses নিরূপক for quadratic discriminant |
| quadratics | মূল, শীর্ষবিন্দু, সমমিতি অক্ষ | root, vertex, axis of symmetry | WBBSE X | — |
| surds | করণী, দ্বিঘাত করণী | surd, quadratic surd | WBBSE IX | NCTB uses করণী; West Bengal often specifies দ্বিঘাত করণী |
| surds | মূলদ, অমূলদ | rational, irrational | WBBSE IX | — |
| surds | করণী নিরসন (হরের করণী দূর করা) | rationalising the denominator | WBBSE IX algebra chapters | Teacher to confirm করণী নিরসন / অমূলদ হরণ; explanatory phrase is used alongside |
| surds | অনুবন্ধী করণী | conjugate surd | WBBSE IX | Teacher to confirm অনুবন্ধী / যুগ্ম করণী |
| completing-square | পূর্ণবর্গ পদ্ধতি, পূর্ণবর্গ গঠন | completing the square | WBBSE X | West Bengal uses পূর্ণবর্গ পদ্ধতি; NCTB-style guides may say বর্গপূর্ণ করা |
| completing-square | শীর্ষবিন্দু | vertex | WBBSE X | — |
| electricity-circuits | বৈদ্যুতিক বর্তনী | electric circuit | NCTB Physics (class 9-10 index above) | West Bengal says তড়িৎ বর্তনী; both are in school use |
| electricity-circuits | তড়িৎ প্রবাহ, বিভব পার্থক্য, রোধ | current, potential difference, resistance | NCTB Physics index; WBBSE physical science | — |
| electricity-circuits | ওহমের সূত্র | Ohm's law | NCTB Physics index | — |
| electricity-circuits | শ্রেণি সমবায়, সমান্তরাল সমবায় | series combination, parallel combination | NCTB Physics index | Some books say শ্রেণি সংযোগ / সমান্তরাল সংযোগ; draft uses সমবায় |
| electricity-circuits | অ্যামিটার, ভোল্টমিটার | ammeter, voltmeter | NCTB Physics index | — |
| moles-calcs | মোল, মোলার ভর | mole, molar mass | NCTB Chemistry (secondary index above) | — |
| moles-calcs | অ্যাভোগাড্রো সংখ্যা | Avogadro number | NCTB Chemistry | — |
| moles-calcs | মোলার আয়তন | molar volume | NCTB Chemistry | — |
| moles-calcs | সীমিত বিকারক | limiting reagent | Teachers Portal 1704845 ("লিমিটিং বিক্রিয়ক"); English-Bangla dictionary ("সীমিত বিকারক") | Teacher to choose সীমিত বিকারক / লিমিটিং বিক্রিয়ক / সীমায়ক বিক্রিয়ক |
| equations-stoich | রাসায়নিক সমীকরণ | chemical equation | NCTB Chemistry | — |
| equations-stoich | বিক্রিয়ক, উৎপাদ | reactant, product | NCTB Chemistry | — |
| equations-stoich | স্টয়কিয়োমিতি | stoichiometry | NCTB Chemistry | Spelling varies (স্টয়কিয়োমিতি / স্টোইকিওমেট্রি); draft uses স্টয়কিয়োমিতি |
| equations-stoich | ভর সংরক্ষণ সূত্র | law of conservation of mass | NCTB Chemistry | — |
| energy-changes | তাপোৎপাদী বিক্রিয়া | exothermic reaction | Satt Academy guide; NCTB Chemistry | West Bengal uses তাপোৎপাদী; Bangladesh often তাপ উৎপাদী; teacher to confirm spacing/hyphenation |
| energy-changes | তাপহারী বিক্রিয়া, তাপশোষী বিক্রিয়া | endothermic reaction | Satt Academy guide; NCTB Chemistry | Draft uses তাপহারী and gives তাপশোষী as the alternative |
| energy-changes | এনথালপি, বিক্রিয়ার এনথালপি, ΔH | enthalpy, enthalpy change | Satt Academy enthalpy guide; NCTB Chemistry | — |
| energy-changes | সক্রিয়ণ শক্তি | activation energy | Satt Academy thermochemistry guide | — |
| cells | কোষ, কোষঝিল্লি, কোষপ্রাচীর | cell, cell membrane, cell wall | Teachers Portal 917645; NCTB Science | কোষঝিল্লি vs প্লাজমা ঝিল্লি; draft uses কোষঝিল্লি |
| cells | কোষদেহ / সাইটোপ্লাজম | cytoplasm | Teachers Portal 917645 | Draft uses সাইটোপ্লাজম first, কোষদেহ as the Bangla gloss |
| cells | নিউক্লিয়াস, মাইটোকন্ড্রিয়া, প্লাস্টিড, ক্লোরোপ্লাস্ট | nucleus, mitochondrion, plastid, chloroplast | NCTB Science | — |
| cells | রসধারা / ভ্যাকুয়োল | vacuole | NCTB Science | Teacher to confirm রসধারা / রসকোষ / ভ্যাকুয়োল |
| cells | গলজি বস্তু, রাইবোজোম | Golgi body, ribosome | NCTB Science | গলজি বস্তু / গলজি যন্ত্র; teacher to confirm |
| photosynthesis | সালোকসংশ্লেষণ | photosynthesis | Banglapedia; Teachers Portal 1736974 | সালোকসংশ্লেষ is also seen; draft uses সালোকসংশ্লেষণ |
| photosynthesis | ক্লোরোফিল, ক্লোরোপ্লাস্ট | chlorophyll, chloroplast | Banglapedia; NCTB Science | — |
| photosynthesis | পত্ররন্ধ্র | stoma / stomata | Banglapedia; NCTB Science | স্টোমাটা is the English loanword; draft uses পত্ররন্ধ্র |
| photosynthesis | আলোক-নির্ভর দশা, আলোক-অনির্ভর দশা | light-dependent stage, light-independent stage | Banglapedia; NCTB Science | Some books say আলোক দশা / অন্ধকার দশা; draft gives both plain descriptions |
| photosynthesis | সীমায়ক উপাদান | limiting factor | NCTB Science; Teachers Portal photosynthesis note | Teacher to confirm সীমায়ক উপাদান / নিয়ন্ত্রক উপাদান |
| photosynthesis | শ্বসন, ক্ষতিপূরণ বিন্দু | respiration, compensation point | Banglapedia; NCTB Science | — |

## Core glossary sent to the lesson drafters

Use these spellings throughout, including headings, captions, stems and feedback:

- Numbers and operations: স্থানীয় মান, ঘর, অঙ্ক, গুণ, গুণ্য, গুণক, গুণফল,
  যোগ, বিয়োগ, ভাগ, ভাগফল, ভাগশেষ, ঋণাত্মক, ধনাত্মক, সংখ্যারেখা, ভগ্নাংশ, লব,
  হর, সমতুল্য, মিশ্র ভগ্নাংশ, সাধারণ হর, অনোন্যক (explain "লব-হর উল্টে").
- Factors and decimals: গুণনীয়ক, গুণিতক, মৌলিক সংখ্যা, যৌগিক সংখ্যা, মৌলিক
  উৎপাদক, গ.সা.গু., ল.সা.গু., দশমিক সংখ্যা, দশমিক ভগ্নাংশ, দশমিক বিন্দু,
  দশমাংশ, শতাংশ, সসীম দশমিক, আবৃত্ত দশমিক, শতকরা, শতকরা হার.
- Algebra and number: হিসাবের ক্রম, সরলের ক্রম, বন্ধনী, BODMAS, সূচক, ভিত্তি,
  ঘাত, বর্গমূল, ঘনমূল, বীজগণিতীয় রাশি, চল, ধ্রুবক, পদ, সহগ, বিস্তৃতি, অভেদ,
  সরল সমীকরণ, এক চলক, বামপক্ষ, ডানপক্ষ, স্থানাঙ্ক, স্থানাঙ্ক জ্যামিতি,
  কার্তেসীয় তল, x-অক্ষ, y-অক্ষ, মূলবিন্দু, ভুজ, কোটি, চতুর্ভাগ, সরলরেখা,
  ঢাল, x-অন্তঃখণ্ড, y-অন্তঃখণ্ড, দ্বিঘাত সমীকরণ, দ্বিঘাত সূত্র, নিরূপক,
  শীর্ষবিন্দু, সমমিতি অক্ষ, করণী, দ্বিঘাত করণী, মূলদ, অমূলদ, অনুবন্ধী করণী,
  পূর্ণবর্গ পদ্ধতি, পূর্ণবর্গ গঠন.
- Science: বৈদ্যুতিক বর্তনী, তড়িৎ প্রবাহ, বিভব পার্থক্য, রোধ, ওহমের সূত্র,
  শ্রেণি সমবায়, সমান্তরাল সমবায়, অ্যামিটার, ভোল্টমিটার, মোল, মোলার ভর,
  অ্যাভোগাড্রো সংখ্যা, মোলার আয়তন, সীমিত বিকারক, রাসায়নিক সমীকরণ,
  বিক্রিয়ক, উৎপাদ, স্টয়কিয়োমিতি, ভর সংরক্ষণ সূত্র, তাপোৎপাদী বিক্রিয়া,
  তাপহারী বিক্রিয়া, তাপশোষী বিক্রিয়া, এনথালপি, ΔH, সক্রিয়ণ শক্তি, কোষ,
  কোষঝিল্লি, কোষপ্রাচীর, সাইটোপ্লাজম, কোষদেহ, নিউক্লিয়াস, মাইটোকন্ড্রিয়া,
  প্লাস্টিড, ক্লোরোপ্লাস্ট, রসধারা, গলজি বস্তু, রাইবোজোম, সালোকসংশ্লেষণ,
  ক্লোরোফিল, পত্ররন্ধ্র, আলোক-নির্ভর দশা, আলোক-অনির্ভর দশা, শ্বসন,
  ক্ষতিপূরণ বিন্দু, সীমায়ক উপাদান.

## Questions for the native Bengali teacher reviewer

1. Which board wording should be preferred where NCTB and WBBSE differ:
   বীজগণিতীয় vs বীজগাণিতিক, সরল vs একঘাত সমীকরণ, করণী vs দ্বিঘাত করণী,
   হিসাবের ক্রম vs সরলের ক্রম, দশমিক ভগ্নাংশ vs দশমিক সংখ্যা?
2. Should prose numerals be changed from Western digits `0-9` to Bengali
   digits `০-৯`? (Marked numeric answers already accept both.)
3. Please confirm or replace: অনোন্যক (reciprocal), আবৃত্ত দশমিক, নিরূপক
   (discriminant), অন্তঃখণ্ড (intercept), অনুবন্ধী করণী (conjugate surd),
   করণী নিরসন (rationalisation), সীমিত বিকারক (limiting reagent), রসধারা
   (vacuole), তাপহারী/তাপশোষী, সালোকসংশ্লেষণ vs সালোকসংশ্লেষ.
4. Do the Bengali captions and labels on the drawn figures read naturally in
   class, especially on the narrow 320 px screen?
5. Is the register plain enough for a Bengali-medium teacher at the board, and
   are any sentences too close to English word order?

## Taught edition, audio, figures and wording notes (18 December 2026)

- **Taught paths:** all 24 Bengali lessons now carry a full question-first taught path (`lib/lessons/authored/bn/taught-01.ts` … `taught-12.ts`, wired by `applyBengaliTaughtPath`). The taught wording uses the school Bengali terms in this file and in `reports/BENGALI_REVIEW.md`. Each section has a try-it question with four choices, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap.
- **Taught-path terms added for the native teacher to confirm:** অজানা (unknown), অনুমান (estimate), অবস্থান (position), আংশিক গুণফল (partial product), একক ভগ্নাংশ (unit fraction), ক্ষেত্রফল মডেল (area model), গ্রিড পদ্ধতি (grid method), দশমিক স্থান (decimal places), দিক (direction), পরিসীমা (range/perimeter in context), বণ্টন সূত্র (distributive law), মিশ্র সংখ্যা (mixed number), সরল করা (simplify), সারি-বিন্যাস (array), স্থানধারক (placeholder), হাতে রাখা (carry), সাধারণ গুণনীয়ক (common factor). These are ordinary classroom words used in the taught explanations and are listed here so the teacher can confirm or replace them.
- **Figure labels added:** শতক, দশক, একক (short place-column labels; the lessons write শতকের ঘর, দশকের ঘর, এককের ঘর), পৃষ্ঠতলের ক্ষেত্রফল (surface area), আয়তন (volume), ঘনক (cube), অ্যাম্পিয়ার (ampere), সবাত শ্বসন (aerobic respiration), সক্রিয়ণ অবস্থা (activation state), দাঁড়িপাল্লা (balance), কার্বন ডাইঅক্সাইড (carbon dioxide), সেলুলোজ (cellulose). These label the 24 frame figures and 21 plan figures and need the same teacher check.
- **Limiting reagent spelling:** the base lesson and taught path now both use সীমিত বিকারক, the form recorded in the table above; the earlier base-lesson spelling সীমিত বিক্রিয়ক was replaced.
- **Percentages wording:** the base lesson notation now reads `40-এর 15% = 6` and `40-এর 15% = 40-এর 10% + 40-এর 5% = 4 + 2 = 6`; the English phrase "15% of 40" was removed.
- **Audio:** the Bengali audio uses the piper voice `bn_BD-google-medium` (`bn_BD-google-medium.onnx`), the piper Bengali voice in the same piper family used for Hindi. Clips are measured with ffmpeg only and never played on the rendering machine.
- **Spoken form:** the spoken-text normaliser (`lib/lesson-audio.ts#spokenTextBn`) reads Bengali and Western digits, decimals, fractions, percentages, units, symbols, formulae and Latin variables as Bengali words; a hyphen before a genitive suffix (40-এর) is not read as a minus. The written lesson keeps the English numbers, formulae and symbols unchanged. A native ear must still check pronunciation, stress, phrasing and the reading of formulae and numbers.
- **Figures:** 24 frame figures (`lib/lesson-frame-figures-bn.ts`) and 21 plan/audio figures (`lib/lesson-plan-figures-bn.ts`) are localized with short Bengali labels and captions; the three prose maths plans without a plan figure fall back to the authored Bengali representation figure. Geometry, weights and numbers match English.
- **Layout and digits:** Bengali pages are left to right (`lang="bn"`, `dir="ltr"`), with Bengali script and Western digits 0-9 in prose as the draft decision above records; Bengali digits ০-৯ are accepted when a learner types a numeric answer in a marked check.
- **Draft line:** Bengali pages show only the Bengali draft line `বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।` The English repeat is not printed on the Bengali page.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `আদর্শ আকার`
- `সাধারণ সংখ্যা`
- `সূচকের নিয়ম`
- `দশের পাওয়ার`
- `আদর্শ রূপ`
- `অর্ডারের মাত্রা`
- `তাৎপর্যপূর্ণ অঙ্ক`
- `অসমতা`
- `সমাধান সেট`
- `সীমানা`
- `অসমতার চিহ্ন উল্টানো`
- `প্রতিফলন`
- `যৌগিক অসমতা`
- `ব্যবধি`
- `পূর্ণসংখ্যা সমাধান`
- `শর্ত`
- `যুগপৎ সমীকরণ`
- `স্বাধীন`
- `সমাধান`
- `অপনয়ন`
- `প্রতিস্থাপন`
- `সমান্তরাল রেখা`
- `অসীম সংখ্যক সমাধান`
- `সমাপতিত`
- `সাধারণ পার্থক্য`
- `সাধারণ অনুপাত`
- `nম পদ`
- `জ্যামিতিক ক্রম`
- `দ্বিঘাত ক্রম`
- `দ্বিতীয় পার্থক্য`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `প্রতিস্থাপন`
- `দ্বিঘাত`
- `মূল`
- `স্থানাঙ্ক`
- `ছেদবিন্দু`
- `বসিয়ে`
- `নিশ্চয়ক`
- `স্পর্শক`
- `পুনরাবৃত্ত মূল`
- `উৎপাদকে বিশ্লেষণ`
- `নিশ্চয়ক`


## Machine-draft key terms aligned for review (round 9, 23 December 2026)

These key terms were changed so the term appears as written in the taught paragraphs. No teaching prose changed.

- inequalities s2: `অসমতার চিহ্ন উল্টানো` -> `অসমতার চিহ্নটি উল্টে`
- simultaneous s2: `প্রতিস্থাপন` -> `মান বসিয়ে`

## Machine-draft key terms added for review (functions, trig-ratios, trig-identity, circle-theorems, 23 December 2026)

These key terms are copied from the taught text of the four new machine-draft lessons. They still need a native teacher check.

- functions s1: `ফাংশন নোটেশন`, `ইনপুট`, `প্রতিস্থাপন`
- functions s2: `যৌগিক`, `অভ্যন্তরীণ`, `বাইরের ইনপুট`, `যাতায়াত`
- functions s3: `বিপরীত ফাংশন`, `পারস্পরিক`, `কম্পোজিশন`
- functions s4: `ডোমেইন`, `পরিসীমা`, `উল্লম্ব রেখা পর`, `অনুভূমিক রেখা পরীক্ষ`
- functions s5: `উল্লম্ব লাইন পরীক্ষ`, `ডোমেইন`, `পরিসীমা`, `এক-থেকে-ওয়ান`
- trig-ratios s1: `অনুপাত`, `কর্ণ`, `বিপরীত`, `তীক্ষ্ণ কোণ`, `তীব্র কোণ`
- trig-ratios s2: `সাইন`, `কোসাইন`, `স্পর্শক`, `SOH-CAH-TOA`
- trig-ratios s3: `পুনর্বিন্যাস`, `অজান`, `sin`, `cos`
- trig-ratios s4: `বিপরীত`, `sin⁻¹`, `তীব্র কোণ`, `গ্রেডিয়েন্ট`
- trig-ratios s5: `ডিগ্রী`, `রেডিয়ান`, `ডিগ্রী মোড`, `রেডিয়ান মোড`
- trig-ratios s6: `কর্ণ`, `তীব্র কোণ`, `অনুপাত`, `ডিগ্রী`
- trig-identity s1: `একক বৃত্ত`, `স্থানাঙ্ক`, `চতুর্ভুজ`, `স্পর্শক`
- trig-identity s2: `পিথাগোরাস`, `পরিচয়`, `চতুর্ভুজ`
- trig-identity s3: `স্পর্শক`, `ভাগফল`, `অসংজ্ঞায়িত`, `চতুর্ভুজ`
- trig-identity s4: `সঠিক মান`, `সমবাহু`, `একক বৃত্ত`, `রেডিয়ান`
- trig-identity s5: `সময়কাল`, `প্রশস্ততা`, `সাইন`, `স্পর্শক`
- trig-identity s6: `আইডেন্টিটি`, `পরিচয়`, `বাতিল`, `ফ্যাক্টর`
- circle-theorems s1: `চাপ`, `জ্যা`, `সাবটেন করে`, `পরিধ`, `সেগমেন্ট`
- circle-theorems s2: `কেন্দ্র কোণ`, `প্রান্ত কোণ`, `সমদ্বিবাহু`, `একই চাপ`
- circle-theorems s3: `ব্যাস`, `সরল কোণ`, `একই সেগমেন্ট`, `পর`, `চক`
- circle-theorems s4: `চক্রাকার চতুর্ভুজ`, `বিপরীত কোণ`, `জোড়া`
- circle-theorems s5: `স্পর্শক`, `যোগাযোগের বিন্দ`, `লম্ব`, `ব্যাসার্ধ`
- circle-theorems s6: `ব্যাসার্ধ`, `সমদ্বিবাহু`, `চক্রীয় চত`, `কারণ`

## Machine-draft key terms added for review (biodiversity, 23 December 2026)

These key terms are copied from the taught text of the new machine-draft lesson. They still need a native teacher check.

- biodiversity s1: `বৈচিত্র্য`, `প্রজাতির সমৃদ্ধি`, `সমানতা`, `বাস্তুতন্ত্রের বৈচিত্র্য`
- biodiversity s2: `প্রতিক্রিয়া বৈচিত্র্য`, `কার্যকরী অপ্রয়োজনীয়তা`, `পরিষেবা`
- biodiversity s3: `কোয়াড্রেট`, `এলোমেলো নমুনা`, `ঘনত্ব`
- biodiversity s4: `বাসস্থান`, `ইউট্রোফিকেশন`, `আক্রমণাত্মক প্রজাতি`, `করিডোর`

## Machine-draft key terms added for review (pythagoras, angles-lines, area-perimeter, volume, 30 December 2026)

These key terms are copied from the taught text of the new machine-draft lessons. They still need a native teacher check.

- pythagoras s1: `সমকোণী ত্রিভুজ`, `কর্ণ`, `পা`
- pythagoras s2: `পা`, `পিথাগোরিয়ান ট্রিপল`, `ধনাত্মক বর্গমূল`
- pythagoras s3: `কর্ণ`, `পা`, `বর্গমূল`
- pythagoras s4: `কথোপকথন`, `দীর্ঘতম দিক`, `স্থূল`, `তীব্র`
- pythagoras s5: `সমকোণী ত্রিভুজ`, `কথোপকথন`, `লম্ব`, `কর্ণ`
- pythagoras s6: `কর্ণ`, `পা`, `বর্গমূল`
- angles-lines s1: `সরল রেখা`, `উল্লম্বভাবে বিপরীত`, `প্রতিবর্ত`
- angles-lines s2: `ট্রান্সভার্সাল`, `সংশ্লিষ্ট কোণ`, `বিকল্প কোণ`, `সম-অভ্যন্তরীণ কোণ`
- angles-lines s3: `অভ্যন্তরীণ কোণ`, `বাহ্যিক কোণ`, `নিয়মিত বহুভুজ`
- angles-lines s4: `স্কেল`, `সরল কোণ`, `সম্পূর্ণ`
- area-perimeter s1: `পরিধি`, `এলাকা`, `বর্গ একক`
- area-perimeter s2: `লম্ব উচ্চতা`, `সমান্তরাল বৃত্ত`, `ট্র্যাপিজিয়াম`
- area-perimeter s3: `যৌগিক আকৃতি`, `পরিধি`, `এলাকা`
- area-perimeter s4: `বর্গ`, `স্কেল ফ্যাক্টর`, `রূপান্তর`
- volume s1: `ঘন সেন্টিমিটার`, `আয়তন`, `ঘনক্ষেত্র`, `ঘন একক`
- volume s2: `প্রিজম`, `ক্রস-সেকশন`, `সিলিন্ডার`, `লম্ব উচ্চতা`
- volume s3: `সারফেস এরিয়া`, `জাল`, `কিউবয়েড`, `সিলিন্ডার`
- volume s4: `স্কেল ফ্যাক্টর`, `অনুপাত`, `মাত্রা`
- volume s5: `ক্ষমতা`, `ঘনমিটার`, `লিটার`, `আয়তন`
- volume s6: `আয়তন`, `পৃষ্ঠ এলাকা`, `ঘন একক`, `বর্গ একক`
