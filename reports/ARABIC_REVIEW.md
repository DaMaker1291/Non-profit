# Arabic review report

This report covers the 24 Arabic draft lessons in `lib/lessons/authored/ar/`. They are machine-assisted drafts, not reviewed teaching material. Nothing here claims that the lessons improve learning.

## Country variant and digit choice

**Country variant:** Jordan (Arabic-medium schooling), Modern Standard Arabic. Jordan was chosen because the official Jordanian NCCD Grade 6 and Grade 8 mathematics books are available in Arabic, and their Arabic-medium lessons print **Western digits 0-9**. The draft therefore keeps Western digits and the exact numbers, formulae and symbols of the English lesson. Arabic-Indic digits (٠١٢٣) and Extended Arabic-Indic digits (۰۱۲۳) are still accepted in marked checks where the answer is numeric, through the digit-folding normaliser described in `reports/ARABIC_SOURCES.md`.

## What every native Arabic-speaking teacher must check

- Whether each translated sentence sounds natural in a Jordanian Arabic-medium classroom, and whether any sentence is too literal or too informal.
- Whether the Jordanian term in the row below is the term used in the textbook the learners follow; where a regional term is flagged, decide whether to switch to the Egyptian, Maghrebi or Gulf term.
- That every number, formula, symbol, figure and accepted answer is still mathematically correct and unchanged from the English lesson. Accepted-answer arrays remain the English arrays; check that this is acceptable for the learners and whether local Arabic spellings should be added later.
- That right-to-left prose renders correctly while numbers, formulae and fractions stay left to right, and that the draft notice is visible in Arabic and English.
- That the Arabic UI labels, assessment labels and read-aloud wording are appropriate for the learners' age and region.

## One row per lesson

