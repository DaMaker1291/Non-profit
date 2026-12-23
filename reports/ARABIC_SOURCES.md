# Arabic sources and terminology

This report records the sources behind the Arabic draft of the 24 authored lessons and the choices made for direction, digits and terms. The lessons are an original OpenMind draft written in Arabic; the sources below were consulted for scope and terminology, and no textbook text is reproduced.

## Country variant chosen

**Jordan (Arabic-medium schooling), Modern Standard Arabic.**

Jordan was chosen because its official National Center for Curriculum Development (NCCD) mathematics books are published in Arabic and are directly available for checking the terms used in a Jordanian classroom. The Jordanian Grade 6 and Grade 8 books also settle the digit question below. Where a Jordanian textbook uses a different word from Egypt, the Maghreb or the Gulf, the Jordanian word is used in the lesson and the regional difference is recorded in `reports/ARABIC_REVIEW.md`.

## Digits: Western digits 0-9

The lesson text uses **Western digits (0123456789)**, not Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩). This follows the official Jordanian mathematics books consulted, which print Western digits in their Arabic-medium lessons (for example the Grade 6 and Grade 8 books below). It also satisfies the requirement that the numbers, formulae and maths notation stay unchanged from the English lesson.

The Arabic-Indic and Extended Arabic-Indic digit forms are **still accepted in marked checks** where the answer is a number or contains digits. The grading normaliser (`lib/answer.ts#foldDigits`, used by `lib/lesson-assessment.ts`, `lib/structured-items.ts` and `public/lesson-client.js`) folds ٠-٩ and ۰-۹ to 0-9, and folds the Arabic decimal separator `٫`, thousands separator `٬` and percent sign `٪` to `.`, `,` and `%`. Arabic-Indic digits are not used in the lesson prose itself.

## Official curricula and textbooks consulted

### Jordan

- National Center for Curriculum Development (NCCD), *Mathematics Curriculum Framework (Arabic)*: <https://nccd.gov.jo/EBV4.0/Root_Storage/AR/FW/Math_Framework_Arabic.pdf>
- NCCD, Grade 8 Mathematics student book, Arabic-medium, 2025: <https://nccd.gov.jo/EBV4.0/Root_Storage/AR/Math/2025/G08/MT08/SE/Grade_08.pdf>
- NCCD, Grade 6 Mathematics workbook, Arabic-medium, 2026-2027: <https://nccd.gov.jo/EBV4.0/Root_Storage/AR/2026-2027%20book/Math/G6/1/WB/2026_MT06_WB1.pdf>
- Jordan Ministry of Education, curriculum framework page: <https://moe.gov.jo/ar/node/70865>
- National Center for Human Resources Development (NCHRD), Arabic scientific and mathematical glossary: <http://www.nchrd.gov.jo/assets/PDF/Studies/Ar/97.pdf>

### Egypt

- Egyptian Ministry of Education and Technical Education, official e-library for preparatory books: <https://ellibrary.moe.gov.eg/Books/Books-Preparatory>
- Egyptian Ministry of Education, Mathematics, Preparatory 1, Term 1, Arabic student book: <https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_Prep1_T1.pdf>
- Egyptian Ministry of Education, Science, Preparatory 1, Term 1, Arabic student book: <https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_AR_Prp1_Tr1.pdf>
- Egyptian Ministry of Education, Chemistry, Secondary 2, Term 1, Arabic student book: <https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry2/Term1/StudentBook/Chemistry_Arabic_2_Secondary_TR1.pdf>
- Egyptian Ministry of Education, Physics, Secondary 3, Term 1, Arabic student book: <https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_Arabic_Sec3.pdf>

### Morocco

- Moroccan Ministry of National Education, Preschool and Sports, Arabic-medium mathematics curriculum document for lower secondary (collège): <https://www.men.gov.ma/sites/default/files/publication_docs/12-CDR_MATHar_College.pdf>

## Dictionaries and reference glossaries

- Almaany Arabic dictionary and glossary: <https://www.almaany.com/>
- Academy of the Arabic Language in Cairo, Dictionary of Mathematical Terms: <https://arabicacademy.gov.eg/ar/items/%D9%85%D8%B9%D8%AC%D9%85-%D9%85%D8%B5%D8%B7%D9%84%D8%AD%D8%A7%D8%AA-%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D9%8A%D8%A7%D8%AA>
- NCHRD Arabic scientific glossary (Jordan): <http://www.nchrd.gov.jo/assets/PDF/Studies/Ar/97.pdf>

## Terms chosen (Jordan baseline) and regional differences

The table records the Jordanian baseline used in the draft and the main regional differences a native teacher should know. Every lesson-specific difference is also listed in `reports/ARABIC_REVIEW.md`.

