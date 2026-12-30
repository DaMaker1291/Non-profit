# Hindi sources and terminology

This report records the sources behind the Hindi draft of the 24 authored lessons, the teaching register chosen, the digit convention and the terms used. The lessons are an original OpenMind draft in Hindi; the sources were read for terminology and scope, and no textbook text is reproduced.

## Teaching register

**Hindi-medium school Hindi (Devanagari), Modern Standard Hindi taught in Indian schools.**

The draft writes explanations in plain school Hindi, as an Indian Hindi-medium teacher would explain a lesson on the board. Short sentences, everyday examples and the standard Hindi terms printed in NCERT and SCERT books are used.

English subject words are kept only where Indian classrooms ordinarily keep the English word or symbol:
- **BODMAS** and the Latin letters used in notation (`x`, `y`, `a`, `b`, `c`, `m`, `V`, `I`, `R`, `pH` if present) stay as letters/acronyms.
- **x-अक्ष**, **y-अक्ष**, **x-निर्देशांक**, **y-निर्देशांक** keep the Latin axis letters, as NCERT Hindi does.
- **मोल (mol)** and chemical symbols/formulae stay in standard notation. Where a Hindi term is given in brackets in the lesson, the brackets are for the teacher, not a replacement for the school word.
- Words such as *fee*, *quiz* or English classroom loanwords are not used unless the lesson context needs them. No unnecessary English headings are kept.

A native Hindi-speaking teacher must still correct register, idiom and any term marked uncertain in this report or in `reports/HINDI_REVIEW.md`.

## Digits and notation

The lesson prose uses **Western digits 0-9** (for example 3,040; 0.75; 25%). This follows the NCERT Hindi-medium mathematics books examined, which print Western digits in Hindi prose (for example `ehmm101.pdf`, `ghgp103.pdf` section 3.4, and `hhgp201.pdf` using 50%, 83%, 25 and 100).

**Devanagari digits ०-९ (U+0966-U+096F) are accepted in marked checks** for numeric answers. Acceptance is added to the shared answer normaliser (`lib/answer.ts#foldDigits`) and the plain client (`public/lesson-client.js#foldDigits`), alongside the existing Arabic-Indic digit folding. Devanagari digits are not used in lesson prose, because the sources print Western digits and because the numbers, formulae and figures must stay unchanged from the English lesson.

Formulae, symbols, figures, figure specs and accepted-answer arrays stay as in English. Maths expressions remain ASCII/Latin notation inside the normal `.math`/notation blocks so that Devanagari shaping cannot change a formula.

## Official textbooks, curricula and source documents

All NCERT PDFs below returned HTTP 200 when checked on 2026-12-15 and were read with `pdftotext` where the file is Unicode text. Some older NCERT Hindi PDFs use a legacy non-Unicode font; they are still cited by their official chapter URL and title, and the term is also supported by a Unicode source where one exists.

### Mathematics

