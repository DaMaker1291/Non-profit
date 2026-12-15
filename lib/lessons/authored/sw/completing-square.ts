import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Mwalimu asilia wa Kiswahili bado hajakagua.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, aljebra: kukamilisha mraba, vigeuko na kutatua milinganyo ya mraba",
    level: "Key Stage 4, Higher",
    note:
      "Wigo umetajwa dhidi ya maudhui ya hisabati ya GCSE yaliyochapishwa. Mfano wa patio, mifano, mazoezi, tathmini, uhamishaji na marudio ni ya asili ya OpenMind. Hakuna maandishi ya muhtasari, kitabu cha kiada au mtihani yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Kamilisha mraba kwenye mlinganyo wa mraba kama x² + bx + c. Uandike kama (x + p)² + q. Sema kwa nini thamani inabaki ile ile.",
      evidence:
        "Akipewa x² + 6x + 5, mwanafunzi huandika (x + 3)² − 4, huonyesha kwamba 9 iliongezwa ndani ya mabano na kutolewa nje, na kukagua kwamba maumbo yote mawili yanatoa 5 wakati x ni sifuri.",
    },
    {
      statement:
        "Soma kigeuko na kiwango cha chini au cha juu kutoka kwenye mraba uliokamilishwa. Fanya hivyo hata wakati alama ya mabano ni hasi.",
      evidence:
        "Kwa (x − 4)² − 5, mwanafunzi husema kiwango cha chini ni −5 na kinatokea kwenye x = 4, na kueleza kwamba mraba hauwezi kuwa hasi.",
    },
    {
      statement:
        "Tatua mlinganyo wa mraba kwa kutengeneza mraba kamili. Chukua mizizi yote miwili ya mraba. Kagua jibu kwa uingizwaji.",
      evidence:
        "Kwa x² + 4x + 1 = 0, mwanafunzi hufikia (x + 2)² = 3, huandika x = −2 + √3 au x = −2 − √3, na kuweka mzizi mmoja tena kwenye mlinganyo wa awali.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Panua (x + 3)². Hifadhi muhula wa kati.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. Hiyo ni x² + 6x + 9. Vipande viwili vya 3x ni zao za msalaba. Viunganishe. Usivitupe.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Tatua x² − 5x + 6 = 0 kwa kutenganisha kwa vigawo. Hiyo inamaanisha kuiandika kama mabano mawili. Sema majibu mawili yanamaanisha nini kwenye grafu.",
        answer:
          "Vigawo ni (x − 2)(x − 3). Kwa hiyo x = 2 au x = 3. Hizo ni sehemu mbili ambapo mkunjo wenye umbo la U, parabola, unavuka mhimili wa x.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Patio ni mraba, mita x kwa mita x. Vipande viwili vinaenda kando ya pande mbili. Kila kipande kina upana wa mita 3. Umbo jipya karibu ni mraba. Lakini kuna pengo la mraba kwenye kona. Vipande havikutani hapo. Pengo ni mita 3 kwa mita 3. Hadi sasa eneo ni x² + 3x + 3x. Hiyo ni x² + 6x. Pengo ni 9 ambayo ingekamilisha mraba.",
    why:
      "Masomo mengi hutoa kukamilisha mraba kama orodha ya hatua. Nusu ya kizidishi. Ipe mraba. Iongeze. Iondoe. Mwanafunzi anaweza kusema orodha na bado kutumia namba isiyo sahihi. Patio inaipa hatua kazi unayoweza kuiona. Nusu ya 6 ni upana wa kila kipande. Kupiga 3 mraba kunatoa kona inayokosekana. Kuongeza na kutoa 9 ile ile hubadilisha maandishi, si thamani. Umbo likieleweka, kigeuko na mizizi hufuata.",
  },

  explanation: [
    {
      heading: "Mraba na vipande viwili sawa huacha pengo",
      paragraphs: [
        "x² + 6x si mraba kamili. Mraba kamili ni mabano yanayozidishwa na yenyewe. x² ni mraba wenye upande x. 6x ni vipande viwili sawa, kila kimoja 3x. Kipande kimoja huenda kando ya mojawapo ya pande mbili. Kugawanya 6 kuwa 3 + 3 si hila. Vipande ni sawa kwa sababu umbo la kwanza ni mraba. Kwa hiyo kila kipande huchukua nusu ya kizidishi cha x. Umbo ni mraba, vipande viwili na kona inayokosekana. Ndiyo sababu mabano moja hayajaweza kulieleza bado.",
        "Kona inayokosekana ni mita 3 kwa mita 3. Eneo lake ni 9. Ongeza kona hiyo na unapata x² + 6x + 9. Hiyo ni mraba wenye upande x + 3. Kupanua ni kuzidisha mabano. Panua (x + 3)² na unapata x² + 3x + 3x + 9. Hivyo ni vipande vinne vilevile: mraba, vipande viwili na kona. Picha na upanuzi vinaeleza kitu kimoja. Kila kimoja hukagua kingine. 6 iligawanywa kwa nusu kwa sababu kuna vipande viwili sawa. Haikuwa kwa sababu 6 ni namba rahisi.",
      ],
    },
    {
      heading: "Ongeza kona, kisha uondoe tena",
      paragraphs: [
        "Wakati mwingine kigezo kisichobadilika tayari kipo. Katika x² + 6x + 5 kigezo kisichobadilika ni 5, si 9. Kigezo kisichobadilika ni namba isiyo na x ndani yake. Ongeza 9 kutengeneza mraba kamili. Kisha toa 9 mara moja. Kwa hiyo maandishi ni (x² + 6x + 9) − 9 + 5. Mabadiliko mawili yanaghairi. Thamani ni ile ile kwa kila x. Mabano sasa ni mraba kamili. Namba zilizobaki zinaweza kuunganishwa.",
        "Jibu ni (x + 3)² − 4. Mabano ni mraba uliokamilishwa. −4 ndiyo iliyobaki. 9 iliyoongezwa inatoka, na 5 inaingia. Kizidishi ni namba iliyo mbele ya x. Kanuni inatoshea mstari mmoja. Gawanya kizidishi cha x kwa nusu. Piga nusu hiyo mraba. Weka nusu kwenye mabano. Toa mraba huo kutoka kwenye kigezo kisichobadilika. Kwa x² + 6x + 5 nusu ni 3. Mraba wake ni 9. Kisha 5 − 9 = −4. Umbo ni (x + 3)² − 4.",
        "Alama ya nusu hufuata alama ya muhula wa x. Kwa x² − 6x nusu ni −3. Kwa hiyo mabano ni (x − 3)². Mraba unaotoa bado ni 9. Kuandika (x + 3)² kwa x² − 6x si kosa dogo. Panua na muhula wa kati ni +6x. Alama si sahihi, kwa hiyo msemo umebadilika. Mstari mmoja wa upanuzi unakamata kosa hilo. Ndiyo sababu njia inaishia na ukaguzi, si jibu la kukumbukwa.",
      ],
    },
    {
      heading: "Mraba uliokamilishwa huonyesha kigeuko",
      paragraphs: [
        "Mraba huwa hauna hasi kamwe. (x + 3)² ni sifuri kwenye x = −3. Ni chanya kila mahali pengine. Kwa hiyo (x + 3)² − 4 ni angalau −4. Hufikia −4 tu wakati mabano ni sifuri. Hilo hutokea kwenye x = −3. Kwa hiyo kigeuko ni (−3, −4). Kigeuko ni khatua ya chini au ya juu ya mkunjo. Mstari wima unaopita humo ni mhimili wa ulinganifu. Mkunjo huakisi kila upande wa mstari huo. Hii ni kiwango cha chini, na hukuhitaji jedwali wala mchoro. Namba baada ya mabano ni thamani ya chini. Namba inayofanya mabano kuwa sifuri ni ratibu ya x. Alama yake ni kinyume cha alama ya mabano.",
        "Ikiwa mraba unatolewa, jibu hubadilika. 5 − (x − 2)² ina kiwango cha juu cha 5 kwenye x = 2. Mraba ni angalau sifuri, na unaiondoa. Kwa hiyo juu ya mkunjo ni 5. Alama iliyo mbele ya mabano huamua kiwango cha chini au cha juu. Alama iliyo ndani ya mabano huamua ratibu ya x. Tenganisha alama hizo mbili. Hiyo ni sehemu kubwa ya ujuzi.",
      ],
    },
    {
      heading: "Hatua hiyo hiyo hutatua milinganyo",
      paragraphs: [
        "Kukamilisha mraba pia hutatua milinganyo ambayo hayatenganishwi kwa vigawo. Anza na x² + 4x + 1 = 0. Mlinganyo una alama ya sawa, na huuliza thamani za x. Andika upande wa kushoto kama (x + 2)² − 3. Hamisha −3: (x + 2)² = 3. Mraba sawa na 3 una mizizi miwili ya mraba. Mzizi wa mraba ni namba ambayo mraba wake unatoa thamani hiyo. Mizizi ni +√3 na −√3. Kwa hiyo x + 2 = √3 au x + 2 = −√3. Hiyo inatoa x = −2 + √3 au x = −2 − √3. Kuchukua mzizi chanya tu hupoteza jibu moja. Hiyo ni hasara ile ile ya kuacha ± katika fomula ya mraba.",
        "Fomula ya mraba ni mchakato huu uliofanywa mara moja kwa herufi. Mlinganyo wa mraba ni msemo wenye muhula wa x². Gawanya kwa a. Kamilisha mraba kwenye vizidishi vya jumla. Fomula inaonekana na ± yake kwa sababu mraba una mizizi miwili. Ndiyo sababu fomula haihitaji uthibitisho tofauti ili kuaminika. Ni njia hii yenye herufi badala ya namba. Sehemu iliyo chini ya kipeo huamua mizizi miwili. Inaweza kuwa halisi, inayorudiwa au haipo. Grafu inaonyesha ukweli huo huo.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "Patio ni mraba wenye upande x, pamoja na vipande viwili vya 3 kwa x. Kona ni 3 kwa 3, kwa hiyo eneo lake ni 9. Kona iliyowekwa alama ni kipande kinachogeuza umbo lenye pengo kuwa mraba.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "Mraba wa x² na vipande viwili vya 3x vinatengeneza x² + 6x. 9 iliyowekwa alama hufunga kona. Mraba uliokamilishwa una upande x + 3 na eneo (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "Mraba wa x² na vipande viwili vya 3x ni umbo lenye pengo. Kona ya 3 kwa 3 pekee ndiyo inayokosekana. Imechorwa ikiwa imejazwa. Kuongeza 9 yake kunakamilisha mraba wenye upande x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Wakati msemo tayari una kigezo kisichobadilika, ongeza kona inayokosekana na uiondoe tena. Mabadiliko mawili yanaghairi. Thamani inabaki ile ile, na mabano yanakuwa mraba kamili.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "9 inaingia ndani ya mraba na inatoka mara moja. Kwenye x = 0 maumbo yote mawili yanatoa 5. Huo ni ukaguzi kwamba thamani haikubadilika.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "Mraba uliokamilishwa ni nakala iliyohamishwa ya y = x². Mabano huhamisha mkunjo kando. Kigezo kisichobadilika huhamisha juu au chini. Kwa hiyo unaweza kusoma kigeuko kutoka kwenye namba.",
      notation: "y = (x + 3)² − 4   ·   kigeuko (−3, −4)",
      caption:
        "Mraba ni sifuri kwenye x = −3, kwa hiyo khatua ya chini iko hapo. −4 baada ya mabano huhamisha mkunjo wote chini kwa 4. Kwa hiyo −4 ni thamani ya chini.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Andika x² + 6x + 5 kama (x + p)² + q. Taja kigeuko.",
      steps: [
        {
          move:
            "Gawanya kizidishi cha x kwa nusu. Nusu ya 6 ni 3. Kwa hiyo mabano ni (x + 3).",
          why:
            "6x ni vipande viwili vya 3x. Nusu ya kizidishi inatoa urefu ulioongezwa kwa x. Mabano hutumia nusu hiyo, si 6 nzima.",
        },
        {
          move:
            "Piga nusu mraba: 3² = 9. Ongeza 9 ndani ya mraba na utoe 9 nje.",
          why:
            "9 ni kona inayokosekana. Kuiongeza kunakamilisha mraba. Kutoa 9 ile ile kunahifadhi thamani.",
        },
        {
          move:
            "Andika (x + 3)² kwa x² + 6x + 9. Kisha unganisha vigezo visivyobadilika. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "Mabano sasa ni mraba kamili. Namba zilizobaki ni −9 na 5 ya awali. Zinaunganika kuwa −4.",
        },
        {
          move:
            "Mabano ni sifuri kwenye x = −3. Kwa hiyo kiwango cha chini ni −4. Kigeuko ni (−3, −4).",
          why:
            "Mraba huwa hauna hasi kamwe. Thamani ndogo zaidi ni kigezo kisichobadilika baada ya mabano. Ratibu ya x hufanya mabano kuwa sifuri.",
        },
      ],
      answer: "(x + 3)² − 4; kigeuko (−3, −4), kiwango cha chini.",
    },
    {
      id: "w2",
      prompt:
        "Andika x² − 8x + 11 katika umbo la mraba uliokamilishwa. Taja thamani yake ya chini.",
      steps: [
        {
          move: "Gawanya −8 kwa nusu kupata −4. Kwa hiyo mabano ni (x − 4).",
          why:
            "Alama ya nusu hufuata alama ya muhula wa x. (x + 4) ingepanuka kuwa +8x kwenye kati. Alama hiyo si sahihi.",
        },
        {
          move: "Piga −4 mraba kupata 16. Ongeza 16 na utoe 16.",
          why:
            "Mraba wa nusu hasi ni chanya. Kona inayokosekana ina eneo 16. Kuongeza na kutoa namba ile ile kunahifadhi thamani.",
        },
        {
          move: "Andika (x − 4)² − 16 + 11. Hiyo ni (x − 4)² − 5.",
          why:
            "Mihula mitatu ya kwanza hutengeneza mraba uliokamilishwa. Namba mbili zinaunganika kuwa −5.",
        },
        {
          move:
            "Mabano ni sifuri kwenye x = 4. Kwa hiyo kiwango cha chini ni −5, kwenye nukta (4, −5).",
          why:
            "Mraba ni sifuri kwenye x = 4 na chanya mahali pengine. Hiyo hufanya msemo wote kuwa mdogo zaidi hapo.",
        },
      ],
      answer: "(x − 4)² − 5; kiwango cha chini −5 kwenye x = 4, kigeuko (4, −5).",
    },
    {
      id: "w3",
      prompt: "Tatua x² + 4x + 1 = 0 kwa kukamilisha mraba.",
      steps: [
        {
          move: "Nusu ya 4 ni 2. Kwa hiyo anza na (x + 2)².",
          why:
            "4 inagawika kuwa vipande viwili sawa vya 2x. Ndiyo sababu mabano hutumia 2, si 4.",
        },
        {
          move:
            "Ongeza 4 na utoe 4. Kwa hiyo x² + 4x + 1 inakuwa (x + 2)² − 4 + 1. Hiyo ni (x + 2)² − 3.",
          why:
            "4 inakamilisha mraba. 4 ile ile inatoka, na 1 ya awali inaingizwa kwenye −3.",
        },
        {
          move:
            "Weka mraba sawa na sifuri: (x + 2)² − 3 = 0. Kwa hiyo (x + 2)² = 3.",
          why:
            "Kuhamisha namba kunaweka mraba peke yake. Mizizi yote miwili inaweza kuchukuliwa kutoka umbo hilo.",
        },
        {
          move:
            "Chukua mizizi yote miwili: x + 2 = √3 au x + 2 = −√3. Kwa hiyo x = −2 + √3 au x = −2 − √3.",
          why:
            "√3 na −√3 zote zinapiga mraba kupata 3. Kuchukua mzizi mmoja hupoteza suluhu.",
        },
      ],
      answer: "x = −2 + √3 au x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(x + 3)² ni x² + 9, kwa sababu kupiga mabano mraba hupiga kila sehemu mraba.",
      whyItFails:
        "Kupiga mabano mraba kunamaanisha kuzidisha mabano yote kwa yenyewe. (x + 3)(x + 3) = x² + 3x + 3x + 9. Mihula miwili ya 3x ni vipande vya patio. Kuiacha inaondoa muhula wote wa kati. Kwenye x = 1 mraba sahihi ni 16. x² + 9 inatoa 10. Kwa hiyo kanuni inashindikana tayari kwenye thamani unayoweza kukagua.",
      correction:
        "Andika mabano mara mbili. Zidisha kila muhula katika ya kwanza kwa kila muhula katika ya pili. Jibu lina muhula wa kati isipokuwa zao za msalaba zinaghairi. Zinaghairi tu tofauti ya miraba miwili.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 inakuwa (x + 3)² − 9. Sababu iliyotolewa: 9 ndiyo namba iliyotolewa.",
      whyItFails:
        "Kutoa kunaondoa kona iliyoongezwa. Lakini +5 ya awali inaachwa. Kwa hiyo msemo hausawa tena na ule ulioanza nao. Weka x = 0 kwenye yote mawili. Ya awali inatoa 5. (x + 3)² − 9 inatoa 0. Namba iliyobaki lazima ihusishe 5 pamoja na 9 iliyotolewa.",
      correction:
        "Baada ya kukamilisha mraba, unganisha kila namba iliyobaki. Hapa −9 + 5 = −4. Kwa hiyo umbo ni (x + 3)² − 4. Weka x = 0: 9 − 4 = 5, kama inavyotakiwa.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "Mabano ya x² − 6x + 5 ni (x + 3)². Sababu iliyotolewa: nusu ya 6 ni 3.",
      whyItFails:
        "Nusu ya −6 ni −3, si +3. Alama ni ya muhula wa x, kwa hiyo inaingia kwenye mabano. Panua (x + 3)² na muhula wa kati ni +6x. Ya awali ina −6x. Alama hiyo si sahihi. Ukaguzi wa upanuzi hukamata hili kabla umbo lisilo sahihi halijatumika.",
      correction:
        "Gawanya kizidishi chenye alama kwa nusu: −6 ÷ 2 = −3. Kwa hiyo mabano ni (x − 3)². Panua mteja. Muhula wa kati lazima urudi na alama yake ya awali.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Andika x² + 10x + 7 katika umbo la mraba uliokamilishwa. Taja thamani ya chini.",
      hint:
        "Nusu ya 10 ni 5, kwa hiyo anza na (x + 5)². Piga 5 mraba, kisha uiongeze na uiondoe kabla ya kuunganisha vigezo visivyobadilika.",
      answer: "(x + 5)² − 18; thamani ya chini ni −18 kwenye x = −5.",
      feedback: {
        correct:
          "Uligawanya 10 kwa nusu, ukipiga 5 mraba kupata 25, na kuunganisha −25 + 7 kupata −18. Mabano ni sifuri kwenye x = −5, kwa hiyo −18 ni kiwango cha chini.",
        incorrect:
          "Mabano yanapaswa kuwa (x + 5)² na mraba unaotolewa ni 25. Kuunganisha −25 na 7 ya awali kunatoa −18, si 7 au −25.",
      },
    },
    {
      id: "p2",
      prompt: "Andika x² − 4x + 1 katika umbo la mraba uliokamilishwa. Taja kigeuko chake.",
      hint:
        "Nusu ya −4 ni −2, kwa hiyo mabano hutumia alama ya kutoa. Piga −2 mraba kupata 4, kisha ongeza na utoe 4.",
      answer: "(x − 2)² − 3; kigeuko ni (2, −3), kiwango cha chini.",
      feedback: {
        correct:
          "Mabano ni (x − 2)² na vigezo visivyobadilika vinaunganika kuwa −3. Mabano ni sifuri kwenye x = 2, kwa hiyo kiwango cha chini ni −3.",
        incorrect:
          "Nusu ya −4 ni −2, kwa hiyo mabano ni (x − 2), si (x + 2). Baada ya kutoa 4 na kuongeza 1 ya awali, kigezo kisichobadilika ni −3.",
      },
    },
    {
      id: "p3",
      prompt: "Tatua x² + 6x + 2 = 0 kwa kukamilisha mraba.",
      hint:
        "Nusu ya 6 ni 3. Andika (x + 3)², toa 9, na ujumuishe 2 ya awali. Kisha tenga mraba na uchukue mizizi yote miwili.",
      answer: "(x + 3)² = 7, kwa hiyo x = −3 + √7 au x = −3 − √7.",
      feedback: {
        correct:
          "Kukamilisha mraba kunatoa (x + 3)² − 7 = 0. Kuchukua mizizi yote miwili ya mraba kunatoa suluhu mbili kamili.",
        incorrect:
          "Mraba uliokamilishwa ni (x + 3)² − 7, si (x + 3)² − 9. Baada ya kuhamisha 7, chukua mizizi chanya na hasi; vinginevyo suluhu moja inapotea.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Ni namba ipi unayoongeza na kutoa ili kukamilisha mraba kwa x² + 12x?",
      modelAnswer: "36",
      marking: [
        "Hugawanya kizidishi 12 kwa nusu kupata 6.",
        "Hupiga nusu mraba kupata 36, ambayo ni kona inayokosekana.",
      ],
      check: {
        accepted: ["36", "36.0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "x² − 10x + 27 imeandikwa kama (x − 5)² + q. Thamani ya chini ni ipi?",
      modelAnswer: "2",
      marking: [
        "Hukamilisha mraba: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Husoma kiwango cha chini kama kigezo kisichobadilika baada ya mraba, ambayo ni 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Kuongeza 9 kisha kutoa 9 kunaongeza sifuri. Eleza kwa nini x² + 6x + 5 haibadiliki. Sema kwa nini (x + 3)² si x² + 9. Tumia uingizwaji mmoja kwa kila hoja.",
      modelAnswer:
        "Kuongeza 9 na kutoa 9 ni kuongeza sifuri. Kwa hiyo thamani ni ile ile kwa kila x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. Kwenye x = 0 ya awali inatoa 5. Umbo lililokamilishwa linatoa 9 − 4. Hiyo pia ni 5. Lakini (x + 3)² inamaanisha (x + 3)(x + 3). Hiyo inapanuka kuwa x² + 3x + 3x + 9. Kwa hiyo ni x² + 6x + 9, si x² + 9. Kwenye x = 1 mabano yanatoa 16. x² + 9 inatoa 10. Mihula ya msalaba si ya hiari.",
      marking: [
        "Hueleza kwamba kuongeza na kutoa namba ile ile ni kuongeza sifuri, kwa hiyo thamani haibadiliki.",
        "Huonyesha umbo la mraba uliokamilishwa (x + 3)² − 4 na uingizwaji unaokubaliana na ya awali.",
        "Hupanua (x + 3)² kuwa x² + 6x + 9, akitaja mihula miwili ya msalaba.",
        "Hutumia uingizwaji wa namba kuonyesha kwamba x² + 9 haisawa na mraba.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Grafu ya y = (x + 3)² − 4 ina kigeuko. Taja ratibu zake na mhimili wake wa ulinganifu. Eleza jinsi mraba uliokamilishwa unaonyesha kwamba −4 ni thamani ya chini.",
      modelAnswer:
        "Kigeuko ni (−3, −4). Mhimili wa ulinganifu ni mstari wima x = −3 unaopita kwenye nukta hiyo. Mraba huwa hauna hasi kamwe. Kwa hiyo (x + 3)² ni angalau 0 kwa kila x. Ongeza −4, na y ni angalau −4. Thamani −4 hufikiwa wakati x + 3 = 0. Hiyo ni x = −3. Kwa hiyo −4 ni thamani ya chini, si nukta tu kwenye mkunjo.",
      marking: [
        "Hutaja kigeuko (−3, −4).",
        "Hutoa mhimili wa ulinganifu x = −3.",
        "Hueleza kwamba (x + 3)² huwa hauna hasi kamwe, kwa hiyo y ni angalau −4 na hufikia thamani hiyo kwenye x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Ukumbi wa sinema unaeleza faida yake ya kila mwezi, kwa mamia ya pauni, kama P = 80x − 2x² − 600, ambapo x ni bei ya tiketi kwa pauni. Kamilisha mraba kupata bei inayoongeza faida zaidi. Taja faida ya juu. Eleza kwa nini −2 lazima itolewe kwanza kama kigawo.",
      whyItTransfers:
        "Mlinganyo wa mraba una kizidishi cha kwanza cha −2 na unaeleza kiwango cha juu badala ya cha chini, kwa hiyo mwanafunzi lazima atoe kigawo kabla ya kukamilisha mraba na kutafsiri mabano hasi kwa usahihi. Muktadha pia unahitaji jibu litajwe kwa pauni na kama bei, si kama nukta ya aljebra tu.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. Mabano ni sifuri kwenye x = 20, na kizidishi hasi hufanya kigeuko kuwa kiwango cha juu, kwa hiyo faida ya juu ni mamia 200 ya pauni, au £20,000, kwenye bei ya tiketi ya £20. −2 inatolewa kwanza kama kigawo kwa sababu kanuni ya mraba uliokamilishwa inadhani kizidishi cha kwanza ni 1; kuiacha ndani kungeifanya mabano yapanuke kuwa −2x² badala ya x².",
      marking: [
        "Hutoa −2 kama kigawo kabla ya kukamilisha mraba.",
        "Hupata P = −2(x − 20)² + 200.",
        "Husoma kiwango cha juu kama mamia 200 ya pauni, au £20,000.",
        "Hutaja bei ya tiketi kama £20 na kueleza kwa nini kizidishi hasi kinafanya hii kuwa kiwango cha juu.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Andika x² + 8x + 7 katika umbo la mraba uliokamilishwa.",
      answer: "(x + 4)² − 9, kwa sababu nusu ya 8 ni 4 na 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Tatua (x − 2)² = 5, ukitoa mizizi yote miwili.",
      answer: "x = 2 + √5 au x = 2 − √5; alama zote mbili zinahitajika kwa sababu zote zinapiga mraba kupata 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Andika x² − 12x + 32 katika umbo la mraba uliokamilishwa na utaje kigeuko chake.",
      answer:
        "(x − 6)² − 4, kwa hiyo kigeuko ni (6, −4) na ni kiwango cha chini.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx ni mraba wenye upande x pamoja na vipande viwili sawa. Nusu ya b ni upana wa kipande. Kupiga nusu hiyo mraba kunatoa kona inayokosekana.",
    "Kukamilisha mraba, ongeza kona ndani ya mabano. Toa namba ile ile nje. Kisha unganisha vigezo visivyobadilika.",
    "Umbo (x + p)² + q lina kigeuko chake kwenye (−p, q). Mraba huwa hauna hasi kamwe. Kwa hiyo q ni kiwango cha chini wakati mabano yanaongezwa. Ni kiwango cha juu wakati mabano yanatoa.",
    "Kutatua kwa njia hii hutengeneza mraba kamili na kuchukua mizizi yote miwili. Namba chanya ina mzizi chanya na mzizi hasi wa mraba.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila msemo wa mraba uliokamilishwa husomwa kwa maneno pamoja na alama: “x jumlisha tatu, yote mraba, toa nne”, ili mabano na kigezo kisichobadilika kinachotolewa visidhaniwe kuwa mihula tofauti.",
    },
    {
      need: "dyslexia",
      alternative:
        "Njia imepangwa kama hatua nne fupi zilizoitwa — gawanya kwa nusu, piga mraba, rekebisha, soma — kwa mstari mmoja kwa kila hatua badala ya kundi zito la alama.",
    },
    {
      need: "colour-vision",
      alternative:
        "Mfano wa eneo wa mpango huweka alama 9 iliyowekwa pamoja na thamani yake pamoja na kupakwa rangi, kwa hiyo kona iliyoongezwa inatambulika bila kutegemea rangi.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote huandikwa katika visanduku vya kawaida vya maandishi; mchoro unasomwa tu na hakuna kuvuta au kusogeza kwa usahihi kunahitajika.",
    },
    {
      need: "low-vision",
      alternative:
        "Mchoro na maelezo yake yamewekwa kwa ukubwa sawa wa maandishi kama maelezo, na maelezo husema mraba uliokamilishwa kwa maneno kwa mwanafunzi asiyeweza kusoma mchoro.",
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
        "Maandishi yote ya kufundisha, mfano wa patio, mifano, mazoezi, tathmini, uhamishaji na marudio ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui ya hisabati ya GCSE yaliyochapishwa kwa aljebra na milinganyo ya mraba.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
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
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
