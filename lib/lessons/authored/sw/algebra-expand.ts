import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored algebra-expand lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expand",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, aljebra: kupanua mabano moja na mawili, kukusanya mihula inayofanana, kutenganisha semi za mraba kwa vigawo na tofauti ya miraba miwili",
    level: "Hatua muhimu 3 hadi GCSE",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa. Somo hili hutoa upanuzi kutoka kwa kielelezo cha eneo na huandika mifano, mazoezi, tathmini na kazi za uhamisho zote zenyewe. Hakuna maandishi ya muhtasari, kitabu au mtihani yanayonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Panua mabano moja. Zidisha kila muhula ulio ndani yake. Eleza kwa nini muhula ulio nje hauwezi kuruka muhula mmoja.",
      evidence:
        "Mwanafunzi anapanua 4(2x − 5) kupata 8x − 20, anasema kwamba 2x na −5 zote zinazidishwa kwa 4, na hukagua jibu kwa x = 3 kwa kukokotoa namna zote mbili.",
    },
    {
      statement:
        "Panua jozi ya mabano. Tengeneza zao zote nne. Kusanya mihula ya kuvuka (cross terms). Onyesha kizidishi cha kati kinatoka wapi.",
      evidence:
        "Mwanafunzi anapanua (x + 3)(x + 2) kupata x² + 5x + 6, anatambua x², 2x, 3x na 6 kama zao nne tofauti, na anaeleza kwamba 5 ni jumla ya vizidishi viwili vya mihula ya kuvuka.",
    },
    {
      statement:
        "Tenganisha semi ya mraba kwa vigawo (factorise) ikiwa na kizidishi cha kwanza cha 1. Tafuta namba mbili. Lazima zizidishe kupata namba isiyobadilika. Lazima zijumlishe kupata kizidishi cha kati.",
      evidence:
        "Mwanafunzi anatenganisha x² + 7x + 12 kama (x + 3)(x + 4), anaonyesha kwamba 3 × 4 = 12 na 3 + 4 = 7, na anakataa (x + 2)(x + 6) kwa sababu muhula wake wa kati ungekuwa 8x.",
    },
    {
      statement:
        "Tambua tofauti ya miraba miwili. Itumie wakati muhula wa mraba una kizidishi.",
      evidence:
        "Mwanafunzi anatenganisha x² − 25 kama (x + 5)(x − 5) na 9x² − 16 kama (3x + 4)(3x − 4), akieleza kwamba mihula ya kuvuka hufutana kwa sababu ni sawa na yenye ishara tofauti.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Rahisisha 5x + 3 − 2x + 8. Taja mihula inayofanana uliyoiunganisha.",
        answer:
          "5x na −2x ni mihula inayofanana. Zinaungana kuwa 3x. Namba zisizobadilika 3 na 8 zinaungana kuwa 11. Kwa hiyo usemi ni 3x + 11. Ni mihula yenye herufi sawa tu inayoweza kukusanywa.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Kabla ya kupanua, 3(x + 4) inamaanisha nini?",
        answer:
          "Inamaanisha nakala tatu za kiasi kizima x + 4. Kila sehemu ya kiasi hicho inazidishwa kwa tatu. Kwa hiyo jibu ni 3x + 12. 4 iko ndani ya mabano. Haiwezi kuachwa bila kuzidishwa.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d3",
        question: "Ikiwa x = 4, x² ni nini? Kwa nini si 2x?",
        answer:
          "x² inamaanisha x ikizidishwa kwa x. Kwa x = 4 ni 16. 2x inamaanisha nakala mbili za x, ambazo ni 8. Kipeo huhesabu vigawo vinavyojirudia vya x. Kizidishi huhesabu nakala za muhula.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Bustani ina urefu wa x + 3 mita na upana wa x + 2 mita. Sehemu ya x imewekwa alama mahali pamoja kwa kila upande. Mistari huunganisha alama hizo, hivyo bustani inagawanyika kuwa mistatili minne midogo. Mmoja ni mraba wenye eneo x². Miwili ni mistari yenye eneo 2x na 3x. Mmoja ni kona yenye eneo 6. Eneo lote ni x² + 5x + 6. 5x si kanuni iliyotungwa na mtu. Ni mistari miwili iliyosimama bega kwa bega.",
    why:
      "Kupanua mabano mara nyingi hufundishwa kama wimbo. Kwanza, nje, ndani, mwisho. Wimbo unaweza kutoa alama sahihi. Lakini mwanafunzi anaweza kukosa kujua kwa nini muhula wa kati upo. Ndiyo sababu x² + 6 ni jibu lisilo sahihi linalojirudia. Kielelezo cha eneo huonyesha vipande vinavyokosekana. Kutenganisha kwa vigawo (factorise) basi huwa utafutaji wa urefu wa pande zilizotengeneza maeneo hayo manne. Kielelezo kile kile husaidia na semi za mraba. Husaidia na kukamilisha mraba. Husaidia na tofauti ya miraba miwili. Kwa hiyo jitihada hii hurudia faida mara kadhaa.",
  },

  explanation: [
    {
      heading: "Mabano ni kiasi kimoja. Kila sehemu inazidishwa.",
      paragraphs: [
        "Usemi kama 4(2x − 5) unamaanisha nakala nne za mabano yote. Mabano yana mihula miwili. Kuzidisha mabano kwa nne huzidisha kila sehemu. Nakala nne za 2x hutoa 8x. Nakala nne za −5 hutoa −20. Kwa hiyo upanuzi ni 8x − 20. Ukiandika 8x − 5 badala yake, 4 imefikia muhula wa kwanza tu. Hilo hubadilisha thamani ya usemi.",
        "Kanuni ya usambazaji ni jina rasmi la kanuni hii. Kielelezo cha eneo ni sababu inayofanya iwe kweli. Chukua mstatili wenye upana 4 na urefu 2x − 5. Ugawanye kuwa sehemu yenye eneo 8x na sehemu yenye eneo −20. Mgawanyo huo hufanya kazi tu ikiwa sehemu hasi inahesabiwa kama sehemu ya urefu. Alama ya kutoa si mapambo. Ni sehemu ya muhula. Inazidishwa pamoja na ukubwa wa muhula huo.",
        "Ukaguzi kwa kubadilisha namba hufanya kanuni ijithibitisha yenyewe. Kwa x = 3, 4(2x − 5) ya awali ni 4 × 1 = 4. Upanuzi sahihi 8x − 20 hutoa 24 − 20 = 4. Ule usio sahihi 8x − 5 hutoa 24 − 5 = 19. Thamani moja ya x inatosha kuonyesha kosa. Ukaguzi huu hauhitaji uamini upanuzi unaoujaribu.",
      ],
    },
    {
      heading: "Mabano mawili hutoa zao nne. Mbili ni vipande vya kuvuka.",
      paragraphs: [
        "(x + 3)(x + 2) ni eneo la mstatili. Urefu wake na upana wake kila mmoja umegawanywa kuwa sehemu mbili. Mistatili minne midogo ina maeneo x², 2x, 3x na 6. Wa kwanza unatoka kwa x mara x. Miwili inayofuata ni zao za kuvuka (cross products): x mara 2, na 3 mara x. Wa mwisho ni 3 mara 2. Kupanua kunamaanisha kuandika maeneo yote manne. Kisha kukusanya yale mawili ambayo ni mihula inayofanana. 2x + 3x = 5x.",
        "Kwa hiyo kizidishi 5 si 3 + 2 iliyochaguliwa kwa bahati. Ni jumla ya namba mbili ambazo kila moja inazidisha x mara moja. Katika (x + 3)(x + 2) namba hizo ni 3 na 2. Katika (x + 7)(x + 1) ni 7 na 1. Muhula wa kati ni 8x. Namba isiyobadilika (constant) daima ni zao la namba hizo mbili. Kizidishi cha kati daima ni jumla yao. Kuona kazi zote mbili kwa wakati mmoja hufanya kutenganisha kwa vigawo iwezekane baadaye.",
        "Ishara ni sehemu ya muhula unaoifuata. Chukua (x − 3)(x + 2). Mabano ya pili hutoa +2x. Ya kwanza hutoa −3x na −6. Mihula ya kuvuka ni +2x na −3x, ambayo inajumlisha kuwa −x. Namba isiyobadilika ni −6. Kwa hiyo upanuzi ni x² − x − 6. Ileya kutoa kabla ya 3 haipotei muhula unapokutana na x. Inabadilisha ishara ya zao lote hilo.",
      ],
    },
    {
      heading: "Kutenganisha kwa vigawo husoma mstatili ule ule kutoka eneo lake",
      paragraphs: [
        "Kutenganisha x² + 5x + 6 kwa vigawo (factorise) huuliza swali. Ni namba zipi mbili zilizoweza kutengeneza namba isiyobadilika na kizidishi cha kati? Namba isiyobadilika 6 ni zao la namba hizo mbili. Kizidishi cha kati 5 ni jumla yao. Jozi 2 na 3 inakidhi masharti yote mawili. 2 × 3 = 6 na 2 + 3 = 5. Kwa hiyo usemi ni (x + 2)(x + 3). Mpangilio wa mabano haujalishi. Kuzidisha kunabadilishana mpangilio. Lakini namba zote mbili lazima zikidhi masharti yote mawili.",
        "Jozi inayokidhi sharti moja tu si kutenganisha kwa vigawo. Jozi 1 na 6 inazidisha kupata 6. Inajumlisha kupata 7, si 5. Kwa hiyo (x + 1)(x + 6) hupanuka kuwa x² + 7x + 6. Hiyo si usemi tulioanza nao. Kizidishi cha kati ni kigezo cha pili. Pia ni kigezo kinachosahaulika mara nyingi. Kupanua jibu linalowezekana tena ndiyo ukaguzi wa kuaminika. Ikiwa usemi wa awali unarudi, vigawo ni sahihi.",
        "Ishara hupunguza utafutaji. Namba isiyobadilika chanya inamaanisha namba mbili zina ishara moja. Jumla yao basi ina ishara hiyo hiyo. Namba isiyobadilika hasi inamaanisha namba mbili zina ishara tofauti. Kizidishi cha kati basi husema ishara ipi ina ukubwa mkubwa. Chukua x² − x − 6. Zao ni hasi na jumla ni hasi. Kwa hiyo namba hasi ina ukubwa mkubwa. −3 na +2 hutoa −6 na −1. Hivyo (x − 3)(x + 2).",
      ],
    },
    {
      heading: "Vipande vya kuvuka vinapofutana, muhula wa kati huondoka",
      paragraphs: [
        "(x + 5)(x − 5) ina mihula ya kuvuka +5x na −5x. Ni sawa kwa ukubwa na tofauti kwa ishara. Zinajumlisha kuwa sifuri. Kinachobaki ni x² − 25. Hii ni tofauti ya miraba miwili. Inamaanisha kiasi kimoja cha mraba kutoa kiasi kingine cha mraba. Mfumo huu si isipokuwa kwa kupanua. Ni kile ambacho kupanua hufanya daima wakati mabano yanatofautiana kwa ishara moja tu.",
        "Mfumo huu bado hufanya kazi wakati mihula ya mraba ina vizidishi. 9x² − 16 ni (3x)² − 4². Kwa hiyo inatenganishwa kama (3x + 4)(3x − 4). Mzizi wa mraba wa muhula wa kwanza hutoa sehemu ya x ya kila mabano. Mzizi wa mraba wa wa pili hutoa namba. Kosa la kawaida huandika (3x + 4)(3x + 4). Hilo hupiga mabano kwa mraba na kuacha muhula wa kati. Haliiondoi hata mmoja.",
        "Mfumo huu huokoa muda. Ukaguzi wa kupanua bado unafanya kazi. Zidisha vigawo vinavyowezekana tena. Thibitisha kwamba mihula ya kuvuka inafutana. Ikiwa muhula wa kati unabaki, moja ya mambo mawili ni kweli. Usemi wa awali haukuwa tofauti ya miraba miwili. Au vigawo vilichaguliwa vibaya. Ukaguzi huzuia njia ya mkato kuwa ubashiri.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; namba iliyo nje ya mabano huzidisha kila muhula ulio ndani. Inasema kwamba 4(2x − 5) = 8x − 20 na 3(x + 4) = 3x + 12.",
      notation: "4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12",
      caption:
        "4 inazidisha 2x na −5. Kagua kwa x = 3. Mabano hutoa 4 × 1 = 4. Upanuzi hutoa 24 − 20 = 4. Kwa hiyo namna hizi mbili zinakubaliana kwa thamani hiyo, na ndiyo kazi ya ukaguzi.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "x ni namba isiyojulikana, bila kipimo; zao la mabano mawili ni mstatili unaogawanywa katika mistatili minne midogo. Inaonyesha kwamba (x + 3)(x + 2) = x² + 5x + 6, na x² ni mraba wa x.",
      notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Maeneo manne ni x², 2x, 3x na 6. Kizidishi cha kati 5 ni jumla ya vizidishi viwili vya kuvuka. Si namba iliyochaguliwa ili jibu lionekane nadhifu.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 2, label: "2" },
          ],
        },
        caption:
          "Upana x + 3 na urefu x + 2. Sehemu nne ni x², 3x, 2x na 6. Mihula miwili ya kuvuka ina ukubwa tofauti hapa. Kuiunganisha hutoa muhula wa kati 5x.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; kutenganisha kwa vigawo hupata namba mbili zinazozidisha kupata 12 na kujumlisha kupata 7. Inasema kwamba x² + 7x + 12 = (x + 3)(x + 4), na x² ni mraba wa x.",
      notation: "x² + 7x + 12 = (x + 3)(x + 4)   kwa sababu 3 × 4 = 12 na 3 + 4 = 7",
      caption:
        "Jozi 2 na 6 pia inazidisha kupata 12. Inajumlisha kupata 8, kwa hiyo (x + 2)(x + 6) inakataliwa. Kupanua jibu linalowezekana tena ndiyo ukaguzi kwamba masharti yote mawili yalikidhiwa.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "x ni namba isiyojulikana, bila kipimo; tofauti ya miraba miwili ni zao la mabano (x + 5)(x − 5). Inasema kwamba (x + 5)(x − 5) = x² − 25, na x² ni mraba wa x.",
      notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      caption:
        "+5x na −5x hufutana. Ni sawa kwa ukubwa na tofauti kwa ishara. Kinachobaki ni mraba wa muhula wa kwanza kutoa mraba wa wa pili.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Panua na urahisisha (2x + 3)(x − 4).",
      steps: [
        {
          move: "Zidisha 2x kwa x na kwa −4. Hiyo hutoa 2x² na −8x.",
          why:
            "Muhula wa kwanza wa mabano ya kwanza lazima ukutane na mihula yote ya ya pili. Kwa hiyo hutoa zao mbili, si moja.",
        },
        {
          move: "Zidisha 3 kwa x na kwa −4. Hiyo hutoa 3x na −12.",
          why:
            "Muhula wa pili pia hukutana na mihula yote ya mabano ya pili. Hivyo hukamilisha mistatili minne ya kielelezo cha eneo.",
        },
        {
          move: "Kusanya mihula inayofanana: −8x + 3x = −5x.",
          why:
            "Mihula miwili ya x ni vipande vya kuvuka. Vina herufi sawa, kwa hiyo vizidishi vyake vinajumlisha. x² na namba isiyobadilika ni aina tofauti. Zinabaki mbali.",
        },
        {
          move: "Upanuzi ni 2x² − 5x − 12. Kagua kwa x = 1. Mabano hutoa 5 × (−3) = −15. Upanuzi hutoa 2 − 5 − 12 = −15.",
          why:
            "Ubadilishaji mmoja hujaribu upanuzi wote, pamoja na ishara. Hautegemei hatua zilizoutoa.",
        },
      ],
      answer: "2x² − 5x − 12",
    },
    {
      id: "w2",
      prompt: "Tenganisha x² + 9x + 20 kwa vigawo.",
      steps: [
        {
          move: "Orodhesha jozi za vigawo vya 20: 1 na 20, 2 na 10, 4 na 5.",
          why:
            "Namba isiyobadilika ni zao la namba mbili zilizo kwenye mabano. Kwa hiyo ni jozi zinazozidisha kupata 20 tu zinaweza kuwa watahiniwa.",
        },
        {
          move: "Jumlisha kila jozi. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          why:
            "Kizidishi cha kati ni jumla ya namba hizo mbili. Jozi lazima pia itengeneze 9.",
        },
        {
          move: "Chagua 4 na 5, ukipata (x + 4)(x + 5).",
          why:
            "Hii ni jozi pekee inayokidhi zao na jumla. Kwa hiyo ni kutenganisha kwa vigawo, si karibu sana.",
        },
        {
          move: "Panua (x + 4)(x + 5) ili kukagua. Zao ni x², 5x, 4x na 20. Zinakusanywa kuwa x² + 9x + 20.",
          why:
            "Kupanua jibu linalowezekana hurudisha usemi wa awali. Ndiyo sababu vigawo ni sahihi kwa kila thamani ya x.",
        },
      ],
      answer: "(x + 4)(x + 5)",
    },
    {
      id: "w3",
      prompt: "Tenganisha 16x² − 25 kwa vigawo.",
      steps: [
        {
          move: "Ona 16x² kama mraba wa 4x. Ona 25 kama mraba wa 5.",
          why:
            "Mfumo wa tofauti ya miraba miwili unahitaji muhula wote kuwa miraba kamili (perfect squares). Ndipo tu vigawo vinaweza kuandikwa.",
        },
        {
          move: "Andika vigawo na mihula hiyo hiyo miwili. Mabano moja lina jumlisha, lingine linatoa: (4x + 5)(4x − 5).",
          why:
            "Ishara tofauti hufanya zao za kuvuka ziwe +20x na −20x. Zinafutana, kwa hiyo hakuna muhula wa kati unaobaki.",
        },
        {
          move: "Panua (4x + 5)(4x − 5) ili kukagua. 16x² − 20x + 20x − 25 = 16x² − 25.",
          why:
            "Mihula ya kuvuka iliyofutana ni kiini cha mfumo huu. Kuiona ikifutana huthibitisha vigawo. Kulinganisha muhula wa kwanza tu hakutatosha.",
        },
      ],
      answer: "(4x + 5)(4x − 5)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)(x + 2) hupanuka kuwa x² + 6. Namba mbili ndizo zao pekee linalojalisha.",
      whyItFails:
        "Mabano mawili yana zao nne, si moja. Zao mbili ni x mara x na 3 mara 2. Nyingine mbili ni zao za kuvuka: x mara 2 na 3 mara x. Zinajumlisha kuwa 5x. Ukiziacha, thamani hubadilika. Kwa x = 10 mabano hutoa 13 × 12 = 156. Jibu lisilo sahihi hutoa 106 tu. 50 inayokosekana ni hasa vipande viwili vya kuvuka.",
      correction:
        "Andika zao zote nne kabla ya kukusanya kitu: x², 2x, 3x na 6. Kisha unganisha mihula miwili ya x. Kielelezo cha eneo ni ukumbusho. Vipande vya kuvuka ni mistatili halisi, si nyongeza za hiari.",
      contrast: {
        wrong: "(x + 3)(x + 2) = x² + 6",
        right: "(x + 3)(x + 2) = x² + 5x + 6",
      },
    },
    {
      id: "m2",
      belief: "Ishara ya kutoa mbele ya mabano hubadilisha muhula wa kwanza tu ulio ndani yake.",
      whyItFails:
        "Ileya kutoa ni sehemu ya kila muhula unaoifuata ndani ya mabano. Katika (x − 3)(x + 2), −3 inazidisha x na +2. Hiyo hutoa −3x na −6. Tumia ileya kutoa kwa zao la kwanza tu na namba isiyobadilika inabaki chanya. Thamani ya upanuzi hubadilika. Kubadilisha x = 4 huonyesha tofauti mara moja.",
      correction:
        "Chukulia ishara kama sehemu ya muhula wake. Andika zao nne pamoja na ishara zake. Kisha kusanya. Ikisaidia, andika kutoa kama kujumlisha hasi kabla ya kupanua.",
      contrast: {
        wrong: "(x − 3)(x + 2) = x² + 5x + 6",
        right: "(x − 3)(x + 2) = x² − x − 6",
      },
    },
    {
      id: "m3",
      belief: "Jozi yoyote ya namba inayozidisha kupata namba isiyobadilika ni kutenganisha kwa vigawo sahihi.",
      whyItFails:
        "Namba isiyobadilika na kizidishi cha kati ni vidokezo viwili tofauti. Chukua x² + 5x + 6. Jozi 1 na 6 inazidisha kupata 6 lakini inajumlisha kupata 7. Kwa hiyo (x + 1)(x + 6) hupanuka kuwa x² + 7x + 6. Jibu linalowezekana lina namba isiyobadilika sahihi na muhula wa kati usio sahihi. Hilo huifanya kuwa usemi tofauti. Masharti yote mawili lazima yakidhiwe.",
      correction:
        "Kagua jumla pamoja na zao. Kisha panua jibu linalowezekana tena. Kutenganisha kwa vigawo ni sahihi tu wakati upanuzi unatoa usemi wa awali hasa.",
      contrast: {
        wrong: "x² + 5x + 6 = (x + 1)(x + 6) kwa sababu 1 × 6 = 6",
        right: "x² + 5x + 6 = (x + 2)(x + 3) kwa sababu 2 × 3 = 6 na 2 + 3 = 5",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Panua 3(2x + 7).",
      hint:
        "Zidisha mihula yote miwili ndani ya mabano kwa 3. Kagua kwa x = 1 ukipata jibu.",
      answer: "6x + 21",
      feedback: {
        correct:
          "Mihula yote miwili ilizidishwa: 3 × 2x = 6x na 3 × 7 = 21. Ukaguzi kwa x = 1 hutoa 3 × 9 = 27 na 6 + 21 = 27.",
        incorrect:
          "3 lazima izidishe mabano yote, si 2x tu. Upanuzi sahihi ni 6x + 21; 6x + 7 ungetoa 13 kwa x = 1 wakati mabano hutoa 27.",
      },
    },
    {
      id: "p2",
      prompt: "Panua (x + 6)(x − 2).",
      hint:
        "Andika zao zote nne, ukiweka ileya kutoa pamoja na 2. Kisha kusanya mihula miwili ya x.",
      answer: "x² + 4x − 12",
      feedback: {
        correct:
          "Zao nne ni x², −2x, 6x na −12. Mihula ya kuvuka inaungana kuwa +4x, kwa hiyo upanuzi ni x² + 4x − 12.",
        incorrect:
          "Mihula ya kuvuka ni −2x na +6x, ambayo inajumlisha kuwa +4x, si +8x au −8x. Namba isiyobadilika ni −12 kwa sababu +6 mara −2 ni hasi.",
      },
    },
    {
      id: "p3",
      prompt: "Tenganisha x² − 2x − 15 kwa vigawo.",
      hint:
        "Namba isiyobadilika ni hasi, kwa hiyo namba mbili zina ishara tofauti. Jumla yao ni −2, kwa hiyo namba hasi lazima iwe kubwa kwa ukubwa.",
      answer: "(x − 5)(x + 3)",
      feedback: {
        correct:
          "−5 × 3 = −15 na −5 + 3 = −2, kwa hiyo vidokezo vyote viwili vimekidhiwa. Kupanua hutoa x² + 3x − 5x − 15 = x² − 2x − 15.",
        incorrect:
          "Jozi lazima izidisha kupata −15 na ijumlishe kupata −2. Jozi −5 na +3 hufanya vyote viwili, ikitoa (x − 5)(x + 3); jozi −3 na +5 inajumlisha kupata +2 badala yake.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Panua na urahisisha (x + 7)(x − 3).",
      modelAnswer: "x² + 4x − 21",
      marking: [
        "Hutengeneza zao zote nne, pamoja na mihula miwili ya kuvuka −3x na 7x.",
        "Hukusanya mihula ya kuvuka kuwa 4x na kuacha namba isiyobadilika kuwa hasi.",
      ],
      check: { accepted: ["x² + 4x − 21", "x^2+4x-21", "x²+4x−21"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasema x² + 10x + 16 inatenganishwa kwa vigawo kama (x + 2)(x + 8). Sababu yake: 2 × 8 = 16. Mwanafunzi yuko sahihi? Panua ili kuthibitisha jibu lako.",
      modelAnswer:
        "Mwanafunzi yuko sahihi. Zao 2 × 8 = 16 hutoa namba isiyobadilika, na jumla 2 + 8 = 10 hutoa kizidishi cha kati. Kupanua (x + 2)(x + 8) hutoa x² + 8x + 2x + 16 = x² + 10x + 16, ambayo ni usemi wa awali. Vidokezo vyote viwili vimekidhiwa, kwa hiyo kutenganisha kwa vigawo ni sahihi. Jozi inayozidisha kupata 16 lakini inajumlisha kupata kitu kingine isipokuwa 10, kama 1 na 16, haitafanya kazi.",
      marking: [
        "Hukagua zao 16 na jumla 10.",
        "Hupanua jibu linalowezekana kurudisha usemi wa awali.",
        "Huhitimisha kwamba kutenganisha kwa vigawo ni sahihi na hueleza kwa nini ukaguzi wa zao pekee hautoshi.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Tenganisha 25x² − 49 kwa vigawo.",
      modelAnswer: "(5x + 7)(5x − 7)",
      marking: [
        "Hutambua mihula yote miwili kama miraba na hutumia ishara tofauti katika mabano mawili.",
        "Hukagua kwamba mihula ya kuvuka inafutana, bila kuacha muhula wa x.",
      ],
      check: { accepted: ["(5x + 7)(5x − 7)", "(5x-7)(5x+7)", "(5x+7)(5x-7)"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Fremu ya mstatili ina urefu wa nje wa x + 8 mita na upana wa nje wa x + 3 mita. Fremu ina unene wa mita 2 kila upande, kwa hiyo mstatili wa ndani una urefu x + 4 na upana x − 1. Andika semi za eneo la nje na la ndani. Toa moja kutoka nyingine kupata eneo la fremu. Panua jibu. Kagua usemi kwa x = 5.",
      whyItTransfers:
        "Mwanafunzi lazima atengeneze zao mbili kutoka kwa kitu halisi kinachoelezwa, atoe eneo moja kutoka lingine, na atanue tofauti ya zao mbili za mabano. Aljebra ni upanuzi ule ule, lakini hali hii inahitaji kuamua vipimo vipi vya kuzidisha na kutafsiri upana hasi wa ndani kama sharti la x. Uamuzi huo ndio uhamisho, si zoezi la kupanua lililobadilishwa maneno.",
      answer:
        "Eneo la nje = (x + 8)(x + 3) = x² + 11x + 24. Eneo la ndani = (x + 4)(x − 1) = x² + 3x − 4. Eneo la fremu = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. Kwa x = 5, mstatili wa nje ni 13 kwa 8 wenye eneo 104, wa ndani ni 9 kwa 4 wenye eneo 36, na fremu ni 68; usemi hutoa 8 × 5 + 28 = 68. Upana wa ndani x − 1 ni chanya tu wakati x > 1, kwa hiyo kielelezo hufanya kazi kwa fremu zenye x kubwa kuliko 1.",
      marking: [
        "Hupanua eneo la nje na la ndani kwa usahihi, pamoja na ishara katika zao la ndani.",
        "Hutoa eneo la ndani kutoka eneo la nje na kurahisisha kupata 8x + 28.",
        "Hukagua usemi kwa x = 5 dhidi ya vipimo.",
        "Husema sharti x > 1 ili upana wa ndani uwe chanya.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Panua 5(3x − 4).",
      answer: "15x − 20, kwa sababu mihula yote miwili ndani ya mabano inazidishwa kwa 5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Tenganisha x² + 8x + 15 kwa vigawo.",
      answer:
        "(x + 3)(x + 5). Jozi 3 na 5 inazidisha kupata 15 na inajumlisha kupata 8, na kupanua vigawo hurudisha usemi wa awali.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Panua (x − 6)(x + 6) na ueleze kwa nini hakuna muhula wa x.",
      answer:
        "x² − 36. Zao za kuvuka ni −6x na +6x, sawa na tofauti kwa ishara, kwa hiyo zinafutana. Hii ni tofauti ya miraba miwili.",
      when: "month-later",
    },
  ],

  summary: [
    "Kizidishi kilicho nje ya mabano huzidisha kila muhula ulio ndani yake.",
    "Mabano mawili hutoa zao nne. Kizidishi cha kati ni jumla ya vizidishi viwili vya kuvuka.",
    "Kutenganisha semi ya mraba kwa vigawo ikiwa na kizidishi cha kwanza cha 1, tafuta namba mbili. Zinazidisha kupata namba isiyobadilika. Zinajumlisha kupata kizidishi cha kati.",
    "Ishara ya kutoa ni sehemu ya muhula wake. Inaingia katika kila zao ambalo muhula huo unashiriki.",
    "Tofauti ya miraba miwili ni hali ambapo zao za kuvuka hufutana. Kagua kutenganisha kwa vigawo kokote kwa kupanua tena.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Upanuzi wa zao nne husomwa kama orodha ya maeneo manne na ishara zake, na mihula ya mraba hutamkwa kama x mraba badala ya alama ya kipeo.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kila upanuzi huwekwa kama zao moja kwa mstari kabla ya jibu lililokusanywa, kwa hiyo mwanafunzi hahitaji kufuata mihula kadhaa ndani ya mstari mmoja mzito wa alama.",
    },
    {
      need: "colour-vision",
      alternative:
        "Hakuna sehemu ya kielelezo cha eneo inayotegemea rangi kutofautisha sehemu nne; kila sehemu ina lebo ya maandishi na maelezo hueleza maeneo kwa mpangilio.",
    },
    {
      need: "motor",
      alternative:
        "Kutenganisha kwa vigawo na kupanua zote huandikwa kwa kibodi; hakuna kulinganisha kwa kukokota vigawo.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note:
        "Maandishi yote ya kufundisha, mifano, mazoezi, tathmini na uhamisho wa fremu ya picha ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa kwa upanuzi na utengaji wa vigawo vya aljebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