| English | Jordan baseline used | Regional differences noted |
| --- | --- | --- |
| place value | القيمة المكانية | القيمة المنزلية is also widespread in Egypt and some Gulf books |
| factors / divisors | العوامل / القواسم | Egypt often says العامل المشترك الأكبر for HCF; the draft uses القاسم المشترك الأكبر |
| order of operations | ترتيب العمليات | Maghreb books use أسبقية العمليات |
| powers / indices | القوى / الأسس | Maghreb: القوى / الأس; قواعد الأسس is common in Jordan and Egypt |
| algebraic expression | المقدار الجبري | Egypt sometimes uses التعبير الجبري or العبارة الجبرية; Maghreb uses العبارة الجبرية |
| expanding brackets | فك الأقواس / نشر المقادير | Maghreb uses النشر; distributive property is خاصية التوزيع, Maghreb النشر |
| factorising | التحليل | Maghreb uses التعميل; special products are المتطابقات الهامة in the Maghreb |
| linear equation | المعادلة الخطية | Maghreb: معادلة من الدرجة الأولى |
| coordinates | المستوى الإحداثي / الزوج المرتب / الإحداثيات | Maghreb: معلم متعامد ممنظم; Jordan also uses محور السينات ومحور الصادات |
| gradient | الميل | Maghreb: المعامل الموجه; y-intercept: المقطع مع المحور y, Maghreb ترتيب الأصل |
| quadratic equation / discriminant | المعادلة التربيعية / المميز | Maghreb: معادلة من الدرجة الثانية / المبينة |
| completing the square | إكمال المربع | Maghreb: إتمام المربع; turning point: نقطة الرأس, some Gulf books رأس المنحنى, Maghreb نقطة التحول |
| surds / rationalising | الجذور الصم / ترشيد المقام | Maghreb: إنطاق المقام or جعل المقام نسبيًا; some Gulf books الجذور غير النسبية or الأعداد الصماء |
| electric circuit / current / p.d. / resistance | الدائرة الكهربية / شدة التيار / فرق الجهد / المقاومة | Series and parallel: التوالي / التوازي; Ohm's law: قانون أوم |
| mole / molar mass / concentration | كمية المادة / المول / الكتلة المولية / التركيز المولاري | المولارية is also used for molarity; الحساب الكيميائي for stoichiometry |
| balanced equation / limiting reagent | المعادلة الكيميائية الموزونة / العامل المحدد | موازنة المعادلة; العامل الحاسم is used in some texts |
| enthalpy / bond energy / activation energy | الإنثالبي / المحتوى الحراري / طاقة الرابطة / طاقة التنشيط | المحتوى الحراري and الإنثالبي both occur; الحفّاز vs العامل المساعد for catalyst |
| cell / organelle / chloroplast / mitochondrion | الخلية / العضيات / البلاستيدات الخضراء / الميتوكوندريا | Some books: الصانعة الخضراء, المتقدرات; cytoplasm: السيتوبلازم vs الهيولى |
| photosynthesis / chlorophyll / stomata / xylem / phloem | البناء الضوئي / الكلوروفيل / الثغور / نسيج الخشب / نسيج اللحاء | Gulf: التمثيل الضوئي; Maghreb: التركيب الضوئي; chlorophyll also اليخضور |

## Taught edition and audio

The question-first taught paths in `lib/lessons/authored/ar/taught-01.ts` … `taught-12.ts` reuse the same Jordan-baseline terms recorded in the table above and in `reports/ARABIC_REVIEW.md`; no new term was invented. Each taught key term is also listed in one of those two reports so a reviewer can trace it to a source or a flagged choice.

The Arabic audio clips in `public/audio/ar/` were rendered offline with the piper voice `rhasspy/piper-voices ar_JO/kareem medium` (model file `ar_JO-kareem-medium.onnx`, espeak-ng Arabic phonemes; voice card: <https://huggingface.co/rhasspy/piper-voices/tree/main/ar/ar_JO/kareem/medium>). The repository metadata for the voice is MIT; the model card should be read by the reviewer before classroom use. The audio is a machine voice and no human has listened to it.

## Honesty note

These sources support terminology and scope only. They are not evidence that the draft lessons improve learning, and no source has reviewed or endorsed the lessons. `reports/ARABIC_REVIEW.md` lists every item a native Arabic-speaking teacher must check.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `الصيغة العلمية`
- `عدد عادي`
- `قوانين الأسس`
- `قوة العشرة`
- `الصورة العلمية`
- `رتبة المقدار`
- `الأرقام المعنوية`
- `متباينة`
- `مجموعة الحل`
- `عكس المتباينة`
- `انعكاس`
- `عدد سالب`
- `متباينة مركبة`
- `فترة`
- `حلول الأعداد الصحيحة`
- `قيد`
- `عدد صحيح`
- `حد فاصل`
- `المعادلات الآنية`
- `مستقلة`
- `الحذف`
- `الموضوع`
- `مستقيمات متوازية`
- `عدد لا نهائي من الحلول`
- `منطبقة`
- `مصطلح`
- `اختلاف مشترك`
- `نسبة مشتركة`
- `الحد ⁦n⁩`
- `المتوالية الهندسية`
- `المتتابعة التربيعية`
- `فرق ثاني`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `عوّض`
- `تربيعية`
- `جذور`
- `إحداثيات`
- `تقاطع`
- `المميز`
- `مماس`
- `جذر مكرر`
- `التحليل إلى عوامل`
- `جذر`
- `الجذر المكرر`
- `مميز`
