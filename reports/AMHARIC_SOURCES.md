# Amharic (am) lesson sources and terminology

Batch 50, 16 December 2026. Status: **machine draft awaiting a native Amharic
teacher check**. No reviewer has signed off these lessons. The lesson text was
translated with Meta NLLB-200 distilled (600M), with formulas and numbers
protected from the translator on a second pass. This file records the sources
and choices a teacher should confirm. It is not a claim that each term was
checked against a printed textbook.

## Register and script

- **Register:** plain school Amharic at the level of a teacher at the board:
  short sentences, concrete examples, and an Amharic explanation beside the
  technical term. The machine draft is uneven in idiom and sometimes too close
  to English word order. A teacher must rewrite those sentences.
- **Script and direction:** Ethiopic script (*fidel*), left to right. Pages set
  `lang="am"` and `dir="ltr"`. Ethiopic punctuation (`።`, `፣`, `፤`, `፦`, `፧`) is
  used in the prose. The stylesheet adds line-height and long-word wrapping
  rules at 320 px.
- **Numerals:** prose uses Western digits `0-9`, as in the English lesson and
  in Ethiopian mathematics textbooks for numerals in calculations. Ethiopic
  numerals (`፩`, `፪`, `፲`, ...) are **not** used in the lesson text. A reviewer
  should say whether any page or exercise should show Ethiopic numerals beside
  the Western digits.
- **Formulae and science terms:** mathematical notation, chemical formulae,
  variables, units and subscripts stay left-to-right and are isolated from
  Amharic wrapping (`H₂O`, `2x + 3 = 11`, `(a + b)²`, `√2`, `CO₂`, `NaOH`).
  The Latin symbols are kept for readability. Some English loanwords and
  calques remain in the machine draft (for example `ሞል`, `ኤንዶተርሚክ`,
  `ፎቶሲንቴሲስ`, `ስቶይኪዮሜትሪ`); the teacher should decide which stay as
  loanwords and where an English term in brackets helps or hurts.
- **No learning-gain claim:** these are draft lessons. No learner testing or
  teacher review has been completed.

## Sources for the reviewer

The links below were checked on 16 December 2026. They are reference points
for a native reviewer, not a claim that every machine term below was found in
them. The textbook and dictionary PDFs are large or print-derived; read the
relevant chapter before changing a term.

- **Amhara National Regional State Education Bureau, new textbooks (Amharic,
  Mathematics, Environmental Science, Grades 1–2 and others)** —
  https://anrseb.gov.et/downloads/new-textbooks
- **Ethiopia Learning Library, Amharic-medium primary Mathematics chapters** —
  https://ethiopialearning.com/
- **Sefa Meka, Aregga Hailemichael & Bedilu Wakjira (2025), "Challenges in
  developing, standardizing and implementing Primary Education Amharic
  Terminologies", *Ethiopian Journal of Language, Culture and Communication*
  10(2)** — records the debate about borrowing, purist coinage and the switch
  to English-medium Mathematics and Science from Grade 7.
  https://www.ajol.info/index.php/ejlcc/article/download/311898/293396
- **Amharic Science and Technology Dictionary (English–Amharic), scanned
  dictionary** — a bilingual reference for science headwords; the scan is
  OCR-poor, so check the printed entry before relying on it.
  https://dirzon.com/Zon/DownloadFile?converted=False&target=_%3AScience%20And%20Technology%20Dictionary%20(English%20-%20Amharic).pdf
- **Amharic Wikipedia** — usage evidence for mathematics and science
  headwords; community translations are not authority.
  https://am.wikipedia.org
- **Boston University Libraries, Amharic language guide (Kane, *Amharic-English
  Dictionary*; Leslau, *Concise Amharic Dictionary*)** — print dictionaries for
  checking everyday words and spelling. https://library.bu.edu/amharic/findbooks
- **Translation model:** NLLB Team, "Scaling neural machine translation to 200
  languages", *Nature* (2024), https://www.nature.com/articles/s41586-024-07335-x ;
  model card `facebook/nllb-200-distilled-600M`,
  https://huggingface.co/facebook/nllb-200-distilled-600M (CC-BY-NC 4.0).
