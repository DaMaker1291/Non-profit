import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the photosynthesis lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "photosynthesis",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "GCSE Biology, bioenergetics: photosynthesis and limiting factors",
    level: "Key Stage 3 to GCSE",
    note: "An ambaci iyakar darasin a kan abin da aka wallafa; ba a rubuta wani rubutu na musamman ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ambaci abin da photosynthesis yake sha, abin da yake samarwa da inda yake faruwa. Faɗi abin da shuka take yi da kowane samfur.",
      evidence:
        "Ɗalibin ya ambaci carbon dioxide da ruwa a matsayin abubuwan da ke shiga, glucose da oxygen a matsayin samfura, ya sanya aikin a cikin chloroplast, kuma ya ce ana amfani da glucose don girma, ajiye a matsayin sitaci ko numfashi, yayin da oxygen yake barin ganye.",
    },
    {
      statement:
        "Karanta jadawalin sauri da haske. Faɗi wanne abu yake iyakance saurin a wani matsayi.",
      evidence:
        "A sashin da yake hawa da sauri na layin, ɗalibin ya ambaci ƙarfin haske a matsayin mai iyakancewa; a sashin da ya kwanta, ɗalibin ya ce wani abu dabam, kamar yawan carbon dioxide ko zafin jiki, ya karbi ragamar iyakancewa kuma ya ba da shawarar yadda za a gwada hakan.",
    },
    {
      statement:
        "Bayyana dalilin da ya sa shuka take yin abinci kuma tana yin numfashi. Faɗi dalilin da ya sa musayar iska a ganye take juyawa.",
      evidence:
        "Ɗalibin ya faɗi cewa numfashi yana gudana koyaushe a kowace ƙwayar halitta mai rai, yayin da photosynthesis yake gudana a haske kawai, don haka a duhu ganye yana shan oxygen yana sakin carbon dioxide, a haske mai ƙarfi kuma akasin hakan ne a gaba ɗaya.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["enzymes"],
    check: [
      {
        id: "d1",
        question: "Me enzyme yake yi, kuma me ke faruwa da shi idan ya yi zafi ƙwarai?",
        answer:
          "Yana tafiyar da aiki ta hanyar riƙe abin da zai sha a cikin wuri mai aiki. Idan ya yi zafi ƙwarai, wurin mai aiki yana canza siffa, don haka enzyme ɗin yana lalacewa kuma saurin yana raguwa.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question: "Me ya sa aiki a cikin ƙwayar halitta yake daina hawan sauri da zarar enzyme ɗin ya cika?",
        answer:
          "Kowane wuri mai aiki ya cika, don haka ƙara wani abu da zai sha ba zai iya ƙara saurin ba. Wani abu dabam da yawan abin da zai sha ya zama mai iyakancewa.",
        targets: ["enzymes"],
      },
    ],
  },

  introduction: {
    hook:
      "Dankalin Albasa yana kwana ɗaya a cikin akwati mai duhu. Yana tsiro wata doguwar shuka mai haske. Irin dankalin nan a kan tebur kusa da taga yana tsiro gajera kore. Dankalin yana da irin wannan makamashin da aka ajiye a wuraren biyu. A cikin akwatin babu haske.",
    why:
      "Photosynthesis yana juya makamashin haske zuwa makamashin sinadari da ke cikin glucose. Duk abin da shuka take gina yana farawa a nan. Kowane sarkar abinci ma yana farawa a nan. Amma shuka ba faifan hasken rana ba ne da yake aiki a haske kawai. Tana kuma yin numfashi koyaushe, a kowace ƙwayar halitta. Daidaiton tsakanin waɗannan sauri biyu shi ne yake bayanin musayar iska a ganye. Yana shan iska ɗaya da rana, ɗayan kuma da dare.",
  },

  explanation: [
    {
      heading: "Aikin, da inda yake faruwa",
      paragraphs: [
        "Photosynthesis yana shan carbon dioxide da ruwa. Yana amfani da makamashi daga haske. Yana gina glucose yana kuma sakin oxygen. Lissafin kalmomi yana faɗin duk wannan a layi ɗaya. Carbon dioxide da ruwa suna bayar da glucose da oxygen. Daidaitaccen lissafin alama yana amfani da shida na kowanne. Carbon dioxide shida da ruwa shida suna bayar da glucose ɗaya da oxygen shida. Aikin yana faruwa a cikin chloroplast. Chloroplast yana riƙe da chlorophyll. Chlorophyll launi ne kore mai shan haske. Ƙwayar halittar saiwa ba ta da chloroplast. Don haka saiwa ba za ta iya yin sukari da kanta ba. Saiwa tana dogara ga ganyen da ke sama da ita.",
        "Glucose ba man fetur kawai ba ne. Ana amfani da ɗan glucose nan take a numfashi. Wani ɓangare ana mai da shi sitaci don ajiya. Sitaci shi ne hanyar da shuka take ajiye sukari don dare. Wani ɓangare yana zama cellulose don katangar ƙwayar halitta. Wani kuma ana haɗa shi da nitrogen don yin amino acid. Oxygen yana barin shuka a matsayin iska. Oxygen ɗin yana zuwa daga karya ruwa. Ba ya zuwa daga carbon dioxide ba. Wannan bayani yana kawo maki a jarrabawa. Oxygen yana barin ganye ta yaɗuwa. Maida hankalinsa a cikin ganye ya fi na waje. Yaɗuwa yana ɗaukar oxygen a kan wannan bambancin.",
      ],
    },
    {
      heading: "Abin da yake da ƙarancin sauri shi ne yake ƙayyade saurin",
      paragraphs: [
        "Ƙarin haske yakan ƙara saurin photosynthesis. Hawan ba ya ci gaba har abada. A kan jadawalin sauri da ƙarfin haske, layin yana hawa. Sashin da yake hawa yana nufin haske shi ne mai iyakancewa. Haske yana da mafi ƙarancin wadata, don haka ƙarin haske yana ƙara photosynthesis. Sannan layin yana kwanƙwasa. A sashin da ya kwanta, haske ba ya iyakancewa kuma. Yawan carbon dioxide ko zafin jiki ya karbi ragamar. Abin da yake da ƙarancin wadata shi ne mai iyakancewa. Wannan abin ne kawai zai iya ƙara saurin yanzu. Enzymes ma suna nuna irin wannan cikawa.",
        "Carbon dioxide yana aiki kusan haka da haske. Ɗaga yawan carbon dioxide kuma saurin yana ƙaruwa. Sannan layin yana kwanƙwasa kuma. Gidan gona na gilashi yana ƙara carbon dioxide saboda wannan dalili. Zafin jiki yana aiki dabam. Zafi yana sa ayyukan enzyme a cikin chloroplast su yi sauri. Na wani lokaci saurin yana hawa tare da zafin jiki. Bayan matakin mafi kyau, enzymes suna lalacewa. Siffarsu tana ɓacewa kuma suna daina aiki. Sannan saurin yana faɗuwa da sauri, kuma haske ba zai iya cetonsa ba. Shuka da ta yi zafi ƙwarai tana da matsala mafi girma fiye da haske mara ƙarfi.",
      ],
    },
    {
      heading: "Shuka ma tana numfashi, koyaushe",
      paragraphs: [
        "Numfashi yana sakin makamashi daga glucose. Yana faruwa a kowace ƙwayar halitta mai rai. Yana faruwa a duhu da haske. Photosynthesis yana buƙatar chlorophyll da haske. Don haka ganye a hasken rana yana gudanar da ayyukan biyu a lokaci ɗaya. Da dare ganye yana numfashi kawai. Ayyukan biyu suna amfani da iskar gas ɗaya, a alkibla dabam. Alkiblar musayar iska tana biyo daga waɗannan sauri biyu. A duhu, oxygen yana shiga kuma carbon dioxide yana fita. A haske mai ƙarfi, photosynthesis yakan fi sauri. Sannan carbon dioxide yana shiga kuma oxygen yana fita. A wurin daidaitawa, saurin biyu suna daidai. Babu mahaɗan musayar iska a gaba ɗaya.",
      ],
    },
    {
      heading: "Gwada maganar, kada ka faɗa ta kawai",
      paragraphs: [
        "Tsiron ruwa (pondweed) a cikin ruwa yana fitar da kumfa oxygen. Ka matsar da fitilar nesa kuma kumfa kaɗan ne ke fitowa. Zana sauri da nisa kuma layin yana faɗuwa. Kumfa wakili ne kawai ga saurin. Suna ƙidaya samfur ɗaya na photosynthesis. Wannan ƙidaya yana da ma'ana ne kawai idan babu wani abu da ya canza. Zafin jiki, carbon dioxide da lafiyar shuka dole su kasance ɗaya. Maimaita kowace ƙidaya, kuma ka bar shuka ta huta tsakanin karatu. Magana game da abin da yake iyakancewa magana ce game da gwaji mai adalci. Canza abu ɗaya, ka riƙe sauran, ka gano inda saurin ya daina amsawa. Idan babu wannan kulawa, canjin saurin na iya samun dalilin da ba daidai ba. Wannan ita ce rauni da ya fi yawa a amsoshin jarrabawa.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.process",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "Haske",
          yLabel: "Sauri",
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: 12,
          points: [
            { x: 0, y: 0 },
            { x: 2, y: 4 },
            { x: 4, y: 8 },
            { x: 6, y: 10 },
            { x: 8, y: 11 },
          ],
        },
        caption:
          "Yayin da ƙarfin haske ya ƙaru, saurin photosynthesis yana ƙaruwa, amma bayan wani iyaka baya ƙaruwa kuma — wani abu dabam mai iyakancewa ya zama shinge.",
      },
      body:
        "Chlorophyll a cikin chloroplast yana shan haske. Makamashin haske yana tafiyar da ayyuka biyu. Yana karya ruwa kuma yana ɗaure carbon dioxide cikin glucose. Oxygen yana barin ganye ta yaɗuwa. Maida hankalinsa a cikin ganye ya fi na waje. Jadawalin yana nuna inda saurin yake ƙaruwa da haske da inda yake zama ɗaya.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "Makamashin haske shi ne yake tafiyar da kibiya. Cire haske kuma aikin yana tsayawa. Kowanne abin da ke shiga yana nan har yanzu.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "Ƙwayoyin palisade suna kusa da saman ganye. Suna cike da chloroplast. Suna zama a sama don su fara kamo haske mafi yawa.",
      notation: "palisade mesophyll: cike da chloroplast, saman shimfiɗa",
      caption:
        "Tsarin yana yi wa aikin hidima. Chloroplast a ƙasa zai kamo haske kaɗan ƙwarai. Ginin ganye zai ci kuɗi ɗaya.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Stomata suna a ƙarƙashin ganye. Wuraren iska suna tsakanin ƙwayoyin spongy, don iskar ta sami hanya gajera mai ɗanshi.",
      notation: "stoma + wurin iska: gajeriyar hanya ta yaɗuwa, firfiri mai girma",
      caption:
        "Yaɗuwa yana buƙatar bambanci da hanya gajera. Tsarin ganye yana bayar da duka. Ganye mai kauri da bushewa zai yi photosynthesis da wuya, ko a cikin cikakken rana.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "Tsiron ruwa yana a 10, 20, 30 da 40 cm daga fitila. Wani yana ƙidaya kumfa oxygen na minti ɗaya a kowane nisa. Zafin jiki da carbon dioxide an riƙe su ɗaya. Shuka tana huta kafin kowace ƙidaya.",
      notation: "nisa 10, 20, 30, 40 cm · kumfa a minti ana rubutu · sauran abubuwa an sarrafa su",
      caption:
        "Ƙidaya kumfa tana wakiltar sauri. Abubuwan da aka sarrafa su ne ke ba ka damar ɗora laifin kan nisa. Idan babu su, zafi ko carbon dioxide na iya zama dalilin.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Ɗalibi yana auna saurin photosynthesis na tsiron ruwa. Ƙarfin haske ya ƙaru. Saurin ya haura, sannan ya kwanta. Bayyana abin da ke faruwa a kowane sashe na jadawalin. Faɗi yadda ɗalibin zai iya gwada bayanin.",
      steps: [
        {
          move: "A sashin da yake hawa, ambaci haske a matsayin abin da yake iyakancewa. Ƙarin haske yana bayar da ƙarin sauri.",
          why:
            "Abu yana iyakancewa idan canza shi yana canza saurin. Hawan shaida ce kai tsaye. Haske yana da ƙarancin wadata a waɗannan wuraren.",
        },
        {
          move: "A sashin da ya kwanta, haske ba ya iyakancewa kuma. Wani abu dabam ya karbi ragamar. Carbon dioxide ko zafin jiki shi ne abin da ake tsammani.",
          why:
            "Saurin ya daina amsa canjin da ka yi. Hakan yana faruwa ne kawai idan wani abu dabam ya zama shinge.",
        },
        {
          move: "Gwada shi. Sake yin gwajin da ƙarin carbon dioxide. Ka riƙe haske, zafin jiki da shuka ɗaya. Duba ko sashin da ya kwanta zai tashi.",
          why:
            "Maganar ita ce carbon dioxide ne yanzu yake iyakance saurin. Gwaji mai adalci yana canza wannan abu kawai. Idan sashin ya tashi, maganar tana nan. Idan a'a, zafin jiki shine amsar da ta fi kyau.",
        },
      ],
      answer:
        "Haske yana iyakance sashin da yake hawa. Carbon dioxide ko zafin jiki yana iyakance sashin da ya kwanta. Ɗaga carbon dioxide ka riƙe sauran. Idan shi ne mai iyakancewa, sashin da ya kwanta zai tashi.",
    },
    {
      id: "w2",
      prompt:
        "An rufe ganye a cikin akwati mai gaskiya. A haske mai ƙarfi yawan carbon dioxide a cikin akwatin yana raguwa; a duhu yana ƙaruwa. Bayyana abubuwan da aka gani biyu ta amfani da ayyukan biyu da ke faruwa a ganye.",
      steps: [
        {
          move: "Photosynthesis yana shan carbon dioxide. Numfashi yana fitar da shi. Duka biyu suna faruwa a ganye.",
          why:
            "Aiki ɗaya kaɗai ba zai iya bayanin abin da aka gani ba. Duka suna nan koyaushe. Haske yana canza saurin photosynthesis.",
        },
        {
          move: "A haske mai ƙarfi, photosynthesis yana fi numfashi sauri. Sakamakon gaba ɗaya shi ne carbon dioxide yana shiga.",
          why:
            "Musayar gaba ɗaya bambanci ne tsakanin sauri biyu. Ba na'urar kunna-tsayawa ba ce. Photosynthesis yana amfani da carbon dioxide da sauri fiye da yadda numfashi yake samarwa.",
        },
        {
          move: "A duhu, photosynthesis ya tsaya. Numfashi yana ci gaba. Sakamakon gaba ɗaya shi ne carbon dioxide yana fita.",
          why:
            "Numfashi ba ya buƙatar haske. Da photosynthesis a sifili, numfashi ne kawai yake motsa carbon dioxide. Yana sakin shi.",
        },
      ],
      answer:
        "A haske, photosynthesis yana fin numfashi. Ganye yana shan carbon dioxide. A duhu, photosynthesis yana tsayawa kuma numfashi yana ci gaba. Ganye yana sakin carbon dioxide.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Shuka tana yin photosynthesis maimakon numfashi, don haka tana shan carbon dioxide kawai.",
      whyItFails:
        "Numfashi yana faruwa a kowace ƙwayar halitta mai rai, koyaushe. Wannan ya haɗa da shuka, kuma ya haɗa da hasken rana. Numfashi jerin ayyuka ne da ake sarrafa su, a matakai. Photosynthesis wani aiki ne na ƙari. Ba ya maye gurbin numfashi. Idan babu numfashi, shuka ba za ta iya sakin makamashin da ke cikin glucose da ta gina ba.",
      correction:
        "Duka suna gudana da rana. Numfashi ne kawai yake gudana da dare. Abin da kake aunawa shi ne gaba ɗaya na sauri biyu. Shi ne ya sa alkibla za ta iya juyawa.",
      contrast: {
        wrong: "shuka tana shan carbon dioxide tana sakin oxygen, shi ke nan",
        right: "shuka tana numfashi koyaushe kuma tana photosynthesis a haske; musayar iska ta gaba ɗaya ya dogara da wanne sauri ya fi girma",
      },
    },
    {
      id: "m2",
      belief: "Sashin da ya kwanta na jadawalin ƙarfin haske yana nufin photosynthesis ya tsaya.",
      whyItFails:
        "Wurin da ya kwanta sauri ne da ya daina hawa. Ba sauri a sifili ba ne. Photosynthesis har yanzu yana faruwa a wurin da ya kwanta. Sau da yawa yana fi sauri a nan fiye da ko'ina a baya. Abin da ya tsaya shi ne amsawar ga haske.",
      correction:
        "Karanta wurin da ya kwanta a matsayin canjin abin da yake iyakancewa. Wani abu dabam shi ne yake ƙayyade saurin yanzu. Ƙarin haske ba zai taimaka ba.",
      contrast: {
        wrong: "saurin sifili ne, don haka photosynthesis ya tsaya",
        right: "saurin yana tsayawa kuma yana da yawa, don haka wani abu dabam ya zama mai iyakancewa",
      },
    },
    {
      id: "m3",
      belief: "Shuka tana samun abincinta daga ƙasa.",
      whyItFails:
        "Ƙasa tana bayar da ruwa da ma'adanai. Ba ta bayar da makamashi. Yawancin nauyin bishiya yana zuwa daga carbon dioxide a cikin iska. Photosynthesis yana ɗaure wannan carbon cikin glucose. Shuka a cikin ruwa, iska da haske za ta iya girma. Shuka a cikin ƙasa ba tare da haske ba ba za ta iya ba.",
      correction:
        "Ka raba kayan albarkatu da makamashi. Saiwa tana ɗaukar ruwa da ma'adanai. Haske da iska suna bayar da makamashi da carbon. Glucose shi ne abincin shuka, kuma shuka ce take yin shi.",
      contrast: {
        wrong: "shuka tana cin abinci mai gina jiki daga ƙasa",
        right: "shuka tana gina glucose daga carbon dioxide da ruwa ta amfani da haske, kuma tana ɗaukar ma'adanai daga ƙasa",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Gidan gona na gilashi ana kiyaye shi da dumi da haske mai kyau, amma shuke-shuke har yanzu suna girma sannu. Ba da shawarar canji ɗaya da zai iya ƙara saurin photosynthesis. Bayyana dalilinka.",
      hint: "Dumi da haske mai kyau yana nufin an riga an bayar da abubuwa biyu. Wanne abu da ke shiga ba a ambata shi ba?",
      answer:
        "Ɗaga yawan carbon dioxide, misali da injin paraffin ko tsarin ƙara CO₂, domin haske da zafin jiki sun riga sun isa don haka carbon dioxide shi ne mai iyakancewa.",
      feedback: {
        correct:
          "Ka gano abin da ba a bayar da shi ba kuma ka yi amfani da ra'ayin iyakancewa wajen bayanin canjin.",
        incorrect:
          "Ƙara haske ko zafi ba zai taimaka ba idan waɗannan sun riga sun isa. Nemo abin da ke shiga ko yanayi da tambayar ba ta ambata ba.",
      },
    },
    {
      id: "p2",
      prompt:
        "Dukan ganyen biyu girma ɗaya ne. Ganye mai launi dabam yana da fararen gefuna. Bayyana dalilin da ya sa yake yin photosynthesis kaɗan fiye da ganye kore gaba ɗaya.",
      hint: "Me farin sashin ba shi da shi, kuma menene wannan abu yake yi?",
      answer:
        "Farin wuraren ba su da chlorophyll, don haka ba za su iya shan makamashin haske ba kuma ba za su iya yin photosynthesis ba, wanda ya rage ƙaramin yanki mai amfani ga girman ganye ɗaya.",
      feedback: {
        correct:
          "Ka haɗa launi da ya ɓace da aikin da ya ɓace, wanda shi ne tunanin tsari zuwa aiki da wannan babin yake buƙata.",
        incorrect:
          "Ganyen ba ya rasa ruwa ko carbon dioxide. Duba abin da farin yankin ba shi da shi.",
      },
    },
    {
      id: "p3",
      prompt:
        "An gano ganye a haske mai ƙarfi yana da yawan oxygen a ciki fiye da waje. Bayyana dalilin da ya sa oxygen yake barin ganye.",
      hint: "Yaɗuwa yana motsa barbashi daga inda suke da yawa zuwa inda suke kaɗan.",
      answer:
        "Photosynthesis yana samar da oxygen da sauri fiye da yadda numfashi yake amfani da shi, don haka yawan oxygen a cikin ganye ya fi na waje kuma oxygen yana yaɗuwa waje a kan bambancin.",
      feedback: {
        correct:
          "Ka haɗa sauri biyu da alkiblar yaɗuwa, wanda shi ne cikakken bayani.",
        incorrect:
          "Ganye ba ya tura oxygen waje. Ambaci aikin da yake motsa shi da bambancin da yake tafiyar da shi.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Bayyana dalilin da ya sa musayar iska ta gaba ɗaya a ganye take canzawa tsakanin rana da dare.",
      modelAnswer:
        "Numfashi yana faruwa a kai a kai a dukan ƙwayoyin halitta masu rai kuma yana sakin carbon dioxide yayin da yake shan oxygen. Photosynthesis yana faruwa a haske kawai, kuma yana shan carbon dioxide yayin da yake sakin oxygen. Da rana photosynthesis yakan fi numfashi sauri, don haka musayar gaba ɗaya shan carbon dioxide ne da sakin oxygen. Da dare photosynthesis yana tsayawa yayin da numfashi yake ci gaba, don haka musayar gaba ɗaya yana juyawa.",
      marking: [
        "Ya faɗi cewa numfashi yana faruwa koyaushe kuma photosynthesis a haske kawai.",
        "Ya faɗi alkiblar iskar gas ga kowane aiki daidai.",
        "Ya bayyana musayar gaba ɗaya a matsayin bambanci tsakanin sauri biyu maimakon canjin aiki.",
        "Ya yi amfani da tunanin ga yanayin rana da na dare duka.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Ɗalibi ya ce shuka da aka sanya a cikin akwati da aka rufe kuma ana haska shi zai daina photosynthesis saboda zai ƙare carbon dioxide. Bayyana abin da zai faru da gaske. Faɗi dalilin da ya sa maganar ta yi daidai kaɗan.",
      modelAnswer:
        "Photosynthesis zai sannu yayin da yawan carbon dioxide ya ragu, domin carbon dioxide ya zama abin iyakancewa. Shuka tana kuma numfashi kuma tana sakin carbon dioxide, don haka ɗan kaɗan na yawan zai kasance a cikin akwatin da aka rufe. Sannan photosynthesis yana ci gaba da sauri ɗaya da numfashi, wanda shi ne wurin daidaitawa, kuma babu mahaɗan musayar carbon dioxide ko oxygen. Maganar ta yi daidai cewa carbon dioxide ya zama mai iyakancewa, amma ta yi kuskure cewa photosynthesis zai tsaya gaba ɗaya.",
      marking: [
        "Ya gano carbon dioxide a matsayin abin da ya zama mai iyakancewa.",
        "Ya faɗi cewa numfashi yana ci gaba kuma yana sakin carbon dioxide.",
        "Ya kammala cewa saurin yana faɗuwa zuwa ƙaramin adadi maimakon ya tsaya kwatsam.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Cika taƙaitaccen bayanin photosynthesis. Ana ba kowane rami maki a matsayin cikakkiyar amsa, kuma ajiyar kalmomi yana ɗauke da kalmomi fiye da ramukan.",
      modelAnswer:
        "Carbon dioxide yana shiga ta stomata kuma ruwa yana zuwa ta xylem. A cikin chloroplast, chlorophyll yana shan makamashin haske. Samfuran su ne glucose, wanda shuka take amfani da shi don numfashi ko take ajiye shi a matsayin sitaci, da oxygen, wanda yake barin ganye ta yaɗuwa.",
      marking: [
        "Ya ambaci carbon dioxide a matsayin iskar da ake sha.",
        "Ya ambaci ruwa a matsayin ɗayan abin da ke shiga.",
        "Ya ambaci chloroplast a matsayin organelle.",
        "Ya ambaci glucose a matsayin samfurin carbohydrate.",
        "Ya ambaci oxygen a matsayin iskar da ake saki.",
      ],
      gaps: {
        template:
          "Photosynthesis yana shan [[g1]] daga iska da [[g2]] daga ƙasa. Yana faruwa a cikin [[g3]], inda chlorophyll yake shan haske. Shuka tana yin [[g4]] kuma tana sakin [[g5]].",
        wordBank: [
          "carbon dioxide",
          "ruwa",
          "chloroplast",
          "glucose",
          "oxygen",
          "nitrogen",
          "mitochondria",
        ],
        gaps: [
          { id: "g1", label: "Iskar da ake sha daga iska", accepted: ["carbon dioxide", "CO2", "carbon dioxide gas"] },
          { id: "g2", label: "Abin da ake sha daga ƙasa", accepted: ["water", "H2O", "ruwa", "H₂O"] },
          { id: "g3", label: "Organelle inda photosynthesis yake faruwa", accepted: ["chloroplast", "chloroplasts"] },
          { id: "g4", label: "Samfurin carbohydrate", accepted: ["glucose", "sugar"] },
          { id: "g5", label: "Iskar da ake saki", accepted: ["oxygen", "O2", "oxygen gas"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Daidaita kowane tsari ko abu da aikin da yake yi a photosynthesis.",
      modelAnswer:
        "Chlorophyll yana shan makamashin haske; stomata suna barin carbon dioxide ya shiga; chloroplast shi ne organelle mai ɗauke da chlorophyll; xylem yana jigilar ruwa zuwa ganye; kuma glucose shi ne samfurin carbohydrate da ake amfani da shi don numfashi ko ajiye shi a matsayin sitaci.",
      marking: [
        "Ya daidaita chlorophyll da shan haske.",
        "Ya daidaita stomata da musayar iska.",
        "Ya daidaita chloroplast da wurin photosynthesis.",
        "Ya daidaita xylem da jigilar ruwa.",
        "Ya daidaita glucose da samfurin carbohydrate.",
      ],
      matching: {
        leftHeading: "Tsari ko abu",
        rightHeading: "Aiki a photosynthesis",
        left: [
          { id: "m1", text: "Chlorophyll" },
          { id: "m2", text: "Stomata" },
          { id: "m3", text: "Chloroplast" },
          { id: "m4", text: "Xylem" },
          { id: "m5", text: "Glucose" },
        ],
        right: [
          { id: "r1", text: "Yana shan makamashin haske" },
          { id: "r2", text: "Yana barin carbon dioxide ya shiga ganye" },
          { id: "r3", text: "Organelle inda photosynthesis yake faruwa" },
          { id: "r4", text: "Yana jigilar ruwa zuwa ganye" },
          { id: "r5", text: "Samfurin carbohydrate da ake amfani da shi don numfashi ko ajiye a matsayin sitaci" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Jadawalin sauri da ƙarfin haske yana hawa da sauri a haske kaɗan sannan yana kwanta a 12 mm³ na oxygen a minti ɗaya bayan raka'o'i 20 na haske. Faɗi wanne abu yake iyakance saurin bayan raka'o'i 20. Bayyana dalilin da ya sa ƙarin haske baya ƙara shi.",
      modelAnswer:
        "Bayan raka'o'i 20, haske ba ya iyakancewa kuma; sashin da ya kwanta wani abu dabam ne yake ƙayyade shi kamar yawan carbon dioxide ko zafin jiki. Ayyukan da ke kama haske sun riga sun bayar da yadda ayyukan da ke amfani da samfuransu za su iya ɗauka, don haka ƙarin haske ba zai iya ƙara saurin gaba ɗaya ba. Ana karanta jadawalin ta kallon sashin da ya kwanta: abin da ke kan layin kwance ya daina zama shinge.",
      marking: [
        "Ya karanta sashin da ya kwanta a matsayin haske baya iyakance saurin kuma.",
        "Ya ambaci wani abu dabam mai iyakancewa, kamar yawan carbon dioxide ko zafin jiki.",
        "Ya bayyana cewa wannan abin dabam ya cika ko yana da ƙarancin wadata, don haka ƙarin haske ba zai iya ƙara saurin ba.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani tafki ya yi duhu saboda ci gaban algae kusa da saman. Shuke-shuke da ke rayuwa a ƙasan tafkin, ƙafa da yawa a ƙasa, suna mutuwa. Yi amfani da abubuwan da suke iyakancewa don bayyana dalilin da ya sa shuke-shuken suke mutuwa. Ba da shawarar dalilin da ya sa ƙara abinci mai gina jiki zai iya sa abin ya fi muni.",
      whyItTransfers:
        "Yanayin sujada ne ba ganye ba, kuma sarkar dalili tana wucewa ta shigar haske, photosynthesis a ƙasan tafkin da gasa a saman. Dole ɗalibin ya yi amfani da irin wannan tunanin abin da yake iyakancewa ba tare da jadawali ko zane mai alama ba.",
      answer:
        "Algae suna shan haske kusa da saman, don haka haske kaɗan ne ke isa ƙasa kuma haske ya zama abin da yake iyakancewa ga shuke-shuken da suke cikin ruwa, waɗanda suke yin photosynthesis sannu ƙwarai don su rayu. Ƙara abinci mai gina jiki yana ƙara ciyar da algae, yana sa ruwan ya fi duhu kuma yana rage shigar haske ƙari.",
      marking: [
        "Ya gano haske a matsayin abin da yake iyakancewa ga shuken da ke cikin ruwa.",
        "Ya haɗa raguwar haske da ƙarancin saurin photosynthesis da mutuwar shuke-shuke.",
        "Ya bayyana cewa ƙarin abinci mai gina jiki yana ƙara ci gaban algae kuma yana ƙara rage shigar haske.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ambaci abubuwan da ke shiga da samfuran photosynthesis da organelle inda yake faruwa.",
      answer:
        "Abubuwan da ke shiga: carbon dioxide da ruwa; samfura: glucose da oxygen; a cikin chloroplast.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Me ya sa ƙara zafin jiki na shuka mai yin photosynthesis yake ƙara saurin har wani iyaka sannan ya rage saurin kwatsam?",
      answer:
        "Yanayi mai zafi yana ƙara saurin ayyukan enzyme har zuwa mafi kyawun mataki; bayan haka enzymes suna lalacewa kuma saurin yana faɗuwa.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "An ajiye shuka a duhu na kwana biyu. Bayyana dalilin da ya sa ganyenta har yanzu suna samar da carbon dioxide.",
      answer:
        "Numfashi yana ci gaba a dukan ƙwayoyin halitta masu rai ba tare da la'akari da haske ba, yana sakin carbon dioxide, yayin da photosynthesis ya tsaya.",
      when: "month-later",
    },
  ],

  summary: [
    "Photosynthesis yana amfani da makamashin haske. Yana gina glucose daga carbon dioxide da ruwa a cikin chloroplast.",
    "Abin da yake da ƙarancin sauri shi ne yake ƙayyade saurin. Sashin da ya kwanta yana nufin wani abu dabam yana iyakancewa.",
    "Shuka tana numfashi koyaushe. Musayar iska gaba ɗaya ce ta sauri biyu.",
    "Tsari yana yi wa aiki hidima. Chloroplast, stomata da wuraren iska suna sa aikin ya yi tasiri.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana bayanin zanen aiki a matsayin jerin matakai masu tsari tare da ambaton abin da yake tafiyar da kowane mataki, kuma ana bayar da jadawalin a matsayin tebur na ƙima tare da bayaninsa.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana bambanta yanayin haske da duhu a jadawalin ta salon layi da alamu, ba da launi ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "An tsara ayyukan biyu a cikin kwatancen ginshiƙi biyu don a karanta yanayin rana da dare a kwance maimakon a ciro su daga rubutu.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana iya ƙara girman dukan zane, kuma kowane rubutu yana samuwa a matsayin rubutu mai girman jikin bayani.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Duk bayani, misalai, ayyukan horo da jarrabawa a wannan darasi na farko ne na OpenMind.",
    },
    {
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar darasin a kan abin da aka wallafa na GCSE biology game da makamashin halitta.",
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