- NCERT, Class 5 Hindi-medium mathematics, `ehmm101.pdf`: <https://ncert.nic.in/textbook/pdf/ehmm101.pdf> — place-value table, भारतीय स्थानीय मान पद्धति, and Western digits in the table.
- NCERT, Class 6 Hindi-medium mathematics, chapter 3, `ghgp103.pdf`: <https://ncert.nic.in/textbook/pdf/ghgp103.pdf> — section 3.4 दशमलव स्थानीय मान, दशांश/शतांश and decimal notation.
- NCERT, Class 6 Hindi-medium mathematics, chapter 8, `ghgp108.pdf`: <https://ncert.nic.in/textbook/pdf/ghgp108.pdf> — भिन्न, मिश्रित भिन्न, गुण्य/गुणक and fraction multiplication language.
- NCERT, Class 9 Hindi-medium mathematics, `ihmh103.pdf`: <https://ncert.nic.in/textbook/pdf/ihmh103.pdf> — chapter 3 "संख्याओं का संसार"; ऋणात्मक भिन्न, अंश, हर, परिमेय संख्याएँ and q ≠ 0.
- NCERT, Class 9 Hindi-medium mathematics, `ihmh102.pdf`: <https://ncert.nic.in/textbook/pdf/ihmh102.pdf> — chapter 2 "रैखिक बहुपदों का परिचय"; बीजीय व्यंजक, पद, चर, अचर, गुणांक, घात, घातांक, रैखिक बहुपद and रैखिक समीकरण.
- NCERT, Class 9 Hindi-medium mathematics, `ihmh104.pdf`: <https://ncert.nic.in/textbook/pdf/ihmh104.pdf> — chapter 4 "बीजीय सर्वसमिकाओं का अन्वेषण"; identities and algebraic products.
- NCERT, Class 6 Hindi-medium mathematics, chapter 4, `ghgp104.pdf`: <https://ncert.nic.in/textbook/pdf/ghgp104.pdf> — "अक्षर-संख्याओं के उपयोगी व्यंजक", बीजीय व्यंजक and pattern notation.
- NCERT, Class 6 Hindi-medium mathematics, chapter 5, `fhgp105.pdf`: <https://ncert.nic.in/textbook/pdf/fhgp105.pdf> — अभाज्य, अभाज्य गुणनखंडन, गुणनखंड, गुणज, सह-अभाज्य and common factors/multiples.
- NCERT, Class 7 Hindi-medium mathematics, chapter 1, `hhgp201.pdf`: <https://ncert.nic.in/textbook/pdf/hhgp201.pdf> — "भिन्न के विविध रूप", section 1.1 "प्रतिशत के रूप में भिन्न"; प्रतिशत and the % sign.
- NCERT, Class 7 Hindi-medium mathematics, chapter 7, `ghgp207.pdf`: <https://ncert.nic.in/textbook/pdf/ghgp207.pdf> — "अज्ञात की खोज"; समीकरण, बायाँ पक्ष (LHS), दायाँ पक्ष (RHS), solving for an unknown.
- NCERT, Class 9 Hindi-medium mathematics, `ihmh101.pdf`: <https://ncert.nic.in/textbook/pdf/ihmh101.pdf> — chapter 1 "निर्देशांकों का उपयोग"; निर्देशांक, निर्देशांक पद्धति and coordinate geometry.
- NCERT, Class 10 Hindi-medium mathematics, `jhmh104.pdf`: <https://ncert.nic.in/textbook/pdf/jhmh104.pdf> — chapter 4 द्विघात समीकरण (official Hindi textbook; legacy PDF font).
- NCERT, Class 10 Hindi-medium mathematics, `jhmh107.pdf`: <https://ncert.nic.in/textbook/pdf/jhmh107.pdf> — chapter 7 निर्देशांक ज्यामिति (official Hindi textbook; legacy PDF font).
- NCERT, Class 10 Hindi-medium mathematics, `jhmh103.pdf`: <https://ncert.nic.in/textbook/pdf/jhmh103.pdf> — chapter 3 दो चरों वाले रैखिक समीकरणों का युग्म (official Hindi textbook; legacy PDF font).
- NCERT, Class 10 Hindi-medium mathematics, `jhmh102.pdf`: <https://ncert.nic.in/textbook/pdf/jhmh102.pdf> — बहुपद (official Hindi textbook; legacy PDF font).
- NCERT, Class 10 Mathematics Hindi Exemplar, Unit 4: <https://ncert.nic.in/pdf/publication/exemplarproblem/classX/mathematics(hindi)/jhep204.pdf> — official chapter title द्विघात समीकरण.
- NCERT, Class 10 Mathematics Hindi Exemplar, Unit 6: <https://ncert.nic.in/pdf/publication/exemplarproblem/classX/mathematics(hindi)/jhep206.pdf> — निर्देशांक ज्यामिति.
- NCERT, Class 11 Mathematics Hindi Exemplar, Unit 5: <https://ncert.nic.in/pdf/publication/exemplarproblem/classXI/mathematics(hindi)/khep205.pdf> — सम्मिश्र संख्याएँ और द्विघात समीकरण.
- NCERT, Class 9 Hindi-medium mathematics, `iemh104.pdf` is the English-medium edition of the same chapter and was not used for Hindi wording.
- SCERT Chhattisgarh, Class 10 Mathematics Hindi-medium textbook: <https://scert.cg.gov.in/pdf/textbook2019-20-Unicode1-10/10th%20Maths%20book.pdf> — uses ढाल/प्रवणता, ऋणात्मक दिशा, द्विघात समीकरण, निर्देशांक, x-निर्देशांक/y-निर्देशांक and कोटि. (Search excerpts were read; direct download from this environment did not complete.)
- SCERT Chhattisgarh, Class 9 Mathematics Hindi-medium textbook: <https://scert.cg.gov.in/pdf/textbook-2021-22/Class9%20-%20Maths-reduced.pdf> — uses करणी for surd, करणी चिह्न, करणी का घातांक and करणीय राशि. (Search excerpts were read; direct download from this environment did not complete.)

