import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored namba za mizizi lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, namba: namba za mizizi, kurahisisha mizizi ya mraba, kujumlisha na kuzidisha namba za mizizi, na kuondoa mzizi kwenye asili",
    level: "Hatua muhimu 4 hadi GCSE ya Juu",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa. Maelezo yote, mifano, mazoezi, tathmini na uhamisho wa eneo halisi ni ya asili. Hakuna maandishi ya muhtasari, kitabu au mtihani yanayonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sema namba ya mzizi ni nini. Sema kwa nini mzizi halisi unaweza kuwa na faida zaidi kuliko makadirio ya desimali.",
      evidence:
        "Mwanafunzi husema kwamba √2 ni isiyo ya kawaida, kwamba 1.414 ni makadirio tu, na kwamba kupiga 1.414 mara mbili hakurudishi 2 hasa.",
    },
    {
      statement:
        "Rahisisha mzizi wa mraba. Toa kigawo kikubwa cha mraba, ukitumia kanuni ya zao la mizizi.",
      evidence:
        "Mwanafunzi hurahisisha √72 kuwa 6√2 kwa kuandika 72 kama 36 × 2 na kutumia √36 = 6, na hurahisisha √50 kuwa 5√2.",
    },
    {
      statement:
        "Jumlisha au zidisha namba za mizizi tu wakati kanuni inaruhusu. Kusanya namba za mizizi zinazofanana.",
      evidence:
        "Mwanafunzi hurahisisha √18 + √8 kuwa 5√2, huku akikataa √2 + √3 = √5 na kueleza kwa nini jumla haiwezi kuunganishwa.",
    },
    {
      statement:
        "Ondoa mzizi kwenye asili. Tumia jozi ya mabano yenye ishara tofauti katikati wakati asili ina mihula miwili.",
      evidence:
        "Mwanafunzi huondoa mzizi kwenye 6/√3 kupata 2√3 na kwenye 1/(3 + √2) kupata (3 − √2)/7, akionyesha kizidishi kinachofanya asili kuwa namba ya kawaida.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "Kupiga namba mara mbili kunamaanisha nini? Mzizi wa mraba wa 49 ni upi?",
        answer:
          "Kupiga mara mbili kunamaanisha kuzidisha namba kwa yenyewe. Saba mara mbili ni 49. Mzizi wa mraba wa 49 ni 7, kwa sababu 7 × 7 = 49. Mzizi wa mraba huuliza ni namba ipi iliyopigwa mara mbili kutoa thamani hii.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "36 × 2 ni nini? Kwa nini ni muhimu kugawanya 72 kuwa vigawo hivyo viwili?",
        answer:
          "36 × 2 = 72. Kigawo 36 ni mraba kamili. Mzizi wake wa mraba ni namba nzima. Kugawanya namba kuwa kigawo cha mraba na kilichobaki hurahisisha mzizi.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "Tofauti kati ya 2√5 na √10 ni nini?",
        answer:
          "2√5 inamaanisha nakala mbili za mzizi wa mraba wa tano. √10 ni mzizi wa mraba wa kumi. Ni namba tofauti. 2√5 ni takriban 4.47 na √10 ni takriban 3.16. Namba iliyo nje ya mzizi huuzidisha. Huiijumlishi na namba iliyo ndani.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "Mraba una eneo la mita za mraba 2. Ubavu wake ni mzizi wa mraba wa mita 2. Hakuna sehemu inayoandika urefu huo hasa. Desimali 1.414 huendelea milele na haijirudii. Tuseme mjenzi anakadiria ubavu kuwa 1.4. Eneo linakuwa mita za mraba 1.96. Kosa hukua urefu kama huo unapozidishwa kadhaa. Weka ubavu kama √2 na uhusiano unakuwa halisi. Namba ya mzizi ni namba yenyewe, iliyoandikwa ili ibaki halisi.",
    why:
      "Namba za mizizi huonekana kila hesabu inapofuta mraba. Hilo hutokea katika Pythagoras, fomula ya semi ya mraba, trigonometri na maeneo halisi. Kukadiria mapema hubadilisha kufutana halisi kuwa kosa dogo. Pia huficha muundo wa jibu. Kurahisisha hufanya namba za mizizi zilinganishwe. √50 na 5√2 ni namba moja. Kuona hilo hukusaidia kujumlisha au kufuta mihula kwa usahihi. Kanuni si aljebra tofauti. Zinatoka kwa kupiga mara mbili na kwa kanuni ya zao.",
  },

  explanation: [
    {
      heading: "Mzizi halisi ni namba, si desimali",
      paragraphs: [
        "Mzizi wa mraba wa namba ni thamani inayoitoa namba hiyo ikipigwa mara mbili. Tisa ni tatu iliyopigwa mara mbili, kwa hiyo mzizi wa mraba wa 9 ni 3. Mzizi wa mraba wa 2 ni namba chanya inayopigwa mara mbili kutoa 2. Hakuna sehemu inayopigwa mara mbili kutoa 2 hasa. Namba kama hiyo huitwa isiyo ya kawaida. Desimali yake haikomi kamwe na haijirudii. Kwa hiyo √2 huhifadhi thamani halisi. Thamani halisi ni namba yenyewe, si nakala iliyokadiriwa. Desimali 1.414 huhifadhi nafasi nne tu. Hiyo ni makadirio. Iko karibu, lakini si namba hiyo hiyo. Mzizi ulioachwa katika namna ya alama ya mzizi huitwa namba ya mzizi. Namba ya mzizi huhifadhi thamani halisi.",
        "Piga ubavu mara mbili kuona kwa nini hii ni muhimu. Ubavu wa √2 hutoa eneo la 2 hasa. Kadiria ubavu kuwa 1.414 na eneo linakuwa 1.999396. Jibu linapaswa kuwa namba nzima. Sasa ni ndogo kidogo. Pengo dogo linaweza kukua. Zidisha urefu kadhaa yaliyokadiriwa na mapengo pia yanazidishwa. Hifadhi namna halisi badala yake. Kadiria mara moja, mwishoni. Kisha unachagua mahali kadirio litokee.",
        "Namba ya mzizi inaweza kurahisishwa bila kukadiriwa. 72 ni 36 × 2, na √36 ni 6. Kwa hiyo √72 = 6√2. Thamani haijabadilika. Namna ya kuiandika tu imebadilika. Namna rahisi huonyesha muundo. Pia hurahisisha namba mbili za mizizi kulinganishwa.",
      ],
    },
    {
      heading: "Kanuni ya zao hutoa kigawo cha mraba nje",
      paragraphs: [
        "Kanuni ya zao inasema √(a × b) = √a × √b. Hufanya kazi wakati a na b ni sifuri au zaidi. Kanuni si ubashiri. Piga upande wa kulia mara mbili kuiona. √a × √b × √a × √b hutoa a × b. Pande zote mbili ni sifuri au zaidi. Mraba ule ule unamaanisha namba hiyo hiyo. Kwa hiyo kanuni ni kweli. Hii ndiyo namna kigawo cha mraba hutoka kwenye mzizi. Namba ya mraba, pia huitwa mraba kamili, ni namba nzima iliyozidishwa kwa yenyewe.",
        "Kwa √72, tafuta kigawo kikubwa cha mraba. Vigawo vya namba ni namba nzima zinazozidishana kutoa namba hiyo. 36 na 2 ni vigawo, na 36 ni mraba. Kwa hiyo √72 = √36 × √2 = 6√2. Kuchagua 9 × 8 hutoa 3√8. Hiyo ni sahihi lakini haijakamilika, kwa sababu 8 bado ina mraba 4. Kigawo kikubwa cha mraba hutoa namna rahisi zaidi. Kagua daima kwamba hakuna kigawo cha mraba kilichobaki.",
        "Kanuni pia hufanya kazi kwa mwelekeo mwingine, kwa kuzidisha. √3 × √12 = √36 = 6. √5 × √5 = 5, kwa sababu mizizi miwili sawa hutengeneza namba yenyewe. Namba iliyo mbele huzidisha yenyewe. Namba iliyo mbele huitwa kizidishi. 2√3 × 4√5 = 8√15. Vizidishi vinazidishana pamoja. Namba zilizo ndani ya mizizi zinazidishana pamoja. Hazibadilishani nafasi.",
      ],
    },
    {
      heading: "Ni namba za mizizi zinazofanana tu zinaweza kujumlishwa",
      paragraphs: [
        "Kujumlisha hufanya kazi kama kukusanya mihula inayofanana. 3√2 + 4√2 = 7√2, kwa sababu kuna nakala saba za namba ya mzizi moja. √2 + √3 ni tofauti. Mizizi miwili ni namba tofauti. Jumla yao si mzizi wa jumla. Kagua kwa desimali. √2 + √3 ni takriban 3.146. √5 ni takriban 2.236. Hizi mbili ziko mbali sana, kwa hiyo kanuni inashindikana. Namba za mizizi zenye namba sawa chini ya mzizi ni namba za mizizi zinazofanana.",
        "Namba mbili za mizizi zinazoonekana tofauti zinaweza kuwa namba za mizizi zinazofanana. √18 = 3√2 na √8 = 2√2. Kwa hiyo √18 + √8 = 5√2. Rahisisha kila mzizi kwanza, kila mara. Namba ya mzizi inayoshirikiwa inaweza kujificha ndani ya namba kubwa. Mabadiliko ya kizidishi hayabadilishi namba ya mzizi. Namba iliyo chini ya mzizi tu ndiyo inayoibadilisha.",
        "√2 + √8 inaweza kurahisishwa, kwa sababu muhula wa pili una √2. √2 + √3 haiwezi. Kigezo ni sehemu iliyo chini ya mzizi, baada ya kila kigawo cha mraba kutolewa. Sehemu hizo zikilingana, kusanya vizidishi. Zisipolingana, acha jumla kama ilivyo. Jumla halisi isiyounganishwa ni jibu lililokamilika. Si kosa.",
      ],
    },
    {
      heading: "Kuondoa mzizi kwenye asili huhifadhi thamani",
      paragraphs: [
        "Mzizi kwenye chini ya sehemu unaruhusiwa. Namba ya chini ya sehemu huitwa asili. Sehemu kama hizo ni ngumu kulinganisha au kujumlisha. Kuondoa mzizi kwenye asili ni kuiandika upya na namba nzima chini. Zidisha juu na chini kwa kitu kile kile. Hiyo ni kuzidisha kwa 1, kwa hiyo thamani inabaki ile ile. Kwa 6/√3, zidisha zote kwa √3. Juu inakuwa 6√3 na chini inakuwa 3. Jibu ni 2√3.",
        "Asili kama 3 + √2 inahitaji kizidishi tofauti. √2 peke yake haitaondoa, kwa sababu asili ni jumla. Jozi ya mabano yenye ishara tofauti katikati ni mihula hiyo hiyo miwili na ishara ya kati imebadilishwa. Hapa ni 3 − √2. Zidisha hizi mbili: 9 − 2 = 7, namba nzima. Mihula ya kuvuka inafutana. Hiyo ni tofauti ya miraba miwili. Mfumo ni (a + b)(a − b) = a² − b². Mihula miwili ya mraba inabaki, na mihula ya kuvuka inaondoka. Zidisha juu kwa jozi ya mabano hiyo hiyo. Kwa hiyo 1/(3 + √2) = (3 − √2)/7.",
        "Pata jozi ya mabano kwa kubadilisha ishara kati ya mihula. Usibadilishe ishara ya asili yote. Kwa 5 − √3 jozi ya mabano ni 5 + √3. Zao lao ni 25 − 3 = 22. Ishara isiyo sahihi huacha namba ya mzizi kwenye asili. Pia mara nyingi hubadilisha thamani. Kagua kwa desimali kabla na baada. Kuondoa mzizi kwa usahihi hutoa desimali ile ile, katika namna mpya.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Kutoa kigawo cha mraba kutoka kwenye mzizi wa pili hurahisisha namba ya mzizi. Inasema kwamba √72 = √(36 × 2) = 6√2 kwa sababu 36 ni mraba kamili na mzizi wa pili wake ni 6.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "Kigawo 36 ni mraba kamili. Mzizi wake ni namba nzima 6. Kigawo 2 hakina kigawo cha mraba isipokuwa 1. Kwa hiyo 6√2 imerahisishwa kikamilifu.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Kwa mzizi wa pili, mizizi yenye namba ile ile hujumlishwa kwa kukusanya vizidishi; zisizofanana hazijumlishwi. Kanuni inasema √18 + √8 = 3√2 + 2√2 = 5√2, na √2 + √3 haibadiliki kwa sababu 2 na 3 ni tofauti.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 haiwezi kuunganishwa",
      caption:
        "Jumla ya kwanza ina nakala tano za namba ya mzizi moja. Ya pili ina namba mbili za mizizi tofauti. Jumla yao si mzizi wa jumla.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "Kuzidisha juu na chini kwa (3 − √2) huondoa mzizi wa pili kwenye asili. Inasema kwamba 1/(3 + √2) = (3 − √2)/7 kwa sababu (3 + √2)(3 − √2) = 9 − 2 = 7.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "Asili inakuwa 7, kwa sababu mihula ya namba ya mzizi inafutana. Juu pia hubadilika. Thamani ya sehemu haibadiliki, kwa sababu ilizidishwa kwa 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Kupiga mraba jumla ya namba ya mzizi hutoa muhula wa kuvuka 2√6. Inaonyesha kwamba (√2 + √3)² = 5 + 2√6 ≈ 9.899, ambapo mzizi wa pili wa 2 na wa 3 ni tofauti, kwa hiyo si sawa na √5.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9.899   ·   (√5)² = 5",
      caption:
        "Mraba wa √2 + √3 uko juu zaidi ya 5. Kwa hiyo √2 + √3 si √5. Muhula wa kuvuka 2√6 ndiyo sababu.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Rahisisha √72.",
      steps: [
        {
          move: "Tafuta kigawo kikubwa cha mraba cha 72. 36 × 2 = 72, na 36 ni mraba.",
          why:
            "Kigawo cha mraba hubadilisha sehemu ya mzizi kuwa namba nzima. Kikubwa hutoa jibu rahisi zaidi.",
        },
        {
          move: "Tumia kanuni ya zao. √72 = √36 × √2.",
          why:
            "Mzizi wa zao ni zao la mizizi. Kwa hiyo kigawo cha mraba kinaweza kutoka kwenye mzizi.",
        },
        {
          move: "√36 ni 6, kwa hiyo jibu ni 6√2.",
          why:
            "Sita ni halisi. Mzizi wa 2 unabaki, kwa sababu 2 haina kigawo cha mraba.",
        },
        {
          move: "Kagua kwamba 2 haina kigawo cha mraba juu ya 1. Kisha 6√2 imerahisishwa kikamilifu.",
          why:
            "Kigawo cha mraba kilichoachwa ndani kingemaanisha kazi zaidi. Ukaguzi huonyesha namna imekamilika.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Rahisisha √18 + √8.",
      steps: [
        {
          move: "Rahisisha kila mzizi. √18 = √(9 × 2) = 3√2, na √8 = √(4 × 2) = 2√2.",
          why:
            "Kurahisisha kwanza huonyesha namba ya mzizi inayoshirikiwa. Bila hiyo mihula miwili inaonekana isiyofanana.",
        },
        {
          move: "Mihula yote miwili ina √2. Kusanya vizidishi: 3 + 2 = 5, kwa hiyo jumla ni 5√2.",
          why:
            "Kizidishi huhesabu nakala za namba ya mzizi moja. Hii ni sawa na kukusanya mihula inayofanana.",
        },
        {
          move: "Kagua kwa desimali: 4.243 + 2.828 = 7.071, na 5√2 ni 7.071.",
          why:
            "Ukaguzi wa desimali huonyesha namna iliyounganishwa ina thamani ile ile na jumla.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Ondoa mzizi kwenye asili ya 1/(3 + √2).",
      steps: [
        {
          move: "Zidisha juu na chini kwa jozi ya mabano, 3 − √2.",
          why:
            "Chaguo hilo hufanya mihula ya namba ya mzizi ifutane. Asili basi inakuwa namba nzima.",
        },
        {
          move: "Panua asili: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "Mabano mawili ni tofauti ya miraba miwili. Mihula ya kuvuka inafutana.",
        },
        {
          move: "Juu inakuwa 3 − √2, kwa hiyo sehemu ni (3 − √2)/7.",
          why:
            "Juu lazima ipate kizidishi kile kile. Hiyo huhifadhi thamani ile ile.",
        },
        {
          move: "Kagua: 1/(3 + 1.414) ni takriban 0.2265, na (3 − 1.414)/7 ni takriban 0.2265.",
          why:
            "Desimali haijabadilika. Kuondoa mzizi kulibadilisha namna tu, si thamani.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Mzizi wa mraba wa jumla ni jumla ya mizizi miwili ya mraba. Kwa hiyo √2 + √3 = √5.",
      whyItFails:
        "Piga pande zote mbili mara mbili kuona kosa. Mraba wa √5 ni 5. Mraba wa √2 + √3 ni 5 + 2√6. Hiyo ni takriban 9.899. Muhula wa kuvuka haupo kwenye kanuni inayopendekezwa. Kwa hiyo pande mbili hazilingani. Desimali zinakubaliana: √2 + √3 ni takriban 3.146, na √5 ni takriban 2.236.",
      correction:
        "Kanuni ya zao ni ya kuzidisha, si ya kujumlisha. Jumlisha namba ya mzizi tu wakati ni namba za mizizi zinazofanana. Acha jumla zisizofanana katika namna halisi. Usitengeneze mzizi wa jumla.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 inabaki kama ilivyo; √2 × √3 = √6 kwa sababu kanuni ya zao inafanya kazi",
      },
    },
    {
      id: "m2",
      belief: "Kizidishi kilicho nje ya namba ya mzizi kinaweza kuingia ndani. Kijumlishe tu na namba iliyo chini ya mzizi.",
      whyItFails:
        "2√5 inamaanisha 2 × √5. Haimaanishi √(5 + 2). Kuhamisha 2 ndani, ipige mara mbili kwanza. 2√5 = √(4 × 5) = √20. Kujumlisha hutoa √7, namba ndogo zaidi. Kutoa kigawo cha mraba nje, chukua mzizi wake wa mraba. √20 = √(4 × 5) = 2√5. Kizidishi huzidisha. Kupiga mara mbili na kutoa mzizi wa mraba tu ndivyo huhifadhi thamani.",
      correction:
        "Piga namba mara mbili kabla ya kuiingiza ndani ya mzizi. Toa mzizi wa mraba kuleta kigawo cha mraba nje. Kuijumlisha, kutoa au kuigawanya hubadilisha thamani.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, kwa sababu 2 iliyopigwa mara mbili ni 4 na 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Kuondoa mzizi kwenye asili kunahitaji namba ya mzizi tu, hata asili ikiwa na mihula miwili.",
      whyItFails:
        "Chukua 3 + √2 na uzidishe kwa √2. Unapata 3√2 + 2, na namba ya mzizi bado ipo. Asili ni jumla, kwa hiyo kigawo kimoja hakiwezi kuiondoa. Unahitaji jozi ya mabano, 3 − √2. Kisha mihula ya kuvuka inafutana, kupitia tofauti ya miraba miwili.",
      correction:
        "Tumia namba ya mzizi yenyewe kwa asili ya muhula mmoja, kama √3. Tumia jozi ya mabano kwa asili ya mihula miwili, kama 3 + √2. Zidisha juu na chini kwa kitu kile kile.",
      contrast: {
        wrong: "1/(3 + √2) inaondolewa mzizi kwa kuzidisha kwa √2",
        right: "1/(3 + √2) inaondolewa mzizi kwa kuzidisha kwa (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Rahisisha √50.",
      hint: "Tafuta kigawo kikubwa cha mraba cha 50. Namba za mraba ni 1, 4, 9, 16, 25, 36 na 49.",
      answer: "5√2, kwa sababu 50 = 25 × 2 na √25 = 5.",
      feedback: {
        correct:
          "Ulitoa kigawo kikubwa cha mraba na ukaacha mzizi wa 2 usioweza kurahisishwa, kwa hiyo namba ya mzizi imerahisishwa kikamilifu.",
        incorrect:
          "Kigawo kikubwa cha mraba cha 50 ni 25, si 5. √50 = √25 × √2 = 5√2, na 2 haina kigawo cha mraba kilichobaki.",
      },
    },
    {
      id: "p2",
      prompt: "Rahisisha √75 + √12.",
      hint: "Rahisisha kila mzizi kando. Tafuta kigawo kikubwa cha mraba katika 75 na 12, kisha uone kama namba ya mzizi zilizobaki zinalingana.",
      answer: "7√3, kwa sababu √75 = 5√3 na √12 = 2√3.",
      feedback: {
        correct:
          "Mizizi yote miwili ina √3 baada ya kurahisisha, kwa hiyo vizidishi 5 na 2 vinajumlisha kuwa 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 na √12 = √(4 × 3) = 2√3. Jumla ni 7√3, si √87; kinyume na kanuni ya zao, kujumlisha hakuunganishi namba zilizo chini ya mizizi.",
      },
    },
    {
      id: "p3",
      prompt: "Ondoa mzizi kwenye asili ya 8/√2.",
      hint: "Zidisha namba ya juu na asili kwa √2. Asili inakuwa 2, kwa hiyo sehemu inaweza kurahisishwa baadaye.",
      answer: "4√2",
      feedback: {
        correct:
          "Kuzidisha kwa √2/√2 hutoa 8√2/2, ambayo inarahisishwa kuwa 4√2.",
        incorrect:
          "Asili inakuwa 2, si 1, kwa hiyo namba ya juu 8√2 inagawanywa kwa 2. Jibu ni 4√2, si 8√2 au 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Rahisisha √98.",
      modelAnswer: "7√2",
      marking: [
        "Hupata kigawo kikubwa cha mraba 49 na huandika √98 = √49 × √2.",
        "Hubadilisha √49 na 7 na kuacha √2 kwenye jibu.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anaandika √2 + √8 = √10. Eleza kwa nini hii si sahihi. Toa jumla sahihi iliyorahisishwa. Eleza kigezo kingekamata kosa hilo.",
      modelAnswer:
        "Mwanafunzi alijumlisha namba zilizo chini ya mizizi. Lakini mzizi wa mraba wa jumla si jumla ya mizizi ya mraba. Rahisisha √8 kwanza: √8 = √(4 × 2) = 2√2. Kisha √2 + 2√2 = 3√2. √10 inayopendekezwa ni takriban 3.162. 3√2 ni takriban 4.243. Kwa hiyo thamani zinatofautiana. Piga pande zote mbili mara mbili, au kagua desimali, kukamata kosa. Mraba wa √2 + √8 una muhula wa kuvuka. √10 haina.",
      marking: [
        "Husema kwamba mizizi haiwezi kujumlishwa kwa kujumlisha namba zilizo ndani yake.",
        "Hurahisisha √8 kuwa 2√2 na hukusanya namba za mizizi zinazofanana kupata 3√2.",
        "Hutumia ukaguzi wa desimali au wa kupiga mara mbili kuonyesha kwamba √10 na 3√2 ni tofauti.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ondoa mzizi kwenye asili ya 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Huzidisha namba ya juu na asili kwa √5.",
        "Hurahisisha 10√5/5 kuwa 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Ondoa mzizi kwenye asili ya 5/(2 + √3). Onyesha jozi ya mabano. Panua asili. Kagua jibu kwa desimali.",
      modelAnswer:
        "Zidisha juu na chini kwa jozi ya mabano, 2 − √3. Hiyo hutoa 5(2 − √3)/((2 + √3)(2 − √3)). Asili ni 4 − 3 = 1. Kwa hiyo jibu ni 5(2 − √3) = 10 − 5√3. Kagua kwa desimali. 5/(2 + 1.732) ni takriban 1.340. 10 − 5(1.732) pia ni takriban 1.340. Kwa hiyo thamani haijabadilika.",
      marking: [
        "Huchagua jozi ya mabano 2 − √3, si √3 tu.",
        "Hupanua asili kama tofauti ya miraba kupata 1.",
        "Huzidisha namba ya juu kwa jozi ya mabano hiyo hiyo na kutaja 10 − 5√3.",
        "Hukagua jibu kwa namba au kwa kubadilisha.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mstatili una pande zenye urefu wa √7 + 2 mita na √7 − 2 mita. Kokotoa eneo lake hasa. Onyesha kwamba jibu ni namba nzima. Eleza kwa nini pande zote mbili haziwezi kuwa za kawaida.",
      whyItTransfers:
        "Mwanafunzi lazima azidishe jozi ya namba ya mzizi za jozi ya mabano, atambue tofauti ya miraba miwili, na kutafsiri jibu halisi katika mazingira ya jiometri. Urefu wa pande ni isiyo ya kawaida mmoja mmoja lakini zao lao ni la kawaida, ambayo ni sifa ya jozi ya mabano si bahati. Kazi pia inauliza sababu, si namba tu.",
      answer:
        "Eneo = (√7 + 2)(√7 − 2) = 7 − 4 = mita za mraba 3. Mihula ya kuvuka +2√7 na −2√7 inafutana kwa sababu mabano ni jozi ya mabano, ikiacha tofauti ya miraba. Eneo la namba nzima halifanyi upande wowote kuwa wa kawaida: √7 ni isiyo ya kawaida, na kujumlisha au kutoa 2 hakuondoi sehemu hiyo isiyo ya kawaida. Zao ni la kawaida kwa sababu sehemu zisizo za kawaida ni sawa na tofauti kwa ishara.",
      marking: [
        "Huzidisha mihula miwili na kufuta mihula ya kuvuka kwa usahihi.",
        "Hupata eneo halisi la mita za mraba 3.",
        "Hueleza kwamba kila upande una √7 na kwa hiyo ni isiyo ya kawaida, wakati zao lao ni la kawaida kwa sababu mabano ni jozi ya mabano.",
        "Hutaja jibu pamoja na vipimo vya mraba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Rahisisha √45.",
      answer: "3√5, kwa sababu 45 = 9 × 5 na √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Rahisisha √12 + √27.",
      answer:
        "√12 = 2√3 na √27 = 3√3, kwa hiyo jumla ni 5√3. Mizizi inakuwa namba za mizizi zinazofanana baada ya kurahisisha.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ondoa mzizi kwenye asili ya 3/(2 − √3).",
      answer:
        "Zidisha kwa (2 + √3)/(2 + √3). Asili inakuwa 4 − 3 = 1, kwa hiyo jibu ni 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "Namba ya mzizi ni mzizi halisi. Desimali ni makadirio tu, hata ikiwa na nafasi nyingi.",
    "Rahisisha mzizi kwa kutoa kigawo kikubwa cha mraba. √72 = 6√2 na √50 = 5√2.",
    "Jumlisha namba za mizizi zinazofanana tu. Rahisisha kwanza, na usijumlishe kamwe namba zilizo chini ya mizizi.",
    "Zidisha kwa kanuni ya zao. Vizidishi vinabaki mbele na mizizi inabaki ndani.",
    "Ondoa mzizi kwenye asili ya muhula mmoja kwa namba ya mzizi. Ondoa mzizi kwenye asili ya mihula miwili kwa jozi ya mabano yake. Zote ni kuzidisha kwa 1.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila namba ya mzizi husomwa kama mzizi wa mraba wa namba, na kila kizidishi husomwa kama kizidishi, kwa hiyo mbili mzizi wa tano haikuchukuliwa kama mzizi wa ishirini na tano.",
    },
    {
      need: "dyslexia",
      alternative:
        "Urahisishaji huwekwa kama mistari mitatu fupi — kigawo, gawanya mzizi, kokotoa mzizi wa mraba — badala ya mnyororo mmoja mzito wa alama.",
    },
    {
      need: "low-vision",
      alternative:
        "Alama ya mzizi na namba iliyo ndani yake huwekwa kwa maandishi yaliyokuzwa sawa na maandishi ya kawaida, na alama inapatikana kama fomula inayotamkwa badala ya alama ndogo tu.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote huandikwa kwa kibodi; hakuna kukokota vigawo kutoka kwenye mzizi au urahisishaji unaoingiliana kunakohitajika.",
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
        "Maandishi yote ya kufundisha, mifano, mazoezi, tathmini na uhamisho wa mstatili wa jozi ya mabano ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa kwa namba za mizizi (namba za mizizi).",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
