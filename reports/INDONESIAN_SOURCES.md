# Indonesian (id) lesson sources and terminology

Batch 51, 16 December 2026. Status: **machine draft awaiting a native
Indonesian-speaking teacher check**. No reviewer has signed off these lessons.
The lesson text was translated from English with Meta NLLB-200 distilled (600M),
with a second pass that masked formulas, variables, units and numbers behind
placeholders so superscripts, subscripts and equations survive translation. This
file records the sources and choices a teacher should confirm. It is not a claim
that each term was checked against a printed school textbook.

## Register and script

- **Register:** plain school Indonesian at the level of a teacher at the board:
  short sentences, concrete examples, and a technical term explained in
  Indonesian. The machine draft is uneven in idiom and sometimes too close to
  English word order; a few English calques and mixed phrases remain. A teacher
  must rewrite those sentences.
- **Script and direction:** Latin script, left to right. Pages set `lang="id"`
  and `dir="ltr"`. The stylesheet adds line-height (1.75, 1.85 at 360 px and
  below), long-word wrapping and left-to-right isolation for formulas at 320 px.
- **Numerals:** prose uses Western digits `0-9` and the Indonesian decimal comma
  is **not** used in the lesson text: calculations keep the English decimal point
  (`6.02 × 10²³`) and the Indonesian prose reads the same numbers. A reviewer
  should decide whether decimal commas (the Indonesian school convention) should
  replace points in prose and figures, and whether thousands should use dots
  (`6.022`) or spaces.
- **Formulae and science terms:** mathematical notation, chemical formulae,
  variables, units and subscripts stay left-to-right and are isolated from
  Indonesian wrapping (`H₂O`, `2x + 3 = 11`, `(a + b)²`, `√2`, `CO₂`, `NaOH`).
  The Latin symbols are kept for readability. Some machine calques remain in the
  draft (for example `Moles`, `bracket`, `reciprocal`, `permukaan-area-to-volume`
  appear beside better Indonesian forms such as `mol`, `kurung`, `kebalikan`,
  `rasio luas permukaan terhadap volume`); the teacher should replace them.
  Notation blocks (the monospace line under a figure) were left in English in the
  machine draft on purpose, as in the Amharic batch; a reviewer should decide
  whether to translate the words inside them (`right`, `down`, `bonds broken`,
  `particle counts`) while keeping the symbols.
- **No learning-gain claim:** these are draft lessons. No learner testing or
  teacher review has been completed.

## Sources for the reviewer

The links below are reference points for a native reviewer, not a claim that
every machine term below was found in them. Check the current Kurikulum Merdeka
textbook or the school's own book before changing a term.

- **Kemendikbudristek, Buku Kurikulum Merdeka / Buku Sekolah Elektronik** —
  official Indonesian school books and teacher guides.
  https://buku.kemdikbud.go.id/
- **Kamus Besar Bahasa Indonesia (KBBI), Badan Bahasa** — spelling and standard
  headwords. https://kbbi.kemdikbud.go.id/
- **Badan Pengembangan dan Pembinaan Bahasa, Indonesian language resources and
  thesaurus** — https://badanbahasa.kemdikbud.go.id/
- **Wikipedia bahasa Indonesia** — usage evidence for mathematics and science
  headwords; community translations are not authority.
  https://id.wikipedia.org
- **Translation model:** NLLB Team, "Scaling neural machine translation to 200
  languages", *Nature* (2024), https://www.nature.com/articles/s41586-024-07335-x ;
  model card `facebook/nllb-200-distilled-600M`,
  https://huggingface.co/facebook/nllb-200-distilled-600M (CC-BY-NC 4.0).
