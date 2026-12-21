# Print phrase table — native check needed

Date: 2026-12-21

## Status

All 11 language tables are **machine drafts**. No native speaker has reviewed them.

- The tables hold 107 fixed phrases per language.
- They cover es, fr, pt (g1), ar, hi, bn (g2), sw, id, vi (g3), am, ha (g4).
- Until a native teacher signs off, treat every translated print page as unverified.
- Key names, object shape and English meaning were not changed.

## What was checked automatically

- Every language has exactly 107 keys, the same keys as Spanish.
- Every placeholder matches English: `{n}`, `{from}`, `{at}`, `{tol}`.
- No Latin letters inside Arabic, Hindi, Bengali or Amharic strings, apart from `stdout`, `x` and `PDF`.
- No empty strings.
- The table imports and type-checks.

## What was checked by the model

- Wrong meaning (for example "hint" rendered as "citation", "exit prompt" as "hint", "transfer" as "change").
- Unnatural or wordy wording and broken grammar.
- English left untranslated where a translation is expected.
- Mixed script and missing diacritics (Hausa `ɗ`).
- Consistency with `print-chrome.ts` for terms such as "exit ticket" and "answer key".

## Fixes made

### Spanish (es)
- `groupNote`: "ticket de salida" → "boleto de salida", to match the pupil sheet label.

### French (fr)
- `readOff`, `readFrom`: "à la partie ({from})" → "dans la partie ({from})".
- `prepBoard`: "Aucun appareil élève, projecteur ou laboratoire n'est supposé." → "On ne suppose ni appareil pour les élèves, ni projecteur, ni laboratoire."
- `groupTaskDefault1`: "avec vos mots" → "dans vos propres mots".
- `groupNote`: "question de sortie" → "ticket de sortie", to match the pupil sheet label.
- `ctx_shared-devices_routine`: "Mettez la réponse d'accord" → "Mettez-vous d'accord sur la réponse".

### Portuguese (pt)
- `groupNote`: "ingresso de saída" → "bilhete de saída" (the old text said "entrance of exit").

### Arabic (ar)
- `groupTaskDefault1`: "بأسلوبك" (in your style) → "بكلماتك" (in your words).
- `groupNote`: "بطاقة الخروج" → "تذكرة الخروج", to match the pupil sheet label.
- `ctx_individual-devices_routine`: "ثم يتزاوجون" → "ثم يعملون في أزواج" (pupils work in pairs).

### Hindi (hi)
- `readOff`: "आपके खींचे ग्राफ़" → "खींचे गए अपने ग्राफ़" (broken compound).
- `prepBoard`: "मान ली नहीं गई है" → "माने नहीं गए हैं" (agreement with the list).
- `groupTaskDefault1`: "हल किया उदाहरण" → "हल किया गया उदाहरण" (missing participle).
- `stdout`: "मानक परिणाम" (standard result) → "मानक आउटपुट" (standard output).
- `ctx_no-student-devices_assumption0`: "विद्यार्थी खाता ... नहीं चाहिए" → "विद्यार्थी के खाते ... की ज़रूरत नहीं है".
- `ctx_multilingual_routine`: "दोनों दिखाई देते रखता है" → "दोनों दिखाई देते रहने देता है" (broken verb).

### Bengali (bn)
- `stdout`: "প্রমিত ফলাফল" (standard result) → "প্রমিত আউটপুট" (standard output).
- `groupNote`: "প্রস্থান পত্র" → "প্রস্থান টিকিট", to match the pupil sheet label.
- `typeActivity`: "কর্মকাণ্ড" (exploit) → "কার্যক্রম" (activity).
- `typeOfflinePack`: "ইন্টারনেটবিহীন সঞ্চয়" (savings) → "অফলাইন প্যাক".
- `ctx_shared-devices_routine`: "জোরে উত্তর একমত হন" → "জোরে উত্তরটি নিয়ে একমত হন" (missing connector).

### Swahili (sw)
- `checksPrefix`: "Vipimo:" (measurements) → "Ukaguzi:" (checks).
- `boardKeepTerm`: "muhula" (semester) → "istilahi" (term).
- `seqDetailExit`: "kidokezo cha kuondoka" (departure hint) → "swali la kutoka" (exit question).
- `groupNote`: "tikiti ya kuondoka" → "tikiti la kutoka", to match the pupil sheet label and noun class.

