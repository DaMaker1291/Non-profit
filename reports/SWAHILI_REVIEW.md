# Swahili draft review — 24 full authored lessons

Date: 15 December 2026 (draft lessons); 18 December 2026 (question-first taught
path and machine audio).

**This is a draft, not a finished translation.** No native Swahili-speaking
teacher has read these lessons. Do not describe them as ready, finished,
verified or usable. The English lessons remain the reviewed source; the Swahili
files are a research-based machine draft with the English word kept in brackets
where no settled school term was confirmed.

- Taught path: each of the 24 lessons now carries the same question-first taught
  structure as the English and Portuguese lessons (try-it before each rule,
  worked step, marked checks, recap). The taught text lives in
  `lib/lessons/authored/sw/taught-01.ts` to `taught-12.ts` and uses only terms
  already recorded in `reports/SWAHILI_SOURCES.md` or this review file.
- Machine audio: every lesson has recorded Swahili audio frames rendered with
  the Piper voice `sw_CD-lanfrica-medium` from
  `https://huggingface.co/rhasspy/piper-voices/tree/main/sw/sw_CD/lanfrica/medium`.
  There are 530 clips under `public/audio/sw` (525 lesson frames, 20–23 per
  lesson, plus 5 marked-check instruction clips), with the audit in
  `audit/swahili-audio.json`. The clips are computer-generated and no native
  Swahili speaker has checked or listened to them.
- The visible draft line on Swahili pages is the Swahili sentence only:
  `Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.` The
  English repeat is hidden for Swahili so English does not leak into the
  Swahili pages.

- Lesson files: `lib/lessons/authored/sw/<concept>.ts`
- Sources and glossary: `reports/SWAHILI_SOURCES.md`
- App order: the same 24 concepts as the English authored set, in genome order.
- Lesson figures, plan/audio figure captions and axis labels are localized for
  Swahili in `lib/lesson-frame-figures-sw.ts` and `lib/lesson-plan-figures-sw.ts`.
- British/SI symbols (`cm`, `kg`, `kJ`, `mol`, `ohm`) and the school loanword
  `mitochondria` remain as notation/organelle vocabulary for the biology and
  chemistry teacher to confirm.

## How to review

1. Read the Swahili lesson beside the English source
   (`lib/lessons/authored/<english-file>.ts`).
2. Check every item in the “What is uncertain” column. Replace a descriptive
   phrase with the term used in the local TIE/KICD textbook if one exists.
3. Check that the maths, numbers, notation, figure geometry, item ids and
   answer keys did not change. Only words should differ.
4. Read the lesson aloud to a Form 1–4 pupil. Mark any sentence that is
   grammatically correct but not how a teacher would say it.
5. Record the reviewer, date, lesson version and verdict in the lesson's
   `reviews` array only after the review. Do not change the translation record
   from `machine` to `human-reviewed` without a named reviewer.

## One row per lesson