| # | Lesson | Uncertain sentences, terms and regional differences to check |
| --- | --- | --- |
| 1 | **القيمة المكانية** (`place-value`)<br>Place value | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: القيمة المكانية; العمود; الصورة المفكوكة; قطع القاعدة العشرية; الحمل.<br>Regional differences to flag: Egypt uses "القيمة المكانية" and "الصورة المفكوكة" (also "الصورة التحليلية"); Maghreb textbooks use "القيمة المنزلية" and "التفكيك". Jordan uses "القيمة المكانية" and "الصورة المفكوكة".<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"آلة الصندوق" for "till" (cash register) in the transfer item; Jordanian classroom Arabic may prefer "آلة المحاسبة" or "أمين الصندوق".<br>"علامة موضعية" for "placeholder"; check preferred Jordanian textbook expression.<br>"عصا" for ten-rod in base-ten blocks; check whether "قضيب" or "عصا" is standard.<br>"الفاصلة العشرية" for decimal point; standard in Jordan, but verify punctuation spacing with Western digits.<br>The phrase "العشرات المتساوية تعني..." and all short explanations should be read aloud to check sentence rhythm and clarity for Grade 5-6 learners. |
| 2 | **الضرب** (`multiplication`)<br>Multiplication | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: الضرب; العامل; المضروب فيه; الناتج الجزئي; قانون التبديل; قانون التوزيع; طريقة الشبكة; نموذج المساحة; الحمل.<br>Regional differences to flag: Maghreb textbooks use "الجداء" for product and "النشر" for expansion/distributive work; Egypt and Jordan use "الناتج" and "خاصية التوزيع". Check preference between "المضروب فيه" and "المضروب" for multiplier.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"طريقة الشبكة" for grid method; Egypt uses "طريقة الشبكة" or "المصفوفة"; verify Jordanian Grade 5 wording.<br>"الناتج الجزئي" for partial product; check alternative "الناتج الجزئي" vs "الجداء الجزئي".<br>"طريقة الضرب المختصر" for short multiplication; check local textbook term.<br>"الانتقال" for shifting a column; verify it is clear in context.<br>"قانون التبديل" and "قانون التوزيع"; some Jordanian books say "خاصية الإبدال" and "خاصية التوزيع".<br>All decimal examples (0.5 × 0.5 = 0.25, 0.6 × 0.8) should be checked for reading direction in RTL layout. |
| 3 | **الأعداد الصحيحة** (`negatives`)<br>Negative numbers / integers | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: الأعداد الصحيحة/السالبة; مستقيم الأعداد; الموضع; المقدار; المعامل; المقلوب; المقام المشترك; البسط; خارج القسمة; الناتج.<br>Regional differences to flag: Egypt uses "العدد السالب" and "خط الأعداد"; Maghreb uses "الأعداد النسبية" and "معلم مستقيم"; "reciprocal" is "المقلوب" (Egypt/Jordan) vs "المعكوس" in some Maghreb books. Confirm "سالب تسعة" vs "سالب 9" in Jordanian Grade 7 textbooks.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"سالب تسعة" and all negative-number phrases: confirm the Jordanian textbook's preferred reading order and whether "تحت الصفر" is used for negative temperatures.<br>"إلغاء دين" metaphor and "أفضل بثلاثة" in the introduction/objective; check naturalness for Grade 7.<br>"عملية الطرح" and "المعكوس الجمعي" avoided here; verify "إلغاء حركة" is clear.<br>"خمسة أنصاف" for 5/2 and "سالب خمسة عشر ثمنًا" for −15/8: check gender agreement and fraction reading.<br>"مستقيم الأعداد" vs "خط الأعداد" in Jordan; flag for alignment with official textbook.<br>All signed fractions written with ASCII `-`/`−` and `/`: check display in RTL with LTR isolation.<br>Mixed number notation "−1 7/8" and "−1 3/20" should be checked for readability.<br>The structured part asks for −8 as a number; keep answer key unchanged. |
| 4 | **الكسور** (`fractions`)<br>Fractions | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: الكسر; البسط; المقام; الكسر المكافئ; الكسر الفعلي/غير الفعلي; العدد الكسري; الكسر الوحدي; المقام المشترك; اختزال الكسر.<br>Regional differences to flag: Egypt/Jordan use "الكسر الفعلي" for proper fraction and "الكسر غير الفعلي" for improper; Maghreb uses "الكسر الحقيقي/غير الحقيقي" and "العدد الكسري" (also "العدد المختلط"). Check "المقام المشترك" vs "القاسم المشترك" — both used, Jordan often "المقام المشترك" for fractions and "القاسم المشترك" in divisibility.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"صفر فاصلة سبعة خمسة" for "nought point seven five": confirm whether Jordanian Grade 6 textbooks read decimals as "صفر فاصلة سبعة خمسة" or "خمسة وسبعون من مئة" / "صفر وخمسة وسبعون من مئة".<br>"العدد السفلي" / "العدد العلوي" used alongside "المقام" / "البسط"; check that the explanation of the bar model is not confusing.<br>"كسر وحدي" for unit fraction; flag for textbook consistency.<br>"الاختزال" for simplifying/cancelling; Maghreb uses "الاختزال" whereas some Egyptian books use "تبسيط الكسر". Confirm preferred term.<br>The fractions in the figure and notation are ASCII (`1/4`, `3/4 = 6/8`); check their rendering in RTL.<br>Accepted answers for a4 kept unchanged from English (`8/12`, `eight twelfths`, `eight-twelfths`); a native teacher should decide whether Arabic word answers ("ثمانية أثني عشر") should also be accepted in a later reviewed version.<br>"شريط" for bar model and "مظلل" for shaded; check Jordanian primary textbook wording.<br>Gravity/river/other contexts are not present; all contexts are pizza, chocolate, cake and flour. |
| 5 | **العمليات على الكسور** (`fraction-ops`)<br>Operations with fractions | Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.<br>Terms used: الكسر غير الفعلي، العدد الكسري، المقام، البسط، المقام المشترك، المضاعف المشترك الأصغر، المقلوب، «جزء من جزء»، «كم مرة يتسع».<br>Uncertain or teacher-check items:<br>English "twelfths" has no single common Arabic fraction noun in some textbooks. Draft uses «أجزاء من اثني عشر» (e.g. «أربعة أجزاء من اثني عشر») rather than a coined single word. Egyptian/Maghrebi books may prefer «أجزاء من 12» or «واحد على 12».<br>"six fifteenths" rendered «ستة أجزاء من خمسة عشر» to avoid inventing a fraction noun.<br>"proper fraction" rendered «الكسر الفعلي»; some books use «الكسر الحقيقي» or «الكسر العادي». "Improper" = «غير الفعلي»; regional alternatives «غير الحقيقي» / «المعتل».<br>"flip the divisor" rendered «قلب المقسوم عليه»; teacher should confirm local classroom wording, e.g. «اقلب الكسر الثاني واضرب».<br>"of" in "two thirds OF three fifths" rendered «ثلثا ثلاثة أخماس» and explained with «جزء من جزء». Check that the "من" reading is explicit enough for learners.<br>Metric unit `kg` left as `kg` in Arabic prose; some Jordanian books write «كجم». English numbers, fractions, symbols and accepted answers unchanged.<br>"sum of two positive fractions must be larger than either one" uses «أي منهما»; check clarity where the English says "either one".<br>"The LCM keeps every prime..." not in this lesson; "lowest common multiple" here rendered «المضاعف المشترك الأصغر».<br>Regional flags:<br>Egypt often uses «العامل المشترك الأكبر» for HCF and «الكسر الاعتيادي/غير الاعتيادي»; Jordan uses «القاسم المشترك الأكبر» and «الكسر الفعلي/غير الفعلي».<br>Maghreb uses «أسبقية العمليات» and «معادلة من الدرجة الأولى» elsewhere; not used in this lesson. |
| 6 | **القواسم والمضاعفات والأعداد الأولية** (`factors-primes`)<br>Factors, multiples and primes | Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.<br>Terms used: العامل، المضاعف، العدد الأولي، العدد المركب، زوج العوامل، التحليل إلى العوامل الأولية، شجرة العوامل، الصيغة الأسية/الترميز الأسّي، القاسم المشترك الأكبر (HCF)، المضاعف المشترك الأصغر (LCM)، الوحدة (for 1), الأعداد الأولية المشتركة.<br>Uncertain or teacher-check items:<br>"factor" translated «عامل» and "divisor" in explanations as «القاسم» where English says "divides"; Jordanian books use both «عامل» and «قاسم». Check that exercises use the local preferred noun consistently.<br>HCF/LCM abbreviations kept as Latin `HCF` and `LCM` because the English lesson uses them and the contract answer keys contain them. A teacher may want Arabic abbreviations or «ق.م.أ» / «م.م.أ» alongside; do not change answer keys without review.<br>"lowest common multiple" translated «المضاعف المشترك الأصغر» (standard) while the English word is "lowest"; flag the wording difference.<br>"index notation" rendered «الترميز الأسّي / الصيغة الأسية»; alternatives «الكتابة الأسية» or «الترميز بالأسس». "index" as noun rendered «الأس».<br>"1 is the unit" rendered «إنه الوحدة»; teacher should confirm whether local textbooks say «العدد 1 ليس أوليًا ولا مركبًا» only, or also «الوحدة».<br>"cancel" not present; "cancel" in other lessons may need «اختصار».<br>"a prime cannot be built from other primes" rendered «لا يُبنى من أعداد أولية أخرى»; check the uniqueness proof wording is clear for Grade 6-8.<br>"Packing identical boxes" and "bells/buses" contexts kept; `kg` not present. All numeric expressions, powers, symbols and accepted answers unchanged from English.<br>"Greatest possible" rendered «أكبر عدد ممكن»; "Next together" rendered «معًا في المرة التالية»; check these contextual phrases.<br>Regional flags:<br>Egypt: «العامل المشترك الأكبر» / «المضاعف المشترك الأصغر»; «التحليل إلى العوامل الأولية» common. Gulf: «التحليل إلى العوامل الأولية» also common; some use «القاسم المشترك الأكبر».<br>Maghreb: «القاسم المشترك الأكبر» and «المضاعف المشترك الأصغر»; «النشر والتعميل» for expand/factorise in algebra. |
| 7 | **الأعداد العشرية** (`decimals`)<br>Decimals | Country variant: Jordan (Arabic-medium maths). Western digits 0-9 and the point `.` kept from English.<br>Terms used: العدد العشري، الفاصلة العشرية، القيمة المكانية، منزلة الأعشار، منزلة الأجزاء من مائة، منزلة الأجزاء من ألف، البسط، المقام، عدد عشري منتهٍ، عدد عشري دوري، عدد نسبي/غير نسبي.<br>Uncertain or teacher-check items:<br>The English decimal point `.` was kept exactly (e.g. 0.45, 0.333...), not converted to the Arabic decimal separator `٫`. The word «الفاصلة العشرية» is used for the separator; a teacher may prefer «النقطة العشرية» when the symbol is a dot.<br>"hundredths" rendered «أجزاء من مائة» and "thousandths" «أجزاء من ألف» so that place-value columns remain explicit; some books use «أعشار المائة» or «أجزاء المائة».<br>"terminating" = «منتهٍ» and "recurring" = «دوري». Some textbooks use «كسر عشري منتهٍ/دوري» or «متكرر»; check local convention.<br>"rational/irrational" rendered «نسبي/غير نسبي»; some books say «قياسي/غير قياسي» or «أصم» for surds. This lesson's "square root of 2" rendered «الجذر التربيعي للعدد 2».<br>"Going on for ever is not the same as having no pattern" reworded as «الاستمرار إلى ما لا نهاية ليس الشيء نفسه كعدم وجود نمط»; teacher should check naturalness.<br>"0.999... equals 1" explanation uses x and subtraction exactly as English; algebra symbols and numbers unchanged.<br>The structured short-answer criterion label for the repeating decimal was translated to «0.41666... مع تكرار الرقم 6»; all `accept` arrays are byte-for-byte unchanged from English, including English forms such as `0.416 recurring`.<br>`£` not present; units none. All numbers, decimals, recurring dots/ellipses and accepted answers unchanged from English.<br>Regional flags:<br>Egypt/Jordan: «منزلة الأعشار» for tenths; Maghreb: «الرتبة» / «الفاصلة العشرية»; decimal separator in print differs by country (`.` vs `٫` vs `,`).<br>"recurring decimal" in some books «عدد عشري دوري» and in others «كسر عشري متكرر». Keep Jordanian «دوري». |
| 8 | **النسب المئوية** (`percentages`)<br>Percentages | Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.<br>Terms used: النسبة المئوية، بالمائة، الخصم، السعر الأصلي، السعر المخفض، الزيادة، الانخفاض، المعامل (multiplier)، التغير النسبي، النسبة المئوية العكسية، الحصة.<br>Uncertain or teacher-check items:<br>"multiplier" rendered «المعامل» (and once «معامل الضرب» in objectives). Some textbooks use «معامل الضرب» or «العامل المضروب»; check local preferred term.<br>"per cent means out of a hundred" rendered «عبارة بالمائة تعني من مائة». Check punctuation and whether to write «في المائة» instead of «بالمائة»; Jordan uses «بالمائة» commonly.<br>"a share counted in hundredths" rendered «حصة تُعد بالأجزاء من مائة»; alternative «حصة محسوبة من مائة».<br>"label price" rendered «سعر الملصق»; teacher may prefer «السعر المعلن».<br>"till splits £1" context kept with `£` and `£0.33` unchanged; currency symbol/format not localised. "penny" rendered «بنس» and "pence" «بنسات».<br>Notation `15% of 40 = 6` was translated to `15% من 40 = 6` and `15% من 40 = 10% + 5% = 4 + 2 = 6`; the figure mark label likewise. Numbers and symbols unchanged; the connective "of" was rendered «من». Check that textbook notation would not prefer keeping `of`.<br>"reverse percentage" rendered «النسبة المئوية العكسية»; alternative «النسبة المئوية المعكوسة». Check local wording.<br>"successive discounts multiply" uses «الخصومات المتتالية تُضرب ولا تُجمع»; check clarity of passive voice.<br>All numeric values, percentages, currency amounts and accepted answers unchanged from English. The lesson includes no structured short-answer `accept` arrays.<br>Regional flags:<br>Maghreb uses «النسبة المئوية» and «معامل الضرب»; some Gulf books say «النسبة المئوية» and «المعامل» similarly. Egypt uses «النسبة المئوية»; "discount" is «الخصم» across regions.<br>"percentage change" rendered «التغير النسبي» (common in Jordan); some books say «التغير في النسبة المئوية». Check the local preferred phrase. |
| 9 | **ترتيب العمليات** (`order-ops`)<br>Order of operations | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: ترتيب العمليات; الأقواس; القوى/الأسس; الرتبة; الضرب والقسمة لهما الرتبة نفسها; التجميع; التعويض.<br>Regional differences to flag: Jordan and Egypt commonly use "ترتيب العمليات"; Maghreb textbooks use "أسبقية العمليات" (and order of operations in French-influenced curricula). "القوى" vs "الأسس": English uses "indices" in one paragraph; some Jordanian books use "الأسس" while others use "القوى". Flag "الأقواس" (Jordan/Egypt) vs "الأقواس" (standard); some texts say "الأقواس" for brackets and "الأقواس المعقوفة" for braces.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"المقدار" for "expression" throughout; confirm Jordanian Grade 8 preferred term "المقدار الجبري/العددي" vs "التعبير".<br>"الرتبة" for "rank" (as in equal rank of operations); check whether "المرتبة" or "درجة الأولوية" is more natural in the target textbook.<br>"كسر التعادل" for "tie-break" in misconception m1; this is a translated metaphor and may need simpler classroom wording.<br>"سيارة أجرة" context with £3 and £2 and "تلميذ" for pupil; check currency/context is acceptable for Jordanian learners (the English amount and pound sign are kept unchanged).<br>"نموذج" is not used here; check "تمثيل" for representations.<br>"لا يُعاد إنتاجه" / "reproduction: none" kept as metadata; check provenance wording.<br>Accepted answers kept unchanged from English (`7`, `17`); a native teacher should decide later whether Arabic-Indic digits need explicit written acceptance in the scheme (the marked check now folds Arabic-Indic digits at grading time). |
| 10 | **القوى: مقدمة** (`indices-intro`)<br>Powers: introduction | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: الأس; القوة; الأساس; المعامل; قانون الضرب/القسمة للقوى; قوة مرفوعة إلى قوة; المقلوب; الجذر التربيعي; الجذر التكعيبي; الجذر الرابع; الفرق بين مربعين (not in this lesson).<br>Regional differences to flag: "الأس" and "القوة" are both used; Jordan/Egypt differentiate "الأس" (index/exponent) and "القوة" (power), while some textbooks use "الأسس" for the whole topic. Maghreb uses "الأس" and "القوة" too but writes "قوة عدد" and "الأسس". "الجذر التكعيبي" vs "الجذر التكعيبي للعدد"; "المقلوب" vs "مقلوب العدد". Flag these.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"الأس" for both "index" and "exponent" (English uses both names); confirm whether the Jordanian textbook prefers "الأس" or "القوة" in each sentence.<br>"الرمز aⁿ" and superscript rendering `aᵐ⁺ⁿ`, `aᵐ⁻ⁿ`, `aᵐⁿ`, `16³⁄⁴`: verify these render correctly in RTL and that the Arabic sentence reads naturally around them.<br>"رفع عدد إلى قوة" vs "حساب القوة" for "evaluate a power"; check classroom wording.<br>"قوة سالبة" vs "أس سالب": English says "negative index"; we used "الأس السالب" mostly, but check consistency where "قوة" appears.<br>"العدد غير الصفري" and "غير معرّف" for undefined; check textbook phrase for 0⁰ being undefined.<br>"نشاط نقل أثر انتشار الإشاعة" in provenance; verify "rumour-spreading transfer" wording matches the intended classroom task.<br>"الخطة" for "plan video" in accessibility; check meaning (the optional lesson plan video) is clear.<br>The notation line r2 ends with an Arabic clause "كل حد هو الذي قبله مقسومًا على 2" inside a maths.expression notation; check display width and bidi.<br>Accepted answers kept unchanged from English (`12x^7`, `12x⁷`, `12 x^7`, `12x7`, `9`); a native teacher should check whether Arabic word/letter forms or Arabic-Indic digits are sensible for later reviewed versions. |
| 11 | **المقادير الجبرية** (`algebra-expressions`)<br>Algebraic expressions | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: المعامل; المجهول; المتغير; الثابت; الحد; الحدود المتشابهة; الجزء الحرفي; فك القوس/فك الأقواس; خاصية التوزيع; التعويض; الحساب؛ نموذج المساحة.<br>Regional differences to flag: "فك الأقواس" (Jordan/Egypt) vs "النشر" (Maghreb, especially Morocco/Algeria/Tunisia); "خاصية التوزيع" (Jordan/Egypt) vs "خاصية التوزيع/التوزيعية" and "النشر". "المقدار الجبري" (Jordan) vs "التعبير الجبري" (some Egyptian texts) vs "العبارة الجبرية". "الحدود المتشابهة" vs "الحدود المتشابهة/المتماثلة". Flag all.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"المقدار" for "expression" throughout; confirm Jordanian Grade 8 textbook preference "المقدار الجبري" vs "العبارة الجبرية".<br>"المجهول" vs "المتغير": English distinguishes "unknown" and "variable"; we used "المجهول" for unknown and "المتغير" for variable. Check that the distinction reads naturally in Arabic.<br>"نموذج المساحة" for "area model"; some textbooks say "النموذج المساحي" or "تمثيل المساحة".<br>"كوب" / "علبة" context: we used "علب أقلام السبورة" and "عدادات" for counters; check "أقلام السبورة" (whiteboard pens) and "عدادات" are natural in Jordanian primary classrooms.<br>"نموذج المساحة" rectangle labels `x`, `4`, `3` are kept unchanged; check figure caption reading order in RTL.<br>"المقدار الأصلي" / "المقدار المبسّط" and "التعويض" wording; check classroom register.<br>"يُضاعف ثلاث مرات" for "is tripled"; check clarity with coefficient 3.<br>The area-model notation and captions use "الخلية" for cell; some books say "الجزء" or "المنطقة". Flag.<br>Accepted answers kept unchanged from English (`5x + 7`, `5x+7`, `8x - 12`, `8x−12`, `8x-12`); a native teacher should check whether Arabic-Indic digits or Arabic spacing variants need later addition. |
| 12 | **نشر المقادير** (`algebra-expand`)<br>Expanding brackets | Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.<br>Terms used: فك الأقواس المفردة والمزدوجة; الحدود المتشابهة; المعامل الأوسط; التحليل; المقدار التربيعي; الفرق بين مربعين; المربع الكامل; الإشارة; التعويض.<br>Regional differences to flag: "فك الأقواس" (Jordan/Egypt) vs "النشر" and "التحليل" vs "التعميل" (Maghreb). "الفرق بين مربعين" is standard across regions, but Maghreb uses "الفرق بين مربعين" / "المتطابقة الشهيرة الثالثة" and "المتطابقات الهامة" for special products. "المعادلة/المقدار التربيعي" vs "كثير الحدود من الدرجة الثانية" etc. Flag.<br>Uncertain sentences/terms a native Arabic-speaking teacher must check:<br>"المقدار التربيعي" vs "الكثير الحدود التربيعي" or "العبارة التربيعية" for "quadratic expression"; check Jordanian Grade 8-10 preferred term.<br>"المعامل الرئيسي" for "leading coefficient"; verify textbook wording.<br>"الفرق بين مربعين" derived from cancelling cross products; check the explanation reads clearly when "الحدان المتقاطعان" is used for "cross terms".<br>"القوس المفرد/القوسان" and "المضاعف خارج القوس" wording; check naturalness.<br>"الإنشاد" for "chant" in introduction.why ("First, outside, inside, last") — the English mnemonic is not translated; check whether a Jordanian teacher would prefer to omit or localise the mnemonic.<br>"إطار مستطيل" for "rectangular frame" and "السمك 2 متر" — check physical plausibility and whether "إطار" is the right term for the frame context.<br>"الفرق بين مربعين" notation r3 includes Arabic "لأن" inside math notation; check bidi rendering and whether to keep only symbols in notation.<br>"المربّع" / "مربّع" spelling consistency with superscripts; check `x²` and `(3x)²` render LTR.<br>Accepted answers kept unchanged from English (`x² + 4x − 21`, `x^2+4x-21`, `x²+4x−21`, `(5x + 7)(5x − 7)`, `(5x-7)(5x+7)`, `(5x+7)(5x-7)`); a native teacher should check whether Arabic-Indic digits need explicit acceptance later. |
| 13 | **المعادلات الخطية** (`linear-equations`)<br>Linear equations | Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9 in lesson text; Arabic-Indic digits are handled by the marking layer for numeric answers. Accepted answers unchanged from English.<br>Terms used: المعادلة الخطية، المجهول، المعامل، الثابت، الحدود المتشابهة، فك القوس، التعويض، التحقق.<br>Regional term differences to flag: المعادلة الخطية (Jordan/Egypt) vs معادلة من الدرجة الأولى (Maghreb); فك القوس (Jordan) vs نشر (Maghreb); المجهول vs المتغير; اختبار/تحقق بالتعويض.<br>Uncertain sentences/terms a native teacher must check:<br>"المعادلة ميزان" and "الميزان" as a metaphor for balance; whether Jordanian textbooks prefer "كفة الميزان" or "المساواة".<br>"المقدار" for expression; check whether "التعبير الجبري" is clearer for Grade 8.<br>"العقد" for phone contract and "الرسم الثابت" for fixed charge (insurance/phone context).<br>"£5" and "£0.10" kept as in English; teacher should confirm whether to convert to Jordanian dinar or keep sterling for fidelity.<br>"m" as minutes variable in transfer; check that using m does not conflict with gradient m taught later.<br>Sentence: "اطرح 5 من الطرفين أولًا. القسمة قبل إزالة 9 تترك كسرًا..." — check that the error feedback is precise in Arabic.<br>"المعادلة المعاد ترتيبها" in model answer — style check for naturalness.<br>Use of Arabic punctuation (، ؛ «») and spacing around Latin formulas. |
| 14 | **الإحداثيات الديكارتية** (`coordinates`)<br>Cartesian coordinates | Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.<br>Terms used: الإحداثيات، الزوج المرتب، المستوى الإحداثي، نقطة الأصل، المحور الأفقي، المحور الرأسي، الأرباع، المقطع مع المحور.<br>Regional term differences to flag: الزوج المرتب / الإحداثيات (Jordan/Egypt) vs معلم متعامد ممنظم / إحداثيات نقطة (Maghreb); الربع vs ربع المستوي; المقطع مع المحور y vs ترتيب الأصل.<br>Uncertain sentences/terms a native teacher must check:<br>Map analogy "easting before northing" rendered as "الشرق قبل الشمال" — check whether a Jordanian classroom would use "الإحداثي السيني قبل الصادي" or "شرقًا ثم شمالًا".<br>"الربع العلوي الأيمن / السفلي الأيسر" quadrant names; check Jordanian textbook convention and whether ordinal names (الربع الأول...) should be added first.<br>"المحور الأفقي/الرأسي" vs "محور السينات/محور الصادات" — Jordanian books commonly say محور السينات والصادات; teacher must decide.<br>"المقطع مع المحور x" and "المقطع مع المحور y" — check preferred term (المقطع السيني/الصادي or نقطة التقاطع).<br>"الدالة" in "المستقيم الرأسي ليس دالة في x" — check that function terminology is familiar at this level.<br>"شبكة" for grid and "مربع" for a grid square; check whether "وحدة" is better than "مربع".<br>Worked-example answer uses "A تبعد 3..." to keep digits 3, 2, 4 as in English.<br>Notation lines translate English words (right/down/intersection) between formulas; teacher should check they read naturally right-to-left while the formulas remain left-to-right. |
| 15 | **المستقيم والميل** (`straight-lines`)<br>Straight lines and gradient | Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.<br>Terms used: الميل، المقطع مع المحور y، المقطع مع المحور x، معادلة المستقيم، المستقيمات المتوازية، المستقيمات المتعامدة، معدل التغير، الصعود والمسافة الأفقية.<br>Regional term differences to flag: الميل (Jordan/Egypt/Gulf) vs المعامل الموجه (Maghreb); المقطع مع المحور y vs ترتيب المبدأ/الأصل (Maghreb); الصعود على المسافة الأفقية vs فرق الترتيب على فرق الأفصول.<br>Uncertain sentences/terms a native teacher must check:<br>"المقبضان" (two dials) as a metaphor for gradient and intercept — check that it is clear and not too literal.<br>"المحور القائم/المنتصب" translated as "المحور الرأسي"; English "upright axis" and "flat axis" also rendered "الرأسي/الأفقي".<br>"ميل غير معرَّف" for undefined gradient — check Jordanian textbook wording (غير معرف vs غير موجود).<br>"المقلوب السالب" for negative reciprocal — check preferred term (المقلوب المعاكس / المقلوب السالب).<br>"التسعيرة" for tariff, "سيارة أجرة" for taxi, "درّاج" for cyclist — style check.<br>"الرسم البياني للمسافة والزمن" and "رسم السرعة والزمن"; "الإزاحة" for displacement — check science-term alignment with Jordanian physics.<br>Check the sentence "المستقيم الرأسي ليس دالة في x" for the level and the preferred word for function.<br>"تقاطع/نقطة التقاطع" and "يتقاطعان" consistency.<br>Figure/notation lines include Arabic words between formulas; check readability with RTL layout and LTR formulas. |
| 16 | **المعادلات التربيعية** (`quadratics`)<br>Quadratic equations | Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.<br>Terms used: المعادلة التربيعية، المقدار التربيعي، التحليل إلى عوامل، خاصية الضرب الصفري، الجذر، الجذر المكرر، المميز، صيغة إكمال المربع، القطع المكافئ، الرأس، محور التماثل، القيمة العظمى، القيمة الصغرى.<br>Regional term differences to flag: المعادلة التربيعية (Jordan/Egypt) vs معادلة من الدرجة الثانية (Maghreb); المميز vs المبينة (Maghreb); القانون العام (Maghreb/Egypt) vs الصيغة التربيعية (used in text); القطع المكافئ vs المنحنى المكافئ; الرأس vs قمة المنحنى.<br>Uncertain sentences/terms a native teacher must check:<br>English objectives spell numbers as words ("x² plus five x plus six"); Arabic draft uses symbols x² + 5x + 6 = 0 to keep maths clear. Teacher should confirm symbols are preferred.<br>"خاصية الضرب الصفري" — check whether Jordanian textbooks call it "خاصية الضرب في الصفر" or "قاعدة حاصل الضرب الصفري".<br>"الجذر المكرر" and "جذران حقيقيان مختلفان" — confirm terminology for repeated and distinct roots.<br>"الرأس" for vertex and "نقطة التحول" for turning point — check preferred Jordanian term.<br>"نموذج المساحة" in accessibility ("area model's regions are labelled") — confirm this matches the actual authored figure/representation in the English lesson (the Arabic draft keeps the same spec).<br>"ممر" — transfer uses "ممر مستطيل" for rectangular path; confirm "ممر" vs "مسار".<br>"متر مربع" symbol m² and unit "m" in transfer; teacher should check unit formatting for Arabic-medium science/maths.<br>"القيمة الدنيا/العظمى" phrasing in explanation; ensure consistent with Jordanian Grade 8 wording.<br>Statement "a quadratic can have two, one or no real solutions" and relation to "touch once"; check clarity of "يلامس" vs "يقطع". |
| 17 | **الجذور والجذور التربيعية** (`surds`)<br>Surds and square roots | Country variant: Jordan (Arabic-medium schooling), Modern Standard Arabic with Jordanian textbook terms. Western digits (0123456789) used throughout to match the English lesson's numbers and formulae; Arabic-Indic digits are accepted in marked numeric checks by the grading normaliser.<br>Terms chosen: الجذور الصم (surds), الجذر التربيعي (square root), المجذور (radicand), العامل التربيعي / المربع الكامل (square factor / perfect square), المعامل (coefficient), المرافق (conjugate), ترشيد المقام (rationalising the denominator), الفرق بين مربعين (difference of two squares).<br>Regional differences to flag: Egypt/Jordan commonly say ترشيد المقام; Maghreb textbooks often say إنطاق المقام or جعل المقام نسبيًا. الجذور الصم is common in Jordan/Egypt; some Gulf and Maghreb books use الجذور غير النسبية or الأعداد الصماء. المرافق (conjugate) may be called العدد المرافق or المرافق الجبري. Coefficient is المعامل in Jordan/Egypt and المعامل العددي in some Gulf books.<br>Uncertain sentences/terms for a native teacher: «العدد خارج الجذر الأصم يضربه. ولا يُجمع مع العدد الذي بداخله» (English: "A number outside a surd multiplies it. You do not add it to the number inside." — natural but informal; check grade-level wording). «إشارة الجذر» for radical sign (some books use رمز الجذر). «قوسين مرافقان» in the rectangle transfer (brackets are conjugates). «الحدان المتقاطعان» (cross terms) may be called الحدود المشتركة in some Jordanian books. «ليس له عامل تربيعي متبقٍ» (no square factor left) is slightly formal.<br>Must check: Arabic grammar and agreement (e.g. ترشيد المقام الصحيح يعطي); that all formulae and numbers remain identical to English; that the three accepted-answer arrays remain English-only; the term for "surd" matches the chosen Jordanian curriculum; direction of every formula in the rendered RTL page. |
| 18 | **إكمال المربع** (`completing-square`)<br>Completing the square | Country variant: Jordan, Modern Standard Arabic. Western digits used throughout, matching the English numbers and formulae.<br>Terms chosen: إكمال المربع (completing the square), مربع كامل (perfect square), الحد الثابت (constant), المعامل (coefficient), القوس (bracket), نقطة الرأس (turning point), القيمة الصغرى/العظمى (minimum/maximum), محور التماثل (axis of symmetry), القطع المكافئ (parabola), الفرق بين مربعين (difference of two squares).<br>Regional differences to flag: turning point is نقطة الرأس in Jordan/Egypt, رأس المنحنى in some Gulf books, and نقطة التحول or الذروة in some Maghreb translations. Completing the square is إكمال المربع in Egypt/Jordan/Gulf; Maghreb books say إتمام المربع. Parabola is القطع المكافئ in Egypt/Jordan; some Maghreb books say القطع المكافئ too, but قطع مكافئ is also written. Constant is الحد الثابت or الثابت.<br>Uncertain sentences/terms for a native teacher: «الفناء» for "patio" (Moroccan/Algerian usage; in Jordan a patio might be فناء or ساحة or تراس — check the image fit). «شبه مربع» for "almost a square" (acceptable but could be «يكاد يكون مربعًا»). «القطع الأربع نفسها» (the same four pieces). «قوس مضروب في نفسه» (one bracket multiplied by itself). «نصف المعامل» as a verb instruction «أنصّف المعامل» (natural in class Arabic; check whether the textbook uses اقسم المعامل على 2). «إشارة القوس» (sign inside the bracket). «قيمة عظمى/صغرى» vs «قيمة عظمى/دنيا».<br>Must check: whether the Jordanian textbook uses نقطة الرأس or رأس المنحنى; the Sunday/grade wording in «المرحلة 4، المستوى المتقدم»; the £ currency examples and «مئات الجنيهات» (the English uses pounds; if a Jordanian edition is intended, the teacher must decide whether to keep £ or localise to dinars); all algebra signs, superscripts and accepted arrays; RTL rendering of every completed-square expression. |
| 19 | **الدوائر الكهربية** (`electricity-circuits`)<br>Electric circuits | Country variant: Jordan, Modern Standard Arabic. Western digits used throughout; symbols V, A, Ω, W and all values unchanged from English.<br>Terms chosen: الدائرة الكهربية (electric circuit), شدة التيار (current), فرق الجهد (potential difference), المقاومة (resistance), الأمبير (ampere), الفولت (volt), الأوم (ohm), الكولوم (coulomb), التوالي (series), التوازي (parallel), المصباح (bulb), البطارية (battery), الأميتر / مقياس التيار (ammeter), الفولتميتر / مقياس فرق الجهد (voltmeter), الفتيلة (filament), الثرمستور (thermistor), الدايود (diode), محفوظة (conserved), زائد عن الحاجة (in excess).<br>Regional differences to flag: Egypt/Jordan say فرق الجهد; Maghreb books say التوتر الكهربائي and شدة التيار. Series/parallel: التوالي والتوازي in Egypt/Jordan/Gulf; التسلسل والتوازي in Maghreb (الربط على التسلسل). Ammeter: الأميتر (common) vs مقياس التيار; voltmeter: الفولتميتر vs مقياس فرق الجهد. Battery: البطارية vs المدخرة (Maghreb). Bulb: المصباح vs المصباح الكهربائي.<br>Uncertain sentences/terms for a native teacher: «الدائرة قصة طاقة تُروى بعملتين» ("an energy story told in two currencies" — metaphor; check it suits the grade). «الشحنة لا تُصنع ولا تفنى» (charge is never made and never lost — good MSA, check preferred phrasing). «ليستا قبل وبعد» (they are not a before and an after). «الأميتر يقرأ القيمة نفسها» (an ammeter reads the same value — colloquial use of يقرأ; some teachers prefer يعطي القراءة نفسها). «الفولت مقسومًا على الأمبير يعطي الأوم» and «جهد المصدر» (supply voltage — check whether the textbook says جهد المصدر or فرق جهد المصدر). «الدايود» vs «الصمام الثنائي» (diode). «الثرمستور» is a loanword; some books say المقاومة الحرارية.<br>Must check: all structured-part accepted arrays and method accept arrays are still English-only and unchanged; the diagram labels and the letter A inside the ammeter symbol; physics unit symbols and equation V = I R; Arabic grammar in feedback and marking sections; whether «الأوم» or «أوم» is used after numbers in the Jordanian book; RTL layout of diagrams and circuit labels. |
| 20 | **الحسابات بالمول** (`moles-calcs`)<br>Mole calculations | Country variant: Jordan, Modern Standard Arabic. Western digits used throughout; chemical formulae, subscripts, arrows and units unchanged from English.<br>Terms chosen: المول (mole), كمية المادة (amount of substance), الكتلة المولية (molar mass), الكتلة الصيغية النسبية (relative formula mass), الكتلة الذرية النسبية (relative atomic mass), المذاب (solute), المحلول (solution), التركيز (concentration), المتفاعل المحدد (limiting reactant), المتفاعل الزائد عن الحاجة (reactant in excess), النسبة المولية (mole ratio), المعادلة الموزونة (balanced equation), ثابت أفوغادرو (Avogadro's constant), وحدة الصيغة (formula unit), ديسيمتر مكعب (cubic decimetre).<br>Regional differences to flag: Egypt/Jordan say التركيز المولاري or التركيز بوحدة mol/dm³; Maghreb books say التركيز المولي or المولارية. Limiting reactant is المتفاعل المحدد in Egypt/Jordan/Gulf; المتفاعل الحدي in Maghreb. Relative formula mass is الكتلة الصيغية النسبية in Jordan/Egypt for ionic substances, while some books use الكتلة الجزيئية النسبية (relative molecular mass) even for formulae. Avogadro's constant: ثابت أفوغادرو vs عدد أفوغادرو. Cubic decimetre: ديسيمتر مكعب vs لتر (some books introduce dm³ as لتر). Excess is زائد عن الحاجة or فائض.<br>Uncertain sentences/terms for a native teacher: «المول جسر لا صيغة تُحفظ» (source comment only, not learner-facing — no action needed). «المول عدد يمكن وزنه» ("a count that can be weighed" — check naturalness). «نسبة كتلية» / «نسبة مولية» (mass ratio / mole ratio). «الحجم» used for amount/size in «تحقق من الوحدة والحجم والحساب العكسي» ("check the unit, the magnitude and the reverse calculation") — the Arabic could be ambiguous with volume; consider «حجم المقدار» or «معقولية المقدار». «كسر من مول» ("a fraction of a mole"). «تتحول إلى كتلة من الناتج» (turns back into a mass of product). «وحدة صيغة» for formula unit (also صيغة كيميائية? check Jordanian usage).<br>Must check: all chemical formulae, subscript numerals, arrows, units and numbers remain unchanged; all accepted arrays (including «eleven grams») remain English-only; grammar in the long explanation paragraphs; the Jordanian terms for mole, molar mass and limiting reactant; numerical answers and unit symbols in RTL rendering. |
| 21 | **المعادلات الكيميائية والحساب الكيميائي** (`equations-stoich`)<br>Chemical equations and stoichiometry | **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9) and ASCII decimal points as in the Jordanian Grade 8 mathematics book.<br>**Figures / numbers / accepted answers:** unchanged. The `check.accepted` array in a2 is byte-identical to the English lesson, including the long English model sentence.<br>**Terms and uncertain choices a native teacher must check:**<br>`stalk` / `balance` — used موازنة المعادلة and موازن; check the preferred Jordanian textbook form (موازنة vs وزن المعادلة).<br>`coefficient` — المعامل; `subscript` — الدليل السفلي. Confirm Jordanian ministry wording (some books use الرقم السفلي).<br>`relative formula mass` — الكتلة الصيغية النسبية; Egypt/Jordan alternatives: الكتلة الجزيئية النسبية / الكتلة المولية النسبية. Flagged because it depends on whether the substance is molecular.<br>`mole` — المول; `limiting reactant` — المتفاعل المحدد (some textbooks: المادة المحددة للتفاعل). Regional difference to check.<br>`excess reactant` — المتفاعل الزائد / بزيادة; check preferred phrase.<br>`Avogadro's number` — عدد أفوغادرو (also ثابت أفوغادرو). Verify transliteration style in the chosen textbook.<br>`particle model` — نموذج الجسيمات; `species` — المادة (rendered as المادة in prose, not النوع الكيميائي). Check if النوع الكيميائي is preferred for `species`.<br>`sulfur` etc. not present. `carbon monoxide` — أول أكسيد الكربون; `hydrogen peroxide` — فوق أكسيد الهيدروجين (Egypt/Jordan also ماء الأكسجين). Flag regional variant.<br>`propane` — البروبان; `methane` — الميثان. Standard.<br>**Sentences with possible ambiguity:** the phrase “Think of it as algebra with atoms” rendered as «اعتبرها جبرًا بالذرات»; the sentence “A coefficient that refuses to stay whole” rendered idiomatically as «أمامك معامل يرفض أن يبقى عددًا صحيحًا». Check naturalness.<br>**Units and notation:** `g`, `mol`, `kJ/mol`, `°C` left as Latin symbols; chemistry formulas left exactly as English (C₃H₈, H₂O₂, etc.) and must be reviewed in RTL display to confirm the LTR isolation wrapper keeps them readable.<br>**Translations record:** `translator` field intentionally in English as the machine-draft record; not learner-facing. |
| 22 | **تغيرات الطاقة** (`energy-changes`)<br>Energy changes | **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9) and ASCII decimal points.<br>**Figures / numbers / accepted answers:** unchanged. `a1` accepted list keeps both Unicode-minus (−103) and ASCII-minus (-103) forms; `a2` accepted list unchanged.<br>**Terms and uncertain choices a native teacher must check:**<br>`exothermic` — طارد للحرارة; `endothermic` — ماصّ للحرارة. Standard, but check whether the local textbook writes ماص للحرارة without shadda or طارد/ماص للحرارة only.<br>`enthalpy` — الإنثالبي / المحتوى الحراري. The lesson uses الإنثالبي in prose and المحتوى الحراري is added in sources; Jordanian chemistry textbooks may prefer المحتوى الحراري (or الإنثالبي with gloss). Flag regional difference.<br>`bond enthalpy` — إنثالبي الرابطة; alternatives: طاقة الرابطة / المحتوى الحراري للرابطة. Lesson uses إنثالبي الروابط in keeping with the more technical term; teacher must confirm preferred school term.<br>`activation energy` — طاقة التنشيط. Standard.<br>`catalyst` — الحفّاز; alternatives: العامل المساعد / الوسيط. Jordan uses الحفّاز commonly, but check local preference (flag regional variant).<br>`calorimetry` — القياس الكالوريمتري; also قياس الحرارة / المسعرية. Flag regional variant.<br>`calorimeter` — المِسعر; check if المسعر is more familiar.<br>`specific heat capacity` — السعة الحرارية النوعية; standard.<br>`reaction profile` — مخطط التفاعل / منحنى الطاقة; rendered مخطط التفاعل. Check textbook term.<br>`transition state` — الحالة الانتقالية; `limiting` not present; `hand warmer` — وسادة تدفئة; `cold pack` — كمادة باردة. Check natural Gulf/Jordanian wording (كمادة باردة vs كمّادة باردة).<br>`ammonium nitrate` — نترات الأمونيوم; `copper(II) sulfate` — كبريتات النحاس(II). Check the Roman numeral notation style in Arabic textbooks (often كبريتات النحاس الثنائية).<br>`dx`/units: `J/g °C`, `cm³`, `dm³`, `mol/dm³`, `kJ/mol` left in Latin notation. Confirm LTR isolation in RTL rendering.<br>**Ambiguous sentences:** “Breaking bonds costs energy; making bonds pays it back” rendered «كسر الروابط يكلّف طاقة، وتكوينها يعيدها»; “the ledger” rendered «الحساب» / «الدفعات والتكاليف». A teacher should check whether metaphor-heavy phrasing is clear enough for Grade 9–11.<br>**Numerical typo note (inherited from English and not changed here):** misconception m3 contrast uses `ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol` while worked example uses 2.8424 kJ; exact English text retained. Teacher should check the English source's sign/value consistency.<br>**Translations record:** `translator` intentionally in English. |
| 23 | **الخلايا** (`cells`)<br>Cells | **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9).<br>**Figures / numbers / accepted answers:** unchanged. `a3` accepted answers remain English: `["mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria"]`.<br>**Terms and uncertain choices a native teacher must check:**<br>`cell` — الخلية; `cell membrane` — غشاء الخلية; `cytoplasm` — السيتوبلازم; `nucleus` — النواة. Standard. Some textbooks use الهيولى for cytoplasm; flag regional difference (السيتوبلازم vs الهيولى / السيتوبلازم).<br>`mitochondria` — الميتوكوندريا; alternative: المتقدرات / الميتوكندريا. Jordanian books commonly use الميتوكوندريا, but المتقدرات is used in some Egyptian/Saudi texts. Flag strongly for teacher choice.<br>`organelle` — عضيّة; alternative: عضية (without shadda) or عُضَيّة. Check orthography.<br>`chloroplast` — البلاستيدة الخضراء; alternatives: الصانعة الخضراء / البلاستيدات الخضراء / الخضراء. Flag regional difference; lesson uses البلاستيدات الخضراء.<br>`chlorophyll` — الكلوروفيل; also اليخضور. Flag regional difference.<br>`cell wall` — الجدار الخلوي; `cellulose` — السليلوز; `vacuole` — الفجوة; `permanent vacuole` — الفجوة الدائمة; `turgor` — الامتلاء / الضغط الانتفاخي. Notation line translates as `vacuole: water storage and turgor`, kept English notation.<br>`ribosomes` — الريبوسومات; `haemoglobin` — الهيموغلوبين (American spelling hemoglobin; Arabic standard الهيموغلوبين). Check preferred spelling الهيموجلوبين.<br>`biconcave` — مقعّر الوجهين; check textbook term (مقعرة الوجهين / ثنائية التقعر).<br>`root hair cell` — خلية الشعيرة الجذرية; check whether خلية الوبرة الجذرية or خلية الشعيرة الماصة is standard in Jordan.<br>`active transport` — النقل النشط; `diffusion` — الانتشار; `gradient` — التدرج; `concentration` — التركيز. Standard.<br>`specialised` — متخصصة; `stem cell` — خلية جذعية. Standard.<br>**Sentences with possible ambiguity:** “A cell is a boundary around a chemical workshop” rendered «الخلية حد يحيط بورشة كيميائية»; “a workshop that can copy itself” rendered «ورشة قادرة على نسخ نفسها». Check naturalness for Grade 9.<br>“A radiator makes the same trade. It is built with fins for the same reason.” rendered with المشعّ والزعانف; check whether زعانف المشعّ is familiar or if حواف/نتوءات is clearer.<br>`1 mm` left as Latin units; confirm LTR.<br>**Translations record:** `translator` intentionally in English. |
| 24 | **البناء الضوئي** (`photosynthesis`)<br>Photosynthesis | **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9), Jordanian biology terms.<br>**Figures / numbers / accepted answers:** structure, IDs, matching pairs, numbers and all `gaps[].accepted` arrays are unchanged from English (accepted answers remain English: carbon dioxide, water, chloroplast, glucose, oxygen etc.). The gap-fill template, word bank, gap labels and matching items were translated, following the Spanish model. **Teacher must check the gap-fill interaction:** the word bank is Arabic while accepted answers are English, so a learner selecting Arabic words may be marked wrong unless the marking layer maps terms or accepted arrays are extended (extension must be coordinated centrally; English accepted answers must stay unchanged).<br>**Terms and uncertain choices a native teacher must check:**<br>`photosynthesis` — البناء الضوئي (chosen). Regional differences: التمثيل الضوئي (common in Gulf/Egypt), التركيب الضوئي (Maghreb). **Flag all three.**<br>`chlorophyll` — الكلوروفيل; alternative اليخضور. Flag.<br>`chloroplast` — البلاستيدة الخضراء; alternatives الصانعة الخضراء / البلاستيدات. Flag.<br>`stomata` — الثغور; singular stoma — ثغر. Standard.<br>`xylem` — نسيج الخشب; `phloem` not present. Check if الخشب alone is used.<br>`palisade mesophyll` — النسيج العمادي (translated in prose); notation left English (`palisade mesophyll: chloroplast-dense, upper layer`). Check textbook term النسيج المتعامد/العمادي vs النسيج الحلزوني? Flag for teacher.<br>`spongy cells` — الخلايا الإسفنجية; check النسيج الإسفنجي.<br>`limiting factor` — العامل المحدد; alternative العامل المحدِّد (same). Standard.<br>`compensation point` — نقطة التعويض; check whether نقطة التعادل is used locally.<br>`respiration` — التنفس (الخلوي); `bioenergetics` — الطاقة الحيوية; `rate` — المعدل; `plateau` — المستوى الثابت / الهضبة. Check whether منحنى مستوٍ/هضبة is clearer.<br>`variegated leaf` — ورقة مبرقشة; check local term (مبرقشة vs مخططة/متنوعة الألوان).<br>`pondweed` — نبات مائي (pondweed rendered نبات مائي; could use نبات الإيلوديا if a specific plant is wanted). Flag.<br>`contractile vacuole` not in this lesson; `para-film` not present.<br>`starch` — النشا; `cellulose` — السليلوز; `amino acids` — الأحماض الأمينية; `nitrogen` — النيتروجين; `oxygen` — الأكسجين. Standard.<br>**Units / notation:** `12 mm³`, `20 arbitrary units`, `10, 20, 30, 40 cm` kept as English tokens; `6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂` unchanged. Confirm LTR isolation.<br>**Sentences with possible ambiguity:** “A plant is not a solar panel that runs only in light” rendered «لكن النبات ليس لوحًا شمسيًا يعمل في الضوء فقط»; “the slowest factor sets the rate” rendered «أبطأ عامل هو الذي يحدد المعدل»; “Test the claim, do not just state it” rendered «اختبر الادعاء، لا تكتف بذكره». Check naturalness.<br>**Translations record:** `translator` intentionally in English. |

