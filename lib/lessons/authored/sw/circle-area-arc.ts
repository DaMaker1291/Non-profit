import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored circle-area-arc lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  conceptId: "circle-area-arc",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, jiometri na vipimo: upinde, sekta na duara",
    level: "Hatua Muhimu 4",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa kuhusu duara, upinde na sekta. Mifano ni ya asili.",
  },
  objectives: [
    {
      statement:
        "Tafuta eneo la sekta. Tafuta urefu wa upinde wake. Fanya yote mawili kama sehemu ya duara zima.",
      evidence:
        "Kwa sekta yenye nusukipenyo 6 cm na pembe 60°, mwanafunzi hukokotoa eneo kuwa 6π cm² na urefu wa upinde kuwa 2π cm.",
    },
    {
      statement:
        "Tafuta mzingo wa sekta. Jumlisha nusukipenyo mbili kwa upinde.",
      evidence:
        "Mwanafunzi hukokotoa mzingo wa sekta ya 60° kuwa 12 + 2π cm, si 2π peke yake.",
    },
    {
      statement:
        "Sema kwa nini sehemu θ/360 inafanya kazi kwa eneo na kwa mzingo wa duara. Itumie kukagua kila jibu dhidi ya duara zima.",
      evidence:
        "Mwanafunzi husema kwamba sekta ni sehemu hiyo hiyo ya eneo na ya ukingo wa duara, na hukagua kwamba kila jibu la sekta ni dogo kuliko duara zima.",
    },
  ],
  priorKnowledge: {
    conceptIds: [
      "area-perimeter"
    ],
    check: [
      {
        id: "d1",
        question: "Eneo la duara ni lipi? Nusukipenyo wake ni r.",
        answer:
          "πr². Nusukipenyo kinapigwa mraba, hakizidishwi mara mbili. Nusukipenyo ni mstari kutoka katikati hadi ukingoni.",
        targets: [
          "area-perimeter"
        ],
      },
      {
        id: "d2",
        question: "Mzingo wa duara wenye nusukipenyo r ni upi?",
        answer:
          "2πr. Pia ni πd. Mzingo wa duara ni umbali kuzunguka kote. Kipenyo ni mara mbili ya nusukipenyo.",
        targets: [
          "area-perimeter"
        ],
      },
    ],
  },
  introduction: {
    hook:
      "Pizza imekatwa vipande sita sawa. Kila kipande ni moja ya sita ya pizza, kwa hiyo kina moja ya sita ya eneo na moja ya sita ya ukoko. Pembe ya katikati ni 60°. Je, sehemu hiyo moja hutoa vipi eneo la kipande na urefu wa ukoko wake?",
    why:
      "Fomula mbili za sekta zinafanana, kwa hiyo wanafunzi huchanganya ipi inatumia nusukipenyo kwa mraba. Wazo la sehemu huondoa haja hiyo. Sekta ni kipande cha duara lile lile, kwa hiyo sehemu hiyo hiyo inatumika kwa eneo lake na kwa ukingo wake. Somo pia hutenganisha urefu wa upinde na mzingo.",
  },
  explanation: [
    {
      heading: "Pembe ya katikati hutoa sehemu",
      paragraphs: [
        "Mzunguko mmoja kamili ni digrii 360. Sekta ni kipande kilichokatwa na nusukipenyo mbili. Pembe yake ya katikati hukuambia kipande ni kikubwa kiasi gani. Gawanya pembe hiyo kwa 360. Jibu ni sehemu ya duara ambayo sekta inachukua. Kwa 60° sehemu ni moja ya sita. Kwa 90° ni robo. Kwa 180° ni nusu. Kipande cha 30° ni moja ya kumi na mbili. Kipande cha 120° ni theluthi moja. Sehemu hulinganisha pembe mbili, kwa hiyo haina kipimo. Inafanya kazi kwa kila sehemu ya duara lile lile.",
        "Upinde ni sehemu iliyopinda ya ukingo. Urefu wake ni sehemu hiyo ya mzingo wa duara. Mzingo wa duara ni 2πr, kwa hiyo upinde ni (θ/360) × 2πr. Eneo la sekta ni sehemu hiyo hiyo ya eneo la duara. Eneo la duara ni πr², kwa hiyo eneo la sekta ni (θ/360) × πr². Fomula hizi mbili zinafanana. Ni kizima wanachochukua sehemu yake tu ndicho tofauti. π ni takriban 3.14 kwa kila duara.",
      ],
      taught: {
        paragraphs: [
          "Mzunguko mmoja kamili ni digrii 360. Sekta ni kipande kilichokatwa na nusukipenyo mbili, na pembe yake ya katikati hukuambia kipande ni kikubwa kiasi gani. Gawanya pembe hiyo kwa 360 na jibu ni sehemu ya duara ambayo sekta inachukua: kwa 60° sehemu ni moja ya sita, kwa 90° robo, kwa 180° nusu. Sehemu hulinganisha pembe mbili, kwa hiyo haina kipimo.",
          "Upinde ni sehemu iliyopinda ya ukingo, na urefu wake ni sehemu hiyo ya mzingo wa duara: upinde = (θ/360) × 2πr. Eneo la sekta ni sehemu hiyo hiyo ya eneo la duara: eneo = (θ/360) × πr². Fomula hizi mbili zinafanana; ni kizima wanachochukua sehemu yake tu ndicho tofauti. π ni takriban 3.14 kwa kila duara.",
        ],
        keyTerms: [
          "sekta",
          "nusukipenyo",
          "upinde",
          "mzingo wa duara",
        ],
        question:
          "Sekta yenye pembe ya katikati 120° ni sehemu gani ya duara kamili?",
        choices: [
          {
            text: "1/3",
            correct: true,
            why: "Sehemu ni θ ÷ 360 = 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/6",
            correct: false,
            why: "Hii ni 60 ÷ 360. Kwa 120°, sehemu ni 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/2",
            correct: false,
            why: "Hii ni 180 ÷ 360. Kwa 120°, sehemu ni 1/3.",
          },
          {
            text: "1/4",
            correct: false,
            why: "Hii ni 90 ÷ 360. Kwa 120°, sehemu ni 1/3.",
          },
        ],
        why: "Sehemu ni θ ÷ 360 = 120 ÷ 360 = 1/3.",
        rule: "Sekta inachukua θ/360 ya duara zima, kwa hiyo eneo lake ni θ/360 ya πr² na upinde wake ni θ/360 ya 2πr.",
        formula: {
          notation:
            "sehemu = θ/360\nurefu wa upinde = (θ/360) × 2πr\neneo la sekta = (θ/360) × πr²\nθ = 60°, r = 6: sehemu 1/6, upinde (1/6) × 12π = 2π, eneo (1/6) × 36π = 6π",
          meaning:
            "Sehemu ya pembe huzidisha mzingo wa duara zima kutoa upinde, na huzidisha eneo lote kutoa eneo la sekta.",
          example:
            "Kwa sekta ya 90° yenye nusukipenyo 8: sehemu 1/4, upinde 1/4 × 16π = 4π cm, eneo 1/4 × 64π = 16π cm².",
        },
        quickGo: {
          prompt:
            "Duara lina nusukipenyo 10 cm. Eneo la sekta ya 90° ni lipi?",
          choices: [
            {
              text: "25π cm²",
              correct: true,
              why: "Sehemu 90/360 = 1/4, na 1/4 × π × 10² = 25π cm².",
            },
            {
              text: "100π cm²",
              correct: false,
              why: "Hili ni eneo la duara zima πr². Sekta ya 90° ni robo yake: 25π cm².",
            },
            {
              text: "50π cm²",
              correct: false,
              why: "Hili ni nusu ya duara. Sekta ya 90° ni robo, ikitoa 25π cm².",
            },
            {
              text: "5π cm²",
              correct: false,
              why: "Hii inatumia r badala ya r². Eneo ni 1/4 × π × 100 = 25π cm².",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Mzingo si sawa na urefu wa upinde",
      paragraphs: [
        "Ukingo wa sekta una sehemu tatu. Sehemu moja ni upinde. Nyingine mbili ni nusukipenyo kutoka katikati. Kila nusukipenyo huanzia katikati hadi mwisho wa upinde. Kwa hiyo mzingo ni upinde pamoja na 2r. Sekta ya 60° yenye nusukipenyo 6 cm ina upinde wa 2π cm. Mzingo wake ni 2π + 12 cm. Mwanafunzi anayeandika 2π cm amepima mkunjo tu. Pande zilizonyooka bado ni sehemu ya umbali unaozunguka. Fikiri kipande cha pizza. Ukoko ni upinde. Kingo mbili zilizokatwa ni nusukipenyo.",
        "Nusu duara ni ukaguzi mzuri wa kanuni hiyo. Pembe yake ni 180°, kwa hiyo sehemu yake ni nusu. Upinde wake ni nusu ya mzingo wa duara, ambayo ni πr. Ukingo wake ulionyooka ni kipenyo, ambacho ni 2r. Kwa hiyo mzingo wake ni πr + 2r. Duara zima halina nusukipenyo zilizonyooka kwenye ukingo wake. Ndiyo sababu mzingo wake ni 2πr tu. Kanuni ya sehemu bado inashikilia katika kila hali. Kinachobadilika ni umbo la ncha.",
      ],
      taught: {
        paragraphs: [
          "Ukingo wa sekta una sehemu tatu: upinde mmoja na nusukipenyo mbili kutoka katikati hadi ncha za upinde. Urefu wa upinde ni sehemu iliyopinda tu; mzingo ni upinde pamoja na 2r. Sekta ya 60° yenye nusukipenyo 6 cm ina upinde wa (1/6) × 2π × 6 = 2π cm, kwa hiyo mzingo wake ni 2π + 12 cm. Mwanafunzi anayeandika 2π cm amepima mkunjo tu; pande zilizonyooka bado ni sehemu ya umbali unaozunguka.",
          "Nusu duara ni ukaguzi mzuri. Pembe yake ni 180°, kwa hiyo sehemu yake ni nusu; upinde wake ni nusu ya mzingo wa duara, πr, na ukingo wake ulionyooka ni kipenyo, 2r, ikitoa mzingo πr + 2r. Duara zima halina nusukipenyo zilizonyooka kwenye ukingo wake, kwa hiyo mzingo wake ni 2πr tu. Kanuni ya sehemu inashikilia katika kila hali; kinachobadilika ni kile kinachofunga ncha.",
        ],
        keyTerms: [
          "mzingo",
          "urefu wa upinde",
          "nusu duara",
          "kipenyo",
        ],
        question:
          "Sekta ina nusukipenyo 5 cm na urefu wa upinde 4 cm. Mzingo wake ni upi?",
        choices: [
          {
            text: "14 cm",
            correct: true,
            why: "Mzingo = upinde + 2r = 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "4 cm",
            correct: false,
            why: "4 cm ni upinde tu. Mzingo huongeza nusukipenyo mbili: 4 + 5 + 5 = 14 cm.",
          },
          {
            text: "9 cm",
            correct: false,
            why: "Hii inaongeza nusukipenyo kimoja kwa upinde. Sekta ina nusukipenyo mbili zilizonyooka, kwa hiyo 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "10 cm",
            correct: false,
            why: "Hii ni 2r tu na haihesabu upinde. Mzingo = 4 + 10 = 14 cm.",
          },
        ],
        why: "Mzingo = upinde + 2r = 4 + 2 × 5 = 14 cm.",
        rule: "Mzingo wa sekta ni urefu wa upinde pamoja na nusukipenyo mbili, si upinde peke yake.",
        formula: {
          notation:
            "mzingo wa sekta = upinde + 2r\nupinde kwa θ = 60°, r = 6: (1/6) × 12π = 2π cm\nmzingo = 2π + 12 cm ≈ 18.28 cm\nnusu duara: upinde πr + kipenyo 2r\nduara zima: 2πr tu",
          meaning:
            "Nusukipenyo mbili zilizonyooka hufunga kipande, kwa hiyo ni sehemu ya mzingo wake. Duara zima halina pande kama hizo zilizonyooka.",
          example:
            "Sekta ya 90° yenye nusukipenyo 10 ina upinde 1/4 × 20π = 5π cm na mzingo 5π + 20 cm, ilhali eneo lake ni 1/4 × 100π = 25π cm².",
        },
        quickGo: {
          prompt:
            "Sekta ina nusukipenyo 4 cm na pembe ya katikati 90°. Mzingo wake ni upi?",
          choices: [
            {
              text: "2π + 8 cm",
              correct: true,
              why: "Upinde = 1/4 × 8π = 2π, na kuongeza nusukipenyo mbili hutoa 2π + 8 cm.",
            },
            {
              text: "2π cm",
              correct: false,
              why: "Huu ni upinde tu. Mzingo pia una nusukipenyo mbili zilizonyooka, zikiongeza 8 cm: 2π + 8 cm.",
            },
            {
              text: "8π + 8 cm",
              correct: false,
              why: "Hii inatumia mzingo mzima 8π. Upinde wa 90° ni robo, 2π, kwa hiyo mzingo = 2π + 8 cm.",
            },
            {
              text: "π + 8 cm",
              correct: false,
              why: "Hii inapunguza nusu upinde: 1/4 × 8π = 2π, si π. Mzingo = 2π + 8 cm.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Kagua kila sekta dhidi ya duara zima",
      paragraphs: [
        "Jibu lolote la sekta lazima liwe dogo kuliko duara zima. Eneo lake ni dogo kuliko πr². Upinde wake ni mfupi kuliko 2πr. Hiyo ni kweli kwa pembe yoyote chini ya 360°. Eneo kubwa kuliko πr² haliwezi kuwa sahihi. Upinde mrefu kuliko mzingo wa duara nao hauwezi kuwa sahihi. Jibu linalolingana na duara zima linamaanisha sehemu ilitoka 1. Kagua pembe uliyoweka. Moja ya sita ya 36π ni 6π. Hiyo iko chini sana ya 36π, kwa hiyo inapita. Kipande cha 300° ni kikubwa, lakini eneo lake bado liko chini ya πr².",
        "Vipimo hufuata hesabu. Eneo huzidisha urefu mara mbili, kwa hiyo linatumia vipimo vya mraba. Urefu wa upinde na mzingo ni urefu, kwa hiyo hutumia kipimo cha nusukipenyo. Nusukipenyo wa 6 cm hutoa eneo kwa cm². Hutoa upinde na mzingo kwa cm. Angalia vipimo unapokagua jibu. Eneo la sekta kwa cm inamaanisha 2πr ilitumika kwa makosa. Ikiwa swali linauliza cm², linataka eneo, si upinde. Linganisha kipimo cha swali na kipimo cha jibu lako.",
      ],
      taught: {
        paragraphs: [
          "Jibu lolote la sekta lazima liwe dogo kuliko duara zima: eneo lake ni dogo kuliko πr² na upinde wake ni mfupi kuliko 2πr. Moja ya sita ya 36π ni 6π, iko chini sana ya 36π, kwa hiyo inapita; kipande cha 300° ni kikubwa, lakini eneo lake bado liko chini ya πr². Jibu linalolingana na duara zima linamaanisha sehemu ilitoka 1, kwa hiyo kagua pembe uliyoweka.",
          "Vipimo hufuata hesabu. Eneo huzidisha urefu mara mbili, kwa hiyo linatumia vipimo vya mraba; urefu wa upinde na mzingo ni urefu, kwa hiyo hutumia kipimo cha nusukipenyo. Nusukipenyo wa 6 cm hutoa eneo kwa cm² na upinde na mzingo kwa cm. Ikiwa swali linauliza cm², linataka eneo, si upinde. Linganisha kipimo cha swali na kipimo cha jibu lako.",
        ],
        keyTerms: [
          "vipimo vya mraba",
          "sehemu",
          "nusukipenyo",
        ],
        question:
          "Mwanafunzi hupata eneo la sekta kuwa 2π cm kwa duara lenye nusukipenyo 6 cm. Kosa linalowezekana ni lipi?",
        choices: [
          {
            text: "Alitumia 2πr, mzingo wa duara, badala ya πr².",
            correct: true,
            why: "Eneo linahitaji cm², kwa hiyo jibu kwa cm linaonyesha fomula ya urefu 2πr ilitumika badala ya πr².",
          },
          {
            text: "Alitumia sehemu isiyo sahihi ya pembe.",
            correct: false,
            why: "Sehemu isiyo sahihi ingebadilisha namba lakini si kipimo. cm (si cm²) inaonyesha fomula ya urefu, 2πr, ilitumika badala ya πr².",
          },
          {
            text: "Alisahau kuongeza nusukipenyo mbili.",
            correct: false,
            why: "Kuongeza nusukipenyo mbili ni kwa mzingo, si eneo. Kipimo cm kinaonyesha kosa: mzingo wa duara 2πr ulitumika badala ya πr².",
          },
          {
            text: "Alipiga nusukipenyo mraba mara mbili.",
            correct: false,
            why: "Kupiga mraba mara mbili kungehifadhi vipimo vya mraba, si cm. Kipimo cm kinaonyesha fomula ya urefu, 2πr, ilitumika.",
          },
        ],
        why: "Eneo lazima liwe kwa cm² na litumie πr²; jibu kwa cm kutoka 2πr ni urefu wa upinde.",
        rule: "Kagua kwamba eneo la sekta liko chini ya πr², upinde wake uko chini ya 2πr, na vipimo vya jibu vinalingana na eneo (vipimo vya mraba) au urefu.",
        formula: {
          notation:
            "kagua: eneo la sekta < πr², upinde < 2πr\nr = 6, θ = 60°: upinde 2π cm, eneo 6π cm²\nvipimo vya eneo: cm²\nvipimo vya upinde na mzingo: cm\neneo la sekta ya 300° = (5/6)πr² < πr²",
          meaning:
            "Sekta daima ni sehemu ya duara lake, kwa hiyo eneo lake na upinde wake wote lazima viwe vidogo kuliko duara zima. Vipimo huonyesha kama jibu ni eneo au urefu.",
          example:
            "Kwa r = 6 na θ = 60°, eneo la duara zima ni 36π cm² na eneo la sekta ni 6π cm², moja ya sita yake. Upinde ni 2π cm, moja ya sita ya mzingo wa duara wa 12π cm.",
        },
        quickGo: {
          prompt:
            "Sekta ina nusukipenyo 8 cm na pembe 45°. Eneo lipi la sekta lenye vipimo sahihi?",
          choices: [
            {
              text: "8π cm²",
              correct: true,
              why: "(45/360) × π × 8² = 1/8 × 64π = 8π cm².",
            },
            {
              text: "2π cm²",
              correct: false,
              why: "2π ni urefu wa upinde, kwa cm, si eneo. Eneo = 1/8 × 64π = 8π cm².",
            },
            {
              text: "8π cm",
              correct: false,
              why: "Hii ina vipimo vya urefu, lakini eneo linahitaji vipimo vya mraba. Namba 8π ni sahihi kwa eneo: 8π cm².",
            },
            {
              text: "64π cm²",
              correct: false,
              why: "Hili ni eneo la duara zima. Sekta ya 45° ni moja ya nane: 8π cm².",
            },
          ],
          why: "",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "r ni nusukipenyo kwa cm; θ ni kiasi cha pembe ya sekta kwa digrii; π ni pi, uwiano wa duara usio na kipimo. Fomula inasema kwamba eneo ni θ/360 ya πr² (r mraba) na upinde ni 2πr.",
      notation:
        "Eneo la sekta = (θ/360) × πr²\nUrefu wa upinde = (θ/360) × 2πr",
      caption:
        "Hapa θ = 60° na r = 6. Sehemu ni moja ya sita. Eneo ni 6π cm². Upinde ni 2π cm. Kila moja ni moja ya sita ya kipimo kizima.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r ni nusukipenyo kwa cm; θ ni kiasi cha pembe ya sekta kwa digrii; π ni pi, uwiano wa duara usio na kipimo. Fomula inasema kwamba mzingo huongeza upinde (θ/360 × 2πr) kwa nusukipenyo mbili.",
      notation:
        "Mzingo wa sekta = urefu wa upinde + 2r = (θ/360) × 2πr + 2r",
      caption:
        "Sekta ya 60° yenye nusukipenyo 6 ina mzingo 2π + 12 cm. 12 inatoka kwa pande mbili zilizonyooka. Haitoki kwa upinde.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "Pembe ya sekta ni sehemu ya mzunguko kamili. Sehemu hiyo inaonyesha jinsi pembe inavyounganisha urefu na eneo.",
      notation:
        "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      caption:
        "Sehemu haina kipimo. Huzidisha urefu au eneo la duara zima bila kubadilisha thamani yake. Ndiyo sababu wazo moja linashughulikia fomula zote mbili.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Tafuta eneo la sekta yenye nusukipenyo 6 cm na pembe ya katikati 60°. Toa jibu kwa π.",
      steps: [
        {
          move: "Andika sehemu: 60/360 = 1/6.",
          why: "Pembe ni moja ya sita ya mzunguko kamili. Kwa hiyo eneo ni moja ya sita ya eneo la duara.",
        },
        {
          move: "Kokotoa eneo la duara zima: π × 6² = 36π cm².",
          why: "Nusukipenyo kinapigwa mraba, hakizidishwi mara mbili. Eneo la duara zima ndilo sehemu inapunguza.",
        },
        {
          move: "Zidisha: (1/6) × 36π = 6π cm².",
          why: "Jibu ni dogo kuliko 36π, kama sekta inavyopaswa kuwa. Kipimo ni sentimita za mraba, kwa sababu ni eneo.",
        },
      ],
      answer: "6π cm², takriban 18.85 cm².",
    },
    {
      id: "w2",
      prompt:
        "Tafuta mzingo wa sekta hiyo hiyo. Nusukipenyo ni 6 cm na pembe ni 60°.",
      steps: [
        {
          move: "Tafuta urefu wa upinde: (1/6) × 2π × 6 = 2π cm.",
          why: "Upinde ni sehemu hiyo hiyo ya mzingo wa duara. Mzingo ni 12π, kwa hiyo moja ya sita ni 2π.",
        },
        {
          move: "Jumlisha nusukipenyo mbili: 2π + 6 + 6.",
          why: "Ukingo unajumuisha pande mbili zilizonyooka kutoka katikati. Si sehemu iliyopinda peke yake.",
        },
        {
          move: "Mzingo ni 12 + 2π cm. Hiyo ni takriban 18.28 cm.",
          why: "Pande zilizonyooka hutoa 12 cm. Upinde hutoa takriban 6.28 cm. Jumla ni kubwa kuliko kila sehemu.",
        },
      ],
      answer: "12 + 2π cm, takriban 18.28 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Eneo la sekta ni (θ/360) × 2πr.",
      whyItFails:
        "2πr ni mzingo wa duara. Hiyo ni urefu. Sehemu ya urefu bado ni urefu, si eneo. Eneo linahitaji vipimo viwili vya urefu. Kwa hiyo fomula ya eneo inatumia πr². Fomula hizi mbili zinafanana kwa sababu zote zinatumia sehemu hiyo hiyo. Vizima vyake ni tofauti.",
      correction:
        "Amua swali linauliza nini. Linauliza umbali wa kuzunguka ukingo au eneo la uso ndani. Tumia 2πr kwa upinde na πr² kwa eneo. Kisha ambatisha vipimo sahihi.",
      contrast: {
        wrong: "Eneo la sekta = (60/360) × 2π × 6 = 2π cm",
        right: "Eneo la sekta = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "Mzingo wa sekta ni urefu wake wa upinde tu.",
      whyItFails:
        "Upinde ni sehemu iliyopinda tu ya ukingo. Sekta pia ina nusukipenyo mbili zilizonyooka. Zinaanzia katikati hadi ncha za upinde. Kuripoti upinde peke yake hupunguza umbali unaozunguka umbo.",
      correction:
        "Ongeza upinde kwa 2r. Sekta ya 60° yenye nusukipenyo 6 ina mzingo 2π + 12 cm. Si 2π cm.",
      contrast: {
        wrong: "Mzingo = 2π cm",
        right: "Mzingo = 2π + 12 cm",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Sekta ina nusukipenyo 4 cm na pembe 90°. Tafuta eneo lake.",
      hint: "Robo ya eneo la duara, πr².",
      answer: "Robo ya 16π ni 4π cm².",
      feedback: {
        correct: "Ulitumia sehemu ya robo na fomula ya eneo.",
        incorrect:
          "90° ni robo ya 360°, na eneo la duara zima ni 16π. Eneo la sekta ni 4π cm².",
      },
    },
    {
      id: "p2",
      prompt:
        "Sekta ina nusukipenyo 10 cm na pembe 36°. Tafuta urefu wa upinde wake.",
      hint: "36° ni moja ya kumi ya mzunguko kamili; mzingo wa duara ni 20π.",
      answer: "Moja ya kumi ya 20π ni 2π cm.",
      feedback: {
        correct: "Ulitumia sehemu kwa mzingo wa duara, si kwa eneo.",
        incorrect:
          "Mzingo wa duara ni 2π × 10 = 20π. Moja ya kumi ya hiyo ni 2π cm, urefu.",
      },
    },
    {
      id: "p3",
      prompt: "Sekta ina nusukipenyo 5 cm na pembe 180°. Mzingo wake ni upi?",
      hint: "Ukingo wa nusu duara ni upinde pamoja na kipenyo.",
      answer: "Upinde = 5π cm; mzingo = 5π + 10 cm.",
      feedback: {
        correct: "Uliongeza kipenyo, ambacho ni nusukipenyo mbili zilizounganishwa.",
        incorrect:
          "Upinde ni nusu ya mzingo wa duara, 5π. Ukingo ulionyooka ni kipenyo, 10 cm, kwa hiyo mzingo ni 5π + 10 cm.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Tafuta eneo la sekta yenye nusukipenyo 6 cm. Pembe yake ni 60°. Toa jibu kwa π.",
      modelAnswer: "6π",
      marking: [
        "Inatumia sehemu 60/360 = 1/6.",
        "Inazidisha kwa πr² = 36π kupata 6π.",
      ],
      check: {
        accepted: [
          "6π",
          "6 pi",
          "6π cm²",
          "6 pi cm²",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Tafuta urefu wa upinde wa sekta hiyo hiyo. Nusukipenyo ni 6 cm na pembe ni 60°. Toa jibu kwa π.",
      modelAnswer: "2π",
      marking: [
        "Inatumia sehemu hiyo hiyo 1/6 kwa mzingo wa duara.",
        "Inazidisha 1/6 kwa 12π kupata 2π.",
      ],
      check: {
        accepted: [
          "2π",
          "2 pi",
          "2π cm",
          "2 pi cm",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Sema kwa nini sehemu θ/360 inafanya kazi kwa eneo na kwa urefu wa upinde. Sema kwa nini mzingo wa sekta si urefu wa upinde wake peke yake.",
      modelAnswer:
        "Sekta ni sehemu ya duara inayofunikwa na pembe θ. Kwa hiyo ni θ/360 ya duara zima. Sehemu hiyo inatumika kwa eneo πr². Pia inatumika kwa mzingo wa duara 2πr. Zote ni sifa za kizima kile kile. Upinde ni sehemu iliyopinda tu ya ukingo. Mzingo pia unajumuisha nusukipenyo mbili. Zinaanzia katikati hadi ncha za upinde. Kwa hiyo mzingo ni upinde pamoja na 2r.",
      marking: [
        "Hueleza sekta kama sehemu hiyo hiyo ya duara zima katika vipimo vyote viwili.",
        "Hutaja πr² na 2πr kama vizima viwili ambavyo sehemu huzidisha.",
        "Hutofautisha upinde na nusukipenyo mbili zilizonyooka katika mzingo.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Uwanja wa kukimbia una sehemu mbili zilizonyooka za 80 m na ncha mbili za nusu duara zenye nusukipenyo 30 m. Kokotoa urefu wote wa mzunguko mmoja. Tafuta eneo linalozungukwa. Sema sehemu zipi zinatumia fomula za duara na zipi hazitumii.",
      whyItTransfers:
        "Somo huzungumzia sekta moja. Uwanja unachanganya sehemu zilizonyooka na zilizopinda na unauliza ukingo na eneo, kwa hiyo mwanafunzi lazima agawanye umbo na aepuke kutumia fomula ya sekta kwa mstatili.",
      answer:
        "Nusu duara mbili hufanya duara moja kamili lenye nusukipenyo 30: mzingo 60π m, eneo 900π m². Sehemu mbili zilizonyooka huongeza 160 m kwa ukingo. Mstatili kati yake ni 80 m kwa 60 m, eneo 4800 m². Jumla ya mzunguko mmoja = 160 + 60π m; jumla ya eneo = 4800 + 900π m².",
      marking: [
        "Huunganisha nusu duara mbili kuwa duara moja na hutumia mzingo na eneo sahihi.",
        "Huongeza sehemu zote mbili zilizonyooka kwa ukingo.",
        "Hutenganisha eneo la mstatili na eneo la duara.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Sekta ya 90° ni sehemu gani ya duara?",
      answer: "Robo, kwa sababu 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fomula ya urefu wa upinde wa sekta ni ipi?",
      answer: "(θ/360) × 2πr, sehemu hiyo hiyo ya mzingo wa duara.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Mzingo wa sekta unajumuisha sehemu gani mbili?",
      answer: "Upinde na nusukipenyo mbili, kwa hiyo mzingo = upinde + 2r.",
      when: "month-later",
    },
  ],
  summary: [
    "Unaweza kutumia θ/360 kupata sehemu ya duara inayochukuliwa na sekta?",
    "Unaweza kukokotoa urefu wa upinde kwa θ/360 × 2πr na eneo la sekta kwa θ/360 × πr²?",
    "Unaweza kupata mzingo wa sekta kwa kuongeza upinde wake kwa nusukipenyo mbili?",
    "Unaweza kukagua jibu la sekta dhidi ya duara zima na kutumia vipimo sahihi?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila usemi, jedwali na mfuatano pia huelezwa kwa maneno, kwa hiyo msomaji asiyeona mpangilio bado husikia kila sehemu inawakilisha nini.",
    },
    {
      need: "motor",
      alternative:
        "Majibu huandikwa katika sehemu za kawaida au huchaguliwa kwa vitufe vya kawaida; hakuna kukokota, kuchora au kusogea kwa pointer kwa muda kunakohitajika.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kazi hugawanywa katika mistari mifupi yenye lebo, na neno jipya huelezwa linapotokea kwa mara ya kwanza badala ya katika kamusi tofauti.",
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
        "Maelezo, mifano, mazoezi, tathmini, kazi ya uhamisho na vidokezo vya kurejea ni ya asili ya OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya muhtasari uliochapishwa wa hisabati ya GCSE, jiometri na vipimo: upinde, sekta na duara.",
      reproduction: "none",
    },
  ],
  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind machine draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const SWAHILI_TITLE = "Upinde, sekta na duara";