- **Audio model:** Meta MMS-TTS for Amharic, `facebook/mms-tts-amh`,
  https://huggingface.co/facebook/mms-tts-amh — **CC-BY-NC 4.0**
  (non-commercial). Model attribution: Vineel Pratap et al., "Scaling Speech
  Technology to 1,000+ Languages" (Meta AI, 2023),
  https://arxiv.org/abs/2305.13516. The weights are used as published; no
  other language's voice is used and no clip is synthesised by another engine.
  **No human has heard the audio.** The 530 files were measured with
  ffprobe/ffmpeg only: 530/530 decode, 35,586,092 bytes, 8,503.9 seconds in
  total, mono AAC at 22,050 Hz and about 32 kbps. MMS-TTS accepts letters; its
  tokenizer drops Western digits and mathematical symbols in caption text, and
  one notation-only frame is read by spelling its symbols in Amharic words.

## Preferred terms used in the lessons (machine choices to confirm)

These are the forms the draft uses most often. They are **provisional machine
choices**, not verified school terms unless a reviewer confirms them.

| English | Amharic in these lessons | Note / question for the teacher |
| --- | --- | --- |
| place value | `የቦታ እሴት` | confirm against the Grade 4–6 textbook |
| digit | `አሃዝ` | confirm singular/plural usage |
| multiplication | `ማባዛት` | common form; confirm register |
| negative numbers | `አሉታዊ ቁጥሮች` | confirm the school phrase for `-3` |
| fraction | `ክፍልፋይ` / `ክፍልፋዮች` | confirm numerator/denominator wording in the prose |
| factors, multiples, primes | `አካፋዮች`, `ብዜቶች`, `ዋና ቁጥሮች` | machine draft; confirm the preferred textbook words |
| decimal | `የአስርዮሽ ቁጥሮች` | confirm the decimal-point wording |
| percentage | `መቶኛ` | confirm how `%` is read aloud |
| order of operations | `የሥሌት ቅደም ተከተል` | check whether pupils use BODMAS in English |
| index / power | `ኢንዴክስ` / `ኃይል` | **uncertain:** confirm school term for index, power and base |
| algebra, expression | `አልጀብራ`, `አገላለጽ` | confirm expression/term/coefficient wording |
| linear equation | `መስመራዊ እኩልታ` | confirm preferred phrase |
| coordinates | `መጋጠሚያዎች` | confirm origin, axes and quadrant words |
| straight line, gradient | `ቀጥታ መስመር`, `ቅልጥፍና` | **uncertain:** confirm gradient and intercept words |
| quadratic | `ኳድራቲክ` | confirm whether a descriptive Amharic phrase is preferred |
| discriminant / turning point | `ልዩነት` / `የትርጉም ነጥብ` | **uncertain:** machine choices need checking |
| surd | `ሱርድ` | no settled term found; confirm loanword or local phrase |
| completing the square | `ካሬውን ማሟላት` | confirm method name |
| electric circuit | `የኤሌክትሪክ ዑደት` | confirm; machine text also uses borrowings for voltage/resistance |
| mole, molar mass | `ሞል`, `የሞል ብዛት` | `mol` kept as the international unit; confirm prose around it |
| stoichiometry | `ስቶይኪዮሜትሪ` | loanword explained in words; confirm |
| exothermic / endothermic | prose around heat loss/gain; `ኤንዶተርሚክ` appears as a loanword | machine wording is uneven — teacher must fix |
| activation energy | machine wording | **uncertain:** confirm term |
| cell | `ሕዋስ` / `ሕዋሳት` | confirm school term |
| chloroplast, mitochondrion | `ክሎሮፕላስት`, `ማይቶኮንድሪያ` | loanwords kept; confirm local usage |
| photosynthesis | `ፎቶሲንቴሲስ` | loanword explained; confirm preferred term |
| glucose, oxygen, carbon dioxide | `ግሉኮስ`, `ኦክስጅን`, `ካርቦን ዳይኦክሳይድ` | confirm spelling |
| stomata, xylem, chlorophyll | `ስቶማታ`, `ዚሌም`, `ክሎሮፊል` | matching/figure labels; confirm |

## Questions for the native Amharic teacher reviewer

