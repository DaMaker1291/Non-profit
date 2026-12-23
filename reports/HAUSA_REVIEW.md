# Hausa draft review checklist

**Status: machine draft, not reviewed by a native Hausa-speaking teacher.** All 24 lessons in `lib/lessons/authored/ha/` carry a `translations` record with status `machine`, no reviewer, and no claim of human review. The lessons are published only as a draft with the Hausa and English draft notice visible. Do not call the translation ready. No learning gain is claimed.

- **Register:** plain Nigerian school Hausa at the level of a Hausa-medium teacher at the board, Kano Standard Hausa, using boko with the hooked letters `ɓ ɗ ƙ ƴ` and `'y`. English is kept only for symbols, formulae and the technical loanwords listed in `reports/HAUSA_SOURCES.md` (for example `BODMAS`, `mol`, `surd`, `photosynthesis`, `nucleus`, `mitochondria`, `chloroplast`, Latin axis letters, `x`, `y`, `m`, `V`, `I`, `R` and chemical formulae).
- **Tone marks:** prose uses ordinary boko without tone or vowel-length marks, following the FME Hausa-medium primary books consulted. A reviewer should say if their school writes tone/length marks.
- **Digits:** prose uses Western digits 0-9 so printed formulae and figures match the English source and school maths books.
- **Unchanged on purpose:** maths notation, formulas, figure geometry and accepted-answer arrays are the same as the English lesson. Check the Hausa wording around them, not the formulas themselves. One lesson (`equations-stoich`) adds a third marked check (`a3`, 88 g) so every lesson has at least three marked check items; the teacher should confirm that extra item.
- **Sources:** the source list, term table and recorded disagreements are in `reports/HAUSA_SOURCES.md`. The main sources are the Federal Ministry of Education INSPIRE Hausa-medium mathematics books, NERDC glossary records, Kashimbila's Hausa chemistry text, Bakandamiya science pages, Hausa Wikipedia and standard Hausa dictionaries.
- **Audio:** rendered with the community Piper/VITS model `adab-tech/murya-piper-hausa-tts` (CC BY-NC-SA 4.0, attributed in `reports/HAUSA_SOURCES.md`). No human has heard the audio.

A native Hausa-speaking teacher should read every row below, correct the register and idiom where it sounds translated, confirm the preferred local textbook word where sources disagree, and check that the draft notice is clear that the lesson has not yet been reviewed.