| # | Lesson (concept) | Swahili file | What is uncertain — every sentence or term flagged | What to check |
|---|---|---|---|---|
| 1 | Place value (`place-value`) | `sw/place-value.ts` | `thamani ya nafasi` vs `kiwango cha tarakimu`; `safu` for column; `mamoja/makumi/mamia/maelfu`; `umbo lililopanuliwa (expanded form)`; `kuhamisha (carry)`; `kishika nafasi (placeholder)`; `vitalu vya thamani ya nafasi (base-ten blocks)`; “Namba zilizoandikwa si orodha ya tarakimu.”; “Hicho ni kiasi tofauti kabisa.”; “Safu ya juu inayotofautiana huamua kulinganisha.”; “Mia zikiwa sawa unasogea safu moja kulia.” | Read all number names and column words aloud; confirm `thamani ya nafasi`, `safu`, `mamoja/makumi/mamia/maelfu`; replace bracketed English with the class textbook's words. |
| 2 | Multiplication (`multiplication`) | `sw/multiplication.ts` | `zao la sehemu (partial products)`; `kuzidisha kwa njia fupi (short multiplication)`; `kuhamisha (carry)`; `sheria ya kubadilisha mpangilio (commutative law)`; `sheria ya ugawaji (distributive law)`; `mfano wa eneo (area model)`; `mpangilio (array)`; `kutenga kwa vigawo (factorise)`; “Kumi na nne ni kumi pamoja na mbili.”; “Vipande vinne, zao la sehemu nne.”; “Mstatili wenye upana wa kumi na nne na urefu wa ishirini na tatu.”; “Safu kumi na nne za viti ishirini na tatu.” | Confirm multiplication vocabulary (`zao`, `kigawo`, `kizidishi`, `kuhamisha`) and bracketed method names; read grid and rectangle sentences with the drawing. |
| 3 | Negative numbers (`negatives`) | `sw/negatives.ts` | `namba hasi`; word order `hasi tisa` vs `tisa hasi`; `sehemu iliyopinduliwa (reciprocal)`; `jibu la mgawanyo` for quotient; `mfululizo` for pattern; `kigawo`; `mstari wa namba`; “Hasi mbili mara hasi tatu ni sita.”; “Hasi tisa juu ya kumi na mbili iko mbali zaidi kushoto kuliko hasi nane juu ya kumi na mbili.”; “Kutoa mwendo wa hatua tatu kushoto kunaufuta.”; “Anza tano. Hasi tatu ni mwendo wa hatua tatu kushoto.”; “Kama hili hakuna uhakika, tumia somo la operesheni za sehemu kulijenga tena kabla ya sehemu ya mwisho.” | Read every negative number aloud; confirm word order for negative numbers, reciprocal term, and fraction comparisons with signs. |
| 4 | Fractions (`fractions`) | `sw/fractions.ts` | `kiasi` for numerator vs `kiasi cha sehemu`/`kihesabu`; `asili` for denominator; `sehemu sawa (equivalent fraction)`; `sehemu ya kitengo (unit fraction)`; `sehemu isiyo ya kawaida (improper fraction)`; `namba mchanganyiko (mixed number)`; `kurahisisha`; `asili ya pamoja`; “Tatu juu ya nne inaweza kuandikwa kama sifuri nukta saba tano.”; “Tano juu ya nane ni moja juu ya nane juu ya nusu.”; “Robo moja ya baa” / “robo ya mwisho”; “Tatu juu ya nne, sifuri nukta saba tano na asilimia sabini na tano.”; “Sam anaandika nusu moja jumlisha nusu moja ni sawa na mbili juu ya nne.” | Decide class words for numerator/denominator; read fractions in the form pupils use (`tatu juu ya nne` or another); check diagram labels at 320 px. |
| 5 | Fraction operations (`fraction-ops`) | `sw/fraction-ops.ts` | `namba mchanganyiko (mixed number)`; `sehemu sahihi (proper fraction)`; `sehemu yenye kiasi kikubwa kuliko asili (improper fraction)`; `sehemu iliyopinduliwa (reciprocal)`; `asili sawa (common denominator)`; `kiasi`/`asili`; “mbili kwa tatu za tatu kwa tano”; “Kila kizima ni robo nne.”; “Kumi na sita kwa nne hutengeneza nne kamili.”; “Kuna makundi 5 kamili”; “Mkate wa kukaanga ana kilo 3 3/4 za unga.” | Read with a Tanzanian or Kenyan maths teacher; confirm fraction terms, “sehemu ya sehemu” wording, and the batch/flour story. |
| 6 | Factors and primes (`factors-primes`) | `sw/factors-primes.ts` | `kigawo (factor)` vs `kigawe`; `kizidishio (multiple)`; `namba ya kwanza (prime number)`; `kigawo kikubwa zaidi cha pamoja (HCF)`; `kizidishio kidogo zaidi cha pamoja (LCM)`; `uandikaji wa namba kama zao la namba za kwanza (prime factorisation)`; `nukuu ya vipeo (index notation)`; `namba iliyounganika (composite)`; `mti wa vigawo (factor tree)`; `kipimo cha msingi (unit)`; “Umoja wa njia ni injini tulivu ya mada hii.”; “Kama 36 ilikuwa na seti mbili tofauti kabisa za namba za kwanza.”; “Vigawo vinne vinazidisha kupata 36.” | Confirm HCF/LCM wording, prime-factorisation wording, and the uniqueness paragraph; check the metaphor is not too poetic for school Swahili. |
| 7 | Decimals (`decimals`) | `sw/decimals.ts` | `thamani ya nafasi (place value)` vs `kiwango cha tarakimu`; `kiasi`/`asili`; `desimali inayokoma (terminating decimal)`; `desimali inayojirudia (recurring decimal)`; `namba ya uwiano (rational number)`; `vigawo vya namba za kwanza (prime factors)`; `nukta ya desimali` vs `alama ya desimali`; “Mkia unaojirudia.” | Read the whole lesson aloud with a Tanzanian or Kenyan maths teacher; replace descriptive terms with local TIE/KICD words; confirm `asili` for denominator is understood. |
| 8 | Percentages (`percentages`) | `sw/percentages.ts` | `asilimia`; `kizidishi (multiplier)` vs `kigawo cha kuzidisha`; `punguzo (discount)`; `asilimia ya kurudi nyuma (reverse percentage)`; `kizima (whole)`; “Gridi ya mraba mia moja”; “Kupanda/kushuka kwa asilimia” vs `kuongezeka`/`kupungua`; “Kila asilimia inafanya kazi kwa kizima chake.” | Read discount and reverse-percentage examples with real prices; confirm multiplier, whole and reverse-percentage words. |
| 9 | Order of operations (`order-ops`) | `sw/order-ops.ts` | `mpangilio wa shughuli (order of operations)` vs `mpangilio wa operesheni`; `kiwango (rank)`; `mabano (brackets)` vs `parandesi`; `kipeo`/`namba kipeo`; `msingi (base)`; `kizidishi (coefficient)` vs `kijenzi`; “Kuingiza namba (substitute)”; “Kufanya kazi nyuma kutoka lengo.” | Ask a maths teacher to read bracket and rank explanations aloud; confirm bracket, rank and substitute words used in Form 1–2. |
| 10 | Indices: introduction (`indices-intro`) | `sw/indices-intro.ts` | `kipeo`/`namba kipeo`; `kizidishi` vs `kijenzi`; `kigeuzi (reciprocal)` vs `uwiano kinyume`; `mzizi wa kubuni (cube root)`; `mzizi wa nne (fourth root)`; `kipeo cha sehemu (fractional index)`; `msingi sawa (same base)`; “Kuingiza namba (substitute)”; “a⁰ haijafafanuliwa”; “Kipeo kinamilikiwa na namba iliyoandikwa juu yake tu.” | Read the three index laws and zero/negative/fractional sections; confirm reciprocal, root, base and undefined words. |
| 11 | Algebraic expressions (`algebra-expressions`) | `sw/algebra-expressions.ts` | `kizidishi (coefficient)` vs `kijenzi`; `kisichojulikana (unknown)`; `kigeu (variable)`; `mihula inayofanana (like terms)`; `namba zisizo na herufi (constants)`; `panua (expand)`; `mfano wa eneo (area model)`; `kuingiza namba (substitution)` vs `ubadilishaji`; `kutafuta thamani (evaluate)`; “Usemi unamaanisha nakala tano za x zilizojumlishwa pamoja.”; “Shule huhifadhi kalamu zake za ubao mweupe katika masanduku yanayofanana.”; “Hakuna maana yoyote kutegemea rangi au kipeo kidogo peke yake.”; “Vizidishi huhesabu nakala za kisichojulikana kile kile. Viwango vyao vinatolewa.” | Confirm coefficient, like terms, constant, expand and substitute terms; check the box-and-pen story and the “nakala” wording. |
| 12 | Expanding algebra (`algebra-expand`) | `sw/algebra-expand.ts` | `mihula ya kuvuka (cross terms)`; `namba isiyobadilika (constant)`; `kutenganisha kwa vigawo (factorise)`; `mraba kamili (perfect square)`; `kielelezo cha eneo (area model)`; `kanuni ya usambazaji (distributive law)`; “Mistari miwili iliyosimama bega kwa bega.”; `badilisha namba` for substitute. | Read the four explanation sections and worked examples aloud; confirm cross terms, constant, factorise, perfect square and distributive law match the local textbook. |
| 13 | Linear equations (`linear-equations`) | `sw/linear-equations.ts` | `mizani` for balance; `utendaji kinyume (inverse)`; `kuingiza namba (substitution)`; `kisichojulikana (unknown)`; `kizidishi (coefficient)`; `malipo ya kudumu` / `kiwango kwa dakika`; `kisahani` for pan; “Usemi ulijengwa kwa mpangilio. x ilizidishwa kwa 3, kisha 5 ikaongezwa.”; “Rejesha hatua kwa mpangilio wa kinyume.”; “Maya ananunua daftari tatu na kalamu moja kwa £5.”; “Mkataba wa simu unagharimu £25 kwa mwezi pamoja na £0.10 kwa dakika ya simu.” | Confirm balance/inverse wording and the phone-contract transfer example; check the pound sign and currency choice for the Kenyan/Tanzanian edition. |
| 14 | Coordinates (`coordinates`) | `sw/coordinates.ts` | `ratibu (coordinate)` vs `viambatanishi`; `kipenyo cha shoka (origin)`; `robo (quadrant)` vs `robopande`; `shoka la mlalo` / `shoka la wima`; `kikato (intercept)`; `mteremko` vs `mwinamo`; `mlinganyo wa pande mbili (simultaneous equations)`; `kubadilisha namba` for substitute; “Vitalu vitatu kuelekea mashariki…”; “Kupanga pointi” vs `kuweka`. | Check coordinate/quadrant/axis/intercept terms; read worked examples; verify (2, 5) vs (5, 2) wording and substitution checks preserve the numbers. |
| 15 | Straight lines (`straight-lines`) | `sw/straight-lines.ts` | `mteremko (gradient)` vs `mwinamo`; `kikato cha y` / `kikato cha x`; `mstari wa kona ya mraba (perpendicular)`; `sambamba`; `kinyume (reciprocal)`; `kiwango cha mabadiliko`; `Mpango` for tariff/contract plan; “kupanda juu ya kwenda mbele” for rise over run; `kikato` for intercept. | Confirm gradient, intercept, perpendicular, reciprocal and parallel terms; read tariff and cyclist examples; verify equations, coordinates and signs unchanged. |
| 16 | Quadratics (`quadratics`) | `sw/quadratics.ts` | `kibaguzi (discriminant)` vs `kibainishi`; `kigeuko (turning point)`; `kilele (vertex)`; `sifa ya zao la sifuri (zero product property)`; `ikatizo la x (x-intercepts)`; `kigezo kisichobadilika (constant)`; `mlinganyo wa mraba`; `parabola`; `kizidishi`. | Read all five assessment checks and worked examples aloud; confirm discriminant sign rule, factorising steps and rectangle-context rejection in local teacher wording. |
| 17 | Surds (`surds`) | `sw/surds.ts` | `namba ya mzizi (surd)`; `kigawo kikubwa cha mraba (square factor)`; `mraba kamili (perfect square)`; `kanuni ya zao la mizizi (product rule for roots)`; `kuondoa mzizi kwenye asili (rationalise denominator)`; `jozi ya mabano yenye ishara tofauti katikati (conjugate)`; `isiyo ya kawaida (irrational)` / `ya kawaida (rational)`; `kinyume hasi`; `kupiga namba mara mbili` vs `kuinua kwa pili`; `namba iliyo chini ya mzizi (radicand)`. | Confirm surd, rationalise, conjugate, irrational and square-factor wording; read explanation and worked examples; verify algebra and root notation unchanged. |
| 18 | Completing the square (`completing-square`) | `sw/completing-square.ts` | `kukamilisha mraba`; `kigeuko (turning point)`; `kilele`; `mhimili wa ulinganifu`; `kigezo kisichobadilika (constant)`; “Mfano wa patio” (English `patio`); “Panua mteja” (should perhaps be “Panua jibu”); “Mraba huwa hauna hasi kamwe.” | Read the four-step method and all three worked examples aloud; check the sign of the half-coefficient and the −4 minimum; confirm turning point, vertex and constant terms. |
| 19 | Electric circuits (`electricity-circuits`) | `sw/electricity-circuits.ts` | `ukinzani (resistance)`; `kikinzanishi`; `tofauti ya uwezo (potential difference)` vs `volteji`; `amimeta (ammeter)`; `voltimita (voltmeter)`; `kulombu (coulomb)`; `dayodi (diode)`; `themista (thermistor)`; `balbu ya nyuzi (filament bulb)` vs `balbu ya filamenti`; `kipeo cha pili` vs `mzizi wa mraba`; `mfululizo` / `sambamba`; `kanuni ya Ohm` vs `sheria ya Ohm`. | Read circuit rules, two worked examples and structured check aloud; confirm current/voltage/charge language and ammeter, voltmeter, resistance and filament-bulb terms. |
| 20 | Mole calculations (`moles-calcs`) | `sw/moles-calcs.ts` | `uzito wa formula kwa uwiano (relative formula mass)`; `uzito wa kiatomiki kwa uwiano (relative atomic mass)`; `moli`; `uzito wa moli (molar mass)`; `kiyeyushwa (solute)`; `myeyusho (solution)`; `mkusanyiko (concentration)` vs `ukolezi`; `kitu kinachoitikia (reactant)`; `kitu kinachokosa kwanza (limiting reactant)`; `kizidishi`; `desimita ya ujazo`; `namba ndogo iliyo chini (subscript)`; `mizani` vs `kipimo cha uzito`; `kigezo cha Avogadro`. | Read all four worked examples and five checks aloud; confirm unit conversions, mole-ratio explanation and limiting-reactant comparison; replace bracketed English with school terms. |
| 21 | Chemical equations and stoichiometry (`equations-stoich`) | `sw/equations-stoich.ts` | `kizidishi (coefficient)` vs `kijenzi`; `namba ndogo iliyo ndani ya fomula (subscript)`; `kitu kinachoitikia (reactant)`; `kitu kinachokosa kwanza (limiting reactant)`; `uzito wa formula kwa uwiano (relative formula mass)`; “Namba inayorudiwa …”; “Molekuli mbili hukutana na molekuli moja …”; `kaboni monoksidi`; `hidrojeni peroksidi`. | Read the whole lesson aloud with a Form 3/4 chemistry teacher; confirm bracketed terms and the worked molar-mass calculation. |
| 22 | Energy changes (`energy-changes`) | `sw/energy-changes.ts` | `enthalpi za vifungo (bond enthalpies)` / `nishati ya kifungo`; `nishati ya uanzishaji (activation energy)`; `profaili ya mmenyuko (reaction profile)` vs `mchoro wa mmenyuko`; `upimaji wa joto (calorimetry)`; `chombo cha kupimia joto (calorimeter)`; `uwezo maalum wa joto (specific heat capacity)`; `kutoa joto` / `kufyonza joto`; `hali ya mpito (transition state)`; `ΔH = Σ(vifungo vilivyovunjika) − Σ(vifungo vilivyoundwa)`. | Ask a chemistry/physics teacher to verify enthalpy, bond enthalpy, activation energy, calorimetry, specific heat capacity and exothermic/endothermic terms; check sign conventions. |
| 23 | Cells (`cells`) | `sw/cells.ts` | `sitoplazimu (cytoplasm)`; `vakuoli (vacuole)`; `hemoglobini` vs `haemoglobini`; `seli ya unywele wa mzizi (root hair cell)`; `seli ya spermu (sperm cell)`; `usafirishaji amilifu (active transport)`; `biconcave`; `seli shina (stem cells)`. | A biology teacher should check organelle names (`kiwamboseli`, `ukutaseli`, `sitoplazimu`, mitochondria, ribosomu, vakuoli, kloroplasti) and the surface-area-to-volume explanation. |
| 24 | Photosynthesis (`photosynthesis`) | `sw/photosynthesis.ts` | `kipengele kinachozuia (limiting factor)`; `enzaimu (enzyme)` vs `kimeng'enya`; `kitu kinachoshughulikiwa (substrate)`; `kiwango cha kusawazisha (compensation point)`; `stoma`; `xilemu`; `palisade cells`; `spongy cells`; `pondweed`; `variegated leaf`; `greenhouse`; “klorofili hufyonza nishati ya mwanga”. | A biology teacher should check plant-structure vocabulary and limiting-factor wording; read the day/night gas-exchange paragraph aloud. |