1. **Maths and science term choices:** which school terms should replace the
   provisional machine choices for index/power/base, gradient/intercept,
   discriminant/turning point, surd, exothermic/endothermic, activation energy,
   mole/molar mass and stoichiometry? Should lessons use the Grade 5–6 Amharic
   textbook terms, common loanwords, or a descriptive phrase?
2. **Ethiopic script and numerals:** is Ethiopic script with Western digits
   `0-9` the right classroom convention for these lessons? Should any heading,
   date or figure label also show Ethiopic numerals (`፩`, `፪`, `፲`), and are the
   Ethiopic punctuation marks (`።`, `፣`, `፤`) used correctly?
3. **Register at the board:** is the register plain enough for an Amharic-medium
   teacher? Mark every sentence that is too close to English word order or that
   uses the wrong mathematical verb. Should the draft address the learner as
   `እርስዎ`, `አንተ`/`አንቺ` or use imperatives throughout?
4. **English terms in brackets:** where does an English term in brackets help
   (for example `ኢንዴክስ (index)`, `ሱርድ (surd)`, `ሞል (mol)`), and where does it
   hurt reading? The draft currently keeps Latin symbols and many science
   loanwords; it does not yet add brackets consistently.
5. **Figures and labels:** do the Amharic figure captions and labels read
   naturally in class, and do long Ethiopic words wrap cleanly at 320 px?
6. **Audio:** the clips are synthesised with Meta MMS-TTS
   `facebook/mms-tts-amh` (CC-BY-NC 4.0) and are **unplayed by a human**.
   A reviewer should listen before classroom use and check pronunciation of
   terms, numbers and Latin symbols, including the captions where MMS-TTS drops
   digits or symbols.


## Taught edition, audio, figures and wording notes (18 December 2026)