### Science

- NCERT, Class 10 Hindi-medium Science, `jhsc111.pdf`: <https://ncert.nic.in/textbook/pdf/jhsc111.pdf> — chapter 11 "विद्युत"; विद्युत धारा, विद्युत परिपथ, विद्युत विभव, विभवांतर, प्रतिरोध, ओम का नियम and श्रेणीक्रम.
- NCERT, Class 10 Hindi-medium Science, `jhsc101.pdf`: <https://ncert.nic.in/textbook/pdf/jhsc101.pdf> — chapter 1 "रासायनिक अभिक्रियाएँ एवं समीकरण"; रासायनिक अभिक्रिया, समीकरण, ऊष्माक्षेपी and ऊष्माशोषी अभिक्रियाएँ.
- NCERT, Class 9 Hindi-medium Science, `ihsc102.pdf`: <https://ncert.nic.in/textbook/pdf/ihsc102.pdf> — chapter 2 "कोशिका — जीवन की निर्माण इकाई"; कोशिका, कोशिका झिल्ली, कोशिका भित्ति, कोशिका द्रव्य, केंद्रक, माइटोकॉन्ड्रिया, हरितलवक, रसधानी, लाइसोसोम, अंतर्द्रव्यी जालिका, राइबोसोम, पूर्वकेंद्रकी/प्रोकैरियोटिक, पर्णहरित and प्रकाश-संश्लेषण.
- NCERT, Class 10 Hindi-medium Science, `jhsc105.pdf`: <https://ncert.nic.in/textbook/pdf/jhsc105.pdf> — chapter 5 "जैव प्रक्रम"; प्रकाश संश्लेषण, क्लोरोफिल, हरितलवक/क्लोरोप्लास्ट, रंध्र, पौधों में श्वसन and transport.
- NCERT, Class 6 Hindi-medium Science, `ghcu110.pdf`: <https://ncert.nic.in/textbook/pdf/ghcu110.pdf> — chapter 10 "पादपों में जैव प्रक्रम"; प्रकाश संश्लेषण and रंध्र.
- NCERT, Class 11 Hindi-medium Chemistry, chapter 1, `khch101.pdf`: <https://ncert.nic.in/textbook/pdf/khch101.pdf> — "रसायन विज्ञान की कुछ मूल अवधारणाएँ"; मोल, मोलर द्रव्यमान, अवोगाद्रो संख्या and स्टॉइकियोमिति. (Official Hindi PDF; legacy PDF font.)
- NCERT, Class 11 Hindi-medium Chemistry, chapter 5, `khch105.pdf`: <https://ncert.nic.in/textbook/pdf/khch105.pdf> — "ऊष्मागतिकी" (Thermodynamics); official Hindi chapter for ऊष्मागतिकी and एन्थैल्पी. (Official Hindi PDF; legacy PDF font.)
- NCERT, Class 11 Hindi-medium Chemistry, chapter 1, English edition `kech101.pdf` was used only as a scope cross-check, not as a Hindi word source.
- Central Institute of Educational Technology (CIET/NCERT) Hindi-medium science and mathematics textbooks above are the classroom source of record; where a term differs between old and new NCERT editions, the report notes it below.

### Reference glossaries and school dictionaries

- Central Institute of Educational Technology / Ministry of Education, CSTT Hindi learner glossaries index: <http://www.cstt.education.gov.in/learners-glossary-hindi-science> — official English–Hindi glossaries for science and mathematics. The portal redirected during the 2026-12-15 check; the printed NCERT/SCERT chapters above are the direct citations used in the lessons.
- Commission for Scientific and Technical Terminology (CSTT), Learner's Glossary Mathematics (English–Hindi): <http://www.cstt.education.gov.in/sites/default/files/learners-glossary-mathematics-eng-hindi.pdf>
- CSTT, Learner's Glossary Chemistry (English–Hindi): <http://www.cstt.education.gov.in/sites/default/files/chemistry-learners-glossary-ped-920.pdf>
- CSTT, Learner's Glossary Physics (English–Hindi): <http://www.cstt.education.gov.in/sites/default/files/physics-learners-glossary-ped-917.pdf>
- CSTT, Learner's Glossary Biology (English–Hindi): <http://www.cstt.education.gov.in/sites/default/files/biology-learners-glossary-ped-922.pdf>

## Terms chosen and source basis

The table gives the Hindi term used in the draft, the main English word, and the source where the Hindi term was seen. Where two school terms exist, both are recorded so a teacher can choose; the draft uses the first form consistently.

