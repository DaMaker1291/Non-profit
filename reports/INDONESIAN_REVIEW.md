# Indonesian draft review checklist

**Status: machine draft, not reviewed by a native Indonesian-speaking teacher.**
All 24 lessons in `lib/lessons/authored/id/` carry a `translations` record with
status `machine`, no reviewer, and no claim of human review. The lessons are
published only as a draft with the Indonesian and English draft notice visible.
Do not call the translation ready. No learning gain is claimed.

- **Register and script:** plain school Indonesian in Latin script, left to
  right (`lang="id"`, `dir="ltr"`). The machine text is uneven; a teacher must
  rewrite sentences that sound translated. Latin symbols, formulas, units and
  chemical formulae stay left-to-right and isolated from Indonesian wrapping.
- **Digits:** prose uses Western digits `0-9` with the English decimal point in
  calculations (no Indonesian decimal comma yet); a reviewer should decide
  whether to convert to `0,75` and `1.000` conventions.
- **Protected formulas:** the second translation pass masked formulas and
  numbers so superscripts, subscripts and indices survive. A reviewer should
  still check every equation on the page, especially `indices-intro`,
  `factors-primes`, `algebra-expand`, `quadratics`, `completing-square`,
  `moles-calcs` and `equations-stoich`.
- **Unchanged on purpose:** lesson structure, figure geometry, assessment ids,
  marked checks and accepted-answer keys match the English lessons. One lesson
  (`equations-stoich`) adds a third marked check (`a3`, 32 g methane → 88 g
  CO₂) so every lesson has at least three marked checks; the teacher should
  confirm that extra item. Some `notation` blocks (the monospace line under a
  figure) are still English in this batch.
- **Sources:** the source list, term table and recorded uncertainties are in
  `reports/INDONESIAN_SOURCES.md`.
- **Audio:** 530 `.m4a` clips (525 lesson frames plus 5 marked-check
  instruction clips) under `public/audio/id/`, rendered with the piper
  Indonesian voice `rhasspy/piper-voices` `id_ID/news_tts/medium`
  (**CC BY-NC-SA 4.0**, espeak-ng `id` phonemes), mono AAC 32 kbps at 22.05 kHz.
  Measured 530/530 clips: all decode, 530/530 decode, 20,704,369 bytes, 4,904.349 seconds in total, average 9.25 seconds
  per clip. **No human has heard the audio.** The audit file is
  `audit/indonesian-audio.json`. Before synthesis, digits, decimals, fractions
  and maths symbols are written as spoken Indonesian words; parentheses
  (``(` 142, `)` 141`) are the only characters dropped from caption speech, and no
  digit is dropped. A listener must check the speech before classroom use.

A native Indonesian-speaking teacher should read every row below, correct the
idiom and term choices, confirm the register at the board, and decide where an
English term in brackets helps or hurts.