- **Taught paths:** all 24 Amharic lessons now carry a full question-first taught path (`lib/lessons/authored/am/taught-01.ts` … `taught-12.ts`, wired by `applyAmharicTaughtPath`). Each section has a try-it question with four choices, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap.
- **Taught-path terms added for the native teacher to confirm:** `ምርት`, `ቅንፍ`, `መሠረት`, `ከግራ ወደ ቀኝ`, `መደመር`, `መረጃ ጠቋሚ`, `ጠቀሜታ ጠቋሚ`, `መከፋፈል`, `ግብረመልስ`, `የከፊል መረጃ ጠቋሚ`, `ካሬ ሥር`, `ኩብ ሥር`, `ያልታወቀ`, `ተለዋዋጭ`, `ቃላት`, `ተመሳሳይ ቃላት`, `ቋሚ`, `ማስፋፋት`, `የቦታ ሞዴል`, `መተካት`, `የስርጭት ሕግ`, `ወደ ቅንፍ መመለስ`, `የሁለት ካሬዎች ልዩነት`, `ተቃራኒ ክወና`, `ጠቋሚ`, `መነሻ`, `ኳድራንት`, `ቅንጅት`, `አግድም መስመር`, `የመገናኛ ነጥብ`, `መቋረጫ`, `x-መቋረጫ`, `ትይዩ`, `በቀኝ አንግል የሚገናኙ`, `ሥር`, `ፓራቦላ`, `የዜሮ ምርት ንብረት`, `ካሬውን ማጠናቀቅ`, `ኢራሽናል ቁጥር`, `ፍጹም ካሬ`, `የምርት ደንብ`, `ተመሳሳይ ሱርዶች`, `ምክንያታዊ ማድረግ`, `ተጣማሪ ሱርድ`, `የካሬዎች ልዩነት`, `ሰንጠረዦች`, `ካሬውን ለማሟላት`, `የትርጉም ነጥቡ`, `የሲሜትሪ ዘንግ`, `ትንሹ እሴት`, `የአሁኑ`, `አምፔር`, `ኩሎም`, `የኃይል ልዩነት`, `ቮልት`, `ቮልትሜትር`, `ተቃውሞ`, `ኦም`, `የኦም ሕግ`, `ተከታታይ`, `የአቮጋድሮ ቋሚ`, `መጠን`, `ውህደት`, `ሚዛናዊ እኩልታ`, `የሞል ጥምርታ`, `ገዳቢ ንጥረ ነገር`, `አሃድ`, `የኋላ ስሌት`, `ሚዛናዊ የኬሚካል እኩልታ`, `ጥበቃ`, `ንዑስ ጽሑፍ`, `ገደብ የሚሰጥ ንጥረ ነገር`, `የአቮጋድሮ ቁጥር`, `ኤንታልፒ`, `ሙቀት የሚለቅ`, `የቦንድ ኢንታልፒ`, `ኤንዶርሚክ`, `ካሎሪሜትሪ`, `የተወሰነ የሙቀት አቅም`, `የንቃት ኃይል`, `ካታሊስት`, `ሸራሸራ`, `ሳይቶፕላዝም`, `ኦርጋኔል`, `ኑክሌይ`, `ሚቶኮንድሪያ`, `ሴል ግድግዳ`, `ሴሉሎዝ`, `ቫኪዩል`, `ልዩ ሴሎች`, `ቢኮንካቭ`, `ሄሞግሎቢን`, `ወለል`, `ልውውጥ`, `ግሉኮዝ`, `ገደብ ያለው ምክንያት`, `ኢንዛይም`, `የሙቀት መጠን`, `ትንፋሽ`, `ፍትሃዊ ሙከራ`, `የካርቦን ዳይኦክሳይድ`.
- **Figures:** 24 frame figures and 21 plan figures carry Amharic labels and captions matching the English, Hausa and Bengali geometry and numbers. The new figure words are listed with the taught terms above.
- **Audio:** the 530 clips under `public/audio/am/` are rendered with the existing Meta MMS-TTS voice `facebook/mms-tts-amh` (CC-BY-NC 4.0, non-commercial). The short notation-only clips were re-rendered with Amharic formula speech so they no longer read bare Latin symbols and digits. No clip was played aloud.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `መደበኛ ቅርጽ`
- `ኮፊሸንት`
- `ኤክስፖነት`
- `የአስርዮሽ ነጥብ`
- `ተራ ቁጥር`
- `የኢንዴክስ ህጎች`
- `የዐስር ኃይል`
- `ስታንዳርድ ፎርም`
- `የቁጥር መጠን ቅደም ተከተል`
- `ኤክስፖነንት`
- `ጉልህ አሃዞች`
- `አመጣጣኝነት`
- `የመፍትሔ ስብስብ`
- `ድንበር`
- `የአለመመጣጠን ምልክት መቀልበስ`
- `ነጸብራቅ`
- `አሉታዊ ቁጥር`
- `የተወሳሰበ ኢ-እኩልታ`
- `ክፍተት`
- `የሙሉ ቁጥር መፍትሄዎች`
- `ሙሉ ቁጥር`
- `በተመሳሳይ የሚፈቱ እኩልታዎች`
- `ገለልተኛ`
- `መፍትሄ`
- `ማስወገድ`
- `ብቻውን የሚቀመጥ ተለዋዋጭ`
- `ትይዩ መስመሮች`
- `እጅግ በጣም ብዙ መፍትሄዎች`
- `አንድ ላይ የሚገጥሙ (coincident)`
- `ቃል`
- `የጋራ ልዩነት`
- `የጋራ ሬሾ`
- `nth ቃል`
- `የጂኦሜትሪክ ቅደም ተከተል`
- `ባለአራት ቅደም ተከተል`
- `ሁለተኛ ልዩነት`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `መተካት`
- `ኳድራቲክ`
- `ሥሮቹ`
- `መጋጠሚያ`
- `ዲስክሪሚናንት`
- `ታንጀንት`
- `ተደጋጋሚ ስር`
- `ፋክተራይዝ ማድረግ`
- `ሥር`
- `ተደጋጋሚ ሥር`
- `ልዩነት`
- `መጋጠሚያ ነጥብ`


## Machine-draft key terms aligned for review (round 9, 23 December 2026)

These key terms were changed so the term appears as written in the taught paragraphs. No teaching prose changed.