## Full review notes by lesson

### القيمة المكانية — `place-value` (Place value)

# Arabic review notes — place-value

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: القيمة المكانية; العمود; الصورة المفكوكة; قطع القاعدة العشرية; الحمل.
- Regional differences to flag: Egypt uses "القيمة المكانية" and "الصورة المفكوكة" (also "الصورة التحليلية"); Maghreb textbooks use "القيمة المنزلية" and "التفكيك". Jordan uses "القيمة المكانية" and "الصورة المفكوكة".
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "آلة الصندوق" for "till" (cash register) in the transfer item; Jordanian classroom Arabic may prefer "آلة المحاسبة" or "أمين الصندوق".
  - "علامة موضعية" for "placeholder"; check preferred Jordanian textbook expression.
  - "عصا" for ten-rod in base-ten blocks; check whether "قضيب" or "عصا" is standard.
  - "الفاصلة العشرية" for decimal point; standard in Jordan, but verify punctuation spacing with Western digits.
  - The phrase "العشرات المتساوية تعني..." and all short explanations should be read aloud to check sentence rhythm and clarity for Grade 5-6 learners.

### الضرب — `multiplication` (Multiplication)

# Arabic review notes — multiplication

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: الضرب; العامل; المضروب فيه; الناتج الجزئي; قانون التبديل; قانون التوزيع; طريقة الشبكة; نموذج المساحة; الحمل.
- Regional differences to flag: Maghreb textbooks use "الجداء" for product and "النشر" for expansion/distributive work; Egypt and Jordan use "الناتج" and "خاصية التوزيع". Check preference between "المضروب فيه" and "المضروب" for multiplier.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "طريقة الشبكة" for grid method; Egypt uses "طريقة الشبكة" or "المصفوفة"; verify Jordanian Grade 5 wording.
  - "الناتج الجزئي" for partial product; check alternative "الناتج الجزئي" vs "الجداء الجزئي".
  - "طريقة الضرب المختصر" for short multiplication; check local textbook term.
  - "الانتقال" for shifting a column; verify it is clear in context.
  - "قانون التبديل" and "قانون التوزيع"; some Jordanian books say "خاصية الإبدال" and "خاصية التوزيع".
  - All decimal examples (0.5 × 0.5 = 0.25, 0.6 × 0.8) should be checked for reading direction in RTL layout.

