import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 49 — Hausa draft of fraction-ops.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fraction-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: adding, subtracting, multiplying and dividing fractions, including improper fractions and mixed numbers",
    level: "Key Stage 2 to Key Stage 3",
    note: "An tsara manufar bisa ga abin da aka wallafa a cikin kayan karatu; ba a rubuta wani yanki na ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka haɗa kuma ka debe juzu'ai masu lambar ƙasa daban-daban. Ka sake rubuta su da lambar ƙasa ɗaya da farko. Ka faɗi dalilin da ya sa ba a iya haɗa lambobin sama kafin girmansu ya yi daidai.",
      evidence:
        "Ɗalibin ya sake rubuta kashi ɗaya cikin uku da kashi ɗaya cikin huɗu a matsayin kashi huɗu cikin goma sha biyu da kashi uku cikin goma sha biyu, ya ba da kashi bakwai cikin goma sha biyu, kuma ya ce dole girmansu ya fara daidaita kafin a haɗa adadin.",
    },
    {
      statement:
        "Ka ninka juzu'ai biyu na ainihi da suka fi ƙasa da ɗaya. Juzu'in da ya fi ƙasa da ɗaya shi ne wanda lambar samansa ta fi ta ƙasa ƙanƙanta. Ka karanta ninkawa a matsayin ɓangare na adadi. Ka faɗi dalilin da ya sa amsar ta fi kowane juzu'i ƙanƙanta. Sa'an nan ka faɗi dalilin da ya sa wani abin ninkawa da ya fi ɗaya ke sa ta fi girma.",
      evidence:
        "Ɗalibin ya lissafa kashi biyu cikin uku na kashi uku cikin biyar a matsayin kashi shida cikin goma sha biyar, ya sauƙaƙe shi zuwa kashi biyu cikin biyar, kuma ya bayyana cewa ɓangare na ɓangare ya fi ƙanƙanta. Ya kuma lissafa kashi uku cikin biyu sau kashi takwas cikin uku a matsayin huɗu, kuma ya bayyana cewa abin da ya fi ɗaya ya sa sakamakon ya fi kashi takwas cikin uku girma.",
    },
    {
      statement:
        "Ka raba da juzu'i. Ka tambaya nawa ne na mai rabawa za su iya shiga ciki. Yi amfani da wannan don faɗin dalilin da ya sa ake juya juzu'i na biyu a ninka.",
      evidence:
        "Ɗalibin ya amsa kashi biyu cikin uku a raba da kashi ɗaya cikin shida a matsayin 4, yana mai cewa kashi huɗu cikin shida na shiga cikin kashi biyu cikin uku, kuma ya tabbatar da haka da kashi biyu cikin uku a ninka da shida bisa ɗaya.",
    },
    {
      statement:
        "Ka mai da adadi gauraye juzu'i mara kyau wanda lambar samansa ta fi ko daidai da ta ƙasa. Adadi gauraye shi ne cikakkiyar lamba da juzu'i tare. Ka mai da adadi gauraye juzu'i kafin ka haɗa, ka debe, ka ninka ko ka raba.",
      evidence:
        "Ɗalibin ya mai da 2 3/4 zuwa 11/4, ya haɗa 1 1/2 a matsayin 6/4 ya sami 17/4 = 4 1/4, kuma ya bayyana dalilin da ya sa ba za a iya haɗa gabaɗikan sassan kawai da juzu'in da bai dace ba a bar shi a haka ba.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "Me 4 a cikin kashi uku cikin huɗu yake gaya maka?",
        answer: "Cewa an raba gaba ɗaya zuwa sassa huɗu daidai, kowane sashe kuma kashi ɗaya cikin huɗu ne.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "Kashi ɗaya cikin biyu da kashi uku cikin shida adadi ɗaya ne?",
        answer: "I, domin ninka sama da ƙasa da uku yana canza yadda ake rubutu, ba abin da yake daraja ba.",
        targets: ["fractions"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani girke-girke yana neman kashi biyu cikin uku na kofi. A kan kofin an yi alama a goma sha biyu. Babu laifi. Kashi biyu cikin uku ba adadi dabam ba ne a goma sha biyu. Adadi ɗaya ne, sai dai girmansa ya bambanta. Yawancin kuskuren juzu'ai kan girman ɓangare ne, ba kan lissafi ba.",
    why:
      "Lambar ƙasa tana gaya girman ɓangare ɗaya. Lambar sama tana ƙidaya ɓangarori nawa kake da su. Za ka iya haɗa adadi ne kawai lokacin da girmansu ya yi daidai. Mita uku da mita huɗu suna haɗuwa zuwa mita bakwai. Mita uku da santimita huɗu ba su zama bakwai na wani abu ba har sai ka mai da ɗaya. Juzu'ai haka suke. Da zarar ka ga haka, ayyukan huɗu suna biyan ka. Ba su zama ƙa'idodin da za a haddace ba.",
  },

  explanation: [
    {
      heading: "Lambar ƙasa tana nuna girma",
      paragraphs: [
        "Juzu'i yana ɗauke da bayanai biyu. Lambar da ke ƙasa, wadda ake kira lambar ƙasa, tana gaya girman ɓangare ɗaya. Kashi ɗaya cikin huɗu ya fi kashi ɗaya cikin shida girma, domin ana raba gaba ɗaya zuwa ƙananan ɓangarori kaɗan. Lambar da ke sama, wadda ake kira lambar sama, tana ƙidaya ɓangarori nawa kake da su. Kashi uku cikin huɗu da kashi ɗaya cikin huɗu haɗuwarsu daidai ne. Dukansu suna amfani da girman ɓangare ɗaya, don haka ɓangarori huɗu suka zama gaba ɗaya. Kashi ɗaya cikin uku da kashi ɗaya cikin huɗu ba irin wannan haɗuwa ba ne. Girman ɓangarorin da ake ƙidaya ya bambanta.",
        "Awo haka yake aiki. Mita uku da mita huɗu duk suna haɗuwa zuwa mita bakwai. Mita uku da santimita huɗu ba su zama bakwai na wani abu ba har sai ka mai da ɗaya. Haɗuwa kamar kashi ɗaya cikin uku da kashi ɗaya cikin huɗu dole a sake rubuta ta da farko. Kafin haka adadin ba su da ma'ana ɗaya. Ganin cewa girman ya bambanta shi ne abu mai wahala. Lissafin da ke bayan haka kuwa ƙidaya ta yau da kullum ce.",
      ],
    },
    {
      heading: "Lambar ƙasa ɗaya tana canza suna, ba adadi ba",
      paragraphs: [
        "Ka ninka sama da ƙasa da lamba ɗaya. Girman da adadin suna canzawa tare. Darajar ba ta canzawa. Kashi ɗaya cikin uku yana zama kashi huɗu cikin goma sha biyu idan ka ninka lambobin biyu da huɗu. Ƙananan ɓangarorin sun fi girmansu sau huɗu ƙanƙanta. Adadinsu kuma ya ninka sau huɗu. Kashi ɗaya cikin huɗu yana zama kashi uku cikin goma sha biyu idan ka ninka duka lambobin da uku. Yanzu juzu'in biyu suna ƙidaya goma sha biyu. Wannan lambar ƙasa ɗaya da suke raba shi ake kira lambar ƙasa ɗaya (common denominator).",
        "Kowane ninkin lamba da ya zama na kowa zai yi aiki. Ƙaramin ninkin lamba na kowa yana sa adadi ya kasance ƙanana. Shi ne ƙaramin lambar da lambobin ƙasa biyu suke rabawa daidai. Goma sha biyu na aiki da uku da huɗu. Ashirin da huɗu ma na aiki, amma dole a sauƙaƙe a ƙarshe. Ɗebewa na buƙatar irin wannan sake rubutawa. Cire adadin ɓangarori yana buƙatar girman ɓangarorin ya daidaita. Kada ka taɓa haɗa lambobin ƙasa tare. Haɗa girma biyu yana ƙirƙirar girman da ba na kowane juzu'i ba.",
      ],
    },
    {
      heading: "Ninkawa na nufin na; rabawa na nufin nawa ne suka shiga",
      paragraphs: [
        "Kashi biyu cikin uku na kashi uku cikin biyar yana nufin ɓangare na ɓangare. Dukansu juzu'ai ne da suka fi ƙasa da ɗaya, don haka amsar dole ta fi kowane ɗaya ƙanƙanta. Ka ninka adadin, ka kuma ninka girman. Kashi shida cikin goma sha biyar yana sauƙaƙewa zuwa kashi biyu cikin biyar. Hoton shi ne murabba'i da aka raba zuwa ginshiƙai biyar da layuka uku. An yi inuwa a ginshiƙai biyu da layuka uku. Haɗuwar ita ce kashi shida cikin goma sha biyar. Karanta shi a matsayin 'na' yana nuna dalilin da ya sa amsar na iya zama ƙanƙanta. Rabin rabi kashi ɗaya cikin huɗu ne, ba ɗaya ba. Ƙa'idar tana da sharadi. Idan ɗaya daga cikin abubuwan ninkawa ya fi ɗaya, sakamakon ya fi ɗayan girma. Kashi uku cikin biyu sau kashi takwas cikin uku huɗu ne. Huɗu ya fi kashi takwas cikin uku girma. Kashi uku cikin biyu yana nufin guda ɗaya da rabi, ba ɓangare ba.",
        "Rabawa tana yin tambaya dabam. Nawa ne na mai rabawa zai shiga cikin abin da ake rabawa? Kashi biyu cikin uku a raba da kashi ɗaya cikin shida yana tambaya nawa ne kashi ɗaya cikin shida za su shiga cikin kashi biyu cikin uku. Amsar huɗu ce, domin kashi biyu cikin uku kashi huɗu cikin shida ne. Shi ya sa juya juzu'i na biyu a ninka yana ba da adadi ɗaya. Juya shi ake kira ninkawa da juzu'in juyawa (reciprocal). Ninka da shida bisa ɗaya yana ƙidaya shida kai tsaye. Rabawa da juzu'i da ya fi ƙasa da ɗaya tana ba da amsa da ta fi abin da ake rabawa girma. Ka duba haka kafin ka amince da lissafin.",
      ],
    },
    {
      heading: "Adadi gauraye da juzu'i mara kyau suna nuna adadi ɗaya",
      paragraphs: [
        "Biyu da kashi uku cikin huɗu yana nufin gaba biyu da kashi uku cikin huɗu. Wannan shi ne adadi gauraye. Kowane gaba cikakke kashi huɗu cikin huɗu ne. Gaba biyu kashi takwas cikin huɗu ne. Kashi takwas cikin huɗu da kashi uku cikin huɗu kashi goma sha ɗaya cikin huɗu ne. Wannan shi ne juzu'i mara kyau. Lambar sama ta fi ta ƙasa girma. Siffar gauraye tana nuna girman da sauri. Siffar mara kyau tana ba da adadi ɗaya na girman ɓangare ɗaya. Ayyukan huɗu suna buƙatar haka. Babu wanda ya fi ɗayan daidai. Canza daga ɗaya zuwa ɗayan ba ya canza lambar.",
        "Ka haɗa biyu da kashi uku cikin huɗu da ɗaya da rabi. Ka fara mai da duka biyun. Biyu da kashi uku cikin huɗu kashi goma sha ɗaya cikin huɗu ne. Ɗaya da rabi kashi uku cikin biyu ne, wanda shi ne kashi shida cikin huɗu. Jimillar kashi goma sha bakwai cikin huɗu ne. Kashi goma sha shida cikin huɗu gaba huɗu ne. Kashi ɗaya cikin huɗu ya rage. Don haka amsar huɗu da kashi ɗaya cikin huɗu ce. Haɗa gabaɗikan sassan daban da juzu'ai yana ba da uku da kashi biyar cikin huɗu. Wannan ma huɗu da kashi ɗaya cikin huɗu ne, amma sai bayan ka canza kashi biyar cikin huɗu. Tsayawa a uku da kashi biyar cikin huɗu yana barin juzu'i mara kyau a cikin adadi gauraye.",
        "Ninkawa da rabawa ma suna farawa daga siffar mara kyau. Ɗaya da rabi sau biyu da kashi biyu cikin uku shi ne kashi uku cikin biyu sau kashi takwas cikin uku. Wannan shi ne kashi ashirin da huɗu cikin shida, ko huɗu. Ninka gabaɗikan sassan daban da juzu'ai yana ba da biyu da kashi ɗaya cikin uku. Wannan ba huɗu ba ne. Adadi gauraye lamba ɗaya ce. Ba za ka iya ninka sassansa a daban ba.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "An sake rubuta juzu'in biyu cikin goma sha biyu. Adadin yanzu yana nufin girman ɓangare ɗaya.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "An ninka sama da ƙasa kowanne da lamba ɗaya. Darajar ba ta canza ba. Sai girman ɓangarori ya canza.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Murabba'i da aka raba zuwa ginshiƙai biyar da layuka uku. An yi inuwa a uku cikin ginshiƙai biyar. An yi inuwa a biyu cikin layuka uku. Haɗuwar kashi shida cikin goma sha biyar na gaba ɗaya ne.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "Haɗuwar ita ce ɓangare na ɓangare. Jadawalin yana nuna dalilin da ya sa adadi ke ninkawa. Ita ce biyu cikin layuka uku, a cikin uku cikin ginshiƙai biyar.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "An nuna kashi biyu cikin uku a cikin shida. Kowane uku kashi biyu cikin shida ne. Don haka kashi biyu cikin uku kashi huɗu cikin shida ne.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Ka ƙidaya shida har zuwa kashi biyu cikin uku. Huɗu ne. Wannan shi ne amsar rabawa a matsayin tambayar shiga. Ba za ka buƙaci juya komai ba.",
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
          jump: { from: 0, to: 2 / 3, label: "huɗu cikin shida" },
        },
        caption:
          "Kibiya tana ƙidaya shida daga 0 zuwa 2/3. Huɗu sun shiga daidai. Alamar 2/3 ta sauka a kan kashi na huɗu. Don haka adadin ya amsa 2/3 ÷ 1/6. Kana auna nisa. Ba ka juya komai ba.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka lissafa 1/3 + 1/4.",
      steps: [
        {
          move: "Girman ɓangarorin ya bambanta. Uku da huɗu ba za a ƙidaya su tare ba.",
          why:
            "Adadi yana da ma'ana ne kawai idan girman ya daidaita. Sake rubuta haɗuwar kafin ka haɗa.",
        },
        {
          move: "Sake rubuta duka biyu cikin goma sha biyu. 1/3 = 4/12, bayan ninka sama da ƙasa da 4. 1/4 = 3/12, bayan ninka da 3.",
          why:
            "Lamba ɗaya tana canza girma da adadi tare. Darajar ba ta canzawa.",
        },
        {
          move: "Ka haɗa adadin goma sha biyu. 4/12 + 3/12 = 7/12. Ka duba amsar tana tsakanin kashi ɗaya cikin uku da rabi.",
          why:
            "Goma sha biyu yanzu girman ɗaya ne, don haka wannan ƙari ne na yau da kullum. Ƙiyasin yana tabbatar da girman sakamakon.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Ka lissafa 2/3 ÷ 1/6, ka kuma bayyana dalilin da ya sa amsar ta fi 2/3 girma.",
      steps: [
        {
          move: "Ka karanta rabawa a matsayin tambaya. Kashi ɗaya cikin shida nawa ne za su shiga cikin kashi biyu cikin uku?",
          why:
            "Karanta shiga yana mai da ƙa'ida ta zama ƙidaya. Yana nuna abin da amsar take aunawa kafin ka motsa wata alama.",
        },
        {
          move: "Sake rubuta kashi biyu cikin uku cikin shida. 2/3 = 4/6, domin kowane uku kashi biyu cikin shida ne.",
          why:
            "Lambar ƙasa ɗaya tana sa adadi ya zo daidai. Yana yin aiki ɗaya da lokacin da kake haɗawa.",
        },
        {
          move: "Ka ƙidaya. Kashi huɗu cikin shida sun shiga, don haka amsar 4 ce. Tabbatar da 2/3 × 6/1 = 12/3 = 4.",
          why:
            "Juya mai rabawa yana ninka da adadin shida da ke cikin gaba ɗaya. Wannan shi ne adadi ɗaya, a kai tsaye.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Ka lissafa 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Ka mai da adadi gauraye biyu zuwa juzu'ai marasa kyau. 3 1/3 = 10/3 da 2 1/2 = 5/2.",
          why:
            "Kowane gaba yana ƙara lambar ƙasa ɗaya da ta juzu'in. Gaba uku kashi tara cikin uku ne. Gaba biyu kashi huɗu cikin biyu ne. Adadi ɗaya na kowane girman ɓangare yana sa haɗuwa ta yiwu.",
        },
        {
          move: "Yi amfani da lambar ƙasa ɗaya shida. 10/3 = 20/6 da 5/2 = 15/6. Jimillar 35/6 ce.",
          why:
            "Uku da biyu girme-girmensu ya bambanta. Za ka iya haɗa adadi na girman ɗaya ne kawai. Shida ita ce ƙaramar lambar da lambobin ƙasa biyun suke rabawa.",
        },
        {
          move: "Ka mai da 35/6 zuwa adadi gauraye. 35 ÷ 6 = 5 saura 5. Amsar 5 5/6 ce.",
          why:
            "Shida cikin shida gaba ɗaya ne. Shida cikin shida na goma sha uku zai zama gaba shida. Kashi talatin da biyar cikin shida gaba biyar ne da kashi biyar cikin shida. Wannan shi ne adadi ɗaya a siffar da tambayar ta yi amfani da ita.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Ka kwatanta sakamakon ninkawa biyu: 2/3 × 3/5 da 3/2 × 8/3. Ka faɗi wanne ya fi girma kafin ka lissafa. Sa'an nan ka lissafa duka biyun, ka bayyana bambancin.",
      steps: [
        {
          move:
            "Ka duba abubuwan ninkawa da farko. A cikin 2/3 × 3/5 duka juzu'ai ne da suka fi ƙasa da ɗaya. A cikin 3/2 × 8/3 abin ninkawa 3/2 ya fi ɗaya.",
          why:
            "Ƙa'idar girma tana dogara ga abubuwan ninkawa, ba ga kalmar ninkawa ba. Juzu'in da ya fi ƙasa da ɗaya yana ɗaukar ɓangare. Abin ninkawa da ya fi ɗaya yana ɗaukar fiye da guda ɗaya.",
        },
        {
          move:
            "Domin 2/3 × 3/5, ka ninka adadi da girman. 2 × 3 a bisa 3 × 5 yana ba da 6/15. Wannan yana sauƙaƙewa zuwa 2/5. Ya fi 2/3 da 3/5 ƙanƙanta.",
          why:
            "Kashi biyu cikin uku na kashi uku cikin biyar ɓangare ne na kashi uku cikin biyar. Wannan ɓangaren ya fi kashi biyu cikin uku ƙanƙanta, domin kashi uku cikin biyar ya fi ɗaya ƙanƙanta. Kwatancin biyu suna aiki lokacin da abubuwan ninkawa biyu suka fi ƙasa da ɗaya.",
        },
        {
          move:
            "Domin 3/2 × 8/3, ka ninka. 3 × 8 a bisa 2 × 3 yana ba da 24/6, wanda shi ne 4. Wannan ya fi 8/3 girma, ba ƙanƙanta ba.",
          why:
            "Kashi uku cikin biyu guda ɗaya da rabi ne. Guda ɗaya da rabi na kashi takwas cikin uku dole ya fi kashi takwas cikin uku yawa. Sakamakon ba ɓangare na ɓangare ba ne a nan.",
        },
        {
          move:
            "Ka faɗi ƙa'idar tare da sharadinta. Juzu'ai biyu masu kyau da suka fi ƙasa da ɗaya suna ninkawa zuwa sakamako da ya fi kowane abin ninkawa ƙanƙanta. Wani abin ninkawa da ya fi ɗaya na iya sa sakamakon ya fi girma.",
          why:
            "Sharadin wani ɓangare ne na ƙa'idar. Cewa ninkawa koyaushe tana sa juzu'ai ƙanƙanta zai ci karo da sakamako na biyu. Sannan ɗalibi ba zai iya sanin amsar da zai amince da ita ba.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, ya fi abubuwan biyu ƙanƙanta; 3/2 × 8/3 = 4, ya fi 8/3 girma",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Ka haɗa sama da ƙasa: kashi ɗaya cikin uku da kashi ɗaya cikin huɗu kashi biyu cikin bakwai ne.",
      whyItFails:
        "Lambar ƙasa tana nuna girman ɓangare. Haɗa lambobin ƙasa yana ƙirƙirar girman da ba ya wanzu, kashi ɗaya cikin bakwai, wanda ya fi ɓangarorin biyu ƙanƙanta. Jimillar juzu'ai biyu masu kyau dole ta fi kowane ɗaya girma. Kashi biyu cikin bakwai ya fi kashi ɗaya cikin uku ƙanƙanta. Don haka amsar ba za ta iya zama daidai ba. An haɗa adadi yayin da girman ya bambanta. Ƙidaya ba ta yarda da haka ba.",
      correction:
        "Sake rubuta juzu'in biyu da lambar ƙasa ɗaya da farko. Sa'an nan ka haɗa lambobin sama kawai. Kashi ɗaya cikin uku da kashi ɗaya cikin huɗu sun zama kashi huɗu cikin goma sha biyu da kashi uku cikin goma sha biyu. Haɗuwarsu kashi bakwai cikin goma sha biyu ne.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, haɗa lambobin sama da lambobin ƙasa",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, ƙidaya goma sha biyu",
      },
    },
    {
      id: "m2",
      belief: "Ka raba sama da ƙasa kuma. Kashi biyu cikin uku a raba da kashi ɗaya cikin shida kashi biyu cikin goma sha takwas ne.",
      whyItFails:
        "Wannan lissafin yana amsa tambaya dabam. Yana ɗaukar kashi biyu cikin goma sha takwas na juzu'i na farko. Ba ya ƙidaya nawa ne kashi ɗaya cikin shida za su shiga ciki. Kashi biyu cikin uku yana ɗauke da kashi huɗu cikin shida. Amsar dole ta fi kashi biyu cikin uku girma, domin mai rabawa ya fi ƙasa da ɗaya. Kashi biyu cikin goma sha takwas ya fi lambobin biyu da ke cikin tambayar ƙanƙanta. Wannan ita ce alamar cewa an karanta aikin da kuskure.",
      correction:
        "Ka karanta rabawa a matsayin nawa ne na mai rabawa suka shiga. Ka ƙidaya su a kan lambar ƙasa ɗaya. Ko kuma ka juya mai rabawa ka ninka. Kashi biyu cikin uku sau shida bisa ɗaya yana ba da huɗu.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, raba sama da ƙasa",
        right: "2/3 ÷ 1/6 = 4, domin kashi huɗu cikin shida suna shiga cikin kashi biyu cikin uku",
      },
    },
    {
      id: "m3",
      belief: "Ka ninka gabaɗikan sassan, sa'an nan sassan juzu'ai. Don haka 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "Adadi gauraye lamba ɗaya ce. Ba cikakkiyar lamba ba ce da juzu'i dabam da za a ninka shi kaɗai. Ɗaya da rabi kashi uku cikin biyu ne. Biyu da kashi biyu cikin uku kashi takwas cikin uku ne. Sakamakon ninkawarsu kashi ashirin da huɗu cikin shida ne, wanda shi ne huɗu. Ninka ɗaya da biyu, da rabi da kashi biyu cikin uku, yana ba da biyu da kashi ɗaya cikin uku. Wannan ya fi ƙanƙanta da yawa, domin an bar yawancin kowane abin ninkawa a waje.",
      correction:
        "Ka fara mai da kowane adadi gauraye zuwa juzu'i mara kyau. Sa'an nan ka ninka sama da ƙasa. Ka sauƙaƙe. Ka sake mai da shi zuwa adadi gauraye ne kawai idan tambayar ta nemi hakan.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, ninka gabaɗikan sassan da juzu'ai daban",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka lissafa 1/2 + 1/5.",
      hint: "Rabi da biyar girme-girmensu ya bambanta; sami girman da za a iya rubuta duka biyun a ciki.",
      answer: "7/10, domin rabi kashi biyar cikin goma ne, kashi ɗaya cikin biyar kuma kashi biyu cikin goma ne",
      feedback: {
        correct: "An sake rubuta juzu'in biyu cikin goma kafin a haɗa kowane adadi.",
        incorrect:
          "Goma tana aiki da rabi da biyar: rabi kashi biyar cikin goma ne, kashi ɗaya cikin biyar kuma kashi biyu cikin goma ne, don haka jimillar kashi bakwai cikin goma ce.",
      },
    },
    {
      id: "p2",
      prompt: "Ka lissafa 2/3 × 3/4.",
      hint: "Ka karanta shi a matsayin kashi biyu cikin uku NA kashi uku cikin huɗu, don haka amsar dole ta fi duka biyu ƙanƙanta.",
      answer: "1/2, domin kashi shida cikin goma sha biyu yana sauƙaƙewa zuwa rabi",
      feedback: {
        correct: "An ninka adadi, an sauƙaƙe sakamakon, kuma an duba girman da juzu'in biyu.",
        incorrect:
          "Ninka adadi yana ba da kashi shida cikin goma sha biyu, wanda yana sauƙaƙewa zuwa rabi, kuma rabi ya fi juzu'in biyu ƙanƙanta.",
      },
    },
    {
      id: "p3",
      prompt: "Ka lissafa 3/4 ÷ 1/8.",
      hint: "Ka tambaya nawa ne kashi ɗaya cikin takwas za su shiga cikin kashi uku cikin huɗu.",
      answer: "6, domin kashi uku cikin huɗu kashi shida cikin takwas ne",
      feedback: {
        correct: "An amsa rabawa a matsayin ƙidaya takwas, don haka ba a buƙaci ƙa'ida ba.",
        incorrect:
          "Kowane huɗu yana ɗauke da kashi biyu cikin takwas, don haka uku cikin huɗu suna ɗauke da shida, kuma shida cikin takwas duka kashi uku cikin huɗu ne.",
      },
    },
    {
      id: "p4",
      prompt: "Ka lissafa 2 1/4 × 1 1/3.",
      hint: "Ka mai da adadi gauraye biyu zuwa juzu'ai marasa kyau kafin ninkawa. Biyu da kashi ɗaya cikin huɗu kashi tara cikin huɗu ne, ɗaya da kashi ɗaya cikin uku kuma kashi huɗu cikin uku ne.",
      answer: "3, domin 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "An fara mai da adadi gauraye biyun, don haka ba a iya yin kuskuren ninka gabaɗikan sassan daban ba.",
        incorrect:
          "Biyu da kashi ɗaya cikin huɗu 9/4 ce, ɗaya da kashi ɗaya cikin uku kuma 4/3 ce. Ninkawa yana ba da 36/12, wanda yana sauƙaƙewa zuwa 3; ninka gabaɗikan sassan da juzu'ai daban yana ba da 2 1/12 kuma ba adadi ɗaya ba ne.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka lissafa 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Yana sake rubuta juzu'in biyu da lambar ƙasa ɗaya goma maimakon haɗa lambobin sama da lambobin ƙasa.",
        "Yana ba da kashi tara cikin goma, wanda ya fi rabi girma kamar yadda ya kamata.",
      ],
      check: { accepted: ["9/10", "0.9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya rubuta cewa kashi ɗaya cikin uku da kashi ɗaya cikin huɗu kashi biyu cikin bakwai ne, kuma ya ce ya haɗa sama da ƙasa. Ka bayyana dalilin da ya sa amsar ba za ta iya zama daidai ba, sa'an nan ka ba da jimillar daidai.",
      modelAnswer:
        "Haɗa lambobin ƙasa yana haɗa girman ɓangarori biyu, wanda yake ƙirƙirar girman kashi ɗaya cikin bakwai wanda ba na kowane juzu'i ba ne. Jimillar juzu'ai biyu masu kyau dole ta fi kowane abin haɗawa girma, kuma kashi biyu cikin bakwai ya fi kashi ɗaya cikin uku ƙanƙanta, don haka ya gaza dubawa da ba ya buƙatar lissafi. Dole a fara rubuta juzu'in a cikin girman ɓangare ɗaya: kashi ɗaya cikin uku kashi huɗu cikin goma sha biyu ne, kashi ɗaya cikin huɗu kuma kashi uku cikin goma sha biyu ne, waɗanda suke haɗuwa zuwa kashi bakwai cikin goma sha biyu.",
      marking: [
        "Yana faɗin cewa lambobin ƙasa suna nuna girman ɓangarori kuma ba za a haɗa su ba.",
        "Yana yin amfani da duban girma: jimillar dole ta fi kowane juzu'i girma.",
        "Yana sake rubuta juzu'in biyu cikin goma sha biyu kuma yana ba da kashi bakwai cikin goma sha biyu.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka lissafa 4 1/5 − 2 3/4. Ka ba da amsar a matsayin adadi gauraye.",
      modelAnswer: "1 9/20",
      marking: [
        "Yana mai da adadi gauraye biyu zuwa juzu'ai marasa kyau: 21/5 da 11/4.",
        "Yana amfani da lambar ƙasa ɗaya 20 kuma yana debe 55/20 daga 84/20 don samun 29/20.",
        "Yana mai da 29/20 zuwa 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Wani mai yin burodi yana da kilogram 3 3/4 na gari. Kowane cikakken lid na kek yana amfani da kilogram 2/3. Ka lissafa adadin cikakkun lid. Ka nemo yawan gari da ya rage.",
      modelAnswer:
        "3 3/4 = 15/4. Rabawa da 2/3 daidai take da ninkawa da 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Don haka za a iya yin lid cikakku 5. Lid biyar suna amfani da 5 × 2/3 = 10/3 kg. Garin da ya rage shi ne 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 da ke cikin 5 5/8 kashi biyar cikin takwas ne na lid, ba kashi biyar cikin takwas na kilogram ba.",
      marking: [
        "Yana mai da 3 3/4 zuwa juzu'i mara kyau 15/4 (M1).",
        "Yana maye gurbin rabawa da 2/3 da ninkawa da juzu'in juyawarsa 3/2, ko kuma yana amfani da rabawa daidai da lambar ƙasa ɗaya (M1).",
        "Yana ba da 45/8 ko 5 5/8 (A1).",
        "Yana fassara sakamakon a matsayin lid cikakku 5 (A1).",
        "Yana nemo nauyin da ya rage a matsayin 5/12 kg, yana bambanta shi da ɓangaren juzu'i na adadin lid (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka rubuta 3 3/4 a matsayin juzu'i mara kyau.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75"],
            explanation:
              "Gaba uku cikakku kashi goma sha biyu cikin huɗu ne, kuma ƙarin kashi uku cikin huɗu yana sa kashi goma sha biyar cikin huɗu. Don haka 3 3/4 = 15/4. Lambar ƙasa ta kasance huɗu domin ɓangarorin har yanzu huɗu ne.",
          },
          {
            id: "b",
            prompt:
              "Ka lissafa 3 3/4 ÷ 2/3. Nuna aikin ka, ka ba da amsar a matsayin adadi gauraye.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Nuna yadda aka mai da rabawa zuwa ninkawa da juzu'in juyawa, ko kuma rabawa daidai da lambar ƙasa ɗaya.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "rabawa daidai da 2/3 (ninkawa da 3/2 ko raba takwas a cikin goma sha biyu)",
            },
            explanation:
              "15/4 ÷ 2/3 yana nufin nawa ne kashi biyu cikin uku za su shiga cikin goma sha biyar cikin huɗu. Rabawa da juzu'i ninkawa ce da juzu'in juyawarsa: 15/4 × 3/2 = 45/8. Kashi arba'in da biyar cikin takwas gaba biyar ne da kashi biyar cikin takwas, don haka 5 5/8. Hanyar lambar ƙasa ɗaya tana ba da adadi ɗaya: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. Juzu'in juyawa 3/2 ne, ba 2/3 ba: tambayar ba tana neman kashi biyu cikin uku na garin ba.",
          },
          {
            id: "c",
            prompt: "Lid cikakku nawa ne mai yin burodin zai iya yin?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 batches", "five"],
            explanation:
              "Rabawa tana ba da lid 5 5/8. Lid cikakku biyar suna amfani da 5 × 2/3 = 10/3 = 3 1/3 kg, kuma garin da ya rage bai isa wani lid na 2/3 kg ba. Don haka mai yin burodin zai iya yin lid cikakku 5. Ɓangaren juzu'i na sakamakon juzu'i ne na lid, ba adadin kilogram ba.",
          },
          {
            id: "d",
            prompt:
              "Yawan gari nawa ya rage? Ka ba da amsar a kilogram.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417"],
            unit: "kg",
            explanation:
              "Lid biyar suna amfani da 5 × 2/3 = 10/3 kg. Ka debe wannan daga garin da mai yin burodin ya fara da shi: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 da ke cikin 5 5/8 kashi biyar cikin takwas ne na lid, ba kashi biyar cikin takwas na kilogram ba. Lid ɗaya 2/3 kg ne, don haka ɓangaren da ya rage 5/8 × 2/3 = 5/12 kg ne, wanda ya yi daidai da ɗebewa.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Ka lissafa 2 1/3 × 3/4. Nuna aikin ka. Ka ba da amsar a matsayin adadi gauraye a siffarsa mafi sauƙi.",
      modelAnswer:
        "2 1/3 = 7/3. Ninka lambobin sama da lambobin ƙasa yana ba da 7/3 × 3/4 = 21/12. Abin rabawa na kowa 3 yana warwarewa: 21/12 = 7/4, wanda shi ne 1 3/4. Amsar ta fi 3/4 girma, kamar yadda ninka da lamba da ta fi ɗaya ya kamata, kuma ta fi 2 1/3 ƙanƙanta, kamar yadda ninka da lamba da ta fi ƙasa da ɗaya ya kamata.",
      marking: [
        "Yana mai da 2 1/3 zuwa juzu'i mara kyau 7/3 (M1).",
        "Yana ninka lambobin sama da lambobin ƙasa, sa'an nan yana sauƙaƙe 21/12 zuwa 7/4 ko 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka rubuta 2 1/3 a matsayin juzu'i mara kyau.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333"],
            explanation:
              "Gaba biyu cikakku kashi shida cikin uku ne, domin kowane gaba yana ɗauke da kashi uku cikin uku. Ƙara ƙarin kashi ɗaya cikin uku: kashi shida cikin uku da kashi ɗaya cikin uku kashi bakwai cikin uku ne, don haka 2 1/3 = 7/3. Lambar ƙasa ta kasance uku domin ɓangarorin har yanzu uku ne.",
          },
          {
            id: "b",
            prompt:
              "Ka lissafa 2 1/3 × 3/4. Ka ba da amsar a matsayin adadi gauraye a siffarsa mafi sauƙi.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75"],
            explanation:
              "Yi amfani da juzu'i mara kyau: 7/3 × 3/4 = 21/12. Duka 21 da 12 ana raba su da uku, don haka 21/12 = 7/4. Kashi bakwai cikin huɗu gaba ɗaya ne da kashi uku cikin huɗu, ana rubuta shi 1 3/4. Uku da ke sama da uku da ke ƙasa suna warwarewa kafin ninkawa, wanda shi ne sauƙaƙawa ɗaya da aka yi a baya.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani mai yin burodi yana da kofi 4 na gari, kowane burodi yana buƙatar kashi biyu cikin uku na kofi. Wani ɗalibi ya lissafa 4 × 2/3 = 8/3 kuma ya ce za su iya yin burodi biyu da kaɗan. Ka ba da adadin burodin daidai. Ka bayyana wane aiki tambayar ta nema.",
      whyItTransfers:
        "Ɗalibin dole ya yanke shawara ko yanayin tambayar ɓangare ne ko kuma nawa ne zai shiga, sa'an nan ya zaɓi aikin da ya dace. Lissafin a karatun biyu yana da sauƙi; karatun shi ne manufar, kuma ba ya bayyana a cikin lissafi kawai.",
      answer:
        "Burodi shida, domin 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: tambayar tana neman nawa ne kashi biyu cikin uku za su shiga cikin kofi huɗu, don haka rabawa ce. Ninkawa tana ba da yawan garin da burodi biyu da kashi biyu cikin uku za su yi amfani da shi, wanda shi ne hanyar da ba daidai ba — tana amsa nawa ne, ba nawa ba.",
      marking: [
        "Yana ba da burodi 6.",
        "Yana rubuta rabawa 4 ÷ 2/3 yana lissafa ta, ko kuma yana ƙidaya kashi biyu cikin uku har zuwa huɗu.",
        "Yana bayyana cewa ninkawa za ta amsa yawan garin da ake amfani da shi, ba adadin burodin da ya shiga ba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka lissafa 1/4 + 1/8.",
      answer: "3/8, domin kashi ɗaya cikin huɗu kashi biyu cikin takwas ne, ƙarin kashi ɗaya cikin takwas kuma yana sa uku.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka lissafa 3/5 × 5/6.",
      answer: "1/2, domin kashi goma sha biyar cikin talatin yana sauƙaƙewa zuwa rabi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka lissafa 5/6 − 1/3, ka kuma bayyana dalilin da ya sa shida ke zama lambar ƙasa ɗaya mai amfani.",
      answer:
        "1/2. Kashi ɗaya cikin uku kashi biyu cikin shida ne, kuma kashi biyar cikin shida a debe kashi biyu cikin shida kashi uku cikin shida ne, wanda yana sauƙaƙewa zuwa rabi. Shida na aiki domin lambar ƙasar da ake da ita tuni ninkin uku ne.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Ka mai da 3 2/5 zuwa juzu'i mara kyau, sa'an nan ka ninka shi da 5/17 ka sauƙaƙe.",
      answer:
        "3 2/5 = 17/5. Ninka da 5/17 yana ba da 85/85, wanda shi ne 1. Mai da shi da farko ya bayyana abin rabawa na kowa 17 da 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Lambar ƙasa tana nuna girman ɓangare. Lambar sama tana ƙidaya waɗannan ɓangarorin.",
    "Ka haɗa ko ka debe ne kawai lokacin da girman ya daidaita. Sake rubuta zuwa lambar ƙasa ɗaya da farko.",
    "Ninka juzu'ai biyu da suka fi ƙasa da ɗaya yana nemo ɓangare na ɓangare. Sakamakon ya fi kowane abin ninkawa ƙanƙanta. Wani abin ninkawa da ya fi ɗaya na iya sa shi girma.",
    "Rabawa tana tambayar nawa ne na mai rabawa suka shiga. Shi ya sa juya mai rabawa a ninka yana ba da adadi ɗaya.",
    "Adadi gauraye gaba ne da juzu'i. Ka mai da shi juzu'i mara kyau kafin ka haɗa, ka debe, ka ninka ko ka raba.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowane juzu'i a matsayin adadi da girma a cikin kalmomi da kuma a rubuce, don haka ba a taɓa jin lambar ƙasa a matsayin lambar biyu da za a haɗa ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Matakin lambar ƙasa ɗaya an rubuta shi a layi biyu daban kafin jimillar, don haka sake rubutawa da haɗawa ba sa kasancewa a layi ɗaya mai cunkoso.",
    },
    {
      need: "motor",
      alternative:
        "Ana iya shigar da amsa a matsayin lambar sama da lambar ƙasa daban, don haka ba a buƙatar zana juzu'i a cikin fili ɗaya.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Duk bayani, misalai, ayyuka da kimantawa a wannan darasi na OpenMind ne.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar abin da aka wallafa na GCSE mathematics subject content na lambobi.",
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
      language: "ha",
      status: "machine",
      translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