| # | Concept / file | Lesson title | Sources used for terms | Terms marked uncertain or disputed | What a native teacher must check |
| --- | --- | --- | --- | --- | --- |
| 1 | `place-value` / `place-value.ts` | Darajar wuri | FME INSPIRE Aji 1 (`lambobi`, `sifili`, `layin lambobi`); NERDC glossary record; OpenTran | `darajar wuri` vs `matsayin lamba`; column/place wording; `gidan gida` for column headings | Confirm the school's preferred phrase for place value and column headings; check reading of large numbers and the carrying idiom (`ɗaukar guda`). |
| 2 | `multiplication` / `multiplication.ts` | Ninkawa | FME INSPIRE (`tarawa`, `ɓangarori`); Hausa Wikipedia Algebra (`ninkawa`); OpenTran (`ninkawa`) | `ninkawa` vs `ninkin`; array/grid as `jadawali`; repeated addition wording | Confirm multiplication wording for young pupils and whether `jadawali` or another word is used for an array; check classroom examples. |
| 3 | `negatives` / `negatives.ts` | Lambobi marasa kyau | OpenTran; Hausa dictionary building blocks (`maras-`); Hausa Wikipedia; FME number line `layin lambobi` | `lambobi marasa kyau` vs `lambobi na ƙasa da sifili`; reading `-3` as `debe uku` vs `mara kyau uku`; direction wording on the number line | Choose the classroom phrasing for negative numbers; confirm how the sign is read aloud and check greater/less than and number-line direction words. |
| 4 | `fractions` / `maths-fractions.ts` | Juzu'i | OpenTran (`juzu'i`); Robinson dictionary (older `tusu'i`); FME INSPIRE (`rabi`, `rubu'i`, `ɓangarori`); Khan-style plain explanation | `juzu'i` vs `tusu'i`; `lambar sama` (numerator) and `lambar ƙasa` (denominator); `adadi gauraye` (mixed number); `juzu'i masu daidaito` | Choose the local fraction term and confirm numerator/denominator phrases; check proper, improper and mixed fraction wording and how fractions are read aloud. |
| 5 | `fraction-ops` / `fraction-ops.ts` | Ayyuka a kan juzu'i | FME INSPIRE; OpenTran (`juzu'i`); Hausa Wikipedia; plain school wording | `juzu'in juyawa` (reciprocal) vs a local or English form; common denominator `lambar ƙasa ɗaya`; cancelling/simplifying `ragewa` | Confirm the reciprocal term and whether the plain explanation `juyar da juzu'in` should stay beside it; check common-denominator wording. |
| 6 | `factors-primes` / `factors-primes.ts` | Maɓallan lamba, ninkin lamba da lambobin farko | FME INSPIRE (`ninkawa`, `lambobi`); NERDC glossary record; Hausa dictionary building blocks | `maɓallan lamba` (factors), `ninkin lamba` (multiples), `lambobin farko` (prime numbers); abbreviations `g.c.d.`/`l.c.m.` vs plain descriptions; 1 is neither prime nor composite | Confirm the words for factor, multiple and prime; check the wording that 1 is neither and the unique prime factorisation sentence. |
| 7 | `decimals` / `decimals.ts` | Adadi na goma | FME INSPIRE (`lambobi`, `ɓangarori`); OpenTran; Hausa Wikipedia Algebra; plain school wording | `adadi na goma` vs another local form for decimal; `digo` for decimal point; recurring decimal description `mai maimaitawa`; tenths/hundredths as `goma`/`ɗari` | Choose the local decimal term and decimal point word; check how decimals are read aloud and the tenths/hundredths wording. |
| 8 | `percentages` / `percentages.ts` | Kashi cikin ɗari | OpenTran/Hausa dictionary (`kashi` = portion/percent); FME INSPIRE (`ɓangarori`); plain school wording | `kashi` vs `kashe ɗari` vs `cikin ɗari`; percent sign `%` read as `kashi`; multiplier `mai ninka` | Confirm the school's percent phrase and how `%` is read in class; check examples with prices and discounts. |
| 9 | `order-ops` / `order-ops.ts` | Tsarin ayyukan lissafi | FME INSPIRE (`tarawa`, `ɗebewa`); OpenTran (`ninkawa`, `rabawa`); plain school wording | `tsarin ayyukan lissafi`; keeping `BODMAS` as the remembered acronym; bracket words `baka`/`buɗaɗɗen baka` | Confirm whether pupils use `BODMAS` in English or a Hausa acronym; check the order sentence and bracket wording. |
| 10 | `indices-intro` / `maths-indices-intro.ts` | Maɗaukaki: gabatarwa | Hausa Wikipedia Algebra (`masu canji`); OpenTran; Hausa dictionary; **no verified maths source for index** | `maɗaukaki` (index/power) and `tushe` (base) are unverified maths coinages; English `index`/`power` in brackets; `sau nawa` wording | Confirm the word the school uses for index, power and base; check reading `2³` and `x²` aloud and the index laws wording. |
| 11 | `algebra-expressions` / `maths-algebra-expressions.ts` | Maganganun aljebra | Hausa Wikipedia Algebra (`masu canji`, `maganganun lissafi`); NERDC glossary record; OpenTran (`daidaito`) | `maganganun aljebra` vs `maganganun lissafi`; `ɓangare` (term); `lambar da ke ninka mai canji` (coefficient); `lamba maras canji` (constant) | Choose the school's algebra and expression wording; confirm how pupils name terms, coefficients and constants. |
| 12 | `algebra-expand` / `maths-algebra-expand.ts` | Faɗaɗa maganganun aljebra | Hausa Wikipedia Algebra; FME INSPIRE; plain school wording | `faɗaɗa` (expand) vs `buɗe baka`; `saka a cikin baka` (factorise); `lambar da ke waje` (outside term); `murabba'i` | Confirm expand and factorise wording and whether `buɗe baka` is the classroom phrase; check bracket diagrams and signs. |
| 13 | `linear-equations` / `maths-linear-equations.ts` | Daidaiton layi | OpenTran (`daidaito`); Hausa Wikipedia Algebra; FME INSPIRE; plain school wording | `daidaiton layi` vs `daidaiton digiri na ɗaya`; `warwarewa` (solve); `bangarorin biyu` (both sides); `ma'auni` (balance) | Confirm the linear equation term and whether pupils say `ma'auni` or `daidaito`; check the balance explanation and "do the same to both sides". |
| 14 | `coordinates` / `maths-coordinates.ts` | Wuraren daidaitawa | OpenTran; NERDC glossary record; plain school wording | `wuraren daidaitawa (x, y)`; `mafari` (origin); `layin x`/`layin y`; `kwata` (quadrant); `hagu-dama` and `sama-ƙasa` | Confirm the local words for coordinates, origin, axes and quadrants; check reading `(3, −4)` aloud and direction words. |
| 15 | `straight-lines` / `maths-straight-lines.ts` | Layi madaidaici da gangara | Robinson dictionary (`gangara` = slope/incline); OpenTran; Hausa Wikipedia; plain school wording | `layi madaidaici`; `gangara` (gradient); `yankewa` (intercept); `tashi`/`gudu` for rise/run; parallel `layukan da ba sa haɗuwa`, perpendicular `kusurwa ta 90°` | Confirm gradient and intercept terms; check the rise-over-run wording and parallel/perpendicular phrasing. |
| 16 | `quadratics` / `maths-quadratics.ts` | Daidaiton murabba'i | FME INSPIRE (`murabba'i`); OpenTran (`daidaito`); Hausa Wikipedia; plain school wording | `daidaiton murabba'i` vs `daidaiton digiri na biyu`; `mai rarrabewa` (discriminant); `wurin juyawa` (turning point); `layin tsakiya` (axis of symmetry); `tushen daidaito` (roots) | Confirm the quadratic word, discriminant, turning point, roots and axis of symmetry; check the graph story and signs. |
| 17 | `surds` / `maths-surds.ts` | Surds (tushen da ba a iya cika shi ba) | OpenTran; Hausa dictionary; **no attested Hausa surd term found**; plain school wording | Keeping `surd` as a loanword; `kawar da surd a ƙasa` (rationalise); `surd masu alaƙa` (conjugate); simplified form `saddle` note: `surdi` in dictionaries means a saddle, so it is not used | Confirm whether the school keeps English `surd` or has a Hausa term; check rationalising and conjugate wording. |
| 18 | `completing-square` / `maths-completing-square.ts` | Cika murabba'i | FME INSPIRE (`murabba'i`); Hausa Wikipedia Algebra; OpenTran; plain school wording | `cika murabba'i`; `cikakken murabba'i` (perfect square); `rabin lambar x` (half of x coefficient); `wurin juyawa` (turning point) | Confirm the method name; check the visual story and whether the steps and signs read naturally at the board. |
| 19 | `electricity-circuits` / `physics-circuits.ts` | Da'irar lantarki | OpenTran (`kewaye`, `lantarki`, `batirin lantarki`); Hausa Wikipedia (`Injiniyan lantarki`); plain school wording | `da'irar lantarki` (circuit); `gudanarwar lantarki` (current); `ƙarfin lantarki` (voltage); `tsayin daka` (resistance); `haɗin jeri`/`haɗin rassa` (series/parallel); `amita`/`voltmeter` names | Confirm the physics terms for circuit, current, voltage, resistance, series and parallel; check the ammeter/voltmeter wording and the V–I graph sentence. |
| 20 | `moles-calcs` / `chemistry-moles-calcs.ts` | Lissafin mol | Kashimbila, *Kemestare* review (`lambar Avogadro`, `molakul`, `aune-aune`); Bakandamiya; plain school wording | Keeping `mol`; `nauyin mol` (molar mass); `nauyin tsari na dangi` (relative formula mass); `maida hankali` (concentration); `sinadarin da ya fara ƙarewa` (limiting reactant) | Confirm limiting-reactant wording, formula-mass wording and concentration units; say whether `maida hankali` is the familiar word for concentration and whether L should be explained beside dm³. |
| 21 | `equations-stoich` / `chemistry-equations.ts` | Daidaiton lissafin sinadari da lissafin adadi | Kashimbila, *Kemestare* review (`daidaita jumlolin kimiyya`, `lambar Abogadro`); Bakandamiya; NCERT-style balanced equations; FME | `daidaiton lissafin sinadari`; `sinadaran da ke shiga` (reactant); `samfur` (product); `lambar da ke gaba` (coefficient); `ƙaramin lamba a ƙasa` (subscript); `lissafin adadi (stoichiometry)`; extra third check `a3` | Confirm stoichiometry wording and how equations are read aloud; check the extra third marked check (`a3`, 88 g) added so the lesson has three marked checks; check state symbols. |
| 22 | `energy-changes` / `chemistry-energy-changes.ts` | Canjin makamashi | Hausa Wikipedia `Canjin makamashi`; Hausa dictionary (`makamashi`, `kuzari`); Kashimbila; plain school wording | `makamashi` vs `kuzari`; `mai fitar da zafi` (exothermic); `mai shan zafi` (endothermic); `enthalpy` explained; `makamashin fara aiki` (activation energy) | Confirm energy-change terms and the exothermic/endothermic descriptions; check whether `makamashi` or `kuzari` is preferred and how ΔH is read. |
| 23 | `cells` / `biology-cells.ts` | Ƙwayar halitta | Bakandamiya (`ƙwayar halitta`, `katangar ƙwayar halitta`); OpenTran (`tantanin halitta`); Hausa Wikipedia; plain school wording | `ƙwayar halitta` vs `tantanin halitta`; `fatun ƙwayar halitta` (membrane); `ruwan ƙwayar halitta` (cytoplasm); `nucleus`; `mitochondria`; `chloroplast`; `wurin ajiya (vacuole)`; `ribosome`; specialised cell phrase | Confirm the cell and organelle names against the local textbook; check membrane/wall wording, biconcave wording and turgidity wording. |
| 24 | `photosynthesis` / `biology-photosynthesis.ts` | Photosynthesis (gina abinci da haske) | Kamus.com.ng paraphrase; Hausa Wikipedia `Photosynthesis` (`makamashin haske`, `kuzarin sinadari`); Bakandamiya; plain school wording | `photosynthesis (gina abinci da haske)` vs another Hausa term; `chlorophyll`; `ramukan iska (stomata)`; `ƙwayoyin gadi` (guard cells); `matakin haske`/`matakin duhu` (light/dark stage); `numfashi` (respiration); compensation point phrase | Confirm the photosynthesis term; check the light-dependent/light-independent wording, stomata and guard-cell names, and the compensation-point explanation. |