| English term | Hindi term used in draft | Source / note |
| --- | --- | --- |
| place value | स्थानीय मान | NCERT `ehmm101.pdf`, `ghgp103.pdf` (§3.4 दशमलव स्थानीय मान) |
| ones, tens, hundreds, thousands | इकाई, दहाई, सैकड़ा/सैकड़े, हज़ार | `ehmm101.pdf` place-value table; Indian place-value system |
| expanded form | स्थानीय मान के अनुसार अलग-अलग रूप / विस्तृत रूप | `ehmm101.pdf` shows place-value splitting; "विस्तृत रूप" is not printed as a fixed chapter term. Teacher must confirm the preferred classroom phrase. |
| digit | अंक | `ehmm101.pdf` ("अंकों द्वारा बनाई गई संख्या") |
| multiplication, product, multiplier, multiplicand | गुणा, गुणनफल, गुणक, गुण्य | `ghgp108.pdf` uses गुण्य and गुणक; गुणनफल is standard school Hindi |
| negative number / positive number | ऋणात्मक संख्या / धनात्मक संख्या (also ऋण संख्या where natural) | `ihmh103.pdf` uses ऋणात्मक भिन्न, धनात्मक, ऋण चिह्न |
| number line | संख्या रेखा | Standard Hindi-medium school term; `ihmh103.pdf` uses number-line context; teacher check for local textbook wording |
| fraction | भिन्न | `ghgp108.pdf`, `ihmh103.pdf`, `hhgp201.pdf` |
| numerator | अंश | `ihmh103.pdf` ("अंश या हर") |
| denominator | हर | `ihmh103.pdf` ("अंश या हर") |
| equivalent fraction | तुल्य भिन्न | `hhgp201.pdf` discusses भिन्न के विविध रूप and equivalent forms; "तुल्य भिन्न" is the common school form. Teacher should check whether local books prefer "समतुल्य भिन्न". |
| mixed fraction | मिश्रित भिन्न | `ghgp108.pdf` ("मिश्रित भिन्न") |
| proper / improper fraction | उचित भिन्न / अनुचित भिन्न | Standard school Hindi; teacher check against local textbook; `ghgp108.pdf` uses मिश्रित भिन्न in the same family |
| unit fraction | इकाई भिन्न | Standard school Hindi; teacher check |
| factor, multiple, prime, prime factorisation | गुणनखंड, गुणज, अभाज्य, अभाज्य गुणनखंडन | `fhgp105.pdf` |
| common factor / common multiple | सार्व गुणनखंड / सार्व गुणज | `fhgp105.pdf` section 5.1 ("सार्व गुणज और सार्व गुणनखंड") |
| HCF / LCM | महत्तम समापवर्तक (म.स.) / लघुत्तम समापवर्त्य (ल.स.) | `fhgp105.pdf` uses म.स. and ल.स. abbreviations; full forms are standard |
| co-prime | सह-अभाज्य | `fhgp105.pdf` |
| decimal, decimal point, tenths, hundredths | दशमलव, दशमलव बिंदु, दशांश, शतांश | `ghgp103.pdf` (§3.4) |
| percentage, percent sign | प्रतिशत, % | `hhgp201.pdf` (§1.1) |
| order of operations | संक्रियाओं का क्रम; BODMAS kept as the classroom acronym | BODMAS is a classroom acronym retained deliberately; Hindi order words (कोष्ठक, भाग, गुणा, जोड़, घटाव) follow standard school Hindi. Teacher check for local style. |
| power, index/exponent, base | घात, घातांक, आधार | `ihmh102.pdf` uses घात and गुणांक/घातांक; base is आधार in standard Hindi maths |
| algebraic expression | बीजीय व्यंजक | `ihmh102.pdf`, `ghgp104.pdf`. **Disagreement:** "बीजगणितीय व्यंजक" is also widespread in Hindi-medium books and older NCERT; the draft uses बीजीय व्यंजक consistently and flags the alternative. |
| variable, constant, term, coefficient | चर, अचर, पद, गुणांक | `ihmh102.pdf` |
| linear equation, linear polynomial | रैखिक समीकरण, रैखिक बहुपद | `ihmh102.pdf` (§2.2) |
| equation, left-hand side, right-hand side | समीकरण, बायाँ पक्ष (LHS), दायाँ पक्ष (RHS) | `ghgp207.pdf` |
| coordinates, coordinate plane, x-axis, y-axis | निर्देशांक, निर्देशांक तल, x-अक्ष, y-अक्ष | `ihmh101.pdf` (निर्देशांक); `ihmh102.pdf` (x-निर्देशांक, y-निर्देशांक, x-अक्ष, y-अक्ष) |
| origin, quadrant, ordinate, abscissa | मूल बिंदु, चतुर्थांश, कोटि, भुज | SCERT Chhattisgarh Class 10 Hindi Maths (कोटि, मूल बिंदु, चतुर्थांश); NCERT `ihmh101.pdf` for निर्देशांक. Teacher check for regional preference. |
| straight line, slope/gradient, y-intercept | सरल रेखा, ढाल (प्रवणता), y-अवरोधन | SCERT Chhattisgarh Class 10 Hindi Maths uses ढाल/प्रवणता and ऋणात्मक दिशा; y-अवरोधन is standard school Hindi. Flag both ढाल and प्रवणता for teacher choice. |
| quadratic equation, quadratic polynomial | द्विघात समीकरण, द्विघाती/द्विघात बहुपद | NCERT `jhmh104.pdf` and Hindi Exemplar `jhep204.pdf` for द्विघात समीकरण; `ihmh102.pdf` prints द्विघाती बहुपद |
| discriminant | विविक्तकर | Standard Hindi-medium maths term (NCERT Class 10 Hindi chapter and public NCERT-aligned notes); teacher check if local book uses "विवेचक" |
| completing the square | पूर्ण वर्ग बनाना / पूर्ण वर्ग विधि | SCERT Chhattisgarh Class 10 Hindi Maths and NCERT Class 10 Hindi chapter; teacher check for "पूर्ण वर्ग विधि" vs "पूर्ण वर्ग बनाने की विधि" |
| root(s) of an equation, factorisation | समीकरण के मूल, गुणनखंडन | `jhmh104.pdf`, `fhgp105.pdf` |
| surd, radical sign, rationalising | करणी, करणी चिह्न, परिमेयकरण | SCERT Chhattisgarh Class 9 Hindi Maths (करणी, करणी चिह्न, करणीय राशि). Teacher check for "करणी" vs "मूलक". |
| electricity, electric current, circuit | विद्युत, विद्युत धारा, विद्युत परिपथ | `jhsc111.pdf` (§11.1) |
| potential difference, resistance, Ohm's law | विभवांतर, प्रतिरोध, ओम का नियम | `jhsc111.pdf` (§11.2, §11.4) |
| series / parallel | श्रेणीक्रम / समांतर क्रम | `jhsc111.pdf` prints श्रेणीक्रम; समांतर क्रम is standard school Hindi in the same chapter |
| chemical reaction, chemical equation | रासायनिक अभिक्रिया, रासायनिक समीकरण | `jhsc101.pdf` chapter 1 |
| exothermic / endothermic reaction | ऊष्माक्षेपी / ऊष्माशोषी अभिक्रिया | `jhsc101.pdf` |
| enthalpy, thermodynamics | एन्थैल्पी, ऊष्मागतिकी | NCERT `khch105.pdf` (ऊष्मागतिकी); एन्थैल्पी is the standard Hindi chemistry term. Teacher check spelling "एन्थैल्पी" vs "एन्थाल्पी". |
| mole, molar mass, Avogadro constant/number | मोल, मोलर द्रव्यमान, अवोगाद्रो स्थिरांक/संख्या | NCERT `khch101.pdf` |
| stoichiometry | स्टॉइकियोमिति | NCERT `khch101.pdf`; the draft uses the NCERT spelling and does not use an unverified alternative such as "रससमीकरणमिति". |
| cell, cell membrane, cell wall | कोशिका, कोशिका झिल्ली, कोशिका भित्ति | `ihsc102.pdf` (कोशिका झिल्ली and कोशिका भित्ति) |
| cytoplasm, nucleus, mitochondrion | कोशिका द्रव्य, केंद्रक, माइटोकॉन्ड्रिया | `ihsc102.pdf`; older books also say "प्लाज्मा झिल्ली" for cell membrane and "जीवद्रव्य" for cytoplasm; draft uses the newer NCERT words and flags the older variants. |
| chloroplast, chlorophyll | हरितलवक, पर्णहरित | `ihsc102.pdf` prints पर्णहरित (chlorophyll); `jhsc105.pdf` also prints क्लोरोफिल. Draft uses पर्णहरित on first mention and क्लोरोफिल in brackets where the English lesson uses "chlorophyll"; teacher check preference. |
| stoma (plural stomata) | रंध्र | `jhsc105.pdf`, `ghcu110.pdf` |
| osmosis, transpiration, respiration | परासरण, वाष्पोत्सर्जन, श्वसन | `ihsc102.pdf`/`jhsc105.pdf` use परासरण and श्वसन; वाष्पोत्सर्जन is standard school Hindi in the transport section of `jhsc105.pdf`. Teacher check for compound spelling. |
| vacuole, lysosome, Golgi apparatus, endoplasmic reticulum, ribosome | रसधानी, लाइसोसोम, गॉल्जी उपकरण, अंतर्द्रव्यी जालिका, राइबोसोम | `ihsc102.pdf` (रसधानी, लाइसोसोम, अंतर्द्रव्यी जालिका, राइबोसोम). **Golgi:** the new NCERT chapter uses "गॉल्जी उपकरण"; some books say "गॉल्जीकाय". Draft uses गॉल्जी उपकरण and flags गॉल्जीकाय. |
| prokaryotic / eukaryotic | प्रोकैरियोटिक (पूर्वकेंद्रकी) / यूकैरियोटिक (सुकेंद्रकी) | `ihsc102.pdf` prints प्रोकैरियोटिक (पूर्वकेंद्रकी); यूकैरियोटिक is the matching standard term. Teacher check the preferred pair. |

