import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili ya somo la linear-equations. Bado mwalimu asilia wa
// Kiswahili hajakagua. Maneno ya hisabati na namba hayajabadilishwa.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "linear-equations",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, aljebra: kutatua mlinganyo wa mstari",
    level: "Hatua muhimu 3 hadi GCSE",
    note:
      "Wigo umetajwa kwa kuzingatia maudhui rasmi ya hisabati ya GCSE. Hakuna maandishi ya muhtasari au kitabu yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Tatua mlinganyo unaohitaji hatua mbili. Rejesha hatua kwa mpangilio wa kinyume. Sema kwa nini kila hatua huwekwa pande zote mbili za alama ya sawa.",
      evidence:
        "Kwa 4x − 7 = 17, mwanafunzi anaongeza 7 pande zote mbili kisha anagawanya pande zote mbili kwa 4, akipata x = 6 na kuangalia kwa kuingiza namba.",
    },
    {
      statement:
        "Tatua mlinganyo wenye x pande zote mbili. Kusanya mihula ya x upande mmoja. Kusanya namba upande mwingine.",
      evidence:
        "Kwa 5x + 3 = 2x + 18, mwanafunzi anatoa 2x na kisha 3, anapata 3x = 15, na anaeleza kwa nini mlinganyo bado uko sawa pande zote mbili.",
    },
    {
      statement:
        "Tengeneza mlinganyo kutoka kwa hadithi. Uitatue. Sema jibu linamaanisha nini katika hadithi.",
      evidence:
        "Kwa mkataba wa simu wenye malipo ya kudumu na kiwango kwa dakika, mwanafunzi anatengeneza mlinganyo, anautatua, na anasema idadi ya dakika pamoja na kipimo chake.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Rahisisha 3x + 2x − 4.",
        answer:
          "5x − 4. Mihula inayofanana 3x na 2x huungana kuwa 5x. Namba isiyo na herufi −4 haiwezi kuungana na muhula wa x, kwa hiyo inabaki. Namba isiyo na herufi ni namba isiyokuwa na herufi.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Panua 3(x + 2).",
        answer:
          "3x + 6. 3 huzidisha mihula yote miwili ndani ya mabano. Haizidishi x peke yake.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Maya ananunua daftari tatu na kalamu moja kwa £5. Analipa £20 kwa jumla. Daftari moja linagharimu kiasi gani? Jaribu bei ukipenda. Aljebra ni njia ya haraka zaidi. Acha daftari ligharimu x. Herufi x ni kisichojulikana. Ni thamani ambayo hujaipata bado. Ndipo 3x + 5 = 20. Rejesha hatua mbili zilizojenga upande wa kushoto. Toa 5. Gawanya kwa 3. Daftari linagharimu £5. Hatua hizo mbili hutatua kila mlinganyo wa umbo hili.",
    why:
      "Mlinganyo ni kauli. Unasema pande mbili zina thamani sawa. Alama ya sawa ni mizani. Badilisha upande mmoja peke yake, na kauli si ile uliyoianza nayo. Kutatua ni kumwacha kisichojulikana peke yake. Fanya utendaji ule ule pande zote mbili kwa kila hatua. Rejesha hatua kwa mpangilio wa kinyume. Usemi ulijengwa kwa mpangilio. x ilizidishwa kwa 3, kisha 5 ikaongezwa. Kwa hiyo kujumlisha huo hutolewa kwanza. Somo hili pia linashughulikia visichojulikana pande zote mbili, mabano, na ukaguzi wa kuingiza namba.",
  },

  explanation: [
    {
      heading: "Mlinganyo ni mizani, na kila hatua lazima iuweke sawa",
      paragraphs: [
        "3x + 5 ni usemi. Usemi hauna alama ya sawa. Umejengwa kutoka x kwa hatua mbili. Kwanza zidisha x kwa 3. Kisha ongeza 5. Mlinganyo 3x + 5 = 20 unasema jibu ni 20. Ili kupata x, rudi nyuma kwa njia uliyoijia. Utendaji unaorejesha mwingine ni utendaji kinyume (inverse). Ondoa 5 iliyoongezwa. Kisha rejesha kuzidisha kwa 3. Kila hatua hufanya kazi kwenye upande mzima. Si alama inayoruka juu ya alama ya sawa. Toa 5 upande wa kushoto peke yake, na upande huo hubadilisha thamani. Mlinganyo unavunjika.",
        "Mlinganyo unasema usemi mbili ni sawa. Kwa hiyo utendaji ule ule huwekwa pande zote mbili. Ongeza 7 pande zote mbili za 4x − 7 = 17. Unapata 4x = 24. Pande bado ni sawa, kwa sababu zote ziliongezeka kwa kiasi kile kile. Gawanya pande zote mbili kwa 4. Unapata x = 6. Hii si seti ya kanuni. Ni jinsi mizani inavyotenda. Inashikilia kwa kujumlisha na kutoa. Inashikilia kwa kuzidisha na kugawanya pia. Namba unayoigawanya kwayo lazima isiwe sifuri.",
      ],
    },
    {
      heading: "Rejesha utendaji kwa mpangilio wa kinyume",
      paragraphs: [
        "Mpangilio ni muhimu. Katika 2x + 9 = 21, x ilizidishwa kwa 2. Kisha 9 ikaongezwa. Kujumlisha kulikuwa mwisho, kwa hiyo hutolewa kwanza. Toa 9 pande zote mbili. Unapata 2x = 12. Gawanya kwa 2. Unapata x = 6. Gawanya kwa 2 kwanza, na unapata x + 4.5 = 10.5. Hiyo bado ni kweli. Lakini x hayuko peke yake. Kisha unatoa 4.5, na namba zinakuwa ngumu.",
        "Fikra hiyo hiyo hushughulikia alama ya kutoa na kizidishi hasi. Kizidishi ni namba iliyo mbele ya x. Katika 5 − 2x = 11, muhula wa x unatolewa. Ongeza 2x pande zote mbili. Hiyo mara nyingi ni hatua safi ya kwanza. Unapata 5 = 11 + 2x. Toa 11. Gawanya kwa 2. Unapata x = −3. Njia zaidi ya moja inaweza kufanya kazi. Kila njia lazima iweke mizani sawa. Kila njia lazima iishie na kisichojulikana peke yake. Njia inayoacha x kwenye jibu haijakamilika.",
      ],
    },
    {
      heading: "Visichojulikana pande zote mbili: kusanya mihula ya x kwanza",
      paragraphs: [
        "Wakati x inaonekana pande zote mbili, kusanya mihula ya x upande mmoja. Kusanya namba upande mwingine. Chukua 5x + 3 = 2x + 18. Toa 2x pande zote mbili. Unapata 3x + 3 = 18. Toa 3. Unapata 3x = 15. Gawanya kwa 3. Unapata x = 5. Kwa nini utoe 2x na si 5x? Zote zinaruhusiwa. Kutoa muhula mdogo wa x huacha muhula chanya wa x. Hiyo kawaida ni rahisi zaidi. Chaguo lolote ni sahihi ikiwa hesabu ni sahihi.",
        "Mabano huweka mihula pamoja kama kiasi kimoja. Huongeza hatua, si kanuni mpya. Chukua 3(x + 2) = 15. Unaweza kuzidisha kwanza. Hiyo hutoa 3x + 6 = 15, kisha unatatua. Au gawanya pande zote mbili kwa 3 kwanza. Hiyo hutoa x + 2 = 5. Njia zote mbili ni sahihi. Zidisha wakati mabano ni magumu, au wakati pande zote mbili zina mabano. Gawanya kwanza wakati kizidishi kinagawanya upande mwingine kikamilifu. Chagua kwa kuangalia namba. Usitumie njia moja kila mara.",
      ],
    },
    {
      heading: "Weka jibu tena: ukaguzi ni sehemu ya suluhisho",
      paragraphs: [
        "Suluhisho ni thamani inayofanya mlinganyo wa awali kuwa kweli. Ulipata x = 5 kwa 3x + 5 = 20. Weka 5 upande wa kushoto wa wa awali. Kuweka namba mahali pa herufi huitwa kuingiza namba (substitution). 3 × 5 + 5 = 15 + 5 = 20. Hiyo inakubaliana na upande wa kulia. Ukaguzi huchukua sekunde. Hukamata kosa la alama, kosa la hesabu, na kosa la kukusanya mihula. Ni muhimu zaidi wakati mlinganyo ulitoka kwenye hadithi. Aljebra inaweza kuwa sahihi ilhali mlinganyo unaelezea kitu kisicho sahihi.",
        "Ukaguzi pia huonyesha kwa nini 'isogeze upande na ubadili alama' hakutoshi. Ushauri huo hufanya kazi kwa muhula ulioongezwa au kutolewa. Kutoa muhula pande zote mbili kunaonekana kama kusogeza upande. Lakini hauelezei kuzidisha au kugawanya. Haori sababu ya hatua. Taja utendaji. Sema kwa nini unaenda pande zote mbili. Ndipo unaweza kutatua mlinganyo ambao njia ya mkato haikujengwa kwa ajili yake.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x ni idadi ya vitu katika mfuko, bila kipimo; mlinganyo 3x + 5 = 20 unaonyesha mifuko mitatu na vitu vitano. Inasema kwamba kutoa 5 pande zote kunatoa 3x = 15, kisha kugawanya kwa 3 kunatoa x = 5.",
      notation: "3x + 5 = 20  →  3x = 15  →  x = 5",
      caption:
        "Kila mshale ni utendaji mmoja pande zote mbili. Mizani inashikilia kwa kila hatua. Kwa hiyo mlinganyo wa mwisho unaelezea x ile ile kama wa kwanza.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x ni idadi isiyojulikana, bila kipimo; x ipo pande zote mbili za mlinganyo 5x + 3 = 2x + 18. Inasema kwamba kutoa 2x pande zote na 3 kunatoa 3x = 15, kisha kugawanya kwa 3 kunatoa x = 5.",
      notation: "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      caption:
        "Toa 2x pande zote mbili. Muhula wa x unaondoka upande wa kulia, na usawa bado unashikilia. Kilichobaki ni mlinganyo wenye hatua mbili.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni idadi isiyojulikana, bila kipimo; mlinganyo 3(x + 2) = 15 unaweza kutatuliwa kwa kugawanya kwa 3 kwanza. Inasema kwamba x + 2 = 5, kwa hiyo x = 3, na njia ya kupanua mabano hutoa jibu lile lile.",
      notation: "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   au   x + 2 = 5  →  x = 3",
      caption:
        "Njia mbili zinaonekana tofauti, lakini zote hutumia mizani. Njia fupi ni chaguo kuhusu namba. Si kanuni tofauti.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Tatua 4x − 7 = 17.",
      steps: [
        {
          move: "Ongeza 7 pande zote mbili: 4x = 24.",
          why:
            "Usemi ulijengwa kwa kuzidisha kwa 4, kisha kutoa 7. Kuongeza 7 hurejesha kutoa. Kufanya hivyo pande zote mbili huweka mizani sawa.",
        },
        {
          move: "Gawanya pande zote mbili kwa 4: x = 6.",
          why:
            "Kugawanya kwa 4 hurejesha kuzidisha kwa 4. Kisichojulikana sasa kiko peke yake, kwa hiyo thamani yake ni 6.",
        },
        {
          move: "Angalia kwa kuingiza namba: 4 × 6 − 7 = 24 − 7 = 17.",
          why:
            "Hiyo ni upande wa kulia wa wa awali. Kwa hiyo thamani inatosheleza mlinganyo. Ukaguzi unaojenga upande mwingine unathibitisha jibu. Hufanya zaidi ya kurudia kazi.",
        },
      ],
      answer: "x = 6",
    },
    {
      id: "w2",
      prompt: "Tatua 5x + 3 = 2x + 18.",
      steps: [
        {
          move: "Toa 2x pande zote mbili: 3x + 3 = 18.",
          why:
            "Kukusanya mihula ya x upande mmoja hutoa namna ya hatua mbili ambayo tayari unaweza kutatua. Kutoa 2x ni utendaji mmoja kwenye upande wote wa kila upande.",
        },
        {
          move: "Toa 3 pande zote mbili: 3x = 15.",
          why:
            "3 sasa ni hatua peke yake iliyobaki kwenye muhula wa x. Kuiondoa huacha 3x peke yake.",
        },
        {
          move: "Gawanya pande zote mbili kwa 3: x = 5.",
          why:
            "Kizidishi ni namba iliyo mbele ya x. Kugawanya kwayo huacha x peke yake. Suluhisho ni 5.",
        },
        {
          move: "Angalia: 5 × 5 + 3 = 28 na 2 × 5 + 18 = 28.",
          why:
            "Pande zote mbili za wa awali hutoa 28. Kwa hiyo x = 5 inatosheleza mlinganyo, na kazi inakubaliana.",
        },
      ],
      answer: "x = 5",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Unaweza kutoa namba kutoka upande mmoja, kisha kufanya kitu kile kile baadaye.",
      whyItFails:
        "Alama ya sawa inasema pande zote mbili zina thamani ile ile kwa kila hatua. Badilisha upande mmoja peke yake, na hiyo si kweli. Mlinganyo unaoutatua baadaye ni mlinganyo tofauti. Jibu linaweza kuonekana safi. Halitoshelezi wa awali.",
      correction:
        "Fanya kila utendaji kwenye upande wote wa pande zote mbili. Andika pande zote mbili kwenye kazi yako. Ukaguzi wa kuingiza namba huonyesha hatua ya upande mmoja mara moja.",
      contrast: {
        wrong: "3x + 5 = 20, kwa hiyo 3x = 20 na x = 20/3",
        right: "3x + 5 = 20, kwa hiyo 3x = 15 na x = 5",
      },
    },
    {
      id: "m2",
      belief:
        "Muhula unaposogea upande wa pili wa alama ya sawa, hubadilisha alama kila mara. Hiyo ndiyo kanuni.",
      whyItFails:
        "Kubadili upande si utendaji. Kanuni ni kwamba utendaji ule ule huenda pande zote mbili. Chukua muhula ulioongezwa. Kuutoa pande zote mbili kunaonekana kama kusogeza na kubadilisha alama. Ndiyo sababu njia ya mkato hudumu. Haielezei kugawanya, kuzidisha au mabano. Haori sababu ya kuangalia.",
      correction:
        "Taja utendaji kinyume. Ufanye pande zote mbili. 'Toa 5 pande zote mbili' ni sababu. 'Sogeza 5 upande' huelezea matokeo tu.",
      contrast: {
        wrong: "sogeza 2x upande na ubadili alama yake, kwa hiyo 5x + 2x = 18 + 3",
        right: "toa 2x pande zote mbili, kwa hiyo 3x + 3 = 18",
      },
    },
    {
      id: "m3",
      belief: "3(x + 2) inamaanisha 3x + 2, kwa sababu 3 inazidisha x peke yake.",
      whyItFails:
        "Mabano huweka x + 2 pamoja kama kiasi kimoja. 3 huzidisha kiasi hicho kizima. Kuzidisha hutoa 3x + 6. Poteza 6, na mlinganyo hubadilika. Jibu kisha hushindwa ukaguzi.",
      correction:
        "Zidisha kila muhula ndani ya mabano kwa kizidishi kilicho nje. Jaribu x = 1 kuona tofauti. 3(1 + 2) = 9. Lakini 3 × 1 + 2 = 5.",
      contrast: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Tatua 2x + 9 = 21.",
      hint:
        "9 iliongezwa mwisho, kwa hiyo irejeshe kwanza. Toa 9 pande zote mbili, kisha gawanya kwa 2.",
      answer: "2x = 12, kwa hiyo x = 6. Angalia: 2 × 6 + 9 = 21.",
      feedback: {
        correct:
          "Ulirejesha kujumlisha kabla ya kuzidisha na ukaangalia thamani katika mlinganyo wa awali.",
        incorrect:
          "Toa 9 pande zote mbili kwanza. Kugawanya kabla ya kuondoa 9 huacha sehemu na hakuweki x peke yake.",
      },
    },
    {
      id: "p2",
      prompt: "Tatua 7x − 4 = 3x + 12.",
      hint:
        "Toa 3x pande zote mbili kukusanya mihula ya x, kisha shughulikia namba isiyo na herufi.",
      answer:
        "Toa 3x: 4x − 4 = 12. Ongeza 4: 4x = 16. Gawanya kwa 4: x = 4. Angalia: 7 × 4 − 4 = 24 na 3 × 4 + 12 = 24.",
      feedback: {
        correct:
          "Ulikusanya mihula ya kisichojulikana kwanza na kuweka mlinganyo sawa pande zote mbili katika hatua zote mbili.",
        incorrect:
          "Toa 3x pande zote mbili kwanza, ukipata 4x − 4 = 12. Kisha ongeza 4 na ugawanye kwa 4.",
      },
    },
    {
      id: "p3",
      prompt: "Tatua 2(x + 3) = 14.",
      hint:
        "Unaweza kugawanya pande zote mbili kwa 2 kwanza, au kupanua mabano. Chagua njia moja na uangalie jibu.",
      answer:
        "Kugawanya kwa 2 hutoa x + 3 = 7, kwa hiyo x = 4. Au kupanua hutoa 2x + 6 = 14, kisha 2x = 8 na x = 4. Angalia: 2(4 + 3) = 14.",
      feedback: {
        correct:
          "Ulitumia njia halali na ukaangalia thamani ndani ya mabano ya awali.",
        incorrect:
          "Ukapanua, zidisha mihula yote miwili kwa 2: 2x + 6, si 2x + 3. Kugawanya pande zote mbili kwa 2 kwanza kuniepusha kosa hilo.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Sema kwa nini 5 hutolewa pande zote mbili kabla ya kugawanya kwa 3. Sema kwa nini jibu lazima liangaliwe kwa kuingiza namba.",
      modelAnswer:
        "Usemi 3x + 5 ulijengwa kwa hatua mbili. Kwanza x ilizidishwa kwa 3. Kisha 5 ikaongezwa. Kurejesha ujenzi, rejesha hatua ya mwisho kwanza. Toa 5 pande zote mbili. Hiyo hutoa 3x = 15. Kisha gawanya pande zote mbili kwa 3. Hiyo hutoa x = 5. Kutoa upande wa kushoto peke yake kungevunja mizani. Kwa hiyo utendaji ule ule huenda pande zote mbili. Weka x = 5 katika wa awali. 3 × 5 + 5 = 20. Hiyo inathibitisha kwamba thamani inatosheleza mlinganyo. Hufanya zaidi ya kutoshea ule uliopangwa upya.",
      marking: [
        "Hueleza kwamba utendaji hurejeshwa kwa mpangilio wa kinyume kwa sababu ya mpangilio ambao usemi ulijengwa.",
        "Husema kwamba utendaji ule ule huwekwa pande zote mbili kuhifadhi usawa.",
        "Hupata x = 5 na huonyesha mlinganyo wa kati 3x = 15.",
        "Huangalia kwa kuingiza namba katika mlinganyo wa awali na huonyesha pande zote mbili ni sawa na 20.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Tatua 6x − 5 = 25.",
      modelAnswer: "x = 5",
      marking: [
        "Huongeza 5 pande zote mbili kupata 6x = 30.",
        "Hugawanya pande zote mbili kwa 6 kupata x = 5.",
      ],
      check: { accepted: ["x = 5", "x=5", "5"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Tatua 4x + 7 = 2x + 19.",
      modelAnswer: "x = 6",
      marking: [
        "Hutoa 2x pande zote mbili kupata 2x + 7 = 19.",
        "Hutoa 7 na hugawanya kwa 2 kupata x = 6.",
      ],
      check: { accepted: ["x = 6", "x=6", "6"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mkataba wa simu unagharimu £25 kwa mwezi pamoja na £0.10 kwa dakika ya simu. Mkataba wa pili unagharimu £40 kwa mwezi pamoja na £0.05 kwa dakika. Baada ya dakika ngapi mikataba yote miwili inagharimu kiasi kile kile, na gharama hiyo ni kiasi gani?",
      whyItTransfers:
        "Somo hili hutatua mlinganyo wenye vizidishi vya namba. Hapa mwanafunzi anapaswa kutengeneza usemi zote mbili kutoka kwa ada, kuzilinganisha, kutatua mlinganyo unaotokana na desimali upande mmoja, kisha kufasiri jibu kama idadi ya dakika na gharama. Muundo ni ule ule, lakini mlinganyo na maana ya jibu havijaachwa wazi.",
      answer:
        "Acha m iwe idadi ya dakika. Mkataba wa kwanza unagharimu 25 + 0.10m na wa pili unagharimu 40 + 0.05m. Zilinganishe: 25 + 0.10m = 40 + 0.05m. Toa 0.05m: 25 + 0.05m = 40. Toa 25: 0.05m = 15. Gawanya kwa 0.05: m = 300. Gharama ni 25 + 0.10 × 300 = £55, na mkataba wa pili hutoa 40 + 0.05 × 300 = £55, kwa hiyo yote mawili yanakubaliana kwa dakika 300 na £55.",
      marking: [
        "Hutengeneza usemi zote mbili kwa usahihi, pamoja na malipo ya kudumu na kiwango kilichozidishwa kwa idadi ya dakika.",
        "Hulinganisha usemi na kukusanya mihula ya kigeu upande mmoja.",
        "Hutatua kwa usahihi hadi dakika 300, akishughulikia kizidishi cha desimali.",
        "Hufasiri jibu kwa vipimo na huangalia gharama katika mikataba yote miwili.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Tatua 2x + 7 = 19.",
      answer: "2x = 12, kwa hiyo x = 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Tatua 5x − 3 = 2x + 9.",
      answer:
        "Toa 2x: 3x − 3 = 9. Ongeza 3: 3x = 12. Gawanya kwa 3: x = 4.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Kwa nini utendaji ule ule lazima utumike pande zote mbili za mlinganyo?",
      answer:
        "Kwa sababu mlinganyo unasema pande mbili ni sawa; kubadilisha upande mmoja peke yake huharibu usawa huo na hutoa mlinganyo tofauti.",
      when: "month-later",
    },
  ],

  summary: [
    "Mlinganyo ni mizani. Kila utendaji huenda upande wote wa pande zote mbili.",
    "Rejesha hatua kwa mpangilio wa kinyume. Kwa 3x + 5 = 20, toa 5 kabla ya kugawanya kwa 3.",
    "x ikiwa pande zote mbili, kusanya mihula ya x upande mmoja. Kusanya namba upande mwingine. Kisha tatua mlinganyo wa hatua mbili.",
    "Weka jibu tena katika mlinganyo wa awali. Ukaguzi ni sehemu ya kutatua, si nyongeza.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila mlinganyo husomwa kwa sauti kama utendaji kwa maneno na pia kwa alama, na kila hatua huandikwa kwenye mstari wake ili mfululizo usipoteze katika aya yenye msongamano.",
    },
    {
      need: "low-vision",
      alternative:
        "Mizani hufafanuliwa kwa maneno na mlinganyo umewekwa katika kizuizi kikubwa chenye utofautishaji mkubwa wa rangi; hakuna maana inayotegemea kipeo kidogo au rangi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Somo hutumia mfano mmoja uliofanyiwa kwa kila wazo na huweka utendaji upande wa kushoto wa kila mstari, na sababu hutajwa kando badala ya kuwekwa ndani ya mlinganyo.",
    },
    {
      need: "motor",
      alternative:
        "Mazoezi yote huandikwa au huchaguliwa; hakuna kuburuta mihula kuvuka mizani kunakohitajika.",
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
        "Maelezo yote, mifano, mazoezi na tathmini ni ya awali ya OpenMind.",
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
      authoredAt: "2026-11-08",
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