- **Audio model:** piper Indonesian voice, `rhasspy/piper-voices`
  `id_ID/news_tts/medium` (espeak-ng `id` phonemes),
  https://huggingface.co/rhasspy/piper-voices/tree/main/id/id_ID/news_tts/medium.
  **Licence: CC BY-NC-SA 4.0 (non-commercial, share-alike).** The voice card
  records training data from the Indonesian news speech corpus
  https://github.com/s-sakti/data_indsp_news_tts (CC BY-NC-SA 4.0) and states
  that the voice is finetuned from the US English `hifi_tts_92` base; it is used
  here only for Indonesian text, and no other language's voice is used. Engine:
  piper (VITS, espeak-ng Indonesian phonemes). **No human has heard the audio.**
  The 530 `.m4a` files were measured with ffprobe and decoded with ffmpeg only:
  530/530 decode, 20,704,369 bytes, 4,904.349 seconds in total. Each file is mono AAC at 22,050 Hz, about 32 kbps, normalised
  to the same loudness target as the other lesson audio.
- **Audio text normalisation and dropped characters:** piper accepts lowercase
  Latin letters and a limited punctuation set, not digits or mathematical
  symbols. Before synthesis, numbers, decimals, fractions, percentages,
  superscripts and subscripts are written as spoken Indonesian words (`pangkat`,
  `koma`, `per`, `persen`), symbols and units are spelled (`kali`, `dibagi`,
  `sama dengan`, `derajat celsius`, `ohm`), and Greek letters are spelled. The
  page text is never changed. Unsupported punctuation is replaced by a space and
  counted in `audit/indonesian-audio.json` under `droppedCharacters`:
  `(` 142, `)` 141 (parentheses, in captions such as the cell Venn diagram in
  `biology-cells.ts` and the copper(II) sulfate prompt in
  `chemistry-energy-changes.ts`). No digit is dropped: every digit is first
  converted to Indonesian words. **A listener must check the speech before
  classroom use.**

## Preferred terms used in the lessons (machine choices to confirm)

These are the forms the draft uses most often. They are **provisional machine
choices**, not verified school terms unless a reviewer confirms them.

| English | Indonesian in these lessons | Note / question for the teacher |
| --- | --- | --- |
| place value | `nilai tempat` | confirm against the Grade 4–6 textbook |
| digit | `angka` / `digit` | confirm which word is used for a digit |
| multiplication | `perkalian` | confirm register |
| negative numbers | `bilangan negatif` | confirm the school phrase for `-3` |
| fraction | `pecahan` | confirm numerator/denominator wording |
| factors, multiples, primes | `faktor`, `kelipatan`, `bilangan prima` | confirm preferred textbook words |
| decimal | `bilangan desimal` | confirm decimal-comma convention |
| percentage | `persentase` / `persen` | confirm how `%` is read aloud |
| order of operations | `urutan operasi` | confirm whether pupils use an Indonesian acronym |
| index / power / base | `indeks` / `pangkat` / `basis` | **uncertain:** the machine draft also uses `eksponen`, `dasar`, `kekuatan`; choose one set |
| algebra, expression, term | `aljabar`, `ekspresi`, `suku` | confirm expression/term/coefficient wording |
| linear equation | `persamaan linear` | confirm preferred phrase |
| coordinates | `koordinat` | confirm origin, axes and quadrant words |
| straight line, gradient | `garis lurus`, `gradien` | **uncertain:** confirm intercept and rise/run phrases |
| quadratic, discriminant | `kuadrat`, `diskriminan` | confirm `akar`, `titik balik`, `sumbu simetri` |
| surd | `bentuk akar` | confirm whether `akar` or `bentuk akar` is the school term |
| completing the square | `melengkapkan kuadrat sempurna` | confirm method name |
| electric circuit, current, voltage, resistance | `rangkaian listrik`, `arus`, `tegangan`, `hambatan` | confirm school terms and series/parallel wording |
| mole, molar mass | `mol`, `massa molar` | `mol` kept as the unit; confirm `massa rumus relatif` |
| stoichiometry | `stoikiometri` | loanword explained in words; confirm |
| limiting reactant | `pereaksi pembatas` | **uncertain:** confirm school phrase |
| exothermic / endothermic | `eksoterm` / `endoterm` | confirm and check `entalpi`, `energi aktivasi` |
| cell, membrane, cytoplasm, nucleus | `sel`, `membran`, `sitoplasma`, `inti sel` | confirm school terms; check `dinding sel`, `vakuola` |
| mitochondrion, chloroplast, ribosome | `mitokondria`, `kloroplas`, `ribosom` | confirm spelling |
| photosynthesis, chlorophyll | `fotosintesis`, `klorofil` | confirm spelling |
| stomata, guard cells, xylem | `stomata`, `sel penjaga`, `xilem` | matching/figure labels; confirm |