### الأعداد الصحيحة — `negatives` (Negative numbers / integers)

# Arabic review notes — negatives

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: الأعداد الصحيحة/السالبة; مستقيم الأعداد; الموضع; المقدار; المعامل; المقلوب; المقام المشترك; البسط; خارج القسمة; الناتج.
- Regional differences to flag: Egypt uses "العدد السالب" and "خط الأعداد"; Maghreb uses "الأعداد النسبية" and "معلم مستقيم"; "reciprocal" is "المقلوب" (Egypt/Jordan) vs "المعكوس" in some Maghreb books. Confirm "سالب تسعة" vs "سالب 9" in Jordanian Grade 7 textbooks.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "سالب تسعة" and all negative-number phrases: confirm the Jordanian textbook's preferred reading order and whether "تحت الصفر" is used for negative temperatures.
  - "إلغاء دين" metaphor and "أفضل بثلاثة" in the introduction/objective; check naturalness for Grade 7.
  - "عملية الطرح" and "المعكوس الجمعي" avoided here; verify "إلغاء حركة" is clear.
  - "خمسة أنصاف" for 5/2 and "سالب خمسة عشر ثمنًا" for −15/8: check gender agreement and fraction reading.
  - "مستقيم الأعداد" vs "خط الأعداد" in Jordan; flag for alignment with official textbook.
  - All signed fractions written with ASCII `-`/`−` and `/`: check display in RTL with LTR isolation.
  - Mixed number notation "−1 7/8" and "−1 3/20" should be checked for readability.
  - The structured part asks for −8 as a number; keep answer key unchanged.