- standard-form s2: `የአስርዮሽ ነጥብ` -> `የአስርዮሽ ነጥቡን`
- standard-form s3: `የዐስር ኃይል` -> `የዐስር ኃይሎችን`
- inequalities s1: `የመፍትሔ ስብስብ` -> `የመፍትሔ ስብስቡ`
- inequalities s1: `ድንበር` -> `ድንበሩ`
- inequalities s2: `የአለመመጣጠን ምልክት መቀልበስ` -> `የአለመመጣጠን ምልክቱን መቀልበስ`
- inequalities s3: `የተወሳሰበ ኢ-እኩልታ` -> `የተወሳሰቡ ኢ-እኩልታዎች`
- inequalities s4: `ገደብ` -> `የድንበር ቃላት`
- simultaneous s2: `ኮፊሸንት` -> `ኮፊሸንቶች`
- simultaneous s3: `ብቻውን የሚቀመጥ ተለዋዋጭ` -> `ብቻውን በአንድ ጎን እንዲቀመጥ`
- simultaneous s4: `አንድ ላይ የሚገጥሙ (coincident)` -> `ተመሳሳይ መስመሮችን`

## Machine-draft key terms added for review (functions, trig-ratios, trig-identity, circle-theorems, 23 December 2026)

These key terms are copied from the taught text of the four new machine-draft lessons. They still need a native teacher check.