## Where sources disagree, and terms a teacher must check

1. **बीजीय व्यंजक vs बीजगणितीय व्यंजक** — current NCERT (`ihmh102.pdf`, `ghgp104.pdf`) uses बीजीय व्यंजक; many Hindi-medium guides and older books use बीजगणितीय व्यंजक. The draft uses बीजीय व्यंजक throughout.
2. **ढाल vs प्रवणता** — SCERT Chhattisgarh uses both; NCERT Hindi class 10 uses ढाल/प्रवणता in the straight-line chapter. Draft uses ढाल first with प्रवणता in brackets and then ढाल consistently.
3. **गॉल्जी उपकरण vs गॉल्जीकाय** — new NCERT (`ihsc102.pdf`) has गॉल्जी उपकरण; some state-board books have गॉल्जीकाय.
4. **कोशिका झिल्ली vs प्लाज्मा झिल्ली** — new NCERT uses कोशिका झिल्ली; older books use प्लाज्मा झिल्ली.
5. **पर्णहरित vs क्लोरोफिल** — `ihsc102.pdf` prints पर्णहरित (chlorophyll); `jhsc105.pdf` prints क्लोरोफिल. Draft keeps both, with पर्णहरित first.
6. **तुल्य भिन्न vs समतुल्य भिन्न** — both are used in Hindi-medium schools. Draft uses तुल्य भिन्न.
7. **विविक्तकर vs विवेचक** — NCERT Hindi uses विविक्तकर; draft uses विविक्तकर, and teacher should check local board usage.
8. **"Expanded form"** — the draft writes it out in words (e.g. "स्थानीय मान के अनुसार 3,040 = 3,000 + 40") rather than forcing a single noun phrase; confirm the preferred school label.
9. **BODMAS** — retained as the familiar Indian classroom acronym. A teacher may write the Hindi order words beside it.
10. **Spelling of एन्थैल्पी and compound terms** — confirm against the state textbook in use.