## Questions for the native Hausa teacher reviewer

1. Which term should be preferred for place value (`darajar wuri` vs `matsayin lamba`), decimal (`adadi na goma` vs another local form), index/power (`maɗaukaki` vs an English loanword or another form), and coordinates (`wuraren daidaitawa`)?
2. Should the lessons write tone marks and vowel-length marks (for example `à`, `ā`), or is plain boko with `ɓ ɗ ƙ ƴ 'y` the correct school convention? We used plain boko.
3. Please confirm or replace these terms and loanwords: `maɓallan lamba` (factors), `ninkin lamba` (multiples), `lambobin farko` (prime numbers), `surd` and `surd masu alaƙa` (conjugate surds), `mai rarrabewa` (discriminant), `wurin juyawa` (turning point), `da'irar lantarki` (electric circuit), `haɗin jeri`/`haɗin rassa` (series/parallel), `sinadarin da ya fara ƙarewa` (limiting reactant), `ƙwayar halitta` vs `tantanin halitta` (cell), and the explained loanword `photosynthesis`.
4. Do the Hausa figure captions and labels read naturally in class, and do the hooked letters and long words remain clear at 320 px?
5. Is the register plain enough for a Hausa-medium teacher at the board, and are any sentences too close to English word order? Should the English term in brackets be kept on first use for science terms, or removed?

