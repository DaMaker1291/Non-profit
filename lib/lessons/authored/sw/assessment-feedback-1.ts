/** Round-14 Swahili item feedback, batch 1: number, fractions, algebra and graphs. */
export type SwahiliFeedbackPair = [correct: string, incorrect: string];

export const SW_ASSESSMENT_FEEDBACK_1: Record<string, SwahiliFeedbackPair> = {
  "place-value:a1": [
    "3 040 ina 3 mahali pa maelfu, 4 mahali pa makumi na 0 mahali pa mamia, kwa hiyo huandikwa 3040.",
    "Namba 4 iko mahali pa makumi, si mamia: kuna sifuri kati ya 3 na 4. Ukisahau sifuri na kuandika 340, 4 inasogea hadi mamia na thamani inabadilika.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Unapozidisha kwa tarakimu ya makumi, 1 kwenye 17 ina thamani 10: 36 × 10 = 360, si 36. Jumlisha 360 + 252 = 612. Ukiandika 36 kwenye safu ya mamoja, unapata 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, kwa hiyo 27 × 40 = 1 080 na 27 × 3 = 81. Jumla: 1 080 + 81 = 1 161.",
    "4 kwenye 43 ina thamani 40, si 4. Hesabu 27 × 40 = 1 080 na 27 × 3 = 81; ukijumlisha 27 × 4 = 108 tu unapata 189, ndogo mno.",
  ],
  "negatives:a1": [
    "Kuanzia −6, tembea hatua 9 kulia: −6 + 9 = 3.",
    "Usijumlishe ukubwa wa namba bila kuangalia ishara: 6 na 9 zina ishara tofauti. Hesabu 9 − 6 = 3 na tumia ishara ya namba kubwa, ambayo ni chanya. 6 + 9 = 15 inamaanisha kuchukua −6 kama +6.",
  ],
  "negatives:a6": [
    "Kwenye mstari wa namba, −9 iko kushoto ya −4 na zote ziko kushoto ya 0: −9, −4, 0, 2.",
    "Kwa namba hasi mpangilio unabadilika: −9 ni ndogo kuliko −4 ingawa 9 ni kubwa kuliko 4. Kuandika −4, −9, 0, 2 ni kuangalia ukubwa wa namba badala ya nafasi yake. Hasi huandikwa kwanza, kutoka iliyo mbali zaidi na sifuri.",
  ],
  "fractions:a4": [
    "Zidisha namba ya juu na ya chini kwa 4: (2 × 4)/(3 × 4) = 8/12.",
    "Ili kubadilisha 3 kuwa 12 unazidisha namba ya chini kwa 4, kwa hiyo namba ya juu pia izidishwe kwa 4: 2 × 4 = 8. Kuongeza 4 kwa pande zote (6/7) hubadilisha thamani; kuzidisha namba ya chini tu pia hakitoi sehemu sawa.",
  ],
  "fraction-ops:a1": [
    "Namba ya chini sawa 10: 2/5 = 4/10 na 1/2 = 5/10. Hivyo 4/10 + 5/10 = 9/10.",
    "Kujumlisha namba za juu na za chini (2/5 + 1/2 = 3/7) ni kosa la kawaida: visehemu si vya ukubwa sawa. Lete kwenye 10, badilisha kuwa 4/10 na 5/10 kisha jumlisha namba za juu tu: 9/10.",
  ],
  "fraction-ops:a3": [
    "Badilisha kuwa sehemu zisizo halisi: 21/5 na 11/4. Kwa 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Badilisha kila namba mchanganyiko kuwa sehemu isiyo halisi (21/5 na 11/4) kabla ya kutoa; ukitoa sehemu na namba nzima kando, 1/5 − 3/4 inakuwa hasi na kuazima kunapotea. Kwa 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Vipengele vyote vinne ni namba za kwanza na bidhaa ni 36.",
    "Bidhaa inaweza kuwa na vipengele vya kwanza tu: kama 4, 6 au 9 imebaki, hicho si namba ya kwanza na lazima ugawanye tena. 36 = 2 × 2 × 3 × 3; kusimama kwenye 2 × 2 × 9 hakujakamilika.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Kusanya marudio kwa kipeo: 2 mbili huandikwa 2² na 3 mbili huandikwa 3². Kuandika 2×2×3×3 hakutumii kipeo kama inavyotakiwa; 6² pia si sahihi kwa sababu msingi lazima uwe namba ya kwanza.",
  ],
  "factors-primes:a4": [
    "Vigawanyo vya 9 ni 1, 3 na 9; vya 12 ni 1, 2, 3, 4, 6 na 12. Vinavyoshirikiana ni 1 na 3.",
    "Kigawanyo cha pamoja lazima kigawanye 9 na 12 pamoja. 9 hugawanya 9 lakini si 12, na 2 hugawanya 12 lakini si 9, kwa hiyo haviingii. Vinabaki 1 na 3.",
  ],
  "decimals:a1": [
    "Zidisha tarakimu: 3 × 2 = 6. Kila kipengele kina nafasi moja ya desimali, kwa hiyo jibu lina nafasi mbili: 0,06.",
    "Bidhaa ya 0,3 na 0,2 ni ndogo kuliko kila kipengele: 3 × 2 = 6 na nafasi mbili za desimali ni 0,06. Kuandika 0,6 au 6 ni kukosea nafasi ya koma; jumlisha nafasi za desimali za vipengele vyote.",
  ],
  "percentages:a1": [
    "18% ya 50 = 0,18 × 50 = 9. (Au: 10% ni 5 na 8% ni 4; 5 + 4 = 9.)",
    "Asilimia ni sehemu ya 50, si namba ya kuongeza: 18% ya 50 ni 9, si 68. Zidisha 50 kwa 0,18 au jumlisha 10% (5) na 8% (4); jibu ni dogo kuliko 50.",
  ],
  "percentages:a4": [
    "£68 ni 85% ya bei ya awali, kwa sababu punguzo lilikuwa 15%. Bei ya awali = 68 ÷ 0,85 = £80. Hakiki: 80 × 0,85 = 68.",
    "Bei iliyopunguzwa si 100%, ni 85% ya bei ya awali. Kuongeza 15% ya £68 (£10,20) kunatoa £78,20, ndogo mno, kwa sababu punguzo lilihesabiwa kutoka £80. Gawanya 68 kwa 0,85 ili kupata £80.",
  ],
  "order-ops:a1": [
    "Kugawanya hufanywa kabla ya kujumlisha: 6 ÷ 2 = 3, kisha 4 + 3 = 7.",
    "Jibu 5 linatoka kwa kujumlisha 4 + 6 kwanza: kugawanya kuna kipaumbele kuliko kujumlisha. Fanya 6 ÷ 2 = 3 kwanza, kisha 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Kipeo kwanza: 2² = 4. Kisha kuzidisha: 3 × 4 = 12. Mwisho kujumlisha: 5 + 12 = 17.",
    "Piga mraba 2 peke yake, si 3: 2² = 4. Ukijumlisha kabla ya kuzidisha au ukihesabu 3², unapata namba nyingine. Mpangilio ni kipeo, kuzidisha, kujumlisha: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Zidisha vigawo (4 × 3 = 12) na jumlisha vipeo vya msingi mmoja (2 + 5 = 7): 12x⁷.",
    "Kwenye kuzidisha, vipeo vya msingi mmoja hujumlishwa: x² × x⁵ = x⁷, si x¹⁰. Vigawo huzidishwa (4 × 3 = 12), si kujumlishwa. Jibu ni 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) inamaanisha mzizi wa tatu kisha mraba: 27^(1/3) = 3 na 3² = 9.",
    "Namba ya chini 3 ni mzizi wa tatu na ya juu 2 ni mraba: kwanza 27^(1/3) = 3, kisha 3² = 9. Kuzidisha 27 kwa 2/3 au kuhesabu 27² = 729 hakutumii maana ya kipeo cha sehemu.",
  ],
  "algebra-expressions:a2": [
    "Kusanya kwa aina: 8x − 3x = 5x na 5 + 2 = 7. Jibu: 5x + 7.",
    "Vipengele vyenye x viko pamoja na namba pia: 8x − 3x = 5x na 5 + 2 = 7. Kuandika 11x + 7 ni kujumlisha 8 na 3 badala ya kutoa; 5x + 5 + 2 hakijarahisishwa.",
  ],
  "algebra-expressions:a3": [
    "Zidisha 4 kwa kila kipengele: 4 × 2x = 8x na 4 × (−3) = −12. Jibu: 8x − 12.",
    "4 inazidisha vipengele vyote viwili: 4 × 2x = 8x na 4 × (−3) = −12. Kuandika 8x − 3 ni kusahau kuzidisha −3; 8x + 12 inapoteza ishara hasi.",
  ],
  "algebra-expand:a1": [
    "Zidisha vipengele vyote: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Zidisha kila kipengele cha mabano ya kwanza kwa kila kipengele cha pili: x² − 3x + 7x − 21. Vipengele vya katikati vinatoa +4x. x² − 21 inasahau vipengele vya x; x² + 21 inakosea ishara ya 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 ni tofauti ya miraba: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Vipengele vyote ni miraba: (5x)² na 7². Tofauti ya miraba hufumbuliwa kuwa jumla mara tofauti: (5x + 7)(5x − 7). (5x − 7)² haiwezi kwa sababu ikifumbuliwa inaleta −70x.",
  ],
  "linear-equations:a2": [
    "Jumlisha 5 pande zote: 6x = 30. Gawanya kwa 6: x = 5.",
    "Ili kuondoa −5, jumlisha 5 pande zote: 6x = 30. Ukitoa 5 unapata 6x = 20 na x ≈ 3,33. Kisha gawanya kwa 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Toa 2x pande zote: 2x + 7 = 19. Toa 7: 2x = 12. Gawanya kwa 2: x = 6.",
    "Kusanya x upande mmoja: 4x − 2x = 2x, na namba upande mwingine: 19 − 7 = 12. Hivyo 2x = 12 na x = 6. Ukihamisha bila kubadilisha ishara unapata 6x = 26 au x = 1,5.",
  ],
  "coordinates:a2": [
    "Kwanza mwendo wa mlalo (3), kisha wa wima (4 chini = −4): (3, −4).",
    "Ratibu huandika mlalo kwanza, kisha wima: 3 kulia ni x = 3, 4 chini ni y = −4. Kuandika (−4, 3) kunabadilisha mihimili; (3, 4) kunasahau ishara ya chini.",
  ],
  "coordinates:a3": [
    "Mstari x = −2 ni wima na mhimili wa x una y = 0, kwa hiyo sehemu ya kukutana ni (−2, 0).",
    "Mstari x = −2 unavuka mhimili wa x pale y = 0: nukta ni (−2, 0). Kuweka 0 mbele, (0, −2), ni kutafuta makutano na mhimili wa y.",
  ],
  "straight-lines:a1": [
    "Mteremko = mabadiliko ya y ÷ mabadiliko ya x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Toa kwa mpangilio uleule: Δy = 12 − 4 = 8 na Δx = 3 − (−1) = 4, kwa hiyo mteremko ni 8 ÷ 4 = 2. Kugawanya kinyume kunatoa 0,5; kusahau alama mbili za 3 − (−1) kunakosea namba ya chini.",
  ],
  "straight-lines:a3": [
    "Mistari sambamba ina mteremko sawa, −2. Ingiza (1, 1): 1 = −2(1) + c, hivyo c = 3 na y = −2x + 3.",
    "Sambamba inamaanisha mteremko sawa −2. Kwa (1, 1): 1 = −2 + c, hivyo c = 3, na mlinganyo ni y = −2x + 3. Kunakili +5 kutoka mstari mwingine au kupindua mteremko kunatoa mstari usiopita (1, 1).",
  ],
  "quadratics:a2": [
    "Fumbua: (x − 2)(x − 5) = 0. Kila kipengele kinaweza kuwa sifuri: x = 2 au x = 5.",
    "Tafuta namba mbili ambazo bidhaa yake ni 10 na jumla −7: −2 na −5. Hivyo (x − 2)(x − 5) = 0 na majibu ni x = 2 au x = 5. Kujibu −2 na −5 ni kuchanganya vipengele na mizizi; 7 na 10 hutumia vigawo moja kwa moja.",
  ],
  "quadratics:a3": [
    "Kibainishi ni b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Kwa kuwa ni hasi, hakuna mizizi halisi.",
    "Ingiza a = 1, b = −4 na c = 5: 16 − 20 = −4. Kibainishi hasi kinamaanisha hakuna suluhisho halisi kwa sababu mzizi wa mraba wa namba hasi si halisi. Kusema kuna mizizi miwili ni kukosea ishara ya kibainishi.",
  ],
  "surds:a1": [
    "98 = 49 × 2 na √49 = 7, kwa hiyo √98 = 7√2.",
    "Tafuta kipengele kikubwa cha mraba: 98 = 49 × 2, hivyo √98 = √49 × √2 = 7√2. Kuacha √49 bila kurahisisha hakujakamilika; 98 si mraba kamili.",
  ],
  "surds:a3": [
    "Zidisha juu na chini kwa √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Ili kuondoa kipeuo kwenye namba ya chini, zidisha namba ya juu na ya chini kwa √5: 10√5/5 = 2√5. Kupiga 10 mraba au kuacha kipeuo chini hakurahisishi usemi.",
  ],
  "completing-square:a1": [
    "Gawanya kigawo 12 kwa 2 kupata 6, kisha piga 6 mraba: 36.",
    "Namba inayokamilisha mraba ni nusu ya kigawo cha x, kikiwa mraba: (12 ÷ 2)² = 6² = 36. Kupiga 12 mraba (144) au kutumia 6 bila mraba kunasahau hatua ya mwisho.",
  ],
  "completing-square:a2": [
    "Kamilisha mraba: (x − 5)² − 25 + 27 = (x − 5)² + 2. Kima cha chini ni 2.",
    "Chukua nusu ya −10 (−5), piga mraba (25) na rekebisha: (x − 5)² − 25 + 27 = (x − 5)² + 2. Kima cha chini ni kile kinachobaki baada ya mraba, yaani 2; kujibu 27 au −25 ni kusoma namba kabla ya kukamilisha mraba.",
  ],
};
