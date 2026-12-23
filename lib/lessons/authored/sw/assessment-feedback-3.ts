import type { SwahiliFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Swahili item feedback, batch 3: proportion, rounding, algebra, functions, trigonometry and ecology. */
export const SW_ASSESSMENT_FEEDBACK_3: Record<string, SwahiliFeedbackPair> = {
  "proportion:a1": [
    "Kwa uwiano sawa uwiano wa pande hubaki: k = 18 ÷ 6 = 3. Kwa x = 10, y = 3 × 10 = 30.",
    "Tafuta kizidishi kutoka jozi uliyopewa: 18 ÷ 6 = 3. Hivyo y = 3x, na kwa x = 10, y = 30. Kuongeza tofauti (10 − 6 = 4) kwa 18 kunatoa 22, ambayo inadhani tofauti hubaki badala ya uwiano.",
  ],
  "proportion:a3": [
    "Kwa uwiano kinyume bidhaa hubaki: k = 3 × 4 = 12. Kwa x = 6, y = 12 ÷ 6 = 2.",
    "Kwa uwiano kinyume x × y haibadiliki: 3 × 4 = 12, hivyo kwa x = 6, y = 12 ÷ 6 = 2. Kuchukulia kama uwiano sawa na kuongeza y hadi 8 kunasahau kuwa x inapoongezeka y lazima ipungue.",
  ],
  "rounding:a1": [
    "Kwa nafasi mbili za desimali, 0,649 huzungushwa juu kwa sababu tarakimu ya tatu ni 9: 0,65.",
    "Tarakimu ya tatu ya desimali ni 9, kubwa kuliko 5, kwa hiyo nafasi ya mia inapanda: 0,65. Kuandika 0,6 ni nafasi moja tu; 0,64 inakosea kusoma ya tatu; 0,650 ina nafasi tatu.",
  ],
  "standard-form:a1": [
    "Sogeza koma nafasi saba kupata 8,2: 0,00000082 = 8,2 × 10⁻⁷.",
    "Tarakimu muhimu ya kwanza ni 8,2 na koma inasogea nafasi 7, hivyo kipeo ni −7. Kipeo chanya kinaonyesha namba kubwa; kuhesabu nafasi 8 kunatoa kipeo kisicho sahihi.",
  ],
  "standard-form:a3": [
    "Zidisha vigawo (2,4 × 5 = 12) na jumlisha vipeo (10³ × 10⁴ = 10⁷). Kisha 12 × 10⁷ = 1,2 × 10⁸.",
    "Zidisha namba (12) na jumlisha vipeo (10⁷). Kwa kuwa kigawo lazima kiwe kati ya 1 na 10, andika tena 12 × 10⁷ kama 1,2 × 10⁸. Kuacha 12 × 10⁷ si fomu sanifu; kuzidisha vipeo badala ya kuvijumlisha kunatoa 10¹².",
  ],
  "inequalities:a1": [
    "Gawanya pande zote kwa −5 na pindua ishara: −5x ≥ 20 inakuwa x ≤ −4.",
    "Unapogawanya usawa kwa namba hasi, ishara hupinduka: −5x ≥ 20 inatoa x ≤ −4. Ukibaki na ≥ unapata x ≥ −4, lakini jaribu x = −5: 25 ≥ 20 ni kweli, kwa hiyo suluhisho linajumuisha namba ndogo kuliko −4.",
  ],
  "inequalities:a3": [
    "Tatua mnyororo: toa 3 (−4 ≤ 2x < 6), gawanya kwa 2 (−2 ≤ x < 3). Namba −2, −1, 0, 1, 2 zinatoa thamani 5.",
    "Fanya sehemu zote tatu: −1 − 3 = −4 na 9 − 3 = 6, hivyo −4 ≤ 2x < 6 kisha −2 ≤ x < 3. Hesabu namba kamili kuanzia −2 hadi chini ya 3: thamani 5. Kujumuisha 3 au kuanzia −1 kunakosea hesabu.",
  ],
  "simultaneous:a1": [
    "Jumlisha milinganyo yote: y na −y hughairiana, inabaki 2x = 14, hivyo x = 7. Kutoka x + y = 12, y = 5. Hakiki: 7 + 5 = 12 na 7 − 5 = 2.",
    "Kujumlisha huondoa y kwa sababu +y na −y hufuta: 2x = 14 na x = 7. Ukibadilisha unapata y = 5. Kutoa huondoa x (2y = 10, y = 5) na bado unahitaji kubadilisha; makosa ya ishara wakati wa kuondoa ni ya kawaida.",
  ],
  "simultaneous:a3": [
    "Badilisha y = x + 2 kwenye 2x + y = 11: 3x + 2 = 11, hivyo 3x = 9, x = 3 na y = 5.",
    "Badilisha y kwa x + 2 kwenye mlinganyo wa pili: 2x + x + 2 = 11, hivyo 3x = 9 na x = 3. Kisha y = 3 + 2 = 5. Kubadilisha kwenye mlinganyo usiofaa au kusahau 2 kunatoa x nyingine.",
  ],
  "sequences:a1": [
    "Badilisha n = 12 kwenye 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "Kipengele cha 12 kinatumia n = 12, si n = 10: 5 × 12 − 2 = 58. Kuhesabu 5 × 10 − 2 kunatoa 48, ambayo ni kipengele cha 10.",
  ],
  "sequences:a3": [
    "Kila kipengele ni nusu ya kilichopita: uwiano 1/2, hivyo 10 × 1/2 = 5.",
    "Mfululizo ni wa kizidishi kwa uwiano 1/2, si wa kujumlisha: 80 → 40 → 20 → 10 hugawanywa kwa 2 kila mara, hivyo kinachofuata ni 10 ÷ 2 = 5, si 0 (ambayo ingetoka kwa kutoa 10).",
  ],
  "sim-equations-quad:a1": [
    "Badilisha y = x + 6: x² − x − 6 = 0, yaani (x − 3)(x + 2) = 0. x = 3 au −2; mstari unatoa y = 9 na 4: (3, 9) na (−2, 4).",
    "Kwenye sehemu ya kukutana usemi wote hutoa y sawa: x + 6 = x², hivyo x² − x − 6 = 0. Fumbua kuwa (x − 3)(x + 2) kupata x = 3 na −2, kisha tumia y = x + 6. Kusahau kuoanisha kila x na y yake ya mstari ni kosa la kawaida.",
  ],
  "sim-equations-quad:a3": [
    "Y huchukuliwa kutoka mstari y = x + 1: x = 1 hutoa y = 2 na x = 4 hutoa y = 5, hivyo (1, 2) na (4, 5).",
    "Mwanafunzi alinakili x kama y. Badilisha kila x kwenye y = x + 1: 1 + 1 = 2 na 4 + 1 = 5, kupata (1, 2) na (4, 5). Hakiki pia kwenye mzingo; (1, 1) haiko kwenye mstari.",
  ],
  "functions:a1": [
    "Badilisha x kwa kila thamani: f(3) = 4 × 3 − 1 = 11 na f(−1) = 4 × (−1) − 1 = −5.",
    "Badilisha x kwa thamani inayotakiwa: 4 × 3 − 1 = 11 na 4 × (−1) − 1 = −5. Kusahau kuwa 4 × (−1) ni hasi au kupiga pembejeo mraba kunatoa thamani isiyo sahihi kwa f(−1).",
  ],
  "functions:a3": [
    "(a) Namba ya chini haiwezi kuwa sifuri, hivyo x ≠ 5. (b) Kipeuo kinahitaji usemi usio hasi: x + 3 ≥ 0, yaani x ≥ −3.",
    "Kwa (a), tatua x − 5 = 0 kupata thamani iliyotengwa x = 5. Kwa (b), kilicho ndani ya kipeuo lazima kiwe angalau sifuri: x + 3 ≥ 0, hivyo x ≥ −3. Kuandika x ≤ −3 kunapindua ishara; kupuuza sharti kunafanya kikoa kikosekane.",
  ],
  "trig-ratios:a1": [
    "Kwa hipotenus 20 cm: kinyume = 20 × sin 28° ≈ 9,39 cm na karibu = 20 × cos 28° ≈ 17,66 cm.",
    "Tumia SOH na CAH na hipotenus: kinyume = 20 sin 28° ≈ 9,39 cm, karibu = 20 cos 28° ≈ 17,66 cm. Kubadilisha sin na cos au kutumia tan bila hipotenus kunatoa upande usio sahihi; hapa kinyume ni upande mfupi.",
  ],
  "trig-ratios:a3": [
    "tan θ = kinyume ÷ karibu = 9/40 = 0,225. Kwa pembe, tumia tan kinyume katika digrii: θ ≈ 12,68°.",
    "TOA inatoa tan θ = 9/40 = 0,225. Tan kinyume (tan⁻¹) katika hali ya digrii hubadilisha namba hiyo kuwa pembe: θ ≈ 12,68°. Kugawanya 40 kwa 9 kunatoa 79,7° na kusahau kinyume kunaacha 0,225, ambayo si pembe.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, hivyo cos θ = 24/25 (chanya kwa sababu θ ni kali). Kisha tan θ = sin θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Tumia sin²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, hivyo cos θ = 24/25 kwa pembe kali. Kisha tan θ = sin θ ÷ cos θ = 7/24. Cos hasi au tan θ = 24/7 vinatoka kwa robo isiyo sahihi au kugawanya cos kwa sin.",
  ],
  "trig-identity:a3": [
    "Pembe ya rejeleo ni 60°. Cos ni hasi kwenye robo ya pili na ya tatu: θ = 180° − 60° = 120° au θ = 180° + 60° = 240°.",
    "Tafuta pembe ya rejeleo kwa cos 60° = 1/2. Cos ni hasi kwenye robo ya pili na ya tatu, hivyo θ = 180° − 60° = 120° na θ = 180° + 60° = 240°. Kutoa 60° au 300° tu ni ishara isiyo sahihi; kutoa 120° tu kunasahau suluhisho la pili.",
  ],
  "circle-theorems:a1": [
    "Pembe ya katikati ni mara mbili ya pembe ya mzingo kwa upinde uleule: 146° = 2 × ∠ACB, hivyo ∠ACB = 73°.",
    "∠AOB (katikati) = 2 × ∠ACB (mzingo), kwa hiyo gawanya 146° kwa 2 kupata 73°. Kuzidisha mara mbili hadi 292° kunatumia nadharia kinyume; pembe ya mzingo ni ndogo.",
  ],
  "circle-theorems:a3": [
    "Pembe zinazokabiliana za pembe nne iliyoandikwa hujumlishwa hadi 180°: 4x + 2x + 30 = 180, hivyo 6x = 150 na x = 25. Pembe ni 4 × 25 = 100° na 2 × 25 + 30 = 80°.",
    "Pembe zinazokabiliana za pembe nne iliyoandikwa hujumlishwa hadi 180: 4x + (2x + 30) = 180. Tatua 6x = 150, x = 25, kisha badilisha: 100° na 80°, jumla 180°. Kuweka jumla 360 au kusahau +30 kunatoa x isiyo sahihi.",
  ],
  "biodiversity:a2": [
    "Gawanya hesabu kwa eneo la mraba: 18 ÷ 0,25 = 72 maua kwa mita ya mraba.",
    "Mraba wa sampuli una 0,25 m², kwa hiyo gawanya hesabu kwa eneo hilo: 18 ÷ 0,25 = 72 kwa m². Kuzidisha 18 kwa 0,25 kunatoa 4,5, ndogo kuliko maua 18 yaliyohesabiwa, hivyo hiyo haiwezi kuwa msongamano.",
  ],
  "biodiversity:a3": [
    "Misitu yote miwili ina utajiri sawa (spishi sita). Msitu X una bioanuwai zaidi kwa sababu watu wake wamesambazwa kwa usawa; msitu Y unatawaliwa na spishi moja.",
    "Utajiri ni sawa (spishi sita kila mmoja), kwa hiyo jibu linategemea usawa wa mgawanyo. Msitu X una idadi inayokaribiana kwa kila spishi, hivyo una bioanuwai zaidi; msitu Y unatawaliwa na spishi moja. Kuchagua Y au kutaja utajiri tu ni hoja isiyo sahihi.",
  ],
};
