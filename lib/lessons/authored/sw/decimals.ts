import type { AuthoredLesson } from "../../../lesson-contract";

export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "decimals",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: desimali na thamani ya nafasi ya desimali",
    level: "Hatua muhimu 3 hadi GCSE Higher",
    note: "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sema thamani ya tarakimu baada ya nukta ya desimali. Linganisha desimali mbili kwa safu yao ya kwanza inayotofautiana, si kwa idadi ya tarakimu.",
      evidence:
        "Akipewa 0.45 na 0.5, mwanafunzi anasema 0.5 ni kubwa kuliko 0.45 kwa sababu safu ya makumi ya desimali ina 5 dhidi ya 4, wala hahoji kwa kuwa 45 ni kubwa kuliko 5.",
    },
    {
      statement:
        "Andika desimali kama sehemu kwa kumi, mia moja au elfu moja. Rudi sehemu hiyo kuwa desimali.",
      evidence:
        "Mwanafunzi anaandika 0.07 kama mia saba na anaandika tatu ya kumi kama 0.3, akitaja asili kutoka safu ambamo tarakimu iko.",
    },
    {
      statement:
        "Zidisha desimali mbili. Weka nukta kwa kufikiri ukubwa unaotarajiwa wa jibu.",
      evidence:
        "Mwanafunzi anafanya 0.3 mara 0.2 kama 0.06 na anasema jibu ni dogo kuliko vigawo vyote viwili, kwa sababu mbili ya kumi ya tatu ya kumi ni sita ya mia.",
    },
    {
      statement:
        "Geuza desimali inayojirudia (recurring decimal) kuwa sehemu. Tumia asili kusema kama sehemu inakoma au inajirudia.",
      evidence:
        "Mwanafunzi anabadilisha 0.272727... kuwa 3/11 kwa kutoa nakala iliyosogezwa, na anasema 5/12 lazima ijirudie kwa sababu 12 ina kigawo cha 3 pamoja na 2.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "Katika namba 452, tarakimu 4 ina thamani gani, na kwa nini?",
        answer:
          "Mia nne, kwa sababu iko katika safu ya mamia: tarakimu ina thamani ya uso wake mara safu inayoikalia.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Thamani ya tarakimu hubadilikaje inaposogea safu moja kuelekea kushoto?",
        answer:
          "Inakuwa mara kumi zaidi, kwa sababu kila safu ni kumi ya safu iliyo upande wake wa kulia.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Tatu ya kumi ikiandikwa kama sehemu ni nini, na robo moja ikiandikwa kama desimali ni nini?",
        answer:
          "Tatu ya kumi ni 3/10 na robo moja ni 0.25. Somo hubadilisha kati ya sehemu na desimali kote. Ikiwa ubadilishaji wowote haujaeleweka vizuri, soma sehemu za sehemu na desimali katika masomo ya awali kabla ya kuendelea.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "5 ikigawanywa kwa 12 ni nini, kama desimali?",
        answer:
          "0.41666..., ambapo 6 inajirudia. Somo linaonyesha mgawanyo huu kisha kugeuza mchakato. Ikiwa mgawanyo wa kufuatisha safu haujaeleweka, fanya 5 ÷ 12 tarakimu moja baada ya nyingine, ukibeba kila baki, kabla ya sehemu ya desimali inayojirudia.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Muda wa wanakimbiaji wawili umechapishwa. Mmoja ni sekunde 10.9. Mwingine ni sekunde 10.45. Muda wenye tarakimu nyingi zaidi, 10.45, ni ule wa haraka zaidi. Arobaini na tano ya mia ni ndogo kuliko tisa ya kumi. Kuhesabu tarakimu kunakupa jibu kinyume.",
    why:
      "Desimali si namba kamili yenye nukta mwishoni. Ni safu hiyo hiyo ya nafasi unayoijua tayari. Safu zinaendelea kupita sehemu za mamoja. Nukta ya desimali inaonyesha tu mahali safu ya mamoja inapoishia. Ukiona hilo, kulinganisha desimali ni kulinganisha safu. Kuzidisha desimali ni kuhesabu safu. Somo hili pia hutumia sehemu na mgawanyo. Maswali mawili ya mwisho ya kuanzia yanakagua msingi huo. Ikiwa mojawapo haipo, tumia somo la sehemu au la mgawanyo kwanza.",
  },

  explanation: [
    {
      heading: "Nukta inaonyesha mahali mamoja yanaishia",
      paragraphs: [
        "Safu zilizo kushoto ya nukta huhesabu namba kamili: mamoja, makumi, mamia. Kila safu ni mara kumi ya safu iliyo kulia kwake. Safu zilizo kulia zinaendelea kwa mfumo huo huo. Hii ni thamani ya nafasi (place value) inayoendelea kupita nukta. Nukta ni nukta ya desimali. Inatenganisha safu ya mamoja na ile ya kumi ya desimali. Safu ya kwanza huhesabu kumi ya desimali. Inayofuata huhesabu mia ya desimali. Kila moja ni moja ya kumi ya safu iliyo kushoto kwake. Kwa hiyo desimali ni safu moja ya nafasi. Si namba mbili zilizounganishwa kwa nukta.",
        "Ndiyo sababu 0.3 inasomewa kama tatu ya kumi. Si sifuri nukta tatu tu. Jina linapaswa kutaja safu ambamo tarakimu iko. 3 iko katika safu ya kumi ya desimali. Kwa hiyo inahesabu tatu kati ya hizo. Tatu ya kumi ni kiasi sawa na sehemu tatu juu ya kumi. Tarakimu haijabadilisha maana yake. Bado ni hesabu. Kilichobadilika ni ukubwa wa kitu kinachohesabiwa. Namba ya juu ya sehemu ni kiasi (numerator). Namba ya chini ni asili (denominator).",
      ],
    },
    {
      heading: "Sifuri mwishoni haibadilishi kitu",
      paragraphs: [
        "Sifuri mwishoni wa desimali haibadilishi kitu. Inahesabu sifuri ya mia au sifuri ya elfu. Kwa hiyo 0.50 na 0.5 ni namba ile ile. 2.700 ni 2.7. Sifuri ya ziada inaweza kusaidia wakati namba zote mbili zinapaswa kuonyesha safu sawa. Inasaidia unapojumlisha. Haibadilishi thamani kamwe.",
        "Sifuri kati ya nukta na tarakimu hufanya kazi kinyume. Katika 0.05 sifuri inajaza safu ya kumi ya desimali. Safu hiyo ni tupu. 5 inahesabu mia ya desimali, kwa hiyo ni tano ya mia. Ondoa sifuri hiyo na utapata 0.5. Hiyo ni tano ya kumi, kubwa mara kumi. Sifuri ya ndani inaishikilia safu wazi. Sifuri katika 3,040 hufanya hivyo hivyo.",
      ],
    },
    {
      heading: "Zidisha tarakimu, kisha hesabu safu",
      paragraphs: [
        "Ili kuzidisha desimali mbili, zidisha tarakimu kama namba kamili. Kisha amua nukta itaenda wapi. Tatu ya kumi mara mbili ya kumi inauliza mbili ya kumi ya tatu ya kumi. Tatu mara mbili ni sita. Moja ya kumi ya moja ya kumi ni moja ya mia. Kwa hiyo jibu ni sita ya mia, 0.06. Jibu lina nafasi za desimali nyingi kama vigawo viwili pamoja.",
        "Jibu ni dogo kuliko vigawo vyote viwili. Hilo huwashangaza wanafunzi wanaotarajia kuzidisha kuongeza ukubwa wa namba. Kuzidisha huongeza namba tu wakati kizidishi ni zaidi ya moja. Kizidishi chini ya moja huchukua sehemu ya kiasi. Nusu ya nusu ni robo. Mbili ya kumi ya tatu ya kumi ni ndogo kuliko tatu ya kumi. Kagua mwelekeo huo ili kunasa nukta iliyowekwa mahali pabaya.",
      ],
    },
    {
      heading: "Sehemu nyingine hazikomi",
      paragraphs: [
        "Gawanya 1 kwa 3. Baki ni 1 kila mara. Kumi ikigawanywa kwa 3 ni 3, baki 1. Kisha mgawanyo huo huo unatokea tena. Kwa hiyo 3 inajirudia milele. Tunaandika 0.333... au tunaweka nukta juu ya 3. Desimali inayoishia ni inayokoma (terminating decimal). Desimali inayojirudia milele ni inayojirudia (recurring decimal). Nukta hizo si ishara ya jibu la kukadiriwa. Zinaonyesha kuwa kundi linajirudia bila mwisho. Vilevile 1/6 = 0.1666..., ambapo 6 inajirudia. Na 1/7 = 0.142857142857..., ambapo tarakimu sita 142857 zinazunguka.",
        "Kama sehemu inakoma au inajirudia hutegemea asili yake. Asili ni namba ya chini. Desimali inayokoma inaweza kuandikwa kwa asili ya 10, 100 au 1000. Namba hizo zimejengwa kwa namba za kwanza 2 na 5 tu. Kwa hiyo sehemu iliyo katika hali rahisi zaidi inakoma katika hali moja tu. Asili yake haipaswi kuwa na vigawo vya namba za kwanza isipokuwa 2 na 5. Chukua 3/8. 8 ni 2 mara 2 mara 2, kwa hiyo 3/8 = 0.375, na inakoma. Chukua 5/12. 12 = 2² × 3. 2 ndogo ni kipeo. Inamaanisha 2 imezidishwa yenyewe. Hakuna nguvu ya kumi inayogawanyika kwa 3. Kwa hiyo 5/12 inajirudia. Kigawo 3 kinalazimisha mgawanyo kuzunguka.",
      ],
    },
    {
      heading: "Desimali inayojirudia inaweza kuwa sehemu",
      paragraphs: [
        "Mkia unaojirudia hufanya ubadilishaji uwezekane. Chukua x = 0.272727... Zidisha kwa 100. Hiyo inasogeza nukta kupita kundi moja kamili: 100x = 27.272727... Namba zote mbili zina tarakimu sawa baada ya nukta. Kwa hiyo kutoa x kunaondoa mkia. 99x = 27, na x = 27/99 = 3/11. Kizidishi ni 10 kwa urefu wa kundi. Kundi la tarakimu mbili linahitaji 100. Kundi la tarakimu moja linahitaji 10.",
        "Wakati mwingine ni sehemu ya desimali tu inayojirudia. Kisha sogeza kwa urefu wa sehemu nzima inayojirudia kwanza. Chukua x = 0.41666... Kisha 100x = 41.666... na 10x = 4.1666... Kutoa kunatoa 90x = 37.5. Kwa hiyo x = 37.5/90 = 375/900 = 5/12. Hoja hiyo hiyo inathibitisha 0.999... . 10x = 9.999..., kwa hiyo 9x = 9 na x = 1. Desimali inayojirudia bado ni namba ya uwiano (rational number). Namba ya uwiano inamaanisha namba moja kamili juu ya nyingine. Kuendelea milele hakumaanishi kutokuwa na sehemu. Kunamaanisha kundi lile lile linakuja tena na tena.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "0.3, 0.07 na 0.25 ni desimali zinazolingana na sehemu 3/10, 7/100 na 25/100. Inaonyesha kwamba idadi ya nafasi baada ya nukta huamua asili: moja ni kumi, mbili ni mia.",
      notation: "0.3 = 3/10   0.07 = 7/100   0.25 = 25/100",
      caption:
        "Nafasi moja ya desimali inamaanisha kumi ya desimali. Mbili zinamaanisha mia ya desimali. Asili huchaguliwa na safu, si na tarakimu.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "0.09 na 0.10 zina tarakimu zinazofanana lakini thamani tofauti kwenye mstari wa namba. Inaonyesha kwamba safu ya kumi ya desimali ndiyo inayoamua: 0.09 ni ndogo kuliko 0.10.",
      notation: "0.09 — 0.10",
      caption:
        "Tisa ya mia iko kushoto ya kumi ya mia. Tarakimu 9 na 1 zinapotosha. Safu ya kumi ya desimali inaamua: 0 dhidi ya 1.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0.08,
          max: 0.11,
          ticks: [
            { value: 0.08, label: "0.08" },
            { value: 0.11, label: "0.11" },
          ],
          marks: [
            { value: 0.09, label: "0.09" },
            { value: 0.10, label: "0.10" },
          ],
        },
        caption:
          "Tisa ya mia iko moja ya mia kushoto ya kumi ya mia. Kipimo kinaonyesha jinsi pengo lilivyo dogo. Lakini 9 na 1 zinaonekana mbali. Safu ya kumi ya desimali inaamua, si tarakimu.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "Mraba umegawanywa katika seli mia moja; 0.3 ya mraba ni seli thelathini na 0.2 ya sehemu hiyo ni seli sita. Inaonyesha kwamba 0.3 × 0.2 = 0.06.",
      notation: "0.3 × 0.2 = 0.06",
      caption:
        "Seli sita kati ya mia moja ni sita ya mia. Picha inaonyesha kwa nini kumi ya desimali mara kumi ya desimali huishia katika safu ya mia ya desimali.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Desimali 0.333..., 0.1666... na 0.142857142857... zina kundi la tarakimu linalojirudia bila mwisho. Inaonyesha kwamba kila desimali inayojirudia inaweza kuandikwa kama sehemu.",
      notation: "1/3 = 0.333...   1/6 = 0.1666...   1/7 = 0.142857142857...",
      caption:
        "Nukta au alama za mwisho zinaonyesha kundi linalojirudia. Urefu wa kundi huamua cha kuzidisha kwa kiyo. Ndiyo njia ya kurudi kuwa sehemu.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x ni namba isiyojulikana, bila kipimo. Inaonyesha kwamba kuzidisha x = 0.272727... kwa 100 kunatoa 100x = 27.272727..., kisha kutoa kunatoa 99x = 27 na hivyo x = 27/99 = 3/11.",
      notation: "x = 0.272727...   100x = 27.272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Kuzidisha kwa 100 kunapanga nakala mbili za kundi linalojirudia. Kutoa kunaacha mlinganyo wa namba kamili bila mkia wa desimali.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ni ipi kubwa, 0.09 au 0.1? Eleza jibu lako.",
      steps: [
        {
          move: "Andika namba zote mbili zikiwa na idadi sawa ya nafasi za desimali. Sasa safu zinalingana.",
          why:
            "Kulinganisha hufanya kazi safu kwa safu. Safu zinalingana tu wakati namba zote zinaonyesha safu sawa. Kuandika 0.1 kama 0.10 kunaweka tarakimu katika safu ya mia ya desimali.",
        },
        {
          move: "Linganisha safu ya kumi ya desimali kwanza: 0 dhidi ya 1.",
          why:
            "Safu ya juu zaidi inayotofautiana huamua kulinganisha. Moja ya kumi ina thamani kubwa kuliko mia yoyote ya desimali iliyo chini yake. Hapa inaamua jibu mara moja.",
        },
        {
          move: "Kwa hiyo 0.1 ni kubwa. Kagua kwa kiasi unachokijua.",
          why:
            "Kumi ya mia ni moja ya kumi, ambayo ni senti kumi dhidi ya senti tisa za 0.09. Ukaguzi wa pesa unakubaliana na safu. Hiyo inafanya hitimisho liwe la kuaminika.",
        },
      ],
      answer: "0.1 ni kubwa, kwa sababu safu yake ya kumi ya desimali ina moja dhidi ya sifuri",
    },
    {
      id: "w2",
      prompt: "Fanya 0.4 mara 0.3.",
      steps: [
        {
          move: "Zidisha tarakimu kana kwamba nukta hazipo. Nne mara tatu ni kumi na mbili.",
          why:
            "Tarakimu hufanya kazi kama katika kuzidisha namba kamili. Nukta tu ndiyo swali. Fanya tarakimu kwanza, kisha weka nukta.",
        },
        {
          move: "Hesabu nafasi za desimali. Moja katika 0.4 na moja katika 0.3, kwa hiyo jibu linahitaji mbili.",
          why:
            "Moja ya kumi mara moja ya kumi hutoa moja ya mia. Kila nafasi ya desimali katika kigawo huongeza nafasi moja kwenye jibu. Hapa nafasi mbili kwa jumla.",
        },
        {
          move: "Weka nukta kupata 0.12. Kisha kagua ukubwa dhidi ya vigawo.",
          why:
            "Tatu ya kumi ya nne ya kumi inapaswa kuwa sehemu ndogo ya 0.4. 0.12 ni kidogo chini ya nusu yake. Nukta isiyo sahihi inatoa 1.2, ambayo ni kubwa kuliko vigawo vyote viwili. Hilo haliwezekani.",
        },
      ],
      answer: "0.12",
    },
    {
      id: "w3",
      prompt: "Andika 0.41666... kama sehemu katika hali rahisi zaidi.",
      steps: [
        {
          move: "Acha x = 0.41666... na zidisha kwa 100. Kwa hiyo 100x = 41.666... .",
          why:
            "Kundi linalojirudia ni tarakimu moja 6. Tarakimu ya kwanza baada ya nukta, 4, haijirudii. Kuzidisha kwa 100 kunasogeza nukta kupita 4 na 6 ya kwanza. Katika 100x mkia unaojirudia unaanza mara moja.",
        },
        {
          move: "Pia zidisha kwa 10: 10x = 4.1666... .",
          why:
            "Nakala zote mbili zilizosogezwa zinapaswa kuwa na mkia sawa unaojirudia. Kisha kutoa moja kutoka nyingine kunaondoa mkia huo. 10x imesogezwa nafasi moja, hivyo mikia inalingana.",
        },
        {
          move: "Toa: 90x = 37.5. Kwa hiyo x = 37.5/90 = 375/900 = 5/12.",
          why:
            "41.666... toa 4.1666... ni 37.5. Zidisha juu na chini kwa 10 kuondoa desimali. Gawanya zote kwa 75 kurahisisha. Jibu ni dogo kuliko 1 na karibu na 0.4, ambalo linalingana.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Andika 5/12 kama desimali, na useme inakoma au inajirudia.",
      steps: [
        {
          move: "Gawanya 5 kwa 12 kwa mgawanyo wa kufuatisha safu. Shika mabaki.",
          why:
            "Desimali ni matokeo ya mgawanyo. Mgawanyo wa kufuatisha safu unaonyesha kwa nini desimali inakoma au inazunguka. 50 ikigawanywa kwa 12 ni 4 baki 2. Shusha sifuri kupata 20. 20 ikigawanywa kwa 12 ni 1 baki 8.",
        },
        {
          move: "Endelea. 80 ikigawanywa kwa 12 ni 6 baki 8. Baki 8 imetokea awali.",
          why:
            "Baki ikijirudia mara moja, kila tarakimu inayofuata lazima ijirudie. Mgawanyo huo huo unatokea tena. Desimali haikomi. Inazunguka: 0.41666... .",
        },
        {
          move: "Kwa hiyo 5/12 = 0.41666..., ambayo inajirudia. Kagua asili. 12 = 2² × 3.",
          why:
            "Desimali inayokoma inahitaji asili iliyojengwa kwa 2 na 5 tu. Hizo ndizo namba za kwanza pekee katika 10, 100 na 1000. Kigawo 3 si mojawapo. Hakuna nguvu ya kumi inayogawanyika kwa 12. Kwa hiyo sehemu haiwezi kukoma.",
        },
      ],
      answer: "0.41666..., ambayo inajirudia",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "0.45 ni kubwa kuliko 0.5, kwa sababu 45 ni kubwa kuliko 5.",
      whyItFails:
        "Tarakimu zinasomwa kama namba kamili. Hilo linafanya zote zionekane kana kwamba ziko katika safu moja. Haziko. 0.45 ni arobaini na tano ya mia. 0.5 ni hamsini ya mia. Hamsini ni hesabu kubwa zaidi. Kulinganisha mfuatano wa tarakimu kunapuuza safu zinazotoa ukubwa kwa kila tarakimu.",
      correction:
        "Ipe namba zote mbili idadi sawa ya nafasi za desimali. Kisha linganisha safu kwa safu kutoka kushoto. Zikiwa 0.45 na 0.50, safu ya kumi ya desimali inasoma 4 dhidi ya 5. Swali linaamuliwa kabla ya kufika safu ya mia ya desimali.",
      contrast: {
        wrong: "0.45 ni kubwa kuliko 0.5 kwa sababu 45 ni kubwa kuliko 5",
        right: "0.5 ni kubwa kuliko 0.45, kwa sababu tano ya kumi ni hamsini ya mia",
      },
    },
    {
      id: "m2",
      belief: "Kuzidisha daima hufanya namba kuwa kubwa. Kwa hiyo 0.3 mara 0.2 lazima iwe zaidi ya 0.3.",
      whyItFails:
        "Kuzidisha huongeza namba tu wakati kizidishi ni zaidi ya moja. Kizidishi chini ya moja huchukua sehemu ya kiasi. Kwa hiyo jibu lazima liwe dogo kuliko namba uliyoanza nayo. Ukitarajia ukuaji, nukta iliyowekwa mahali pabaya huonekana kuwa sawa.",
      correction:
        "Soma kuzidisha kama sehemu ya kiasi: mbili ya kumi ya tatu ya kumi. Moja ya kumi ya tatu ya kumi ni tatu ya mia. Mbili kati ya hizo ni sita ya mia, ambayo ni ndogo kuliko tatu ya kumi. Makadirio hutoa ukubwa kabla ya kuweka nukta.",
      contrast: {
        wrong: "0.3 × 0.2 = 0.6, kwa sababu tatu mara mbili ni sita",
        right: "0.3 × 0.2 = 0.06, kwa sababu kumi ya desimali mara kumi ya desimali ni mia ya desimali",
      },
    },
    {
      id: "m3",
      belief: "0.999... ni ndogo kuliko 1, kwa sababu inaanza na 0 na haifikii 1.",
      whyItFails:
        "Maandishi hayaelezi mchakato unaokoma kidogo kabla ya 1. Yanaeleza namba moja ambayo mfuatano 0.9, 0.99, 0.999, ... unakaribia. Acha x = 0.999... . Kisha 10x = 9.999... . Kutoa kunatoa 9x = 9, kwa hiyo x = 1. Hakuna namba kati ya 0.999... na 1. Kwa hiyo ni namba moja, iliyoandikwa kwa njia mbili.",
      correction:
        "Shughulikia desimali inayojirudia kama namba, si jumla isiyokamilika. Tumia hoja ya kutoa. Ikiwa namba mbili zingeathiri, tofauti yao ingekuwa chanya. Kila nakala iliyokatwa inakosa 1 kwa kiasi kinachopungua chini ya kiwango chochote. Kwa hiyo hakuna tofauti chanya inayosalia. Aljebra inafanya usawa uwe kamili, si makadirio.",
      contrast: {
        wrong: "0.999... ni karibu chini ya 1",
        right: "0.999... ni sawa na 1",
      },
    },
    {
      id: "m4",
      belief: "Desimali inayoendelea milele haiwezi kuwa sehemu. Kwa hiyo lazima isiwe ya uwiano.",
      whyItFails:
        "Kuendelea milele si sawa na kutokuwa na mfumo. Desimali inayojirudia hurudia kundi maalum. Njia ya kutoa hugeuza kundi hilo kuwa sehemu: 0.272727... = 3/11. Namba zisizo za uwiano (irrational numbers), kama mzizi wa mraba wa 2, hazikomi wala hazijirudii. Desimali inayojirudia ni ya uwiano kwa muundo wake.",
      correction:
        "Tafuta kundi linalojirudia. Ikiwa lipo, zidisha kwa 10 kwa urefu wa kundi. Toa namba ya awali na utatue. Matokeo ni namba moja kamili juu ya nyingine. Hiyo inafanya iwe ya uwiano. Desimali isiyo na kundi linalojirudia tu inaweza kukosa uwiano.",
      contrast: {
        wrong: "0.333... haiwezi kuwa ya uwiano kwa sababu haiishi",
        right: "0.333... ni sawa na 1/3, kwa hiyo ni ya uwiano",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Tarakimu 7 ina thamani gani katika 0.27?",
      hint: "Hesabu safu upande wa kulia wa nukta: kumi ya desimali kwanza, kisha mia ya desimali.",
      answer: "Saba ya mia, kwa sababu iko katika safu ya pili baada ya nukta",
      feedback: {
        correct: "Ulitaja safu kwanza, na thamani ikafuata kutoka hapo.",
        incorrect: "7 haina thamani ya saba ya kumi. Safu ya kumi ya desimali ina 2; 7 iko safu moja zaidi kulia.",
      },
    },
    {
      id: "p2",
      prompt: "Ni ipi kubwa, 0.6 au 0.58?",
      hint: "Andika zote mbili zikiwa na nafasi mbili za desimali kabla ya kulinganisha kitu chochote.",
      answer: "0.6 ni kubwa, kwa sababu 0.60 ina sita ya kumi dhidi ya tano ya kumi",
      feedback: {
        correct: "Kufanya nafasi ziwe sawa kuligeuza kulinganisha tarakimu kuwa kulinganisha safu.",
        incorrect: "Linganisha safu ya kumi ya desimali, si tarakimu: 6 dhidi ya 5 inaamua kabla safu ya mia ya desimali haijazingatiwa.",
      },
    },
    {
      id: "p3",
      prompt: "Fanya 0.5 mara 0.6. Sema kama jibu linapaswa kuwa dogo kuliko 0.5.",
      hint: "Zidisha tano kwa sita kwanza, kisha amua jibu linahitaji nafasi ngapi za desimali.",
      answer: "0.30, ambayo ni ndogo kuliko 0.5 kwa sababu sita ya kumi yake ni sehemu yake",
      feedback: {
        correct: "Nafasi mbili za desimali, na ukaguzi wa ukubwa unakubaliana na tarakimu.",
        incorrect: "Tano mara sita ni thelathini, na nafasi mbili za desimali hutoa 0.30: jibu la 3 au 0.3 lina nukta mahali pabaya.",
      },
    },
    {
      id: "p4",
      prompt: "Andika 1/6 kama desimali, na useme ni tarakimu ipi inayojirudia.",
      hint: "Gawanya 1 kwa 6 na uangalie baki baada ya tarakimu ya kwanza.",
      answer: "0.1666..., kwa hiyo 6 inajirudia",
      feedback: {
        correct: "Ulifuata baki, ndiyo inayofanya tarakimu inayojirudia ionekane.",
        incorrect: "Moja ikigawanywa kwa sita si 0.16. Baada ya tarakimu ya kwanza baki ni 4, na kushusha sifuri kunatoa 40 ikigawanywa kwa 6, ambayo ni 6 baki 4; 6 inajirudia.",
      },
    },
    {
      id: "p5",
      prompt: "Andika 0.444... kama sehemu katika hali rahisi zaidi.",
      hint: "Acha x = 0.444..., kisha zidisha kwa 10 na utoe x.",
      answer: "4/9, kwa sababu 10x toa x ni 9x, na 9x = 4",
      feedback: {
        correct: "Kutoa kuliondoa mkia unaojirudia na kuacha mlinganyo wa namba kamili.",
        incorrect: "Kuzidisha kwa 10 kunatoa 4.444..., si 4. Toa x ya awali pia: 10x toa x ni 9x, na mikia inaondoka na kuacha 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya 0.3 mara 0.2 na toa jibu la desimali.",
      modelAnswer: "0.06",
      marking: [
        "Huzidisha tarakimu kupata sita.",
        "Hutoa jibu lenye nafasi mbili za desimali, kwa sababu kila kigawo kina moja.",
      ],
      check: { accepted: ["0.06", ".06", "0.060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasema 0.45 lazima iwe kubwa kuliko 0.5 kwa sababu 45 ni kubwa kuliko 5. Eleza ubaya wa hoja hiyo. Onyesha kulinganisha kunakoamua jibu.",
      modelAnswer:
        "Hoja inalinganisha tarakimu kana kwamba ni namba kamili katika safu moja, lakini haziko: 0.45 ni arobaini na tano ya mia na 0.5 ni tano ya kumi, ambayo ni hamsini ya mia. Zikiandikwa kwa idadi sawa ya nafasi za desimali, 0.45 na 0.50, safu ya kumi ya desimali inasoma 4 dhidi ya 5, kwa hiyo 0.5 ni namba kubwa. Idadi ya tarakimu haina umuhimu; safu ndiyo inayotoa thamani kwa tarakimu.",
      marking: [
        "Husema kuwa tarakimu za namba mbili ziko katika safu tofauti.",
        "Hubadilisha zote kuwa mia ya desimali, au kuongeza sifuri kwa 0.5 kufanya 0.50, ili kulinganisha kitu kimoja na kimoja.",
        "Huhitimisha kuwa 0.5 ni kubwa, kulingana na kulinganisha safu.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Andika 0.272727... kama sehemu katika hali rahisi zaidi. Onyesha kutoa kunakoondoa sehemu inayojirudia.",
      modelAnswer:
        "Acha x = 0.272727... . Kisha 100x = 27.272727..., kwa sababu kuzidisha kwa 100 kunasogeza nukta kupita kundi moja kamili la tarakimu mbili. Kutoa x kutoka 100x kunatoa 99x = 27, kwa hiyo x = 27/99 = 3/11. Mkia unaojirudia unaisha kwa sababu namba zote mbili zina tarakimu sawa baada ya nukta.",
      marking: [
        "Sehemu (a): 100x − x = 27 (alama 1).",
        "Sehemu (b): huandika sehemu 27/99 (alama 1).",
        "Sehemu (b): hurahisisha 27/99 kuwa 3/11 (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Acha x = 0.272727... . 100x − x ni nini?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27.272727... na x = 0.272727..., kwa hiyo kutoa kunatoa 27 kamili. Mkia unaojirudia ni sawa katika namba zote mbili na unaondoka.",
          },
          {
            id: "b",
            prompt: "Kwa hiyo andika x kama sehemu katika hali rahisi zaidi.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "3/11",
                accept: ["3/11", "3 / 11"],
              },
            ],
            explanation:
              "Kutoa kunatoa 99x = 27, kwa hiyo x = 27/99. Namba zote mbili zinagawanyika kwa 9, ikitoa 3/11. Jibu ni dogo kuliko 1 na karibu na 0.27, ambalo linalingana na desimali ya awali.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Andika 5/12 kama desimali. Tumia nukta au alama za mwisho kuonyesha sehemu inayojirudia.",
      modelAnswer:
        "0.41666..., ambapo 6 inajirudia. Kwa maandishi ya nukta, nukta iko juu ya 6.",
      marking: [
        "Sehemu (a): huandika 0.41666... na kuonyesha 6 inajirudia (alama 1).",
        "Sehemu (b): hutaja 6 kama tarakimu inayojirudia (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Andika 5/12 kama desimali, ukiendelea hadi tarakimu ijirudie.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0.41666... ambapo 6 inajirudia",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring"],
              },
            ],
            explanation:
              "Kugawanya 5 kwa 12 kunatoa 0.4 baki 2, kisha 0.41 baki 8, kisha 0.416 baki 8 tena. Baki 8 inajirudia, kwa hiyo tarakimu 6 inajirudia milele: 0.41666... .",
          },
          {
            id: "b",
            prompt: "Ni tarakimu ipi inayojirudia?",
            marks: 1,
            answer: 6,
            explanation:
              "Baada ya tarakimu 4 na 1, baki 8 inarudi kila mara, kwa hiyo kila tarakimu inayofuata ni 6. Sehemu inayojirudia ni tarakimu moja 6.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini 5/12 inajirudia badala ya kukoma. Tumia vigawo vya namba za kwanza vya 12 katika jibu lako.",
      modelAnswer:
        "12 = 2 × 2 × 3. Sehemu iliyo katika hali rahisi zaidi ina desimali inayokoma tu wakati asili yake inaweza kuandikwa kwa nguvu za 2 na 5, kwa sababu hizo ndizo vigawo vya namba za kwanza pekee vya 10, 100, 1000 na asili nyingine zinazotoa desimali zinazokoma. Kigawo 3 katika 12 hakiwezi kuondolewa kwa sababu 5 na 12 hazina kigawo cha pamoja, kwa hiyo hakuna nguvu ya kumi inayogawanyika kwa 12. Mgawanyo huo haufikii baki ya sifuri na desimali inajirudia: 5/12 = 0.41666... .",
      marking: [
        "Huandika 12 = 2 mara 2 mara 3, au huorodhesha namba za kwanza 2, 2 na 3 (alama 1).",
        "Husema kuwa desimali inayokoma inahitaji asili iliyojengwa kwa 2 na 5 tu (alama 1).",
        "Huhitimisha kuwa kigawo 3 kinafanya desimali ijirudie, akibaini kuwa 5/12 tayari iko katika hali rahisi zaidi (alama 1).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anasema 0.999... lazima iwe ndogo kuliko 1 kwa sababu inaanza na 0. Eleza, kwa aljebra, kwa nini 0.999... = 1.",
      modelAnswer:
        "Acha x = 0.999... . Kisha 10x = 9.999... . Kutoa x kutoka 10x kunatoa 9x = 9, kwa hiyo x = 1. Kutoa ni kamili: mikia isiyo na mwisho ni sawa na inaondoka. Hakuna namba kati ya 0.999... na 1, kwa hiyo maandishi mawili yanataja namba moja. 0 iliyo mbele ya nukta inaeleza tarakimu ya kwanza, si thamani inayokoma kidogo kabla ya 1.",
      marking: [
        "Huweka x = 0.999... na huzidisha kwa 10 (alama 1).",
        "Hutoe kupata 9x = 9 (alama 1).",
        "Huhitimisha x = 1 na hueleza kuwa mikia inayojirudia inaondoka kikamilifu, si kwa kukadiriwa (alama 1).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Andika 0.41666... kama sehemu katika hali rahisi zaidi. Onyesha kuzidisha mbili unazotoa.",
      modelAnswer:
        "Acha x = 0.41666... . Kisha 100x = 41.666... na 10x = 4.1666... . Kutoa kunatoa 90x = 37.5, kwa hiyo x = 37.5/90 = 375/900 = 5/12.",
      marking: [
        "Sehemu (a): 100x − 10x = 37.5 (alama 1).",
        "Sehemu (b): huandika 375/900 (alama 1).",
        "Sehemu (b): hurahisisha 375/900 kuwa 5/12 (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Acha x = 0.41666... . 100x − 10x ni nini?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41.666... na 10x = 4.1666..., kwa hiyo kutoa kunatoa 37.5. Mkia wa 6 unaojirudia ni sawa katika namba zote mbili na unaondoka.",
          },
          {
            id: "b",
            prompt: "Kwa hiyo andika x kama sehemu katika hali rahisi zaidi.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "5/12",
                accept: ["5/12", "5 / 12"],
              },
            ],
            explanation:
              "Kutoa kunatoa 90x = 37.5, kwa hiyo x = 37.5/90. Kuzidisha kiasi na asili kwa 10 kunatoa 375/900, na kugawanya zote kwa 75 kunatoa 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Andika 0.07 kama sehemu katika hali rahisi zaidi. Andika 3/10 kama desimali. Eleza safu zinakuambia nini katika kila mwelekeo.",
      modelAnswer:
        "0.07 ni saba ya mia, au 7/100; 0 iliyo katika safu ya kumi ya desimali inasema safu hiyo ni tupu na 7 inahesabu mia ya desimali. 3/10 ni 0.3, kwa sababu 3 iko katika safu ya kumi ya desimali, safu ya kwanza baada ya nukta. Nukta inaonyesha mahali mamoja yanaishia; safu zilizo baada yake zinahesabu kumi na mia ya desimali, kwa hiyo asili ya 10 au 100 inalingana moja kwa moja na safu hizo.",
      marking: [
        "Hutoa 7/100 kwa 0.07, si 7/10.",
        "Hutoa 0.3 kwa 3/10.",
        "Hueleza safu za kumi na mia ya desimali na kazi ya sifuri ya ndani.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Lebo ya duka la dawa inasoma 0.5 mg na lebo ya pili inasoma 0.45 mg. Mgonjwa anasema lebo ya pili lazima iwe dozi kubwa kwa sababu ina tarakimu nyingi zaidi. Ni dozi ipi kubwa, na utasema nini kurekebisha hoja bila kurudia kanuni tu?",
      whyItTransfers:
        "Mazingira ni lebo ya dawa badala ya karatasi ya zoezi, na jibu lisilo sahihi lina matokeo. Mwanafunzi lazima atumie kulinganisha safu kurekebisha imani badala ya kuhesabu jibu.",
      answer:
        "Dozi ya 0.5 mg ni kubwa: tano ya kumi ni hamsini ya mia dhidi ya arobaini na tano ya mia. Tarakimu nyingi zinamaanisha usahihi zaidi katika uchapishaji, si kiasi kikubwa.",
      marking: [
        "Hutaja 0.5 mg kama dozi kubwa.",
        "Hueleza kulinganisha kwa mia ya desimali, au kwa kuongeza sifuri kwa 0.5 kufanya 0.50.",
        "Hutenganisha idadi ya tarakimu na ukubwa wa kiasi.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Mashine ya pesa inagawanya £1 sawa kwa watu watatu. Inaonyesha sehemu ya kila mmoja kama £0.33, na mteja anasema mashine imepoteza senti moja. Eleza sehemu kamili ni nini. Sema kwa nini kioo kinaonyesha kiasi kilichokadiriwa. Sema kama senti imepotea.",
      whyItTransfers:
        "Mwanafunzi lazima atofautishe thamani kamili inayojirudia na kioo kilichokadiriwa, na kufikiri sehemu ya senti iliyokosekana imeenda wapi badala ya kuchukua kioo kama jibu.",
      answer:
        "Sehemu kamili ya kila mmoja ni 1/3 = £0.333..., ambayo inajirudia. Mashine inaonyesha £0.33 kwa sababu inaonyesha pesa kwa senti iliyo karibu zaidi. Vioo vitatu vya £0.33 vinajumlisha £0.99, lakini senti haijapotea: sehemu kamili zinajumlisha £1, na malipo ya fedha taslimu yangehitaji uamuzi wa kukadiri. Desimali inayojirudia ndiyo thamani kamili, si makadirio.",
      marking: [
        "Hutoa sehemu kamili kama 1/3 au £0.333... (alama 1).",
        "Hueleza kuwa £0.33 ni kioo kilichokadiriwa kwa senti iliyo karibu zaidi (alama 1).",
        "Hueleza senti inayoonekana kukosekana bila kusema sehemu kamili zinajumlisha £0.99 (alama 1).",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ni ipi kubwa, 0.7 au 0.65?",
      answer: "0.7, kwa sababu saba ya kumi ni sabini ya mia dhidi ya sitini na tano.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fanya 0.5 mara 0.4.",
      answer: "0.2, kwa sababu tano mara nne ni ishirini na nafasi mbili za desimali hutoa ishirini ya mia.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ni ipi kubwa, 0.305 au 0.35? Eleza kwa kutaja safu inayoamua.",
      answer:
        "0.35 ni kubwa. Linganisha kumi ya desimali kwanza: zote zina tatu ya kumi, kisha 0.305 haina mia ya desimali wakati 0.35 ina tano ya mia, kwa hiyo safu ya mia ya desimali inaamua.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Andika 0.363636... kama sehemu katika hali rahisi zaidi.",
      answer: "4/11, kwa sababu 100x − x = 99x = 36, na 36/99 hurahisishwa kuwa 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Kati ya 7/8 na 5/6 ipi ina desimali inayokoma? Eleza kwa kutumia asili.",
      answer:
        "7/8 inakoma, kwa sababu 8 = 2 mara 2 mara 2 na asili inatumia namba ya kwanza 2 tu. 5/6 inajirudia, kwa sababu 6 = 2 × 3 na kigawo 3 si 2 au 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Safu zinaendelea kupita nukta: kumi ya desimali, mia ya desimali, elfu ya desimali. Kila moja ni moja ya kumi ya iliyotangulia.",
    "Linganisha desimali safu kwa safu. Kwanza ipe zote idadi sawa ya nafasi za desimali.",
    "Sifuri mwishoni haibadilishi kitu. Sifuri mara moja baada ya nukta inaishikilia safu wazi.",
    "Ili kuzidisha desimali, zidisha tarakimu. Jumlisha nafasi za desimali. Kisha kagua ukubwa wa jibu.",
    "Sehemu iliyo katika hali rahisi zaidi inakoma katika hali moja tu. Asili yake haipaswi kuwa na vigawo vya namba za kwanza isipokuwa 2 na 5. Vinginevyo desimali yake inajirudia.",
    "Ili kugeuza desimali inayojirudia kuwa sehemu, zidisha ili kupanga kundi moja. Kisha toa na utatue.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila desimali inatangazwa safu kwa safu, na nukta ikitajwa kama mpaka kati ya mamoja na kumi ya desimali, ili tarakimu na safu yake zisikike pamoja. Desimali inayojirudia inatangazwa kama 'sifuri nukta tatu inayojirudia', au kundi linalojirudia likitajwa, ili nukta isisomwe kama namba isiyokamilika.",
    },
    {
      need: "dyslexia",
      alternative:
        "Desimali zinaonyeshwa zikiwa na safu zilizotanuliwa na kupewa lebo juu ya tarakimu, na kulinganisha huandikwa namba moja juu ya nyingine ili safu zionekane zinalingana.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yanaweza kutolewa huku nukta ikiwa imewekwa tayari na tarakimu tu zikiandikwa, ili jibu lisitegemee kutafuta kitufe kidogo.",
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