## Taught edition, audio, figures, wiring and checks (18 December 2026)

**Status: machine draft, still not reviewed by a native Hausa-speaking teacher.** The taught paths, audio, figures and interface wiring do not change that status. Every Hausa lesson still carries a `machine` translation record, no reviewer, and the draft notice; no learning gain is claimed.

- **Taught paths:** all 24 lessons carry a full question-first taught path (`lib/lessons/authored/ha/taught-01.ts` … `taught-12.ts`, wired by `applyHausaTaughtPath`): an opening problem, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap. The new terms are listed in `reports/HAUSA_SOURCES.md` and need confirmation.
- **Audio:** 530 clips (525 lesson frames and 5 instruction clips, 25,359,792 bytes, 5814.1 s) under `public/audio/ha/`, rendered with the piper voice `adab-tech/murya-piper-hausa-tts` (CC BY-NC-SA 4.0, speaker F2) and the shared frame rules. All 530 frame checks pass. Clips were measured only, never played. The model licence is non-commercial; check it before any commercial use. A native Hausa speaker must listen to them; nobody has heard them yet.
- **Figures:** 24 frame figures and 21 plan figures now carry short Hausa labels and captions matching the English and Bengali geometry and numbers. Two 320 px label defects found by the browser walk were fixed: the `order-ops` bar labels were shortened, and the `cells` Venn labels in the base lesson were shortened to `Dabba` and `Shuka`.
- **Wiring:** Hausa pages use `lang="ha"`, `dir="ltr"`, Hausa lesson titles and blurbs, Hausa labels, hints, recaps, taught-path chrome, structured feedback, marked-check instructions, next/previous links that stay inside the Hausa sequence, localized metadata and related links, the Hausa draft line only, and Hausa frame and plan figures beside the audio player.
- **Checks run:** `npx tsc --noEmit` passed (`TSC=0`); `npm run verify` passed (`VERIFY=0`, engine checks `5337 passed, 0 failed`, lesson audio `95054 passed, 0 failed`); `node scripts/lesson-audio-check.mjs` passed; `npm run build` passed. The local browser walk covered all 24 lessons at desktop, phone and 320 px; after the two 320 px figure-label fixes, the fixed lessons passed 6 of 6 re-runs, so all 72 runs pass across the walk and the re-run. The live production check is reported after deployment.
- **What is NOT done:** no native Hausa teacher has reviewed any lesson, word, figure label, feedback sentence or audio clip; no learner testing has been run; nobody has listened to the audio; the recorded audio is machine speech, not a human voice, and the draft status must stay until a teacher signs off.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- igiyar longitudinal
- matsewa
- matsakaici
- frequency
- pitch
- amplitude
- ƙarar sauti
- decibel
- echo
- igiyar tsaye
- antinode
- sashe
- radius
- tsawon baka
- rabin da'ira
- diamita
- raka'a murabba'i
- gusarwa
- joule
- iko
- watt
- matsakaicin iko
- inganci
- fitarwa mai amfani
- jimillar shigarwa
- darajar matsayi
- ƙiyasi
- siffar canza wuri
- siffar haɗawa
- duka
- kishiya
- shafi
- kiyasin
- marar kyau
- haɗawa cikin rukuni
- saura
- adadin da aka samu
- hanyar rubuce
- ragowa
- mai raba
- adadin rabo
- mai rabawa
- abin da ake rabawa
- sashi
- rabon da ya yi daidai
- siffa mafi sauƙi
- tsarin kwatance
- daidaiton kai tsaye
- lambar ci gaba ta daidaito
- maikala
- saurin raka'a
- rabon rabo na juyawa
- samfurin da bai canza ba
- ma'aikata-kwanaki
- mafi kusa
- yarjejeniya
