# Hausa (ha) lesson sources and terminology

Batch 49, 16 December 2026. Status: **draft awaiting a native Hausa teacher check**.
No reviewer has signed off these lessons. This file records the sources checked for
the Hausa wording and the choices that a teacher should confirm.

## Register and script

- **Register:** plain Nigerian school Hausa at the level of a Hausa-medium teacher at
  the board: short sentences, everyday examples, and the technical Hausa term followed
  by a short explanation. Where no settled school term was found, the lesson uses a
  plain descriptive phrase and gives the common English term in brackets once. The
  lesson does not mix English sentences into Hausa prose.
- **Script and spelling:** standard Hausa boko with the hooked letters `ɓ`, `ɗ`, `ƙ`
  and `ƴ` (for example `ɓangare`, `ɗebewa`, `ƙari`, `ƴa'ya'ya`), and `'y` for the
  glottalised y (for example `'yanci`, `'yan makaranta`). We follow standard Nigerian
  Hausa orthography (Kano Standard Hausa), as used in Federal Ministry of Education
  Hausa-medium materials. **Tone and vowel-length marks are not written in these
  science and maths lessons**, because the FME Hausa-medium primary books consulted
  write ordinary boko without them. A reviewer should say if their school wants tone
  or length marks written.
- **Dialect:** Kano Standard Hausa. The audio model is calibrated to Kano Standard
  Hausa and does not model Sokoto or Gobirawa pronunciation.
- **Digits and formulae:** prose numerals use Western digits `0-9` so printed formulae
  and figures match the English source and Hausa school maths books. Mathematical
  notation, formulae, variable names, Latin chemical symbols and subscripts stay
  left-to-right and unchanged from the English lesson, so `H₂O`, `2x + 3 = 11`,
  `(a + b)²` and `√2` are not transliterated.
- **Figures:** every lesson has one drawn figure. Figure geometry and numbers are the
  same as the English lesson, with Hausa captions and labels. Hooked letters have
  descenders (`ɓ`, `ɗ`, `ƙ`, `ƴ`) and Hausa words can be long; the stylesheet adds
  Hausa line-height and wrapping rules at narrow widths so they do not clip at 320 px.
- **No learning-gain claim:** these are draft lessons. No learner testing or teacher
  review has been completed, so this batch makes no claim of learning gain.
