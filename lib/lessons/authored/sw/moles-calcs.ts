import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Mwalimu asilia wa Kiswahili bado hajakagua.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, kemia ya kiasi: moli, uzito wa formula kwa uwiano (relative formula mass), mkusanyiko, uzito wa vitu vinavyoitikia na vitu vinavyokosa kwanza",
    level: "Hatua muhimu 4 / GCSE",
    note:
      "Wigo umetajwa dhidi ya maudhui ya kemia ya GCSE yaliyochapishwa kwa kemia ya kiasi. Kila maelezo, mfano, zoezi na tathmini ni ya asili; hakuna maandishi ya muhtasari, swali la mtihani au mpango wa alama ulionakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Eleza moli kama hesabu isiyobadilika ya chembe. Tumia uzito wa formula kwa uwiano (relative formula mass) kubadilisha uzito kuwa kiasi cha moli.",
      evidence:
        "Mwanafunzi huhesabu uzito wa formula kwa uwiano wa NaOH kama 40, hubadilisha 8.0 g kuwa 0.20 mol, na kugeuza hesabu kurudisha 8.0 g kutoka 0.20 mol.",
    },
    {
      statement:
        "Tafuta kiasi cha kiyeyushwa (solute) katika myeyusho (solution). Tumia mkusanyiko wake na ujazo wake. Badilisha sentimita za ujazo kuwa desimita za ujazo kwanza.",
      evidence:
        "Mwanafunzi huhesabu kwamba 25.0 cm³ ya myeyusho wa 0.100 mol/dm³ ina 0.00250 mol, na kueleza kwa nini kutumia 25 badala ya 0.0250 kungekuwa kosa la kuzidisha kwa 1000.",
    },
    {
      statement:
        "Tumia vizidishi vya mlinganyo uliosawazishwa kama uwiano wa moli. Tafuta kiasi cha bidhaa kinachoundwa.",
      evidence:
        "Kwa C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, mwanafunzi hubadilisha 4.4 g ya propana kuwa 0.10 mol, hutumia uwiano wa 1:4 kwa maji, na kupata 0.40 mol au 7.2 g ya maji.",
    },
    {
      statement:
        "Tafuta kitu kinachokosa kwanza (limiting reactant). Gawanya kiasi cha kila kimoja kwa kizidishi chake na ulinganishe. Kitumie kutafuta bidhaa nyingi zaidi.",
      evidence:
        "Akipewa 4.0 mol H₂ na 1.0 mol O₂ kwa 2H₂ + O₂ → 2H₂O, mwanafunzi hutambua oksijeni kama inayokosa kwanza na kuhesabu 2.0 mol ya maji, huku 2.0 mol ya hidrojeni ikibaki kama ziada.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "Formula CO₂ inakuambia nini kuhusu atomu zilizo katika molekuli moja?",
        answer:
          "Molekuli moja ya CO₂ ina atomu moja ya kaboni na atomu mbili za oksijeni. Namba ndogo iliyo chini (subscript) ni ya alama iliyo mbele yake. Kwa hiyo 2 huongeza oksijeni mara mbili tu. Haizidishi formula yote mara mbili.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "Kiwanja kina formula isiyobadilika. Mchanganyiko unaweza kutofautiana. Kwa nini hilo ni muhimu unapohesabu chembe?",
        answer:
          "Formula ya kiwanja huamua uwiano wa atomu zake. Kizio kimoja cha formula kila mara kina idadi sawa ya kila aina ya atomu. Mchanganyiko unaweza kuwa na uwiano tofauti wa sehemu zake. Kwa hiyo formula moja ya chembe isiyobadilika haiwezi kueleza mchanganyiko.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "Mapishi hutumia mayai 2 kwa kila 200 g ya unga. Kumwita yai kama kiungo kinachokosa kwanza (limiting ingredient) kunamaanisha nini?",
        answer:
          "Idadi ya mayai huamua mapishi mangapi kamili unaweza kufanya. Unga unaweza kubaki. Unga zaidi hauwezi kufanya mapishi mengine mara mayai yanapokwisha. Kiasi kinachokosa kwanza hutumika kwanza, kwa uwiano ambao mapishi unahitaji.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "Huwezi kuhesabu chembe 6.02 × 10²³ moja kwa moja. Unaweza kupima uzito wa sampuli. Moli huunganisha vitendo hivyo viwili. Ni idadi isiyobadilika ya chembe. Uzito wa moli moja kwa gramu ni sawa na uzito wa formula kwa uwiano wa dutu hiyo. Uzito huo ni uzito wa moli (molar mass), kwa gramu kwa moli. Kwa hiyo mwanakemia anaweza kugeuza kisomo cha mizani kuwa hesabu ya chembe. Kisha hesabu inageuka kuwa uzito wa bidhaa.",
    why:
      "Kila hesabu ya kemia hufanya hatua ile ile. Pata kiasi kwa moli kwanza. Kisha tumia uwiano. Uzito, ujazo wa myeyusho na mlinganyo uliosawazishwa haviwezi kulinganishwa kama vilivyo. Moli huwapa kizio kimoja cha pamoja. Pia huamua kile mmenyuko unaweza kutoa. Kitu kinachoitikia (reactant) kinachokwisha kwanza hufunga kikomo cha bidhaa. Hilo ni kweli bila kujali unaongeza kiasi gani cha kitu kingine.",
  },

  explanation: [
    {
      heading: "Moli ni hesabu inayoweza kupimwa",
      paragraphs: [
        "Moli ni kiasi cha dutu. Ina chembe 6.02 × 10²³. Namba hiyo ni kigezo cha Avogadro. Moli si uzito wala ujazo. Ni hesabu. Kizio ni kikubwa kwa sababu atomu ni ndogo sana.",
        "Namba imechaguliwa kwa sababu. Uzito wa moli moja kwa gramu ni sawa na uzito wa formula kwa uwiano. Moli moja ya kaboni-12 ni 12 g. Moli moja ya maji ni karibu 18 g. Moli moja ya hidroksidi ya sodiamu ni 40 g. Kila sampuli ina idadi sawa ya vizio vya formula. Uzito unatofautiana.",
        "Uzito wa formula kwa uwiano huandikwa Mr. Jumlisha uzito wa kiatomiki kwa uwiano wa kila atomu katika formula. Kwa NaOH, Mr = 23 + 16 + 1 = 40. Kwa CO₂, Mr = 12 + 2 × 16 = 44. Namba ndogo iliyo chini ni ya atomu iliyo mbele yake. Kwa hiyo 2 katika CO₂ huongeza oksijeni mara mbili tu.",
        "Mr ni uwiano. Haina kizio. Uzito wa moli ni uzito wa moli moja. Kizio chake ni g/mol. Namba yake ni sawa na Mr. Kiungo ni n = m ÷ M. Hapa n ni moli, m ni uzito kwa gramu na M ni uzito wa moli. Kagua kizio: gramu ÷ gramu kwa moli huacha moli. Kuandika Mr pamoja na kizio huchanganya uwiano na uzito.",
      ],
    },
    {
      heading: "Fanya kazi kwa moli, kisha ubadilishe kurudi kwa kizio kinachoulizwa",
      paragraphs: [
        "Maswali mengi hutoa kiasi kimoja na kuuliza kingine. Badilisha kiasi kilichotolewa kuwa moli kwanza. Kisha tumia kiungo cha kemia. Kisha badilisha jibu kuwa kizio kinachoulizwa. Mfuatano huu hutenganisha hesabu na uwiano.",
        "Chukua 8.0 g ya hidroksidi ya sodiamu. Mr = 40, kwa hiyo M = 40 g/mol. Kisha n = 8.0 ÷ 40 = 0.20 mol. Rudi upande mwingine: m = 0.20 × 40 = 8.0 g. Hatua ya kurudi ni ukaguzi. Lazima irudishe uzito ulio kwenye swali.",
        "Swali la myeyusho hutoa mkusanyiko na ujazo badala ya uzito. Mkusanyiko ni kiasi cha kiyeyushwa katika desimita moja ya ujazo ya myeyusho. Kizio chake ni mol/dm³. Desimita moja ya ujazo ni 1000 cm³. Kwa hiyo gawanya ujazo wa cm³ kwa 1000 kwanza. Kisha tumia n = c × V, na V ikiwa dm³.",
        "Chukua 25.0 cm³ ya hidroksidi ya sodiamu ya 0.100 mol/dm³. V = 25.0 ÷ 1000 = 0.0250 dm³. Kisha n = 0.100 × 0.0250 = 0.00250 mol. Kutumia 25 badala ya 0.0250 kunatoa 2.5 mol. Hiyo ni kubwa mara elfu kwa ujazo mdogo hivyo.",
        "Viungo hivyo hivyo hufanya kazi kurudi nyuma. Kupata mkusanyiko, tumia c = n ÷ V. Kupata ujazo, tumia V = n ÷ c. Andika kizio kwenye kila uingizwaji. Namba inayofaa kwa kizio kimoja inaweza kuwa isiyowezekana kwa kingine.",
      ],
    },
    {
      heading: "Mlinganyo uliosawazishwa hutoa uwiano wa moli",
      paragraphs: [
        "Vizidishi vya mlinganyo uliosawazishwa hutoa uwiano ambao chembe hutendeana. Chukua 2H₂ + O₂ → 2H₂O. Molekuli mbili za hidrojeni hukutana na molekuli moja ya oksijeni. Huunda molekuli mbili za maji. Punguza ukubwa na uwiano ni ule ule. Moli mbili za hidrojeni hutendeana na moli moja ya oksijeni. Huunda moli mbili za maji.",
        "Vizidishi si uzito. Moli mbili za H₂ zina uzito wa karibu 4 g. Moli moja ya O₂ ina uzito wa karibu 32 g. Uwiano wa 4 kwa 32 ni uwiano wa uzito. Si uwiano wa utendanaji. Badilisha kila uzito kuwa moli kwanza.",
        "Kuchoma propana ni mfano kamili. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Uwiano ni moli 1 ya propana kwa moli 5 za oksijeni. Hutoa moli 3 za kaboni dioksidi na moli 4 za maji. Chukua 4.4 g ya propana. Uzito wake wa moli ni 44 g/mol. Kwa hiyo n = 4.4 ÷ 44 = 0.10 mol. Uwiano kisha hutoa 0.40 mol ya maji. Uzito wake ni 0.40 × 18 = 7.2 g.",
        "Uwiano ni wa mlinganyo uliosawazishwa. Si wa sampuli. Uzito tofauti wa propana hubadilisha moli zinazotendeana. Haubadilishi uwiano wa 1:4. Sawazisha mlinganyo kwanza. Mlinganyo usiosawazishwa hautoa uwiano wa kuaminika.",
      ],
    },
    {
      heading: "Kitu kinachokosa kwanza huisha kwanza",
      paragraphs: [
        "Vitu vinavyoitikia mara nyingi haviletwi kwa uwiano kamili. Kimoja huisha kwanza. Kitu hicho ni kitu kinachokosa kwanza (limiting reactant). Hufunga kikomo cha kiasi cha bidhaa. Kitu kingine kiko kwa ziada. Sehemu yake hubaki. Kitu kinachokosa kwanza si kila mara kile chenye uzito mdogo. Si kila mara kile chenye moli chache.",
        "Gawanya kiasi cha kila kiitikiaji kwa kizidishi chake. Kiasi kidogo zaidi cha mgawanyo kinaonyesha kitu kinachokosa kwanza. Chukua 2H₂ + O₂ → 2H₂O na 4.0 mol H₂ na 1.0 mol O₂. Hidrojeni hutoa 4.0 ÷ 2 = 2.0. Oksijeni hutoa 1.0 ÷ 1 = 1.0. Oksijeni ina kiasi kidogo zaidi. Kwa hiyo oksijeni inaweka kikomo cha mmenyuko. Bidhaa ni 2.0 mol ya maji. Kisha 2.0 mol ya hidrojeni inabaki.",
        "Ukaguzi wa haraka kwa maneno unatoa jibu lile lile. Moli mbili za hidrojeni zinahitaji moli moja ya oksijeni. Moli nne za hidrojeni zingehitaji moli mbili za oksijeni. Ipo moja tu. Kwa hiyo oksijeni huisha kwanza. Ukaguzi huo ni rahisi kusema. Ulinganishaji wa kugawanya kwa kizidishi bado hufanya kazi katika kila hali.",
        "Ukiwa na kitu kinachokosa kwanza, tumia kiasi chake pamoja na uwiano. Usijumlishe bidhaa kutoka kwa vitu vyote viwili. Usitumie kiasi cha ziada kana kwamba vyote vimetendeana. Kitu kinachokwisha kwanza huamua bidhaa nyingi zaidi.",
      ],
    },
    {
      heading: "Kagua kizio, ukubwa na hesabu ya kurudi",
      paragraphs: [
        "Ukaguzi tatu hukamata makosa mengi ya moli. Kwanza, kizio. Gramu ÷ uzito wa moli hutoa moli. Mkusanyiko × ujazo kwa dm³ hutoa moli. Moli × uzito wa moli hutoa gramu. Pili, ukubwa. Gramu chache za kiwanja kwa kawaida ni sehemu ya moli. Tatu, kurudi. Zidisha jibu lako kurudi na uone kama thamani ya kuanzia inarudi.",
        "Weka ubadilishaji wa ujazo nje ya uwiano. Kubadilisha 25.0 cm³ kuwa 0.0250 dm³ ni hatua ya kipimo. Kutumia vizidishi ni hatua ya kemia. Mstari mmoja usio na lebo huficha hatua ipi ilikosea.",
        "Zungusha mwishoni tu. Toa kizio anachouliza swali. 0.0025 mol ni wazi. 0.0025 peke yake inaweza kuwa uzito, ujazo au hesabu. Jibu la mkusanyiko linahitaji mol/dm³. Jibu la uzito linahitaji gramu. Jibu la kiasi linahitaji moli.",
        "Mwisho, jiulize kama jibu lina maana ya kikemikali. Mmenyuko hauwezi kutoa bidhaa zaidi ya kile kitu kinachokosa kwanza kinaruhusu. Myeyusho hauwezi kuwa na kiyeyushwa zaidi ya uliyoweka. Uzito hauwezi kutokea kutoka pasipo. Namba na kemia vinapaswa kukubaliana.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "n ni kiasi kwa mol; m ni masi kwa g (gramu); M ni masi ya moli kwa g/mol; Mᵣ ni masi ya formula, bila kipimo. Inasema kwamba n = m ÷ M: moli ni masi iliyogawanywa kwa masi ya moli.",
      notation: "n = m ÷ M        m = n × M        M kwa g/mol        Mᵣ haina kizio",
      caption:
        "Kwa hidroksidi ya sodiamu, Mᵣ = 23 + 16 + 1 = 40, kwa hiyo M = 40 g/mol. Kisha 8.0 g ÷ 40 g/mol = 0.20 mol. Kurudi: 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "c ni mkusanyiko kwa mol/dm³; n ni kiasi kwa mol; V ni ujazo kwa dm³, yaani desimita mchemraba. Inasema kwamba c = n ÷ V, kwa hiyo mkusanyiko ni moli iliyogawanywa kwa ujazo.",
      notation: "c = n ÷ V        n = c × V        V kwa dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25.0 cm³ = 0.0250 dm³. Kwa hiyo 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol. Kutumia 25 dm³ kungekuwa kubwa mara elfu.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo; C₃H₈ ni propana na O₂ ni oksijeni. Inasema kwamba propana moja huitikia na oksijeni tano, na uwiano wa moli ni 1:5:3:4.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       moli 1 : moli 5 : moli 3 : moli 4",
      caption:
        "4.4 g ya propana ni 0.10 mol, kwa sababu masi ya formula yake ni 44. Kwa hiyo masi ya moli ni 44 g/mol. Uwiano wa 1 : 4 hutoa 0.40 mol ya maji, ambayo ni 7.2 g.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo; H₂O ni maji na CO₂ ni kaboni dioksidi. Inaonyesha kwamba moli moja ya dutu yoyote ina vizio 6.02 × 10²³ (kipeo cha 10), na uzito wake hutofautiana kwa sababu ya muundo wake.",
      notation:
        "moli 1 H₂O = vizio 6.02 × 10²³ vya formula ≈ 18 g   ·   moli 1 CO₂ = vizio 6.02 × 10²³ vya formula ≈ 44 g",
      caption:
        "Hesabu ni ile ile. Uzito wa kila chembe si ule. Kwa hiyo moli huunganisha hesabu ya chembe na uzito unaoweza kupimwa. Si uzito usiobadilika wenyewe.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "H na O ni hidrojeni na oksijeni, bila kipimo; 2H₂ + O₂ → 2H₂O ni mlinganyo wa kuunda maji. Inaonyesha kwamba 4.0 mol za H₂ huitikia na 1.0 mol ya O₂ kutoa 2.0 mol za H₂O, na O₂ ndiyo inayokosa kwanza.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4.0 mol H₂ ÷ 2 = 2.0   ·   1.0 mol O₂ ÷ 1 = 1.0   ·   O₂ inakosa kwanza   ·   moli 2.0 H₂O huundwa",
      caption:
        "Oksijeni huisha kwanza. Kwa hiyo bidhaa inasimama kwenye 2.0 mol, ingawa hidrojeni bado ipo. Moli 2.0 za hidrojeni zilizobaki ni ziada.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Tafuta idadi ya moli katika 8.0 g ya hidroksidi ya sodiamu, NaOH. Tumia Na = 23, O = 16 na H = 1. Kisha tafuta uzito wa 0.20 mol ya NaOH.",
      steps: [
        {
          move:
            "Jumlisha kila atomu katika formula kupata uzito wa formula kwa uwiano.",
          why:
            "NaOH ina sodiamu moja, oksijeni moja na hidrojeni moja. Kwa hiyo 23 + 16 + 1 = 40. Uzito wa formula kwa uwiano ni 40, bila kizio. Uzito wa moli ni 40 g/mol. Huo ni uzito wa moli moja.",
        },
        {
          move:
            "Gawanya uzito kwa uzito wa moli. Hapa n = m ÷ M = 8.0 ÷ 40.",
          why:
            "Kagua kizio: gramu ÷ gramu kwa moli = moli. Kugawanya kwa uzito wa moli hugeuza uzito kuwa hesabu ya chembe. Unaweza kupima uzito huo kwenye mizani.",
        },
        {
          move:
            "Unapata n = 0.20 mol. Kisha geuza hatua kwa sehemu ya pili.",
          why:
            "0.20 × 40 = 8.0 g. Kurudisha uzito wa kuanzia kunaonyesha mgawanyo na uzito wa moli vinakubaliana.",
        },
      ],
      answer:
        "Mr(NaOH) = 23 + 16 + 1 = 40. Kwa hiyo M = 40 g/mol. 8.0 g ÷ 40 g/mol = 0.20 mol. Uzito wa 0.20 mol ni 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "w2",
      prompt:
        "Myeyusho una mkusanyiko wa 0.100 mol/dm³. Tafuta kiasi cha kiyeyushwa katika 25.0 cm³ ya myeyusho.",
      steps: [
        {
          move:
            "Badilisha ujazo kutoka sentimita za ujazo kuwa desimita za ujazo.",
          why:
            "Mkusanyiko uko kwa mol/dm³. Kwa hiyo ujazo lazima uwe dm³. dm³ moja ni 1000 cm³. Kwa hiyo 25.0 cm³ = 0.0250 dm³.",
        },
        {
          move:
            "Zidisha mkusanyiko kwa ujazo: n = c × V.",
          why:
            "0.100 mol/dm³ × 0.0250 dm³ hutoa 0.00250 mol. Vizio vya dm³ vinaghairi. Moli hubaki.",
        },
        {
          move:
            "Kagua ukubwa na hesabu ya kurudi.",
          why:
            "Ujazo mdogo wa myeyusho hafifu unapaswa kuwa na kiasi kidogo. Gawanya 0.00250 kwa 0.0250 kupata 0.100 mol/dm³. Huo ni mkusanyiko ulioanza nao.",
        },
      ],
      answer:
        "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "Mlinganyo ni 2H₂ + O₂ → 2H₂O. Unachanganya 4.0 mol ya hidrojeni na 1.0 mol ya oksijeni. Tafuta kitu kinachokosa kwanza. Hesabu maji mengi zaidi yanayoundwa. Hidrojeni ngapi imebaki?",
      steps: [
        {
          move:
            "Gawanya kiasi cha kila kiitikiaji kwa kizidishi chake.",
          why:
            "Hidrojeni: 4.0 ÷ 2 = 2.0. Oksijeni: 1.0 ÷ 1 = 1.0. Kiasi kidogo zaidi cha mgawanyo kinaonyesha kiitikiaji kinachokwisha kwanza. Hicho ni oksijeni.",
        },
        {
          move:
            "Tumia kiasi cha kinachokosa kwanza pamoja na uwiano wa bidhaa.",
          why:
            "Moli moja ya O₂ hutoa moli mbili za H₂O. Kwa hiyo 1.0 mol ya O₂ hutoa 2.0 mol ya H₂O. Oksijeni hufunga kikomo cha bidhaa, si kiasi kikubwa cha hidrojeni.",
        },
        {
          move:
            "Toa hidrojeni iliyotendeana kutoka hidrojeni iliyotolewa.",
          why:
            "Moli mbili za H₂ hutendeana na moli moja ya O₂. Kwa hiyo 2.0 mol ya H₂ imetumika. Kutoka 4.0 mol, hiyo inaacha 2.0 mol ya hidrojeni kama ziada.",
        },
      ],
      answer:
        "Oksijeni inakosa kwanza, kwa sababu 1.0 ÷ 1 ni ndogo kuliko 4.0 ÷ 2. Mmenyuko hutoa 2.0 mol ya maji. Moli 2.0 za hidrojeni zimebaki bila kutendeana.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Moli ni uzito, kwa hiyo moli moja ya kila dutu ina uzito sawa.",
      whyItFails:
        "Moli ni hesabu ya chembe 6.02 × 10²³. Si uzito usiobadilika. Moli moja ya kaboni-12 ni 12 g. Moli moja ya maji ni karibu 18 g. Chembe zake zina uzito tofauti. Hesabu ni ile ile. Uzito wa kila chembe si ule.",
      correction:
        "Tenganisha hesabu na uzito. Moli moja kila mara ina idadi ya Avogadro ya chembe. Uzito wake kwa gramu ni sawa na uzito wa formula kwa uwiano wa dutu hiyo.",
      contrast: {
        wrong:
          "moli moja ya dutu yoyote ina uzito sawa kwa sababu moli ni uzito",
        right:
          "moli moja ina idadi sawa ya chembe, lakini uzito wake ni sawa na uzito wa formula kwa uwiano wa dutu hiyo kwa gramu",
      },
    },
    {
      id: "m2",
      belief:
        "Vizidishi katika mlinganyo uliosawazishwa vinaweza kutumika moja kwa moja kama uwiano wa uzito.",
      whyItFails:
        "Vizidishi huhesabu chembe, si gramu. Moli mbili za hidrojeni ni karibu 4 g. Moli moja ya oksijeni ni karibu 32 g. Kwa hiyo uwiano wa uzito si 2 kwa 1. Kutumia uzito kama vizidishi kunatoa bidhaa isiyo sahihi.",
      correction:
        "Badilisha kila uzito kuwa moli kwanza. Tumia uwiano wa vizidishi kwa kiasi. Kisha badilisha bidhaa kurudi kwa kizio kinachoulizwa.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O inamaanisha 2 g ya hidrojeni hutendeana na 1 g ya oksijeni",
        right:
          "mlinganyo unamaanisha moli 2 za hidrojeni hutendeana na moli 1 ya oksijeni; badilisha gramu kuwa moli kabla ya kutumia uwiano huo",
      },
    },
    {
      id: "m3",
      belief:
        "Kitu kinachokosa kwanza ni kile chenye uzito mdogo. Au ni kile chenye moli chache.",
      whyItFails:
        "Kitu kinachokosa kwanza huisha kwanza. Huisha kwa uwiano ambao mlinganyo unahitaji. Kiitikiaji chenye kiasi kidogo kinaweza bado kuwa kwa ziada. Hilo hutokea wakati mlinganyo unahitaji kidogo sana cha hicho. Kulinganisha kiasi ghafi kunaweza kutaja kiitikiaji kisicho sahihi.",
      correction:
        "Gawanya kiasi cha kila kimoja kwa kizidishi chake. Linganisha kiasi cha mgawanyo. Kiasi kidogo zaidi ni kitu kinachokosa kwanza. Tumia kiasi chake kuhesabu bidhaa.",
      contrast: {
        wrong:
          "oksijeni inakosa kwanza kwa sababu moli 1 ni namba ndogo kuliko moli 4 za hidrojeni",
        right:
          "oksijeni inakosa kwanza kwa sababu 1.0 ÷ 1 ni ndogo kuliko 4.0 ÷ 2 vizidishi vikiwemo",
      },
    },
    {
      id: "m4",
      belief:
        "Ujazo wa sentimita za ujazo unaweza kuwekwa moja kwa moja kwenye n = c × V.",
      whyItFails:
        "Mkusanyiko ni kiasi kwa desimita ya ujazo. Si kwa sentimita ya ujazo. Kuweka 25.0 cm³ kama 25 dm³ hufanya jibu kuwa kubwa mara 1000. Hesabu ni sahihi tu wakati vizio vinalingana.",
      correction:
        "Badilisha ujazo kuwa dm³ kwanza. Gawanya sentimita za ujazo kwa 1000. Kisha zidisha kwa mkusanyiko wa mol/dm³. Kizio cha ujazo kinaghairi.",
      contrast: {
        wrong:
          "25.0 cm³ ya 0.100 mol/dm³ ina 0.100 × 25 = 2.5 mol",
        right:
          "25.0 cm³ = 0.0250 dm³, kwa hiyo kiasi ni 0.100 × 0.0250 = 0.00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Hesabu uzito wa formula kwa uwiano wa kalisi kabonati, CaCO₃. Tumia Ca = 40, C = 12 na O = 16. Kisha hesabu kiasi kwa moli katika 10.0 g ya CaCO₃.",
      hint:
        "Jumlisha kalisi moja, kaboni moja na oksijeni tatu. Kisha gawanya uzito kwa jumla.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, kwa hiyo M = 100 g/mol. n = 10.0 ÷ 100 = 0.10 mol.",
      feedback: {
        correct:
          "Sahihi. Oksijeni tatu zinachangia 48, kwa hiyo uzito wa moli ni 100 g/mol na 10.0 g ni 0.10 mol.",
        incorrect:
          "Kagua namba ndogo ya oksijeni: CaCO₃ ina atomu tatu za oksijeni, zinazochangia 3 × 16 = 48. Uzito wa moli ni 40 + 12 + 48 = 100 g/mol, kwa hiyo gawanya 10.0 kwa 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "Myeyusho una 0.0500 mol ya kiyeyushwa katika 250 cm³ ya myeyusho. Hesabu mkusanyiko wake kwa mol/dm³.",
      hint:
        "Badilisha 250 cm³ kuwa dm³ kabla ya kugawanya kiasi kwa ujazo.",
      answer:
        "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
      feedback: {
        correct:
          "Sahihi. Ujazo ni 0.250 dm³, na kugawanya 0.0500 mol kwa huo kunatoa 0.200 mol/dm³.",
        incorrect:
          "Usigawanye kwa 250. Badilisha ujazo kwanza: 250 cm³ = 0.250 dm³, kisha gawanya 0.0500 kwa 0.250.",
      },
    },
    {
      id: "p3",
      prompt:
        "Kwa C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0.10 mol ya propana huchoma kabisa. Hesabu kiasi cha kaboni dioksidi kinachoundwa na uzito wake. Tumia M(CO₂) = 44 g/mol.",
      hint:
        "Kizidishi cha CO₂ ni 3, wakati kizidishi cha propana ni 1. Tumia uwiano huo kabla ya kubadilisha kuwa uzito.",
      answer:
        "Uwiano wa propana kwa kaboni dioksidi ni 1:3, kwa hiyo 0.10 mol ya propana hutoa 0.30 mol ya CO₂. Uzito wake ni 0.30 mol × 44 g/mol = 13.2 g.",
      feedback: {
        correct:
          "Sahihi. Zidisha kwa 3 kwa uwiano wa moli, kisha kwa 44 kwa uzito.",
        incorrect:
          "Mlinganyo hutoa moli tatu za CO₂ kwa kila moli moja ya propana. Tumia 0.10 × 3 = 0.30 mol, kisha zidisha kwa 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Tafuta kiasi kwa moli katika 5.0 g ya kalisi kabonati, CaCO₃. Tumia M = 100 g/mol.",
      modelAnswer: "0.050 mol",
      marking: [
        "Hutumia n = uzito ÷ uzito wa moli.",
        "Huweka 5.0 g na 100 g/mol; kizio g/mol ni cha uzito wa moli M.",
        "Hutoa 0.050 mol pamoja na kizio.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Tafuta kiasi cha kiyeyushwa katika 40.0 cm³ ya myeyusho wa 0.250 mol/dm³. Toa jibu kwa moli na uonyeshe ubadilishaji wa ujazo.",
      modelAnswer: "0.0100 mol",
      marking: [
        "Hubadilisha 40.0 cm³ kuwa 0.0400 dm³ kwa kugawanya kwa 1,000.",
        "Hutumia n = c × V = 0.250 × 0.0400.",
        "Hutoa 0.0100 mol pamoja na kizio.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Mlinganyo ni 2H₂ + O₂ → 2H₂O. Unachanganya 4.0 mol ya hidrojeni na 1.0 mol ya oksijeni. Tafuta kitu kinachokosa kwanza. Hesabu maji mengi zaidi yanayoundwa. Sema kwa nini kiitikiaji kingine kiko kwa ziada.",
      modelAnswer:
        "Gawanya kiasi cha kila kimoja kwa kizidishi chake. Hidrojeni hutoa 4.0 ÷ 2 = 2.0. Oksijeni hutoa 1.0 ÷ 1 = 1.0. Oksijeni ina kiasi kidogo zaidi cha mgawanyo. Kwa hiyo oksijeni inakosa kwanza. Moli moja ya oksijeni hutoa moli mbili za maji. Kwa hiyo 2.0 mol ya maji huundwa. Moli mbili za hidrojeni hutendeana na moli hiyo moja ya oksijeni. Hiyo inaacha 2.0 mol ya hidrojeni kati ya 4.0 mol za awali bila kutumika. Hidrojeni iko kwa ziada. Zaidi yake ilitolewa kuliko oksijeni inaweza kutumia.",
      marking: [
        "Hugawanya kiasi cha kila kiitikiaji kwa kizidishi chake.",
        "Hutambua oksijeni kama kitu kinachokosa kwanza.",
        "Hutumia uwiano wa 1:2 wa oksijeni kwa maji kupata 2.0 mol ya maji.",
        "Hueleza kwamba 2.0 mol ya hidrojeni imebaki kwa sababu kiasi hicho tu kilitendeana.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12.0 g ya magnesiamu hutendeana kabisa na asidi hidrokloriki ya ziada: Mg + 2HCl → MgCl₂ + H₂. Tafuta uzito wa hidrojeni inayoundwa. Tumia M(Mg) = 24 g/mol na M(H₂) = 2 g/mol.",
      modelAnswer:
        "Kiasi cha magnesiamu ni n = m ÷ M = 12.0 g ÷ 24 g/mol = 0.50 mol. Mlinganyo hutoa moli moja ya H₂ kwa kila moli ya Mg. Kwa hiyo 0.50 mol ya H₂ huundwa. Uzito wake ni m = n × M = 0.50 mol × 2 g/mol = 1.0 g. Asidi iko kwa ziada. Kwa hiyo magnesiamu ni kitu kinachokosa kwanza.",
      marking: [
        "Hubadilisha 12.0 g ya Mg kuwa 0.50 mol kwa kutumia uzito wake wa moli.",
        "Hutumia uwiano wa moli 1:1 wa Mg kwa H₂ kupata 0.50 mol ya H₂.",
        "Hubadilisha 0.50 mol ya H₂ kuwa 1.0 g kwa kutumia M(H₂) = 2 g/mol.",
        "Hutambua magnesiamu kama inayokosa kwanza kwa sababu asidi iko kwa ziada.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt: "Uzito wa 0.25 mol ya kaboni dioksidi, CO₂, ni upi? Tumia M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Hutumia m = n × M.",
        "Huweka 0.25 mol na 44 g/mol kupata 11 g pamoja na kizio.",
      ],
      check: { accepted: ["11 g", "11g", "11", "eleven grams", "gramu kumi na moja"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mwanafunzi ana 10.0 g ya kalisi kabonati, CaCO₃, na asidi hidrokloriki ya ziada. Mmenyuko ni CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Hesabu uzito wa kaboni dioksidi inayoweza kuzalishwa. Tumia M(CaCO₃) = 100 g/mol na M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "Somo lilitumia kuchoma propana kuunganisha uzito, moli na uwiano wa mlinganyo uliosawazishwa. Hapa mwanafunzi lazima atumie mnyororo huo huo kwenye mmenyuko tofauti wenye uwiano wa gesi 1:1 na kiitikiaji cha ziada, badala ya kurudia namba za propana.",
      answer:
        "10.0 g ya CaCO₃ ni 10.0 ÷ 100 = 0.10 mol. Mlinganyo hutoa moli moja ya CO₂ kwa kila moli ya CaCO₃, kwa hiyo 0.10 mol ya CO₂ huundwa. Uzito wake ni 0.10 × 44 = 4.4 g. Asidi iko kwa ziada, kwa hiyo haiweki kikomo cha bidhaa; kalisi kabonati ni kitu kinachokosa kwanza.",
      marking: [
        "Huhesabu kiasi cha CaCO₃ kama 0.10 mol.",
        "Hutumia uwiano wa moli 1:1 kupata 0.10 mol ya CO₂.",
        "Hubadilisha 0.10 mol ya CO₂ kuwa 4.4 g.",
        "Hutambua CaCO₃ kama inayokosa kwanza kwa sababu asidi iko kwa ziada.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Sema moli ni nini na eleza kwa nini moli moja ya maji na moli moja ya kaboni dioksidi zina uzito tofauti.",
      answer:
        "Moli ni chembe 6.02 × 10²³. Moli moja ya maji ina uzito wa karibu 18 g na moli moja ya kaboni dioksidi ina uzito wa 44 g kwa sababu chembe zake zina uzito wa formula kwa uwiano tofauti, ingawa idadi ya chembe ni ile ile.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Hesabu kiasi cha kiyeyushwa katika 50.0 cm³ ya myeyusho wa 0.200 mol/dm³.",
      answer:
        "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Kwa N₂ + 3H₂ → 2NH₃, 2.0 mol ya nitrojeni imechanganywa na 3.0 mol ya hidrojeni. Tambua kitu kinachokosa kwanza na uhesabu kiasi cha amonia kinachoundwa.",
      answer:
        "Nitrojeni: 2.0 ÷ 1 = 2.0. Hidrojeni: 3.0 ÷ 3 = 1.0. Hidrojeni inakosa kwanza. Mlinganyo hutoa moli mbili za amonia kwa kila moli tatu za hidrojeni, kwa hiyo 3.0 mol ya hidrojeni hutoa 2.0 mol ya amonia.",
      when: "month-later",
    },
  ],

  summary: [
    "Moli ni chembe 6.02 × 10²³. Moli moja ina uzito kwa gramu sawa na uzito wa formula kwa uwiano. Uzito huo ni uzito wa moli, kwa g/mol.",
    "Badilisha uzito kuwa moli kwa n = m ÷ M. Badilisha ujazo kuwa dm³ kabla ya kutumia n = c × V.",
    "Vizidishi vya mlinganyo uliosawazishwa hutoa uwiano wa moli. Havitoi uwiano wa uzito. Badilisha kila uzito kuwa moli kwanza.",
    "Kitu kinachokosa kwanza kina kiasi kidogo zaidi kikigawanywa kwa kizidishi chake. Hufunga kikomo cha bidhaa. Kiitikiaji kingine kiko kwa ziada.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila formula husomwa pamoja na vizio vyake, na kila uingizwaji hufuatwa na ukaguzi wa kizio kwa maneno: gramu zilizogawanywa kwa gramu kwa moli hutoa moli.",
    },
    {
      need: "colour-vision",
      alternative:
        "Kitu kinachokosa kwanza hutambuliwa kwa kiasi cha namba cha mgawanyo na neno kinachokosa kwanza, si kwa rangi. Kiitikiaji cha ziada kinaandikwa kwa maandishi na kiasi chake kilichobaki hutajwa.",
    },
    {
      need: "dyslexia",
      alternative:
        "Hesabu hufuata mpangilio maalum wa mistari minne: formula, uingizwaji, hesabu, jibu pamoja na kizio. Mpangilio huo huo hutumika katika mifano yote iliyofanyiwa na tathmini.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote huandikwa. Hakuna mlinganyo unaohitaji kuvutwa au kusawazishwa kwa kusogeza vipande, na jibu la moli linaweza kuandikwa kwa tarakimu za kawaida kama 0.0025.",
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
        "Maelezo yote, hesabu, mazoezi, tathmini na uhamishaji wa kalisi kabonati ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui ya kemia ya GCSE yaliyochapishwa kwa kemia ya kiasi na moli.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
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