- functions s1: `በ4ቱ ዙሪያ ያሉት ቅንፎች የተግባር ማስታወሻ ናቸው፡ ግቤቱን ምልክት ያደርጉታል እና ማባዛት ማለት አይደለም`, `በ4ቱ ዙሪያ ያሉት ቅንፎች የተግባር ማስታወሻ ናቸው፡ ግቤቱን ምልክት`, `ያው መተኪያ የሚሠራው ግብአቱ መግለጫ ሲሆን ነው`
- functions s2: `ማለት መጀመሪያ አድርግ f ማለት ነው፣ከዚያም ውጤቱን ወደ`, `የውስጥ ስራው`, `የውጪ ግቤት`, `ቅንብር በአጠቃላይ አይጓጓዝም`
- functions s3: `የተገላቢጦሹ ተግባር`, `ተገላቢጦሽ`, `ቅንብር`
- functions s4: `ጎራው`, `አንድ ተግባር የሚቀበለው የግብአት ስብስብ ነው; ክልሉ የሚሰጠው የውጤት ስብስብ ነው`, `ግብዓት ሁለት ውፅዓት እንዳለው ይጠይቃል፡ ሁለት ጊዜ የሚያቋርጥ ቀጥ ያለ መስመር ደንቡ ተግባር አይደለም ማለት ነው። የአግድም መስመር`, `አግድም መስመር ሁለት ጊዜ ከተሻገረ ሁለት ግብዓቶች ውፅዓት ይጋራሉ እና ተገላቢጦቹ አንዱን መምረጥ አይችሉም`
- functions s5: `መስመር ፈተናን ሲያልፍ ተግባር ሲሆን f(x) የሚለው ጽሁፍ ከአንድ የተለየ ቀመር ይልቅ ውጤቱን`, `በአምሳያ ውስጥ፣ ጎራው ብዙ ጊዜ ከአልጀብራ ጠባብ ነው`, `ክልሉ ከጎራው እና ከህጉ ይከተላል፡ ለf(x) = x²`, `የአንድ ለአንድ ተግባር በጎራው ላይ ተቃራኒ አለው`
- trig-ratios s1: `ተመሳሳይ አጣዳፊ አንግል ያላቸው ሁለት የቀኝ ትሪያንግሎች ተመሳሳይ ናቸው፡ አንደኛው የሌላኛው መስፋፋት ነው`, `hypotenuse`, `ተቃራኒው ጎን`, `ጎን የተመረጠውን ማዕዘን ይመለከታል እና አይነካውም. የተጠጋው ጎን አንግልን ይነካዋል ነገር ግን ሃይፖቴነስ አይደለም`, `ተመሳሳይ አጣዳፊ አንግል ያላቸው ሁለት የቀኝ ትሪያንግሎች ተመሳሳይ ናቸው፡ አንደኛው የሌላኛው መስፋፋት ነው`
- trig-ratios s2: `ሳይን ተቃራኒውን ጎን ከ hypotenuse ጋር ያወዳድራል፡ sin θ = ተቃራኒ`, `hypotenuse. ኮሳይን ከጎኑ ያለውን ጎን ከሃይፖቴኑዝ ጋር ያወዳድራል፡ cos`, `ታንጀንት ተቃራኒውን ከአጎራባች ጋር ያወዳድራል፡ ታን θ = ተቃራኒ/አጠገብ`, `SOH-CAH-TOA`
- trig-ratios s3: `እንደገና ከማስተካከል በፊት ቁጥሮችን መተካት ስህተቶችን ይደብቃል`, `የማይታወቀው`, `sin`, `cos`
- trig-ratios s4: `ካልሆነ, ሬሾው ቁጥር ይሰጣል እና የተገላቢጦሽ ተግባሩ ያንን ቁጥር ወደ አንግል ይለውጠዋል`, `sin⁻¹`, `ውጤቱ በ0° እና 90° መካከል ያለው አጣዳፊ አንግል መሆኑን ያረጋግጡ`, `ተገላቢጦሹ እንዲሁ ከግራዲየንት አንግልን ይመልሳል፡ 0.7 ቅልመት ያለው መስመር የታን`
- trig-ratios s5: `በዲግሪዎች`, `ራዲያን`, `የዲግሪ ሁነታን በዲግሪ እና በራዲያን ሁነታ`, `30 እንደ 30 ራዲያን ያነባል፣ ይህም ብዙ መዞሪያዎች ነው፣ እና ወደ -0.988 ገደማ ይመለሳል`
- trig-ratios s6: `ሃይፖቴኑዝ`, `ክልል ውጭ ያለው እሴት የጎን ሬሾ ሊሆን አይችልም። የአጣዳፊ አንግል ታንጀንት አወንታዊ እና ትልቅ የሚሆነው ተቃራኒው ጎን ሲረዝም ነው`, `ከሁለቱም እግሮች በላይ ይረዝማል፣ ስለዚህ የተሰላ ሃይፖቴኑዝ ከእግር አጭር ማለት ሬሾው ተገልብጧል ማለት ነው`, `አንድ ቁመት ርዝመት ነው፣ አንግል በዲግሪ ወይም ራዲያን ነው፣ እና ጥምርታ አሃድ የለውም`
- trig-identity s1: `የአንድ አሃድ ክበብ መሃሉ በመነሻው እና ራዲየስ ላይ`, `ይጀምሩ እና በተቃራኒ ሰዓት አቅጣጫ በ θ; የደረሱበት ነጥብ መጋጠሚያዎች አሉት (cos`, `በመጀመሪያው ኳድራንት ውስጥ ከቀኝ-triangle ሬሾዎች ጋር ይስማማሉ እና እንዲሁም ምንም የቀኝ ትሪያንግል የማይታይባቸው ማዕዘኖች`, `ታንጀንት`
- trig-identity s2: `ፓይታጎረስ x² + y² = 1² ይሰጣል, ስለዚህ cos²θ + sin²θ`, `መታወቂያው አጣዳፊ የሆኑትን ብቻ ሳይሆን ለእያንዳንዱ ማእዘን ይይዛል, ምክንያቱም ነጥቡ በእያንዳንዱ`, `መታወቂያው አጣዳፊ የሆኑትን ብቻ ሳይሆን ለእያንዳንዱ ማእዘን ይይዛል, ምክንያቱም ነጥቡ በእያንዳንዱ ሩብ በኩል`
- trig-identity s3: `ነው እንጂ አዲስ ህግ አይደለም; አገላለጽ ታንጀንት ከሳይን እና ኮሳይን ጋር ሲቀላቀል ለእያንዳንዱ ቃል ተመሳሳይ ንጥረ ነገሮችን ይሰጣል`, `ጥቅሱ እንዲሁ የታንጀንት ምልክትን ያብራራል-ሁለቱም በአንደኛው ኳድራንት ውስጥ ታን አዎንታዊ ያደርገዋል ። በሁለተኛው ውስጥ አዎንታዊ እና አሉታዊ ታን አሉታዊ ያደርገዋል; በሦስተኛው ውስጥ ሁለቱም አሉታዊ ታን አዎንታዊ`, `ስለዚህ ክፍልፋዩ ዜሮ መለያ አለው እና ታን 90 ° ያልተገለጸ ነው`, `ጥቅሱ እንዲሁ የታንጀንት ምልክትን ያብራራል-ሁለቱም በአንደኛው ኳድራንት ውስጥ ታን አዎንታዊ ያደርገዋል ። በሁለተኛው ውስጥ አዎንታዊ እና አሉታዊ ታን አሉታዊ ያደርገዋል; በሦስተኛው ውስጥ ሁለቱም አሉታዊ ታን አዎንታዊ`
- trig-identity s4: `ትክክለኛ ዋጋዎች`, `እኩል የሆነ ትሪያንግል`, `ክፍሉ ክበብ`, `በራዲያን`
- trig-identity s5: `ጊዜ`, `ስፋት`, `የሲን ግራፍ`, `የኮሳይን ግራፍ`, `የታንጀንት ግራፍ`
- trig-identity s6: `ማንነት የሚሠራው አንድን ሙሉ አገላለጽ በእኩልነት በመተካት ነው`, `ውሰድ (1 − sin²θ)/cos θ፡ የፒታጎራውያን ማንነት 1 - sin²θ = cos²θ ይሰጣል፣ ስለዚህ ክፍልፋዩ cos²θ`, `መሰረዝ የተለየ ነው`, `የመላው አሃዛዊ እና ተከፋይ ክፍልን መሰረዝ ይችላሉ ነገር ግን በሌላ ነገር ላይ የተጨመረ ቃል አይደለም`
- circle-theorems s1: `ቅስት የክበብ አካል ነው፣ እና አንድ ኮርድ በሁለቱ ጫፎች መካከል ያለው ቀጥተኛ መስመር ነው`, `ቅስት የክበብ አካል ነው፣ እና አንድ ኮርድ በሁለቱ ጫፎች መካከል ያለው ቀጥተኛ መስመር ነው`, `አንግል እጆቹ በዛኛው ቅስት ጫፍ በኩል ሲያልፉ ቅስትን ይገለብጣል`, `ዙሪያው`, `ክፍል`
- circle-theorems s2: `isosceles ትሪያንግል ሁለቱ የመሠረት ማዕዘኖች እኩል ናቸው፣ እና ሁለቱን የውጭ ማዕዘኖች መጨመር`, `የመሃል አንግል ከተሰጠ እና የጠርዙ አንግል ከተፈለገ ለሁለት ይከፍሉ: ∠AOB = 130 ° ይሰጣል ∠ACB = 65`, `እና OA፣ OB እና OC ራዲየስ ናቸው፣ ስለዚህ ርዝመታቸው እኩል ነው። የእያንዳንዱ የ isosceles`, `በተመሳሳይ ቅስት`
- circle-theorems s3: `ዲያሜትር`, `ቀጥ ያለ አንግል`, `በተመሳሳይ ክፍል`, `በተቃራኒ ክፍሎች ያሉት ማዕዘኖች ወደ 180 ° ይጨምራሉ እና እኩል አይደሉም፡ C እና D በተቃራኒ ቅስት ላይ ካሉ አራት ማዕዘን ACBD ዑደት ነው`, `በተቃራኒ ክፍሎች ያሉት ማዕዘኖች ወደ 180 ° ይጨምራሉ እና እኩል አይደሉም፡ C እና D በተቃራኒ ቅስት ላይ ካሉ አራት ማዕዘን`
- circle-theorems s4: `ሳይክል አራት ማዕዘን ቅርጽ ያለው አራት ማዕዘኖች ያሉት ሲሆን ሁሉም በአንድ ክበብ ላይ ነው`, `ተቃራኒ ማዕዘኖች`, `ጥንድ`
- circle-theorems s5: `ታንጀንት በአንድ ነጥብ ላይ ክብ የሚነካ መስመር ነው, የመገናኛ ነጥብ ይባላል`, `ታንጀንት በአንድ ነጥብ ላይ ክብ የሚነካ መስመር ነው, የመገናኛ ነጥብ ይባላል`, `ቀጥ ያለ`, `ራዲየስ`
- circle-theorems s6: `ራዲየስ`, `ሁለት ራዲየስ ያለው ትሪያንግል isosceles ነው፡ OA እና OB ራዲየስ ከሆኑ፡ OA = OB`, `ሳይክል አራት ማዕዘን`, `ያድርጉ፣ የሚታወቁትን እና የማይታወቁ ማዕዘኖችን የሚያገናኘውን ቲዎሬም ይፃፉ፣ ቁጥሮቹን ያስገቡ፣ ይፍቱ እና ምክንያቱን ከመልሱ ጎን ይፃፉ`