### Indonesian (id)
- `workingPrefix`: "Pekerjaan:" (job) → "Pengerjaan:" (working).
- `seqDetailExit`: "dorongan keluar" (exit push) → "pertanyaan keluar" (exit question).
- `ctx_limited-materials_routine`: "satu membaca dorongan" → "satu membaca soal" (prompt, not push).

### Vietnamese (vi)
- No clear error found. No change made.

### Amharic (am)
- `boardKeepTerm`: removed "በደረሰኝ" (receipt), now "በሙሉው ትምህርት" (in the whole lesson).
- `groupNote`: "ለመክፈል" (to pay) → "ለመከፋፈል" (to divide into groups).
- Group size fixed in four strings. "ከአራት እስከ ስድስት ቡድኖች" (four to six groups) now reads "groups with four to six members". Same fix in `ctx_shared-devices_routine`, `ctx_large-class_routine` and `ctx_limited-materials_routine`.
- `ctx_multilingual_routine`: "የፈተና ቃል ይታይ" (broken verb) → "በእይታ ላይ ያቆያል" (keeps visible).
- `ctx_multilingual_evidenceNote`: "አይመስልም" (does not look like) → "አለው አይልም" (does not claim).
- `ctx_limited-materials_routine`: "መሣሪያ የተጠቀሙ አይመስሉ" → "አትመስሉ" (do not pretend).
- `ctx_individual-devices_evidenceNote`: "መጠን የመልሶች መጠን ነው" (amount is the amount) → "መጠኑ የመልሶች መለኪያ ነው" (the rate measures answers).

### Hausa (ha)
- Imperative fixed in five strings: "Bugawa takardar ..." → "Buga takardar ..." (`prepPrint` twice, three evidence notes, one more evidence note in lower case).
- `prepBoard`, `ctx_limited-materials_summary`: "dakin gwaji" → "ɗakin gwaji" (missing `ɗ`).
- Group size fixed in four strings: "Ƙungiyoyin hudu zuwa shida" (four to six groups) → "Ƙungiyoyin mutum huɗu zuwa shida". Same fix in the shared-device, large-class and limited-materials routines. `hudu` → `huɗu`.
- `seqDetailExplain`: "kowane sakin jiki" (body relaxation) → "kowane sakin layi" (paragraph).
- `groupNote`: "rukunan" (corners) → "ƙungiyoyin" (groups) and "zaɓar rukuni" → "zaɓar ƙungiya".
- `seqDetailAssessment`: rewrote the garbled clause. Now "Amsar ƙungiya ko amsar baki da aka ɗauka samfuri ra'ayi ne, ba shaidar ƙwarewar mutum ɗaya ba."
- `groupCheck4`, `exitWhyDefault`: "canzawa" (change) → "canja wuri" (transfer).
- `typeLesson`: "Dari" (hundred/granary) → "Darasi" (lesson).
- `typeOfflinePack`: "Fakiti na babu intanet" → "Fakiti maras intanet".

## Entries a native teacher must confirm

These were left unchanged because they are uncertain or because a decision affects several files.

### All languages
- `stdout`: ar, hi, bn and am translate it. es, fr, pt, sw, id and vi keep "stdout". One policy is needed.
- "Shoulder partners" is a literal calque in es, ar, hi, bn, sw, am and ha.
- "Simulation" is rendered as "interactive model" in es, fr and pt.

### Spanish
- `readOff`: "para x = {at}" — "en x" may be better.
- `workingPrefix` "Procedimiento:" for "Working:".
- `typeSimulation` "Modelo interactivo".
- `ctx_individual-devices_evidenceNote`: "Una tasa mide respuestas".

### French
- `answerLetterHeading` "Lettre de réponse" — may read as "reply letter".
- `seqDetailPrior`: "réenseignez" is not standard French.
- `workingPrefix` "Calcul :" for "Working:".
- `typeOfflinePack` "Paquet hors ligne".
- Lower-case `titleGuide` and `titleKey` — confirm print style.