### الكسور — `fractions` (Fractions)

# Arabic review notes — fractions

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: الكسر; البسط; المقام; الكسر المكافئ; الكسر الفعلي/غير الفعلي; العدد الكسري; الكسر الوحدي; المقام المشترك; اختزال الكسر.
- Regional differences to flag: Egypt/Jordan use "الكسر الفعلي" for proper fraction and "الكسر غير الفعلي" for improper; Maghreb uses "الكسر الحقيقي/غير الحقيقي" and "العدد الكسري" (also "العدد المختلط"). Check "المقام المشترك" vs "القاسم المشترك" — both used, Jordan often "المقام المشترك" for fractions and "القاسم المشترك" in divisibility.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "صفر فاصلة سبعة خمسة" for "nought point seven five": confirm whether Jordanian Grade 6 textbooks read decimals as "صفر فاصلة سبعة خمسة" or "خمسة وسبعون من مئة" / "صفر وخمسة وسبعون من مئة".
  - "العدد السفلي" / "العدد العلوي" used alongside "المقام" / "البسط"; check that the explanation of the bar model is not confusing.
  - "كسر وحدي" for unit fraction; flag for textbook consistency.
  - "الاختزال" for simplifying/cancelling; Maghreb uses "الاختزال" whereas some Egyptian books use "تبسيط الكسر". Confirm preferred term.
  - The fractions in the figure and notation are ASCII (`1/4`, `3/4 = 6/8`); check their rendering in RTL.
  - Accepted answers for a4 kept unchanged from English (`8/12`, `eight twelfths`, `eight-twelfths`); a native teacher should decide whether Arabic word answers ("ثمانية أثني عشر") should also be accepted in a later reviewed version.
  - "شريط" for bar model and "مظلل" for shaded; check Jordanian primary textbook wording.
  - Gravity/river/other contexts are not present; all contexts are pizza, chocolate, cake and flour.

### العمليات على الكسور — `fraction-ops` (Operations with fractions)

# fraction-ops — Arabic draft notes

Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.

Terms used: الكسر غير الفعلي، العدد الكسري، المقام، البسط، المقام المشترك، المضاعف المشترك الأصغر، المقلوب، «جزء من جزء»، «كم مرة يتسع».

Uncertain or teacher-check items:
- English "twelfths" has no single common Arabic fraction noun in some textbooks. Draft uses «أجزاء من اثني عشر» (e.g. «أربعة أجزاء من اثني عشر») rather than a coined single word. Egyptian/Maghrebi books may prefer «أجزاء من 12» or «واحد على 12».
- "six fifteenths" rendered «ستة أجزاء من خمسة عشر» to avoid inventing a fraction noun.
- "proper fraction" rendered «الكسر الفعلي»; some books use «الكسر الحقيقي» or «الكسر العادي». "Improper" = «غير الفعلي»; regional alternatives «غير الحقيقي» / «المعتل».
- "flip the divisor" rendered «قلب المقسوم عليه»; teacher should confirm local classroom wording, e.g. «اقلب الكسر الثاني واضرب».
- "of" in "two thirds OF three fifths" rendered «ثلثا ثلاثة أخماس» and explained with «جزء من جزء». Check that the "من" reading is explicit enough for learners.
- Metric unit `kg` left as `kg` in Arabic prose; some Jordanian books write «كجم». English numbers, fractions, symbols and accepted answers unchanged.
- "sum of two positive fractions must be larger than either one" uses «أي منهما»; check clarity where the English says "either one".
- "The LCM keeps every prime..." not in this lesson; "lowest common multiple" here rendered «المضاعف المشترك الأصغر».

Regional flags:
- Egypt often uses «العامل المشترك الأكبر» for HCF and «الكسر الاعتيادي/غير الاعتيادي»; Jordan uses «القاسم المشترك الأكبر» and «الكسر الفعلي/غير الفعلي».
- Maghreb uses «أسبقية العمليات» and «معادلة من الدرجة الأولى» elsewhere; not used in this lesson.

### القواسم والمضاعفات والأعداد الأولية — `factors-primes` (Factors, multiples and primes)

# factors-primes — Arabic draft notes

Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.

Terms used: العامل، المضاعف، العدد الأولي، العدد المركب، زوج العوامل، التحليل إلى العوامل الأولية، شجرة العوامل، الصيغة الأسية/الترميز الأسّي، القاسم المشترك الأكبر (HCF)، المضاعف المشترك الأصغر (LCM)، الوحدة (for 1), الأعداد الأولية المشتركة.

Uncertain or teacher-check items:
- "factor" translated «عامل» and "divisor" in explanations as «القاسم» where English says "divides"; Jordanian books use both «عامل» and «قاسم». Check that exercises use the local preferred noun consistently.
- HCF/LCM abbreviations kept as Latin `HCF` and `LCM` because the English lesson uses them and the contract answer keys contain them. A teacher may want Arabic abbreviations or «ق.م.أ» / «م.م.أ» alongside; do not change answer keys without review.
- "lowest common multiple" translated «المضاعف المشترك الأصغر» (standard) while the English word is "lowest"; flag the wording difference.
- "index notation" rendered «الترميز الأسّي / الصيغة الأسية»; alternatives «الكتابة الأسية» or «الترميز بالأسس». "index" as noun rendered «الأس».
- "1 is the unit" rendered «إنه الوحدة»; teacher should confirm whether local textbooks say «العدد 1 ليس أوليًا ولا مركبًا» only, or also «الوحدة».
- "cancel" not present; "cancel" in other lessons may need «اختصار».
- "a prime cannot be built from other primes" rendered «لا يُبنى من أعداد أولية أخرى»; check the uniqueness proof wording is clear for Grade 6-8.
- "Packing identical boxes" and "bells/buses" contexts kept; `kg` not present. All numeric expressions, powers, symbols and accepted answers unchanged from English.
- "Greatest possible" rendered «أكبر عدد ممكن»; "Next together" rendered «معًا في المرة التالية»; check these contextual phrases.

Regional flags:
- Egypt: «العامل المشترك الأكبر» / «المضاعف المشترك الأصغر»; «التحليل إلى العوامل الأولية» common. Gulf: «التحليل إلى العوامل الأولية» also common; some use «القاسم المشترك الأكبر».
- Maghreb: «القاسم المشترك الأكبر» and «المضاعف المشترك الأصغر»; «النشر والتعميل» for expand/factorise in algebra.

### الأعداد العشرية — `decimals` (Decimals)

# decimals — Arabic draft notes

Country variant: Jordan (Arabic-medium maths). Western digits 0-9 and the point `.` kept from English.

Terms used: العدد العشري، الفاصلة العشرية، القيمة المكانية، منزلة الأعشار، منزلة الأجزاء من مائة، منزلة الأجزاء من ألف، البسط، المقام، عدد عشري منتهٍ، عدد عشري دوري، عدد نسبي/غير نسبي.

Uncertain or teacher-check items:
- The English decimal point `.` was kept exactly (e.g. 0.45, 0.333...), not converted to the Arabic decimal separator `٫`. The word «الفاصلة العشرية» is used for the separator; a teacher may prefer «النقطة العشرية» when the symbol is a dot.
- "hundredths" rendered «أجزاء من مائة» and "thousandths" «أجزاء من ألف» so that place-value columns remain explicit; some books use «أعشار المائة» or «أجزاء المائة».
- "terminating" = «منتهٍ» and "recurring" = «دوري». Some textbooks use «كسر عشري منتهٍ/دوري» or «متكرر»; check local convention.
- "rational/irrational" rendered «نسبي/غير نسبي»; some books say «قياسي/غير قياسي» or «أصم» for surds. This lesson's "square root of 2" rendered «الجذر التربيعي للعدد 2».
- "Going on for ever is not the same as having no pattern" reworded as «الاستمرار إلى ما لا نهاية ليس الشيء نفسه كعدم وجود نمط»; teacher should check naturalness.
- "0.999... equals 1" explanation uses x and subtraction exactly as English; algebra symbols and numbers unchanged.
- The structured short-answer criterion label for the repeating decimal was translated to «0.41666... مع تكرار الرقم 6»; all `accept` arrays are byte-for-byte unchanged from English, including English forms such as `0.416 recurring`.
- `£` not present; units none. All numbers, decimals, recurring dots/ellipses and accepted answers unchanged from English.

Regional flags:
- Egypt/Jordan: «منزلة الأعشار» for tenths; Maghreb: «الرتبة» / «الفاصلة العشرية»; decimal separator in print differs by country (`.` vs `٫` vs `,`).
- "recurring decimal" in some books «عدد عشري دوري» and in others «كسر عشري متكرر». Keep Jordanian «دوري».

### النسب المئوية — `percentages` (Percentages)

# percentages — Arabic draft notes

Country variant: Jordan (Arabic-medium maths). Western digits 0-9 kept from English.

Terms used: النسبة المئوية، بالمائة، الخصم، السعر الأصلي، السعر المخفض، الزيادة، الانخفاض، المعامل (multiplier)، التغير النسبي، النسبة المئوية العكسية، الحصة.

Uncertain or teacher-check items:
- "multiplier" rendered «المعامل» (and once «معامل الضرب» in objectives). Some textbooks use «معامل الضرب» or «العامل المضروب»; check local preferred term.
- "per cent means out of a hundred" rendered «عبارة بالمائة تعني من مائة». Check punctuation and whether to write «في المائة» instead of «بالمائة»; Jordan uses «بالمائة» commonly.
- "a share counted in hundredths" rendered «حصة تُعد بالأجزاء من مائة»; alternative «حصة محسوبة من مائة».
- "label price" rendered «سعر الملصق»; teacher may prefer «السعر المعلن».
- "till splits £1" context kept with `£` and `£0.33` unchanged; currency symbol/format not localised. "penny" rendered «بنس» and "pence" «بنسات».
- Notation `15% of 40 = 6` was translated to `15% من 40 = 6` and `15% من 40 = 10% + 5% = 4 + 2 = 6`; the figure mark label likewise. Numbers and symbols unchanged; the connective "of" was rendered «من». Check that textbook notation would not prefer keeping `of`.
- "reverse percentage" rendered «النسبة المئوية العكسية»; alternative «النسبة المئوية المعكوسة». Check local wording.
- "successive discounts multiply" uses «الخصومات المتتالية تُضرب ولا تُجمع»; check clarity of passive voice.
- All numeric values, percentages, currency amounts and accepted answers unchanged from English. The lesson includes no structured short-answer `accept` arrays.

Regional flags:
- Maghreb uses «النسبة المئوية» and «معامل الضرب»; some Gulf books say «النسبة المئوية» and «المعامل» similarly. Egypt uses «النسبة المئوية»; "discount" is «الخصم» across regions.
- "percentage change" rendered «التغير النسبي» (common in Jordan); some books say «التغير في النسبة المئوية». Check the local preferred phrase.

### ترتيب العمليات — `order-ops` (Order of operations)