## Questions for the native Indonesian teacher reviewer

1. **Maths and science term choices:** which school terms should replace the
   provisional machine choices for index/power/base, gradient/intercept,
   discriminant/turning point, surd, limiting reactant, exothermic/endothermic,
   activation energy, mole/molar mass and stoichiometry? Should the draft follow
   Kurikulum Merdeka textbook terms, common loanwords, or a descriptive phrase?
2. **Decimal and thousands marks:** Indonesian school texts normally use a
   comma for decimals (`0,75`) and a dot or space for thousands (`1.000`). The
   machine draft keeps the English point in calculations. Should every prose
   number and figure be converted to Indonesian conventions?
3. **Register at the board:** is the register plain enough for an Indonesian
   teacher? Mark every sentence that is too close to English word order or that
   uses the wrong mathematical verb (`mengalikan`, `membagi`, `menjabarkan`,
   `memfaktorkan`, `melengkapkan`). Should the draft address the learner as
   `Anda`, `kamu` or use imperatives throughout?
4. **Mixed English and calques:** the machine draft leaves some English words
   (`Moles`, `bracket`, `reciprocal`, `cek`, `permukaan-area-to-volume`) and
   English notation lines (`right`, `down`, `bonds broken`, `particle counts`).
   Which should be replaced with Indonesian, and where does an English term in
   brackets help (for example `indeks (index)`, `mol (mol)`)?
5. **Figures and labels:** do the Indonesian figure captions and labels read
   naturally in class, and do long Latin words wrap cleanly at 320 px?
6. **Audio:** the clips are synthesised with the piper Indonesian voice
   `id_ID/news_tts/medium` (CC BY-NC-SA 4.0) and are **unplayed by a human**.
   A reviewer should listen before classroom use and check pronunciation of
   terms, numbers, symbols and Latin letters, including the captions where
   parentheses are dropped from speech.


## Taught-path terms added for the native teacher to confirm (18 December 2026)

- **Taught paths:** all 24 Indonesian lessons now carry a full question-first taught path (`lib/lessons/authored/id/taught-01.ts` … `taught-12.ts`, wired by `applyIndonesianTaughtPath`). Each section has a try-it question with four choices, worked reasoning, a rule, an optional formula panel only where the English lesson has one, a quick check and a recap.
- **Taught-path key terms to confirm:** `akar`, `ampere`, `amperemeter`, `angka desimal`, `arah`, `asal`, `aturan hasil kali`, `berakhir`, `berulang`, `bilangan campuran`, `desimal`, `desimal berulang`, `digit`, `dinding sel`, `dioda`, `diskriminan`, `dividen`, `eksoterm`, `ekspresi`, `endoterm`, `energi aktivasi`, `faktor`, `faktor persekutuan`, `faktor prima`, `FPB`, `garis bilangan`, `garis lurus`, `garis vertikal`, `geser`, `glukosa`, `hambatan`, `hasil bagi`, `hasil kali`, `hasil kali parsial`, `hemoglobin`, `hitung nilai`, `indeks`, `indeks negatif`, `indeks pecahan`, `inti sel`, `jabarkan`, `jumlah`, `kalorimetri`, `kebalikan`, `kelebihan`, `keliling`, `kelipatan`, `kelipatan persekutuan`, `kiri ke kanan`, `klorofil`, `kloroplas`, `koefisien`, `kolom`, `konsentrasi`, `konstanta`, `konstanta Avogadro`, `kontrol`, `koordinat`, `KPK`, `kuadran`, `kuadrat`, `kurung`, `laju`, `luas permukaan`, `maksimum`, `massa molar`, `massa rumus relatif`, `melengkapkan kuadrat sempurna`, `membran`, `merasionalkan`, `minimum`, `mitokondria`, `mol`, `muatan`, `negatif`, `nilai tempat`, `ohm`, `operasi`, `operasi kebalikan`, `parabola`, `paralel`, `pecahan`, `pecahan wajar`, `pembilang`, `pengelompokan`, `penguraian`, `penyebut`, `perbandingan mol`, `perbedaan potensial`, `pereaksi pembatas`, `perkiraan`, `persamaan`, `persamaan linear`, `persamaan setara`, `persen`, `persentase`, `persentase terbalik`, `persepuluh`, `pertukaran`, `pertukaran bersih`, `pohon faktor`, `posisi`, `rasional`, `sederhanakan`, `sel`, `selisih dua kuadrat`, `selulosa`, `seratus`, `seri`, `sistem persamaan linear`, `sitoplasma`, `subskrip`, `substitusi`, `suku`, `sumbu`, `sumbu simetri`, `susunan`, `tabel nilai`, `tegak lurus`, `tidak diketahui`, `titik balik`, `titik desimal`, `titik kompensasi`, `titik potong`, `titik potong-x`, `urutan operasi`, `variabel`, `volt`, `voltmeter`, `volume`, `ΔH`.
- **Figures:** 24 frame figures and 21 plan figures carry Indonesian labels and captions matching the English and Amharic geometry and numbers.
- **Audio:** the 530 clips under `public/audio/id/` use the existing piper Indonesian voice `rhasspy/piper-voices/id_ID/news_tts/medium` (CC BY-NC-SA 4.0, non-commercial). No clip was played aloud.