## Taught edition, audio, figures and wording notes

- **Taught paths:** all 24 Hindi lessons carry a full question-first taught path (`lib/lessons/authored/hi/taught-01.ts` … `taught-12.ts`, wired by `applyHindiTaughtPath`). The taught wording uses the school Hindi terms in this report and in `reports/HINDI_REVIEW.md`; no new term was added. Each section has a try-it question with four choices, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap.
- **Audio:** the Hindi audio uses the piper voice `rhasspy/piper-voices hi_IN/pratham medium` (`hi_IN-pratham-medium.onnx`), from the Hindi voice set in the piper-voices repository (<https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/pratham/medium>). The sibling `hi_IN/priyamvada medium` voice was also tried on the sample line; both loaded and spoke, and `pratham` was chosen because its sample measured faster, so it needs less tempo change to reach the frame WPM target. Clips are measured with ffmpeg only and never played on the rendering machine.
- **Spoken form:** the spoken-text normaliser (`lib/lesson-audio.ts#spokenTextHi`) reads digits (including Devanagari digits), decimals, fractions, percentages, units, symbols, formulae and Latin variables as Hindi words; the written lesson keeps the English numbers, formulae and symbols unchanged. A native ear must still check pronunciation, stress, phrasing and the reading of formulae and numbers.
- **Figures:** 24 frame figures (`lib/lesson-frame-figures-hi.ts`) and 21 plan/audio figures (`lib/lesson-plan-figures-hi.ts`) are localized with short Hindi labels and captions; the three prose maths plans without a plan figure fall back to the authored Hindi representation figure. Geometry, weights and numbers match English.
- **Layout and digits:** Hindi pages are left to right (`lang="hi"`, `dir="ltr"`), with Devanagari script and Western digits 0-9 in prose as in the NCERT Hindi-medium books; Devanagari digits 0-9 (०-९) are accepted when a learner types a numeric answer in a marked check.
- **Draft line:** Hindi pages show only the Hindi draft line `हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।` The English repeat is not printed on the Hindi page.

