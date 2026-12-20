import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili ya somo la algebra-expressions. Bado mwalimu asilia wa
// Kiswahili hajakagua. Maneno ya hisabati na namba hayajabadilishwa.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expressions",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, aljebra: nukuu, kukusanya mihula inayofanana na kupanua mabano",
    level: "Hatua muhimu 3 hadi GCSE Foundation",
    note:
      "Wigo umetajwa kwa kuzingatia maudhui rasmi ya hisabati ya GCSE. Hakuna maandishi ya muhtasari au kitabu yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Soma 5x kama kiwango cha x. Eleza jinsi 5x, 5 + x na x mara x vinavyotofautiana.",
      evidence:
        "Kwa x = 4, mwanafunzi anatafuta thamani ya 5x kuwa 20, anaitofautisha na 5 + x = 9, na anaeleza kwamba x iliyozidishwa kwa x ni x² badala ya 2x.",
    },
    {
      statement:
        "Rahisisha usemi kwa kukusanya mihula yenye herufi ile ile. Sema kwa nini mihula isiyofanana haiwezi kuunganishwa.",
      evidence:
        "Mwanafunzi anarahisisha 7x + 4 − 3x + 9 kuwa 4x + 13, anaweka mihula ya x kando na namba zisizo na herufi (constants), na anakataa 3x + 2y = 5xy kwa kuingiza namba.",
    },
    {
      statement:
        "Panua mabano moja kwa kuzidisha kila muhula ulio ndani yake. Angalia jibu kwa kutumia namba.",
      evidence:
        "Mwanafunzi anapanua 3(x + 4) kuwa 3x + 12, anaeleza kwa nini 3x + 4 ni ndogo mno, na anaangalia namna zote mbili kwa x = 2 kwa kupata 18 kutoka kila moja.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Fanya 3 + 4 × 2.",
        answer:
          "11. Kuzidisha hutengeneza kiasi kimoja cha nane. Tatu huongezwa kwacho. Kufanya kazi kutoka kushoto kwenda kulia kunaweza kutoa 14 kimakosa.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Fanya (3 + 4) × 2.",
        answer:
          "14. Mabano hufanya saba kuwa kiasi kinachozidishwa mara mbili. Hiyo ni mkusanyiko tofauti na ukaguzi wa kwanza.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Shule huhifadhi kalamu zake za ubao mweupe katika masanduku yanayofanana. Kila sanduku lina idadi isiyojulikana ya kalamu. Rafu ina masanduku matatu na kalamu nne zilizo nje. Unaweza kuandika jumla kama 3x + 4. Hiyo ni fupi kuliko kuchora kila sanduku. Ina faida tu ikiwa bado unaweza kujibu maswali. Kuna kalamu ngapi ikiwa sanduku lina sita? Nini kinatokea ikiwa mwalimu mwingine anaongeza masanduku mawili zaidi? Usemi ni maelezo mafupi ya kiasi. Si msimbo wa kujifunza.",
    why:
      "Aljebra huanza wakati namba bado haijulikani. Bado unapaswa kuihesabu, kuiunganisha na kuilinganisha. Herufi ni jina la namba hiyo. Namba iliyo mbele ya herufi husema ni nakala ngapi unazo. Tatizo moja linaweza kutoa thamani tofauti kwa herufi. Ndani ya usemi mmoja, herufi husimama kwa thamani moja. Hatua tatu hufuata kutoka kwa wazo hilo. Kusanya mihula inayoelezea aina moja ya kitu. Panua mabano yanayozidisha kiasi kizima. Weka thamani ili kuangalia kwamba usemi bado unamaanisha kile kile.",
  },

  explanation: [
    {
      heading: "Herufi ni namba yenye jina",
      paragraphs: [
        "Katika 5x, 5 huitwa kizidishi (coefficient). x ni kisichojulikana (unknown). Usemi unamaanisha nakala tano za x zilizojumlishwa pamoja. Ikiwa x ni 4, thamani ni 20. Haimaanishi tano zikifuatiwa na nne. Pia haimaanishi tano pamoja na nne. Kizidishi hukuambia una nakala ngapi za kisichojulikana. Herufi hukuambia ni kisichojulikana kipi kinahesabiwa. Kwa hiyo 5x na 5 + x ni usemi tofauti. Vinashikilia alama mbili zile zile, lakini havishikilii kiasi kile kile.",
        "Herufi inaweza kuwa kigeu (variable). Kigeu ni namba inayobadilika kutoka hali hadi hali. Herufi pia inaweza kuwa kisichojulikana. Kisichojulikana ni namba ambayo hujaipata bado. Daftari linagharimu £3. Gharama ya daftari n ni 3n. Hapa n ni kigeu, kwa sababu idadi ya daftari inaweza kubadilika. Sasa chukua masanduku matatu na kalamu nne zilizo nje, zenye kalamu ishirini na mbili kwa jumla. Hapa x ni kisichojulikana, kwa sababu kuna thamani moja ya kutafuta. Aljebra hufanya kazi vivyo hivyo katika hali zote mbili. Weka thamani, na usemi unakuwa namba. Shikilia maana hiyo machoni. Ndipo hutamtendea x kama kitu. Hutasoma x kama njia fupi ya kuandika tarakimu 1.",
      ],
    },
    {
      heading: "Mihula inayofanana peke yake inaweza kuhesabiwa pamoja",
      paragraphs: [
        "Mihula ni sehemu za usemi. Kujumlisha na kutoa huzitenganisha. Katika 7x + 4 − 3x + 9 kuna mihula minne. Miwili ni mihula ya x. Miwili ni namba zisizo na herufi. Mihula ya x ni mihula inayofanana (like terms), kwa sababu sehemu yao ya herufi ni ile ile hasa. Namba zisizo na herufi pia ni mihula inayofanana, kwa sababu hazina sehemu ya herufi. Kusanya 7x na −3x kupata 4x. Kusanya 4 na 9 kupata 13. Usemi unarahisika kuwa 4x + 13. Mpangilio wa mihula haubadilishi thamani. Kupanga makundi hufanya kiwango kionekane kwa urahisi.",
        "Mihula yenye herufi tofauti haiwezi kuunganishwa. Huwezi kujumlisha vizidishi vyao. Katika 3x + 2y, x na y ni visichojulikana tofauti. Usemi huhesabu tatu za kitu kimoja na mbili za kingine. Kwa hiyo unabaki kama 3x + 2y. Kuandika 5xy hubuni zao ambalo halikuwa swali kabisa. Kuingiza namba huonyesha kosa haraka. Chukua x = 2 na y = 2. Usemi wa awali ni 10. Usemi 5xy ni 20. Kanuni hiyo hiyo huweka x na x² mbali. x moja ni urefu. x² ni eneo. Kwa hiyo 3x + 2x² haviwezi kuwa 5x² au 5x cubed. Sehemu za herufi hutaja ukubwa tofauti wa kiasi.",
      ],
    },
    {
      heading: "Kupanua huzidisha mabano yote",
      paragraphs: [
        "Mabano huweka mihula pamoja kama kiasi kimoja. Katika 3(x + 4), kiasi kizima x + 4 kinazidishwa mara tatu. Kwa hiyo x na 4 zote zinazidishwa mara tatu. Hiyo hutoa 3x + 12. Mfano wa eneo (area model) huonyesha kwa nini. Chora mstatili wenye urefu wa vitengo vitatu. Gawanya upana wake kuwa sehemu iliyoandikwa x na sehemu iliyoandikwa 4. Kipande kikubwa kina eneo 3x. Kipande chembamba kina eneo 12. Eneo la jumla ni vipande viwili vilivyojumlishwa. Kupanua huandika eneo la vipande viwili kando. Kutaja mstatili mzima mara moja hufanya kazi ile ile kwa hatua moja.",
        "Kanuni hiyo pia inafanya kazi na kutoa ndani ya mabano. Pia inafanya kazi wakati kizidishi ni hasi. Katika 4(2x − 3), 4 huzidisha 2x na −3. Hiyo hutoa 8x − 12. Katika −2(x + 5), alama ya kutoa ni sehemu ya kizidishi. Zao zote mbili hubadilisha alama, kwa hiyo jibu ni −2x − 10. Ukaguzi mzuri ni kuweka namba baada ya kupanua. Chukua x = 1. Ndipo 4(2x − 3) ni 4 × (−1) = −4. Na 8x − 12 ni 8 − 12 = −4. Ikiwa thamani mbili zinatofautiana, umekosa muhula au umepoteza alama.",
      ],
    },
    {
      heading: "Kuingiza namba huonyesha usemi bado unamaanisha kile kile",
      paragraphs: [
        "Kuingiza namba (substitution) ni kuweka namba mahali pa kila nakala ya herufi. Kisha hutafuta thamani ya jibu. Kutafuta thamani ni kuhesabu thamani yake. Ni ukaguzi wa moja kwa moja zaidi wa urahisishaji. Usemi wa awali na usemi uliorahisishwa lazima utoe thamani ile ile kwa kila namba inayoruhusiwa. Chukua 7x + 4 − 3x + 9 na urahisishaji wake 4x + 13. Kwa x = 2 wa awali hutoa 21: 14 + 4 − 6 + 9. Usemi uliorahisishwa ni 8 + 13 = 21. Tuseme mwanafunzi aliandika 4x + 9. Ndipo thamani ingekuwa 17. Ukaguzi hukamata namba iliyokosekana mara moja.",
        "Kuingiza namba pia hufanya usemi kuwa chombo. Chukua mstatili. Upana wake ni x sentimita. Urefu wake ni mara mbili ya upana pamoja na sentimita tano. Mzingo ni 2x + 2(2x + 5). Hiyo inarahisika kuwa 6x + 10. Kwa x = 8 mzingo ni sentimita 58. Aljebra haikubadilisha mstatili. Ilifanya uhusiano kuwa mfupi vya kutosha kuhesabiwa, kulinganishwa na kutumika tena. Kuingiza namba ya mwisho si nyongeza. Inarudisha usemi kwenye kiasi unachoelezea.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; 3x inamaanisha nakala tatu za x, na 4 ni namba ya kujumlisha. Inasema kwamba 3x + 4 ni usemi wa aljebra wenye muhula mmoja wa x na kimoja kisichojulikana.",
      notation: "3x + 4",
      caption:
        "3 husema kuna masanduku matatu. x hutaja kilichomo katika sanduku. 4 huhesabu vipande vilivyo nje, kwa hiyo ni kundi tofauti. Haliwezi kuunganishwa na masanduku.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "x ni namba isiyojulikana, bila kipimo; mstatili wa urefu 3 na upana x + 4 una eneo 3(x + 4). Inaonyesha kwamba 3 huzidisha kila muhula ndani ya mabano: 3x + 12.",
      notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      caption:
        "Mfano wa eneo huonyesha kwa nini kila muhula ndani ya mabano unazidishwa. 12 si nyongeza. Ni eneo la kipande cha pili.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 4, label: "4" },
          ],
          heightParts: [{ units: 3, label: "3" }],
        },
        caption:
          "Mistari mitatu yenye urefu wa 3 hufunika ukanda wa upana x na ukanda wa upana 4. Eneo la vipande viwili ni 3x na 12. Mstatili mzima ni 3x + 12. Mabano huelezea kiasi kile kile. Unaweza kusoma jumla kutoka kwenye picha.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; mihula inayofanana ya x hukusanywa pamoja, na namba zisizo na x hukusanywa pamoja. Inasema kwamba 7x − 3x = 4x na 4 + 9 = 13, kwa hiyo jibu ni 4x + 13.",
      notation: "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      caption:
        "Mihula ya x huungana kuwa nakala nne za x. Namba zisizo na herufi huungana kuwa kumi na tatu. Matokeo mawili yanabaki kando, kwa sababu yanataja aina tofauti za kiasi.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Rahisisha 7x + 4 − 3x + 9.",
      steps: [
        {
          move: "Panga mihula ya x pamoja. Panga namba zisizo na herufi pamoja. Hiyo hutoa 7x − 3x na 4 + 9.",
          why:
            "Mihula yenye sehemu ile ile ya herufi peke yake inaweza kuhesabiwa pamoja. Kupanga kwanza hufanya iwe vigumu zaidi kuunganisha muhula wa x na namba isiyo na herufi kwa makosa.",
        },
        {
          move: "Toa vizidishi vya x: 7 − 3 = 4. Mihula ya x hufanya 4x.",
          why:
            "Vizidishi huhesabu nakala za kisichojulikana kile kile. Viwango vyao vinatolewa. Sehemu ya herufi inabaki x.",
        },
        {
          move: "Jumlisha namba zisizo na herufi: 4 + 9 = 13. Usemi uliorahisishwa ni 4x + 13.",
          why:
            "Namba zisizo na herufi ni kundi tofauti, kwa hiyo 13 inabaki kama namba isiyo na herufi. Jibu lina 4 kutoka kwa mihula ya x na 13 kutoka kwa namba zisizo na herufi.",
        },
      ],
      answer: "4x + 13",
    },
    {
      id: "w2",
      prompt: "Panua na urahisishe 3(2x − 5) + 4x.",
      steps: [
        {
          move: "Zidisha mihula yote miwili ndani ya mabano kwa 3. 3 × 2x = 6x, na 3 × (−5) = −15.",
          why:
            "Mabano ni kiasi kimoja kinachozidishwa mara tatu. Kila muhula ulio ndani unazidishwa mara tatu. Kuzidisha 2x peke yake kungeliacha −5 kwenye ukubwa wake wa zamani.",
        },
        {
          move: "Andika upanuzi kama 6x − 15 + 4x. Kisha kusanya mihula ya x.",
          why:
            "6x na 4x ni mihula inayofanana. −15 ni namba isiyo na herufi. Mihula inayofanana hutoa 6x + 4x = 10x.",
        },
        {
          move: "Usemi uliorahisishwa ni 10x − 15. Angalia kwa x = 2. Wa awali hutoa 3(−1) + 8 = 5. Jibu hutoa 20 − 15 = 5.",
          why:
            "Namna zote mbili hutoa thamani ile ile. Hiyo huthibitisha kupanua na kukusanya kuliweka usemi sawa. Jibu lina 10 kutoka kwa mihula ya x na 15 kutoka kwa namba isiyo na herufi.",
        },
      ],
      answer: "10x − 15",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "3x + 2y hurahisika kuwa 5xy, kwa sababu unajumlisha vizidishi na kuunganisha herufi.",
      whyItFails:
        "Kujumlisha huhesabu ni nakala ngapi za kila aina unazo. Herufi x na y ni aina tofauti, kwa hiyo viwango vyao haviwezi kuunganishwa. Kuunganisha herufi pia hubadilisha jumla kuwa zao ambalo halikuwepo kamwe. Chukua x = 2 na y = 2. Usemi wa awali ni 10. Zao 5xy ni 20.",
      correction:
        "Weka mihula yenye herufi tofauti kando. Acha 3x + 2y kama ilivyo. Kisha weka namba katika wa awali na katika urahisishaji unaopendekezwa. Thamani zitatofautiana.",
      contrast: {
        wrong: "3x + 2y = 5xy",
        right: "3x + 2y unabaki 3x + 2y, kwa sababu x na y ni mihula isiyofanana",
      },
    },
    {
      id: "m2",
      belief: "3(x + 4) hupanuka kuwa 3x + 4, kwa sababu 3 inazidisha x peke yake.",
      whyItFails:
        "Mabano huweka x + 4 pamoja kama kiasi kimoja. 3 huzidisha kiasi hicho kizima. 4 ni sehemu ya kundi, kwa hiyo pia inazidishwa. Kwa x = 2 thamani halisi ni 18. Usemi 3x + 4 hutoa 10.",
      correction:
        "Chora vipande viwili vya mfano wa eneo. Au andika kuzidisha juu ya mihula yote miwili: 3 × x pamoja na 3 × 4. Kisha weka namba katika mabano na katika upanuzi. Kutofautiana kunamaanisha ulikosa muhula.",
      contrast: {
        wrong: "3(x + 4) = 3x + 4",
        right: "3(x + 4) = 3x + 12",
      },
    },
    {
      id: "m3",
      belief: "x iliyozidishwa kwa x ni 2x, kwa sababu mihula miwili ya x inajumlisha vizidishi vyake.",
      whyItFails:
        "Kuzidisha na kujumlisha ni utendaji tofauti. Nakala mbili za x zilizojumlishwa hufanya 2x. Nakala mbili zilizozidishwa hufanya x², kwa sababu herufi inatumika kama kizidishi mara mbili. Kwa x = 3, 2x ni 6. x² ni 9.",
      correction:
        "Uliza kama usemi huhesabu nakala au huzidisha vizidishi. Tumia mfano wa eneo kwa zao. Mraba wenye upana x una eneo x², si mara mbili ya x. Andika kizidishi na kipeo mahali tofauti.",
      contrast: {
        wrong: "x × x = 2x",
        right: "x × x = x², ilhali x + x = 2x",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Rahisisha 5x + 8 − 2x + 3.",
      hint:
        "Tenganisha mihula ya x na namba zisizo na herufi kabla ya kufanya hesabu yoyote. Mihula ya kundi moja peke yake inaweza kuunganishwa.",
      answer:
        "Mihula ya x hufanya 5x − 2x = 3x, na namba zisizo na herufi hufanya 8 + 3 = 11, kwa hiyo usemi ni 3x + 11.",
      feedback: {
        correct:
          "Ulkusanya kila kundi kando na ukaacha muhula wa x na namba isiyo na herufi zisiungane.",
        incorrect:
          "Panga 5x na −2x pamoja, kisha panga 8 na 3 pamoja. Matokeo mawili yanabaki kando: 3x + 11, si 14x.",
      },
    },
    {
      id: "p2",
      prompt: "Panua 2(3x + 4).",
      hint:
        "2 huzidisha mabano yote, kwa hiyo lazima ifikie 3x na 4.",
      answer:
        "2 × 3x = 6x na 2 × 4 = 8, kwa hiyo upanuzi ni 6x + 8. Angalia kwa x = 1: 2(7) = 14 na 6 + 8 = 14.",
      feedback: {
        correct:
          "Mihula yote miwili ndani ya mabano ilizidishwa, na ukaguzi wa kuingiza namba hutoa thamani ile ile kutoka namna zote mbili.",
        incorrect:
          "Zidisha 4 pia pamoja na 3x. Mabano ni kiasi kimoja kinachozidishwa mara mbili, kwa hiyo 2(3x + 4) ni 6x + 8, si 6x + 4.",
      },
    },
    {
      id: "p3",
      prompt: "Tafuta thamani ya 4x − 3 wakati x = −2.",
      hint:
        "Weka thamani hasi kwenye mabano kabla ya kuzidisha, ili alama isafiri na namba. Kuzidisha hukamilika kabla ya kutoa.",
      answer:
        "4 × (−2) − 3 = −8 − 3 = −11. Thamani hasi hufanya muhula wa kwanza kuwa hasi, na kutoa tatu zaidi hupeleka jibu hadi −11.",
      feedback: {
        correct:
          "Ulibadilisha thamani hasi pamoja na alama yake na ukakamilisha kuzidisha kabla ya kutoa.",
        incorrect:
          "Andika 4 × (−2) kwanza, ambayo ni −8, kisha toa 3: −8 − 3 = −11. Kuandika 4 × −2 bila mabano ndiyo njia ambayo alama hupotea.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini 3x + 2y haiwezi kuwa 5xy. Wanafunzi wengi hupanua 3(x + 4) kuwa 3x + 4. Eleza kwa nini upanuzi sahihi ni 3x + 12. Tumia kuingiza namba katika angalau jibu moja.",
      modelAnswer:
        "Mihula 3x na 2y ina herufi tofauti. Huelezea aina tofauti za kiasi, kwa hiyo viwango vyao haviwezi kujumlishwa. Kuandika 5xy hubadilisha jumla yao kuwa zao. Kwa x = 2 na y = 2 wa awali ni 10. Zao 5xy ni 20. Kwa hiyo urahisishaji uliopendekezwa ulibadilisha thamani. Katika 3(x + 4) mabano huweka x + 4 pamoja kama kiasi kimoja. 3 huzidisha kundi zima, kwa hiyo mihula yote miwili inazidishwa mara tatu. Hiyo hutoa 3x + 12. Kwa x = 2 mabano hutoa 18. Usemi 3x + 12 pia hutoa 18. Usemi 3x + 4 hutoa 10 peke yake. Mfano wa eneo huonyesha kitu kile kile. 12 ni eneo la kipande cha pili, si nyongeza.",
      marking: [
        "Husema kwamba x na y ni mihula isiyofanana, kwa hiyo vizidishi vyao haviwezi kujumlishwa.",
        "Hueleza kwamba 5xy ni zao badala ya jumla, na huunga mkono tofauti kwa kuingiza namba.",
        "Hueleza kwamba kizidishi huzidisha mabano yote, si muhula wake wa kwanza peke yake.",
        "Hupanua kwa usahihi kuwa 3x + 12 na hutumia kuingiza namba au mfano wa eneo kuthibitisha thamani.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Rahisisha 8x + 5 − 3x + 2.",
      modelAnswer: "5x + 7",
      marking: [
        "Hukusanya mihula ya x: 8x − 3x = 5x.",
        "Hukusanya namba zisizo na herufi: 5 + 2 = 7, na huweka makundi mawili kando.",
      ],
      check: { accepted: ["5x + 7", "5x+7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Panua 4(2x − 3).",
      modelAnswer: "8x − 12",
      marking: [
        "Huzidisha 4 kwa 2x kupata 8x.",
        "Huzidisha 4 kwa −3 kupata −12, akihifadhi alama ya kutoa.",
      ],
      check: { accepted: ["8x - 12", "8x−12", "8x-12"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mstatili una upana wa x sentimita na urefu wa 2x + 5 sentimita. Andika usemi wa mzingo wake na urahisishe. Kisha hesabu mzingo wakati x = 8.",
      whyItTransfers:
        "Somo hili hurahisisha usemi na kupanua mabano moja katika mfano uliofanyiwa. Hapa mwanafunzi anapaswa kuchagua muundo wa mzingo, kuunda nakala mbili za kila kipimo, kupanua mabano, kukusanya mihula inayotokana na kisha kutafuta thamani ya usemi uliorahisishwa katika hali ya awali. Aljebra ni ya kawaida; kiasi na mpangilio wa hatua hakujaachwa wazi.",
      answer:
        "Mzingo ni 2x + 2(2x + 5). Kupanua hutoa 2x + 4x + 10, ambayo inarahisika kuwa 6x + 10. Wakati x = 8, mzingo ni 6 × 8 + 10 = 48 + 10 = sentimita 58. Ukaguzi kutoka vipimo hutoa upana wa sentimita 8 na urefu wa sentimita 21, kwa hiyo 2(8 + 21) = sentimita 58.",
      marking: [
        "Huunda mzingo kama mara mbili ya upana pamoja na mara mbili ya urefu, badala ya kujumlisha moja ya kila kimoja peke yake.",
        "Hupanua 2(2x + 5) kuwa 4x + 10 na hukusanya mihula ya x kupata 6x + 10.",
        "Hubadilisha x = 8 katika usemi uliorahisishwa na kupata 58.",
        "Husema kipimo ni sentimita na huangalia jibu kutoka vipimo halisi.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Rahisisha 4x + 3x − 2.",
      answer:
        "Mihula ya x huungana kuwa 7x, ilhali namba isiyo na herufi inabaki kando, kwa hiyo usemi ni 7x − 2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Panua 5(x − 2).",
      answer:
        "5 huzidisha mihula yote miwili ndani ya mabano: 5x − 10. Kwa x = 3 mabano ni 5 na upanuzi ni 15 − 10 = 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Kwa nini 3x + 2x² si sawa na 5x²?",
      answer:
        "Sehemu za herufi ni tofauti: x na x² ni kiasi cha ukubwa tofauti, kwa hiyo vizidishi vyao haviwezi kujumlishwa. Kwa x = 2 wa awali ni 6 + 8 = 14, ilhali 5x² ni 20.",
      when: "month-later",
    },
  ],

  summary: [
    "Kizidishi huhesabu nakala za kisichojulikana. 3x inamaanisha nakala tatu za x. Haimaanishi tatu pamoja na x.",
    "Mihula yenye sehemu ile ile ya herufi peke yake inaweza kukusanywa. 3x + 2y na 3x + 2x² zinabaki kando.",
    "Kupanua huzidisha kila muhula ndani ya mabano. Kwa hiyo 3(x + 4) = 3x + 12.",
    "Weka namba katika wa awali na katika namna iliyorahisishwa. Thamani mbili lazima zikubaliane.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila usemi husomwa kama sentensi na pia kama alama: 3x hufafanuliwa kama nakala tatu za x, na kila hatua iliyofanyiwa hutaja utendaji kabla ya jibu.",
    },
    {
      need: "low-vision",
      alternative:
        "Mfano wa eneo hufafanuliwa kwa maneno, na usemi umewekwa katika vizuizi vikubwa vyenye utofautishaji mkubwa wa rangi bila maana yoyote kutegemea rangi au kipeo kidogo peke yake.",
    },
    {
      need: "dyslexia",
      alternative:
        "Somo hutenganisha kundi linalokusanywa na jibu la hesabu kwenye mstari wake, kwa hiyo msomaji hahitaji kufuatilia aina mbili za muhula katika aya yenye msongamano.",
    },
    {
      need: "motor",
      alternative:
        "Mazoezi yote huandikwa au huchaguliwa, na hakuna kusogeza mihula kwa kuburuta kunakohitajika.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Iliandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note:
        "Maelezo, mifano, mazoezi na tathmini ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa kwa kuzingatia maudhui rasmi ya GCSE mathematics kwa aljebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