## Machine-draft key terms added for review (sequences and recent drafts, 23 December 2026)

These key terms appear in the taught paths of the machine-translated drafts and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `bentuk standar`
- `bilangan biasa`
- `hukum indeks`
- `pangkat sepuluh`
- `bentuk baku`
- `orde besaran`
- `angka penting`
- `pertidaksamaan`
- `himpunan penyelesaian`
- `balik tanda pertidaksamaan`
- `pencerminan`
- `pertidaksamaan majemuk`
- `interval`
- `solusi bilangan bulat`
- `kendala`
- `bilangan bulat`
- `persamaan linear simultan`
- `independen`
- `solusi`
- `eliminasi`
- `subjek`
- `garis sejajar`
- `tak terhingga banyaknya solusi`
- `berhimpit`
- `selisih yang sama`
- `perbandingan yang sama`
- `istilah ke-n`
- `barisan geometri`
- `barisan kuadrat`
- `selisih kedua`


## Machine-draft key terms added for review (sim-equations-quad, 23 December 2026)

These key terms appear in the taught paths of the machine-translated sim-equations-quad draft and are recorded here for the native teacher to confirm. No native reviewer has checked them.

- `substitusi`
- `kuadrat`
- `akar`
- `koordinat`
- `titik potong`
- `diskriminan`
- `garis singgung`
- `akar kembar`
- `faktorkan`
- `menyinggung`
- `perpotongan`

## Machine-draft key terms added for review (functions, trig-ratios, trig-identity, circle-theorems, 23 December 2026)

These key terms are copied from the taught text of the four new machine-draft lessons. They still need a native teacher check.

