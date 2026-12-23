import type { AuthoredLesson } from "../../../lesson-contract";
import { CHEMISTRY_EQUATIONS } from "../chemistry-equations";

// RASIMU YA KISWAHILI — Batch 42. Bado mwalimu asilia wa Kiswahili hajakagua.
// Tafsiri hii inafuata muundo na hesabu za somo la Kiingereza.
export const SWAHILI_LESSON: AuthoredLesson = {
  ...CHEMISTRY_EQUATIONS,
  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "GCSE Chemistry, kemia ya upimaji: milinganyo ya kemikali na moli",
    level: "Hatua muhimu 3 hadi GCSE",
    note: "Wigo umeorodheshwa dhidi ya maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  objectives: [
    {
      statement:
        "Sawazisha mlinganyo wa alama kwa kubadilisha namba zilizo mbele tu. Sema kwa nini namba ndogo iliyo ndani ya fomula haibadilishwi kamwe.",
      evidence:
        "Akipewa mwako wa propani, mwanafunzi anaandika C₃H₈ + 5O₂ → 3CO₂ + 4H₂O na kusema kwamba kubadilisha H₂O kuwa H₂O₂ kungeunda kemikali nyingine badala ya kusawazisha mmenyuko uleule.",
    },
    {
      statement:
        "Soma mlinganyo uliosawazishwa kama uwiano wa kiasi katika moli. Si kichocheo cha kurasa kwa gramu.",
      evidence:
        "Mwanafunzi anasema kwamba moli mbili za hidrojeni huzalisha moli mbili za maji, na kwamba uwiano ni mbili kwa mbili bila kujali gramu ngapi zinatumika.",
    },
    {
      statement:
        "Tafuta masi ya bidhaa kutoka kwa masi ya kitu kinachoitikia. Tumia uzito wa formula kwa uwiano na uwiano wa kiasi.",
      evidence:
        "Kutoka gramu 4.4 za propani, mwanafunzi anapata moli 0.1, anazidisha kwa uwiano kupata moli 0.4 za maji, na kujibu gramu 7.2 badala ya kuzidisha gramu 4.4 mara mbili.",
    },
  ],
  priorKnowledge: {
    ...CHEMISTRY_EQUATIONS.priorKnowledge,
    check: [
      {
        id: "d1",
        question: "Katika mmenyuko wa kemikali, nini hutokea kwa atomi?",
        answer:
          "Hupangwa upya katika makundi mapya. Hakuna atomi inayoundwa. Hakuna atomi inayoharibika. Kwa hiyo kila elementi lazima ilingane pande zote mbili za mlinganyo.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Tatua 3x = 12 kwa x. Sema ulifanya nini pande zote mbili.",
        answer: "x = 4. Pande zote mbili ziligawanywa kwa tatu.",
        targets: ["linear-equations"],
      },
    ],
  },
  introduction: {
    hook:
      "Jiko la gesi huchoma methani na mwali safi wa bluu. Boiler yenye hitilafu huchoma methani hiyo hiyo na mwali wa njano. Mwali huo hutoa gesi inayoweza kuwaua watu wakilala. Mafuta ni yale yale. Hewa inayofika kwenye moto si ile ile. Kiasi cha oksijeni kilichofika kwenye mwali kilibadilisha bidhaa.",
    why:
      "Kemia ina kauli moja kuu kuhusu atomi. Mmenyuko hauundi atomi mpya. Hauharibu atomi. Hupanga atomi upya tu. Mlinganyo lazima uandike ukweli huo. Ukweli ukiwa sahihi, mlinganyo unasema zaidi. Unasema kiasi cha kila kemikali kinachohitajika na kinachotengenezwa. Kiwanda, boiler na pafu zote hutegemea jambo hilo.",
  },
  explanation: [
    {
      heading: "Mlinganyo huandika uhifadhi. Si maelezo tu.",
      paragraphs: [
        "Mlinganyo wa alama uliosawazishwa huonyesha atomi zilezile kabla ya mmenyuko na baada yake. Hesabu haibadiliki. Ni mpangilio wa atomi tu unaobadilika. Mwako wa methani huandikwa CH₄ + 2O₂ → CO₂ + 2H₂O. Hesabu kaboni: atomi moja kila upande. Hesabu hidrojeni: atomi nne kila upande. Hesabu oksijeni: atomi nne kila upande. Kwa hiyo mlinganyo unaandika kanuni kuhusu maada. Maada haiundwi katika mmenyuko. Haiharibiki pia. Kwa hiyo unaweza kuhakiki mlinganyo bila kujua jinsi mmenyuko unafanyika. Hesabu kila elementi pande zote mbili, elementi moja baada ya nyingine. Kama hesabu moja inatofautiana, mlinganyo umeunda au kupoteza maada. Hakuna mmenyuko halisi unaofanya hivyo. Ukaguzi huu pia ndio mtihani hutumia kuhakiki jibu la kusawazisha. Propani, C₃H₈, inahitaji O₂ tano kutoa CO₂ tatu na H₂O nne. Kaboni ni tatu na tatu. Hidrojeni ni nane na nane. Oksijeni ni kumi na kumi.",
        "Namba katika mlinganyo pia ni mpango wa mchakato halisi. Jiko la gesi huchoma methani katika hewa nyingi na kutoa mwali wa bluu. Boiler yenye hitilafu huchoma methani hiyo hiyo katika hewa ndogo. Mwali huo wa njano hutoa kaboni monoksidi, ambayo inaweza kuwaua watu wakilala. Mafuta hayakubadilika. Kiasi cha oksijeni kilichofika kwenye moto kilibadilika. Mlinganyo uliosawazishwa ni kumbukumbu. Unakuambia bidhaa gani hewa iliyotolewa inaweza kuzalisha.",
      ],
    },
    {
      heading: "Namba iliyo mbele hubadilisha kiasi. Namba iliyo ndani hubadilisha kemikali.",
      paragraphs: [
        "Namba iliyo mbele ya fomula huitwa kizidishi. Inazidisha fomula nzima. O₂ mbili inamaanisha atomi nne za oksijeni, sio mbili. Namba ndogo iliyo ndani ya fomula ni sehemu ya kemikali yenyewe. H₂O ni maji. H₂O₂ ni hidrojeni peroksidi, ambayo ni dawa ya kuua vijidudu. Zote ni kemikali halisi, kwa hiyo namba ndogo ya chini si yako kubadilisha. Badilisha H₂O kuwa H₂O₂ na umesawazisha mmenyuko mwingine. Hesabu ya atomi inalingana na kemia ni uongo. Hiyo inaacha hatua moja inayoruhusiwa, na moja tu. Weka kizidishi mbele ya fomula nzima, au badilisha kizidishi kimoja. Endelea hadi kila elementi ilingane pande zote mbili. Fikiria kama aljebra yenye atomi. Unatafuta vizidishi vya namba nzima. Seti ndogo zaidi ya namba nzima ndio jibu mtihani unatarajia. Kizidishi kinachokataa kubaki namba nzima kawaida kinamaanisha mlinganyo unahitaji kuzidishwa mara mbili. Badilisha O₂ kuwa O₃ na umepata ozoni badala ya oksijeni. Hesabu inaweza kulingana. Kemikali ni zisizo sahihi.",
      ],
    },
    {
      heading: "Mlinganyo uliosawazishwa ni uwiano wa kiasi",
      paragraphs: [
        "Vizidishi hutoa uwiano ambao chembe zinaitikia. H₂ mbili pamoja na O₂ moja hutoa H₂O mbili. Molekuli mbili hukutana na molekuli moja, na molekuli mbili za maji hutengenezwa. Hesabu kwa moli, na uwiano ni uleule. Moli ni namba maalum na kubwa sana ya chembe. Uwiano ni uwiano wa kiasi. Kamwe si uwiano wa masi. Moli moja ya molekuli za oksijeni ina masi ya gramu 32. Moli moja ya molekuli za hidrojeni ina masi ya gramu 2. Kwa hiyo uwiano wa moli na uwiano wa masi ni namba tofauti kabisa. Kuzichanganya ni kosa la kawaida zaidi katika mada hii.",
        "Uwiano pia unadhani kwamba vitu vyote vinavyoitikia vipo kwa kiasi sahihi. Kitu kinachokosa kwanza huamua bidhaa ngapi zinaweza kutengenezwa. Kitu kingine kinazidi, na sehemu yake hubaki. Soma swali kutafuta maneno hayo kabla ya kuhesabu. Swali linaweza kutoa kiasi cha vitu viwili vinavyoitikia. Hesabu moli za kila kimoja. Kisha linganisha kila kimoja na uwiano wa mlinganyo.",
      ],
    },
    {
      heading: "Masi na moli huunganishwa na mgawanyo mmoja",
      paragraphs: [
        "Moli moja ina idadi ya chembe ya Avogadro. Namba hiyo ni maalum na kubwa sana. Masi ya moli moja, kwa gramu, ni uzito wa formula kwa uwiano. Maji yana uzito wa formula kwa uwiano wa 18. Kwa hiyo moli moja ya maji ina masi ya gramu 18. Mgawanyo mmoja hukupeleka kutoka masi hadi kiasi. Moli ni masi iliyogawanywa kwa uzito wa formula kwa uwiano. Uwiano wa mlinganyo kisha hukupeleka kwenye kemikali nyingine. Kuzidisha mara moja hukurudisha kwenye gramu. Chukua gramu 4.4 za propani. Gawanya kwa 44 na unapata moli 0.1. Mlinganyo unatoa moli nne za maji kwa kila moli ya propani. Kwa hiyo unapata moli 0.4 za maji. Zidisha kwa 18 na jibu ni gramu 7.2. Kuzidisha gramu 4.4 mara mbili kungekuwa kosa, kwa sababu uwiano huhesabu chembe. Andika hatua tatu kabla ya kubadilisha namba. Kisha vipimo vinabaki sahihi. Kama hukugawanya, bado una gramu. Uwiano unahitaji moli.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo. Inaonyesha kwamba CH₄ + 2O₂ → CO₂ + 2H₂O: atomi moja ya kaboni, nne za hidrojeni na nne za oksijeni zipo kila upande.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "Vizidishi ni kiasi. Badilisha mbili zilizo mbele ya O₂ na oksijeni hailandani tena. Badilisha namba ndogo ya chini katika H₂O na unapata hidrojeni peroksidi, sio maji.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo. Inaonyesha kwamba C₃H₈ + 5O₂ → 3CO₂ + 4H₂O imesawazishwa: kaboni 3, hidrojeni 8 na oksijeni 10 kila upande.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "Kaboni inalazimisha CO₂ tatu. Hidrojeni inalazimisha H₂O nne. Oksijeni inabaki kuhesabiwa. Tatu mara mbili pamoja na nne mara moja ni atomi kumi za oksijeni. Hiyo ni molekuli tano za O₂.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo. Inaonyesha chembe: CH₄ moja na O₂ mbili huwa CO₂ moja na H₂O mbili.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (hesabu za chembe)",
      caption:
        "Hakuna kinachoundwa. Hakuna kinachotoweka. Atomi zinapangwa upya. Mlinganyo wa alama unakandamiza picha hii kwenye mstari mmoja.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body: "Mᵣ ni masi ya formula kwa uwiano, bila kipimo; m ni masi kwa g; n ni kiasi kwa mol. Inasema kwamba kwanza n = m ÷ Mᵣ hubadilisha gramu kuwa moli, kisha uwiano wa mlinganyo hutoa moli za dutu nyingine, na m = n × Mᵣ huzirudisha kuwa gramu.",
      notation: "n = m / Mᵣ  →  uwiano kutoka mlinganyo uliosawazishwa  →  m = n × Mᵣ",
      caption:
        "Gawanya kwa uzito wa formula kwa uwiano kupata moli. Tumia uwiano wa mlinganyo. Zidisha kwa uzito wa formula kwa uwiano wa kemikali nyingine kurudi kwenye gramu. Kuruka hatua ya kwanza ni kosa ambalo maelezo haya yanazuia.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Sawazisha mlinganyo wa mwako wa propani: C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Sawazisha kaboni kwanza. Kaboni tatu kushoto zinahitaji CO₂ tatu kulia.",
          why:
            "Kaboni inaonekana katika bidhaa moja tu. Kwa hiyo kizidishi chake kinaweza kusimamishwa mara moja. Kuanza na elementi iliyo katika sehemu nyingi hufanya kila hatua inayofuata kuwa ya muda.",
        },
        {
          move: "Sawazisha hidrojeni ifuatayo. Hidrojeni nane kushoto zinahitaji H₂O nne.",
          why:
            "Kila molekuli ya maji ina atomi mbili za hidrojeni. Molekuli nne za maji zina nane. Hidrojeni pia inaonekana katika bidhaa moja tu. Kwa hiyo kizidishi hiki pia kinasimamishwa.",
        },
        {
          move: "Hesabu oksijeni mwisho. CO₂ tatu zina atomi sita. H₂O nne zina nne zaidi. Kumi zinahitajika, kwa hiyo O₂ tano.",
          why:
            "Oksijeni inaonekana katika bidhaa zote mbili. Kwa hiyo inaweza kuhesabiwa tu baada ya nyingine kusimamishwa. O₂ tano hutoa atomi kumi. Hiyo inalingana na upande wa kulia.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "Masi gani ya maji hutengenezwa wakati gramu 4.4 za propani zinapochoma kabisa? Uzito wa formula kwa uwiano wa propani ni 44 na wa maji ni 18.",
      steps: [
        {
          move: "Badilisha masi ya propani kuwa moli. 4.4 iliyogawanywa kwa 44 ni moli 0.1.",
          why:
            "Uwiano ni uwiano wa kiasi, si wa gramu. Kwa hiyo kazi ya kwanza kila wakati ni kufikia moli. Kugawanya kwa uzito wa formula kwa uwiano ni njia pekee kutoka gramu.",
        },
        {
          move: "Tumia uwiano. Moli moja ya propani hutoa moli nne za maji. Kwa hiyo moli 0.1 hutoa moli 0.4.",
          why:
            "Kizidishi cha maji ni nne. Cha propani ni moja. Kwa hiyo kila moli ya propani hutengeneza moli nne za maji. Uwiano hautegemei kiasi chako cha kuanzia.",
        },
        {
          move: "Rudi kwenye masi. Moli 0.4 mara 18 ni gramu 7.2.",
          why:
            "Moli mara uzito wa formula kwa uwiano hutoa gramu. Kuzidisha gramu 4.4 kwa nne kungekuwa kosa. Nne ni uwiano wa kiasi. Molekuli za maji ni nyepesi kuliko molekuli za propani.",
        },
      ],
      answer: "Gramu 7.2 za maji",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Unasawazisha mlinganyo kwa kubadilisha namba ndogo zilizo ndani ya fomula.",
      whyItFails:
        "Namba ndogo ya chini ni sehemu ya utambulisho wa kemikali. H₂O ikigeuzwa kuwa H₂O₂ inasawazisha hidrojeni. Pia inaacha kuelezea maji. Hidrojeni peroksidi ni kiwanja tofauti chenye sifa tofauti. Mlinganyo ungekuwa uliosawazishwa na uongo.",
      correction:
        "Sawazisha kwa vizidishi vilivyo mbele ya fomula nzima. Kemikali huamua fomula yake. Wewe unachagua tu ni ngapi unazo.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (imesawazishwa kwa kubadilisha namba ndogo ya chini)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (imesawazishwa kwa vizidishi)",
      },
    },
    {
      id: "m2",
      belief: "Mlinganyo unasawazishwa kama pande zote zina idadi sawa ya molekuli.",
      whyItFails:
        "Kuhesabu molekuli si kuhesabu atomi. Propani moja na molekuli tano za oksijeni hutoa molekuli nane za bidhaa. Hesabu za atomi bado zinalingana. Kosa la kinyume ni rahisi vilevile. Idadi sawa ya molekuli inaweza kuficha idadi tofauti ya atomi. Molekuli zina ukubwa tofauti.",
      correction:
        "Hesabu kila elementi kando pande zote mbili. Ukaguzi ni kwa elementi, kamwe si kwa aina ya kemikali.",
      contrast: {
        wrong: "molekuli moja kila upande, kwa hiyo inasawazishwa",
        right: "kaboni moja, hidrojeni nne na oksijeni nne kila upande, kwa hiyo inasawazishwa",
      },
    },
    {
      id: "m3",
      belief: "Vizidishi ni masi. Kwa hiyo gramu 4.4 za propani hutoa maji mara nne zaidi.",
      whyItFails:
        "Vizidishi huhesabu chembe. Chembe tofauti zina masi tofauti. Moli nne za maji zina masi ya gramu sabini na mbili. Moli moja ya propani ina masi ya gramu arobaini na nne. Kwa hiyo uwiano wa masi si nne kwa moja. Kutumia uwiano wa moli kama uwiano wa masi hutoa ukubwa na vipimo visivyo sahihi.",
      correction:
        "Badilisha kuwa moli kwanza. Tumia uwiano. Kisha badilisha kurudi kwenye masi. Hatua tatu si za hiari. Kila moja hubadilisha kipimo unachoshikilia.",
      contrast: {
        wrong: "4.4 g × 4 = 17.6 g za maji",
        right: "4.4 g → 0.1 mol → 0.4 mol → 7.2 g za maji",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Sawazisha: H₂ + O₂ → H₂O.",
      hint:
        "Hesabu atomi za oksijeni kushoto kwanza: kuna mbili katika molekuli moja ya O₂, kwa hiyo upande wa kulia unahitaji kutoa mbili pia.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Molekuli mbili za maji zinajumuisha atomi zote mbili za oksijeni, na atomi nne za hidrojeni kulia zinalinganishwa na H₂ mbili kushoto.",
        incorrect:
          "Kama uliandika H₂ + O₂ → H₂O, hesabu ya oksijeni ni mbili kushoto na moja kulia. Vizidishi tu vinaweza kubadilishwa.",
      },
    },
    {
      id: "p2",
      prompt: "Ni moli ngapi za maji hutengenezwa wakati moli 4 za hidrojeni zinapochoma katika oksijeni iliyozidi?",
      hint: "Tumia mlinganyo uliosawazishwa 2H₂ + O₂ → 2H₂O na linganisha vizidishi vya hidrojeni na maji.",
      answer: "Moli 4 za maji",
      feedback: {
        correct:
          "Vizidishi vya hidrojeni na maji ni mbili kwa vyote, kwa hiyo uwiano ni moja kwa moja na moli nne hutoa moli nne.",
        incorrect:
          "Kama ulijibu nane, ulizidisha kwa kizidishi badala ya kutumia uwiano. Kizidishi kinaonyesha uwiano, si kizidishi cha kutumia mara mbili.",
      },
    },
    {
      id: "p3",
      prompt:
        "Masi gani ya kaboni dioksidi hutengenezwa wakati gramu 12 za kaboni zinapochoma kabisa? Uzito wa formula kwa uwiano wa kaboni dioksidi ni 44.",
      hint:
        "Kaboni ni gramu 12 kwa moli. Tafuta moli za kaboni, kisha tumia C + O₂ → CO₂ kwa uwiano.",
      answer: "Gramu 44 za kaboni dioksidi",
      feedback: {
        correct:
          "Gramu kumi na mbili za kaboni ni moli moja, uwiano ni moja kwa moja, na moli moja ya kaboni dioksidi ina masi ya gramu arobaini na nne.",
        incorrect:
          "Chunguza kama uliongeza masi ya oksijeni kwa masi ya kaboni kwa bahati mbaya na kisha kuzidisha pia. Njia ni gramu hadi moli, uwiano, moli hadi gramu.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasawazisha mwako wa methani kama CH₄ + O₂ → CO₂ + H₂O₂. Hesabu za atomi zinalingana. Eleza kwa nini mlinganyo bado si sahihi.",
      modelAnswer:
        "Kubadilisha namba ndogo ya chini hugeuza maji kuwa hidrojeni peroksidi. Hiyo ni kemikali tofauti. Kusawazisha hakupaswi kubadilisha kemikali zilizopo. Kwa hiyo fomula inabaki H₂O. Kizidishi kilicho mbele yake kinaongezwa hadi mbili badala yake. Mlinganyo uliosahihishwa ni CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "Anasema kwamba namba ndogo ya chini ni sehemu ya utambulisho wa kemikali na H₂O₂ ni kiwanja tofauti.",
        "Anasema kwamba vizidishi tu vinaweza kubadilishwa wakati wa kusawazisha.",
        "Anatoa mlinganyo sahihi uliosawazishwa na kizidishi mbili mbele ya H₂O na O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Gramu 8.8 za propani zinachoma kabisa. Masi gani ya kaboni dioksidi hutengenezwa? Uzito wa formula kwa uwiano wa propani ni 44. Wa kaboni dioksidi ni 44.",
      modelAnswer:
        "Gramu 8.8 za propani ni moli 0.2. Mlinganyo C₃H₈ + 5O₂ → 3CO₂ + 4H₂O unatoa moli tatu za kaboni dioksidi kwa kila moli ya propani, kwa hiyo moli 0.6 za kaboni dioksidi hutengenezwa. Kwa gramu 44 kwa moli hiyo ni gramu 26.4.",
      marking: [
        "Anabadilisha masi ya propani kuwa moli kwa kugawanya kwa 44.",
        "Anatumia uwiano wa vizidishi wa tatu kwa moja kutoka mlinganyo uliosawazishwa.",
        "Anabadilisha moli za kaboni dioksidi kurudi kwenye masi na kutaja kipimo.",
      ],
      check: {
        accepted: [
          "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
          "Gramu 8.8 za propani ni moli 0.2. Mlinganyo C₃H₈ + 5O₂ → 3CO₂ + 4H₂O unatoa moli tatu za kaboni dioksidi kwa kila moli ya propani, kwa hiyo moli 0.6 za kaboni dioksidi hutengenezwa. Kwa gramu 44 kwa moli hiyo ni gramu 26.4.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Gramu 32 za methani zinachoma kabisa. Masi gani ya kaboni dioksidi hutengenezwa? Uzito wa formula kwa uwiano wa methani ni 16 na wa kaboni dioksidi ni 44.",
      modelAnswer:
        "Gramu 32 za methani ni 32 ÷ 16 = moli 2. Mlinganyo CH₄ + 2O₂ → CO₂ + 2H₂O unatoa moli moja ya kaboni dioksidi kwa kila moli ya methani, kwa hiyo moli 2 za kaboni dioksidi hutengenezwa. Kwa gramu 44 kwa moli hiyo ni 2 × 44 = gramu 88.",
      marking: [
        "Anagawanya masi ya methani kwa 16 kupata moli 2.",
        "Anachukua uwiano wa 1 : 1 kati ya methani na kaboni dioksidi kutoka mlinganyo uliosawazishwa.",
        "Anabadilisha moli kuwa masi na kutaja gramu 88.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Katika chumba kisicho na hewa ya kutosha, hita huchoma methani kwa hewa ndogo, ikitoa kaboni monoksidi na maji badala ya kaboni dioksidi na maji. Andika mlinganyo uliosawazishwa wa methani kuchoma kuwa kaboni monoksidi. Eleza kwa nini mafuta moja yanaweza kutoa bidhaa mbili.",
      whyItTransfers:
        "Mwanafunzi lazima atengeneze mlinganyo wa mmenyuko ambao hauonyeshwi katika somo, na kueleza mabadiliko ya bidhaa kwa kiasi cha kitu kinachoitikia kilichobadilika. Ni hoja hiyo hiyo ya uhifadhi inayotumika kwenye hali isiyojulikana, ambayo ndiyo hasa usalama wa mwako unahitaji.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. Kwa oksijeni ndogo, kila kaboni inaweza kufikia kaboni monoksidi tu badala ya kaboni dioksidi, kwa hiyo bidhaa zinatofautiana wakati atomi bado zinahifadhiwa.",
      marking: [
        "Anatoa mlinganyo uliosawazishwa wenye idadi sawa ya kila elementi pande zote mbili.",
        "Anasema kwamba bidhaa hutegemea kiasi cha oksijeni kilichopo.",
        "Anaeleza tofauti kwa suala la ugavi wa oksijeni, si kwa mafuta kubadilika.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Sawazisha: Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Eleza kwa nini vizidishi katika mlinganyo uliosawazishwa haviwezi kutumika kama uwiano wa masi.",
      answer:
        "Vinahesabu chembe au moli, na chembe tofauti zina masi tofauti, kwa hiyo uwiano wa masi unatofautiana na uwiano wa moli isipokuwa kemikali ziwe na uzito wa formula kwa uwiano sawa.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Gramu 24 za magnesiamu zinachoma katika oksijeni. Masi gani ya oksidi ya magnesiamu huundwa? Magnesiamu ni 24 na oksidi ya magnesiamu ni 40.",
      answer: "Moli moja ya magnesiamu hutoa moli moja ya oksidi ya magnesiamu, kwa hiyo gramu 40.",
      when: "month-later",
    },
  ],
  summary: [
    "Mlinganyo husawazisha atomi, kwa sababu mmenyuko huzihifadhi.",
    "Kizidishi hubadilisha kiasi. Namba ndogo ya chini hubadilisha kemikali.",
    "Mlinganyo uliosawazishwa ni uwiano wa moli, si uwiano wa masi.",
    "Kazi ya upimaji ina hatua tatu: masi hadi moli, uwiano, moli hadi masi.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Fomula husomwa elementi kwa elementi na namba zake ndogo za chini zikisomwa kama maneno — C H nne — na vizidishi husomwa kama 'molekuli mbili za'.",
    },
    {
      need: "low-vision",
      alternative:
        "Milinganyo huonyeshwa kwa ukubwa mkubwa na vizidishi na namba ndogo za chini zikitenganishwa kwa macho, kwa hiyo kizidishi hakichanganywi na namba ndogo ya chini.",
    },
    {
      need: "dyslexia",
      alternative:
        "Njia ya kusawazisha inatolewa kwa mpangilio maalum — kaboni, kisha hidrojeni, kisha oksijeni — ikirudiwa katika kila mfano uliofanyiwa.",
    },
    {
      need: "colour-vision",
      alternative:
        "Mfano wa chembe huandika alama ya kila atomi badala ya kutegemea rangi.",
    },
  ],
  provenance: [
    {
      ...CHEMISTRY_EQUATIONS.provenance[0],
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      note: "Maelezo, mifano, mazoezi na tathmini zote katika somo hili ni asilia za OpenMind.",
    },
    {
      ...CHEMISTRY_EQUATIONS.provenance[1],
      attribution: "Wigo umeorodheshwa dhidi ya maudhui rasmi ya GCSE kemia kwa kemia ya upimaji.",
    },
  ],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
