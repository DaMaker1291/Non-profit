import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Bado haijakaguliwa na mwalimu asilia wa
// Kiswahili. Kwa Kiingereza angalia lib/lessons/authored/place-value.ts.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "place-value",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: thamani ya nafasi na mfumo wa namba",
    level: "Hatua muhimu 2 hadi Hatua muhimu 3",
    note: "Lengo limeandikwa kutoka maudhui ya somo yaliyochapishwa; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Soma thamani ya tarakimu kutoka safu yake. Linganisha namba mbili kwa safu ya juu inayotofautiana, si kwa urefu.",
      evidence:
        "Akipewa 3,040 na 3,400, mwanafunzi anasema 3,400 ni kubwa kwa sababu tarakimu ya mamia ni 4 badala ya 0, na hafananishi 3040 na 3400 tarakimu kwa tarakimu kutoka kushoto kana kwamba tarakimu hizo zinajitegemea.",
    },
    {
      statement:
        "Andika namba kwa umbo lililopanuliwa (expanded form). Ijenge tena kutoka sehemu zake.",
      evidence:
        "Mwanafunzi anaandika 3,040 kama 3,000 + 40 na anaeleza kwamba sifuri katika safu ya mamia inaiacha safu hiyo wazi badala ya kuongeza kitu.",
    },
    {
      statement: "Eleza kwa nini kusogeza tarakimu nafasi moja kushoto huzidisha thamani yake kwa kumi.",
      evidence:
        "Mwanafunzi anasema kila safu ni mara kumi ya safu iliyo upande wake wa kulia, kwa hiyo tarakimu ile ile katika safu inayofuata ina thamani ya kumi ya ile iliyokuwa nayo.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Anzia 8 na uhesabu moja moja. Nini kinakuja baada ya 9?",
        answer:
          "Kumi: mamoja kumi huandikwa kama 1 katika safu inayofuata. Kama kuhesabu hadi kumi hakuna uhakika, hesabu vitu kumi kwa sauti kabla ya kuanza somo.",
        targets: [],
      },
      {
        id: "d2",
        question: "Ni ipi iliyo kubwa zaidi, 7 au 2?",
        answer:
          "Saba. Kama kulinganisha kiasi cha tarakimu moja hakuna uhakika, weka vitu saba kando ya viwili na ulinganishe kimoja kwa kimoja; vitano visivyo na mwenzi vinaonyesha kwamba saba ni kubwa zaidi.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "Mhudumu wa duka anasoma lebo ya bei kwa sauti: arobaini na tano, si nne na tano. Tarakimu mbili ni maumbo yale yale kwenye kadi. Nafasi yao tu iliwafanya kuwa bei.",
    why:
      "Namba zilizoandikwa si orodha ya tarakimu. Kila nafasi ni safu yenye thamani isiyobadilika. Tarakimu iliyo ndani yake inasema kuna ngapi za safu hiyo. Sheria hiyo moja inaruhusu alama kumi kuandika namba yoyote. Pia inaruhusu tarakimu ile ile kuwa na thamani ya nne au mia nne. Maswali mawili ya kwanza si mtihani. Kama kuhesabu hadi kumi hakuna uhakika, fanya daraja fupi kwanza. Kama kulinganisha makundi mawili madogo hakuna uhakika, fanya daraja hilo kwanza. Kisha rudi kwenye maelezo ya kwanza. Hakuna kinachofuata kinachotegemea kasi. Kinategemea kuhesabu kundi na kusema kundi lipi ni kubwa zaidi.",
  },

  explanation: [
    {
      heading: "Kila safu ina thamani yake",
      paragraphs: [
        "Chukua namba mia nne na hamsini na mbili. Tarakimu 4 haimaanishi nne. Inamaanisha mamia manne, kwa sababu hiyo ndiyo safu yake. 5 inamaanisha makumi matano, yaani hamsini. 2 inamaanisha mamoja mawili, yaani mbili. Jumlisha kiasi hicho cha tatu na unapata namba yenyewe. Ndiyo sababu tarakimu ile ile hubadilisha thamani yake inaposogea. Tarakimu iliyoandikwa ni hesabu ya kitu fulani. Safu inakuambia ni kitu gani kinachohesabiwa. Safu zimewekwa tayari kabla tarakimu yoyote haijafika. Hakuna kitu kuhusu tarakimu yenyewe kinachoamua safu zake. Ndiyo sababu alama kumi zinaweza kuandika kiasi chochote unachotaka. 7 iliyo katika nafasi ya makumi inahesabu sabini. Umbo hilo hilo katika nafasi ya maelfu linahesabu elfu saba. Wanafunzi wanaosahau hili mara nyingi husoma namba tarakimu kwa tarakimu. Wanasema nne, tano, mbili badala ya mia nne na hamsini na mbili. Kusoma kwa safu hurekebisha tabia hiyo. Onyesha kila safu na utaje thamani yake kabla ya kusema namba nzima.",
        "Kuvunja namba kwa safu (partitioning) hugawanya namba katika kiasi cha safu hizo. Mia nne na tano hugawanyika katika mia nne na mamoja matano. Iandike kama 400 + 5, na umeonyesha thamani ya nafasi. Ijenge tena kwa kujumlisha sehemu hizo. Unapata 405 tena. Safu ya sifuri haiongezi kitu kwenye jumla, kwa hiyo watu mara nyingi huiacha kwenye jumla. Kuiacha kwenye namba iliyoandikwa ni jambo lingine. Jumla inaweza kuruka safu tupu; namba iliyoandikwa haiwezi.",
      ],
    },
    {
      heading: "Kila safu ni kumi ya ile iliyo kulia kwake",
      paragraphs: [
        "Kusanya mamoja kumi na umetengeneza kumi moja. Kusanya makumi kumi na unapata mia moja. Kusanya mamia kumi na unapata elfu moja. Kwa hiyo kila safu ina thamani ya nakala kumi za safu iliyo jirani upande wa kulia. Sogeza tarakimu safu moja kushoto na thamani yake inakuwa mara kumi kubwa. Sogeza safu moja kulia na thamani yake inagawanywa kwa kumi. Tarakimu inabaki na umbo lile lile. Anwani yake tu inabadilika. Sheria hii ndiyo inayofanya kuhamisha (carry) kufanya kazi safu inapopita tisa.",
        "Upande wa kulia wa nukta ya desimali sheria inabadilika mwelekeo. Kila safu mpya hapo ni moja ya kumi ya ile iliyotangulia. Kwa hiyo 5 iliyo mara baada ya nukta inahesabu tano za kumi. Haihesabu mamoja matano. Nukta ni alama kati ya safu mbili jirani. Si ukuta kati ya namba mbili tofauti. Namba kama 3.5 ni mstari mmoja wa safu. Sehemu kamili na sehemu ya desimali ni za namba moja. Ndiyo sababu 3.50 na 3.5 zinaeleza kiasi kile kile. Sifuri ya mwisho haiongezi thamani hapo, ingawa inaweza kuongeza mahali pengine.",
      ],
    },
    {
      heading: "Sifuri huiacha safu wazi",
      paragraphs: [
        "Sasa angalia elfu tatu na arobaini. Sifuri imekaa mahali ambapo mamia inapaswa kuwa. Safu hiyo haishiki kitu. Lakini sifuri si kutokuwepo tu. Inaweka tarakimu nyingine mahali pake sahihi. Futa sifuri hiyo na kila tarakimu iliyo kushoto kwake inasogea kulia. Elfu tatu na arobaini ingekuwa mia tatu na nne. Hicho ni kiasi tofauti kabisa. Wazo hili linadhani unasoma tarakimu kutoka kushoto kwenda kulia katika safu zisizobadilika. Sifuri ni kishika nafasi (placeholder), na hufanya kazi halisi. Namba isiyo na sifuri hiyo ni namba mpya. Kamwe si umbo fupi la ile ya awali.",
        "Mtego mwingine ni imani kwamba tarakimu nyingi zaidi ni kiasi kikubwa zaidi. Mia tisa na tisini na tisa ina tarakimu tatu. Elfu moja ina nne, na ni kubwa zaidi. Sasa jaribu upande mwingine na namba fupi. Tisini na tisa ni fupi kuliko mia moja na ni ndogo zaidi. Urefu peke yake hauwezi kuamua kulinganisha. Tafuta safu ya kushoto ambayo si tupu. Linganisha tarakimu hapo kwanza. Ikiwa zinafanana tu ndipo usogee kulia kwenye safu inayofuata. Safu hiyo moja ina thamani kubwa kuliko safu zote zilizo kulia kwake kwa pamoja. Kwa hiyo huamua kulinganisha nyingi mara moja.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Namba 452 imeandikwa kama jumla ya thamani za safu zake: mamia 400, makumi 50 na mamoja 2. Inasema kwamba kujumlisha thamani hizi tatu hurejesha namba ile ile.",
      notation: "452 = 400 + 50 + 2",
      caption:
        "Nne ina thamani ya mamia manne. Tano ina thamani ya hamsini. Mbili ina thamani ya mbili. Jumlisha kiasi hicho cha tatu na unapata namba yenyewe.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Vitalu vya thamani ya nafasi vinaonyesha 452 kama mamia 4, makumi 5 na mamoja 2. Kinaonyesha jumla sawa kama 400 + 50 + 2.",
      notation: "mamia 4 + makumi 5 + mamoja 2",
      caption:
        "Vipande kumi vya vitengo hutengeneza fimbo moja. Fimbo kumi hutengeneza mbao moja. Kwa hiyo kila safu ina thamani ya kumi ya ile iliyo kulia kwake. Ndiyo sababu kuhamisha (carry) hufanya kazi.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Namba 3,040 na 3,400 zina tarakimu zile zile nne. Inaonyesha kwamba safu ya mamia ndiyo inavyoamua ipi ni kubwa zaidi: 0 dhidi ya 4.",
      notation: "3,040 — 3,400",
      caption:
        "Katika 3,040 tarakimu ya mamia ni 0. Katika 3,400 ni 4. Safu ya juu inayotofautiana huamua. Hapa ni safu ya mamia.",
      figure: {
        spec: {
          kind: "number-line",
          min: 3000,
          max: 3500,
          ticks: [
            { value: 3000, label: "3,000" },
            { value: 3500, label: "3,500" },
          ],
          marks: [
            { value: 3040, label: "3,040" },
            { value: 3400, label: "3,400" },
          ],
        },
        caption:
          "3,040 iko kidogo baada ya 3,000. 3,400 iko mia nne kulia ya 3,000 hiyo hiyo. Namba zote mbili zina tarakimu nne. Kuhesabu tarakimu hakuwezi kuamua ipi ni kubwa zaidi. Safu ya mamia ndiyo inayoamua. Arobaini dhidi ya mia nne ndiyo tofauti inayoziweka mahali hapo.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ni ipi iliyo kubwa zaidi, 452 au 425? Eleza jibu lako.",
      steps: [
        {
          move: "Panga namba mbili kwa safu. Usifuate mpangilio wa tarakimu.",
          why:
            "Kulinganisha kutoka kushoto kwenda kulia hufanya kazi tu wakati safu zimepangwa vizuri. Andika namba moja chini ya nyingine. Weka mamoja chini ya mamoja. Ndipo kila tarakimu inakabiliana na tarakimu iliyo katika safu ile ile.",
        },
        {
          move: "Linganisha safu ya juu kwanza. Zote zina mamia 4. Kwa hiyo mamia haiamui.",
          why:
            "Safu ya juu inayotofautiana huamua kulinganisha. Ina thamani kubwa kuliko safu zote zilizo chini yake. Mia zikiwa sawa unasogea safu moja kulia.",
        },
        {
          move: "Linganisha makumi. Makumi matano dhidi ya makumi mawili. Kwa hiyo 452 ni kubwa zaidi.",
          why:
            "Hamsini ni zaidi ya ishirini. Safu ya mamoja haiwezi kufidia tofauti ya thelathini. Kwa hiyo 452 inazidi 425, ingawa tarakimu za mwisho zinaonekana kusema kinyume.",
        },
      ],
      answer: "452 ni kubwa zaidi, kwa sababu makumi 5 ni zaidi ya makumi 2",
    },
    {
      id: "w2",
      prompt: "Andika 3,040 kwa umbo lililopanuliwa (expanded form). Sema sifuri inafanya kazi gani.",
      steps: [
        {
          move: "Soma kila safu kwa zamu. Kuna maelfu 3, mamia 0, makumi 4 na mamoja 0.",
          why:
            "Umbo lililopanuliwa hufanya kazi safu kwa safu kutoka kushoto. Soma tarakimu kwa mpangilio. Hiyo inazuia safu kuteleza. Kuteleza ni kosa ambalo hatua hii inalizuia.",
        },
        {
          move: "Andika kiasi tu ambacho si sifuri: 3,000 + 40.",
          why:
            "Mamia sifuri hayaongezi kitu kwenye jumla. Kwa hiyo yaache kwenye kujumlisha. Kuyaacha kwenye namba iliyoandikwa ni kosa tofauti.",
        },
        {
          move: "Weka sifuri kwenye namba ya awali: 3,040. Inaiacha safu ya mamia wazi kati ya 3 na 4.",
          why:
            "Bila sifuri hiyo tarakimu zinasogea kulia. Namba inasomwa kama mia tatu na nne. Sifuri inafanya kazi. Haiwakilishi kiasi.",
        },
      ],
      answer: "3,040 = 3,000 + 40, na sifuri inaiacha safu ya mamia wazi",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Namba ndefu zaidi ni kubwa zaidi kila mara.",
      whyItFails:
        "Urefu huhesabu safu. Safu inaweza kuwa tupu au ndogo. Mia tisa na tisini na tisa ina tarakimu tatu. Elfu moja ina nne. Lakini elfu moja ni kubwa zaidi. Urefu hupuuza thamani ya kila safu.",
      correction:
        "Linganisha safu ya kushoto kabisa ambayo si tupu. Inazidi safu zote zilizo kulia kwake. Kwa hiyo inaamua kabla hujasoma tarakimu nyingine yoyote.",
      contrast: {
        wrong: "999 ni kubwa kuliko 1,000 kwa sababu ina tarakimu nyingi zilizojaa",
        right: "1,000 ni kubwa zaidi kwa sababu safu yake ya juu ni maelfu",
      },
    },
    {
      id: "m2",
      belief: "Sifuri haiongezi kitu, kwa hiyo inaweza kuachwa kutoka kwenye namba.",
      whyItFails:
        "Sifuri haina thamani yake yenyewe. Lakini inaiacha safu wazi. Iondoe na kila tarakimu iliyo kulia kwake inateleza safu moja kushoto. Ndipo kila tarakimu inakuwa na thamani nyingine. Elfu tatu na arobaini inakuwa mia tatu na nne.",
      correction:
        "Soma sifuri kama maelekezo kuhusu safu. Si kiasi. Inasema safu hii ni tupu. Haisemi kwamba unaweza kufuta safu hiyo.",
      contrast: {
        wrong: "3,040 = 340",
        right: "3,040 = 3,000 + 40, huku safu ya mamia ikiwa tupu",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Tarakimu 7 ina thamani gani katika 5,720?",
      hint: "Taja safu ambayo 7 imekaa kabla ya kusema thamani yake.",
      answer: "Mia saba, kwa sababu iko katika safu ya mamia",
      feedback: {
        correct: "Ulitaja safu kwanza, na ndiyo inayofanya thamani ifuate.",
        incorrect: "7 haina thamani ya saba. Hesabu safu kutoka kulia: mamoja, makumi, mamia.",
      },
    },
    {
      id: "p2",
      prompt: "Andika 6,005 kwa umbo lililopanuliwa (expanded form).",
      hint: "Kuna safu mbili tupu. Taja kila safu kabla ya kujumlisha kitu chochote.",
      answer: "6,000 + 5",
      feedback: {
        correct: "Maelfu sita na mamoja matano, huku safu za mamia na makumi zikiwa tupu.",
        incorrect: "Angalia safu: 6 kwenye maelfu, mamia 0, makumi 0, mamoja 5.",
      },
    },
    {
      id: "p3",
      prompt: "Ni ipi iliyo kubwa zaidi, 4,099 au 4,100? Sema ni safu ipi inayoamua.",
      hint: "Maelfu ni sawa. Sogea safu moja kulia na ulinganishe tena.",
      answer: "4,100 ni kubwa zaidi; safu ya mamia ndiyo inayoamua",
      feedback: {
        correct: "Namba zote zina maelfu manne. 4,099 haina mamia na 4,100 ina mia moja, kwa hiyo safu ya mamia inaamua.",
        incorrect: "Linganisha safu kwa safu kutoka kushoto, si tarakimu kwa tarakimu ndani ya namba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Andika 3,040 kama namba.",
      modelAnswer: "3040",
      marking: [
        "Anaandika tarakimu nne, na safu sawa na 3,040.",
        "Anaweka sifuri kati ya 3 na 4, ili 4 ibaki katika safu ya makumi badala ya kuteleza kwenye mamia.",
      ],
      check: { accepted: ["3040", "3,040"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasema 999 ni kubwa kuliko 1,000 kwa sababu ina tarakimu tatu zilizojaa na 1,000 ina moja tu. Eleza kosa la hoja hiyo.",
      modelAnswer:
        "Kuhesabu tarakimu zilizojaa hulinganisha safu kana kwamba zote zina thamani sawa. Safu si sawa: 1 katika 1,000 ina thamani ya elfu moja, ambayo ni zaidi ya mamia tisa, makumi tisa na mamoja tisa vya 999 vilivyojumlishwa pamoja. Safu ya kushoto kabisa isiyo tupu ndiyo inayoamua kulinganisha.",
      marking: [
        "Anasema kwamba safu zina thamani tofauti badala ya kuhesabiwa sawa.",
        "Anatambua safu ya maelfu kuwa na thamani kubwa kuliko mamia, makumi na mamoja pamoja.",
        "Anahitimisha kwamba 1,000 ni kubwa zaidi, kwa uwiano na hoja.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Katika 452, 5 inasogezwa nafasi moja kushoto. Sema thamani yake mpya. Eleza kwa nini thamani ilibadilika kwa kipengele hicho.",
      modelAnswer:
        "Inakuwa 500 badala ya 50. 5 inatoka kwenye safu ya makumi na kwenda kwenye safu ya mamia. Kila safu ni mara kumi ya safu iliyo kulia kwake, kwa hiyo tarakimu ile ile katika safu inayofuata kushoto ina thamani ya mara kumi: makumi matano yanakuwa mamia matano.",
      marking: [
        "Anatoa 500, si 50 au 5.",
        "Anaeleza mabadiliko kama kusogea kutoka safu ya makumi kwenda safu ya mamia.",
        "Anasema uhusiano wa kumi kwa moja kati ya safu jirani.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Ni ipi iliyo kubwa zaidi, 6,084 au 6,408? Eleza kwa kutaja safu ya juu inayotofautiana, si kwa kuhesabu tarakimu.",
      modelAnswer:
        "6,408 ni kubwa zaidi. Namba zote zina maelfu 6, kwa hiyo safu ya maelfu haiamui. Tarakimu za mamia zinatautofautiana: mamia 4 dhidi ya mamia 0, na 400 ni zaidi ya 80 + 4. Kwa hiyo safu ya juu inayotofautiana inafanya 6,408 kuwa kubwa zaidi.",
      marking: [
        "Anapanga namba kwa safu na anabaini kwamba maelfu ni sawa.",
        "Anatambua safu ya mamia kuwa safu ya juu inayotofautiana.",
        "Anahitimisha 6,408 na anaondoa kuhesabu tarakimu kama sababu.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Kashier inaonyesha 1,050 na risiti inachapisha 1,500. Mteja anasema risiti lazima iwe na kosa kwa sababu namba zote zina tarakimu nne na tarakimu mbili za kwanza ni sawa. Tumia thamani ya nafasi kusema ipi ni kubwa zaidi. Eleza kwa nini tarakimu peke yake haziwezi kuamua.",
      whyItTransfers:
        "Mazingira ni risiti badala ya karatasi ya zoezi, na namba mbili zinatofautiana katika safu ambayo ni rahisi kuiruka. Mwanafunzi lazima atumie sheria ya safu kwenye kulinganisha halisi badala ya zoezi lililoandikwa.",
      answer:
        "1,500 ni kubwa zaidi, kwa sababu tarakimu ya mamia ni 5 badala ya 0. Zote zina elfu 1, kwa hiyo uamuzi unasogea kwenye safu ya mamia.",
      marking: [
        "Anapanga namba kwa safu.",
        "Anatambua safu ya mamia kuwa ile inayotofautiana.",
        "Anahitimisha kwamba 1,500 ni kubwa zaidi, akirejelea safu badala ya idadi ya tarakimu.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Tarakimu 8 ina thamani gani katika 2,806?",
      answer: "Mia nane, kwa sababu iko katika safu ya mamia.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Andika elfu nne na sita kwa tarakimu.",
      answer: "4,006, huku safu za mamia na makumi zikiwa tupu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Andika elfu thelathini mia nne na saba kwa tarakimu, na utaje thamani ya 3 yake.",
      answer:
        "30,407. 3 iko katika safu ya makumi ya maelfu, kwa hiyo ina thamani ya elfu thelathini; sifuri inaiacha safu ya maelfu wazi na 4 ni mia nne.",
      when: "month-later",
    },
  ],

  summary: [
    "Thamani ya tarakimu inatoka kwenye safu yake. Safu zinaenda kushoto na kulia kuanzia mamoja.",
    "Kila safu ina thamani ya kumi ya ile iliyo kulia kwake. Tarakimu inayosogea kushoto ina thamani ya mara kumi zaidi.",
    "Sifuri huiacha safu wazi. Iondoe na tarakimu zineteleza. Ndipo namba inabadilika.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Vichwa vya safu hutangazwa kabla ya tarakimu zilizo chini yao, kwa hiyo tarakimu na safu yake husikika pamoja badala ya kama mfululizo wa alama.",
    },
    {
      need: "dyslexia",
      alternative:
        "Namba ndefu hupangwa kwa safu na nafasi inayoonekana, na umbo lililopanuliwa huandikwa safu moja kwa mstari.",
    },
    {
      need: "colour-vision",
      alternative:
        "Vitalu vya thamani ya nafasi (base-ten blocks) hutofautishwa kwa umbo na kwa hesabu iliyochapishwa, kamwe si kwa rangi peke yake.",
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