- **Audio licence and voice:** offline audio is rendered with the community Piper/VITS
  Hausa model `adab-tech/murya-piper-hausa-tts` on Hugging Face
  (https://huggingface.co/adab-tech/murya-piper-hausa-tts), speaker `F2` (id 0), trained
  on the WAXAL Hausa corpus. The model weights are **CC BY-NC-SA 4.0** (non-commercial
  use with attribution and share-alike); attribution: Adamu Danjuma Abubakar, *Murya:
  Multi-Speaker Offline-Capable Hausa Neural Speech Synthesis*, 2026. No human has heard
  these audio files; the checks are numbers only.

## Sources checked

The links below were checked on 16 December 2026. Some Nigerian curriculum PDFs are
print-only or behind JavaScript listings; where a source could not be opened, the term
is marked as unverified and is listed as a question for the teacher.

- **Federal Ministry of Education (Nigeria), INSPIRE Hausa-medium primary mathematics,
  Aji 1 teacher's guide and pupil book** — attested terms: `lambobi` (numbers),
  `ƙirge`/`ƙidaya`, `sifili`, `tarawa`, `ɗebewa`, `layin lambobi`, `rabi`, `rubu'i`,
  `ɓangarori`, `murabba'i`, `da'ira`, `siffa`, `fasalin lissafi`, `awo`.
  https://inspire.education.gov.ng/pdf/57 and https://inspire.education.gov.ng/pdf/56
- **NERDC, Language Development Services** — record of Hausa/Igbo/Yoruba primary
  science and mathematics glossaries and the 2024/25 NERDC STEM vocabulary project.
  The term lists themselves are print/office documents and were not available online.
  https://nerdc.gov.ng/content_manager/ld.html and
  https://leadership.ng/examining-nerdcs-push-to-translate-science-into-local-languages
- **Federal Ministry of Education / National Language Centre, *A Vocabulary of Primary
  Science and Mathematics in Nine Nigerian Languages* (1981/1987)** — cited as the
  historical Hausa science/maths glossary; print only.
- **Mikailu Maigari Kashimbila, *Kemestare: An Introductory Chemistry Text in Hausa
  Language* (Kano, 2006), review on Aminiya** — attested chemistry usage: `molakul`,
  `lambar Avogadro`, `aune-aune`, `lantarori`, `daidaita jumlolin kimiyya`; the unit
  `mol` is kept as the international unit rather than coined.
  https://aminiya.ng/nazarin-littafin-kemestare-an-introductory-chemistry-tedt-in-hausa-language
- **Bakandamiya Hausa science pages** — `ƙwayar halitta` (cell) and `katangar ƙwayar
  halitta` (cell wall); chemistry paraphrases keep `mole` and describe stoichiometry in
  words. https://bakandamiya.com/kwayar-halitta and https://bakandamiya.com/ilimin-sinadarai
- **Hausa Wikipedia** — `Algebra` (masu canji, maganganun lissafi), `Canjin makamashi`,
  `Photosynthesis` (keeps the English headword and explains with `makamashin haske`,
  `kuzarin sinadari`). Community translations are usage evidence, not authority.
  https://ha.wikipedia.org/wiki/Algebra, https://ha.wikipedia.org/wiki/Canjin_makamashi,
  https://ha.wikipedia.org/wiki/Photosynthesis
- **Kamus.com.ng** — plain Hausa paraphrase of photosynthesis:
  https://kamus.com.ng/photosynthesis.html
- **Robinson, *Dictionary of the Hausa Language* (1913/1914) and Bargery's dictionary
  (excerpts)** — `gangara` (slope/incline), `juzu'i`/older `tusu'i` (fraction),
  `ma'auni` (balance). https://archive.org/download/dictionaryofhaus01robiuoft/dictionaryofhaus01robiuoft.pdf
- **OpenTran English–Hausa dictionary** — dictionary-level building blocks such as
  `juzu'i`, `daidaito`, `tantanin halitta`, `kewaye`, `lantarki`.
  https://admin.opentran.net/pdf/upload/en-ha.pdf
- **Usman, Wushishi, Gambari & Olayinka (2017), ATBU *JOTE* 5(2)** — Hausa geometry
  teaching terms (`kusurwa`, `kusur-uku`) and the finding that many Hausa maths terms
  are still contested. http://irepo.futminna.edu.ng:8080/jspui/bitstream/123456789/14765/1/75.%20Effect%20of%20Developed%20Web-Based%20Instructional%20Package%20in%20Hausa%20Language%20on%20academic%20Achievement.pdf
- **Mariam (2025), ABU *Zajola*** — argues that most English-to-Hausa science
  translation in Nigeria is paraphrase and ad hoc term creation, not settled
  terminology. https://journals.abu.edu.ng/index.php/zajola/article/download/87/45/228
- **Not available:** the print books *Mathematics A Harshen Hausa* (SS1/SS2),
  Hambali (1992) *Hausa Scientific and Technical Words*, the NERDC nine-language
  glossary and the BUK *Ƙamusun Hausa* full text could not be queried online. Terms
  that probably appear there are marked uncertain below.

## Preferred terms used in the lessons

These are the terms the 24 lessons use consistently. Where a term is a plain
description rather than an attested school term, the teacher question says so.

| English | Preferred Hausa in these lessons | Note / other forms |
| --- | --- | --- |
| number, digit | `lamba`, `lambobi`; single digit `lamba ɗaya` | attested (`lambobi`) |
| place value | `darajar wuri` | plain description; `matsayin lamba` is also used locally — confirm |
| addition / subtract | `tarawa` / `ɗebewa`; verbs `ƙara` / `debe` | attested FME |
| multiplication / division | `ninkawa` / `rabawa`; verbs `ninka` / `raba` | `rarrabawa` also possible |
| equal / equation | `daidai` / `daidaito` | dictionary-attested |
| fraction, numerator, denominator | `juzu'i`, `lambar sama`, `lambar ƙasa` | `juzu'i` attested; the top/bottom phrases are plain descriptions |
| equivalent fraction | `juzu'i masu daidaito` | plain description |
| mixed number | `adadi gauraye` | plain description |
| reciprocal | `juzu'in juyawa` | plain description; English `reciprocal` in brackets once |
| decimal | `adadi na goma`, decimal point `digo` | uncertain — confirm local term |
| percentage / percent | `kashi` / `kashi cikin ɗari` | `kashi` attested as portion/percent |
| order of operations | `tsarin ayyukan lissafi` | keeps `BODMAS` in brackets once |
| index / base | `maɗaukaki` / `tushe` | **unverified maths term**; explained in words, English `index`/`power` in brackets once |
| algebra, expression, variable | `aljebra`, `maganganun aljebra`, `mai canji` (pl. `masu canji`) | usage in Hausa Wikipedia; confirm school form |
| term, coefficient | `ɓangare` (pl. `ɓangarori`), `lambar da ke ninka mai canji` | plain descriptions |
| expand / factorise | `faɗaɗa` / `saka a cikin baka` | plain descriptions |
| linear equation | `daidaiton layi` | plain description |
| coordinates, origin | `wuraren daidaitawa (x, y)`, `mafari` | plain descriptions; uncertain |
| straight line, gradient, intercept | `layi madaidaici`, `gangara`, `yankewa` | `gangara` attested as slope; `yankewa` is a plain description |
| quadratic equation | `daidaiton murabba'i` | plain description; `daidaiton digiri na biyu` also explained |
| discriminant / turning point | `mai rarrabewa` / `wurin juyawa` | plain descriptions; uncertain |
| surd, rationalise, conjugate | `surd`, `kawar da surd a ƙasa`, `surd masu alaƙa` | no attested Hausa term found; English loanword kept, explained in words |
| completing the square | `cika murabba'i` | plain description; `murabba'i` attested |
| electric circuit | `da'irar lantarki` | calque; no curriculum source found — confirm |
| current / voltage / resistance | `gudanarwar lantarki` / `ƙarfin lantarki` / `tsayin daka` | plain descriptions; English in brackets once |
| series / parallel | `haɗin jeri` / `haɗin rassa` | plain descriptions |
| mole / molar mass | `mol` / `nauyin mol` | `mol` kept; see Kashimbila |
| limiting reactant | `sinadarin da ya fara ƙarewa` | plain description; English in brackets once |
| reactant / product | `sinadaran da ke shiga` / `samfur` | plain descriptions |
| stoichiometry | `lissafin adadi na sinadari (stoichiometry)` | English loanword explained |
| energy, exothermic, endothermic | `makamashi`, `mai fitar da zafi`, `mai shan zafi` | `makamashi` attested; the two descriptions are plain |
| cell, cell wall, cell membrane | `ƙwayar halitta`, `katangar ƙwayar halitta`, `fatun ƙwayar halitta` | `ƙwayar halitta` attested; `tantanin halitta` also used — confirm |
| cytoplasm, nucleus, mitochondrion, chloroplast, vacuole | `ruwan ƙwayar halitta`, `nucleus`, `mitochondria`, `chloroplast`, `wurin ajiya (vacuole)` | English scientific names kept with a Hausa explanation; confirm local usage |
| photosynthesis | `photosynthesis (gina abinci da haske)` | no single agreed Hausa term found; English loanword explained |
| chlorophyll, stomata | `chlorophyll`, `ramukan iska (stomata)` | loanwords explained in words |

## Questions for the native Hausa teacher reviewer

1. Which term should be preferred for **place value** (`darajar wuri` vs
   `matsayin lamba`), **decimal** (`adadi na goma` vs another local form),
   **index/power** (`maɗaukaki` vs an English loanword or another form), and
   **coordinates** (`wuraren daidaitawa`)?
2. Should the lessons write tone marks and vowel-length marks (for example `à`, `ā`),
   or is plain boko with `ɓ ɗ ƙ ƴ 'y` the correct school convention? We used plain boko.
3. Please confirm or replace these terms and loanwords: `maɓallan lamba` (factors),
   `ninkin lamba` (multiples), `lambobin farko` (prime numbers), `surd` and
   `surd masu alaƙa` (conjugate surds), `mai rarrabewa` (discriminant),
   `wurin juyawa` (turning point), `da'irar lantarki` (electric circuit),
   `haɗin jeri` / `haɗin rassa` (series/parallel), `sinadarin da ya fara ƙarewa`
   (limiting reactant), `ƙwayar halitta` vs `tantanin halitta` (cell), and the
   explained loanword `photosynthesis`.
4. Do the Hausa figure captions and labels read naturally in class, and do the hooked
   letters and long words remain clear at 320 px?
5. Is the register plain enough for a Hausa-medium teacher at the board, and are any
   sentences too close to English word order? Should the English term in brackets be
   kept on first use for science terms, or removed?

## Taught edition, audio, figures and wording notes (18 December 2026)

- **Taught paths:** all 24 Hausa lessons now carry a full question-first taught path (`lib/lessons/authored/ha/taught-01.ts` … `taught-12.ts`, wired by `applyHausaTaughtPath`). The taught wording uses the school Hausa terms in this file and in `reports/HAUSA_REVIEW.md`; each section has a try-it question with four choices, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap.
- **Taught-path key terms recorded for the native teacher to confirm:** `HCF`, `LCM`, `V = I R`, `abin da ba a sani ba`, `adadi`, `adadi gauraye`, `adadi na goma`, `adadi na goma mai maimaitawa`, `aikin juyawa`, `ampere`, `an keɓe su`, `baka`, `bambancin murabba'i biyu`, `bambancin ƙarfin lantarki`, `biconcave`, `calorimetry`, `canji mai ninka`, `catalyst`, `cellulose`, `chlorophyll`, `chloroplast`, `cika murabba'i`, `cikakken murabba'i`, `cikin ɗari`, `coefficient`, `coulomb`, `daidaitaccen lissafin sinadari`, `daidaitawa`, `daidaito`, `daidaito na layi`, `daidaiton murabba'i`, `darajar wuri`, `digon goma`, `dokar sifili a ninkawa`, `enthalpy`, `enthalpy na haɗi`, `enzyme`, `fatu`, `faɗaɗa`, `faɗaɗawa`, `firfirin waje`, `gangara`, `gida`, `ginshiƙai`, `ginshiƙi`, `girma`, `glucose`, `goma`, `gudanarwar lantarki`, `gwaji mai adalci`, `haemoglobin`, `hanyar jadawali`, `haɗin jeri`, `haɗin rassa`, `jerin gida`, `juyawa`, `juzu'i`, `juzu'i da ya fi ɗaya`, `juzu'i daidai`, `juzu'i mai daidaito`, `juzu'i mai ƙarewa`, `juzu'i mara kyau`, `juzu'i na rukuni`, `juzu'in juyawa`, `ka'idar rarrabawa`, `kashi`, `kashi ɗaya cikin goma`, `katangar ƙwayar halitta`, `kawar da surd daga ƙasa`, `kewaye`, `kimantawa`, `kiyayewa`, `koli`, `kusurwa`, `kwata`, `lalacewa`, `lamba`, `lamba mara kyau`, `lamba maras canji`, `lamba maras x`, `lambar Avogadro`, `lambar farko`, `lambar haɗe`, `lambar maras daidaito da juzu'i`, `lambar sama`, `lambar ƙasa`, `lambar ƙasa ɗaya`, `lambobin farko`, `layi madaidaici`, `layin daidaitawa`, `layin kwance`, `layin lambobi`, `layin tsakiyar siffa`, `layin tsaye`, `mafari`, `magana`, `maganganun aljebra`, `mai canji`, `mai fitar da zafi`, `mai iyakancewa`, `mai ninka`, `mai rarrabewa`, `mai riƙe wuri`, `mai shan zafi`, `maida hankali`, `makamashin fara aiki`, `mara kyau`, `masu kama da juna`, `maɓallan lamba`, `maɓalli`, `maɓallin lamba`, `maɓallin lamba na kowa`, `maɓallin murabba'i`, `maɗaukaki`, `mitochondria`, `mol`, `murabba'i`, `musayar abu`, `nauyin mol`, `nauyin tsari na dangi`, `ninkawa`, `ninkin giciye`, `ninkin lamba`, `nucleus`, `numfashi`, `ohm`, `organelle`, `parabola`, `photosynthesis`, `rabawa`, `raka'a`, `rarrabawar lambobin farko`, `ruwan ƙwayar halitta`, `saka a cikin baka`, `samfur`, `samfur ɗaya`, `samfurin yanki`, `samfurin ɓangare`, `sauƙaƙawa`, `shugabanci`, `sifili a ƙarshe`, `sinadarin da ya fara ƙarewa`, `subscript`, `substitution`, `surd`, `surd mai alaƙa`, `surd masu kama`, `tarawa`, `tsarin ayyukan lissafi`, `tsayayyen lamba`, `tsayin daka`, `tushe`, `tushen kubu`, `tushen murabba'i`, `volt`, `voltmeter`, `wuraren goma`, `wuri`, `wurin ajiya`, `wurin daidaitawa`, `wurin haɗuwa`, `wurin juyawa`, `yankewa`, `yankewar x`, `yankewar y`, `ƙaramin ninkin lamba na kowa`, `ƙarfin ɗaukar zafi na musamman`, `ɓangare`, `ɓangarori masu kama`, `ɗauka`, `ɗebewa`, `ɗiga biyu daidai`, `ΔH`.
- **Figures:** 24 frame figures and 21 plan figures carry Hausa labels and captions that match the English, Hindi and Bengali geometry and numbers. The new figure words are listed with the taught terms above.
- **Audio:** the 530 clips under `public/audio/ha/` are rendered with the existing community piper model `adab-tech/murya-piper-hausa-tts` (speaker F2, CC BY-NC-SA 4.0) and the existing `scripts/render-hausa-audio.mjs`; no clip was played aloud. The model licence is non-commercial; check it before any commercial use.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `tsarin lissafi na asali (standard form)`
- `lambar da ke ninka mai canji (coefficient)`
- `maɗaukaki (exponent)`
- `lamba ta yau da kullun`
- `dokokin maɗaukaki (index laws)`
- `maɗaukakin goma (power of ten)`
- `tsarin standard form`
- `ma'aunin girma`
- `lambobi masu muhimmanci`
- `rashin daidaito`
- `jerin amsoshi`
- `juya rashin daidaito`
- `rashin daidaito mai haɗuwa`
- `tazara`
- `lambobin da ke magance matsalar`
- `sharadi`
- `lamba gaba ɗaya`
- `daidaitoci masu tafiya tare (simultaneous equations)`
- `masu 'yanci (independent)`
- `magani (solution)`
- `cirewa (elimination)`
- `maye gurbin (substitute)`
- `maye gurbi`
- `maganar aljebra`
- `abin magana`
- `layi masu tafiya tare da rashin haɗuwa`
- `amsoshi marasa iyaka`
- `masu haɗuwa guda`
- `ajali`
- `bambancin gama gari`
- `rabo gama gari`
- `kalmar nth`
- `ƙididdiga`
- `jeri na geometric`
- `jeri huɗu`
- `bambanci na biyu`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `maye gurbin`
- `murabba'i`
- `tushen`
- `wuraren daidaitawa`
- `mahadar`
- `sauya`
- `mai rarrabewa`
- `tangent`
- `tushe guda ɗaya da aka maimaita`
- `saka a cikin baka`
- `saiwa`
- `saiwa mai maimaitawa`
- `haɗuwa`


## Machine-draft key terms aligned for review (round 9, 23 December 2026)

These key terms were changed so the term appears as written in the taught paragraphs. No teaching prose changed.

- standard-form s1: `tsarin lissafi na asali (standard form)` -> `tsarin lissafi`
- standard-form s1: `lambar da ke ninka mai canji (coefficient)` -> `lambar da ke ninka mai canji`
- standard-form s3: `dokokin maɗaukaki (index laws)` -> `dokokin maɗaukaki`
- standard-form s3: `maɗaukakin goma (power of ten)` -> `maɗaukakan goma`
- inequalities s1: `jerin amsoshi` -> `amsoshinta jerin lambobi`
- inequalities s1: `iyaka` -> `da'irar a rufe`
- inequalities s2: `juya rashin daidaito` -> `juya alamar rashin daidaito`
- inequalities s4: `lamba gaba ɗaya` -> `lambobi gaba ɗaya`
- simultaneous s1: `masu 'yanci (independent)` -> `'yanci`
- simultaneous s1: `magani (solution)` -> `magani`
- simultaneous s2: `cirewa (elimination)` -> `cirewa`
- simultaneous s2: `lambar da ke ninka mai canji (coefficient)` -> `lambobin da ke ninka mai canji`
- simultaneous s2: `maye gurbin (substitute)` -> `maye gurbin`
- simultaneous s3: `maganar aljebra` -> `maganar da aka maye gurbinta`
- simultaneous s4: `layi masu tafiya tare da rashin haɗuwa` -> `masu yankewa daban-daban`
- simultaneous s4: `masu haɗuwa guda` -> `masu daidaituwa don layi guda`

## Machine-draft key terms added for review (functions, trig-ratios, trig-identity, circle-theorems, 23 December 2026)

These key terms are copied from the taught text of the four new machine-draft lessons. They still need a native teacher check.

- functions s1: `alamar aiki`, `shigarwar`, `musanya`
- functions s2: `Haɗin`, `aikin ciki`, `shigarwar waje`, `tafiya`
- functions s3: `aikin juyi`, `Matsakaicin`, `Haɗin kai`
- functions s4: `yankin`, `kewayo`, `gwajin layi na tsaye`, `gwajin layin kwance`
- functions s5: `gwajin layi na tsaye`, `yankin`, `kewayon`, `ɗaya zuwa ɗaya`
- trig-ratios s1: `kama`, `hypotenuse`, `gefe`, `gefen kusa`, `kwana`
- trig-ratios s2: `sine`, `cosine`, `tangent`, `SOH-CAH-TOA`
- trig-ratios s3: `sake tsarawa`, `ba a sani ba`, `zunubi`, `cos`
- trig-ratios s4: `aikin jujjuyawar`, `sin⁻¹`, `kwana`, `gradient`
- trig-ratios s5: `digiri`, `radians`, `yanayin digiri`, `yanayin radiyo`
- trig-ratios s6: `hypotenuse`, `m kwana`, `rabo`, `digiri`
- trig-identity s1: `da'irar naúrar`, `daidaitawa`, `quadrant`, `tangent`
- trig-identity s2: `Pythagoras`, `Asalin`, `quadrant`
- trig-identity s3: `tangent`, `juzu'in`, `bayyana shi ba`, `kashi na farko`
- trig-identity s4: `Madaidaicin ƙimar`, `daidai`, `da'irar naúrar`, `radiyon`
- trig-identity s5: `lokaci`, `amplitude`, `jadawali`, `Hoton tangent`
- trig-identity s6: `Take`, `asalin Pythagorean`, `soke`, `Sokewa`
- circle-theorems s1: `baka`, `maɗaukaki`, `jujjuya baka`, `kewaye`, `sashi`
- circle-theorems s2: `kusurwar tsakiya`, `kusurwar gefen`, `isosceles`, `arc iri ɗaya`
- circle-theorems s3: `diamita`, `semicircle`, `kashi ɗaya`, `ɓangarorin gaba`, `zagaye`
- circle-theorems s4: `mai zagaye huɗu`, `kusurwoyi masu gaba da juna`, `biyu`
- circle-theorems s5: `tangent`, `wurin tuntuɓar`, `daidai da tangent`, `radius`
- circle-theorems s6: `radius`, `isosceles`, `cyclic quadrilateral`, `dalilin`

## Machine-draft key terms added for review (biodiversity, 23 December 2026)

These key terms are copied from the taught text of the new machine-draft lesson. They still need a native teacher check.

- biodiversity s1: `bambancin kwayoyin halitta`, `nau'in`, `evenness`, `yanayin`
- biodiversity s2: `bambancin amsa`, `redundancy aiki`, `ayyuka`
- biodiversity s3: `quadrat`, `bazuwar`, `yawa`
- biodiversity s4: `asarar wurin zama`, `eutrophication`, `nau'in`, `hanya`

## Machine-draft key terms added for review (pythagoras, angles-lines, area-perimeter, volume, 30 December 2026)

These key terms are copied from the taught text of the new machine-draft lessons. They still need a native teacher check.

- pythagoras s1: `dama`, `hypotenuse`, `kafafu`
- pythagoras s2: `ƙafafu`, `Pythagorean`, `tabbatacce`
- pythagoras s3: `hypotenuse`, `kafa`, `tushen murabba'i`
- pythagoras s4: `maganar`, `gefen`, `a rufe`, `m`
- pythagoras s5: `alwatika`, `maganar`, `a tsaye`, `hypotenuse`
- pythagoras s6: `hypotenuse`, `ƙafa`, `tushen murabba'i`
- angles-lines s1: `madaidaiciya`, `tsaye`, `reflex`
- angles-lines s2: `transversal`, `madaidaitan`, `madaidaicin kusurwa`, `kusurwoyi`
- angles-lines s3: `kusurwar ciki`, `kusurwa na waje`, `polygon na yau da kullun`
- angles-lines s4: `ba don ma'auni ba`, `madaidaiciyar`, `cikakken`
- area-perimeter s1: `kewaye`, `yanki`, `naúrar`
- area-perimeter s2: `tsayi`, `parallelogram`, `trapezium`
- area-perimeter s3: `siffar fili`, `kewaye`, `yanki`
- area-perimeter s4: `murabba'i`, `factor`, `canza`
- volume s1: `santimita cubic`, `girma`, `cuboid`, `raka'a`
- volume s2: `prism`, `yanki`, `silinda`, `tsayin tsayi`
- volume s3: `wuri`, `gidan cuboid`, `cuboid`, `silinda`
- volume s4: `factor`, `ma'auni`, `girma`
- volume s5: `iya aiki`, `mita`, `lita`, `girma`
- volume s6: `girma`, `wuri`, `raka'a mai siffar sukari`, `murabba'i`