## What has NOT been checked

- No native Swahili speaker has read any of the 24 lessons.
- No Kenyan or Tanzanian subject teacher has approved a term list.
- No learner has used the Swahili version; there is no learning-gain claim.
- The Swahili audio is a machine voice, not a human recording. No native
  Swahili speaker has listened to the 530 clips for pronunciation, stress or
  natural phrasing, and no clips were played aloud on the build machine.
- The English lesson remains the source for the marked answer keys. The Swahili
  draft keeps every English accepted answer and adds Swahili word variants where
  the answer is a word; numeric and symbolic keys are unchanged.

## Sign-off (to be completed by the reviewer)

| Field | Value |
|---|---|
| Reviewer name |  |
| Role / school |  |
| Date |  |
| Lessons reviewed |  |
| Verdict |  |
| Lesson versions |  |

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- wimbi la longitudinali
- migandamizo
- mipanuko
- marudio
- sauti ya juu au ya chini
- ukubwa wa mtetemo
- ukubwa wa sauti
- desibeli
- mwangwi
- wimbi lililosimama
- nodi
- antinodi
- sekta
- nusukipenyo
- upinde
- mzingo wa duara
- mzingo
- urefu wa upinde
- nusu duara
- vipimo vya mraba
- uhamishaji
- joul
- wati
- uwezo wa wastani
- ufanisi
- matokeo yanayofaa
- jumla ya pembejeo
- kubeba
- kubadilishana
- kadiria
- hakubadiliki
- shirikishi
- nzima
- uwekaji makundi
- baki
- mgawo
- mbinu ya maandishi
- beba
- kigawaji
- gawio
- uwiano sawia
- hali rahisi zaidi
- mfano wa upau
- uwiano wa moja kwa moja
- kizio cha uwiano
- thamani thabiti
- kiwango cha kitengo
- uwiano wa kinyume
- zao lisilobadilika
- siku za wafanyakazi
- usahihi
- ya karibu
- kadirio
