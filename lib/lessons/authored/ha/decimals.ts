import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 49 — Hausa draft of decimals.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "decimals",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Lissafin GCSE, lamba: Decimals da ƙimar wuri na goma",
    level: "Maɓalli na 3 zuwa GCSE Mafi Girma",
    note: "An tsara manufar bisa ga abin da aka wallafa a cikin kayan karatu; ba a rubuta wani yanki na ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka faɗi darajar lamba bayan digo. Ka kwatanta adadi na goma biyu da ginshiƙinsu na farko da ya bambanta, ba da adadin lambobi da suke da su ba.",
      evidence:
        "Idan aka ba da 0.45 da 0.5, ɗalibin ya ce 0.5 ya fi girma domin ginshiƙin goma yana ɗauke da 5 a kan 4, ba ya kuma jayayya da cewa 45 ya fi 5 girma.",
    },
    {
      statement: "Ka rubuta adadi na goma a matsayin juzu'i a kan goma, ɗari ko dubu. Ka mai da juzu'in zuwa adadi na goma kuma.",
      evidence:
        "Ɗalibin ya rubuta 0.07 a matsayin kashi bakwai cikin ɗari kuma ya rubuta kashi uku cikin goma a matsayin 0.3, yana ambaton lambar ƙasa daga ginshiƙin da lambar take ciki.",
    },
    {
      statement: "Ka ninka adadi na goma biyu. Ka saka digo ta hanyar tunanin girman amsar da ya kamata ta kasance.",
      evidence:
        "Ɗalibin ya lissafa 0.3 a ninka da 0.2 a matsayin 0.06 kuma ya ce amsar ta fi abubuwan ninkawa biyu ƙanƙanta, domin kashi biyu cikin goma na kashi uku cikin goma kashi shida cikin ɗari ne.",
    },
    {
      statement:
        "Ka mai da adadi na goma mai maimaitawa zuwa juzu'i. Ka yi amfani da lambar ƙasa don faɗin ko juzu'i yana ƙarewa ko yana maimaitawa.",
      evidence:
        "Ɗalibin ya mai da 0.272727... zuwa 3/11 ta hanyar debe kwafin da aka matsar, kuma ya ce 5/12 dole ya maimaita domin 12 tana da maɓallin lamba na farko 3 da kuma 2.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "A cikin lambar 452, me 4 yake da daraja, kuma dalilin me?",
        answer:
          "Ɗari huɗu, domin yana zaune a ginshiƙin ɗari: lamba tana da darajar fuskar ta sau ginshiƙin da take ciki.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Me yake faruwa da darajar lamba idan ta motsa ginshiƙi ɗaya zuwa hagu?",
        answer:
          "Darajarta tana ninkawa sau goma, domin kowane ginshiƙi goma ne na ginshiƙin da ke hannun damarsa.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Menene kashi uku cikin goma a matsayin juzu'i, kuma menene kashi ɗaya cikin huɗu a matsayin adadi na goma?",
        answer:
          "Kashi uku cikin goma 3/10 ne, kashi ɗaya cikin huɗu kuma 0.25 ne. Darasin yana mai da juzu'ai zuwa adadi na goma ko akasinsa a ko'ina. Idan ɗayan mai canzawa bai tabbata ba, ka karanta sassan juzu'ai da adadi na goma na darussan da suka gabata kafin ka ci gaba.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "Menene 5 a raba da 12, a matsayin adadi na goma?",
        answer:
          "0.41666..., da 6 yana maimaitawa. Darasin yana fitar da wannan rabawa sa'an nan ya juya ta. Idan doguwar rabawa ba ta tabbata ba, ka yi aiki da 5 ÷ 12 lamba ɗaya bayan ɗaya, kana ɗaukar saura, kafin sashen adadi mai maimaitawa.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "An buga lokutan masu gudu biyu. Ɗaya daƙiƙa 10.9 ne. Ɗayan kuma daƙiƙa 10.45 ne. Lokacin da ya fi yawan lambobi, 10.45, shi ne mafi sauri. Kashi arba'in da biyar cikin ɗari ya fi kashi tara cikin goma ƙanƙanta. Ƙidaya lambobin yana gaya maka akasin haka.",
    why:
      "Adadi na goma ba cikakkiyar lamba ba ce da aka saka digo a ƙarshenta. Shine jerin ginshiƙan da ka riga ka sani. Suna ci gaba bayan ginshiƙin guda. Digon yana nuna inda ginshiƙin guda ya tsaya kawai. Da zarar ka ga haka, kwatanta adadi na goma yana nufin kwatanta ginshiƙai. Ninka su kuma yana nufin ƙidaya ginshiƙai. Wannan darasin yana kuma amfani da juzu'ai da rabawa. Tambayoyin buɗewa biyu na ƙarshe suna duba wannan tushe. Idan ɗayan bai cika ba, yi amfani da darasin juzu'ai ko rabawa da farko.",
  },

  explanation: [
    {
      heading: "Digo yana nuna inda guda suke tsayawa",
      paragraphs: [
        "Ginshiƙai a hagu na digo suna ƙidaya gabaɗiku: guda, goma, ɗari. Kowane ginshiƙi sau goma ne na wanda ke hannun damarsa. Ginshiƙan da ke hagu na dama su ma suna ci gaba da wannan tsari. Wannan shi ne darajar wuri da aka ci gaba da ita bayan digo. Digon shi ne digon goma (decimal point). Yana raba ginshiƙin guda da na kashi ɗaya cikin goma. Ginshiƙi na farko yana ƙidaya goma. Na gaba yana ƙidaya ɗari. Kowanne kashi ɗaya cikin goma ne na ginshiƙin da ke hannunsa na hagu. Don haka adadi na goma jerin ginshiƙai ɗaya ne. Ba lambobi biyu ba ne da digo ta haɗa su.",
        "Shi ya sa 0.3 ake karantawa kashi uku cikin goma. Ba 'sifili digo uku' kawai ba ne. Sunan ya kamata ya faɗi ginshiƙin da lambar take ciki. 3 yana zaune a ginshiƙin goma. Don haka yana ƙidaya uku daga cikinsu. Kashi uku cikin goma daidai yake da juzu'i uku bisa goma. Lambar ba ta canza ma'anarta ba. Har yanzu ƙidaya ce. Abin da ya canza shi ne girman abin da ake ƙidaya. Lambar sama ta juzu'i ita ce lambar sama (numerator). Lambar ƙasa ita ce lambar ƙasa (denominator).",
      ],
    },
    {
      heading: "Sifili a ƙarshe ba ta da murya",
      paragraphs: [
        "Sifili a ƙarshen adadi na goma ba ta canza komai. Tana ƙidaya sifili cikin ɗari ko sifili cikin dubu. Don haka 0.50 da 0.5 lamba ɗaya ce. 2.700 kuma 2.7 ce. Ƙarin sifilin yana iya taimakawa lokacin da dole lambobin biyu su nuna ginshiƙai ɗaya. Yana da amfani lokacin da kake haɗawa. Ba ya taɓa canza darajar.",
        "Sifili da ke tsakanin digo da lamba tana yin aiki dabam. A cikin 0.05 sifilin yana cika ginshiƙin goma. Wannan ginshiƙin babu komai a ciki. 5 yana ƙidaya ɗari, don haka kashi biyar cikin ɗari ne. Cire wannan sifilin sai ka sami 0.5. Wannan kashi biyar cikin goma ne, sau goma ya fi girma. Sifilin da ke ciki yana buɗe ginshiƙi. Sifili a cikin 3,040 yana yin haka.",
      ],
    },
    {
      heading: "Ka ninka lambobi, sa'an nan ka ƙidaya ginshiƙai",
      paragraphs: [
        "Don ninka adadi na goma biyu, ka ninka lambobin a matsayin cikakkun lambobi. Sa'an nan ka yanke shawarar inda digo za ta tafi. Kashi uku cikin goma sau kashi biyu cikin goma yana neman kashi biyu cikin goma na kashi uku cikin goma. Uku sau biyu shida ne. Kashi ɗaya cikin goma na kashi ɗaya cikin goma kashi ɗaya cikin ɗari ne. Don haka amsar kashi shida cikin ɗari ce, 0.06. Amsar tana da yawan wuraren goma kamar adadin wuraren goma na abubuwan ninkawa biyu tare.",
        "Amsar ta fi abubuwan ninkawa biyu ƙanƙanta. Wannan yana ba wa ɗalibai mamaki da suke tsammanin ninkawa tana ƙara girman lamba. Ninkawa tana ƙara girman lamba ne kawai lokacin da mai ninka ya fi ɗaya. Mai ninka da ya fi ƙasa da ɗaya yana ɗaukar ɓangare na adadin. Rabin rabi kashi ɗaya cikin huɗu ne. Kashi biyu cikin goma na kashi uku cikin goma ya fi kashi uku cikin goma ƙanƙanta. Duba wannan kwatance domin ka kama digo da ta ɓata.",
      ],
    },
    {
      heading: "Wasu juzu'ai ba sa ƙarewa",
      paragraphs: [
        "Ka raba 1 da 3. Saura 1 ne kullum. Goma a raba da 3 uku ne, saura 1. Sa'an nan irin wannan rabawa yana sake faruwa. Don haka 3 yana maimaitawa har abada. Muna rubuta 0.333... ko kuma mu saka digo a kan 3. Adadi na goma da ya tsaya ana kiransa mai ƙarewa. Adadi na goma da yake maimaitawa har abada ana kiransa mai maimaitawa. Digon ba alamar amsar kusanci ba ce. Suna nuna cewa wani jigo yana maimaitawa ba ƙarshe ba. Haka kuma 1/6 = 0.1666..., inda 6 yake maimaitawa. Kuma 1/7 = 0.142857142857..., inda lambobi shida 142857 suke kewayawa.",
        "Ko juzu'i yana ƙarewa yana dogara ga lambar ƙasarsa. Lambar ƙasa ita ce lambar da ke ƙasa. Adadi na goma mai ƙarewa ana iya rubuta shi da lambar ƙasa 10, 100 ko 1000. Waɗannan lambobin an gina su ne da lambobin farko 2 da 5 kawai. Don haka juzu'i a siffarsa mafi sauƙi yana ƙarewa ne kawai a hali ɗaya. Lambar ƙasarsa dole ta kasance ba ta da wani maɓallin lamba na farko sai 2 da 5. Ka ɗauki 3/8. 8 shine 2 da maɗaukaki uku, don haka 3/8 = 0.375, kuma yana ƙarewa. Ka ɗauki 5/12. 12 = 2² × 3. Ƙaramin 2 maɗaukaki ne. Yana nufin 2 a ninka da kanta. Babu wani maɗaukakin goma da 3 ke rabawa. Don haka 5/12 yana maimaitawa. Maɓalli 3 yana tilasta rabawar ta kewaya.",
      ],
    },
    {
      heading: "Adadi na goma mai maimaitawa yana iya zama juzu'i",
      paragraphs: [
        "Wutsiyar da ke maimaitawa ita ce tana sa mai canzawa ya yiwu. Ka ɗauki x = 0.272727... Ka ninka da 100. Hakan yana motsa digo bayan jigo ɗaya cikakke: 100x = 27.272727... Lambobin biyu suna da lambobi ɗaya bayan digo. Don haka debe x yana cire wutsiyar. 99x = 27, kuma x = 27/99 = 3/11. Mai ninka shi ne 10 da maɗaukakin tsawon jigon. Jigon lambobi biyu yana buƙatar 100. Jigon lamba ɗaya yana buƙatar 10.",
        "Wani lokaci sashe ne kawai na adadin goma yake maimaitawa. Sa'an nan ka fara matsawa da tsawon dukan sashen maimaitawa. Ka ɗauki x = 0.41666... . Sa'an nan 100x = 41.666... da 10x = 4.1666... . Debe yana ba da 90x = 37.5. Don haka x = 37.5/90 = 375/900 = 5/12. Irin wannan hujja tana warware 0.999... . 10x = 9.999..., don haka 9x = 9 kuma x = 1. Adadi na goma da yake maimaitawa har yanzu lambar da za a iya rubutawa a matsayin juzu'i ce. Ma'ana juzu'i ɗaya a bisa wani. Ci gaba har abada ba yana nufin babu juzu'i ba. Yana nufin jigo ɗaya yana sake zuwa sau da yawa.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Tebur yana nuna adadi ɗaya a matsayin adadi na goma da juzu'i: 0.3=3/10, 0.07=7/100, 0.25=25/100. Lambar ƙasa tana zuwa daga gida: na goma ko na ɗari.",
      notation: "0.3 = 3/10   0.07 = 7/100   0.25 = 25/100",
      caption:
        "Wuri ɗaya na goma yana nufin goma. Biyu yana nufin ɗari. Ginshiƙin yake zaɓar lambar ƙasa, ba lambar ba.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "Layin lamba yana nuna 0.09 da 0.10. Kashi tara cikin ɗari yana hagu na kashi goma cikin ɗari domin gidan goma ya yanke hukunci: 0 ya fi 1 ƙanƙanta.",
      notation: "0.09 — 0.10",
      caption:
        "Kashi tara cikin ɗari yana hagu na kashi goma cikin ɗari. Lambobin 9 da 1 suna yaudara. Ginshiƙin goma yana yanke shawara: 0 a kan 1.",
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
          "Kashi tara cikin ɗari yana zaune kashi ɗaya cikin ɗari a hagu na kashi goma cikin ɗari. Ma'aunin yana nuna yadda tazarar take ƙanƙanta. Duk da haka 9 da 1 suna da nisa a gani. Ginshiƙin goma ne yake yanke shawara, ba lambobin ba.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "Hoton murabba'i yana nuna 0.3×0.2=0.06. An raba murabba'in zuwa sel ɗari; kashi uku cikin goma da kashi biyu cikin goma na yankin suna ba da sel shida.",
      notation: "0.3 × 0.2 = 0.06",
      caption:
        "Sel shida cikin ɗari kashi shida cikin ɗari ne. Hoton yana nuna dalilin da ya sa goma sau goma suke sauka a ginshiƙin ɗari.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Ka'idar tana nuna 1/3=0.333..., 1/6=0.1666..., 1/7=0.142857142857.... Rabo baya zuwa sifili, don haka lambobi suna maimaitawa.",
      notation: "1/3 = 0.333...   1/6 = 0.1666...   1/7 = 0.142857142857...",
      caption:
        "Digon ko alamar ... suna nuna jigon da yake maimaitawa. Tsawon jigon yake yanke shawarar abin da za a ninka da shi. Haka ake mai da shi zuwa juzu'i.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x shi ne adadi mai maimaita lambobi 0.272727..., babu raka'a. Ka'idar tana cewa 100x−x=99x=27, don haka x=27/99=3/11.",
      notation: "x = 0.272727...   100x = 27.272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Ninkawa da 100 yana jera kwafin jigon maimaitawa biyu a layi. Deɓewa yana barin daidaiton cikakkiyar lamba ba tare da wutsiyar goma ba.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Wanne ya fi girma, 0.09 ko 0.1? Ka bayyana amsarka.",
      steps: [
        {
          move: "Ka rubuta lambobin biyu da adadi ɗaya na wuraren goma. Yanzu ginshiƙan suna jera a layi.",
          why:
            "Kwatantawa tana aiki ginshiƙi bayan ginshiƙi. Ginshiƙai suna jera a layi ne kawai idan lambobin biyu suna nuna ginshiƙai ɗaya. Rubuta 0.1 a matsayin 0.10 yana saka lamba a ginshiƙin ɗari.",
        },
        {
          move: "Ka fara kwatanta ginshiƙin goma: 0 a kan 1.",
          why:
            "Ginshiƙi mafi girma da ya bambanta shi ne yake yanke kwatancin. Goma yana da daraja fiye da kowane adadi na ɗari a ƙasansa. A nan yana yanke amsar nan take.",
        },
        {
          move: "Don haka 0.1 ya fi girma. Ka duba da adadin da ka sani.",
          why:
            "Goma cikin ɗari goma ɗaya ne, wanda shi ne pence goma a kan pence tara na 0.09. Duban kuɗi ya yi daidai da ginshiƙai. Hakan yana sa ƙarshen ya zama abin amincewa.",
        },
      ],
      answer: "0.1 ya fi girma, domin ginshiƙin goma yana ɗauke da ɗaya a kan sifili",
    },
    {
      id: "w2",
      prompt: "Ka lissafa 0.4 a ninka da 0.3.",
      steps: [
        {
          move: "Ka ninka lambobin kamar cewa babu digo. Huɗu sau uku goma sha biyu ne.",
          why:
            "Lambobin suna aiki kamar yadda suke a ninkawar cikakkiyar lamba. Digo ce kaɗai ake tambaya. Yi lambobin da farko, sa'an nan ka saka digo.",
        },
        {
          move: "Ka ƙidaya wuraren goma. Ɗaya a cikin 0.4 da ɗaya a cikin 0.3, don haka amsar tana buƙatar biyu.",
          why:
            "Kashi ɗaya cikin goma sau kashi ɗaya cikin goma yana ba da ɗari. Kowane wurin goma a cikin abin ninkawa yana ƙara wuri ɗaya a amsar. A nan wurare biyu gaba ɗaya.",
        },
        {
          move: "Ka saka digo don samun 0.12. Sa'an nan ka duba girman da abubuwan ninkawa.",
          why:
            "Kashi uku cikin goma na kashi huɗu cikin goma ya kamata ya zama ɗan ƙaramin ɓangare na 0.4. 0.12 ya ɗan fi rabin sa ƙasa. Digo da ba daidai ba tana ba da 1.2, wanda ya fi abubuwan biyu girma. Wannan ba zai yiwu ba.",
        },
      ],
      answer: "0.12",
    },
    {
      id: "w3",
      prompt: "Ka rubuta 0.41666... a matsayin juzu'i a siffarsa mafi sauƙi.",
      steps: [
        {
          move: "Ka bar x = 0.41666... ka ninka da 100. Don haka 100x = 41.666... .",
          why:
            "Jigon maimaitawa lamba ɗaya ce, 6. Lamba ta farko bayan digo, 4, ba ta maimaitawa. Ninkawa da 100 yana motsa digo bayan 4 da 6 na farko. A cikin 100x wutsiyar maimaitawa tana farawa nan take.",
        },
        {
          move: "Ka ninka kuma da 10: 10x = 4.1666... .",
          why:
            "Dole kwafin da aka matsar biyun su kasance da wutsiyar maimaitawa ɗaya. Sa'an nan debe ɗaya daga ɗayan yana cire ta. 10x an matsar da shi wuri ɗaya, wanda yake jera wutsiyoyin a layi.",
        },
        {
          move: "Ka debe: 90x = 37.5. Don haka x = 37.5/90 = 375/900 = 5/12.",
          why:
            "41.666... a debe 4.1666... ya zama 37.5. Ka ninka sama da ƙasa da 10 don kawar da adadi na goma. Ka raba duka biyu da 75 don sauƙaƙawa. Amsar ta fi 1 ƙanƙanta kuma tana kusa da 0.4, wanda ya yi daidai.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Ka rubuta 5/12 a matsayin adadi na goma, ka kuma faɗi ko yana ƙarewa ko yana maimaitawa.",
      steps: [
        {
          move: "Ka raba 5 da 12 da doguwar rabawa. Ka riƙe saura.",
          why:
            "Adadi na goma sakamakon rabawa ne. Doguwar rabawa tana nuna dalilin da ya sa adadi na goma yake tsayawa ko yake kewayawa. 50 a raba da 12 huɗu ne saura 2. Ka sauko sifili don samun 20. 20 a raba da 12 ɗaya ne saura 8.",
        },
        {
          move: "Ka ci gaba. 80 a raba da 12 shida ne saura 8. Sauran 8 ya riga ya bayyana.",
          why:
            "Da zarar saura ya maimaita, kowace lamba bayan sa dole ta maimaita. Irin wannan rabawar tana sake faruwa. Adadin goma ba ya tsayawa. Yana kewayawa: 0.41666... .",
        },
        {
          move: "Don haka 5/12 = 0.41666..., wanda yake maimaitawa. Ka duba lambar ƙasa. 12 = 2² × 3.",
          why:
            "Adadi na goma mai ƙarewa yana buƙatar lambar ƙasa da aka gina da 2 da 5 kawai. Su ne kaɗai lambobin farko a cikin 10, 100 da 1000. Maɓalli 3 ba ɗaya daga cikinsu ba ne. Babu maɗaukakin goma da 12 ke rabawa. Don haka juzu'in ba zai iya ƙarewa ba.",
        },
      ],
      answer: "0.41666..., wanda yake maimaitawa",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "0.45 ya fi 0.5 girma, domin 45 ya fi 5 girma.",
      whyItFails:
        "Ana karanta lambobin a matsayin cikakkun lambobi. Wannan yana ɗaukar su duka kamar suna zaune a ginshiƙi ɗaya. Ba haka suke ba. 0.45 kashi arba'in da biyar cikin ɗari ne. 0.5 kashi hamsin cikin ɗari ne. Hamsin ita ce adadi mafi girma. Kwatanta jerin lambobi yana watsi da ginshiƙan da suke ba kowace lamba girmanta.",
      correction:
        "Ka ba lambobin biyu adadi ɗaya na wuraren goma. Sa'an nan ka kwatanta ginshiƙi bayan ginshiƙi daga hagu. A matsayin 0.45 da 0.50, ginshiƙin goma yana karanta 4 a kan 5. Tambayar an warware ta kafin ka kai ginshiƙin ɗari.",
      contrast: {
        wrong: "0.45 ya fi 0.5 girma domin 45 ya fi 5 girma",
        right: "0.5 ya fi 0.45 girma, domin kashi biyar cikin goma kashi hamsin cikin ɗari ne",
      },
    },
    {
      id: "m2",
      belief: "Ninkawa kullum tana sa lamba ta fi girma. Don haka 0.3 sau 0.2 dole ya fi 0.3.",
      whyItFails:
        "Ninkawa tana ƙara girman lamba ne kawai lokacin da mai ninka ya fi ɗaya. Mai ninka da ya fi ƙasa da ɗaya yana ɗaukar ɓangare na adadin. Don haka amsar dole ta fi lambar da ka fara da ita ƙanƙanta. Idan kana tsammanin girma, digo da ta ɓata tana kama da ta dace.",
      correction:
        "Ka karanta ninkawa a matsayin juzu'i na adadi: kashi biyu cikin goma na kashi uku cikin goma. Kashi ɗaya cikin goma na kashi uku cikin goma kashi uku cikin ɗari ne. Biyu daga cikinsu kashi shida cikin ɗari ne, wanda ya fi kashi uku cikin goma ƙanƙanta. Ƙiyasin yana ba da girman kafin ka saka digo.",
      contrast: {
        wrong: "0.3 × 0.2 = 0.6, domin uku sau biyu shida ne",
        right: "0.3 × 0.2 = 0.06, domin goma sau goma ɗari ne",
      },
    },
    {
      id: "m3",
      belief: "0.999... ya fi 1 ƙanƙanta, domin yana farawa da 0 kuma ba ya kaiwa 1.",
      whyItFails:
        "Rubutun ba ya bayyana aiki da yake tsayawa kaɗan kafin 1. Yana ambaton lamba ɗaya da jerin 0.9, 0.99, 0.999, ... ke kusantowa. Ka bar x = 0.999... . Sa'an nan 10x = 9.999... . Debe yana ba da 9x = 9, don haka x = 1. Babu wata lamba tsakanin 0.999... da 1. Don haka lamba ɗaya ce, an rubuta ta hanyoyi biyu.",
      correction:
        "Ka ɗauki adadi na goma mai maimaitawa a matsayin lamba, ba jimillar da ba a kammala ba. Yi amfani da hujjar ɗebewa. Idan lambobin biyu sun bambanta, bambancinsu zai zama tabbatacce. Kowane kwafin da aka yanke ya gaza 1 da adadi da yake raguwa ƙasa da kowane iyaka. Don haka babu wani bambanci tabbatacce da ya rage. Lissafin yana sa daidaiton ya zama daidai, ba kusanci ba.",
      contrast: {
        wrong: "0.999... yana ƙasa da 1 kaɗan",
        right: "0.999... daidai yake da 1",
      },
    },
    {
      id: "m4",
      belief: "Adadi na goma da yake ci gaba har abada ba zai iya zama juzu'i ba. Don haka dole ya zama maras juzu'i.",
      whyItFails:
        "Ci gaba har abada ba iri ɗaya ba ne da rashin tsari. Adadi na goma mai maimaitawa yana maimaita jigo tabbatacce. Hanyar ɗebewa tana mai da wannan jigon zuwa juzu'i: 0.272727... = 3/11. Lambobin da ba za a iya rubutawa a matsayin juzu'i ba, kamar tushen murabba'i na 2, ba sa ƙarewa kuma ba sa maimaitawa. Adadi na goma mai maimaitawa yana da juzu'i ta yadda aka gina shi.",
      correction:
        "Ka nemi jigon da yake maimaitawa. Idan akwai shi, ka ninka da 10 a maɗaukakin tsawon jigon. Ka debe lambar ta asali ka warware. Sakamakon juzu'i ɗaya ne a bisa wani. Hakan yana sa ya zama lambar juzu'i. Adadi na goma da ba shi da jigon maimaitawa ne kawai zai iya zama maras juzu'i.",
      contrast: {
        wrong: "0.333... ba za a iya rubuta shi a matsayin juzu'i ba domin ba ya ƙarewa",
        right: "0.333... daidai yake da 1/3, don haka juzu'i ne",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Menene darajar lamba 7 a cikin 0.27?",
      hint: "Ka ƙidaya ginshiƙai zuwa dama na digo: goma da farko, sa'an nan ɗari.",
      answer: "Kashi bakwai cikin ɗari, domin yana a ginshiƙi na biyu bayan digo",
      feedback: {
        correct: "Ka fara ambaton ginshiƙin, kuma darajar ta biyo daga gare shi.",
        incorrect: "7 ba ya da darajar kashi bakwai cikin goma. Ginshiƙin goma yana ɗauke da 2; 7 yana ginshiƙi ɗaya a gaba zuwa dama.",
      },
    },
    {
      id: "p2",
      prompt: "Wanne ya fi girma, 0.6 ko 0.58?",
      hint: "Ka rubuta duka biyu da wurare biyu na goma kafin ka kwatanta komai.",
      answer: "0.6 ya fi girma, domin 0.60 yana da goma shida a kan goma biyar",
      feedback: {
        correct: "Daidaita wuraren ya mai da kwatancen lambobi zuwa kwatancen ginshiƙai.",
        incorrect: "Ka kwatanta ginshiƙin goma, ba lambobin ba: 6 a kan 5 yana yanke shawara kafin ɗari ya shiga.",
      },
    },
    {
      id: "p3",
      prompt: "Ka lissafa 0.5 a ninka da 0.6. Ka faɗi ko amsar ya kamata ta fi 0.5 ƙanƙanta.",
      hint: "Ka fara ninka biyar da shida, sa'an nan ka yanke shawarar yawan wuraren goma da amsar take buƙata.",
      answer: "0.30, wanda ya fi 0.5 ƙanƙanta domin kashi shida cikin goma na 0.5 ɓangare ne na 0.5",
      feedback: {
        correct: "Wurare biyu na goma, kuma duban girma ya yi daidai da lambobin.",
        incorrect: "Biyar sau shida talatin ne, wurare biyu na goma kuma suna ba da 0.30: amsar 3 ko 0.3 tana da digo a wurin da ba daidai ba.",
      },
    },
    {
      id: "p4",
      prompt: "Ka rubuta 1/6 a matsayin adadi na goma, ka kuma faɗi wace lamba take maimaitawa.",
      hint: "Ka raba 1 da 6 ka kalli sauran bayan lambar farko.",
      answer: "0.1666..., don haka 6 yana maimaitawa",
      feedback: {
        correct: "Ka bi sauran, wanda shi ne yake sa lambar maimaitawa ta bayyana.",
        incorrect: "Ɗaya a raba da shida ba 0.16 ba ne. Bayan lambar farko sauran 4 ne, kuma sauko sifili yana ba da 40 a raba da 6, wanda shi ne 6 saura 4; 6 yana maimaitawa.",
      },
    },
    {
      id: "p5",
      prompt: "Ka rubuta 0.444... a matsayin juzu'i a siffarsa mafi sauƙi.",
      hint: "Ka bar x = 0.444..., sa'an nan ka ninka da 10 ka debe x.",
      answer: "4/9, domin 10x a debe x 9x ne, kuma 9x = 4",
      feedback: {
        correct: "Deɓewar ya cire wutsiyar maimaitawa kuma ya bar daidaiton cikakkiyar lamba.",
        incorrect: "Ninkawa da 10 yana ba da 4.444..., ba 4 ba. Ka debe x na asali kuma: 10x a debe x 9x ne, kuma wutsiyoyin suna warwarewa su bar 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka lissafa 0.3 a ninka da 0.2 ka ba da amsar adadi na goma.",
      modelAnswer: "0.06",
      marking: [
        "Yana ninka lambobin don samun shida.",
        "Yana ba da amsar da wurare biyu na goma, domin kowane abin ninkawa yana da ɗaya.",
      ],
      check: { accepted: ["0.06", ".06", "0.060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya ce 0.45 dole ya fi 0.5 girma domin 45 ya fi 5 girma. Ka bayyana abin da ya yi kuskure a tunanin. Ka nuna kwatancin da yake yanke shawara.",
      modelAnswer:
        "Tunanin yana kwatanta lambobin kamar cikakkun lambobi ne a ginshiƙi ɗaya, amma ba haka suke ba: 0.45 kashi arba'in da biyar cikin ɗari ne, 0.5 kuma kashi biyar cikin goma ne, wanda shi ne kashi hamsin cikin ɗari. Idan aka rubuta su da adadi ɗaya na wuraren goma, 0.45 da 0.50, ginshiƙin goma yana karanta 4 a kan 5, don haka 0.5 ita ce lambar mafi girma. Adadin lambobi ba shi da amfani; ginshiƙi ne yake ba lamba darajarta.",
      marking: [
        "Yana faɗin cewa lambobin biyu suna zaune a ginshiƙai daban.",
        "Yana mai da duka biyu zuwa ɗari, ko kuma yana cika 0.5 zuwa 0.50, don kwatanta abu ɗaya da ɗaya.",
        "Yana kammala cewa 0.5 ya fi girma, daidai da kwatancen ginshiƙi.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Ka rubuta 0.272727... a matsayin juzu'i a siffarsa mafi sauƙi. Ka nuna ɗebewar da ke cire ɓangaren maimaitawa.",
      modelAnswer:
        "Ka bar x = 0.272727... . Sa'an nan 100x = 27.272727..., domin ninkawa da 100 tana motsa digo bayan jigo ɗaya cikakke na lambobi biyu. Debe x daga 100x yana ba da 99x = 27, don haka x = 27/99 = 3/11. Wutsiyar maimaitawa tana warwarewa domin lambobin biyu suna da lambobi ɗaya bayan digo.",
      marking: [
        "Sashe (a): 100x − x = 27 (maki 1).",
        "Sashe (b): yana rubuta juzu'i 27/99 (maki 1).",
        "Sashe (b): yana sauƙaƙe 27/99 zuwa 3/11 (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka bar x = 0.272727... . Menene 100x − x?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27.272727... da x = 0.272727..., don haka ɗebewa yana ba da 27 daidai. Wutsiyar maimaitawa ɗaya ce a cikin lambobin biyu kuma tana warwarewa.",
          },
          {
            id: "b",
            prompt: "Daga nan ka rubuta x a matsayin juzu'i a siffarsa mafi sauƙi.",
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
              "Deɓewar yana ba da 99x = 27, don haka x = 27/99. Lambobin biyu ana raba su da 9, wanda yana ba da 3/11. Amsar ta fi 1 ƙanƙanta kuma tana kusa da 0.27, wanda ya yi daidai da adadin goma na asali.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Ka rubuta 5/12 a matsayin adadi na goma. Yi amfani da digo ko alamar ... don nuna ɓangaren maimaitawa.",
      modelAnswer:
        "0.41666..., inda 6 yake maimaitawa. Da alamar digo, digon yana kan 6.",
      marking: [
        "Sashe (a): yana rubuta 0.41666... kuma yana nuna 6 yana maimaitawa (maki 1).",
        "Sashe (b): yana gane 6 a matsayin lambar maimaitawa (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka rubuta 5/12 a matsayin adadi na goma, ka ci gaba har wata lamba ta maimaita.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0.41666... da 6 yana maimaitawa",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring"],
              },
            ],
            explanation:
              "Raba 5 da 12 yana ba da 0.4 da saura 2, sa'an nan 0.41 da saura 8, sa'an nan 0.416 da saura 8 kuma. Sauran 8 yana maimaitawa, don haka lamba 6 tana maimaitawa har abada: 0.41666... .",
          },
          {
            id: "b",
            prompt: "Wace lamba take maimaitawa?",
            marks: 1,
            answer: 6,
            explanation:
              "Bayan lambobin 4 da 1, sauran 8 yana dawowa kullum, don haka kowace lamba da ta biyo baya 6 ce. Ɓangaren maimaitawa lamba ɗaya ce, 6.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da ya sa 5/12 yake maimaitawa maimakon ƙarewa. Yi amfani da maɓallan lamba na farko na 12 a amsarka.",
      modelAnswer:
        "12 = 2 × 2 × 3. Juzu'i a siffarsa mafi sauƙi yana da adadi na goma mai ƙarewa ne kawai idan ana iya rubuta lambar ƙasarsa da maɗaukakin 2 da 5, domin su ne kaɗai maɓallan lamba na farko na 10, 100, 1000 da sauran lambobin ƙasa da suke ba da adadi na goma mai ƙarewa. Ba a iya cire maɓalli 3 da ke cikin 12 ba domin 5 da 12 ba su da maɓallin kowa, don haka babu maɗaukakin goma da 12 ke rabawa. Saboda haka rabawar ba ta taɓa kaiwa saura sifili ba kuma adadin goma yana maimaitawa: 5/12 = 0.41666... .",
      marking: [
        "Yana rubuta 12 = 2 da maɗaukaki biyu sau 3, ko kuma yana jera lambobin farko 2, 2 da 3 (maki 1).",
        "Yana faɗin cewa adadi na goma mai ƙarewa yana buƙatar lambar ƙasa da aka gina da 2 da 5 kawai (maki 1).",
        "Yana kammala cewa maɓalli 3 yake sa adadin goma ya maimaita, yana lura cewa 5/12 tuni a siffarsa mafi sauƙi yake (maki 1).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya ce 0.999... dole ya fi 1 ƙanƙanta domin yana farawa da 0. Ka bayyana, da amfani da lissafi na aljebra, dalilin da ya sa 0.999... = 1.",
      modelAnswer:
        "Ka bar x = 0.999... . Sa'an nan 10x = 9.999... . Debe x daga 10x yana ba da 9x = 9, don haka x = 1. Deɓewar daidai ne: wutsiyoyin marasa iyaka ɗaya ne kuma suna warwarewa. Babu wata lamba tsakanin 0.999... da 1, don haka rubutun biyu suna ambaton lamba ɗaya. 0 da ke gaban digo yana bayyana lamba ta farko, ba darajar da ta tsaya kaɗan kafin 1 ba.",
      marking: [
        "Yana saka x = 0.999... kuma yana ninka da 10 (maki 1).",
        "Yana debe don samun 9x = 9 (maki 1).",
        "Yana kammala x = 1 kuma yana bayyana cewa wutsiyoyin maimaitawa suna warwarewa daidai, ba a kusanta su ba (maki 1).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Ka rubuta 0.41666... a matsayin juzu'i a siffarsa mafi sauƙi. Ka nuna ninkawa biyun da ka debe.",
      modelAnswer:
        "Ka bar x = 0.41666... . Sa'an nan 100x = 41.666... da 10x = 4.1666... . Debe yana ba da 90x = 37.5, don haka x = 37.5/90 = 375/900 = 5/12.",
      marking: [
        "Sashe (a): 100x − 10x = 37.5 (maki 1).",
        "Sashe (b): yana rubuta 375/900 (maki 1).",
        "Sashe (b): yana sauƙaƙe 375/900 zuwa 5/12 (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka bar x = 0.41666... . Menene 100x − 10x?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41.666... da 10x = 4.1666..., don haka ɗebewa yana ba da 37.5. Wutsiyar 6 mai maimaitawa ɗaya ce a cikin lambobin biyu kuma tana warwarewa.",
          },
          {
            id: "b",
            prompt: "Daga nan ka rubuta x a matsayin juzu'i a siffarsa mafi sauƙi.",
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
              "Deɓewar yana ba da 90x = 37.5, don haka x = 37.5/90. Ninka sama da ƙasa da 10 yana ba da 375/900, kuma raba duka biyu da 75 yana ba da 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Ka rubuta 0.07 a matsayin juzu'i a siffarsa mafi sauƙi. Ka rubuta 3/10 a matsayin adadi na goma. Ka bayyana abin da ginshiƙai suke gaya maka a kowane kwatance.",
      modelAnswer:
        "0.07 kashi bakwai cikin ɗari ne, ko 7/100; 0 a ginshiƙin goma yana faɗin cewa wannan ginshiƙin babu komai kuma 7 yana ƙidaya ɗari. 3/10 0.3 ce, domin 3 yana zaune a ginshiƙin goma, ginshiƙi na farko bayan digo. Digo tana nuna inda guda suke ƙarewa; ginshiƙan da ke bayanta suna ƙidaya goma da ɗari, don haka lambar ƙasa 10 ko 100 tana komawa zuwa waɗannan ginshiƙan kai tsaye.",
      marking: [
        "Yana ba da 7/100 domin 0.07, ba 7/10 ba.",
        "Yana ba da 0.3 domin 3/10.",
        "Yana bayyana ginshiƙin goma da na ɗari da kuma aikin sifilin da ke ciki.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Alamar shagon magani tana karanta 0.5 mg, na biyu kuma yana karanta 0.45 mg. Wani majiyyaci ya ce alamar ta biyu dole ita ce mafi girman magani domin tana da ƙarin lambobi. Wanne magani ya fi girma, kuma me za ka faɗa don gyara tunanin ba tare da maimaita ƙa'ida kawai ba?",
      whyItTransfers:
        "Yanayin alamar magani ne ba takardar aiki ba, kuma amsar da ba daidai ba tana da sakamako. Dole ɗalibi ya yi amfani da kwatancen ginshiƙi don gyara imani maimakon lissafin amsar.",
      answer:
        "Magani 0.5 mg ya fi girma: kashi biyar cikin goma kashi hamsin cikin ɗari ne a kan kashi arba'in da biyar cikin ɗari. Ƙarin lambobi yana nufin ƙarin bayani a bugawa, ba adadi mafi girma ba.",
      marking: [
        "Yana gane 0.5 mg a matsayin magani mafi girma.",
        "Yana bayyana kwatancin cikin ɗari, ko ta hanyar cika 0.5 zuwa 0.50.",
        "Yana raba adadin lambobi da girman adadin.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Na'urar biya tana raba £1 daidai tsakanin mutane uku. Tana nuna kowane rabo a matsayin £0.33, wani abokin ciniki kuma ya ce na'urar ta ɓata pence. Ka bayyana menene ainihin rabon. Ka faɗi dalilin da ya sa nuni yake da ƙima. Ka faɗi ko an ɓata pence.",
      whyItTransfers:
        "Dole ɗalibi ya bambanta ainihin darajar maimaitawa daga nuni da aka ƙima, kuma yayi tunani game da inda ɓangaren pence da ya ɓace ya tafi maimakon ɗaukar nuni a matsayin amsar.",
      answer:
        "Kowane rabo na ainihi 1/3 = £0.333... ne, wanda yake maimaitawa. Na'urar tana nuna £0.33 domin tana nuna kuɗi zuwa pence mafi kusa. Nuni uku na £0.33 suna haɗuwa zuwa £0.99, amma ba a ɓata pence ba: rabon ainihi yana haɗuwa zuwa £1, kuma biyan kuɗi zai buƙaci shawarar ƙima. Adadi na goma mai maimaitawa shi ne ainihin darajar, ba kusanci ba.",
      marking: [
        "Yana ba da rabon ainihi a matsayin 1/3 ko £0.333... (maki 1).",
        "Yana bayyana cewa £0.33 nuni ne da aka ƙima zuwa pence mafi kusa (maki 1).",
        "Yana bayyana pence da ya ɓace ba tare da cewa rabon ainihi ya haɗu zuwa £0.99 ba (maki 1).",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Wanne ya fi girma, 0.7 ko 0.65?",
      answer: "0.7, domin goma bakwai kashi saba'in cikin ɗari ne a kan sittin da biyar.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka lissafa 0.5 a ninka da 0.4.",
      answer: "0.2, domin biyar sau huɗu ashirin ne kuma wurare biyu na goma suna ba da ɗari ashirin.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Wanne ya fi girma, 0.305 ko 0.35? Ka bayyana ta ambaton ginshiƙin da yake yanke shawara.",
      answer:
        "0.35 ya fi girma. Kwatanta goma da farko: duka suna da goma uku, sa'an nan 0.305 ba shi da ɗari yayin da 0.35 yana da ɗari biyar, don haka ginshiƙin ɗari yake yanke shawara.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Ka rubuta 0.363636... a matsayin juzu'i a siffarsa mafi sauƙi.",
      answer: "4/11, domin 100x − x = 99x = 36, kuma 36/99 yana sauƙaƙewa zuwa 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Wanne a cikin 7/8 da 5/6 yake da adadi na goma mai ƙarewa? Ka bayyana da lambar ƙasa.",
      answer:
        "7/8 yana ƙarewa, domin 8 = 2 da maɗaukaki uku kuma lambar ƙasa tana amfani da lambar farko 2 kawai. 5/6 yana maimaitawa, domin 6 = 2 × 3 kuma maɓalli 3 ba 2 ko 5 ba ne.",
      when: "month-later",
    },
  ],

  summary: [
    "Ginshiƙai suna ci gaba bayan digo: goma, ɗari, dubu. Kowanne kashi ɗaya cikin goma ne na wanda ya gabata.",
    "Ka kwatanta adadi na goma ginshiƙi bayan ginshiƙi. Ka fara ba duka adadi ɗaya na wuraren goma.",
    "Sifili a ƙarshe ba ta canza komai. Sifili da ke bayan digo nan take tana buɗe ginshiƙi.",
    "Don ninka adadi na goma, ka ninka lambobin. Ka ƙara wuraren goma. Sa'an nan ka duba girman amsar.",
    "Juzu'i a siffarsa mafi sauƙi yana ƙarewa ne kawai a hali ɗaya. Lambar ƙasarsa dole ta kasance ba ta da wani maɓallin lamba na farko sai 2 da 5. In ba haka ba, adadinsa na goma yana maimaitawa.",
    "Don mai da adadi na goma mai maimaitawa zuwa juzu'i, ka ninka don jera jigo ɗaya. Sa'an nan ka debe ka warware.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowane adadi na goma ginshiƙi bayan ginshiƙi, ana ambaton digo a matsayin iyaka tsakanin guda da goma, don haka ana jin lamba da ginshiƙinta tare. Ana karanta adadi na goma mai maimaitawa a matsayin 'sifili digo uku yana maimaitawa', ko kuma ana ambaton jigon maimaitawa, don haka ba a karanta digo a matsayin lambar da ba a kammala ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana nuna adadi na goma da ginshiƙai an raba su da sarari kuma an yi musu suna a saman lambobin, kuma ana rubuta kwatance lamba ɗaya a kan ɗayan don ginshiƙan su jera a bayyane.",
    },
    {
      need: "motor",
      alternative:
        "Ana iya ba da amsa da digo an riga an saka ta kuma ana buga lambobin kawai, don haka amsar ba ta dogara da nemo ƙaramin maɓalli ba.",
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
