import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Bado haijakaguliwa na mwalimu asilia wa
// Kiswahili. Kwa Kiingereza angalia lib/lessons/authored/multiplication.ts.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: kuzidisha na mbinu za kuandika",
    level: "Hatua muhimu 2 hadi Hatua muhimu 3",
    note: "Lengo limeandikwa kutoka maudhui ya somo yaliyochapishwa; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Zidisha namba ya tarakimu mbili kwa namba ya tarakimu moja. Ivunje kwa thamani ya nafasi.",
      evidence:
        "Mwanafunzi anafanya 23 mara 4 kuwa 92 kwa kufanya 20 mara nne na 3 mara nne tofauti, badala ya kuhesabu 23 mara nne kwa kuongeza moja moja.",
    },
    {
      statement:
        "Zidisha namba mbili za tarakimu mbili. Anzisha zao la sehemu la pili safu moja kushoto.",
      evidence:
        "Mwanafunzi anafanya 23 mara 14 kuwa 322 na anaeleza kwa nini zao la sehemu la pili ni 230 badala ya 23.",
    },
    {
      statement:
        "Sema ni lini kuzidisha hufanya namba kuwa ndogo. Tabiri ukubwa wa zao kabla ya kulikokotoa.",
      evidence:
        "Mwanafunzi anasema kwamba kuzidisha kwa namba chini ya moja huchukua sehemu ya kiasi, kwa hiyo 0.5 mara 0.5 ni 0.25 badala ya 2.5.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "Katika 23, 2 ina thamani gani?",
        answer: "Ishirini, kwa sababu iko katika safu ya makumi.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Ukisogeza tarakimu safu moja kushoto, thamani yake inakuwa nini?",
        answer: "Inakuwa mara kumi kubwa, na ndiyo sababu zao la sehemu husogea safu moja.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "7 mara 8 ni nini, na 230 jumlisha 92 ni nini?",
        answer:
          "56 na 322. Mbinu hii inadhani unajua jedwali la kuzidisha na kujumlisha kwa safu, badala ya kuvifundisha tena. Kama 7 mara 8 haina uhakika, ijenge kama 5 mara 8 jumlisha 2 mara 8. Kama 230 jumlisha 92 haina uhakika, jumlisha makumi na mamoja kwa safu kwanza; njia zote mbili hurudi kwenye zao lile lile.",
        targets: [],
      },
      {
        id: "d4",
        question: "20 jumlisha 3 ni nini?",
        answer:
          "23. Kuvunja 23 kuwa 20 na 3 ni hatua ambayo mbinu hii inaitumia. Kama haiko wazi, ionyeshe kwa makumi mawili na mamoja matatu, kisha uyaunganishe tena.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "Ukumbi una safu kumi na nne za viti ishirini na tatu. Hakuna anayehesabu kila kiti. Viti vinatengeneza mstatili. Unaweza kuukata mstatili katika vipande rahisi kuhesabu. Safu kumi za ishirini na tatu, na safu nne za ishirini na tatu.",
    why:
      "Kuzidisha huunganisha makundi sawa. Mbinu za kuandika hukata mstatili katika vipande unavyojua tayari. Ndiyo sababu thamani ya nafasi ni muhimu hapa. Unaweza kuvunja jibu katika sehemu ya makumi na sehemu ya mamoja. Kisha unajumlisha sehemu hizo tena. Hii pia inaeleza kwa nini kuzidisha kunaweza kufanya namba kuwa ndogo. Somo linahitaji ujuzi wa awali wa aina mbili: jedwali la kuzidisha, na kujumlisha kwa safu. Swali la tatu la kwanza huwajaribu. Kama moja haipo, swali linaelekeza njia ya kurudi.",
  },

  explanation: [
    {
      heading: "Kuzidisha huunganisha makundi sawa",
      paragraphs: [
        "Kuzidisha ni njia ya haraka ya kuunganisha makundi sawa. Makundi manne ya matatu hufanya kumi na mbili. Kila kundi lina hesabu sawa kabisa. Kujumlisha mara kwa mara kunatoa jumla ile ile hapa. Tatu jumlisha tatu jumlisha tatu jumlisha tatu ni kumi na mbili. Saba ingejibu nne jumlisha tatu badala yake. Hilo ni swali tofauti. Mpangilio (array) ni mchoro mwingine wa kitu kile kile. Fikiria safu nne zenye vipande vitatu kila safu. Zao ni jumla ya vipande vyote. Hapa zao ni kumi na mbili.",
        "Jedwali la kuzidisha huhifadhi ukweli huu. Kujua kwamba sita mara saba ni arobaini na mbili huokoa muda baadaye. Unaweza kutenga kwa vigawo (factorise), kukadiria na kuona mitindo haraka. Huna haja ya kujenga kila zao upya kutoka mwanzo. Ukweli unaokumbukwa huachia umakini wako nafasi kwa mbinu ya kuandika. Vigawo ni namba unazozidisha pamoja. Katika nne mara tatu, vigawo ni nne na tatu. Kubadilisha mpangilio wao hakuachi jibu linabadilika. Hiyo huitwa sheria ya kubadilisha mpangilio (commutative law).",
      ],
    },
    {
      heading: "Vunja kwa thamani ya nafasi",
      paragraphs: [
        "Ishirini na tatu mara nne inaonekana ngumu mwanzoni. Ishirini na tatu si ukweli ambao jedwali linaujua. Kwa hiyo ivunje kuwa ishirini na tatu. Kuvunja kunamaanisha kugawanya kwa thamani ya nafasi. Makundi manne ya ishirini hufanya themanini. Makundi manne ya matatu hufanya kumi na mbili. Themanini jumlisha kumi na mbili hufanya tisini na mbili. Kuvunja ni sawa kwa sababu sehemu hizo zinaungana tena kuwa ishirini na tatu. Kila sehemu inapata kizidishi kile kile, nne. Sheria ya ugawaji (distributive law) inahalalisha hatua hii.",
        "Mbinu ya gridi huchora kuvunja hiko hiko kama mstatili. Fikiria mstatili wenye urefu wa ishirini na tatu na upana wa nne, umekatwa mara mbili. Kipande kimoja ni ishirini kwa nne, kinachoshikilia themanini. Kingine ni tatu kwa nne, kinachoshikilia kumi na mbili. Kujumlisha vipande hivyo viwili kunatoa tisini na mbili. Kuzidisha kwa njia fupi (short multiplication) huandika kazi hiyo hiyo kwa safu. Nne mara tatu mkinatoa kumi na mbili, kumi na mbili inazidi safu ya mamoja. Mamoja kumi yanakuwa kumi moja, kwa hiyo 1 inahamishwa (carry). Kisha hiyo kumi inaongezwa kwenye safu ya makumi. Kuhamisha hufanya kazi kwa sababu mamoja kumi ni sawa na kumi moja. Ni kubadilishana, si sheria ya uchawi. Mbinu ya gridi inadhani kila tarakimu inabaki na thamani yake ya nafasi. Dhana hiyo inachukulia ishirini kama makumi mawili, si kama mbili.",
      ],
    },
    {
      heading: "Zao la sehemu la pili husogea safu moja kushoto",
      paragraphs: [
        "Sasa zidisha ishirini na tatu kwa kumi na nne. Fikiria safu kumi na nne za viti ishirini na tatu. Kata safu kumi na nne kuwa safu kumi na safu nne. Safu kumi za ishirini na tatu hufanya mia mbili na thelathini. Safu nne hufanya tisini na mbili, kama awali. Jumlisha sehemu: mia mbili na thelathini jumlisha tisini na mbili ni mia tatu na ishirini na mbili. Vipande hivyo viwili ni zao la sehemu (partial products). 1 katika kumi na nne ina thamani ya kumi, si moja. Ndiyo sababu zao la sehemu la pili husogea safu moja kushoto. Kuandika ishirini na tatu bila kusogeza ni kosa la kawaida. Inachukulia kumi kama moja.",
        "Gridi kamili ya ishirini na tatu kwa kumi na nne inaonyesha vipande vinne. Ni kumi kwa ishirini, kumi kwa tatu, nne kwa ishirini na nne kwa tatu. Thamani zao ni mia mbili, thelathini, themanini na kumi na mbili. Jumla ni mia tatu na ishirini na mbili tena. Mpangilio wa vigawo haubadilishi zao. Nane mara tano ni sawa na tano mara nane, zote arobaini. Mfano wa eneo (area model) unadhani pande zake zinabaki na urefu usiobadilika. Pia unadhani vipande vinaingia bila mapengo au mwingiliano.",
      ],
    },
    {
      heading: "Tabiri ukubwa kabla ya kufanya kazi",
      paragraphs: [
        "Kuzidisha hakufanyi namba kuwa kubwa kila mara. Kuzidisha kwa namba chini ya moja huchukua sehemu ya kiasi. Nusu ya nusu ni robo, kwa hiyo 0.5 mara 0.5 ni 0.25. Hiyo ni ndogo mara nne kuliko 0.5 mara 2. Mbinu ya kuandika bado inafanya kazi. Zidisha tarakimu kama namba kamili, kisha weka nukta ya desimali. Hesabu nafasi za desimali katika vigawo vyote viwili kuiweka. Tano za kumi mara tano za kumi zina nafasi mbili za desimali kwenye jibu lake. Makadirio ya haraka hushika nukta iliyowekwa mahali pabaya. Arobaini mara thelathini ni elfu moja na mia mbili, kwa hiyo jibu la tarakimu nne linafaa. Kanuni hiyo hiyo inashikilia kwa kuzidisha kwa safu kwa desimali.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "23 huzidishwa kwa 4 kwa kugawanya 23 kuwa 20 na 3 kwanza. Inasema kwamba 20 × 4 = 80 na 3 × 4 = 12, kisha 80 + 12 = 92.",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "Mstatili unagawanyika kuwa ishirini mara nne na tatu mara nne. Kumi na mbili kutoka mamoja kunatengeneza kumi moja. Kumi hiyo inaenda kwenye safu ya makumi.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Mstatili wa upana 14 na urefu 23 hugawanywa kuwa vipande vinne vya thamani ya nafasi. Inaonyesha kwamba 10 × 20 = 200, 10 × 3 = 30, 4 × 20 = 80 na 4 × 3 = 12.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Vipande vinne, zao la sehemu nne. Kipande cha 200 ndicho ambacho safu iliyosogezwa inawakilisha.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Miruko minne ya 23 inagawanywa kuwa miruko minne ya 20 na minne ya 3. Inasema kwamba 4 × 20 = 80, 4 × 3 = 12 na 80 + 12 = 92.",
      notation: "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      caption:
        "Miruko si miruko minne ya 23 iliyochorwa kwa ukubwa halisi. Ni makundi yale yale manne, yaliyogawanywa kwa thamani ya nafasi. Ishirini mara nne inafikia themanini. Tatu mara nne inaongeza kumi na mbili. Sehemu zinaungana tena kwenye tisini na mbili.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Fanya 23 mara 4.",
      steps: [
        {
          move: "Vunja 23 kuwa 20 na 3 kabla ya kuzidisha.",
          why:
            "Ishirini na tatu si ukweli unaoujua kwa moyo. Ishirini na tatu ni. Kuvunja kunabadilisha zao moja gumu kuwa mawili rahisi.",
        },
        {
          move: "Zidisha kila sehemu kwa 4. Ishirini mara nne hufanya 80. Tatu mara nne hufanya 12.",
          why:
            "Sehemu zote mbili zinapata 4 ile ile. Pamoja ni namba nzima. Kuzidisha sehemu moja tu kungejibu swali tofauti.",
        },
        {
          move: "Jumlisha sehemu: 92. Hamisha kumi kutoka 12 kwenye safu ya makumi.",
          why:
            "Themanini na kumi na mbili hufanya tisini na mbili. Kumi iliyo ndani ya kumi na mbili ndiyo sababu mbinu inaandika kuhamisha. Haiandiki kumi na mbili kwenye safu ya mamoja.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Fanya 23 mara 14.",
      steps: [
        {
          move: "Vunja 14 kuwa 10 na 4. Zidisha 23 kwa kila sehemu.",
          why:
            "Safu kumi na nne za ishirini na tatu ni safu kumi pamoja na safu nne. Kuvunja huweka kila zao dogo vya kutosha kuwa na uhakika.",
        },
        {
          move: "Safu nne zinatoa 92. Safu kumi zinatoa 230. Kuzidisha kwa kumi husogeza kila tarakimu safu moja kushoto.",
          why:
            "1 katika 14 iko katika safu ya makumi. Inazidisha kwa kumi, si kwa moja. Kusogeza huku ndiyo sababu safu ya pili inaanzia safu moja kushoto.",
        },
        {
          move: "Jumlisha zao zote mbili za sehemu. 230 jumlisha 92 ni 322.",
          why:
            "Sehemu mbili ni vipande viwili vya mstatili mmoja. Jumla yao ni hesabu ya viti. Kuandika 23 badala ya 230 hupoteza mia mbili.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Mstari wa pili wa mbinu ya kuandika ni zao la mamoja lililoandikwa tena.",
      whyItFails:
        "Safu ya pili inazidishwa na tarakimu ya makumi. Kwa hiyo kila tarakimu ndani yake ni mara kumi kubwa. Ishirini na tatu mara 1 iliyo katika kumi na nne ni mia mbili na thelathini. Si ishirini na tatu. Kuacha kusogeza kunapoteza mia mbili. Ndipo 23 mara 14 inatoa 115, karibu theluthi moja ya jibu halisi.",
      correction:
        "Andika sifuri kwenye safu ya mamoja ya safu ya pili. Au ianzishe safu moja kushoto. Sema kwa sauti kwamba safu inahesabu makumi. Nafasi ni sehemu ya hesabu. Si uchaguzi wa mpangilio tu.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Kuzidisha hufanya namba kuwa kubwa kila mara. Kwa hiyo zao lazima liwe kubwa kuliko vigawo vyote viwili.",
      whyItFails:
        "Kuzidisha hukuongeza kiasi wakati kizidishi ni zaidi ya moja tu. Nusu ya nusu ni robo. Kwa hiyo 0.5 mara 0.5 ni 0.25. Hiyo ni ndogo kuliko kigawo chochote. Kigawo ni moja ya namba unazozidisha. Mwanafunzi anayefikiri vingine hukubali nukta mahali pabaya. 2.5 inafaa matarajio. 0.25 haifai.",
      correction:
        "Tabiri ukubwa kabla ya kukokotoa. Mbili za kumi za tatu za kumi lazima ziwe chini ya tatu za kumi. Kama tarakimu zinatoa jibu kubwa zaidi, nukta iko mahali pabaya. Utabiri hushika kosa hilo.",
      contrast: {
        wrong: "0.5 × 0.5 = 2.5, kwa sababu kuzidisha hufanya namba kuwa kubwa",
        right: "0.5 × 0.5 = 0.25, kwa sababu nusu ya nusu ni robo",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Fanya 68 mara 7.",
      hint: "Vunja 68 kuwa 60 na 8, kisha zidisha kila sehemu kwa 7.",
      answer: "476, kwa sababu sitini mara saba ni 420 na nane mara saba ni 56",
      feedback: {
        correct: "Kuvunja kwa thamani ya nafasi kuliweka zao zote mbili ndani ya jedwali.",
        incorrect: "Sitini mara saba hufanya 420 na nane mara saba hufanya 56; kuzijumlisha kunatoa 476.",
      },
    },
    {
      id: "p2",
      prompt: "Fanya 34 × 12. Sema kwa nini safu ya pili inaanzia safu moja kushoto.",
      hint: "Kumi na mbili ni kumi pamoja na mbili. Zidisha kwa kila moja na upange matokeo kwa thamani ya nafasi.",
      answer: "408, kwa sababu 34 mara kumi ni 340 na 34 mara mbili ni 68",
      feedback: {
        correct: "Uliiweka zao la makumi mahali ambapo thamani yake inapaswa kuwa.",
        incorrect: "1 katika 12 ina thamani ya kumi, kwa hiyo 34 mara 1 hiyo ni 340, si 34.",
      },
    },
    {
      id: "p3",
      prompt: "Bila kukokotoa, amua kama 0.4 mara 0.6 ni zaidi au chini ya 0.4.",
      hint: "Kizidishi kiko chini ya moja, kwa hiyo jiulize unachukua sehemu gani ya 0.4.",
      answer: "Chini, kwa sababu sita za kumi za 0.4 ni sehemu ya 0.4",
      feedback: {
        correct: "Utabiri ni ukaguzi unaoshika nukta iliyowekwa mahali pabaya.",
        incorrect: "Unachukua sita za kumi za 0.4, ambazo lazima ziwe ndogo kuliko 0.4 yenyewe.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya 36 mara 17.",
      modelAnswer: "612",
      marking: [
        "Anazidisha kwa tarakimu ya makumi kama makumi, akisogeza zao safu moja kushoto: 36 mara kumi ni 360, si 36.",
        "Anajumlisha zao zote mbili za sehemu: 360 jumlisha 252 ni sawa na 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anafanya 23 mara 14 kuwa 115, akiandika 23 kisha 92 kwenye mstari unaofuata na kujumlisha. Eleza kosa na utoe jibu sahihi.",
      modelAnswer:
        "Mstari wa pili ni zao la 23 na 1 iliyo katika 14, na 1 hiyo ina thamani ya kumi, kwa hiyo mstari unapaswa kuwa 230 badala ya 23. Safu kumi na nne za ishirini na tatu ni safu kumi za ishirini na tatu pamoja na safu nne, yaani 230 jumlisha 92, inayotoa 322. 115 ya mwanafunzi ni jumla ya safu nne na safu moja, kwa hiyo inahesabu safu tano badala ya kumi na nne.",
      marking: [
        "Anatambua kwamba 1 katika 14 inazidisha kama kumi, si kama moja.",
        "Anaonyesha zao la sehemu la pili kama 230, au anaeleza kusogea kwa safu.",
        "Anatoa 322 na anaihusisha na sehemu mbili za mstatili.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Bila kukokotoa zao, amua kama 0.6 mara 0.8 ni kubwa au ndogo kuliko 0.6. Eleza uamuzi wako.",
      modelAnswer:
        "Ni ndogo. 0.8 ni chini ya moja, kwa hiyo kuzidisha kwayo huchukua nane za kumi za 0.6 badala ya kuongeza. Sehemu ya kiasi chanya ni ndogo kuliko kiasi kizima, kwa hiyo zao ni 0.48, chini ya 0.6.",
      marking: [
        "Anasema kwamba 0.8 iko chini ya moja, kwa hiyo kazi hiyo huchukua sehemu ya 0.6.",
        "Anahitimisha kwamba zao ni dogo kuliko 0.6, si kubwa.",
        "Anatoa 0.48 kama thamani inayolingana.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Fanya 27 mara 43.",
      modelAnswer: "1161",
      marking: [
        "Anavunja 43 kuwa 40 na 3, akihifadhi thamani ya makumi ya 4.",
        "Anatumia 27 × 40 = 1,080 na 27 × 3 = 81, kisha anazijumlisha kupata 1,161.",
      ],
      check: { accepted: ["1161", "1,161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mtu wa kufunga tiles anafunika sakafu yenye upana wa tiles kumi na mbili na urefu wa tiles thelathini na nne, na ana tiles 400 kwenye gari. Tumia kuzidisha kunakoweza kuhalalishwa. Amua kama gari lina tiles za kutosha. Eleza jinsi unavyojua jibu lina ukubwa sahihi.",
      whyItTransfers:
        "Namba zinahitaji mbinu ya tarakimu mbili, swali linaomba uamuzi badala ya zao, na mwanafunzi lazima ahakikishe ukubwa wa jibu katika mazingira ambapo kosa lina gharama.",
      answer:
        "Sakafu inahitaji tiles 408, kwa sababu 34 mara kumi ni 340 na 34 mara mbili ni 68. Gari lina 400, kwa hiyo linakosa nane; makadirio ya karibu 400 yanathibitisha ukubwa huo.",
      marking: [
        "Anazidisha 34 kwa 12, akivunja 12 kuwa kumi na mbili.",
        "Anatoa 408 na analinganisha na 400.",
        "Anasema uamuzi kwamba gari linakosa tiles, kwa uwiano na zao.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Fanya 46 mara 3.",
      answer: "138, kwa sababu arobaini mara tatu ni 120 na sita mara tatu ni 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Bila kukokotoa, 0.7 mara 0.8 ni zaidi au chini ya 0.7?",
      answer: "Chini, kwa sababu nane za kumi za 0.7 ni sehemu yake.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Mstatili una upana wa tiles 18 na urefu wa tiles 24. Fanya eneo lake na ueleze zao mbili za sehemu.",
      answer:
        "Tiles 432. Vunja 24 kuwa 20 na 4: 18 mara 20 ni 360, na 18 mara 4 ni 72; zao mbili za sehemu zinajumlisha kuwa 432.",
      when: "month-later",
    },
  ],

  summary: [
    "Kuzidisha huunganisha makundi sawa. Mstatili ni mchoro wake wa asili.",
    "Kuvunja namba kwa thamani ya nafasi hubadilisha zao moja gumu kuwa mawili rahisi.",
    "Tarakimu ya makumi huhesabu makumi. Kwa hiyo zao lake la sehemu husogea safu moja kushoto.",
    "Kuzidisha kwa namba chini ya moja huchukua sehemu. Kwa hiyo zao ni dogo zaidi.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila zao la sehemu hutangazwa pamoja na kizidishi kilicholitoa, kwa hiyo kusogea kwa safu kunaelezwa badala ya kuonekana tu.",
    },
    {
      need: "dyslexia",
      alternative:
        "Mfano wa eneo (area model) umeandikwa zao zote nne za sehemu, na mbinu ya kuandika inaonyeshwa kando yake na lebo zinazolingana.",
    },
    {
      need: "motor",
      alternative:
        "Zao za sehemu zinaweza kuandikwa moja kwa mstari, huku upangaji wa safu ukishughulikiwa na ukurasa, kwa hiyo mbinu haipotei kwa makosa ya nafasi.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa dhidi ya maudhui ya somo la GCSE mathematics kwa namba yaliyochapishwa.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