# Arabic review notes — order-ops

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: ترتيب العمليات; الأقواس; القوى/الأسس; الرتبة; الضرب والقسمة لهما الرتبة نفسها; التجميع; التعويض.
- Regional differences to flag: Jordan and Egypt commonly use "ترتيب العمليات"; Maghreb textbooks use "أسبقية العمليات" (and order of operations in French-influenced curricula). "القوى" vs "الأسس": English uses "indices" in one paragraph; some Jordanian books use "الأسس" while others use "القوى". Flag "الأقواس" (Jordan/Egypt) vs "الأقواس" (standard); some texts say "الأقواس" for brackets and "الأقواس المعقوفة" for braces.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "المقدار" for "expression" throughout; confirm Jordanian Grade 8 preferred term "المقدار الجبري/العددي" vs "التعبير".
  - "الرتبة" for "rank" (as in equal rank of operations); check whether "المرتبة" or "درجة الأولوية" is more natural in the target textbook.
  - "كسر التعادل" for "tie-break" in misconception m1; this is a translated metaphor and may need simpler classroom wording.
  - "سيارة أجرة" context with £3 and £2 and "تلميذ" for pupil; check currency/context is acceptable for Jordanian learners (the English amount and pound sign are kept unchanged).
  - "نموذج" is not used here; check "تمثيل" for representations.
  - "لا يُعاد إنتاجه" / "reproduction: none" kept as metadata; check provenance wording.
  - Accepted answers kept unchanged from English (`7`, `17`); a native teacher should decide later whether Arabic-Indic digits need explicit written acceptance in the scheme (the marked check now folds Arabic-Indic digits at grading time).

### القوى: مقدمة — `indices-intro` (Powers: introduction)

# Arabic review notes — indices-intro

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: الأس; القوة; الأساس; المعامل; قانون الضرب/القسمة للقوى; قوة مرفوعة إلى قوة; المقلوب; الجذر التربيعي; الجذر التكعيبي; الجذر الرابع; الفرق بين مربعين (not in this lesson).
- Regional differences to flag: "الأس" and "القوة" are both used; Jordan/Egypt differentiate "الأس" (index/exponent) and "القوة" (power), while some textbooks use "الأسس" for the whole topic. Maghreb uses "الأس" and "القوة" too but writes "قوة عدد" and "الأسس". "الجذر التكعيبي" vs "الجذر التكعيبي للعدد"; "المقلوب" vs "مقلوب العدد". Flag these.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "الأس" for both "index" and "exponent" (English uses both names); confirm whether the Jordanian textbook prefers "الأس" or "القوة" in each sentence.
  - "الرمز aⁿ" and superscript rendering `aᵐ⁺ⁿ`, `aᵐ⁻ⁿ`, `aᵐⁿ`, `16³⁄⁴`: verify these render correctly in RTL and that the Arabic sentence reads naturally around them.
  - "رفع عدد إلى قوة" vs "حساب القوة" for "evaluate a power"; check classroom wording.
  - "قوة سالبة" vs "أس سالب": English says "negative index"; we used "الأس السالب" mostly, but check consistency where "قوة" appears.
  - "العدد غير الصفري" and "غير معرّف" for undefined; check textbook phrase for 0⁰ being undefined.
  - "نشاط نقل أثر انتشار الإشاعة" in provenance; verify "rumour-spreading transfer" wording matches the intended classroom task.
  - "الخطة" for "plan video" in accessibility; check meaning (the optional lesson plan video) is clear.
  - The notation line r2 ends with an Arabic clause "كل حد هو الذي قبله مقسومًا على 2" inside a maths.expression notation; check display width and bidi.
  - Accepted answers kept unchanged from English (`12x^7`, `12x⁷`, `12 x^7`, `12x7`, `9`); a native teacher should check whether Arabic word/letter forms or Arabic-Indic digits are sensible for later reviewed versions.

### المقادير الجبرية — `algebra-expressions` (Algebraic expressions)

# Arabic review notes — algebra-expressions

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: المعامل; المجهول; المتغير; الثابت; الحد; الحدود المتشابهة; الجزء الحرفي; فك القوس/فك الأقواس; خاصية التوزيع; التعويض; الحساب؛ نموذج المساحة.
- Regional differences to flag: "فك الأقواس" (Jordan/Egypt) vs "النشر" (Maghreb, especially Morocco/Algeria/Tunisia); "خاصية التوزيع" (Jordan/Egypt) vs "خاصية التوزيع/التوزيعية" and "النشر". "المقدار الجبري" (Jordan) vs "التعبير الجبري" (some Egyptian texts) vs "العبارة الجبرية". "الحدود المتشابهة" vs "الحدود المتشابهة/المتماثلة". Flag all.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "المقدار" for "expression" throughout; confirm Jordanian Grade 8 textbook preference "المقدار الجبري" vs "العبارة الجبرية".
  - "المجهول" vs "المتغير": English distinguishes "unknown" and "variable"; we used "المجهول" for unknown and "المتغير" for variable. Check that the distinction reads naturally in Arabic.
  - "نموذج المساحة" for "area model"; some textbooks say "النموذج المساحي" or "تمثيل المساحة".
  - "كوب" / "علبة" context: we used "علب أقلام السبورة" and "عدادات" for counters; check "أقلام السبورة" (whiteboard pens) and "عدادات" are natural in Jordanian primary classrooms.
  - "نموذج المساحة" rectangle labels `x`, `4`, `3` are kept unchanged; check figure caption reading order in RTL.
  - "المقدار الأصلي" / "المقدار المبسّط" and "التعويض" wording; check classroom register.
  - "يُضاعف ثلاث مرات" for "is tripled"; check clarity with coefficient 3.
  - The area-model notation and captions use "الخلية" for cell; some books say "الجزء" or "المنطقة". Flag.
  - Accepted answers kept unchanged from English (`5x + 7`, `5x+7`, `8x - 12`, `8x−12`, `8x-12`); a native teacher should check whether Arabic-Indic digits or Arabic spacing variants need later addition.

### نشر المقادير — `algebra-expand` (Expanding brackets)

# Arabic review notes — algebra-expand

- Country variant: Jordan (Arabic-medium), Western digits 0-9 kept as in the English lesson.
- Terms used: فك الأقواس المفردة والمزدوجة; الحدود المتشابهة; المعامل الأوسط; التحليل; المقدار التربيعي; الفرق بين مربعين; المربع الكامل; الإشارة; التعويض.
- Regional differences to flag: "فك الأقواس" (Jordan/Egypt) vs "النشر" and "التحليل" vs "التعميل" (Maghreb). "الفرق بين مربعين" is standard across regions, but Maghreb uses "الفرق بين مربعين" / "المتطابقة الشهيرة الثالثة" and "المتطابقات الهامة" for special products. "المعادلة/المقدار التربيعي" vs "كثير الحدود من الدرجة الثانية" etc. Flag.
- Uncertain sentences/terms a native Arabic-speaking teacher must check:
  - "المقدار التربيعي" vs "الكثير الحدود التربيعي" or "العبارة التربيعية" for "quadratic expression"; check Jordanian Grade 8-10 preferred term.
  - "المعامل الرئيسي" for "leading coefficient"; verify textbook wording.
  - "الفرق بين مربعين" derived from cancelling cross products; check the explanation reads clearly when "الحدان المتقاطعان" is used for "cross terms".
  - "القوس المفرد/القوسان" and "المضاعف خارج القوس" wording; check naturalness.
  - "الإنشاد" for "chant" in introduction.why ("First, outside, inside, last") — the English mnemonic is not translated; check whether a Jordanian teacher would prefer to omit or localise the mnemonic.
  - "إطار مستطيل" for "rectangular frame" and "السمك 2 متر" — check physical plausibility and whether "إطار" is the right term for the frame context.
  - "الفرق بين مربعين" notation r3 includes Arabic "لأن" inside math notation; check bidi rendering and whether to keep only symbols in notation.
  - "المربّع" / "مربّع" spelling consistency with superscripts; check `x²` and `(3x)²` render LTR.
  - Accepted answers kept unchanged from English (`x² + 4x − 21`, `x^2+4x-21`, `x²+4x−21`, `(5x + 7)(5x − 7)`, `(5x-7)(5x+7)`, `(5x+7)(5x-7)`); a native teacher should check whether Arabic-Indic digits need explicit acceptance later.

### المعادلات الخطية — `linear-equations` (Linear equations)

# Arabic draft notes — linear-equations

- Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9 in lesson text; Arabic-Indic digits are handled by the marking layer for numeric answers. Accepted answers unchanged from English.
- Terms used: المعادلة الخطية، المجهول، المعامل، الثابت، الحدود المتشابهة، فك القوس، التعويض، التحقق.
- Regional term differences to flag: المعادلة الخطية (Jordan/Egypt) vs معادلة من الدرجة الأولى (Maghreb); فك القوس (Jordan) vs نشر (Maghreb); المجهول vs المتغير; اختبار/تحقق بالتعويض.
- Uncertain sentences/terms a native teacher must check:
  - "المعادلة ميزان" and "الميزان" as a metaphor for balance; whether Jordanian textbooks prefer "كفة الميزان" or "المساواة".
  - "المقدار" for expression; check whether "التعبير الجبري" is clearer for Grade 8.
  - "العقد" for phone contract and "الرسم الثابت" for fixed charge (insurance/phone context).
  - "£5" and "£0.10" kept as in English; teacher should confirm whether to convert to Jordanian dinar or keep sterling for fidelity.
  - "m" as minutes variable in transfer; check that using m does not conflict with gradient m taught later.
  - Sentence: "اطرح 5 من الطرفين أولًا. القسمة قبل إزالة 9 تترك كسرًا..." — check that the error feedback is precise in Arabic.
  - "المعادلة المعاد ترتيبها" in model answer — style check for naturalness.
  - Use of Arabic punctuation (، ؛ «») and spacing around Latin formulas.

### الإحداثيات الديكارتية — `coordinates` (Cartesian coordinates)

# Arabic draft notes — coordinates

- Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.
- Terms used: الإحداثيات، الزوج المرتب، المستوى الإحداثي، نقطة الأصل، المحور الأفقي، المحور الرأسي، الأرباع، المقطع مع المحور.
- Regional term differences to flag: الزوج المرتب / الإحداثيات (Jordan/Egypt) vs معلم متعامد ممنظم / إحداثيات نقطة (Maghreb); الربع vs ربع المستوي; المقطع مع المحور y vs ترتيب الأصل.
- Uncertain sentences/terms a native teacher must check:
  - Map analogy "easting before northing" rendered as "الشرق قبل الشمال" — check whether a Jordanian classroom would use "الإحداثي السيني قبل الصادي" or "شرقًا ثم شمالًا".
  - "الربع العلوي الأيمن / السفلي الأيسر" quadrant names; check Jordanian textbook convention and whether ordinal names (الربع الأول...) should be added first.
  - "المحور الأفقي/الرأسي" vs "محور السينات/محور الصادات" — Jordanian books commonly say محور السينات والصادات; teacher must decide.
  - "المقطع مع المحور x" and "المقطع مع المحور y" — check preferred term (المقطع السيني/الصادي or نقطة التقاطع).
  - "الدالة" in "المستقيم الرأسي ليس دالة في x" — check that function terminology is familiar at this level.
  - "شبكة" for grid and "مربع" for a grid square; check whether "وحدة" is better than "مربع".
  - Worked-example answer uses "A تبعد 3..." to keep digits 3, 2, 4 as in English.
  - Notation lines translate English words (right/down/intersection) between formulas; teacher should check they read naturally right-to-left while the formulas remain left-to-right.

### المستقيم والميل — `straight-lines` (Straight lines and gradient)

# Arabic draft notes — straight-lines

- Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.
- Terms used: الميل، المقطع مع المحور y، المقطع مع المحور x، معادلة المستقيم، المستقيمات المتوازية، المستقيمات المتعامدة، معدل التغير، الصعود والمسافة الأفقية.
- Regional term differences to flag: الميل (Jordan/Egypt/Gulf) vs المعامل الموجه (Maghreb); المقطع مع المحور y vs ترتيب المبدأ/الأصل (Maghreb); الصعود على المسافة الأفقية vs فرق الترتيب على فرق الأفصول.
- Uncertain sentences/terms a native teacher must check:
  - "المقبضان" (two dials) as a metaphor for gradient and intercept — check that it is clear and not too literal.
  - "المحور القائم/المنتصب" translated as "المحور الرأسي"; English "upright axis" and "flat axis" also rendered "الرأسي/الأفقي".
  - "ميل غير معرَّف" for undefined gradient — check Jordanian textbook wording (غير معرف vs غير موجود).
  - "المقلوب السالب" for negative reciprocal — check preferred term (المقلوب المعاكس / المقلوب السالب).
  - "التسعيرة" for tariff, "سيارة أجرة" for taxi, "درّاج" for cyclist — style check.
  - "الرسم البياني للمسافة والزمن" and "رسم السرعة والزمن"; "الإزاحة" for displacement — check science-term alignment with Jordanian physics.
  - Check the sentence "المستقيم الرأسي ليس دالة في x" for the level and the preferred word for function.
  - "تقاطع/نقطة التقاطع" and "يتقاطعان" consistency.
  - Figure/notation lines include Arabic words between formulas; check readability with RTL layout and LTR formulas.

### المعادلات التربيعية — `quadratics` (Quadratic equations)

# Arabic draft notes — quadratics