### Portuguese
- `seqDetailPrior`: "Pegue três respostas" is informal; "Recolha" may be better.
- `ctx_large-class_routine`: "Peça mãos levantadas".
- `seqDetailAssessment`: "retorno formativo" vs "feedback formativo".
- `typeOfflinePack` "Pacote off-line".

### Arabic
- `workingPrefix` "الحل:" (solution) for "Working:".
- `readFrom`: "بهامش ±{tol}" for "within ±".
- Evidence notes say "المتعلمين" while the rest says "التلاميذ". Pick one.
- `stdout` "الخرج القياسي".

### Hindi
- `gridAria`, `onGrid`: "जाल" can read as "net/trap". "ग्रिड" may be clearer.
- `answerLetterHeading` "उत्तर अक्षर".
- `typeOfflinePack` "बिना इंटरनेट संग्रह".
- `seqDetailPrior`: "पूर्व-जानकारी" vs "पूर्वज्ञान".
- `ctx_limited-materials_routine`: "उपकरण उपयोग का झूठ कभी न बोलिए".
- "प्रभुत्व" for mastery; "दक्षता" may be preferred.

### Bengali
- `wordBankPrefix` "শব্দসমূহ" says "words", not "word bank".
- `gridAria`, `onGrid`: "জাল" can read as "net/trap".
- `answerLetterHeading` "উত্তর অক্ষর".
- `typeDiagram` "চিত্রলেখ" reads as "graph".
- `typeCurriculumSource` "পাঠ্যক্রম উৎস" word order.
- `seqDetailAssessment`: "গঠনমূলক প্রতিক্রিয়া" for formative feedback.

### Swahili
- `unitPrefix` "Kipimo:" (measurement) for "Unit:".
- `workingPrefix` "Ufumbuzi:" (solution) for "Working:".
- "maoni ya malezi" for formative feedback (three strings).
- `typeReading` "Kusoma" is a verb; "Usomaji" may be better.
- `authGuideBody`: "ili usitolewe" noun-class agreement.

### Indonesian
- `gapWord` "Celah" vs "Rumpang" (used in print-chrome).
- `ctx_individual-devices_evidenceNote`: "Tingkat" for "rate".
- "tidak familiar" is an English loan; "tidak dikenal" may be better.
- `ctx_shared-devices_routine`: "Sepakati jawaban dengan suara".

### Vietnamese
- `answerLetterHeading` "Chữ cái trả lời".
- `boardKeepTerm`: "Giữ ... hiển thị" grammar.
- `groupNote` uses "phiếu ra lớp" but print-chrome uses "Thẻ ra lớp".
- `typeTutorial` "Hướng dẫn" is the same word as "guide".

### Amharic
- `evidencePrefix`: "ይህን በዚህ ያሳያሉ" reads "this by this".
- "Pupil worksheet" is "ማስታወሻ ወረቀት" (note paper) here and in print-chrome. A repo-wide decision is needed.
- "ጠቃሚ ፍንጭ" (useful hint) appears where English says only "the hint" (four strings).
- "የቅርጽ አስተያየት" for formative feedback (three strings).
- `ctx_individual-devices_routine`: "በጥንድ ተደልዝው".
- `typeTutorial` "አስተማሪ ማስተማሪያ".
- `stdout` "መውጫ".
- `ctx_large-class_routine`: "ይመርምራል" for "samples".
- `publisherHeading` "አሳታሚ" vs "አሳታሚና መብቶች".

### Hausa
- "hint" is "ambato" (citation) in five strings and in print-chrome. Confirm the term.
- `unitPrefix` "Naúri" — confirm spelling and tone marks.
- `typePractice` "Aiki" and `typeActivity` "Ayyuka" both use the same root.
- `typeArticle` "Labari" (news/story) vs "Maƙala".
- `gridAria` "Filin jadawali babu komai".
- `evidencePrefix` "Za ka nuna wannan ta:".
- `typeOfflinePack` "Fakiti maras intanet" — confirm agreement.
- Rewritten `seqDetailAssessment` and `seqDetailExplain` need a read-through.

## Next step

Give this file and the four phrase files to one native teacher per language. Ask them to correct in place and mark each entry reviewed. Then update the "machine draft" comments at the top of each phrase file.