## Verification note

The translation is a **machine draft** and is not reviewed by a native Hindi-speaking teacher. `reports/HINDI_REVIEW.md` lists one row per lesson with the terms and sentences that need that review. No learning gain is claimed.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `मानक रूप`
- `सामान्य संख्या`
- `घातांक नियम`
- `दस की घात`
- `कोटि (order of magnitude)`
- `सार्थक अंक (significant figures)`
- `असमिका`
- `हल समुच्चय`
- `असमिका को पलटना`
- `परावर्तन`
- `संयुक्त असमिका`
- `अंतराल`
- `पूर्णांक हल`
- `बाधा`
- `पूर्ण संख्या`
- `युगपत समीकरण (simultaneous equations)`
- `स्वतंत्र (independent)`
- `हल (solution)`
- `विलोपन`
- `प्रतिस्थापित`
- `प्रतिस्थापन`
- `कर्ता`
- `अपरिमित रूप से अनेक हल`
- `सामान्य अंतर`
- `सामान्य अनुपात`
- `nवाँ पद`
- `ज्यामितीय अनुक्रम`
- `द्विघात अनुक्रम`
- `दूसरा अंतर`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `प्रतिस्थापित करें`
- `द्विघात`
- `मूल`
- `निर्देशांक`
- `प्रतिच्छेदन`
- `प्रतिस्थापित`
- `विवेचक`
- `स्पर्श रेखा`
- `पुनरावृत्ति मूल`
- `पुनरावृत्त मूल`
- `विविक्तकर`
- `प्रतिच्छेद`


## Machine-draft key terms aligned for review (round 9, 23 December 2026)

These key terms were changed so the term appears as written in the taught paragraphs. No teaching prose changed.

- standard-form s4: `सार्थक अंक (significant figures)` -> `सार्थक अंक`
- inequalities s2: `असमिका को पलटना` -> `असमिका चिह्न को पलटना`
- simultaneous s1: `स्वतंत्र (independent)` -> `स्वतंत्र`
- simultaneous s1: `हल (solution)` -> `हल`

## Machine-draft key terms added for review (functions, trig-ratios, trig-identity, circle-theorems, 23 December 2026)

These key terms are copied from the taught text of the four new machine-draft lessons. They still need a native teacher check.