- Country variant: Jordan (Arabic-medium mathematics). Digits: Western 0-9; numeric answers accept Arabic-Indic digits in the marking layer. Accepted arrays unchanged from English.
- Terms used: المعادلة التربيعية، المقدار التربيعي، التحليل إلى عوامل، خاصية الضرب الصفري، الجذر، الجذر المكرر، المميز، صيغة إكمال المربع، القطع المكافئ، الرأس، محور التماثل، القيمة العظمى، القيمة الصغرى.
- Regional term differences to flag: المعادلة التربيعية (Jordan/Egypt) vs معادلة من الدرجة الثانية (Maghreb); المميز vs المبينة (Maghreb); القانون العام (Maghreb/Egypt) vs الصيغة التربيعية (used in text); القطع المكافئ vs المنحنى المكافئ; الرأس vs قمة المنحنى.
- Uncertain sentences/terms a native teacher must check:
  - English objectives spell numbers as words ("x² plus five x plus six"); Arabic draft uses symbols x² + 5x + 6 = 0 to keep maths clear. Teacher should confirm symbols are preferred.
  - "خاصية الضرب الصفري" — check whether Jordanian textbooks call it "خاصية الضرب في الصفر" or "قاعدة حاصل الضرب الصفري".
  - "الجذر المكرر" and "جذران حقيقيان مختلفان" — confirm terminology for repeated and distinct roots.
  - "الرأس" for vertex and "نقطة التحول" for turning point — check preferred Jordanian term.
  - "نموذج المساحة" in accessibility ("area model's regions are labelled") — confirm this matches the actual authored figure/representation in the English lesson (the Arabic draft keeps the same spec).
  - "ممر" — transfer uses "ممر مستطيل" for rectangular path; confirm "ممر" vs "مسار".
  - "متر مربع" symbol m² and unit "m" in transfer; teacher should check unit formatting for Arabic-medium science/maths.
  - "القيمة الدنيا/العظمى" phrasing in explanation; ensure consistent with Jordanian Grade 8 wording.
  - Statement "a quadratic can have two, one or no real solutions" and relation to "touch once"; check clarity of "يلامس" vs "يقطع".

### الجذور والجذور التربيعية — `surds` (Surds and square roots)

# surds — Arabic draft notes

- Country variant: Jordan (Arabic-medium schooling), Modern Standard Arabic with Jordanian textbook terms. Western digits (0123456789) used throughout to match the English lesson's numbers and formulae; Arabic-Indic digits are accepted in marked numeric checks by the grading normaliser.
- Terms chosen: الجذور الصم (surds), الجذر التربيعي (square root), المجذور (radicand), العامل التربيعي / المربع الكامل (square factor / perfect square), المعامل (coefficient), المرافق (conjugate), ترشيد المقام (rationalising the denominator), الفرق بين مربعين (difference of two squares).
- Regional differences to flag: Egypt/Jordan commonly say ترشيد المقام; Maghreb textbooks often say إنطاق المقام or جعل المقام نسبيًا. الجذور الصم is common in Jordan/Egypt; some Gulf and Maghreb books use الجذور غير النسبية or الأعداد الصماء. المرافق (conjugate) may be called العدد المرافق or المرافق الجبري. Coefficient is المعامل in Jordan/Egypt and المعامل العددي in some Gulf books.
- Uncertain sentences/terms for a native teacher: «العدد خارج الجذر الأصم يضربه. ولا يُجمع مع العدد الذي بداخله» (English: "A number outside a surd multiplies it. You do not add it to the number inside." — natural but informal; check grade-level wording). «إشارة الجذر» for radical sign (some books use رمز الجذر). «قوسين مرافقان» in the rectangle transfer (brackets are conjugates). «الحدان المتقاطعان» (cross terms) may be called الحدود المشتركة in some Jordanian books. «ليس له عامل تربيعي متبقٍ» (no square factor left) is slightly formal.
- Must check: Arabic grammar and agreement (e.g. ترشيد المقام الصحيح يعطي); that all formulae and numbers remain identical to English; that the three accepted-answer arrays remain English-only; the term for "surd" matches the chosen Jordanian curriculum; direction of every formula in the rendered RTL page.

### إكمال المربع — `completing-square` (Completing the square)

# completing-square — Arabic draft notes

- Country variant: Jordan, Modern Standard Arabic. Western digits used throughout, matching the English numbers and formulae.
- Terms chosen: إكمال المربع (completing the square), مربع كامل (perfect square), الحد الثابت (constant), المعامل (coefficient), القوس (bracket), نقطة الرأس (turning point), القيمة الصغرى/العظمى (minimum/maximum), محور التماثل (axis of symmetry), القطع المكافئ (parabola), الفرق بين مربعين (difference of two squares).
- Regional differences to flag: turning point is نقطة الرأس in Jordan/Egypt, رأس المنحنى in some Gulf books, and نقطة التحول or الذروة in some Maghreb translations. Completing the square is إكمال المربع in Egypt/Jordan/Gulf; Maghreb books say إتمام المربع. Parabola is القطع المكافئ in Egypt/Jordan; some Maghreb books say القطع المكافئ too, but قطع مكافئ is also written. Constant is الحد الثابت or الثابت.
- Uncertain sentences/terms for a native teacher: «الفناء» for "patio" (Moroccan/Algerian usage; in Jordan a patio might be فناء or ساحة or تراس — check the image fit). «شبه مربع» for "almost a square" (acceptable but could be «يكاد يكون مربعًا»). «القطع الأربع نفسها» (the same four pieces). «قوس مضروب في نفسه» (one bracket multiplied by itself). «نصف المعامل» as a verb instruction «أنصّف المعامل» (natural in class Arabic; check whether the textbook uses اقسم المعامل على 2). «إشارة القوس» (sign inside the bracket). «قيمة عظمى/صغرى» vs «قيمة عظمى/دنيا».
- Must check: whether the Jordanian textbook uses نقطة الرأس or رأس المنحنى; the Sunday/grade wording in «المرحلة 4، المستوى المتقدم»; the £ currency examples and «مئات الجنيهات» (the English uses pounds; if a Jordanian edition is intended, the teacher must decide whether to keep £ or localise to dinars); all algebra signs, superscripts and accepted arrays; RTL rendering of every completed-square expression.

### الدوائر الكهربية — `electricity-circuits` (Electric circuits)

# electricity-circuits — Arabic draft notes

- Country variant: Jordan, Modern Standard Arabic. Western digits used throughout; symbols V, A, Ω, W and all values unchanged from English.
- Terms chosen: الدائرة الكهربية (electric circuit), شدة التيار (current), فرق الجهد (potential difference), المقاومة (resistance), الأمبير (ampere), الفولت (volt), الأوم (ohm), الكولوم (coulomb), التوالي (series), التوازي (parallel), المصباح (bulb), البطارية (battery), الأميتر / مقياس التيار (ammeter), الفولتميتر / مقياس فرق الجهد (voltmeter), الفتيلة (filament), الثرمستور (thermistor), الدايود (diode), محفوظة (conserved), زائد عن الحاجة (in excess).
- Regional differences to flag: Egypt/Jordan say فرق الجهد; Maghreb books say التوتر الكهربائي and شدة التيار. Series/parallel: التوالي والتوازي in Egypt/Jordan/Gulf; التسلسل والتوازي in Maghreb (الربط على التسلسل). Ammeter: الأميتر (common) vs مقياس التيار; voltmeter: الفولتميتر vs مقياس فرق الجهد. Battery: البطارية vs المدخرة (Maghreb). Bulb: المصباح vs المصباح الكهربائي.
- Uncertain sentences/terms for a native teacher: «الدائرة قصة طاقة تُروى بعملتين» ("an energy story told in two currencies" — metaphor; check it suits the grade). «الشحنة لا تُصنع ولا تفنى» (charge is never made and never lost — good MSA, check preferred phrasing). «ليستا قبل وبعد» (they are not a before and an after). «الأميتر يقرأ القيمة نفسها» (an ammeter reads the same value — colloquial use of يقرأ; some teachers prefer يعطي القراءة نفسها). «الفولت مقسومًا على الأمبير يعطي الأوم» and «جهد المصدر» (supply voltage — check whether the textbook says جهد المصدر or فرق جهد المصدر). «الدايود» vs «الصمام الثنائي» (diode). «الثرمستور» is a loanword; some books say المقاومة الحرارية.
- Must check: all structured-part accepted arrays and method accept arrays are still English-only and unchanged; the diagram labels and the letter A inside the ammeter symbol; physics unit symbols and equation V = I R; Arabic grammar in feedback and marking sections; whether «الأوم» or «أوم» is used after numbers in the Jordanian book; RTL layout of diagrams and circuit labels.

### الحسابات بالمول — `moles-calcs` (Mole calculations)

# moles-calcs — Arabic draft notes

- Country variant: Jordan, Modern Standard Arabic. Western digits used throughout; chemical formulae, subscripts, arrows and units unchanged from English.
- Terms chosen: المول (mole), كمية المادة (amount of substance), الكتلة المولية (molar mass), الكتلة الصيغية النسبية (relative formula mass), الكتلة الذرية النسبية (relative atomic mass), المذاب (solute), المحلول (solution), التركيز (concentration), المتفاعل المحدد (limiting reactant), المتفاعل الزائد عن الحاجة (reactant in excess), النسبة المولية (mole ratio), المعادلة الموزونة (balanced equation), ثابت أفوغادرو (Avogadro's constant), وحدة الصيغة (formula unit), ديسيمتر مكعب (cubic decimetre).
- Regional differences to flag: Egypt/Jordan say التركيز المولاري or التركيز بوحدة mol/dm³; Maghreb books say التركيز المولي or المولارية. Limiting reactant is المتفاعل المحدد in Egypt/Jordan/Gulf; المتفاعل الحدي in Maghreb. Relative formula mass is الكتلة الصيغية النسبية in Jordan/Egypt for ionic substances, while some books use الكتلة الجزيئية النسبية (relative molecular mass) even for formulae. Avogadro's constant: ثابت أفوغادرو vs عدد أفوغادرو. Cubic decimetre: ديسيمتر مكعب vs لتر (some books introduce dm³ as لتر). Excess is زائد عن الحاجة or فائض.
- Uncertain sentences/terms for a native teacher: «المول جسر لا صيغة تُحفظ» (source comment only, not learner-facing — no action needed). «المول عدد يمكن وزنه» ("a count that can be weighed" — check naturalness). «نسبة كتلية» / «نسبة مولية» (mass ratio / mole ratio). «الحجم» used for amount/size in «تحقق من الوحدة والحجم والحساب العكسي» ("check the unit, the magnitude and the reverse calculation") — the Arabic could be ambiguous with volume; consider «حجم المقدار» or «معقولية المقدار». «كسر من مول» ("a fraction of a mole"). «تتحول إلى كتلة من الناتج» (turns back into a mass of product). «وحدة صيغة» for formula unit (also صيغة كيميائية? check Jordanian usage).
- Must check: all chemical formulae, subscript numerals, arrows, units and numbers remain unchanged; all accepted arrays (including «eleven grams») remain English-only; grammar in the long explanation paragraphs; the Jordanian terms for mole, molar mass and limiting reactant; numerical answers and unit symbols in RTL rendering.

### المعادلات الكيميائية والحساب الكيميائي — `equations-stoich` (Chemical equations and stoichiometry)

# Arabic draft review notes — equations-stoich (المعادلات الكيميائية والحساب الكيميائي)

- **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9) and ASCII decimal points as in the Jordanian Grade 8 mathematics book.
- **Figures / numbers / accepted answers:** unchanged. The `check.accepted` array in a2 is byte-identical to the English lesson, including the long English model sentence.
- **Terms and uncertain choices a native teacher must check:**
  - `stalk` / `balance` — used موازنة المعادلة and موازن; check the preferred Jordanian textbook form (موازنة vs وزن المعادلة).
  - `coefficient` — المعامل; `subscript` — الدليل السفلي. Confirm Jordanian ministry wording (some books use الرقم السفلي).
  - `relative formula mass` — الكتلة الصيغية النسبية; Egypt/Jordan alternatives: الكتلة الجزيئية النسبية / الكتلة المولية النسبية. Flagged because it depends on whether the substance is molecular.
  - `mole` — المول; `limiting reactant` — المتفاعل المحدد (some textbooks: المادة المحددة للتفاعل). Regional difference to check.
  - `excess reactant` — المتفاعل الزائد / بزيادة; check preferred phrase.
  - `Avogadro's number` — عدد أفوغادرو (also ثابت أفوغادرو). Verify transliteration style in the chosen textbook.
  - `particle model` — نموذج الجسيمات; `species` — المادة (rendered as المادة in prose, not النوع الكيميائي). Check if النوع الكيميائي is preferred for `species`.
  - `sulfur` etc. not present. `carbon monoxide` — أول أكسيد الكربون; `hydrogen peroxide` — فوق أكسيد الهيدروجين (Egypt/Jordan also ماء الأكسجين). Flag regional variant.
  - `propane` — البروبان; `methane` — الميثان. Standard.
  - **Sentences with possible ambiguity:** the phrase “Think of it as algebra with atoms” rendered as «اعتبرها جبرًا بالذرات»; the sentence “A coefficient that refuses to stay whole” rendered idiomatically as «أمامك معامل يرفض أن يبقى عددًا صحيحًا». Check naturalness.
  - **Units and notation:** `g`, `mol`, `kJ/mol`, `°C` left as Latin symbols; chemistry formulas left exactly as English (C₃H₈, H₂O₂, etc.) and must be reviewed in RTL display to confirm the LTR isolation wrapper keeps them readable.
  - **Translations record:** `translator` field intentionally in English as the machine-draft record; not learner-facing.

