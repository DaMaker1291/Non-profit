import type { AuthoredLesson } from "../../../lesson-contract";

export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "percentages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: asilimia, mabadiliko ya asilimia na asilimia ya kurudi nyuma",
    level: "Hatua muhimu 2 hadi Hatua muhimu 4",
    note: "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Badilisha sehemu, desimali na asilimia kuwa nyingine. Sema kwa nini asilimia ni sehemu ya mia moja.",
      evidence:
        "Mwanafunzi anaeleza kuwa 85% na 0.85 na 85/100 ni thamani hiyo hiyo iliyoandikwa kwa njia tatu, na anasema asili imefungwa kwa 100 ili kiasi mbili zilinganishwe.",
    },
    {
      statement: "Tafuta asilimia ya kiasi. Tumia sehemu za kumi kwa asilimia au kizidishi kimoja.",
      evidence:
        "Mwanafunzi anafanya 15% ya 40 kama 6, ama kwa kujumlisha 10% na 5% ya 40 au kwa kuzidisha 40 kwa 0.15, na anaweza kukagua jibu dhidi ya makadirio ya kumi kwa asilimia.",
    },
    {
      statement:
        "Tumia kizidishi kutumia mabadiliko ya asilimia, na kuyageuza. Sema kwa nini kuongezeka na kupungua kwa kiasi sawa hakufutani.",
      evidence:
        "Mwanafunzi hupata bei ya awali kutoka £48 baada ya punguzo la 20% kama £60 kwa kugawanya kwa 0.8, na anasema kuwa kupanda kwa 20% kisha kushuka kwa 20% huzidisha kwa 1.2 na 0.8 kupata 0.96 ya mwanzo.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "4 katika robo tatu inakuambia nini?",
        answer: "Kwamba kizima kimegawanywa katika sehemu nne sawa na kila sehemu ni robo.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Andika 0.25 kama sehemu katika hali rahisi zaidi.",
        answer: "Robo moja, kwa sababu ishirini na tano ya mia hurahisishwa kuwa robo.",
        targets: ["decimals"],
      },
    ],
  },

  introduction: {
    hook:
      "Maduka mawili yote yanasema punguzo la 15%. Moja linapunguza kutoka bidhaa ya £40. Lingine linapunguza kutoka bidhaa ya £400. Asilimia ni sawa. Faida si sawa. Asilimia si kiasi. Ni sehemu ya kizima, inayohesabiwa kwa mia.",
    why:
      "Ndiyo inayofanya asilimia kuwa muhimu. Nusu ya darasa dogo na nusu ya darasa kubwa ni namba tofauti. Ni sehemu hiyo hiyo. Ili kulinganisha sehemu, unahitaji kipimo kimoja cha pamoja. Asilimia ni kipimo hicho: moja ya mia ya kizima. Isome kama sehemu, si kama namba yenyewe. Kisha kazi tatu zinakuwa ujuzi mmoja. Kubadilisha namna, kutafuta asilimia na kutumia mabadiliko zote hutumia vizidishi.",
  },

  explanation: [
    {
      heading: "Asilimia ni sehemu inayohesabiwa kwa mia",
      paragraphs: [
        "Maneno asilimia yanamaanisha kati ya mia moja. Asilimia huandika sehemu kwa asili iliyofungwa ya mia moja. Kwa hiyo 15% inataja kumi na tano ya mia ya kizima. Inalingana na sehemu 15/100 na desimali 0.15. Njia tatu za kuandika thamani bado ni thamani moja. Kwa sababu namba ya chini haihama, asilimia mbili hulinganishwa kwa haki. Punguzo na alama ya mtihani zote huhesabu mia ya kizima chao. Mia ni kipimo cha pamoja kinachofanya kulinganisha huko kuwa kwa haki. Sehemu mbili zenye asili tofauti ni ngumu kulinganisha. Kuziandika zote juu ya 100 kunaziweka kwenye msingi mmoja.",
        "Sehemu inaweza pia kuwa kubwa kuliko kizima kimoja. Bei inaweza kupanda kwa 120%, ambayo ni mara 1.2 ya bei ya awali. Sehemu ya darasa haiwezi kupita 100%, hata hivyo. Asilimia chini ya 1 ni ndogo, si sifuri. Nusu ya asilimia ya 400 ni 2, kwa sababu 0.005 × 400 = 2. Sehemu hubadilika kuwa asilimia kwa njia hiyo hiyo. Panua sehemu ili asili yake iwe 100, au zidisha kwa 100. Robo tatu ni sabini na tano ya mia, kwa hiyo ni 75%. Alama ya mtihani ya 80% inamaanisha alama 80 kati ya kila 100 zinazowezekana. Kumbuka kuwa asilimia daima hufanya kazi kwa kizima chake. Sehemu hiyo hiyo ya vizima viwili tofauti hutoa kiasi mbili tofauti.",
      ],
    },
    {
      heading: "Asilimia ya kiasi ni kuzidisha",
      paragraphs: [
        "Ili kupata asilimia ya kiasi, geuza asilimia kuwa desimali na zidisha. Kumi na tano kwa asilimia ya arobaini ni 40 × 0.15, ambayo inatoa 6. Kugawanya asilimia kunafanya kazi pia, na hakuhitaji kikokotoo. Kumi kwa asilimia ya arobaini ni 4. Sehemu ya 5% ni nusu ya 4, kwa hiyo 2. Jumlisha 4 na 2 kupata 6. Kugawanya kunafanya kazi kwa sababu 15% ni 10% jumlisha 5%. Kugawanya huko kunachukulia kuwa sehemu zinaungana kurudi asilimia kamili. Kizidishi 0.15 ni kumi na tano ya mia, kwa hiyo kinafanya kazi hiyo hiyo.",
        "Sehemu ya kumi kwa asilimia inatoa ukaguzi wa haraka wa ukubwa. Kumi kwa asilimia ni moja ya kumi ya kiasi. Kwa hiyo 15% ya 40 lazima iwe kidogo juu ya 4. Sita inapita ukaguzi huo, na 60 haupiti. Ukaguzi pia unaonyesha kwa nini asilimia mbili zinaweza kupotosha. Kumi na tano kwa asilimia ya kiasi kikubwa inaweza kushinda 40% ya kiasi kidogo. Kadiria namba kwanza, kisha kagua jibu kamili linaonekana kuwa la maana. Kuzidisha kunaamua kulinganisha. Linganisha vizidishi badala ya asilimia mbili, na matokeo makubwa yatakuwa wazi.",
      ],
    },
    {
      heading: "Mabadiliko ni kizidishi, kwa hiyo kigeuze kwa kugawanya",
      paragraphs: [
        "Kupanda kwa ishirini kwa asilimia huzidisha kwa 1.2. Kushuka kwa ishirini kwa asilimia huzidisha kwa 0.8. Mabadiliko mawili mfululizo ni vizidishi viwili, na unavizidisha. Kupanda kisha kushuka kwa kiasi sawa kunatoa 1.2 × 0.8 = 0.96. Kiasi cha mwisho ni tisini na sita ya mia ya mwanzo, si mwanzo wenyewe. Jaribu pauni arobaini. Inapanda hadi £48, kisha inashuka hadi £38.40. Kuzidisha vizidishi viwili kunachukulia kuwa kila asilimia inafanya kazi kwa kiasi kipya. Asilimia ya pili inafanya kazi kwa bei iliyopandishwa. Kwa hiyo mabadiliko mawili hayafutani. Maswali ya riba na kodi hutumia wazo hilo hilo la kizidishi.",
        "Maswali ya asilimia ya kurudi nyuma hufanya mabadiliko kinyume. Hilo linachukulia kuwa punguzo lilihesabiwa kutoka bei kabla ya kutumika. Kanzu inagharimu £48 baada ya ishirini kwa asilimia ya punguzo. £48 ni themanini kwa asilimia ya bei kabla ya mauzo. Kwa hiyo gawanya £48 kwa 0.8, ambayo inatoa £60. Kuongeza ishirini kwa asilimia kwa £48 ni kosa la kawaida. Kunatoa £57.60, na ishirini kwa asilimia ya punguzo kutoka hapo ni £46.08. Shika kizidishi na ugawanye kwa hicho kurudi nyuma. Kisha zidisha kwa 1.2 kurudisha ishirini kwa asilimia.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "Gridi ya mraba mia moja ina miraba kumi na tano iliyotiwa rangi, ambayo ni 15% ya kizima. Inaonyesha kwamba 15% ya 40 ni 6 kwa sababu kila mraba mmoja wa asilimia una thamani ya 0.4.",
      notation: "15% ya 40 = 6",
      caption:
        "Miraba kumi na tano kati ya mia moja ni kumi na tano ya mia. Ikitekelezwa kwa arobaini, kila mraba una thamani ya 0.4. Kumi na tano kati ya hizo hufanya 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15% ya 40" }],
        },
        caption:
          "Sita ni kumi na tano ya mia ya njia kutoka 0 hadi 40. Kwa hiyo 6 ni 15% ya 40. Alama za kipimo zinagawanya kizima katika sehemu nne za kumi. Sita iko kati ya 0 na 10, kidogo zaidi ya nusu. Gridi ya mraba mia moja inatia rangi sehemu hiyo hiyo.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "15% ya 40 inaweza kugawanywa kuwa 10% na 5%, ambazo ni rahisi kuhesabu. Inasema kwamba 10% ya 40 ni 4, 5% ya 40 ni 2, na 4 + 2 = 6.",
      notation: "15% ya 40 = 10% + 5% = 4 + 2 = 6",
      caption:
        "Kumi kwa asilimia ni moja ya kumi ya kiasi. Tano kwa asilimia ni nusu ya hiyo. Njia ya kugawanya na kizidishi 0.15 vinakubaliana.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Kupandisha bei kwa 20% ni kuzidisha kwa 1.2, na kushusha kwa 20% ni kuzidisha kwa 0.8. Inaonyesha kwamba 40 × 1.2 × 0.8 = 38.40, si 40, kwa sababu asilimia hizo mbili hufanya kazi kwa msingi tofauti.",
      notation: "40 × 1.2 × 0.8 = 38.40",
      caption:
        "Kizidishi cha pili kinafanya kazi kwa bei iliyopandishwa, si kwa mwanzo. Pamoja vinatoa 0.96 ya mwanzo, si 1.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Fanya 15% ya 40.",
      steps: [
        {
          move: "Soma asilimia kama sehemu. 15% ni kumi na tano ya mia, au 0.15.",
          why:
            "Asilimia ni sehemu. Asili yake imefungwa kwa 100. Gawanya kwa 100 kuandika desimali.",
        },
        {
          move: "Zidisha kiasi kwa sehemu hiyo. 40 × 0.15 = 6.",
          why:
            "Asilimia ya kiasi ni sehemu hiyo ya kiasi. Shughuli ni kuzidisha, si kanuni tofauti.",
        },
        {
          move: "Kagua kwa njia ya kugawanya. 10% ya 40 ni 4. 5% ni 2. Kwa hiyo 4 + 2 = 6.",
          why:
            "Njia mbili zinakubaliana. Jibu pia liko karibu na moja ya kumi kwa kila kumi kwa asilimia. Hiyo inafanya liwe la kuaminika.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "Kanzu inagharimu £48 baada ya punguzo la 20%. Fanya bei yake kabla ya punguzo.",
      steps: [
        {
          move: "Taja £48 ni nini. Baada ya punguzo la 20%, ni 80% ya bei ya awali.",
          why:
            "Punguzo la ishirini kwa asilimia linaacha themanini kwa asilimia. Kwa hiyo bei iliyoandikwa ni sehemu ya bei ya awali, si bei ya awali.",
        },
        {
          move: "Andika uhusiano kama kizidishi. Bei ya awali × 0.8 = 48.",
          why:
            "Kupungua kwa asilimia ni kuzidisha kumoja. Hiyo inafanya uhusiano uweze kugeuzwa kwa kugawanya.",
        },
        {
          move: "Gawanya kugeuza. 48 ÷ 0.8 = 60. Kagua kuwa 60 × 0.8 = 48.",
          why:
            "Kugawanya kwa kizidishi kunarejesha kiasi ambacho punguzo lilianzia. Ukaguzi unathibitisha bei ya £60.",
        },
      ],
      answer: "£60",
    },
    {
      id: "w3",
      prompt: "Andika 85% kama desimali. Andika kama sehemu katika hali rahisi zaidi. Eleza kwa nini majina yote matatu yanaeleza kiasi kimoja.",
      steps: [
        {
          move: "Andika asilimia juu ya mia moja. 85% = 85/100.",
          why:
            "Asilimia inamaanisha kwa mia. Asili ni 100 kabla ya kurahisisha.",
        },
        {
          move: "Gawanya kwa 100 kuandika desimali. 85/100 = 0.85.",
          why:
            "Kugawanya kwa 100 kunasogeza kila tarakimu safu mbili kulia. 85 za mamoja zinakuwa 8 za kumi na 5 za mia.",
        },
        {
          move: "Rahisisha kwa kugawanya juu na chini kwa 5. 85/100 = 17/20.",
          why:
            "Thamani inabaki ile ile. Hesabu na ukubwa wa sehemu zote zinagawanywa kwa 5. 17/20 ni sehemu hiyo hiyo yenye vipande vikubwa.",
        },
      ],
      answer: "85% = 0.85 = 17/20",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Ili kupata bei kabla ya punguzo la 20%, ongeza 20% ya bei iliyopunguzwa. Kisha £48 inakuwa £57.60.",
      whyItFails:
        "Ishirini kwa asilimia ya bei iliyopunguzwa inatoka kwa kiasi kidogo. Kuiongeza hakuwezi kurudisha bei ya awali. Punguzo lilitoka kwa bei ya awali. £48 ni themanini kwa asilimia ya bei hiyo ya awali. Kuongeza moja ya tano ya £48 kunatoa bei ambayo ingepunguzwa hadi £46.08, si £48. Asilimia ilitumika kwa kizima kisicho sahihi.",
      correction:
        "Amua ni kiasi gani ni kizima. Kisha chagua shughuli. Kwenda mbele huzidisha kwa kizidishi. Kurudi nyuma hugawanya kwa kizidishi hicho hicho. £48 ÷ 0.8 = £60.",
      contrast: {
        wrong: "48 + 20% ya 48 = £57.60",
        right: "48 ÷ 0.8 = £60, kwa sababu £48 ni 80% ya bei ya awali",
      },
    },
    {
      id: "m2",
      belief: "Kupanda kwa 20% kisha kushuka kwa 20% kunarudisha bei mahali ilipoanzia.",
      whyItFails:
        "Asilimia mbili zinatoka kwa kiasi tofauti. Kupanda ni ishirini kwa asilimia ya bei ya awali. Kushuka ni ishirini kwa asilimia ya bei iliyopandishwa. Bei hiyo ni kubwa, kwa hiyo kushuka kunaondoa zaidi kuliko kupanda kuliongeza. Kama vizidishi, 1.2 × 0.8 = 0.96. Hiyo inaacha tisini na sita kwa asilimia ya mwanzo. £40 inakuwa £48, kisha £38.40.",
      correction:
        "Zidisha vizidishi. Usijumlishe au kutoa asilimia. Jozi tu ambayo zao ni 1 hurudisha mwanzo. 1.2 × 0.8 ni 0.96.",
      contrast: {
        wrong: "40 → +20% → 48 → −20% → 40",
        right: "40 × 1.2 × 0.8 = 38.40, kwa sababu kushuka kunachukuliwa kutoka £48",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Fanya 30% ya 80.",
      hint: "Thelathini kwa asilimia ni makundi matatu ya kumi kwa asilimia, na kumi kwa asilimia ni moja ya kumi.",
      answer: "24, kwa sababu moja ya kumi ya 80 ni 8 na matatu ya hizo hufanya 24",
      feedback: {
        correct: "Asilimia ilijengwa kutoka kumi ya desimali, ambayo haihitaji kikokotoo na ni rahisi kukagua.",
        incorrect:
          "Kumi kwa asilimia ya 80 ni 8, na thelathini kwa asilimia ni matatu ya hizo, kwa hiyo jibu ni ishirini na nne.",
      },
    },
    {
      id: "p2",
      prompt: "Ongeza 250 kwa 12%.",
      hint: "Kuongeza kunabakiza kizima na kuongeza sehemu, kwa hiyo kizidishi ni zaidi ya moja.",
      answer: "280, kwa sababu 250 × 1.12 = 280",
      feedback: {
        correct: "Kuongeza kuliandikwa kama kizidishi zaidi ya moja, kwa hiyo kiasi cha awali kilibaki.",
        incorrect:
          "Kumi na mbili kwa asilimia ya 250 ni 30, na kuiongeza kwa 250 kunatoa 280; kizidishi 1.12 hufanya hatua zote mbili kwa mara moja.",
      },
    },
    {
      id: "p3",
      prompt: "Baada ya punguzo la 25%, koti linagharimu £36. Fanya bei yake kabla ya punguzo.",
      hint: "Amua £36 ni sehemu gani ya bei ya awali kabla ya kugawanya.",
      answer: "£48, kwa sababu £36 ni 75% ya bei ya awali na 36 ÷ 0.75 = 48",
      feedback: {
        correct: "Bei iliyopunguzwa ilichukuliwa kama sehemu ya bei ya awali, kwa hiyo kugawanya kuligeuza mabadiliko.",
        incorrect:
          "Robo moja ikiondolewa inaacha robo tatu, kwa hiyo £36 ni sabini na tano kwa asilimia ya bei ya awali na 36 ikigawanywa kwa 0.75 ni 48.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya 18% ya 50.",
      modelAnswer: "9",
      marking: [
        "Huzidisha kwa 0.18 au hujenga kiasi kutoka 10% na 8% badala ya kujumlisha asilimia kwa kiasi.",
        "Hutoa matokeo kama 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasema bidhaa ya £40 iliyopandishwa kwa 20% kisha kupunguzwa kwa 20% imerudi kwa £40. Eleza kinachotokea kweli, na kwa nini asilimia mbili hazifutani.",
      modelAnswer:
        "Kupanda kunapeleka bei hadi £48, kwa sababu 40 × 1.2 = 48. Kushuka ni ishirini kwa asilimia ya £48, si ya £40, kwa hiyo kunaondoa £9.60 na kuacha £38.40. Zikiandikwa kama vizidishi, mabadiliko mawili ni 1.2 na 0.8, ambao zao ni 0.96: tisini na sita kwa asilimia ya bei ya mwanzo, si mia moja. Asilimia ni sawa lakini zinachukuliwa kutoka vizima tofauti, ndiyo sababu zao peke yake linaweza kukuambia matokeo.",
      marking: [
        "Hutoa £38.40 pamoja na £48 ya kati.",
        "Husema kuwa kushuka kunachukuliwa kutoka bei iliyopandishwa.",
        "Hutumia vizidishi 1.2 na 0.8 na zao 0.96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Andika 85% kama desimali na kama sehemu katika hali rahisi zaidi. Eleza kwa nini namna tatu ni thamani moja.",
      modelAnswer:
        "85% = 85/100 = 0.85 = 17/20. Namna ya asilimia inahesabu mia, desimali inaandika mia hiyo hiyo kwa thamani ya nafasi, na 17/20 ni sehemu hiyo hiyo ikiwa hesabu na ukubwa wa sehemu zote zimegawanywa kwa tano. Hakuna ya tatu inayobadilisha kiasi.",
      marking: [
        "Hutoa 0.85.",
        "Hurahisisha 85/100 kuwa 17/20 kwa kugawanya sehemu zote mbili kwa 5.",
        "Hueleza kuwa namna zinatofautiana kwa maandishi, si kwa thamani.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Baada ya punguzo la 15%, baiskeli inagharimu £68. Fanya bei yake kabla ya punguzo.",
      modelAnswer: "£80",
      marking: [
        "Hutambua £68 kama 85% ya bei ya awali, si 100% toa £68.",
        "Hugawanya kwa 0.85: 68 ÷ 0.85 = 80.",
        "Hukagua kuwa 80 × 0.85 = 68.",
      ],
      check: { accepted: ["80", "£80", "80 pounds", "pauni 80"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Duka A linatoa punguzo la 15% kisha punguzo la ziada la 10% kwa bei iliyopunguzwa. Duka B linatoa punguzo moja la 25%. Mwanafunzi anasema maduka mawili ni sawa kwa sababu 15 + 10 = 25. Amua lipi ni la bei ndogo na ueleze, ukitumia vizidishi.",
      whyItTransfers:
        "Mwanafunzi lazima atambue kuwa punguzo mfululizo huzidisha badala ya kujumlisha, kisha alinganishe vizidishi viwili vya jumla kwenye bei ambayo haijatajwa. Hakuna hesabu inayoonyesha kama usomaji ulifanyika, ndiyo inayofanya kuwa zoezi la uhamishaji.",
      answer:
        "Duka B ni la bei ndogo. Duka A huzidisha kwa 0.85 kisha 0.9, ikitoa 0.765, ambayo ni punguzo la 23.5%; Duka B huzidisha kwa 0.75, punguzo la 25%. Punguzo la pili katika Duka A linachukuliwa kutoka bei iliyopunguzwa tayari, kwa hiyo kumi kwa asilimia inaondoa chini ya kumi kwa asilimia ya bei ya awali, na punguzo mbili haziwezi kujumlishwa.",
      marking: [
        "Huzidisha punguzo mfululizo, 0.85 × 0.9 = 0.765.",
        "Hulinganisha 0.765 na 0.75 na kutaja Duka B kama la bei ndogo.",
        "Hueleza kuwa punguzo la pili linahusika na kiasi kidogo, kwa hiyo asilimia za mabadiliko hazijumlishwi.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Andika 45% kama desimali na kama sehemu katika hali rahisi zaidi.",
      answer: "0.45 na tisa ya ishirini, kwa sababu arobaini na tano ya mia hurahisishwa kwa tano.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fanya 12.5% ya 80.",
      answer: "10, kwa sababu 12.5% ni moja ya nane na moja ya nane ya 80 ni 10.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ongeza 80 kwa 15%, na ueleze kizidishi ulichotumia.",
      answer:
        "92. Kuongeza kwa 15% kunaacha 115% ya kiasi cha awali, kwa hiyo kizidishi ni 1.15; 80 mara 1.15 ni 92. Kuongeza 15% ya 80, ambayo ni 12, kunatoa matokeo yale yale.",
      when: "month-later",
    },
  ],

  summary: [
    "Asilimia ni sehemu. Ukubwa wa sehemu yake umefungwa kwa moja ya mia ya kizima. Asili ni 100 kila wakati.",
    "Asilimia ya kiasi ni kuzidisha kwa sehemu hiyo. Sehemu za kumi kwa asilimia hutoa ukaguzi bila kikokotoo.",
    "Mabadiliko ya asilimia ni kizidishi. 1.2 kwa kuongezeka kwa 20%. 0.8 kwa kupungua kwa 20%.",
    "Ili kugeuza mabadiliko, gawanya kwa kizidishi. Mabadiliko mfululizo huzidisha. Hayajumlishwi.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila asilimia inasomwa kama sehemu ya kizima kilichotajwa, ili kiasi na kizima visikike pamoja badala ya namba peke yake yenye ishara baada yake.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kizidishi cha kila mabadiliko huandikwa kwenye mstari wake kabla ya hesabu, ili asilimia na kuzidisha visijazane katika usemi mmoja.",
    },
    {
      need: "motor",
      alternative:
        "Majibu huandikwa kama thamani moja huku vipimo vikiwa vimetolewa tayari, kwa hiyo hakuna alama ya pesa au asilimia inayopaswa kuandikwa.",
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
      attribution: "Wigo umetajwa kwa kufuata maudhui rasmi ya somo la GCSE la hisabati kwa namba.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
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