| # | Concept / file | Lesson title | Sources for the reviewer | Terms marked uncertain or disputed | What a native teacher must check |
| --- | --- | --- | --- | --- | --- |
| 1 | `place-value` / `place-value.ts` | Nilai tempat | Kemendikbud books; KBBI; Wikipedia id | `nilai tempat`, `angka`, `kolom`, `ratusan`/`puluhan` | Choose the textbook phrase for place value and columns; check reading of 3,040 and 3,400 and the zero explanation. |
| 2 | `multiplication` / `multiplication.ts` | Perkalian | Kemendikbud books; KBBI | `perkalian`, array/grid wording; repeated addition | Confirm multiplication wording for young pupils and the array example. |
| 3 | `negatives` / `negatives.ts` | Bilangan negatif | Kemendikbud books; KBBI; Wikipedia id | reading `-3` aloud; number-line direction words (`kiri`, `kanan`) | Choose the classroom wording for negative numbers and the sign; check greater/less and left/right. |
| 4 | `fractions` / `maths-fractions.ts` | Pecahan | Kemendikbud books; KBBI | `pembilang`/`penyebut`; mixed number; reading fractions | Confirm fraction terms and how fractions are read aloud; check proper/improper wording. |
| 5 | `fraction-ops` / `fraction-ops.ts` | Operasi pecahan | Kemendikbud books; KBBI | `kebalikan` (machine also writes `reciprocal`); common denominator; simplifying | Confirm reciprocal term and common-denominator wording; remove the English `reciprocal`; check worked steps. |
| 6 | `factors-primes` / `factors-primes.ts` | Faktor, kelipatan, dan bilangan prima | Kemendikbud books; KBBI | `faktor`, `kelipatan`, `bilangan prima`; HCF/LCM wording | Confirm factor/multiple/prime words and HCF/LCM sentences; check powers such as `2² × 3²` survived translation. |
| 7 | `decimals` / `decimals.ts` | Bilangan desimal | Kemendikbud books; KBBI | decimal point/comma; terminating/recurring wording | Choose the school decimal term; decide whether `0.75` should be written `0,75`; check reading decimals aloud. |
| 8 | `percentages` / `percentages.ts` | Persentase | Kemendikbud books; KBBI | `persen`/`persentase`; multiplier | Confirm percent phrase and how `%` is read; check discount examples. |
| 9 | `order-ops` / `order-ops.ts` | Urutan operasi | Kemendikbud books; KBBI | order-of-operations phrase; bracket wording | Confirm whether pupils use an Indonesian acronym or the English BODMAS; check the powers `2³`, `2²`. |
| 10 | `indices-intro` / `maths-indices-intro.ts` | Indeks: pengantar | Kemendikbud books; Wikipedia id; KBBI | `indeks`, `pangkat`, `basis`, `eksponen`, `kekuatan`; negative and fractional indices | **Uncertain term set.** Choose one set for index/power/base; check reading `2³`, `a⁻²`, `27²⁄³` and the index laws after the protected retranslation. |
| 11 | `algebra-expressions` / `maths-algebra-expressions.ts` | Ekspresi aljabar | Kemendikbud books; Wikipedia id; KBBI | `ekspresi`, `suku`, `koefisien`, `konstanta`, `variabel` | Confirm algebra wording; replace remaining `istilah`/`bracket` calques with school Indonesian. |
| 12 | `algebra-expand` / `maths-algebra-expand.ts` | Menjabarkan ekspresi aljabar | Kemendikbud books; KBBI | `menjabarkan`, `memfaktorkan`, `kurung` (machine writes `bracket` in places) | Confirm expand/factorise verbs and bracket wording; check area figure labels. |
| 13 | `linear-equations` / `maths-linear-equations.ts` | Persamaan linear | Kemendikbud books; Wikipedia id; KBBI | `persamaan linear`, `selesaikan`, `kedua sisi`, `seimbang` | Confirm the linear-equation term and balance explanation. |
| 14 | `coordinates` / `maths-coordinates.ts` | Koordinat | Kemendikbud books; KBBI | `koordinat`, `titik asal`, `sumbu`, `kuadran`, direction words | Confirm coordinate terms and reading `(3, −4)` aloud; notation words `right`, `down` are still English. |
| 15 | `straight-lines` / `maths-straight-lines.ts` | Garis lurus dan gradien | Kemendikbud books; Wikipedia id; KBBI | `gradien`, `titik potong`, rise/run, parallel/perpendicular | **Uncertain.** Choose gradient and intercept terms; check the rise-over-run story and direction words. |
| 16 | `quadratics` / `maths-quadratics.ts` | Persamaan kuadrat | Kemendikbud books; KBBI | `kuadrat`, `diskriminan`, `titik balik`, `akar`, `sumbu simetri` | **Uncertain term set.** Confirm quadratic terminology and graph explanation; check powers survived. |
| 17 | `surds` / `maths-surds.ts` | Bentuk akar | KBBI; Wikipedia id; no settled machine term found | `bentuk akar`; rationalising; conjugate (`konjugat`?) | Decide the school term for surd; check rationalising and conjugate wording. |
| 18 | `completing-square` / `maths-completing-square.ts` | Melengkapkan kuadrat sempurna | Kemendikbud books; Wikipedia id; KBBI | `melengkapkan kuadrat sempurna`, `kuadrat sempurna`, `titik balik` | Confirm method name; check visual story and signs after protected retranslation. |
| 19 | `electricity-circuits` / `physics-circuits.ts` | Rangkaian listrik | Kemendikbud books; KBBI | `rangkaian listrik`, `arus`, `tegangan`, `hambatan`, `seri`/`paralel`, ammeter/voltmeter | Confirm physics terms; check V–I graph sentence and that notation words `series`, `one path`, `parallel` are translated. |
| 20 | `moles-calcs` / `chemistry-moles-calcs.ts` | Perhitungan mol | Kemendikbud books; KBBI | `mol`, `massa molar`, `massa rumus relatif`, `konsentrasi`, `pereaksi pembatas` | Confirm molar-mass and limiting-reactant wording; remove English `Moles`; check how `g/mol`, `mol/dm³` are read. |
| 21 | `equations-stoich` / `chemistry-equations.ts` | Persamaan kimia dan stoikiometri | Kemendikbud books; KBBI | `stoikiometri`, `reaktan`, `produk`, `koefisien`, `subskrip`; extra check `a3` | Confirm stoichiometry wording and reading equations aloud; check the added third marked check (`a3`, 88 g) and the one English accepted-answer key. |
| 22 | `energy-changes` / `chemistry-energy-changes.ts` | Perubahan energi | Kemendikbud books; KBBI | `eksoterm`/`endoterm` wording, `entalpi`, `energi aktivasi`, `ΔH` | **Uncertain.** Choose consistent exothermic/endothermic terms; check how `ΔH` is read and the English notation line `bonds broken`. |
| 23 | `cells` / `biology-cells.ts` | Sel | Kemendikbud books; KBBI | `sel`, `membran`, `dinding sel`, `sitoplasma`, `inti sel`, `mitokondria`, `kloroplas`, `vakuola`, `ribosom` | Confirm cell and organelle names against the local textbook; check `permukaan-area-to-volume` calques and biconcave/turgidity wording. |
| 24 | `photosynthesis` / `biology-photosynthesis.ts` | Fotosintesis | Kemendikbud books; KBBI | `fotosintesis`, `klorofil`, `stomata`, `sel penjaga`, `xilem`, light/dark reactions, compensation point | Confirm photosynthesis term and figure labels; check the gap-fill and matching items and the English notation line `short diffusion path`. |

