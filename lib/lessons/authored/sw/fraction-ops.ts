import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili ya somo la fraction-ops. Bado mwalimu asilia wa
// Kiswahili hajakagua. Maneno ya hisabati na namba hayajabadilishwa.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fraction-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, namba: kujumlisha, kutoa, kuzidisha na kugawanya sehemu, ikiwa ni pamoja na sehemu yenye kiasi kikubwa kuliko asili (improper fraction) na namba mchanganyiko (mixed number)",
    level: "Hatua muhimu 2 hadi Hatua muhimu 3",
    note: "Lengo limeandikwa kwa kuzingatia maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Jumlisha na toa sehemu zenye asili tofauti. Zibadilishe kwanza ziwe na asili sawa. Sema kwa nini viwango (kiasi) havitaweza kujumlishwa hadi ukubwa wa sehemu ufanane.",
      evidence:
        "Mwanafunzi anabadilisha moja kwa tatu na moja kwa nne kuwa nne kwa kumi na mbili na tatu kwa kumi na mbili, anatoa saba kwa kumi na mbili, na anasema kwamba ukubwa wa sehemu ulipaswa kufanana kabla ya kujumlisha viwango.",
    },
    {
      statement:
        "Zidisha sehemu mbili sahihi (proper fractions). Sehemu sahihi ina kiasi kidogo kuliko asili. Soma kuzidisha kama sehemu YA kiasi. Sema kwa nini jibu ni dogo kuliko sehemu zote mbili. Kisha sema kwa nini kizidishi kinachozidi moja huifanya kuwa kubwa.",
      evidence:
        "Mwanafunzi anafanya mbili kwa tatu za tatu kwa tano kuwa sita kwa kumi na tano, anirahisisha kuwa mbili kwa tano, na anaeleza kwamba sehemu ya sehemu ni ndogo. Pia anahesabu tatu kwa mbili mara nane kwa tatu kuwa nne na anaeleza kwamba kizidishi kinachozidi moja hufanya zao liwe kubwa kuliko nane kwa tatu.",
    },
    {
      statement:
        "Gawanya kwa sehemu. Uliza ni ngapi za sehemu unayoigawanya kwayo (divisor) zinaingia. Tumia hilo kusema kwa nini unapindua sehemu ya pili na kuzidisha.",
      evidence:
        "Mwanafunzi anajibu mbili kwa tatu zikigawanywa na moja kwa sita kuwa 4, akisema nne kwa sita zinaingia katika mbili kwa tatu, na anathibitisha kwa mbili kwa tatu mara sita kwa moja.",
    },
    {
      statement:
        "Badilisha namba mchanganyiko (mixed number) kuwa sehemu yenye kiasi kikubwa kuliko asili (improper fraction). Namba mchanganyiko ni namba kamili pamoja na sehemu. Sehemu yenye kiasi kikubwa kuliko asili ina kiasi kisichopungua asili. Badilisha namba mchanganyiko kabla ya kujumlisha, kutoa, kuzidisha au kugawanya.",
      evidence:
        "Mwanafunzi anabadilisha 2 3/4 kuwa 11/4, anajumlisha 1 1/2 kama 6/4 kupata 17/4 = 4 1/4, na anaeleza kwa nini sehemu kamili haziwezi kujumlishwa tu na sehemu isiyo sahihi na kuachwa hapo.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "Namba 4 katika robo tatu inakuambia nini?",
        answer: "Kwamba kitu kizima kimegawanywa katika sehemu nne sawa, na kila sehemu ni robo.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "Je, moja kwa mbili na tatu kwa sita ni kiasi kile kile?",
        answer: "Ndiyo, kwa sababu kuzidisha kiasi na asili kwa tatu hubadilisha jinsi inavyoandikwa, si thamani yake.",
        targets: ["fractions"],
      },
    ],
  },

  introduction: {
    hook:
      "Resipu inahitaji mbili kwa tatu za kikombe. Jagi limewekwa alama za moja kwa kumi na mbili. Hakuna kosa. Mbili kwa tatu si kiasi tofauti kikiwa kwa kumi na mbili. Ni kiasi kile kile kikiwa na ukubwa tofauti wa sehemu. Makosa mengi ya sehemu yanahusu ukubwa wa sehemu. Hayahusu hesabu yenyewe.",
    why:
      "Asili huitaja ukubwa wa sehemu moja. Kiasi huhesabu ni sehemu ngapi unazo. Unaweza kujumlisha viwango tu wakati ukubwa unafanana. Mita tatu pamoja na mita nne ni mita saba. Mita tatu pamoja na sentimita nne si saba za kitu chochote bado. Sehemu zinafanya kazi kwa njia hiyo hiyo. Ukiona hilo, utendaji wote nne unafuata. Haukuwi tena kanuni za kukumbuka.",
  },

  explanation: [
    {
      heading: "Asili ni ukubwa",
      paragraphs: [
        "Sehemu hubeba taarifa mbili. Namba ya chini, iitwayo asili, husema ukubwa wa sehemu moja. Robo ni kubwa kuliko kumi na mbili, kwa sababu kitu kile kizima kinagawanywa katika vipande vichache. Namba ya juu, iitwayo kiasi, huhesabu ni vipande ngapi unavyo. Tatu kwa nne pamoja na moja kwa nne ni rahisi. Viwango vyote vinatumia ukubwa sawa, kwa hiyo nne kwa nne hutengeneza kitu kizima. Moja kwa tatu pamoja na moja kwa nne si jumla ya aina hiyo. Vipande vinavyohesabiwa vina ukubwa tofauti.",
        "Upimaji hufanya kazi vivyo hivyo. Mita tatu pamoja na mita nne ni mita saba. Mita tatu pamoja na sentimita nne si saba za kitu chochote hadi ubadilishe kimoja. Jumla kama moja kwa tatu pamoja na moja kwa nne lazima iandikwe upya kwanza. Hadi hapo viwango havimaanishi kitu kimoja. Kuona kwamba ukubwa unatofautiana ni sehemu ngumu. Hesabu inayofuata ni kuhesabu kawaida.",
      ],
    },
    {
      heading: "Asili sawa hubadilisha majina, si viwango",
      paragraphs: [
        "Zidisha kiasi na asili kwa namba ile ile. Ukubwa na kiwango hubadilika pamoja. Thamani haibadiliki. Moja kwa tatu inakuwa nne kwa kumi na mbili unapozidisha namba zote mbili kwa nne. Vipande ni vidogo mara nne. Vipo mara nne zaidi. Moja kwa nne inakuwa tatu kwa kumi na mbili unapozidisha namba zote mbili kwa tatu. Sasa sehemu zote mbili zinahesabu kumi na mbili. Asili hiyo inayoshirikiwa iitwa asili sawa (common denominator).",
        "Kizidishio chochote cha pamoja kitatosha. Kizidishio kidogo zaidi cha pamoja huweka namba ndogo. Ni namba ndogo zaidi ambayo asili zote mbili zinaigawanya. Kumi na mbili inatoshea tatu na nne. Ishirini na nne pia inafanya kazi, lakini lazima urahisishe mwishoni. Kutoa kunahitaji kubadilisha vivyo hivyo. Kuondoa kiwango cha vipande kunahitaji vipande viwe vya ukubwa sawa. Kamwe usijumlishe asili pamoja. Ukubwa mbili uliojumlishwa hutengeneza ukubwa ambao hauwahusu sehemu zote mbili.",
      ],
    },
    {
      heading: "Kuzidisha ni sehemu ya. Kugawanya ni ngapi zinaingia.",
      paragraphs: [
        "Mbili kwa tatu za tatu kwa tano ni sehemu ya sehemu. Zote ni sehemu sahihi, kwa hiyo jibu lazima liwe dogo kuliko mojawapo. Zidisha viwango, na zidisha ukubwa. Sita kwa kumi na tano hurahisika kuwa mbili kwa tano. Picha ni mstatili uliogawanywa katika safu tano na mistari mitatu. Safu mbili na mistari mitatu imetiwa rangi. Eneo la kuingiliana ni sita kwa kumi na tano. Kusoma kama sehemu ya huonyesha kwa nini jibu linaweza kuwa dogo. Nusu ya nusu ni robo, si moja. Kanuni ina sharti. Kama kizidishi kimoja kinazidi moja, zao huwa kubwa kuliko kizidishi kingine. Tatu kwa mbili mara nane kwa tatu ni nne. Nne ni kubwa kuliko nane kwa tatu. Tatu kwa mbili inamaanisha nakala moja na nusu, si sehemu.",
        "Kugawanya huuliza swali tofauti. Ni ngapi za sehemu unayoigawanya kwayo zinaingia ndani ya sehemu unayoigawanya? Mbili kwa tatu zikigawanywa na moja kwa sita huuliza ni sita ngapi zinaingia katika mbili kwa tatu. Jibu ni nne, kwa sababu mbili kwa tatu ni nne kwa sita. Ndiyo sababu kupindua sehemu ya pili na kuzidisha huleta kiwango kile kile. Kupindua huitwa kuzidisha kwa sehemu iliyopinduliwa (reciprocal). Kuzidisha kwa sita kwa moja huhesabu kumi na mbili moja kwa moja. Kugawanya kwa sehemu iliyo chini ya moja huleta jibu kubwa kuliko sehemu unayoigawanya. Angalia hilo kabla ya kuamini hesabu.",
      ],
    },
    {
      heading: "Namba mchanganyiko na sehemu isiyo sahihi hutaja kiasi kile kile",
      paragraphs: [
        "Mbili na robo tatu inamaanisha mbili kamili pamoja na robo tatu. Hiyo ni namba mchanganyiko. Kila kizima ni robo nne. Mbili kamili ni robo nane. Robo nane pamoja na robo tatu ni robo kumi na moja. Hiyo ni sehemu yenye kiasi kikubwa kuliko asili. Kiasi ni kikubwa kuliko asili. Namba mchanganyiko huonyesha ukubwa kwa haraka. Sehemu isiyo sahihi hutoa kiwango kimoja cha ukubwa mmoja wa sehemu. Utendaji wote nne unahitaji hiyo. Hakuna njia iliyo sahihi zaidi. Kubadilisha kati ya hizi hakubadilishi namba.",
        "Jumlisha mbili na robo tatu na moja na nusu. Badilisha zote kwanza. Mbili na robo tatu ni robo kumi na moja. Moja na nusu ni tatu kwa mbili, ambayo ni sita kwa nne. Jumla ni kumi na saba kwa nne. Kumi na sita kwa nne hutengeneza nne kamili. Robo moja imebaki. Kwa hiyo jibu ni nne na robo. Kujumlisha sehemu kamili na sehemu za sehemu kando kunatoa tatu na robo tano. Hiyo pia ni nne na robo, lakini baada ya kubadilisha robo tano. Kuishia kwa tatu na robo tano kunaacha sehemu isiyo sahihi ndani ya namba mchanganyiko.",
        "Kuzidisha na kugawanya pia huanza na sehemu isiyo sahihi. Moja na nusu mara mbili na mbili kwa tatu ni tatu kwa mbili mara nane kwa tatu. Hiyo ni ishirini na nne kwa sita, au nne. Kuzidisha sehemu kamili na sehemu za sehemu kando kunatoa mbili na moja kwa tatu. Hiyo si nne. Namba mchanganyiko ni namba moja. Huwezi kuzidisha sehemu zake kando.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Kujumlisha sehemu zenye asili tofauti kunahitaji kwanza kuzibadilisha ziwe na asili moja ya kumi na mbili. Inasema kwamba 1/3 = 4/12 na 1/4 = 3/12, kwa hiyo jumla ni 7/12.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "Kila kiasi na asili vilizidishwa kwa namba ile ile. Thamani hazikubadilika. Ukubwa wa vipande peke yake ulibadilika.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Mstatili umegawanywa katika safu tano na mistari mitatu; sehemu ya kuingiliana ni 2/3 ya 3/5. Inaonyesha kwamba kuzidisha sehemu huzidisha juu kwa juu na chini kwa chini: 2/3 × 3/5 = 6/15 = 2/5.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "Eneo la kuingiliana ni sehemu ya sehemu. Gridi huonyesha kwa nini viwango vinazidishwa. Ni mbili kati ya mistari mitatu, ndani ya tatu kati ya safu tano.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Swali la kugawanya 2/3 kwa 1/6 linauliza ni vipande vingapi vya 1/6 viko katika 2/3. Inaonyesha kwamba 2/3 = 4/6, kwa hiyo kuna vipande vinne vya 1/6 na jibu ni 4.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Hesabu kumi na mbili hadi mbili kwa tatu. Zipo nne. Hilo ni jibu la kugawanya kama swali la kuingia. Huhitaji kupindua kitu chochote.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 1 / 6, label: "1/6" },
            { value: 2 / 6, label: "2/6" },
            { value: 3 / 6, label: "3/6" },
            { value: 4 / 6, label: "4/6" },
            { value: 5 / 6, label: "5/6" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 2 / 3, label: "2/3" }],
          jump: { from: 0, to: 2 / 3, label: "nne kwa sita" },
        },
        caption:
          "Mshale huhesabu kumi na mbili kutoka 0 hadi 2/3. Nne zinaingia kikamilifu. Alama ya 2/3 inaangukia alama ya nne. Kwa hiyo kiwango kinajibu 2/3 ÷ 1/6. Unapima umbali. Hupindui kitu chochote.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Fanya 1/3 + 1/4.",
      steps: [
        {
          move: "Ukubwa wa sehemu unatofautiana. Tatu na nne haziwezi kuhesabiwa pamoja.",
          why:
            "Viwango vina maana tu wakati ukubwa unafanana. Andika jumla upya kabla ya kujumlisha.",
        },
        {
          move: "Andika zote mbili kwa kumi na mbili. 1/3 = 4/12, baada ya kuzidisha kiasi na asili kwa 4. 1/4 = 3/12, baada ya kuzidisha kwa 3.",
          why:
            "Kizidishi kile kile hubadilisha ukubwa na kiwango pamoja. Thamani haibadiliki.",
        },
        {
          move: "Jumlisha viwango vya kumi na mbili. 4/12 + 3/12 = 7/12. Angalia kwamba jibu lipo kati ya moja kwa tatu na moja kwa mbili.",
          why:
            "Kumi na mbili sasa ni ukubwa sawa, kwa hiyo hii ni jumla ya kawaida. Makadirio huhakikisha ukubwa wa jibu.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Fanya 2/3 ÷ 1/6, na ueleze kwa nini jibu ni kubwa kuliko 2/3.",
      steps: [
        {
          move: "Soma kugawanya kama swali. Ni sita ngapi zinaingia katika mbili kwa tatu?",
          why:
            "Kusoma kama kuingia hubadilisha kanuni kuwa kiwango. Huonyesha jibu linapima nini kabla ya kusogeza alama.",
        },
        {
          move: "Andika mbili kwa tatu kwa kumi na mbili. 2/3 = 4/6, kwa sababu kila tatu ni mbili kwa sita.",
          why:
            "Asili sawa hufanya viwango vilinganishwe. Hufanya kazi ile ile kama unapojumlisha.",
        },
        {
          move: "Zihesabu. Nne kwa sita zinaingia, kwa hiyo jibu ni 4. Thibitisha kwa 2/3 × 6/1 = 12/3 = 4.",
          why:
            "Kupindua sehemu unayoigawanya kwayo huzidisha kwa idadi ya kumi na mbili katika kitu kizima. Hilo ni kiwango kile kile, kikipatikana moja kwa moja.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Fanya 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Badilisha namba mchanganyiko zote mbili kuwa sehemu zenye kiasi kikubwa kuliko asili. 3 1/3 = 10/3 na 2 1/2 = 5/2.",
          why:
            "Kila kizima huongeza asili ile ile kama sehemu ya sehemu. Tatu kamili ni tisa kwa tatu. Mbili kamili ni nne kwa nne. Kiwango kimoja cha kila ukubwa wa sehemu hufanya jumla iwezekane.",
        },
        {
          move: "Tumia asili sawa ya sita. 10/3 = 20/6 na 5/2 = 15/6. Jumla ni 35/6.",
          why:
            "Tatu na nne ni ukubwa tofauti. Unaweza kujumlisha viwango vya ukubwa sawa tu. Sita ni namba ndogo zaidi ambayo asili zote mbili zinaigawanya.",
        },
        {
          move: "Badilisha 35/6 kurudi kuwa namba mchanganyiko. 35 ÷ 6 = 5 baki 5. Jibu ni 5 5/6.",
          why:
            "Sita kwa sita hutengeneza kizima kimoja. Thelathini na sita kwa sita ingekuwa sita kamili. Thelathini na tano kwa sita ni tano kamili na tano kwa sita. Hilo ni kiasi kile kile kwa namna swali lilivyotumia.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Linganisha zao mbili: 2/3 × 3/5 na 3/2 × 8/3. Sema lipi ni kubwa kabla ya kuhesabu. Kisha hesabu zote mbili, na ueleze tofauti.",
      steps: [
        {
          move:
            "Angalia vizidishi kwanza. Katika 2/3 × 3/5 vyote ni sehemu sahihi chini ya moja. Katika 3/2 × 8/3 kizidishi 3/2 kiko juu ya moja.",
          why:
            "Kanuni ya ukubwa hutegemea vizidishi, si neno kuzidisha. Sehemu sahihi huchukua sehemu. Kizidishi juu ya moja huchukua zaidi ya nakala moja kamili.",
        },
        {
          move:
            "Kwa 2/3 × 3/5, zidisha viwango na ukubwa. 2 × 3 juu ya 3 × 5 hutoa 6/15. Hiyo hurahisika kuwa 2/5. Ni chini ya 2/3 na 3/5.",
          why:
            "Mbili kwa tatu za tatu kwa tano ni sehemu ya tatu kwa tano. Sehemu hiyo pia ni chini ya mbili kwa tatu, kwa sababu tatu kwa tano ni chini ya moja. Ulinganisho wote hushikilia wakati vizidishi vyote viko chini ya moja.",
        },
        {
          move:
            "Kwa 3/2 × 8/3, zidisha. 3 × 8 juu ya 2 × 3 hutoa 24/6, ambayo ni 4. Hii ni kubwa kuliko 8/3, si ndogo.",
          why:
            "Tatu kwa mbili ni moja na nusu. Nakala moja na nusu ya nane kwa tatu lazima iwe zaidi ya nane kwa tatu. Zao si sehemu ya sehemu hapa.",
        },
        {
          move:
            "Eleza kanuni pamoja na sharti lake. Sehemu mbili chanya sahihi huzidisha kupata zao dogo kuliko kizidishi chochote. Kizidishi juu ya moja kinaweza kufanya zao liwe kubwa.",
          why:
            "Sharti ni sehemu ya kanuni. Kusema kuzidisha kila mara hufanya sehemu kuwa ndogo kungepingana na zao la pili. Ndipo mwanafunzi hawezi kujua jibu lipi la kuamini.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, chini ya vizidishi vyote; 3/2 × 8/3 = 4, juu ya 8/3",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Jumlisha kiasi na asili: moja kwa tatu pamoja na moja kwa nne ni mbili kwa saba.",
      whyItFails:
        "Asili huitaja ukubwa wa sehemu. Kujumlisha asili hubuni ukubwa, moja kwa saba, ambao ni mdogo kuliko sehemu zote mbili. Jumla ya sehemu mbili chanya lazima iwe kubwa kuliko moja. Mbili kwa saba ni ndogo kuliko moja kwa tatu. Kwa hiyo jibu haliwezi kuwa sahihi. Viwango vilijumlishwa wakati ukubwa ulikuwa tofauti. Kuhesabu hakuruhusu hilo.",
      correction:
        "Andika sehemu zote mbili upya kwa asili sawa kwanza. Kisha jumlisha viwango peke yake. Moja kwa tatu na moja kwa nne vinakuwa nne kwa kumi na mbili na tatu kwa kumi na mbili. Hivyo vinajumlisha kuwa saba kwa kumi na mbili.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, kujumlisha viwango na asili",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, kuhesabu kumi na mbili",
      },
    },
    {
      id: "m2",
      belief:
        "Gawanya kiasi na asili pia. Mbili kwa tatu zikigawanywa na moja kwa sita ni mbili kwa kumi na nane.",
      whyItFails:
        "Hesabu hiyo inajibu swali tofauti. Inachukua mbili kwa kumi na nane za sehemu ya kwanza. Haihesabu ni sita ngapi zinaingia ndani yake. Mbili kwa tatu zinashikilia nne kwa sita. Jibu lazima liwe kubwa kuliko mbili kwa tatu, kwa sababu sehemu unayoigawanya kwayo iko chini ya moja. Mbili kwa kumi na nane ni ndogo kuliko namba zote mbili za swali. Hiyo ni ishara kwamba utendaji ulisomwa vibaya.",
      correction:
        "Soma kugawanya kama ni ngapi za sehemu unayoigawanya kwayo zinaingia. Zihesabu kwa asili sawa. Au pindua sehemu unayoigawanya kwayo na zidisha. Mbili kwa tatu mara sita kwa moja hutoa nne.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, kugawanya kiasi na asili",
        right: "2/3 ÷ 1/6 = 4, kwa sababu nne kwa sita zinaingia katika mbili kwa tatu",
      },
    },
    {
      id: "m3",
      belief: "Zidisha sehemu kamili, kisha sehemu za sehemu. Kwa hiyo 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "Namba mchanganyiko ni namba moja. Si namba kamili pamoja na sehemu tofauti ya kuzidisha kando. Moja na nusu ni tatu kwa mbili. Mbili na mbili kwa tatu ni nane kwa tatu. Zao lao ni ishirini na nne kwa sita, ambayo ni nne. Kuzidisha moja kwa mbili, na moja kwa mbili kwa mbili kwa tatu, hutoa mbili na moja kwa tatu. Hiyo ni ndogo sana, kwa sababu sehemu kubwa ya kila kizidishi iliachwa.",
      correction:
        "Badilisha kila namba mchanganyiko kuwa sehemu yenye kiasi kikubwa kuliko asili kwanza. Kisha zidisha kiasi na asili. Rahisisha. Badilisha kurudi tu kama swali linaomba namba mchanganyiko.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, kuzidisha sehemu kamili na sehemu za sehemu kando",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Fanya 1/2 + 1/5.",
      hint: "Nusu na tano ni ukubwa tofauti; tafuta ukubwa ambao zote zinaweza kuandikwa.",
      answer: "7/10, kwa sababu moja kwa mbili ni tano kwa kumi na moja kwa tano ni mbili kwa kumi",
      feedback: {
        correct: "Sehemu zote mbili ziliandikwa upya kuwa kumi kabla ya kujumlisha viwango vyovyote.",
        incorrect:
          "Kumi inatoshea nusu na tano: moja kwa mbili ni tano kwa kumi na moja kwa tano ni mbili kwa kumi, kwa hiyo jumla ni saba kwa kumi.",
      },
    },
    {
      id: "p2",
      prompt: "Fanya 2/3 × 3/4.",
      hint: "Soma kama mbili kwa tatu ZA tatu kwa nne, kwa hiyo jibu lazima liwe dogo kuliko zote mbili.",
      answer: "1/2, kwa sababu sita kwa kumi na mbili hurahisika kuwa moja kwa mbili",
      feedback: {
        correct: "Viwango vilizidishwa na jibu lilirahisishwa, na ukubwa uliangaliwa dhidi ya sehemu zote mbili.",
        incorrect:
          "Kuzidisha viwango hutoa sita kwa kumi na mbili, ambayo hurahisika kuwa moja kwa mbili, na nusu ni ndogo kuliko sehemu zote mbili.",
      },
    },
    {
      id: "p3",
      prompt: "Fanya 3/4 ÷ 1/8.",
      hint: "Uliza ni nane ngapi zinaingia katika tatu kwa nne.",
      answer: "6, kwa sababu tatu kwa nne ni sita kwa nane",
      feedback: {
        correct: "Kugawanya kulijibiwa kama kiwango cha nane, kwa hiyo kanuni haikuhitajika.",
        incorrect:
          "Kila robo inashikilia mbili kwa nane, kwa hiyo tatu kwa nne zinashikilia sita, na sita kwa nane ni tatu kwa nne kizima.",
      },
    },
    {
      id: "p4",
      prompt: "Fanya 2 1/4 × 1 1/3.",
      hint: "Badilisha namba mchanganyiko zote mbili kuwa sehemu zenye kiasi kikubwa kuliko asili kabla ya kuzidisha. Mbili na robo moja ni tisa kwa nne, na moja na moja kwa tatu ni nne kwa tatu.",
      answer: "3, kwa sababu 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "Namba mchanganyiko zote mbili zilibadilishwa kwanza, kwa hiyo sehemu kamili hazikuzidishwa kando kwa makosa.",
        incorrect:
          "Mbili na robo moja ni 9/4 na moja na moja kwa tatu ni 4/3. Kuzidisha hutoa 36/12, ambayo hurahisika kuwa 3; kuzidisha sehemu kamili na sehemu za sehemu kando hutoa 2 1/12 na si namba ile ile.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Huandika sehemu zote mbili upya kwa asili sawa ya kumi badala ya kujumlisha viwango na asili.",
        "Hutoa tisa kwa kumi, ambayo ni kubwa kuliko nusu kama inavyopaswa.",
      ],
      check: { accepted: ["9/10", "0.9", "tisa kwa kumi"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anaandika moja kwa tatu pamoja na moja kwa nne ni mbili kwa saba na anasema alijumlisha kiasi na asili. Eleza kwa nini jibu hilo haliwezi kuwa sahihi, kisha toa jumla sahihi.",
      modelAnswer:
        "Kujumlisha asili hujumlisha ukubwa wa sehemu mbili, ambayo hutoa ukubwa wa moja kwa saba ambao hauwahusu sehemu zote mbili. Jumla ya sehemu mbili chanya lazima iwe kubwa kuliko moja ya vizidishi, na mbili kwa saba ni ndogo kuliko moja kwa tatu, kwa hiyo hushindwa ukaguzi ambao hauhitaji hesabu. Sehemu lazima ziandikwe kwanza kwa ukubwa sawa wa sehemu: moja kwa tatu ni nne kwa kumi na mbili na moja kwa nne ni tatu kwa kumi na mbili, ambazo zinajumlisha kuwa saba kwa kumi na mbili.",
      marking: [
        "Husema kwamba asili huitaja ukubwa wa sehemu na haziwezi kujumlishwa.",
        "Hutumia ukaguzi wa ukubwa: jumla lazima izidi sehemu yoyote.",
        "Huandika sehemu zote mbili kwa kumi na mbili na kutoa saba kwa kumi na mbili.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Fanya 4 1/5 − 2 3/4. Toa jibu kama namba mchanganyiko.",
      modelAnswer: "1 9/20",
      marking: [
        "Hubadilisha namba mchanganyiko zote mbili kuwa sehemu zenye kiasi kikubwa kuliko asili: 21/5 na 11/4.",
        "Hutumia asili sawa ya 20 na kutoa 55/20 kutoka 84/20 kupata 29/20.",
        "Hubadilisha 29/20 kurudi kuwa 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Mkate wa kukaanga ana kilo 3 3/4 za unga. Kila kundi kamili la keki hutumia kilo 2/3. Hesabu idadi ya makundi kamili. Tafuta ni unga kiasi gani umebaki.",
      modelAnswer:
        "3 3/4 = 15/4. Kugawanya kwa 2/3 ni sawa na kuzidisha kwa 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Kwa hiyo makundi 5 kamili yanaweza kufanywa. Makundi matano hutumia 5 × 2/3 = 10/3 kg. Unga uliobaki ni 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 katika 5 5/8 ni tano kwa nane za kundi, si tano kwa nane za kilo.",
      marking: [
        "Hubadilisha 3 3/4 kuwa sehemu yenye kiasi kikubwa kuliko asili 15/4 (M1).",
        "Hubadilisha kugawanya kwa 2/3 na kuzidisha kwa sehemu iliyopinduliwa 3/2, au hutumia mgawanyo sawa wa asili sawa (M1).",
        "Hutoa 45/8 au 5 5/8 (A1).",
        "Hufasiri jibu kuwa makundi 5 kamili (A1).",
        "Hutafuta uzito uliobaki kuwa 5/12 kg, akiutofautisha na sehemu ya kundi (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Andika 3 3/4 kama sehemu yenye kiasi kikubwa kuliko asili.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75"],
            explanation:
              "Vitatu kamili ni kumi na mbili kwa nne, na robo tatu za ziada hutengeneza kumi na tano kwa nne. Kwa hiyo 3 3/4 = 15/4. Asili inabaki nne kwa sababu vipande bado ni robo.",
          },
          {
            id: "b",
            prompt:
              "Fanya 3 3/4 ÷ 2/3. Onyesha kazi yako na utoe jibu kama namba mchanganyiko.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Onyesha kugawanya kimebadilishwa kuwa kuzidisha kwa sehemu iliyopinduliwa, au mgawanyo sawa wa asili sawa.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "mgawanyo sahihi kwa 2/3 (kuzidisha kwa 3/2 au kugawanya nane kwa kumi na mbili)",
            },
            explanation:
              "15/4 ÷ 2/3 inamaanisha ni mbili kwa tatu ngapi zinaingia katika kumi na tano kwa nne. Kugawanya kwa sehemu ni kuzidisha kwa sehemu iliyopinduliwa: 15/4 × 3/2 = 45/8. Arobaini na tano kwa nane ni tano kamili na tano kwa nane, kwa hiyo 5 5/8. Njia ya asili sawa hutoa kiwango kile kile: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. Sehemu iliyopinduliwa ni 3/2, si 2/3: swali haliulizi mbili kwa tatu za unga.",
          },
          {
            id: "c",
            prompt: "Ni makundi mangapi KAMILI mkate anaweza kufanya?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 batches", "five", "makundi 5", "tano"],
            explanation:
              "Mgawanyo hutoa makundi 5 5/8. Makundi matano kamili hutumia 5 × 2/3 = 10/3 = 3 1/3 kg, na unga uliobaki haukutoshi kwa kundi lingine la 2/3 kg. Kwa hiyo mkate anaweza kufanya makundi 5 kamili. Sehemu ya kundi katika jibu ni sehemu ya kundi, si idadi ya kilo.",
          },
          {
            id: "d",
            prompt: "Ni unga kiasi gani umebaki? Toa jibu kwa kilo.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417"],
            unit: "kg",
            explanation:
              "Makundi matano hutumia 5 × 2/3 = 10/3 kg. Toa hiyo kutoka kwa unga aliokuwa nao mkate: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 katika 5 5/8 ni tano kwa nane za kundi, si tano kwa nane za kilo. Kundi moja ni 2/3 kg, kwa hiyo sehemu iliyobaki ni 5/8 × 2/3 = 5/12 kg, ambayo inakubaliana na kutoa.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Fanya 2 1/3 × 3/4. Onyesha kazi yako. Toa jibu kama namba mchanganyiko katika namna yake rahisi zaidi.",
      modelAnswer:
        "2 1/3 = 7/3. Kuzidisha viwango na asili hutoa 7/3 × 3/4 = 21/12. Kizidishi cha pamoja cha 3 hughairi: 21/12 = 7/4, ambayo ni 1 3/4. Jibu ni kubwa kuliko 3/4, kama kuzidisha kwa namba kubwa kuliko moja kunavyopaswa, na dogo kuliko 2 1/3, kama kuzidisha kwa namba ndogo kuliko moja kunavyopaswa.",
      marking: [
        "Hubadilisha 2 1/3 kuwa sehemu yenye kiasi kikubwa kuliko asili 7/3 (M1).",
        "Huzidisha viwango na asili, kisha hurahisisha 21/12 kuwa 7/4 au 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Andika 2 1/3 kama sehemu yenye kiasi kikubwa kuliko asili.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333"],
            explanation:
              "Mbili kamili ni sita kwa tatu, kwa sababu kila kizima kina tatu kwa tatu. Ongeza moja kwa tatu ya ziada: sita kwa tatu pamoja na moja kwa tatu ni saba kwa tatu, kwa hiyo 2 1/3 = 7/3. Asili inabaki tatu kwa sababu vipande bado ni tatu.",
          },
          {
            id: "b",
            prompt:
              "Fanya 2 1/3 × 3/4. Toa jibu kama namba mchanganyiko katika namna yake rahisi zaidi.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75"],
            explanation:
              "Tumia sehemu yenye kiasi kikubwa kuliko asili: 7/3 × 3/4 = 21/12. 21 na 12 zinagawanyika kwa tatu, kwa hiyo 21/12 = 7/4. Saba kwa nne ni kizima kimoja na tatu kwa nne, imeandikwa 1 3/4. Tatu katika kiasi na tatu katika asili hughairi kabla ya kuzidisha, ambayo ni urahisishaji ule ule uliofanywa mapema.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mkate wa kukaanga ana vikombe 4 vya unga na kila mkate unahitaji 2/3 ya kikombe. Mwanafunzi anafanya 4 × 2/3 = 8/3 na anasema anaweza kuoka mikate miwili na nusu. Toa idadi sahihi ya mikate. Eleza ni utendaji upi swali liliuliza.",
      whyItTransfers:
        "Mwanafunzi anapaswa kuamua kama hali ni swali la sehemu-ya au la ngapi-zinaingia, kisha achague utendaji unaolingana. Hesabu katika misomaji miwili ni rahisi; kusoma ndiyo dhana, na haionekani katika hesabu tupu.",
      answer:
        "Mikate sita, kwa sababu 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: swali huuliza ni mbili kwa tatu ngapi zinaingia katika vikombe vinne, kwa hiyo ni kugawanya. Kuzidisha hutoa kiasi cha unga kinachotumiwa na mikate miwili na mbili kwa tatu, ambayo ni mwelekeo usio sahihi — hujibu ni kiasi gani, si ngapi.",
      marking: [
        "Hutoa mikate 6.",
        "Huandika mgawanyo 4 ÷ 2/3 na kuuhesabu, au huhesabu mbili kwa tatu hadi nne.",
        "Hueleza kwamba kuzidisha kungelijibu ni unga kiasi gani unatumika, si mikate mingapi inaingia.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Fanya 1/4 + 1/8.",
      answer: "3/8, kwa sababu moja kwa nne ni mbili kwa nane na moja kwa nane zaidi hufanya tatu.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fanya 3/5 × 5/6.",
      answer: "1/2, kwa sababu kumi na tano kwa thelathini hurahisika kuwa moja kwa mbili.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Fanya 5/6 − 1/3, na ueleze kwa nini kumi na mbili ni asili sawa muhimu.",
      answer:
        "1/2. Moja kwa tatu ni mbili kwa sita, na tano kwa sita toa mbili kwa sita ni tatu kwa sita, ambayo hurahisika kuwa moja kwa mbili. Kumi na mbili hufanya kazi kwa sababu asili iliyopo tayari ni kizidishio cha tatu.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Badilisha 3 2/5 kuwa sehemu yenye kiasi kikubwa kuliko asili, kisha izidishe kwa 5/17 na urahisishe.",
      answer:
        "3 2/5 = 17/5. Kuzidisha kwa 5/17 hutoa 85/85, ambayo ni 1. Kubadilisha kwanza kulifichua kizidishi cha pamoja 17 na 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Asili huitaja ukubwa wa sehemu. Kiasi huhesabu sehemu hizo.",
    "Jumlisha au toa tu wakati ukubwa unafanana. Andika upya kwa asili sawa kwanza.",
    "Kuzidisha sehemu mbili sahihi hupata sehemu ya sehemu. Zao ni dogo kuliko kizidishi chochote. Kizidishi juu ya moja kinaweza kulifanya liwe kubwa.",
    "Kugawanya huuliza ni ngapi za sehemu unayoigawanya kwayo zinaingia. Ndiyo sababu kupindua sehemu unayoigawanya kwayo na kuzidisha huleta kiwango kile kile.",
    "Namba mchanganyiko ni kizima pamoja na sehemu. Ibaddilishe kuwa sehemu yenye kiasi kikubwa kuliko asili kabla ya kujumlisha, kutoa, kuzidisha au kugawanya.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila sehemu husomwa kama kiwango na ukubwa kwa maneno na pia kwa alama, kwa hiyo asili haisikiki kama namba ya pili ya kujumlisha.",
    },
    {
      need: "dyslexia",
      alternative:
        "Hatua ya asili sawa huandikwa kama mistari miwili tofauti kabla ya jumla, kwa hiyo kubadilisha na kujumlisha hakuwi kwenye mstari mmoja uliojaa.",
    },
    {
      need: "motor",
      alternative:
        "Jibu linaweza kuandikwa kama kiasi na asili kando, kwa hiyo hakuna sehemu iliyopangwa mistari miwili inayopaswa kuchorwa katika kibonye kimoja.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Iliandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa kwa kuzingatia maudhui rasmi ya GCSE mathematics kwa namba.",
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