### تغيرات الطاقة — `energy-changes` (Energy changes)

# Arabic draft review notes — energy-changes (تغيرات الطاقة)

- **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9) and ASCII decimal points.
- **Figures / numbers / accepted answers:** unchanged. `a1` accepted list keeps both Unicode-minus (−103) and ASCII-minus (-103) forms; `a2` accepted list unchanged.
- **Terms and uncertain choices a native teacher must check:**
  - `exothermic` — طارد للحرارة; `endothermic` — ماصّ للحرارة. Standard, but check whether the local textbook writes ماص للحرارة without shadda or طارد/ماص للحرارة only.
  - `enthalpy` — الإنثالبي / المحتوى الحراري. The lesson uses الإنثالبي in prose and المحتوى الحراري is added in sources; Jordanian chemistry textbooks may prefer المحتوى الحراري (or الإنثالبي with gloss). Flag regional difference.
  - `bond enthalpy` — إنثالبي الرابطة; alternatives: طاقة الرابطة / المحتوى الحراري للرابطة. Lesson uses إنثالبي الروابط in keeping with the more technical term; teacher must confirm preferred school term.
  - `activation energy` — طاقة التنشيط. Standard.
  - `catalyst` — الحفّاز; alternatives: العامل المساعد / الوسيط. Jordan uses الحفّاز commonly, but check local preference (flag regional variant).
  - `calorimetry` — القياس الكالوريمتري; also قياس الحرارة / المسعرية. Flag regional variant.
  - `calorimeter` — المِسعر; check if المسعر is more familiar.
  - `specific heat capacity` — السعة الحرارية النوعية; standard.
  - `reaction profile` — مخطط التفاعل / منحنى الطاقة; rendered مخطط التفاعل. Check textbook term.
  - `transition state` — الحالة الانتقالية; `limiting` not present; `hand warmer` — وسادة تدفئة; `cold pack` — كمادة باردة. Check natural Gulf/Jordanian wording (كمادة باردة vs كمّادة باردة).
  - `ammonium nitrate` — نترات الأمونيوم; `copper(II) sulfate` — كبريتات النحاس(II). Check the Roman numeral notation style in Arabic textbooks (often كبريتات النحاس الثنائية).
  - `dx`/units: `J/g °C`, `cm³`, `dm³`, `mol/dm³`, `kJ/mol` left in Latin notation. Confirm LTR isolation in RTL rendering.
  - **Ambiguous sentences:** “Breaking bonds costs energy; making bonds pays it back” rendered «كسر الروابط يكلّف طاقة، وتكوينها يعيدها»; “the ledger” rendered «الحساب» / «الدفعات والتكاليف». A teacher should check whether metaphor-heavy phrasing is clear enough for Grade 9–11.
  - **Numerical typo note (inherited from English and not changed here):** misconception m3 contrast uses `ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol` while worked example uses 2.8424 kJ; exact English text retained. Teacher should check the English source's sign/value consistency.
  - **Translations record:** `translator` intentionally in English.

### الخلايا — `cells` (Cells)

# Arabic draft review notes — cells (الخلايا)

- **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9).
- **Figures / numbers / accepted answers:** unchanged. `a3` accepted answers remain English: `["mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria"]`.
- **Terms and uncertain choices a native teacher must check:**
  - `cell` — الخلية; `cell membrane` — غشاء الخلية; `cytoplasm` — السيتوبلازم; `nucleus` — النواة. Standard. Some textbooks use الهيولى for cytoplasm; flag regional difference (السيتوبلازم vs الهيولى / السيتوبلازم).
  - `mitochondria` — الميتوكوندريا; alternative: المتقدرات / الميتوكندريا. Jordanian books commonly use الميتوكوندريا, but المتقدرات is used in some Egyptian/Saudi texts. Flag strongly for teacher choice.
  - `organelle` — عضيّة; alternative: عضية (without shadda) or عُضَيّة. Check orthography.
  - `chloroplast` — البلاستيدة الخضراء; alternatives: الصانعة الخضراء / البلاستيدات الخضراء / الخضراء. Flag regional difference; lesson uses البلاستيدات الخضراء.
  - `chlorophyll` — الكلوروفيل; also اليخضور. Flag regional difference.
  - `cell wall` — الجدار الخلوي; `cellulose` — السليلوز; `vacuole` — الفجوة; `permanent vacuole` — الفجوة الدائمة; `turgor` — الامتلاء / الضغط الانتفاخي. Notation line translates as `vacuole: water storage and turgor`, kept English notation.
  - `ribosomes` — الريبوسومات; `haemoglobin` — الهيموغلوبين (American spelling hemoglobin; Arabic standard الهيموغلوبين). Check preferred spelling الهيموجلوبين.
  - `biconcave` — مقعّر الوجهين; check textbook term (مقعرة الوجهين / ثنائية التقعر).
  - `root hair cell` — خلية الشعيرة الجذرية; check whether خلية الوبرة الجذرية or خلية الشعيرة الماصة is standard in Jordan.
  - `active transport` — النقل النشط; `diffusion` — الانتشار; `gradient` — التدرج; `concentration` — التركيز. Standard.
  - `specialised` — متخصصة; `stem cell` — خلية جذعية. Standard.
  - **Sentences with possible ambiguity:** “A cell is a boundary around a chemical workshop” rendered «الخلية حد يحيط بورشة كيميائية»; “a workshop that can copy itself” rendered «ورشة قادرة على نسخ نفسها». Check naturalness for Grade 9.
  - “A radiator makes the same trade. It is built with fins for the same reason.” rendered with المشعّ والزعانف; check whether زعانف المشعّ is familiar or if حواف/نتوءات is clearer.
  - `1 mm` left as Latin units; confirm LTR.
  - **Translations record:** `translator` intentionally in English.

### البناء الضوئي — `photosynthesis` (Photosynthesis)

# Arabic draft review notes — photosynthesis (البناء الضوئي)

- **Country variant chosen:** Jordan (Arabic-medium science stream), Modern Standard Arabic, Western digits (0–9), Jordanian biology terms.
- **Figures / numbers / accepted answers:** structure, IDs, matching pairs, numbers and all `gaps[].accepted` arrays are unchanged from English (accepted answers remain English: carbon dioxide, water, chloroplast, glucose, oxygen etc.). The gap-fill template, word bank, gap labels and matching items were translated, following the Spanish model. **Teacher must check the gap-fill interaction:** the word bank is Arabic while accepted answers are English, so a learner selecting Arabic words may be marked wrong unless the marking layer maps terms or accepted arrays are extended (extension must be coordinated centrally; English accepted answers must stay unchanged).
- **Terms and uncertain choices a native teacher must check:**
  - `photosynthesis` — البناء الضوئي (chosen). Regional differences: التمثيل الضوئي (common in Gulf/Egypt), التركيب الضوئي (Maghreb). **Flag all three.**
  - `chlorophyll` — الكلوروفيل; alternative اليخضور. Flag.
  - `chloroplast` — البلاستيدة الخضراء; alternatives الصانعة الخضراء / البلاستيدات. Flag.
  - `stomata` — الثغور; singular stoma — ثغر. Standard.
  - `xylem` — نسيج الخشب; `phloem` not present. Check if الخشب alone is used.
  - `palisade mesophyll` — النسيج العمادي (translated in prose); notation left English (`palisade mesophyll: chloroplast-dense, upper layer`). Check textbook term النسيج المتعامد/العمادي vs النسيج الحلزوني? Flag for teacher.
  - `spongy cells` — الخلايا الإسفنجية; check النسيج الإسفنجي.
  - `limiting factor` — العامل المحدد; alternative العامل المحدِّد (same). Standard.
  - `compensation point` — نقطة التعويض; check whether نقطة التعادل is used locally.
  - `respiration` — التنفس (الخلوي); `bioenergetics` — الطاقة الحيوية; `rate` — المعدل; `plateau` — المستوى الثابت / الهضبة. Check whether منحنى مستوٍ/هضبة is clearer.
  - `variegated leaf` — ورقة مبرقشة; check local term (مبرقشة vs مخططة/متنوعة الألوان).
  - `pondweed` — نبات مائي (pondweed rendered نبات مائي; could use نبات الإيلوديا if a specific plant is wanted). Flag.
  - `contractile vacuole` not in this lesson; `para-film` not present.
  - `starch` — النشا; `cellulose` — السليلوز; `amino acids` — الأحماض الأمينية; `nitrogen` — النيتروجين; `oxygen` — الأكسجين. Standard.
  - **Units / notation:** `12 mm³`, `20 arbitrary units`, `10, 20, 30, 40 cm` kept as English tokens; `6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂` unchanged. Confirm LTR isolation.
  - **Sentences with possible ambiguity:** “A plant is not a solar panel that runs only in light” rendered «لكن النبات ليس لوحًا شمسيًا يعمل في الضوء فقط»; “the slowest factor sets the rate” rendered «أبطأ عامل هو الذي يحدد المعدل»; “Test the claim, do not just state it” rendered «اختبر الادعاء، لا تكتف بذكره». Check naturalness.
  - **Translations record:** `translator` intentionally in English.

## Taught edition, audio, figures and checks

- **Taught paths:** all 24 Arabic lessons now carry a full question-first taught path (`lib/lessons/authored/ar/taught-01.ts` … `taught-12.ts`, wired by `applyArabicTaughtPath`). Each section has a try-it question with four marked choices, a worked reason, a rule, an optional formula panel (only where the English lesson has one) and a quick check, plus a recap. The wording uses the terms already recorded above and in `ARABIC_SOURCES.md`; no new term was invented. A native teacher must read every taught sentence and key term with the same care as the draft prose.
- **Audio:** 530 clips (525 lesson frames, 20–23 per lesson, plus 5 marked-check instruction clips) are in `public/audio/ar/`. They were rendered with the piper voice `rhasspy/piper-voices ar_JO/kareem medium` (`ar_JO-kareem-medium.onnx`; espeak-ng Arabic phonemes), processed with the same frame rules as English and Swahili (trim/pad 0.05/0.10 s, gap ≤ 0.28 s, per-lesson atempo to about 134 WPM inside 120–145, EBU R128 −16 LUFS, true peak below −1.5 dBFS, no clipping, ≤ 2.5 MB per lesson) and measured with ffmpeg only. No sound was played on the rendering machine, and no human has listened. The Arabic spoken form writes numbers, symbols, units and Latin variables as Arabic words; a native ear must check pronunciation, stress, phrasing and the reading of formulae and numbers.
- **Figures:** 24 frame figures (`lib/lesson-frame-figures-ar.ts`) and 21 plan/audio figures (`lib/lesson-plan-figures-ar.ts`) are localized into short labels and Arabic captions; geometry, weights and numbers match English. The three prose maths plans without a plan figure fall back to the authored Arabic representation figure. Labels were kept short so they fit a 320 px frame and were measured in the browser check.
- **Right-to-left layout and digits:** Arabic pages open right to left (`dir="rtl"`, `lang="ar"`), with Unicode directional isolates around non-Arabic runs so numbers, formulae and figures stay readable. Lesson prose keeps Western digits 0-9, following the Jordan baseline; Arabic-Indic digits and the Arabic decimal mark are still accepted in marked numeric checks, and that acceptance is checked by `npm run verify`.
- **Draft line:** Arabic pages show only the Arabic draft line `العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.` The English repeat is not printed on the Arabic page.
- **Navigation and checks:** Arabic next/previous links stay inside the Arabic sequence. Source checks cover the taught path, key-term recording, localized figures, navigation, Arabic audio frames and the audit, and a browser live check covers desktop, phone and 320 px, right-to-left direction, Western digits, fewer English leaks and figure/label fit.

## Review status

Every lesson carries `translations: [{ language: "ar", status: "machine", translator: "OpenMind research-based Arabic draft; awaiting native Arabic teacher check", ... }]` and `declaredStatus: "draft"`. No human review is recorded and no learning-improvement claim is made. Every taught sentence, key term and spoken clip still needs a native Arabic-speaking teacher and a human ear.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- موجة طولية
- تضاغط
- تخلخل
- تردد
- نغمة
- شدة الصوت
- ديسيبل
- صدى
- موجة واقفة
- البطون
- القطاع الدائري
- نصف قطرين
- محيط
- طول القوس
- نصف الدائرة
- قطر
- وحدات مربعة
- نصف قطر
- الشغل
- الجول
- القدرة
- الواط
- القدرة المتوسطة
- الكفاءة
- الناتج المفيد
- الدخل الكلي
- ترحيل
- استبدال
- تقدير
- إبدالية
- تجميعية
- المشاركة
- الباقي
- الطريقة الكتابية
- الترحيل
- نسبة مكافئة
- أبسط صورة
- تقسيم
- نموذج الشريط
- التناسب الطردي
- ثابت التناسب
- معدل الوحدة
- ناتج القسمة
- التناسب العكسي
- حاصل ضرب ثابت
- يوم-عامل
- الدقة
- الأقرب
- منتصف المسافة
- اصطلاح
