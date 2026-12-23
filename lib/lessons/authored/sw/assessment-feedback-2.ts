import type { SwahiliFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Swahili item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const SW_ASSESSMENT_FEEDBACK_2: Record<string, SwahiliFeedbackPair> = {
  "electricity-circuits:a2": [
    "Kwa mfuatano, R jumla = 4 + 8 = 12 Ω. I = V / R = 12 / 12 = 1 A. Kwenye kila kipingamizi, V = IR: 4 Ω → 4 V na 8 Ω → 8 V; 4 + 8 = 12 V.",
    "Kwa mfuatano, vipingamizi vinajumlishwa (12 Ω) na mkondo ni uleule kila mahali: I = 12 ÷ 12 = 1 A. Kisha V = IR kunatoa 4 V na 8 V. Kugawanya 12 V kwa kila kipingamizi kando kunatoa voltage yote kwa kila kimoja, hivyo jumla ya voltage haiwi 12 V.",
  ],
  "moles-calcs:a1": [
    "n = uzito ÷ uzito wa moli = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Gawanya uzito kwa uzito wa moli: 5,0 g ÷ 100 g/mol = 0,050 mol. Kuzidisha kunatoa 500; kipimo cha moli kinaonyesha kuwa ni kugawanya.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Kisha n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Badilisha kwanza ujazo kuwa dm³: 40,0 ÷ 1 000 = 0,0400 dm³. Kisha n = cV = 0,250 × 0,0400 = 0,0100 mol. Kutumia 40,0 moja kwa moja kunafanya jibu kuwa mara 1 000 kubwa.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "Uzito ni idadi ya moli mara uzito wa moli: 0,25 × 44 = 11 g. Kugawanya 0,25 kwa 44 kunatoa namba ndogo sana na kipimo kisichofaa.",
  ],
  "equations-stoich:a2": [
    "8,8 g propana = 8,8 ÷ 44 = 0,2 mol. Mlinganyo unatoa 3 mol CO₂ kwa moli ya propana: 0,2 × 3 = 0,6 mol. Kwa M(CO₂) = 44 g/mol: 0,6 × 44 = 26,4 g.",
    "Badilisha kuwa moli kwanza: 8,8 ÷ 44 = 0,2 mol. Uwiano wa mlinganyo ni 3 mol CO₂ kwa moli 1 ya propana, kwa hiyo hutengenezwa 0,6 mol, si 0,2. Kisha zidisha kwa 44: 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g methani = 32 ÷ 16 = 2 mol. Mlinganyo unatoa 1 mol CO₂ kwa moli ya CH₄, hivyo 2 mol. Kisha 2 × 44 = 88 g.",
    "Badilisha methani kuwa moli (32 ÷ 16 = 2 mol). Uwiano ni 1:1, kwa hiyo hutengenezwa 2 mol CO₂; kuzidisha kwa 44 kunatoa 88 g. Kuzidisha tena kwa 2 (176 g) au kuhesabu 32 × 44 kunasahau kubadilisha kuwa moli na kutumia uwiano.",
  ],
  "energy-changes:a1": [
    "Vifungo vilivyovunjika: 436 + 193 = 629 kJ/mol. Vifungo vilivyoundwa: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (kutoa joto).",
    "Tumia ΔH = nishati ya vifungo vilivyovunjika − nishati ya vifungo vilivyoundwa: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Kupindua kutoa kunatoa +103; ishara hasi inaonyesha nishati inatolewa. Kusahau 2 kwenye H–Br mbili kunakosea jibu.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Zidisha uzito kwa gramu, uwezo maalum wa joto na mabadiliko ya joto: 50,0 × 4,18 × 4,0 = 836 J. Kusahau 4,0 au kubadilisha uzito kuwa kg kabla ya kutumia 4,18 J/g °C kunatoa jibu lisilo sahihi; kipimo ni J, si kJ.",
  ],
  "cells:a3": [
    "Mitokondria hutoa nishati kutoka glukosi kupitia upumuaji wa seli.",
    "Upumuaji wa seli unaotoa nishati kutoka glukosi hufanyika kwenye mitokondria. Kiini huhifadhi maelekezo na hakitoi nishati; kutaja organeli nyingine ni kukosea kazi.",
  ],
  "photosynthesis:a5": [
    "Zaidi ya 20 mwanga hauzuii tena: kasi haiongezeki. Kipengele kingine, kama kiwango cha CO₂ au joto, huamua sehemu tambarare; mwanga zaidi hauwezi kuongeza kasi kwa ujumla.",
    "Sehemu tambarare inamaanisha kipengele cha mhimili (mwanga) hakizuii tena. Taja kipengele kingine (CO₂ au joto) na eleza kuwa kimejaa au kinapungukiwa. Kusema mwanga zaidi huongeza kasi kinapingana na sehemu tambarare ya grafu.",
  ],
  "sound-acoustics:a1": [
    "Sauti husafiri kwenda na kurudi: 340 × 0,8 = 272 m. Umbali hadi ukutani ni nusu: 136 m.",
    "Mwangwi huenda ukutani na kurudi, kwa hiyo 340 × 0,8 = 272 m ni umbali wote. Gawanya kwa 2 kupata umbali hadi ukutani: 136 m. Kujibu 272 m kunasahau safari ya kurudi.",
  ],
  "sound-acoustics:a2": [
    "Kutoka v = fλ, λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Andika tena v = fλ kama λ = v ÷ f: 340 ÷ 250 = 1,36 m. Kuzidisha 340 × 250 kunatoa namba kubwa sana; urefu wa wimbi ni umbali wa mzunguko mmoja na lazima uwe mdogo.",
  ],
  "circle-area-arc:a1": [
    "Sekta ni 60/360 = 1/6 ya mduara mzima: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Tumia sehemu ya pembe: 60/360 = 1/6 ya eneo la mduara. (1/6) × 36π = 6π cm². Kutumia fomula ya mzingo (12π) au kusahau sehemu kunatoa eneo lisilo sahihi.",
  ],
  "circle-area-arc:a2": [
    "Urefu wa upinde = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "Sehemu ni ile ile 1/6, lakini sasa ya mzingo 2πr = 12π: 12π ÷ 6 = 2π cm. Kutumia πr² (eneo la sekta) badala ya mzingo ni kuchanganya fomula mbili.",
  ],
  "work-power:a1": [
    "Uzito ni 5 × 9,8 = 49 N. Kazi = nguvu × umbali = 49 × 2,0 = 98 J.",
    "Hesabu uzito kwa g kwanza: 5 × 9,8 = 49 N. Kisha zidisha kwa urefu: 49 × 2,0 = 98 J. Kutumia uzito wa 5 kg kama nguvu kunasahau kuzidisha kwa 9,8; kipimo cha kazi ni jaule (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "Nguvu ni nishati iliyohamishwa ikigawanywa na muda: 900 ÷ 6,0 = 150 W. Kuzidisha 900 × 6 kunatoa namba kubwa mno; kipimo cha nguvu ni wati (W).",
  ],
  "work-power:a4": [
    "Ufanisi = matumizi halisi ÷ pembejeo jumla = 375 ÷ 500 = 0,75 (au 75%), na 0,75 < 1 kwa sababu sehemu ya nishati hupotea.",
    "Gawanya matumizi halisi kwa pembejeo jumla: 375 ÷ 500 = 0,75. Ufanisi huwa chini ya 1 (au 100%) kwa sababu nishati ya manufaa haiwezi kuzidi iliyoingizwa. Kupindua sehemu (500/375) kunatoa zaidi ya 1, jambo lisilowezekana.",
  ],
  "addition:a1": [
    "6 + 8 = 14: andika 4 na kumbuka 1 ya makumi. 7 + 4 + 1 = 12 makumi. Jibu: 124.",
    "Kwenye mamoja, 6 + 8 = 14: andika 4 na peleka 1 kwa makumi. Kisha 7 + 4 + 1 = 12: jibu ni 124. Kusahau ile ya kukumbuka kunatoa 114; kuhesabu 76 + 8 = 84 kunasahau 40.",
  ],
  "subtraction:a1": [
    "400 − 86: azima mia moja (makumi 10), kisha azima teni moja (mamoja 10). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Jibu: 314.",
    "Kwenye mamoja hukuwezi 0 − 6, kwa hiyo unakopa: 400 inakuwa mamia 3, makumi 9 na mamoja 10. Ndipo 10 − 6 = 4 na 9 − 8 = 1; inabaki 314. Kuandika 6 kwa 0 − 6 au kusahau kutoa kilichokopwa kunakosea jibu.",
  ],
  "division:a1": [
    "252 ÷ 7: makumi 25 ÷ 7 = makumi 3 na kubaki makumi 4; mamoja 42 ÷ 7 = 6. Jibu: 36.",
    "Gawanya mamia na makumi: 252 ni makumi 25. 25 ÷ 7 = makumi 3 na kubaki makumi 4, ambayo ni mamoja 40: 42 ÷ 7 = 6. Jibu 36. Ukiacha masazo ya makumi bila kuyabadilisha kuwa mamoja, jibu linakosea.",
  ],
  "division:a4": [
    "263 ÷ 6: makumi 26 ÷ 6 = makumi 4 (baki 2); mamoja 23 ÷ 6 = 3 na baki 5. Gawio 43, baki 5. Hakiki: 43 × 6 + 5 = 263.",
    "Gawanya makumi (26 ÷ 6 = 4, baki 2 ya makumi inakuwa mamoja 23), kisha mamoja (23 ÷ 6 = 3, baki 5). Gawio 43 na baki 5. Baki lazima iwe ndogo kuliko kigawanyo 6; ukipata 8, bado kuna 6 moja zaidi.",
  ],
  "ratio:a1": [
    "Gawanya pande zote kwa 15: 45 ÷ 15 = 3 na 60 ÷ 15 = 4. Uwiano ni 3 : 4.",
    "Kurahisisha ni kugawanya pande zote kwa namba moja, hapa 15: 45 : 60 = 3 : 4. Kutoa upande mmoja kwa mwingine au kugawanya upande mmoja tu hubadilisha thamani ya uwiano.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 sehemu sawa. Sehemu moja ni 72 ÷ 9 = 8. Hivyo 5 × 8 = 40 na 4 × 8 = 32.",
    "Jumlisha namba za uwiano (5 + 4 = 9), gawanya 72 kwa 9 kupata sehemu moja (8), kisha zidisha: 40 na 32. Kugawanya 72 kwa 5 au 4 kando kunatoa sehemu ambazo hazijumlishwi kuwa 72.",
  ],
};
