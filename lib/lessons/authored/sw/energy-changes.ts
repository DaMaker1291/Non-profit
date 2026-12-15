import type { AuthoredLesson } from "../../../lesson-contract";
import { CHEMISTRY_ENERGY_CHANGES } from "../chemistry-energy-changes";

// RASIMU YA KISWAHILI — Batch 42. Bado mwalimu asilia wa Kiswahili hajakagua.
// Tafsiri hii inafuata muundo na hesabu za somo la Kiingereza.
export const SWAHILI_LESSON: AuthoredLesson = {
  ...CHEMISTRY_ENERGY_CHANGES,
  curriculum: {
    reference:
      "GCSE Chemistry, mabadiliko ya nishati: mimenuko ya kutoa joto na kufyonza joto, nishati ya vifungo, profaili ya mmenyuko na upimaji wa joto (calorimetry)",
    level: "Key Stage 3 hadi GCSE",
    note:
      "Wigo umeorodheshwa dhidi ya maudhui rasmi ya mabadiliko ya nishati. Maelezo, mifano, mazoezi na tathmini zote ni asilia; hakuna maandishi ya muhtasari, swali la mtihani au mpango wa alama yaliyonakiliwa.",
  },
  objectives: [
    {
      statement:
        "Panga mmenyuko kama kutoa joto au kufyonza joto. Tumia mabadiliko ya halijoto na ishara ya ΔH. Sema ishara inaeleza nini.",
      evidence:
        "Kwa kifaa cha kutosha mkono, kifuko cha baridi na mwako wa methani, mwanafunzi anasema kama mazingira yanapata joto au baridi, anatoa ishara ya ΔH, na anaeleza kwamba ishara inaelezea mfumo badala ya kipimajoto.",
    },
    {
      statement:
        "Hesabu ΔH kutoka kwa enthalpi za vifungo. Sema kwa nini jibu ni makadirio tu.",
      evidence:
        "Kwa H₂ + Cl₂ → 2HCl, mwanafunzi anaongeza vifungo vilivyovunjika (436 + 243 = 679), anaongeza vifungo vilivyoundwa (2 × 432 = 864), anaripoti ΔH = −185 kJ/mol na kusema kwamba wastani wa enthalpi za vifungo hufanya jibu kuwa makadirio.",
    },
    {
      statement:
        "Tumia q = m c ΔT kupata joto lililotolewa au kupokelewa. Gawanya kwa moli kupata ΔH kwa kila moli.",
      evidence:
        "Mwanafunzi anahesabu q kwa masi na kupanda kwa halijoto vilivyotolewa, anabadilisha joule kuwa kilojoule, anagawanya kwa kiasi kilichoitikia, na kuweka ishara kutokana na kama maji yalipata joto au baridi.",
    },
    {
      statement:
        "Tofautisha nishati ya uanzishaji (activation energy) na ΔH kwenye profaili ya mmenyuko. Sema kichocheo hubadilisha nini.",
      evidence:
        "Mwanafunzi anamarkia Eₐ kama kupanda kutoka kwa vitu vinavyoitikia hadi kwenye kilele na ΔH kama tofauti kati ya kiwango cha vinavyoitikia na kiwango cha bidhaa, kisha anasema kwamba kichocheo kinapunguza Eₐ bila kusogeza kiwango chochote.",
    },
  ],
  priorKnowledge: {
    ...CHEMISTRY_ENERGY_CHANGES.priorKnowledge,
    check: [
      {
        id: "d1",
        question:
          "Hidrojeni na oksijeni hawaitikii kwa halijoto ya chumba. Mmenyuko hutoa nishati nyingi. Kwa nini haufanyiki?",
        answer:
          "Molekuli lazima zigongane kwanza. Mgongano lazima uwe na nishati ya kutosha kuvunja vifungo. Kisha vifungo vipya vinaweza kuundwa. Kwa halijoto ya chumba migongano michache sana ina nishati hiyo. Kwa hiyo mmenyuko ni wa polepole sana. Bado hutoa nishati kwa jumla. Ni wa polepole mno kuonekana.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "Mpira unaanguka, unagonga sakafu na kusimama. Nishati yake iliharibiwa? Sema ilienda wapi.",
        answer:
          "Hapana. Hifadhi ya nishati ya mwendo ya mpira iliisha. Nishati ilihamia kwenye hifadhi ya joto ya mpira, sakafu na hewa. Sehemu yake ikawa sauti. Jumla ya nishati ya mfumo mpana ni ile ile.",
        targets: ["energy-conservation"],
      },
    ],
  },
  introduction: {
    hook:
      "Fungua kifaa cha kutosha mkono na kinapata joto. Vunja kifuko cha baridi na kinapata baridi. Vyote ni mimenuko ya kemikali. Hakuna kinachochomekwa kwenye umeme. Tofauti ni mwelekeo wa nishati. Katika kifaa cha kutosha mkono, bidhaa zina enthalpi ndogo kuliko vinavyoitikia. Nishati iliyobaki hutoka kama joto. Katika kifuko cha baridi, bidhaa zina enthalpi zaidi. Nishati hiyo ya ziada hutoka kwenye mkono wako.",
    why:
      "Mabadiliko ya nishati ndiyo namna kemia inavyojilipia. Mafuta yana manufaa kwa sababu kuyachoma hutoa nishati. Kifuko cha baridi kina manufaa kwa sababu kuyeyusha chumvi hufyonza nishati. Hesabu hiyo hiyo inaelezea profaili ya mmenyuko. Inaelezea kwa nini profaili ina kilima. Inaelezea kwa nini kichocheo hufanya mmenyuko kuwa haraka. Hakifanyi mmenyuko kutoa nishati zaidi. Pia inaelezea matokeo ya upimaji wa joto. Kupanda kwa halijoto lazima kugawanywe kwa kiasi kilichoitikia. Ufafanuzi mmoja wa kutoa joto hauwezi kujibu maswali hayo.",
  },
  explanation: [
    {
      heading: "Ishara ya ΔH inasema nishati ilienda upande gani",
      paragraphs: [
        "Enthalpi ni nishati ambayo mfumo unashikilia kwa shinikizo la mara kwa mara. Mmenyuko unaweza kubadilisha hifadhi hiyo. Bidhaa zinaweza kuwa chini kuliko vinavyoitikia. Zinaweza kuwa juu. ΔH ni tofauti. Ni bidhaa ukiondoa vinavyoitikia. Bidhaa zikiwa na enthalpi ndogo, ΔH ni hasi. Mmenyuko huo hutoa joto. Nishati iliyoondoka kwenye mfumo hupasha joto mazingira. Bidhaa zikiwa na enthalpi zaidi, ΔH ni chanya. Mmenyuko huo hufyonza joto. Huchukua nishati kutoka kwenye mazingira, kwa hiyo yanapata baridi.",
        "Kipimajoto husoma mazingira, si mfumo. Ndiyo sababu ishara inaweza kuonekana kinyume. Mmenyuko wa kutoa joto una ΔH hasi. Bado unafanya mmumunyo kuwa na joto zaidi. Mmenyuko wa kufyonza joto una ΔH chanya. Unafanya mmumunyo kuwa baridi zaidi. Mmenyuko usioonekana wa moto wala baridi unaweza bado kubadilisha nishati. Mabadiliko yanaweza kuwa madogo. Mmenyuko unaweza pia kuwa wa polepole. Joto basi hutoka haraka kama linavyofika.",
      ],
    },
    {
      heading: "Kuvunja vifungo hutumia nishati; kutengeneza vifungo huirudisha",
      paragraphs: [
        "Kifungo cha kovalent ni mpangilio thabiti wa elektroni zinazoshirikiwa. Kuvuta atomi kando hutumia nishati. Kwa hiyo kila kifungo kilichovunjika katika vinavyoitikia ni gharama. Kutengeneza kifungo kipya hutoa nishati. Kwa hiyo kila kifungo kilichoundwa katika bidhaa ni malipo. Mmenyuko hutoa joto wakati malipo ni makubwa kuliko gharama. Kuvunja kifungo hakutoa nishati. Daftari la jumla lina fedha nyingi za kuingia kuliko za kutoka.",
        "Enthalpi za vifungo (bond enthalpies) ni wastani. Kila moja hupimwa kwa kifungo katika hali ya gesi. Kwa hiyo jumla ni makadirio, si thamani kamili. Kifungo kile cha O–H kina enthalpi tofauti kidogo katika maji na katika alkoholi. Jedwali hutoa wastani wa viwanja vingi. Njia hii hutabiri ishara vizuri. Hutabiri ukubwa wa takriban vizuri pia. Haiwezi kuchukua nafasi ya chombo cha kupimia joto wakati thamani kamili inahitajika. Hesabu pia inadhani kwamba kila kifungo kilichoorodheshwa kinavunjika. Hiyo ni kweli kwa atomi. Mfumo wa hatua unaweza kuvunja vifungo tofauti.",
      ],
    },
    {
      heading: "Upimaji wa joto hupima joto, kisha moli huigawanya",
      paragraphs: [
        "Chombo kinachoshikilia maji huitwa chombo cha kupimia joto (calorimeter). Jaribio la upimaji wa joto (calorimetry) huruhusu mmenyuko kupasha joto au kupoza masi inayojulikana ya maji. Nishati inayobadilishana ni masi ya maji, mara uwezo wake maalum wa joto (specific heat capacity). Zidisha hiyo kwa mabadiliko ya halijoto. Uwezo maalum wa joto ni nishati inayohitajika kuongeza halijoto ya gramu moja kwa digrii moja Selsiasi. Kwa maji ni takriban joule 4.18 kwa gramu kwa digrii. Matokeo, q, ni joto la kiasi kilichoitikia katika jaribio hilo. Si joto la moli nzima.",
        "Ili kuripoti ΔH kwa kila moli, gawanya q kwa idadi ya moli zilizoitikia. Badilisha joule kuwa kilojoule kabla ya kuripoti kilojoule kwa moli. Kisha chagua ishara kutokana na mabadiliko ya halijoto. Kama maji yalipata joto, mmenyuko ulitoa joto. Kwa hiyo ΔH ni hasi. Mgawanyo ndipo majibu mengi yanakosea. q ni nishati ya jumla. Haina maana ya kwa kila moli hadi igawanywe kwa kiasi.",
      ],
    },
    {
      heading: "Profaili huonyesha kizuizi na tofauti",
      paragraphs: [
        "Profaili ya mmenyuko (reaction profile) hupanga nishati dhidi ya maendeleo ya mmenyuko. Vinavyoitikia viko kwenye kiwango kimoja. Bidhaa ziko kwenye kiwango kingine. Kati yao kuna kilele. Kupanda kutoka kwa vinavyoitikia hadi kwenye kilele ni nishati ya uanzishaji (activation energy). Hiyo ni nishati ndogo zaidi ambayo chembe zinazogongana zinahitaji kuanzisha mmenyuko. Tofauti kati ya viwango viwili ni ΔH. Hizo ni urefu mbili tofauti. Kuzichanganya ni kosa ambalo mchoro unaonyesha vizuri zaidi.",
        "Kichocheo hufungua njia nyingine. Hupunguza kilele, kwa hiyo migongano mingi ina nishati ya kutosha. Kasi kisha hupanda. Kichocheo hakisogezi kiwango cha vinavyoitikia wala cha bidhaa. Kwa hiyo ΔH haibadiliki. Kwa mmenyuko wa kutoa joto, bidhaa ziko chini ya vinavyoitikia. Kwa mmenyuko wa kufyonza joto ziko juu. Profaili ni mchoro wa haraka. Inaonyesha kizuizi na tofauti. Haionyeshi kila hatua ya mfumo halisi.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "Mlinganyo uliosawazishwa huamua ni vifungo ngapi vinavunjika na ngapi vinaundwa. Molekuli moja ya hidrojeni na molekuli moja ya klorini huvunja vifungo vitatu kwa jumla. Molekuli mbili za hidrojeni kloridi kisha huunda vifungo viwili vipya.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "Mlinganyo umesawazishwa. Kila upande una atomi mbili za hidrojeni na atomi mbili za klorini. Tumia H–H 436, Cl–Cl 243 na H–Cl 432 kJ/mol. Kisha ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "Mlinganyo wa upimaji wa joto huhesabu joto lililopatikana na maji. Masi lazima iwe kwa gramu. Uwezo maalum wa joto lazima uwe kwa joule kwa gramu kwa digrii. Mabadiliko ya halijoto lazima yawe kwa digrii Selsiasi. Matokeo ni kwa joule.",
      notation: "q = m × c × ΔT",
      caption:
        "Maji yana masi ya gramu 100 na hupata joto kwa 6.8 °C. Kisha q = 100 × 4.18 × 6.8 = 2842.4 J. Hilo ni joto la kiasi kilichoitikia. Bado si mabadiliko ya enthalpi kwa kila moli.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "Kwenye kilele, chembe zinazogongana zina nishati ya kutosha kuanza kuvunja vifungo vya zamani. Kilele ni hali ya mpito (transition state). Si bidhaa thabiti. Chembe zisizofikia kilele hutoroka zikiwa hazijabadilika. Ndiyo sababu mmenyuko unaofaa bado unaweza kuwa wa polepole.",
      notation: "vinavyoitikia → hali ya mpito → bidhaa",
      caption:
        "Kizuizi ni nishati ya uanzishaji. Tofauti kati ya kiwango cha vinavyoitikia na cha bidhaa ni ΔH. Kichocheo hupunguza kizuizi. Hakibadilishi tofauti.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "Daftari la vifungo ni kutoa, na mpangilio ni muhimu. Ongeza kila kifungo kilichovunjika katika vinavyoitikia. Ongeza kila kifungo kilichoundwa katika bidhaa. Kisha toa jumla ya pili kutoka ya kwanza. Matokeo hasi yanamaanisha kwamba vifungo vilivyoundwa vilitoa nishati zaidi kuliko vifungo vilivyovunjika vilivyofyonza.",
      notation: "ΔH = Σ(vifungo vilivyovunjika) − Σ(vifungo vilivyoundwa)",
      caption:
        "Kwa H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. Jibu ni makadirio. Enthalpi za vifungo ni wastani, si thamani za mmenyuko huu mmoja.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Hesabu ΔH kwa H₂ + Cl₂ → 2HCl. Tumia H–H 436, Cl–Cl 243 na H–Cl 432 kJ/mol. Sema kama mmenyuko hutoa joto au hufyonza joto.",
      steps: [
        {
          move: "Orodhesha vifungo vilivyovunjika katika vinavyoitikia: H–H moja na Cl–Cl moja.",
          why:
            "Kuvunja vifungo ni gharama ya nishati. Hesabu kila kifungo cha vinavyoitikia kinachovunjika kabla ya kuangalia kifungo chochote cha bidhaa.",
        },
        {
          move: "Ongeza enthalpi za vifungo: 436 + 243 = 679 kJ/mol vilivyofyonzwa.",
          why:
            "Hizi ni wastani wa vifungo vya gesi. Jumla inakadiria nishati inayohitajika kutenganisha vinavyoitikia kuwa atomi.",
        },
        {
          move: "Orodhesha na uongeze vifungo vilivyoundwa: vifungo viwili vya H–Cl. Hiyo ni 2 × 432 = 864 kJ/mol vilivyotolewa.",
          why:
            "Vifungo viwili vya H–Cl vinaundwa. Mlinganyo uliosawazishwa hutengeneza molekuli mbili za hidrojeni kloridi, si moja.",
        },
        {
          move: "Toa nishati iliyotolewa kutoka nishati iliyofyonzwa. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "Matokeo hasi yanamaanisha kwamba kutengeneza vifungo vilitoa nishati zaidi kuliko kuvunja vifungo kulivyofyonza. Kwa hiyo mmenyuko hutoa joto.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, kwa hiyo mmenyuko hutoa joto.",
    },
    {
      id: "w2",
      prompt:
        "Mmenyuko unaongeza halijoto ya gramu 100 za maji kwa 6.8 °C. Kiasi kinachoitikia ni 0.0500 mol. Chukua c = 4.18 J/g °C. Hesabu ΔH kwa kila moli.",
      steps: [
        {
          move: "Hesabu joto lililopatikana na maji: q = 100 × 4.18 × 6.8 = 2842.4 J.",
          why:
            "Masi ya maji, uwezo wake maalum wa joto na kupanda kwake kwa halijoto ni vipengele vya kuingiza. Kwa pamoja vinatoa nishati iliyofyonzwa. Kipimo ni joule.",
        },
        {
          move: "Badilisha joto kuwa kilojoule: 2842.4 ÷ 1000 = 2.8424 kJ.",
          why:
            "ΔH kwa kila moli kawaida huripotiwa kwa kilojoule kwa moli. Kwa hiyo badilisha joule kwanza.",
        },
        {
          move: "Gawanya kwa kiasi kinachoitikia: 2.8424 ÷ 0.0500 = 56.848 kJ/mol.",
          why:
            "Jaribio lilipima joto la 0.0500 mol. Halikupima moli nzima, kwa hiyo izidie hadi moja.",
        },
        {
          move: "Chagua ishara. Maji yalipata joto, kwa hiyo mmenyuko ulitoa joto. Hiyo inatoa ΔH = −56.8 kJ/mol.",
          why:
            "Kipimajoto hupima mazingira. Kupanda kwa halijoto kunamaanisha mfumo ulipoteza enthalpi kwenda kwa mazingira.",
        },
      ],
      answer: "ΔH = −56.8 kJ/mol, kwa hiyo mmenyuko hutoa joto.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Kuvunja vifungo hutoa nishati, ndiyo sababu mafuta yanayochoma hutoa joto.",
      whyItFails:
        "Kuvunja kifungo chochote hutumia nishati. Kifungo ni mpangilio thabiti. Kukivuta kando kunagharimu. Mafuta huchoma kwa kutoa joto kwa sababu nyingine. Vifungo vipya katika kaboni dioksidi na maji hutoa nishati zaidi. Vifungo vilivyovunjika katika mafuta na oksijeni vilifyonza nishati ndogo. Joto ni tofauti. Halitokani na kuvunjika.",
      correction:
        "Andika daftari kwa mistari miwili. Vifungo vilivyovunjika ni gharama. Vifungo vilivyoundwa ni malipo. Ishara ya ΔH ni malipo ukiondoa gharama.",
      contrast: {
        wrong: "vifungo katika mafuta vinavunjika na kutoa joto",
        right:
          "kuvunja vifungo vya mafuta hutumia nishati; kutengeneza kaboni dioksidi na maji hutoa nishati zaidi, kwa hiyo tofauti hutoka kama joto",
      },
    },
    {
      id: "m2",
      belief: "Mmenyuko wa kutoa joto una ΔH chanya, kwa sababu halijoto inapanda.",
      whyItFails:
        "ΔH inaelezea mfumo. Halijoto inaelezea mazingira. Katika mmenyuko wa kutoa joto, mfumo hupoteza enthalpi kwenda kwa mazingira. Kwa hiyo ΔH ni hasi, hata kipimajoto kinapopanda. Mmenyuko wa kufyonza joto una ΔH chanya. Hupoza mazingira.",
      correction:
        "Amua ishara kutokana na mwelekeo wa uhamishaji wa nishati. Usiisome kutoka kipimajoto. Kutoa joto kunamaanisha nishati inaondoka kwenye mfumo, kwa hiyo ΔH ni hasi.",
      contrast: {
        wrong: "mmumunyo ulipata joto, kwa hiyo ΔH lazima iwe chanya",
        right:
          "mmumunyo ulipata joto kwa sababu mfumo ulitoa enthalpi, kwa hiyo ΔH ni hasi",
      },
    },
    {
      id: "m3",
      belief: "q kutoka m c ΔT tayari ni mabadiliko ya enthalpi kwa kila moli.",
      whyItFails:
        "q ni joto lililobadilishwa kwa kiasi kilichoitikia katika jaribio hilo. Kipimo chake ni joule. Enthalpi kwa kila moli inahitaji q iliyogawanywa kwa moli. Kisha badilisha kuwa kilojoule kwa moli. Chukua ishara kutoka mabadiliko ya halijoto. Kuripoti q peke yake hutoa nishati ya jumla. Jumla hiyo hutegemea ni kiasi gani ulichotumia.",
      correction:
        "Beba vipimo. q iko kwa joule. n iko kwa moli. q ÷ n iko kwa joule kwa moli. Badilisha kuwa kilojoule kwa moli tu baada ya mgawanyo.",
      contrast: {
        wrong: "q = 2842.4 J, kwa hiyo ΔH = 2842.4 kJ/mol",
        right:
          "q = 2842.4 J kwa 0.0500 mol, kwa hiyo ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Tumia enthalpi za vifungo kuhesabu ΔH kwa N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 na N–H 391 kJ/mol.",
      hint:
        "Hesabu vifungo vitatu vya H–H vilivyovunjika na vifungo sita vya N–H vilivyoundwa; vizidishi katika mlinganyo uliosawazishwa huamua hesabu zote mbili.",
      answer:
        "Vifungo vilivyovunjika = 945 + 3 × 436 = 2253 kJ/mol. Vifungo vilivyoundwa = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, kwa hiyo mmenyuko hutoa joto.",
      feedback: {
        correct:
          "Sahihi. Vifungo sita vya N–H vinatoka kwenye molekuli mbili za NH₃, kila moja ikiwa na vifungo vitatu vya N–H; ishara hasi inamaanisha kwamba vifungo vilivyoundwa vilitoa nishati zaidi kuliko vilivyovunjika vilivyofyonza.",
        incorrect:
          "Chunguza hesabu: vifungo vitatu vya H–H vinavunjika, na molekuli mbili za NH₃ huunda vifungo sita vya N–H. Kisha toa vifungo vilivyoundwa kutoka vilivyovunjika.",
      },
    },
    {
      id: "p2",
      prompt:
        "25.0 cm³ ya asidi hidrokloriki 1.00 mol/dm³ hubadilishwa na hidroksidi ya sodiamu iliyozidi. Halijoto inapanda kwa 6.5 °C. Hesabu q, kisha ΔH kwa kila moli ya maji yaliyoundwa. Chukulia mmumunyo una msongamano na uwezo maalum wa joto wa maji.",
      hint:
        "25.0 cm³ ya mmumunyo ni takriban gramu 25.0. Badilisha ujazo kuwa dm³ kabla ya kutafuta moli: 25.0 cm³ = 0.0250 dm³.",
      answer:
        "q = 25.0 × 4.18 × 6.5 = 679.25 J = 0.679 kJ. Moli za asidi = 1.00 × 0.0250 = 0.0250 mol, na kila moli ya asidi huunda moli moja ya maji. ΔH = −0.679 ÷ 0.0250 = −27.2 kJ/mol.",
      feedback: {
        correct:
          "Sahihi. Ishara ni hasi kwa sababu halijoto ilipanda, na kugawanya kwa 0.0250 mol ndiko kunakobadilisha joto lililopimwa kuwa mabadiliko ya enthalpi kwa kila moli.",
        incorrect:
          "Ukaguzi mbili: 25.0 cm³ ni 0.0250 dm³, si 25 dm³; na q lazima igawanywe kwa moli kabla ya kuitwa ΔH kwa kila moli.",
      },
    },
    {
      id: "p3",
      prompt:
        "Mmenyuko wa kutoa joto una vinavyoitikia kwenye 120 kJ/mol na bidhaa kwenye 50 kJ/mol. Kilele cha profaili yake kiko 270 kJ/mol. Taja nishati ya uanzishaji na ΔH. Eleza kichocheo hubadilisha nini, na kisichobadilisha.",
      hint:
        "Eₐ ni kupanda kutoka kwa vinavyoitikia hadi kwenye kilele; ΔH ni kiwango cha bidhaa ukiondoa kiwango cha vinavyoitikia.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Kichocheo hupunguza kilele, kwa hiyo Eₐ hushuka, lakini hakisogezi kiwango cha vinavyoitikia wala bidhaa, kwa hiyo ΔH inabaki −70 kJ/mol.",
      feedback: {
        correct:
          "Sahihi. Kizuizi hupimwa kutoka kwa vinavyoitikia, wakati ΔH hupimwa kati ya viwango viwili, ndiyo sababu kichocheo kinaweza kubadilisha kimoja bila kubadilisha kingine.",
        incorrect:
          "Eₐ ni kupanda kutoka kwa vinavyoitikia hadi kwenye kilele (150 kJ/mol), si urefu wa kilele kutoka sifuri; ΔH ni bidhaa ukiondoa vinavyoitikia, kwa hiyo 50 − 120 = −70 kJ/mol.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Hesabu ΔH kwa H₂ + Br₂ → 2HBr. Tumia H–H 436, Br–Br 193 na H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Anaongeza vifungo vilivyovunjika: 436 + 193 = 629 kJ/mol.",
        "Anaongeza vifungo vilivyoundwa: 2 × 366 = 732 kJ/mol, kisha anaripoti 629 − 732 = −103 kJ/mol.",
      ],
      check: {
        accepted: [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Mmenyuko unaongeza halijoto ya gramu 50.0 za maji kwa 4.0 °C. Hesabu joto lililopatikana na maji. Chukua c = 4.18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Anatumia q = m c ΔT na masi kwa gramu na mabadiliko ya halijoto kwa digrii.",
        "Anaripoti 50.0 × 4.18 × 4.0 = 836 J pamoja na kipimo.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Kichocheo hufanya mmenyuko kuwa wa haraka. Mabadiliko ya enthalpi yenye na bila kichocheo ni yale yale. Eleza kwa nini kauli zote mbili ni kweli.",
      modelAnswer:
        "Kichocheo hufungua njia nyingine. Njia hiyo ina nishati ya uanzishaji ndogo. Kwa hiyo migongano mingi ina nishati ya kutosha kuitikia. Kasi hupanda. Kichocheo hakibadilishi nishati ya vinavyoitikia wala ya bidhaa. ΔH ni tofauti kati ya viwango hivyo viwili. Kwa hiyo ΔH haibadiliki. Kichocheo hupunguza kizuizi kati ya viwango. Hakisogezi viwango. Kichocheo pia hakiharijiki. Kwa hiyo kinaweza kurudia njia hiyo mara nyingi.",
      marking: [
        "Anaeleza kwamba kichocheo hupunguza nishati ya uanzishaji kwa kutoa njia mbadala.",
        "Anahusisha kizuizi cha chini na sehemu kubwa ya migongano yenye mafanikio na hivyo kasi kubwa.",
        "Anasema kwamba viwango vya nishati vya vinavyoitikia na bidhaa, na hivyo ΔH, havibadiliki.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anapanga jaribio la upimaji wa joto. Zinki inaitikia na mmumunyo wa salfati ya shaba(II). Eleza vipimo vinavyohitajika. Eleza jinsi ya kutafuta joto lililobadilishwa. Kisha eleza jinsi ya kutafuta ΔH kwa kila moli. Taja mabadiliko moja yatakayopunguza upotevu wa joto.",
      modelAnswer:
        "Pima ujazo unaojulikana wa mmumunyo wa salfati ya shaba(II). Chukulia msongamano wake ni wa maji, kwa hiyo unapata masi yake. Rekodi halijoto ya kuanzia. Ongeza kiasi kinachojulikana cha zinki kilichozidi. Koroga. Rekodi halijoto ya juu kabisa iliyofikiwa. Hesabu joto lililopatikana na mmumunyo kwa q = m c ΔT, ukitumia c = 4.18 J/g °C. Tafuta moli za salfati ya shaba(II) zilizoitikia. Tumia mkusanyiko na ujazo wake. Badilisha q kuwa kilojoule. Gawanya kwa moli hizo. Mmenyuko hutoa joto, kwa hiyo mmumunyo unapata joto na ΔH ni hasi: ΔH = −q/n. Tumia kikombe kisichopitisha joto au kifuniko. Hiyo hupunguza upotevu wa joto kwenda mazingira. Ongeza zinki haraka, ili halijoto ya juu isikosewe.",
      marking: [
        "Anapima ujazo au masi ya mmumunyo, halijoto ya kuanzia na halijoto ya juu baada ya kuongeza zinki.",
        "Anatumia q = m c ΔT na masi ya mmumunyo na kupanda kwa halijoto, na kubadilisha joule kuwa kilojoule.",
        "Anagawanya q kwa moli za salfati ya shaba(II) zilizoitikia na kuweka ishara hasi kwa ΔH kwa sababu mmumunyo ulipata joto.",
        "Anatia kuboresha halisi, kama chombo kisichopitisha joto au kifuniko, kinachopunguza upotevu wa joto kwenda mazingira.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Kifuko cha baridi kina amonia nitrati ngumu iliyotenganishwa na maji kwa kizigezi. Kizigezi kinapovunjika, chumvi huyeyuka na kifuko kinapata baridi. Eleza kwa nini kifuko kinapoa, ukitumia ΔH na mazingira. Tabiri ishara ya ΔH kwa kuyeyuka.",
      whyItTransfers:
        "Somo lilitumia mmenyuko kati ya kemikali mbili. Hapa mchakato ni kuyeyuka, na mwanafunzi lazima ahamishe hesabu hiyo hiyo ya mfumo dhidi ya mazingira kwenye mabadiliko ya kimwili badala ya mmenyuko, kisha achague ishara kutokana na mwelekeo wa uhamishaji wa nishati.",
      answer:
        "Kuyeyuka amonia nitrati ni kufyonza joto: mchakato hufyonza nishati zaidi kuliko unavyotoa. Mfumo (chumvi na maji) unapata enthalpi, kwa hiyo ΔH ni chanya. Nishati hiyo inatoka kwenye mazingira, ikiwemo maji na kifuko, kwa hiyo nishati yao ya joto hupungua na kifuko kinahisi baridi. Nishati haikuharibiwa; imehamia kutoka mazingira hadi mfumo. Kifuko kina manufaa kwa sababu hisia ya baridi hudumu wakati chumvi kinaendelea kuyeyuka.",
      marking: [
        "Anatambua mchakato kama kufyonza joto na kuweka ishara chanya kwa ΔH.",
        "Anaeleza kwamba nishati inachukuliwa kutoka mazingira, na kupunguza halijoto yao.",
        "Anatumia uhifadhi wa nishati badala ya kusema baridi inaundwa au nishati inatoweka.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Taja uhusiano kati ya kuvunja vifungo, kutengeneza vifungo na ishara ya ΔH.",
      answer:
        "Kuvunja vifungo hufyonza nishati na kutengeneza vifungo hutoa nishati. ΔH ni nishati iliyofyonzwa ukiondoa nishati iliyotolewa; ΔH hasi inamaanisha zaidi ilitolewa kuliko kufyonzwa, kwa hiyo mmenyuko hutoa joto.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Mmenyuko unaongeza halijoto ya gramu 150 za maji kwa 10.0 °C. Ukichukua c = 4.18 J/g °C, hesabu joto lililopatikana na maji.",
      answer: "q = 150 × 4.18 × 10.0 = 6270 J, au 6.27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Eleza kwa nini nishati ya uanzishaji kwenye profaili ya mmenyuko si kiasi kile kile kama ΔH.",
      answer:
        "Nishati ya uanzishaji ni urefu kutoka kwa vinavyoitikia hadi kwenye kilele, kizuizi ambacho mgongano lazima upite. ΔH ni tofauti kati ya kiwango cha vinavyoitikia na cha bidhaa. Kichocheo kinaweza kupunguza kizuizi bila kubadilisha ΔH.",
      when: "month-later",
    },
  ],
  summary: [
    "ΔH ni enthalpi ya bidhaa ukiondoa ya vinavyoitikia. Ni hasi kwa kutoa joto na chanya kwa kufyonza joto.",
    "Kuvunja vifungo hutumia nishati. Kutengeneza vifungo hutoa nishati. Kwa hiyo ΔH = vifungo vilivyovunjika − vifungo vilivyoundwa. Wastani wa enthalpi za vifungo hufanya matokeo kuwa makadirio.",
    "Upimaji wa joto hutoa q = m c ΔT kwa kiasi kilichoitikia. Gawanya kwa moli. Kisha badilisha kuwa kilojoule kwa moli.",
    "Kwenye profaili, Eₐ ni kupanda kutoka kwa vinavyoitikia hadi kwenye kilele. ΔH ni tofauti kati ya viwango viwili. Kichocheo hubadilisha kupanda tu.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila mlinganyo na hesabu pia husemwa kwa maneno, na profaili ya mmenyuko inaelezwa kama orodha ya viwango na urefu badala ya mstari wa rangi.",
    },
    {
      need: "colour-vision",
      alternative:
        "Kutoa joto na kufyonza joto huitwa kwa maneno na ishara, havijitofautishwi kwa rangi peke yake; kilele na viwango vya profaili vina maandishi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kila hesabu inafuata mpangilio huo wa mistari minne: uhusiano, uingizwaji na vipimo, matokeo kwa kilojoule, na ishara pamoja na sababu yake.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote huandikwa au huchaguliwa; hakuna mchoro unaohitaji kuvutwa, kuchorwa au kubadilishwa ukubwa ili kukamilisha somo.",
    },
  ],
  provenance: [
    {
      ...CHEMISTRY_ENERGY_CHANGES.provenance[0],
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      note:
        "Maelezo, mifano, mazoezi, tathmini na maelezo ya profaili ya mmenyuko yote ni asilia za OpenMind.",
    },
    {
      ...CHEMISTRY_ENERGY_CHANGES.provenance[1],
      attribution:
        "Wigo umeorodheshwa dhidi ya maudhui rasmi ya GCSE kemia kwa mabadiliko ya nishati.",
    },
  ],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.1.0",
    },
  ],
};
