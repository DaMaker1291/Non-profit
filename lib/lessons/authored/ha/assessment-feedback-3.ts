import type { HausaFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Hausa item feedback, batch 3: proportion, rounding, algebra, functions, trigonometry and ecology. */
export const HA_ASSESSMENT_FEEDBACK_3: Record<string, HausaFeedbackPair> = {
  "proportion:a1": [
    "A dangantaka madaidaiciya rabo yana tsayawa: k = 18 ÷ 6 = 3. Idan x = 10, y = 3 × 10 = 30.",
    "Nemo mai ninkawa daga jikin da aka bayar: 18 ÷ 6 = 3. Don haka y = 3x, kuma idan x = 10, y = 30. Ƙara bambanci (10 − 6 = 4) a kan 18 yana ba da 22, wanda yake ɗaukan bambanci ne yake tsayawa ba rabo ba.",
  ],
  "proportion:a3": [
    "A dangantaka jujjuya jimirin yana tsayawa: k = 3 × 4 = 12. Idan x = 6, y = 12 ÷ 6 = 2.",
    "A dangantaka jujjuya x × y ba ya canzawa: 3 × 4 = 12, don haka idan x = 6, y = 12 ÷ 6 = 2. Ɗaukarta kamar madaidaiciya da ninka y har 8 yana manta idan x ta ƙaru y dole ta ragu.",
  ],
  "rounding:a1": [
    "Zuwa gida biyu na goma, 0,649 yana hawa domin lamba ta uku 9 ce: 0,65.",
    "Lambar goma ta uku 9 ce, ta fi 5 girma, don haka gidan ɗari na goma yana ƙaruwa: 0,65. Rubuta 0,6 gida ɗaya ne kawai; 0,64 tana karanta ta uku kuskure; 0,650 tana da gida uku.",
  ],
  "standard-form:a1": [
    "Matsar da waƙafi gida bakwai ka samu 8,2: 0,00000082 = 8,2 × 10⁻⁷.",
    "Lamba ta farko mai ma'ana ita ce 8,2 kuma waƙafi yana matsawa gida 7, don haka maɗaukaki −7 ne. Maɗaukaki tabbatacce yana nuna babbar lamba; ƙidaya gida 8 yana ba da maɗaukaki mara kyau.",
  ],
  "standard-form:a3": [
    "Ninka ƙididdiga (2,4 × 5 = 12) ka haɗa maɗauka (10³ × 10⁴ = 10⁷). Sannan 12 × 10⁷ = 1,2 × 10⁸.",
    "Ninka lambobin (12) ka haɗa maɗauka (10⁷). Da yake ƙididdiga dole ta kasance tsakanin 1 da 10, sake rubuta 12 × 10⁷ a matsayin 1,2 × 10⁸. Barin 12 × 10⁷ ba siffar ma'auni ba ce; ninka maɗauka maimakon haɗawa yana ba da 10¹².",
  ],
  "inequalities:a1": [
    "Raba ɓangarorin biyu da −5 ka juya alamar: −5x ≥ 20 ta zama x ≤ −4.",
    "Idan ka raba rashin daidaito da lamba mara kyau, alamar tana juyewa: −5x ≥ 20 yana ba da x ≤ −4. Barin ≥ yana ba da x ≥ −4, amma gwada x = −5: 25 ≥ 20 gaskiya ne, don haka amsar tana ɗaukar lambobin da suka fi −4 ƙasa.",
  ],
  "inequalities:a3": [
    "Warware sarkar: cire 3 (−4 ≤ 2x < 6), raba da 2 (−2 ≤ x < 3). Lambobin −2, −1, 0, 1, 2 suna ba da daraja 5.",
    "Yi a sassa uku: −1 − 3 = −4 da 9 − 3 = 6, don haka −4 ≤ 2x < 6 sannan −2 ≤ x < 3. Ƙidaya lambobin cikakke daga −2 zuwa ƙasa da 3: daraja 5. Haɗa 3 ko farawa daga −1 yana kuskure ƙidaya.",
  ],
  "simultaneous:a1": [
    "Haɗa lissafan biyu: y da −y suna kawar da juna, ya rage 2x = 14, don haka x = 7. Daga x + y = 12, y = 5. Tabbatarwa: 7 + 5 = 12 da 7 − 5 = 2.",
    "Haɗawa yana kawar da y domin +y da −y suna soke juna: 2x = 14 da x = 7. Idan ka saka, y = 5. Cirewa yana kawar da x (2y = 10, y = 5) kuma har yanzu ana bukatar saka; kuskuren alama wajen kawarwa ya zama ruwan dare.",
  ],
  "simultaneous:a3": [
    "Saka y = x + 2 a cikin 2x + y = 11: 3x + 2 = 11, don haka 3x = 9, x = 3 da y = 5.",
    "Canza y da x + 2 a lissafi na biyu: 2x + x + 2 = 11, don haka 3x = 9 da x = 3. Sannan y = 3 + 2 = 5. Saka a lissafin da bai dace ba ko manta 2 yana ba da wani x.",
  ],
  "sequences:a1": [
    "Saka n = 12 a cikin 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "Kashi na 12 yana amfani da n = 12, ba n = 10 ba: 5 × 12 − 2 = 58. Yin 5 × 10 − 2 yana ba da 48, wanda shine kashi na 10.",
  ],
  "sequences:a3": [
    "Kowane kashi rabin wanda ya gabata ne: rabo 1/2, don haka 10 × 1/2 = 5.",
    "Jerin na ninkawa ne da rabo 1/2, ba na haɗawa ba: 80 → 40 → 20 → 10 ana rabawa da 2 kowane lokaci, don haka na gaba 10 ÷ 2 = 5, ba 0 ba (wanda zai fito daga cire 10).",
  ],
  "sim-equations-quad:a1": [
    "Saka y = x + 6: x² − x − 6 = 0, ko (x − 3)(x + 2) = 0. x = 3 ko −2; layin yana ba da y = 9 da 4: (3, 9) da (−2, 4).",
    "A wurin haɗuwa dukkanin maganganun biyu suna ba da y ɗaya: x + 6 = x², don haka x² − x − 6 = 0. Fassara zuwa (x − 3)(x + 2) ka samu x = 3 da −2, sannan yi amfani da y = x + 6. Manta haɗa kowane x da y na layin kuskure ne da aka saba.",
  ],
  "sim-equations-quad:a3": [
    "y ana ɗaukarsa daga layin y = x + 1: x = 1 yana ba da y = 2, x = 4 yana ba da y = 5, don haka (1, 2) da (4, 5).",
    "Ɗalibin ya kwafi x a matsayin y. Saka kowane x a cikin y = x + 1: 1 + 1 = 2 da 4 + 1 = 5, ka samu (1, 2) da (4, 5). Tabbatar da kan lanƙwasa ma; (1, 1) ba ya kan layin.",
  ],
  "functions:a1": [
    "Saka x da kowace daraja: f(3) = 4 × 3 − 1 = 11 da f(−1) = 4 × (−1) − 1 = −5.",
    "Canza x da darajar da ake nema: 4 × 3 − 1 = 11 da 4 × (−1) − 1 = −5. Manta cewa 4 × (−1) mara kyau ne ko ɗaukar murabba'in abin da aka saka yana ba da daraja mara kyau ga f(−1).",
  ],
  "functions:a3": [
    "(a) Lamba ta ƙasa ba za ta zama sifili ba, don haka x ≠ 5. (b) Tushe yana bukatar magana mara cirewa: x + 3 ≥ 0, wato x ≥ −3.",
    "A (a), warware x − 5 = 0 don samun darajar da aka cire x = 5. A (b), abin da ke cikin tushe dole ya kai aƙalla sifili: x + 3 ≥ 0, don haka x ≥ −3. Rubuta x ≤ −3 yana juya rashin daidaiton; watsi da sharadi yana barin yankin da bai cika ba.",
  ],
  "trig-ratios:a1": [
    "Da gefen mafi tsawo 20 cm: gaba = 20 × sin 28° ≈ 9,39 cm da kusa = 20 × cos 28° ≈ 17,66 cm.",
    "Yi amfani da SOH da CAH da gefen mafi tsawo: gaba = 20 sin 28° ≈ 9,39 cm, kusa = 20 cos 28° ≈ 17,66 cm. Musanya sin da cos ko amfani da tan ba tare da gefen mafi tsawo ba yana ba da gefe mara kyau; a nan gaba shi ne gajere.",
  ],
  "trig-ratios:a3": [
    "tan θ = gaba ÷ kusa = 9/40 = 0,225. Don kusurwa, yi amfani da tan juyawa a darajoji: θ ≈ 12,68°.",
    "TOA tana ba da tan θ = 9/40 = 0,225. Tan juyawa (tan⁻¹) a yanayin darajoji yana mai da wannan lamba kusurwa: θ ≈ 12,68°. Raba 40 da 9 yana ba da 79,7° kuma manta juyawa yana barin 0,225, wadda ba kusurwa ba ce.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, don haka cos θ = 24/25 (tabbatacce domin θ ƙarama ce). Sannan tan θ = sin θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Yi amfani da sin²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, don haka cos θ = 24/25 ga kusurwa ƙarama. Sannan tan θ = sin θ ÷ cos θ = 7/24. Cos mara kyau ko tan θ = 24/7 yana fitowa daga kwata mara kyau ko raba cos da sin.",
  ],
  "trig-identity:a3": [
    "Kusurwar misali 60°. Cos mara kyau ne a kwata na biyu da na uku: θ = 180° − 60° = 120° ko θ = 180° + 60° = 240°.",
    "Nemo kusurwar misali da cos 60° = 1/2. Cos mara kyau ne a kwata na biyu da na uku, don haka θ = 180° − 60° = 120° da θ = 180° + 60° = 240°. Ba da 60° ko 300° kawai alama ce mara kyau; ba da 120° kawai yana manta amsa ta biyu.",
  ],
  "circle-theorems:a1": [
    "Kusurwar tsakiya ninki biyu ne na kusurwar kan zagaye a kan baka ɗaya: 146° = 2 × ∠ACB, don haka ∠ACB = 73°.",
    "∠AOB (tsakiya) = 2 × ∠ACB (zagaye), don haka raba 146° da 2 ka samu 73°. Ninka har 292° yana juya ka'idar; kusurwar kan zagaye ita ce ƙarama.",
  ],
  "circle-theorems:a3": [
    "Kusurwoyin da ke fuskantar juna a cikin kusurwa huɗu na da'ira jimillarsu 180° ce: 4x + 2x + 30 = 180, don haka 6x = 150 da x = 25. Kusurwoyin 4 × 25 = 100° da 2 × 25 + 30 = 80°.",
    "Kusurwoyin da ke fuskantar juna a cikin kusurwa huɗu na da'ira jimillarsu 180 ce: 4x + (2x + 30) = 180. Warware 6x = 150, x = 25, sannan saka: 100° da 80°, waɗanda jimillarsu 180° ce. Sanya jimillar 360 ko manta +30 yana ba da x mara kyau.",
  ],
  "biodiversity:a2": [
    "Raba adadin da yankin murabba'in: 18 ÷ 0,25 = 72 furanni a kowane mita murabba'i.",
    "Murabba'in awo yana da 0,25 m², don haka raba adadin da wannan yankin: 18 ÷ 0,25 = 72 a kowane m². Ninka 18 da 0,25 yana ba da 4,5, wanda bai kai furanni 18 da aka ƙidaya ba, don haka ba zai zama yawan ba.",
  ],
  "biodiversity:a3": [
    "Dukan dazuzzukan biyu suna da yawan nau'i ɗaya (nau'i shida). Daji X ya fi bambancin halittu domin halittunsa sun rarrabu daidai; daji Y wani nau'i ɗaya ne ya mamaye shi.",
    "Yawan nau'i daidai ne (nau'i shida kowanne), don haka amsar ta dogara da daidaiton rarrabuwa. Daji X adadin kowane nau'i kusan ɗaya ne, don haka ya fi bambancin halittu; daji Y wani nau'i ɗaya ne ya mamaye shi. Zaɓar Y ko ambaton yawan nau'i kawai hujja ce mara kyau.",
  ],
};