- functions s1: `फ़ंक्शन नोटेशन`, `इनपुट`, `प्रतिस्थापन`
- functions s2: `कम्यूट`, `रचना`, `बाहरी इनपुट`
- functions s3: `व्युत्क्रम फलन`, `व्युत्क्रम`, `रचना`
- functions s4: `डोमेन`, `रेंज`, `वर्टिकल लाइन टेस्ट`, `क्षैतिज रेखा परीक्षण`
- functions s5: `ऊर्ध्वाधर रेखा परीक्षण`, `डोमेन`, `सीमा`, `एक-से-एक`
- trig-ratios s1: `समान`, `कर्ण`, `विपरीत`, `आसन्न भुज`, `न्यून कोण`
- trig-ratios s2: `साइन`, `कोज्या`, `स्पर्शरेखा`, `SOH-CAH-TOA`
- trig-ratios s3: `पुनर्व्यवस्थित करन`, `अज्ञात`, `sin`, `cos`
- trig-ratios s4: `व्युत्क्रम फलन`, `sin⁻¹`, `न्यून कोण`, `ढाल`
- trig-ratios s5: `डिग्री`, `रेडियन`, `डिग्री मोड`, `रेडियन मोड`
- trig-ratios s6: `कर्ण`, `न्यून कोण`, `अनुपात`, `डिग्री`
- trig-identity s1: `इकाई वृत्त`, `निर्देशांक`, `चतुर्थांश`, `स्पर्शरेखा`
- trig-identity s2: `पाइथागोरस`, `पहचान`, `चतुर्थांश`
- trig-identity s3: `स्पर्शरेखा`, `भागफल`, `अपरिभाषित`, `चतुर्थांश`
- trig-identity s4: `सटीक मान`, `समबाहु`, `यूनिट सर्कल`, `रेडियन`
- trig-identity s5: `अवधि`, `आयाम`, `साइन ग्राफ`, `कोसाइन ग्राफ`, `स्पर्शरेखा ग्राफ`
- trig-identity s6: `पहचान`, `पायथागॉरियन पहचान`, `रद्द करन`, `गुणनखंड`
- circle-theorems s1: `चाप`, `जीवा`, `चाप बनाता है`, `परिधि`, `खंड`
- circle-theorems s2: `केंद्र कोण`, `किनारे का कोण`, `समद्विबाहु`, `चाप`
- circle-theorems s3: `व्यास`, `आध`, `एक ही खंड`, `विपरीत खंड`, `चक्रीय`
- circle-theorems s4: `चक्रीय चतुर्भुज`, `विपरीत कोण`, `युग्म`
- circle-theorems s5: `स्पर्शरेखा`, `संपर्क बिंदु`, `लंबवत`, `त्रिज्या`
- circle-theorems s6: `त्रिज्या`, `समद्विबाहु`, `चक्रीय चतुर्भुज`, `कारण`

## Machine-draft key terms added for review (biodiversity, 23 December 2026)

These key terms are copied from the taught text of the new machine-draft lesson. They still need a native teacher check.

- biodiversity s1: `आनुवंशिक विविधता`, `प्रजाति समृद्धि`, `समरूपता`, `पारिस्थितिकी तंत्र विविधता`
- biodiversity s2: `प्रतिक्रिया`, `कार्यात्मक अतिरेक`, `तंत्र`
- biodiversity s3: `क्वाड`, `यादृच्छिक नमूनाकरण`, `घनत्व`
- biodiversity s4: `पर्यावास का नुकसान`, `यूट्रोफिकेशन`, `आक्रामक`, `गलियारा`

## Machine-draft key terms added for review (pythagoras, angles-lines, area-perimeter, volume, 30 December 2026)

These key terms are copied from the taught text of the new machine-draft lessons. They still need a native teacher check.

- pythagoras s1: `त्रिकोण`, `कर्ण`, `पैर`
- pythagoras s2: `पैर`, `ट्रिपल`, `वर्गमूल`
- pythagoras s3: `कर्ण`, `पैर`, `वर्गमूल`
- pythagoras s4: `व्युत्क्रम`, `सबसे लंबी भुजा`, `अधिक कोण`, `तीव्र`
- pythagoras s5: `समकोण त्रिभुज`, `व्युत्क्रम`, `ऊर्ध्वाधर`, `कर्ण`
- pythagoras s6: `कर्ण`, `पैर`, `वर्गमूल`
- angles-lines s1: `रेखा`, `विपरीत`, `प्रतिवर्त`
- angles-lines s2: `तिर्यक`, `संगत कोण`, `एकांतर कोण`, `सह-आंतरिक कोण`
- angles-lines s3: `आंतरिक कोण`, `बाहरी कोण`, `नियमित बहुभुज`
- angles-lines s4: `पैमाने`, `सीधा कोण`, `पूर्ण`
- area-perimeter s1: `परिधि`, `क्षेत्र`, `वर्ग इकाई`
- area-perimeter s2: `लंबवत ऊंचाई`, `चतुर्भुज`, `समलम्ब`
- area-perimeter s3: `मिश्रित`, `परिधि`, `क्षेत्र`
- area-perimeter s4: `वर्ग इकाई`, `स्केल फैक्टर`, `बदलें`
- volume s1: `घन सेंटीमीटर`, `आयतन`, `घनाकार`, `घन इकाइयों`
- volume s2: `प्रिज्म`, `सेक्शन`, `सिलेंडर`, `लंबवत`
- volume s3: `क्षेत्रफल`, `जाल`, `घनाभ`, `सिलेंडर`
- volume s4: `स्केल फ़ैक्टर`, `अनुपात`, `आयामों`
- volume s5: `क्षमता`, `घन मीटर`, `लीटर`, `आयतन`
- volume s6: `आयतन`, `सतह क्षेत्र`, `घन इकाइयों`, `वर्ग`