## Questions for the native Indonesian teacher reviewer

1. Which school terms should replace the provisional machine choices for
   index/power/base, gradient/intercept, discriminant/turning point, surd,
   limiting reactant, exothermic/endothermic, activation energy, mole/molar mass
   and stoichiometry?
2. Is the decimal-point convention in prose and figures right for Indonesian
   classrooms, or should every number use a comma for decimals (`0,75`) and a
   dot or space for thousands?
3. Is the register plain enough for an Indonesian-medium teacher at the board?
   Should the draft use `Anda`, `kamu` or imperatives consistently? Mark wrong
   mathematical verbs and English word order.
4. Which mixed English words and calques (`Moles`, `bracket`, `reciprocal`,
   `cek`, `permukaan-area-to-volume`) and English notation lines must be
   translated, and where does an English term in brackets help?
5. Do the Indonesian figure captions and labels read naturally, and do long
   Latin words stay clear at 320 px?
6. The audio is rendered with the piper Indonesian voice
   `id_ID/news_tts/medium` (CC BY-NC-SA 4.0) and is **unplayed by a human**. A
   reviewer should listen before classroom use and check how numbers, symbols,
   Latin letters and the captions with dropped parentheses sound.


## Taught edition, audio, figures, wiring and checks (18 December 2026)

**Status: machine draft, still not reviewed by a native Indonesian-speaking teacher.** The taught paths, audio, figures and interface wiring do not change that status. Every Indonesian lesson still carries a `machine` translation record, no reviewer, and the draft notice; no learning gain is claimed.

- **Taught paths:** all 24 lessons now carry a full question-first taught path (`lib/lessons/authored/id/taught-01.ts` … `taught-12.ts`, wired by `applyIndonesianTaughtPath`): an opening problem, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap. The taught text was machine-translated from the English taught paths with Helsinki-NLP opus-mt-en-id and aligned to the terms in `reports/INDONESIAN_SOURCES.md`; the teacher must rewrite awkward idioms. The corrupted word endings and leftover English terms in the first pass were repaired, and every key term in the taught sections is recorded in `reports/INDONESIAN_SOURCES.md` for confirmation.
- **Audio:** the 530 clips under `public/audio/id/` use the existing piper Indonesian voice `rhasspy/piper-voices/id_ID/news_tts/medium` (CC BY-NC-SA 4.0, non-commercial). The existing set was measured and decoded cleanly; clips whose taught hook/recap text changed were re-rendered with the same voice. No clip was played aloud; a native speaker must listen.
- **Figures:** 24 frame figures and 21 plan figures carry Indonesian labels and captions matching the English and Amharic geometry and numbers.
- **Wiring:** Indonesian pages use `lang="id"`, `dir="ltr"`, Indonesian labels, hints, recaps, taught-path chrome, structured/gap-fill/matching/ordering/diagram feedback, localized metadata and related links, the Indonesian draft line, and the Indonesian frame and plan figures beside the audio player.
- **Checks run:** `npx tsc --noEmit`, `npm run verify`, `node scripts/lesson-audio-check.mjs` and `npm run build`; plus the local browser walk of all 24 Indonesian lessons at desktop, phone and 320 px and the live check against the deployed site. Results are reported in the release report. A live ear and a teacher's reading remain the two open reviews.
- **What is NOT done:** no native Indonesian teacher has reviewed any lesson, word, figure label, feedback sentence or audio clip; no learner testing has been run; nobody has listened to the audio; the recorded audio is machine speech, not a human voice, and the draft status must stay until a teacher signs off.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- gelombang longitudinal
- rapatan
- renggangan
- frekuensi
- nada
- amplitudo
- kekerasan bunyi
- desibel
- gema
- gelombang berdiri
- simpul
- perut
- juring
- jari-jari
- busur
- keliling lingkaran
- panjang busur
- setengah lingkaran
- diameter
- satuan persegi
- usaha
- perpindahan
- joule
- daya
- watt
- daya rata-rata
- efisiensi
- keluaran berguna
- masukan total
- simpan
- estimasi
- komutatif
- asosiatif
- pengurangan
- keseluruhan
- pembagian
- sisa
- metode bersusun
- menyimpan
- pembagi
- yang dibagikan
- bagian
- perbandingan ekuivalen
- menyederhanakan
- bentuk paling sederhana
- model batang
- satuan
- proporsi langsung
- konstanta proporsionalitas
- tingkat satuan
- perbandingan berbalik nilai
- konstanta hasil kali
- hari-pekerja
- akurasi
- terdekat
- di tengah-tengah
- konvensi
- tengah
- berpindah ke kolom satuan