- functions s1: `notasi fungsi`, `masukan`, `substitusi`
- functions s2: `gabungan`, `fungsi dalam`, `masukan luar`, `berpindah-pindah`
- functions s3: `fungsi invers`, `kebalikan`, `komposisinya`
- functions s4: `domain`, `jangkauan`, `uji garis vertikal`, `tes garis horizontal`
- functions s5: `uji garis vertikal`, `domain`, `rentangnya`, `satu-satu`
- trig-ratios s1: `sebangun`, `sisi miring`, `sisi yang berlawanan`, `sisi yang berdekatan`, `sudut lancip`
- trig-ratios s2: `sinus`, `kosinus`, `garis singgung`, `SOH-CAH-TOA`
- trig-ratios s3: `mengatur ulang`, `tidak diketahui`, `sin`, `cos`
- trig-ratios s4: `fungsi invers`, `sin⁻¹`, `sudut lancip`, `gradien`
- trig-ratios s5: `derajat`, `radian`, `mode derajat`, `mode radian`
- trig-ratios s6: `sisi miring`, `sudut lancip`, `perbandingan`, `derajat`
- trig-identity s1: `lingkaran satuan`, `koordinat`, `kuadran`, `garis singgung`
- trig-identity s2: `Pythagoras`, `identitas`, `kuadran`
- trig-identity s3: `tangen`, `hasil bagi`, `tidak terdefinisi`, `kuadran`
- trig-identity s4: `Nilai pasti`, `sama sisi`, `lingkaran satuan`, `radian`
- trig-identity s5: `periode`, `amplitudo`, `grafik sinus`, `grafik kosinus`, `grafik singgung`
- trig-identity s6: `identitas`, `identitas Pythagoras`, `membatalkan`, `faktor`
- circle-theorems s1: `busur`, `tali busur`, `membentuk busur`, `lingkaran`, `segmen`
- circle-theorems s2: `setengah sudut`, `sudut tepi`, `sama kaki`, `busur yang sama`
- circle-theorems s3: `diameter`, `setengah lingkaran`, `segmen yang sama`, `segmen yang berlawanan`, `siklik`
- circle-theorems s4: `segiempat siklik`, `sudut yang berhadapan`, `pasangan`
- circle-theorems s5: `garis singgung`, `titik singgung`, `tegak lurus`, `radius`
- circle-theorems s6: `radius`, `sama kaki`, `segiempat siklik`, `alasan`

## Machine-draft key terms added for review (biodiversity, 23 December 2026)

These key terms are copied from the taught text of the new machine-draft lesson. They still need a native teacher check.

- biodiversity s1: `genetik`, `kekayaan spesies`, `kemerataan`, `keanekaragaman ekosistem`
- biodiversity s2: `keberagaman`, `redundansi fungsional`, `jasa ekosistem`
- biodiversity s3: `kuadrat`, `pengambilan sampel secara acak`, `kepadatan`
- biodiversity s4: `hilangnya habitat`, `eutrofikasi`, `spesies invasif`, `koridor`

## Machine-draft key terms added for review (pythagoras, angles-lines, area-perimeter, volume, 30 December 2026)

These key terms are copied from the taught text of the new machine-draft lessons. They still need a native teacher check.

- pythagoras s1: `segitiga siku-siku`, `sisi miring`, `kaki`
- pythagoras s2: `kaki`, `Tripel Pythagoras`, `akar kuadrat positif`
- pythagoras s3: `sisi miring`, `kaki`, `akar kuadrat`
- pythagoras s4: `kebalikannya`, `sisi terpanjang`, `tumpul`, `akut`
- pythagoras s5: `segitiga siku-siku`, `kebalikannya`, `tegak lurus`, `sisi miring`
- pythagoras s6: `sisi miring`, `kaki`, `akar kuadrat`
- angles-lines s1: `garis lurus`, `vertikal`, `refleks`
- angles-lines s2: `lintang`, `sesuai`, `sudut`, `sudut sedalam-dalamnya`
- angles-lines s3: `sudut dalam`, `sudut luar`, `poligon beraturan`
- angles-lines s4: `bukan`, `sudut lurus`, `putaran penuh`
- area-perimeter s1: `keliling`, `luas`, `satuan persegi`
- area-perimeter s2: `tinggi tegak lurus`, `genjang`, `trapesium`
- area-perimeter s3: `bentuk majemuk`, `keliling`, `luas`
- area-perimeter s4: `satuan persegi`, `faktor skala`, `ubah`
- volume s1: `sentimeter kubik`, `volume`, `kubus`, `satuan kubik`
- volume s2: `prisma`, `penampang`, `silinder`, `tinggi tegak lurus`
- volume s3: `luas permukaan`, `jaring`, `balok`, `silinder`
- volume s4: `faktor skala`, `rasio permukaan terhadap volume`, `ukuran`
- volume s5: `kapasitas`, `meter kubik`, `liter`, `volume`
- volume s6: `volume`, `luas permukaan`, `satuan kubik`, `satuan persegi`
