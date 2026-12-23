import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored work-power lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  conceptId: "work-power",
  subject: "physics",
  curriculum: {
    reference: "Fizikia ya GCSE, nishati: kazi, uwezo na ufanisi",
    level: "Hatua muhimu 4",
    note: "Wigo umetajwa dhidi ya maudhui rasmi ya fizikia ya GCSE yaliyochapishwa kwa kazi, uwezo na ufanisi. Mifano ya kuinua na ya mashine ni ya asili.",
  },
  objectives: [
    {
      statement: "Kokotoa kazi inayofanywa wakati nguvu inasogeza kitu kwa umbali kwenye mwelekeo wa nguvu.",
      evidence: "Kwa masi ya kilo 2 iliyoinuliwa mita 1.5, mwanafunzi hukokotoa kazi iliyofanywa dhidi ya mvuto kuwa 29.4 J.",
    },
    {
      statement: "Kokotoa uwezo kama kazi iliyofanywa ikigawanywa kwa muda na kutaja kizio chake.",
      evidence: "Mwanafunzi hugundua kwamba kufanya kazi ya 29.4 J katika sekunde 0.5 kunahitaji 58.8 W.",
    },
    {
      statement: "Kokotoa ufanisi kama matokeo yanayofaa yakigawanywa kwa jumla ya pembejeo na kueleza nishati iliyobaki inakwenda wapi.",
      evidence: "Mwanafunzi hupata ufanisi wa 0.75 kwa mota inayotumia 200 J kutoa kazi inayofaa ya 150 J na anaeleza kwamba 50 J zilihamishiwa kwa mazingira.",
    },
  ],
  priorKnowledge: {
    conceptIds: [
      "energy-conservation",
    ],
    check: [
      {
        id: "d1",
        question: "Kanuni ya uhifadhi wa nishati ni ipi?",
        answer: "Nishati haiwezi kuundwa wala kuharibiwa; huhamishwa kati ya hifadhi, huku jumla ikibaki isiyobadilika.",
        targets: [
          "energy-conservation",
        ],
      },
      {
        id: "d2",
        question: "Nishati ya uwezo wa mvuto ni nini, na huhesabiwaje?",
        answer: "Nishati inayohifadhiwa na kitu kilichoinuliwa katika uga wa mvuto; karibu na Dunia ni mgh.",
        targets: [
          "energy-conservation",
        ],
      },
    ],
  },
  introduction: {
    hook: "Kuinua sanduku hadi kwenye rafu na kulibeba hadi juu ya ngazi kunaweza kufanya kazi sawa dhidi ya mvuto, lakini ngazi huchukua muda mrefu zaidi. Kazi hupima nishati inayohamishwa na nguvu; uwezo hupima jinsi uhamishaji huo unavyotokea haraka. Taa ya 60 W huhamisha 60 J kila sekunde, wakati birika ya 1,200 W huhamisha 60 J hizo hizo katika moja ya ishirini ya sekunde.",
    why: "Kazi na uwezo mara nyingi huchukuliwa kama maneno yanayomaanisha juhudi sawa, jambo linaloficha fizikia. Kazi ni nguvu mara uhamishaji kwenye mwelekeo wa nguvu, kwa hiyo kubeba sanduku kwa mlalo hakufanyi kazi dhidi ya mvuto ingawa kunachosha. Uwezo ni kasi ya uhamishaji wa nishati, na ufanisi hulinganisha matokeo yanayofaa na jumla ya pembejeo.",
  },
  explanation: [
    {
      heading: "Kazi ni nguvu mara uhamishaji kwenye mwelekeo wa nguvu",
      paragraphs: [
        "Nguvu hufanya kazi inaposogeza kitu kwenye mstari wake yenyewe. Mlinganyo ni W = Fs. F ni nguvu kwa nyutoni, na s ni uhamishaji kwa mita. Uhamishaji lazima upimwe kwenye mwelekeo wa nguvu. Kizio ni joul, ambayo ni nyutoni moja mita. Inua masi ya kilo 2 kwa mita 1.5. Uzito ni 2 × 9.8 = 19.6 N. Kisha kazi ni 19.6 × 1.5 = 29.4 J. Kazi hiyo ni nishati iliyohamishiwa kwenye hifadhi ya mvuto. Shusha masi hiyo kwa umbali ule ule na hifadhi hiyo hurudisha nishati.",
        "Nguvu na uhamishaji lazima zielekee upande mmoja ili umbali wote uhesabike. Sanduku linalobebwa kwa mlalo kuvuka chumba halipati urefu. Uzito wake huvuta chini moja kwa moja, na mwendo ni kwa pembeni. Vyote viwili ni vya pembeni, kwa hiyo uzito haufanyi kazi. Fomula huchukulia kwamba nguvu inabaki isiyobadilika. Pia huchukulia kwamba nguvu inaelekea kwenye mwendo. Ikiwa haielekei hivyo, tumia sehemu tu ya nguvu iliyo kwenye mstari huo. Mkokoteni unaosukumwa kwenye sakafu ni mfano rahisi. Msukumo hufanya kazi kwenye mwendo, kwa hiyo msukumo wote unahesabika. Msuguano hufanya kazi upande mwingine, kwa hiyo msuguano hufanya kazi hasi. Mtu anayebeba sanduku bado huchoka. Nyuzi za misuli hufanya kazi ya ndani, na hiyo ni nguvu tofauti.",
      ],
      taught: {
        paragraphs: [
          "Nguvu hufanya kazi inaposogeza kitu kwenye mstari wake yenyewe. Mlinganyo ni W = Fs. F ni nguvu kwa nyutoni, na s ni uhamishaji kwa mita. Uhamishaji lazima upimwe kwenye mwelekeo wa nguvu. Kizio ni joul, ambayo ni nyutoni moja mita.",
          "Inua masi ya kilo 2 kwa mita 1.5. Uzito ni 2 × 9.8 = 19.6 N. Kisha kazi ni 19.6 × 1.5 = 29.4 J. Kazi hiyo ni nishati iliyohamishiwa kwenye hifadhi ya mvuto. Shusha masi hiyo kwa umbali ule ule na hifadhi hiyo hurudisha nishati.",
          "Nguvu na uhamishaji lazima zielekee upande mmoja ili umbali wote uhesabike. Sanduku linalobebwa kwa mlalo kuvuka chumba halipati urefu. Uzito wake huvuta chini moja kwa moja, na mwendo ni kwa pembeni. Vyote viwili ni vya pembeni, kwa hiyo uzito haufanyi kazi.",
          "Fomula huchukulia kwamba nguvu inabaki isiyobadilika. Pia huchukulia kwamba nguvu inaelekea kwenye mwendo. Ikiwa haielekei hivyo, tumia sehemu tu ya nguvu iliyo kwenye mstari huo. Mkokoteni unaosukumwa kwenye sakafu ni mfano rahisi. Msukumo hufanya kazi kwenye mwendo, kwa hiyo msukumo wote unahesabika. Msuguano hufanya kazi upande mwingine, kwa hiyo msuguano hufanya kazi hasi.",
          "Mtu anayebeba sanduku bado huchoka. Nyuzi za misuli hufanya kazi ya ndani, na hiyo ni nguvu tofauti.",
        ],
        keyTerms: [
          "kazi",
          "uhamishaji",
          "joul",
        ],
        question: "Nguvu ya 50 N inasogeza kreti mita 4 kwenye mwelekeo wa nguvu. Ni kazi ngapi inafanywa?",
        choices: [
          {
            text: "200 J",
            correct: true,
            why: "W = F s = 50 N × 4 m = 200 J.",
          },
          {
            text: "54 J",
            correct: false,
            why: "Zidisha nguvu kwa umbali; usizijumlishe.",
          },
          {
            text: "12.5 J",
            correct: false,
            why: "Hiyo inagawanya nguvu kwa umbali badala ya kuzidisha.",
          },
          {
            text: "200 N",
            correct: false,
            why: "Kazi hupimwa kwa joul, si nyutoni.",
          },
        ],
        why: "Kazi ni nguvu mara uhamishaji kwenye mwelekeo wa nguvu.",
        rule: "Kazi ni W = Fs, hupimwa kwa joul, na uhamishaji pekee ulio kwenye mwelekeo wa nguvu ndio unahesabika.",
        quickGo: {
          prompt: "Sanduku linabebwa kwa mlalo kuvuka chumba kwa urefu usiobadilika. Mvuto hufanya kazi ngapi juu yake?",
          choices: [
            {
              text: "Sifuri, kwa sababu mvuto ni wa mstatili kwa mwendo",
              correct: true,
              why: "Uzito huelekea chini na mwendo ni kwa pembeni, kwa hiyo hakuna uhamishaji kwenye mwelekeo wa nguvu.",
            },
            {
              text: "m g h, kwa sababu sanduku lina uzito",
              correct: false,
              why: "Urefu haubadiliki, kwa hiyo uhamishaji wa wima ni sifuri.",
            },
            {
              text: "Sawa na nguvu mara urefu wa chumba",
              correct: false,
              why: "Nguvu na uhamishaji ni vya pembeni, kwa hiyo zao lao kwenye mwelekeo wa nguvu ni sifuri.",
            },
            {
              text: "Kazi hasi",
              correct: false,
              why: "Mvuto hufanya kazi ya sifuri hapa, si kazi hasi.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "W = Fs",
          meaning: "W ni kazi kwa joul, F ni nguvu kwa nyutoni, na s ni uhamishaji kwa mita kwenye mwelekeo wa nguvu.",
          example: "Uzito wa 19.6 N ulioinuliwa mita 1.5 hutoa W = 19.6 × 1.5 = 29.4 J.",
        },
      },
    },
    {
      heading: "Uwezo ni kasi ya kufanya kazi",
      paragraphs: [
        "Uwezo ni P = W/t, na hupimwa kwa wati. Wati moja ni joul moja kwa sekunde. Fanya kazi ya 29.4 J katika sekunde 0.5 na unahitaji 58.8 W. Fanya kazi hiyo hiyo katika sekunde 2 na unahitaji 14.7 W tu. Nishati iliyohamishwa ni ile ile. Ni kasi tu iliyobadilika. Taa ya 60 W huhamisha 60 J kila sekunde. Birika ya 1,200 W huhamisha 60 J katika moja ya ishirini ya sekunde. Mashine yenye uwezo mkubwa haifanyi kazi nyingi zaidi kila wakati. Hufanya kazi hiyo hiyo haraka zaidi. Jumla ya kazi ni uwezo mara muda, kwa hiyo W = Pt.",
        "Wazo hilo hufanya kazi kwa hifadhi au uhamishaji wowote. Uwezo wa umeme ni P = VI. Uwezo wa kimashine kwa nguvu isiyobadilika ni P = Fv. Wazo la pamoja ni nishati kwa sekunde. Hesabu hii huchukulia kwamba kasi inabaki isiyobadilika. Lifti inayopanda kwa mwendo usiobadilika ina uwezo usiobadilika. Lifti inayoanza kutoka kwa mapumziko haina hivyo. Kasi inapobadilika, tumia uwezo wa wastani badala yake. Unaweza pia kuhesabu nishati ya kila sehemu na kuzijumlisha.",
      ],
      taught: {
        paragraphs: [
          "Uwezo ni P = W/t, na hupimwa kwa wati. Wati moja ni joul moja kwa sekunde. Fanya kazi ya 29.4 J katika sekunde 0.5 na unahitaji 58.8 W. Fanya kazi hiyo hiyo katika sekunde 2 na unahitaji 14.7 W tu.",
          "Nishati iliyohamishwa ni ile ile. Ni kasi tu iliyobadilika. Taa ya 60 W huhamisha 60 J kila sekunde. Birika ya 1,200 W huhamisha 60 J katika moja ya ishirini ya sekunde. Mashine yenye uwezo mkubwa haifanyi kazi nyingi zaidi kila wakati. Hufanya kazi hiyo hiyo haraka zaidi.",
          "Jumla ya kazi ni uwezo mara muda, kwa hiyo W = Pt. Wazo hilo hufanya kazi kwa hifadhi au uhamishaji wowote. Uwezo wa umeme ni P = VI. Uwezo wa kimashine kwa nguvu isiyobadilika ni P = Fv. Wazo la pamoja ni nishati kwa sekunde.",
          "Hesabu hii huchukulia kwamba kasi inabaki isiyobadilika. Lifti inayopanda kwa mwendo usiobadilika ina uwezo usiobadilika. Lifti inayoanza kutoka kwa mapumziko haina hivyo. Kasi inapobadilika, tumia uwezo wa wastani badala yake. Unaweza pia kuhesabu nishati ya kila sehemu na kuzijumlisha.",
        ],
        keyTerms: [
          "uwezo",
          "wati",
          "uwezo wa wastani",
        ],
        question: "Mashine hufanya kazi ya 600 J katika sekunde 3. Uwezo wake ni upi?",
        choices: [
          {
            text: "200 W",
            correct: true,
            why: "P = W ÷ t = 600 J ÷ 3 s = 200 W.",
          },
          {
            text: "1,800 W",
            correct: false,
            why: "Zidisha kazi kwa muda ikiwa tu unataka nishati kutoka kwa uwezo; hapa gawanya.",
          },
          {
            text: "600 W",
            correct: false,
            why: "Gawanya kwa sekunde 3 pamoja na kutumia 600 J.",
          },
          {
            text: "200 J",
            correct: false,
            why: "Uwezo hupimwa kwa wati, si joul.",
          },
        ],
        why: "Uwezo ni kazi iliyogawanywa kwa muda.",
        rule: "Uwezo ni P = W/t, hupimwa kwa wati, na hupima kasi ya uhamishaji wa nishati.",
        quickGo: {
          prompt: "Mota ya 2,000 W hufanya kazi kwa sekunde 1. Mota ya 100 W hufanya kazi kwa sekunde 100. Ipi hufanya kazi zaidi?",
          choices: [
            {
              text: "Mota ya 100 W, kwa 10,000 J",
              correct: true,
              why: "W = P t: 2,000 × 1 = 2,000 J, wakati 100 × 100 = 10,000 J.",
            },
            {
              text: "Mota ya 2,000 W, kwa sababu ina uwezo mkubwa",
              correct: false,
              why: "Uwezo ni kasi. Jumla ya kazi pia hutegemea muda inavyofanya kazi.",
            },
            {
              text: "Zote hufanya kazi sawa",
              correct: false,
              why: "2,000 J na 10,000 J si sawa.",
            },
            {
              text: "Hakuna hufanya kazi",
              correct: false,
              why: "Zote huhamisha nishati, kwa hiyo zote hufanya kazi.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "P = W/t",
          meaning: "P ni uwezo kwa wati, W ni kazi kwa joul, na t ni muda kwa sekunde.",
          example: "29.4 J zilizohamishwa katika sekunde 0.5 hutoa 58.8 W.",
        },
      },
    },
    {
      heading: "Ufanisi hulinganisha matokeo yanayofaa na jumla ya pembejeo",
      paragraphs: [
        "Ufanisi hulinganisha matokeo yanayofaa na jumla ya pembejeo. Gawanya nishati inayofaa kwa nishati iliyotolewa. Mota huvuta 200 J na kutoa kazi inayofaa ya 150 J. Ufanisi wake ni 150/200 = 0.75. Zidisha kwa 100 kuandika 75%. 50 J nyingine hazipotei. Zinahamishiwa kwa mazingira, hasa kwa kupasha joto na sauti. Mashine halisi haiwezi kufanya vizuri zaidi ya 1.",
        "Mfano huu huchukulia kwamba pembejeo na matokeo yanashughulikia muda ule ule. Pia huchukulia kwamba tulihesabu kila hifadhi. Chaji simu na chaja hupata joto. Kwa hiyo sehemu inayofaa ya pembejeo ni chini ya 1. Nishati pia inaweza kukaa ndani ya mashine kwa muda. Basi kipimo kifupi kinaweza kuonekana bora kuliko 1, jambo linaloonekana haliwezekani. Siyo sheria iliyovunjika. Nishati inayokosekana iko kwenye hifadhi tuliyoiacha. Pima kwa muda wa kutosha, na jumla hulingana tena.",
      ],
      taught: {
        paragraphs: [
          "Ufanisi hulinganisha matokeo yanayofaa na jumla ya pembejeo. Gawanya nishati inayofaa kwa nishati iliyotolewa. Mota huvuta 200 J na kutoa kazi inayofaa ya 150 J. Ufanisi wake ni 150/200 = 0.75. Zidisha kwa 100 kuandika 75%.",
          "50 J nyingine hazipotei. Zinahamishiwa kwa mazingira, hasa kwa kupasha joto na sauti. Mashine halisi haiwezi kufanya vizuri zaidi ya 1.",
          "Mfano huu huchukulia kwamba pembejeo na matokeo yanashughulikia muda ule ule. Pia huchukulia kwamba tulihesabu kila hifadhi. Chaji simu na chaja hupata joto. Kwa hiyo sehemu inayofaa ya pembejeo ni chini ya 1.",
          "Nishati pia inaweza kukaa ndani ya mashine kwa muda. Basi kipimo kifupi kinaweza kuonekana bora kuliko 1, jambo linaloonekana haliwezekani. Siyo sheria iliyovunjika. Nishati inayokosekana iko kwenye hifadhi tuliyoiacha. Pima kwa muda wa kutosha, na jumla hulingana tena.",
        ],
        keyTerms: [
          "ufanisi",
          "matokeo yanayofaa",
          "jumla ya pembejeo",
        ],
        question: "Mota hutumia 200 J na kutoa kazi inayofaa ya 150 J. Ufanisi wake ni upi?",
        choices: [
          {
            text: "75%",
            correct: true,
            why: "Ufanisi = 150 ÷ 200 = 0.75, au 75%.",
          },
          {
            text: "50%",
            correct: false,
            why: "Hiyo inatumia 50 J zilizopotea, si matokeo yanayofaa ya 150 J.",
          },
          {
            text: "133%",
            correct: false,
            why: "Ufanisi hauwezi kuzidi 100%; gawanya yanayofaa kwa jumla ya pembejeo.",
          },
          {
            text: "150%",
            correct: false,
            why: "Gawanya kwa jumla ya pembejeo ya 200 J, usiache matokeo yanayofaa kama asilimia.",
          },
        ],
        why: "Ufanisi ni matokeo yanayofaa yaliyogawanywa kwa jumla ya pembejeo.",
        rule: "Ufanisi hulinganisha matokeo yanayofaa na jumla ya pembejeo na hauwezi kuzidi 1.",
        quickGo: {
          prompt: "Taa hutumia 100 J za nishati ya umeme na kutoa 20 J za mwanga unaofaa. Ufanisi wake ni upi?",
          choices: [
            {
              text: "20%",
              correct: true,
              why: "20 ÷ 100 = 0.2, au 20%.",
            },
            {
              text: "80%",
              correct: false,
              why: "80% ni sehemu iliyohamishiwa kwa mazingira, si sehemu inayofaa.",
            },
            {
              text: "5%",
              correct: false,
              why: "Hiyo inagawanya jumla ya pembejeo kwa matokeo yanayofaa, kinyume chake.",
            },
            {
              text: "100%",
              correct: false,
              why: "Ni 20 J tu kati ya 100 J ni mwanga unaofaa.",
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
      kind: "physics.equation",
      body: "W ni kazi kwa joul; F ni nguvu kwa nyutoni; s ni umbali kwa mita. Fomula inasema kwamba kazi ni nguvu mara umbali.",
      notation: "W = Fs",
      caption: "Uzito wa 19.6 N ulioinuliwa mita 1.5 hutoa W = 19.6 × 1.5 = 29.4 J. Uhamishaji lazima uwe kwenye mwelekeo wa nguvu.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body: "P ni uwezo kwa wati; W ni kazi kwa joul; t ni muda kwa sekunde. Fomula inasema kwamba uwezo ni kazi iliyogawanywa kwa muda.",
      notation: "P = W/t",
      caption: "29.4 J zilizohamishwa katika sekunde 0.5 hutoa 58.8 W. Kazi hiyo hiyo katika sekunde 2 hutoa 14.7 W, kwa sababu kasi ni ndogo.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body: "W ni kazi kwa J; P ni uwezo kwa W; F ni nguvu kwa N; s ni umbali kwa m; t ni muda kwa s. Fomula inaonyesha vizio hivyo katika W = Fs na P = W/t.",
      notation: "W: J · P: W · F: N · s: m · t: s",
      caption: "Joul moja ni nyutoni moja mita, na wati moja ni joul moja kwa sekunde. Kugawanya joul kwa sekunde hutoa wati; kuzidisha nyutoni kwa mita hutoa joul.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Masi ya kilo 2 inainuliwa kwa wima mita 1.5. Kokotoa kazi iliyofanywa dhidi ya mvuto, ukichukulia g = 9.8 N/kg.",
      steps: [
        {
          move: "Kokotoa uzito: W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          why: "Nguvu ya kuinua lazima ilingane na uzito ili kuinua masi kwa mwendo usiobadilika, kwa hiyo nguvu inayohitajika ni uzito.",
        },
        {
          move: "Tumia kazi = nguvu × umbali: W = 19.6 N × 1.5 m.",
          why: "Uhamishaji ni wa wima, kwenye mwelekeo ule ule wa nguvu ya kuinua, kwa hiyo umbali wote unahesabika.",
        },
        {
          move: "Badilisha: W = 29.4 J.",
          why: "Joul ni kizio cha nishati iliyohamishwa. Kazi huhifadhiwa kama nishati ya uwezo wa mvuto.",
        },
      ],
      answer: "Kazi iliyofanywa dhidi ya mvuto ni 29.4 J.",
    },
    {
      id: "w2",
      prompt: "Mota hutumia 200 J za nishati ya umeme na kutoa 150 J za kazi inayofaa ya kimashine. Kokotoa ufanisi wake na nishati inayopotea.",
      steps: [
        {
          move: "Tumia ufanisi = matokeo yanayofaa / jumla ya pembejeo = 150 J / 200 J.",
          why: "Ufanisi hulinganisha nishati inayofaa na jumla ya nishati iliyotolewa. Kiasi vyote viwili lazima viwe na kizio kimoja.",
        },
        {
          move: "Gawanya: ufanisi = 0.75, au 75%.",
          why: "Uwiano hauna kizio. Kuzidisha kwa 100 huueleza kama asilimia.",
        },
        {
          move: "Nishati inayopotea = 200 J − 150 J = 50 J.",
          why: "Uhifadhi wa nishati unamaanisha kwamba nishati inayokosekana huhamishiwa kwa mazingira, kwa kawaida kwa kupasha joto na sauti, si kuharibiwa.",
        },
      ],
      answer: "Ufanisi ni 0.75, na 50 J zimehamishiwa kwa mazingira.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Kubeba sanduku kwa mlalo hufanya kazi dhidi ya mvuto kwa sababu mtu anayebeba huchoka.",
      whyItFails: "Uzito hufanya kazi chini wakati uhamishaji ni wa mlalo, kwa hiyo nguvu na uhamishaji ni vya pembeni na kazi iliyofanywa dhidi ya mvuto ni sifuri. Uchovu unatoka kwa misuli kufanya kazi ya ndani na kwa kuongeza kasi na kushikilia sanduku, si kwa kulinyanyua.",
      correction: "Tumia sehemu tu ya nguvu iliyo kwenye mwelekeo wa uhamishaji. Kwa kubeba kwa mlalo kwa urefu usiobadilika, uzito wa wima hauna uhamishaji kwenye mwelekeo wake.",
      contrast: {
        wrong: "Kubeba sanduku kuvuka chumba hufanya kazi ya mgh.",
        right: "Kulibeba kwa urefu usiobadilika hakufanyi kazi dhidi ya mvuto; kulinyanyua hufanya.",
      },
    },
    {
      id: "m2",
      belief: "Mashine yenye uwezo mkubwa hufanya kazi nyingi zaidi kila wakati.",
      whyItFails: "Uwezo ni kasi ya kazi, si jumla. Mota ya 2,000 W inayofanya kazi kwa sekunde 1 hufanya 2,000 J, wakati mota ya 100 W inayofanya kazi kwa sekunde 100 hufanya 10,000 J. Mashine yenye uwezo mkubwa inaweza kufanya kazi haraka zaidi, lakini jumla hutegemea muda pia.",
      correction: "Zidisha uwezo kwa muda ili kulinganisha jumla ya kazi. Tumia P = W/t na uipange upya kuwa W = Pt wakati kasi na muda vinajulikana.",
      contrast: {
        wrong: "Mota ya 2,000 W hufanya kazi zaidi kwa sababu uwezo wake ni mkubwa.",
        right: "Jumla ya kazi hutegemea uwezo na muda; mota ya 100 W inayofanya kazi kwa muda mrefu inaweza kufanya zaidi.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Nguvu ya 50 N inasogeza kreti mita 4 kwenye mwelekeo wa nguvu. Kokotoa kazi iliyofanywa.",
      hint: "Zidisha nguvu kwa nyutoni kwa umbali kwa mita.",
      answer: "W = 50 N × 4 m = 200 J.",
      feedback: {
        correct: "Ulizidisha nguvu kwa uhamishaji na ukatoa nishati kwa joul.",
        incorrect: "Kazi ni 50 × 4 = 200 J. Kugawanya kwa umbali kungetoa nguvu, si kazi.",
      },
    },
    {
      id: "p2",
      prompt: "Mashine hufanya kazi ya 600 J katika sekunde 3. Kokotoa uwezo wake.",
      hint: "Gawanya kazi kwa joul kwa muda kwa sekunde.",
      answer: "P = 600 J / 3 s = 200 W.",
      feedback: {
        correct: "Uligawanya kazi kwa muda na ukabakiza kizio cha wati.",
        incorrect: "Uwezo ni 600/3 = 200 W. Kuzidisha kungetoa 1,800 J s, ambayo si uwezo.",
      },
    },
    {
      id: "p3",
      prompt: "Taa hutumia 100 J za nishati ya umeme na kutoa 20 J za mwanga unaofaa. Ufanisi wake ni upi?",
      hint: "Gawanya matokeo yanayofaa kwa jumla ya pembejeo, kisha zidisha kwa 100 ikiwa unataka asilimia.",
      answer: "20/100 = 0.2, au 20%.",
      feedback: {
        correct: "Ulinganisha matokeo yanayofaa na jumla ya pembejeo.",
        incorrect: "Ufanisi ni 20 J / 100 J = 0.2. 80 J zilizobaki zinahamishwa kwa kupasha joto.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Kokotoa kazi iliyofanywa kuinua kilo 5 kwa mita 2.0. Tumia g = 9.8 N/kg. Toa kizio.",
      modelAnswer: "98 J",
      marking: [
        "Hukokotoa uzito kama 5 × 9.8 = 49 N.",
        "Huzidisha kwa mita 2.0 kupata 98 J pamoja na kizio.",
      ],
      check: {
        accepted: [
          "98 J",
          "98J",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Mashine huhamisha 900 J za nishati katika sekunde 6.0. Kokotoa uwezo wake, ukitaja kizio.",
      modelAnswer: "150 W",
      marking: [
        "Hutumia P = W/t.",
        "Hugawanya 900 kwa 6.0 kupata 150 W pamoja na kizio.",
      ],
      check: {
        accepted: [
          "150 W",
          "150W",
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Mota hutumia 500 J za nishati ya umeme na kutoa 375 J za kazi inayofaa ya kimashine. Kokotoa ufanisi wake kama sehemu, ukitaja kama ni chini ya 1.",
      modelAnswer: "0.75, ambayo ni chini ya 1",
      marking: [
        "Hutumia ufanisi = matokeo yanayofaa / jumla ya pembejeo.",
        "Hugawanya 375 kwa 500 kupata 0.75 na kusema kwamba 0.75 < 1.",
      ],
      check: {
        accepted: [
          "0.75, ambayo ni chini ya 1",
          "0.75 (chini ya 1)",
          "75%, chini ya 1",
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "75%",
          "0.75 (75%)",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt: "Eleza kwa nini kubeba sanduku kwa mlalo hakufanyi kazi dhidi ya mvuto. Eleza kwa nini ufanisi hauwezi kuzidi 1.",
      modelAnswer: "Uzito hufanya kazi kwa wima wakati uhamishaji ni wa mlalo, kwa hiyo nguvu haina sehemu kwenye mwelekeo wa uhamishaji na kazi dhidi ya mvuto ni sifuri. Ufanisi ni matokeo yanayofaa yaliyogawanywa kwa jumla ya pembejeo. Nishati huhifadhiwa, kwa hiyo matokeo yanayofaa hayawezi kuzidi jumla ya pembejeo; tofauti yoyote huhamishiwa kwa mazingira, na ufanisi zaidi ya 1 ungemanisha kwamba nishati iliundwa.",
      marking: [
        "Hueleza kwamba nguvu na uhamishaji ni vya pembeni kwa kubeba kwa mlalo.",
        "Hufafanua ufanisi kama matokeo yanayofaa juu ya jumla ya pembejeo.",
        "Hutumia uhifadhi wa nishati kukataa ufanisi zaidi ya 1.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt: "Pampu huinua kilo 30 za maji kwa urefu wa mita 5 kila sekunde 10. Kokotoa kazi iliyofanywa kila sekunde na uwezo unaofaa wa pampu. Tafuta ufanisi ikiwa inavuta 200 W. Taja dhana moja.",
      whyItTransfers: "Somo hukokotoa kazi na uwezo kwa kuinua mara moja. Pampu hurudia kuinua mfululizo, kwa hiyo mwanafunzi lazima aunganishe mgh na kasi na kisha kulinganisha uwezo unaofaa na uwezo wa pembejeo.",
      answer: "Kazi kwa kila kuinua = mgh = 30 × 9.8 × 5 = 1,470 J. Kufanya hivi kila sekunde 10 hutoa uwezo unaofaa wa 147 W. Ufanisi = 147/200 = 0.735, au 73.5%. Hesabu huchukulia kwamba maji yanainuliwa kwa kasi isiyobadilika, maji yote yaliyoinuliwa yanafika urefu ule ule, na hasara nyingine isipokuwa tofauti ya pembejeo na matokeo hazizingatiwi.",
      marking: [
        "Hukokotoa kazi kwa kila kuinua kama 1,470 J.",
        "Hugawanya kwa sekunde 10 kupata 147 W.",
        "Hugawanya uwezo unaofaa kwa uwezo wa pembejeo kupata takriban 73.5% na kutaja dhana.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Kazi ni nini, na kizio chake ni kipi?",
      answer: "Kazi ni nguvu mara uhamishaji kwenye mwelekeo wa nguvu, hupimwa kwa joul.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Uwezo ni nini, na huhesabiwaje?",
      answer: "Uwezo ni kasi ya uhamishaji wa nishati, P = W/t, hupimwa kwa wati.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ufanisi huhesabiwaje?",
      answer: "Nishati ya matokeo yanayofaa iliyogawanywa kwa jumla ya nishati ya pembejeo, mara nyingi huelezwa kama asilimia.",
      when: "month-later",
    },
  ],
  summary: [
    "Je, unaweza kukokotoa kazi kwa W = Fs na kueleza kwa nini kubeba kwa mlalo hakufanyi kazi dhidi ya mvuto?",
    "Je, unaweza kukokotoa uwezo kwa P = W/t?",
    "Je, unaweza kueleza kwa nini mashine yenye uwezo mkubwa haifanyi kazi nyingi zaidi kila wakati?",
    "Je, unaweza kukokotoa ufanisi na kusema nishati inayopotea inakwenda wapi?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative: "Kila usemi, jedwali na mchoro pia husemwa kwa maneno, kwa hiyo msomaji asiyeweza kuona mpangilio bado husikia kila sehemu inawakilisha nini.",
    },
    {
      need: "motor",
      alternative: "Majibu huandikwa kwenye sehemu za kawaida au huchaguliwa kwa vitufe vya kawaida; hakuna kukokota, kuchora au kusogeza kielekezi kwa muda maalum.",
    },
    {
      need: "dyslexia",
      alternative: "Ufumbuzi umegawanywa katika mistari mifupi yenye lebo, na neno jipya hufafanuliwa linapotokea kwa mara ya kwanza badala ya kwenye kamusi tofauti.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo, mifano, mazoezi, tathmini, kazi ya uhamisho na maswali ya ukumbushaji ni ya asili ya OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa dhidi ya mtaala uliochapishwa wa Fizikia ya GCSE, nishati: kazi, uwezo na ufanisi.",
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

export const SWAHILI_TITLE = "Kazi, uwezo na ufanisi";
