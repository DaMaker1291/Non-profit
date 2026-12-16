import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the cells lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "cells",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "GCSE Biology, cell biology: cell structure, specialised cells and surface area",
    level: "Key Stage 3 to GCSE",
    note: "An ambaci iyakar darasin a kan abin da aka wallafa; ba a rubuta wani rubutu na musamman ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ambaci siffofin da ƙwayoyin halittar dabba suke da su. Faɗi aikin kowanne ga ƙwayar halitta. Kada ka yi suna kawai.",
      evidence:
        "Ɗalibin ya bayyana fatun ƙwayar halitta a matsayin iyaka mai kula da abin da ke shiga da fita, ruwan ƙwayar halitta a matsayin wurin da ayyukan suke faruwa, nucleus a matsayin wurin ajiyar bayanan gado, da mitochondria a matsayin wurin da ake sakin makamashi daga glucose.",
    },
    {
      statement:
        "Bayyana yadda siffar ƙwayar halitta ta musamman take taimaka mata ta yi aiki ɗaya.",
      evidence:
        "Ga ƙwayar gashin saiwa, ɗalibin ya danganta dogon ɓangaren da ya fito da firfirin da ya fi girma, don haka saurin shan ruwa da ion na ma'adinai ya fi sauri.",
    },
    {
      statement:
        "Bayyana dalilin da ya sa yawancin ƙwayoyin halitta suke ƙanana. Yi amfani da dangantakar da ke tsakanin firfirin waje da girma.",
      evidence:
        "Ɗalibin ya faɗi cewa yayin da ƙwayar halitta take girma, girmanta yana ƙaruwa da sauri fiye da firfirin waje, don haka fatu ba zai iya ba da isasshen oxygen ko cire isasshen sharar ga ƙwayar gaba ɗaya ba.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Wace ce mafi ƙaramar sashe da abu mai rai yake haɗuwa da ita?",
        answer:
          "Ƙwayar halitta. Wasu abubuwa masu rai ƙwayar halitta ɗaya ce kawai. Kowane abu mai rai da ya fi girma an gina shi da ƙwayoyin halitta da yawa da suke aiki tare.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "Gida yana da bango, ɗakuna da tsarin dumama. Wane sashen ƙwayar halitta yake kama da bango? Wane sashe yake kama da tsarin dumama?",
        answer:
          "Fatun ƙwayar halitta yana kama da bango. Yana raba ciki da waje. Mitochondria yana kama da tsarin dumama. Yana sakin makamashi.",
        targets: ["cells"],
      },
    ],
  },

  introduction: {
    hook:
      "Ka tsage saman fatar jikinka. A cikin 'yan kwanaki ramin yana rufewa. Ba a ƙara wani abu daga waje ba. Ƙwayoyin halitta da ke gefen yankin suna rarrabuwa su cika gurin. Ƙwayar halitta na iya yin haka domin ita masana'anta ce da za ta iya kwafin kanta. Yankin da aka yi a kan gangar jikin shuka yana warkewa haka. Hakanan karce a kan sikeli na kifi, da rauni a ganyen shuka.",
    why:
      "Ƙwayar halitta ita ce mafi ƙaramar sashe da za ta iya gudanar da dukan ayyukan rayuwa. Tana shan abubuwa. Tana sakin makamashi. Tana gina kwayoyin halitta. Tana kwafin umarninta. Kusan kowace tambaya a ilimin halitta tana tambayar me ƙwayar halitta take yi. Shi ne ya sa sassan da ke cikinta suke da muhimmanci. Jerin sunaye ba bayani ba ne. Kowane sashe yana nan saboda wani aiki. Siffar ƙwayar halitta shaida ce ga aikin da take yi.",
  },

  explanation: [
    {
      heading: "Ƙwayar halitta ita ce iyaka da ke kewaye da masana'antar sinadari",
      paragraphs: [
        "Kowace ƙwayar halitta an lulluɓe ta da fatu. Fatu siriri ne. Yana raba ciki da waje. Yana kuma kula da abin da ke wucewa. Wannan kulawa ita ce muhimmin ɓangaren. Bango kawai zai hana komai shiga da fita. Ƙwayar halitta ba za ta iya shan glucose ko oxygen ba. Ba za ta iya cire sharar da take samarwa ba. A cikin fatun akwai ruwan ƙwayar halitta. Wannan magani ne mai ruwa. Yawancin ayyukan ƙwayar halitta suna faruwa a nan. Ruwan ƙwayar halitta yana kuma riƙe da bayanan gado. Wannan bayanin yana ɗauke da umarnin gina ƙwayar halitta da tafiyar da ita. Kowane sashe a cikin ƙwayar halitta da yake da aikinsa ana kiransa organelle.",
        "Ƙwayoyin halittar dabba suna riƙe da bayanansu na gado a cikin nucleus. Suna kuma ɗauke da mitochondria. Waɗannan su ne wuraren da ake sakin makamashi daga glucose. Wannan sakin yana faruwa yayin numfashi. Ƙwayoyin halittar shuka suna da sassan farko ɗin nan. Suna ƙara wasu uku. Kowane ƙari yana amsa wata matsala da shuka take fuskanta. Dabba ba ta da wannan matsala. Shuka ba za ta iya motsawa don neman haske ko ruwa ba. Ba za ta iya amfani da kwarangwal don tsayawa a tsaye ba.",
      ],
    },
    {
      heading: "Ƙwayar halittar shuka tana ƙara sassan biyu, kowanne da dalili",
      paragraphs: [
        "Ƙwayar halittar shuka tana da katangar ƙwayar halitta a wajen fatunta. An yi katangar da cellulose. Cellulose abu ne mai ƙarfi. Wannan ƙarfin yana barin shuka ta tsaya a tsaye ba tare da ƙashi ba. Fatun yana nan har yanzu, a cikin katangar. Har yanzu yana kula da abin da ke shiga. Don haka ƙwayar halittar shuka ba akwati kawai ba ne. Idan ƙwayar halittar shuka ta sha ruwa, wurin ajiya yana kumbura. Yana matsawa fatun a kan katanga. Wannan matsin yana sa gangar jikin mara ƙarfi ya tsaya da ƙarfi maimakon ya lankwashe.",
        "Chloroplast yana riƙe da chlorophyll. Chlorophyll launi ne kore. Yana shan haske. Sannan shuka tana yin glucose daga carbon dioxide da ruwa. Ƙwayar halittar saiwa ba ta da chloroplast. Babu haske da ke isa gare ta a ƙarƙashin ƙasa. Shi ne ya sa shuka take dogara ga ganyenta don sukari. Babban wurin ajiya (vacuole) yana ajiye ruwa da abubuwan da suka narke. Yana zama a cikin ƙwayar halitta, ba kamar ɗan digo na wucin gadi ba. Kowane ɗayan waɗannan sassan shaida ne ga yadda shuka take rayuwa.",
      ],
    },
    {
      heading: "Keɓewa don aiki siffa ce da take yin aiki",
      paragraphs: [
        "Yawancin ƙwayoyin halitta a cikin babban abu mai rai an keɓe su don ayyuka. Wato siffarsu da sassansu sun dace da aiki ɗaya. Ƙwayar halittar jini ja tana da rami a kowane gefe. Ana kiran wannan siffa biconcave. Tana ba ƙwayar halitta firfirin da ya fi girma ga girmanta. Don haka ƙwayar halitta tana iya shan da sakin oxygen da sauri. Ƙwayar halitta kuma tana rasa nucleus ɗinta yayin da take girma. Hakan yana barin wuri mai yawa ga haemoglobin. Haemoglobin shi ne launi mai ɗaukar oxygen. Idan babu nucleus, ƙwayar halitta ba za ta iya rarrabuwa ko gyara kanta ba. Tana rayuwa kusan wata huɗu.",
        "Ƙwayar gashin saiwa tana da dogon ɓangare siriri da ke shiga cikin ƙasa. Wannan ɓangaren yana ƙara firfirin waje na ƙwayar halitta. Ruwa da ion na ma'adinai za su iya wucewa fatu da sauri. Ƙwayar maniyyi tana da wutsiya don motsi. Tana kuma da mitochondria da yawa. Waɗannan mitochondria suna sakin makamashin da motsi yake buƙata. Ƙwayar jijiya tana da tsawo. Ƙwayar halitta ɗaya za ta iya ɗaukar sigina nesa. A kowane hali siffar ba ado ba ce. Ita ce siffar jiki ta aikin. Hakanan ana iya shan ion na ma'adinai ta hanyar ɗauka mai amfani da makamashi (active transport). Wannan motsi ne da yake amfani da makamashi, ba yaɗuwa ba. Yana iya matsawa wani abu a kan bambanci. Bambanci shi ne banbanci a maida hankali.",
      ],
    },
    {
      heading: "Me ya sa ƙwayoyin halitta suke zama ƙanana",
      paragraphs: [
        "Yayin da ƙwayar halitta take girma, girmanta yana ƙaruwa da sauri fiye da firfirin waje. Girma yana ƙaruwa da kubu na tsawon. Firfiri yana ƙaruwa da murabba'i na tsawon. Ƙwayar halitta da ta ninka faɗinta tana da girma sau takwas. Tana da fatu sau huɗu kawai. Oxygen da glucose suna shiga ta fatu. Sharar tana fita ta wannan hanya. Babban ƙwayar halitta ba zai iya ba da cikinta da sauri daidai ba. Ingantaccen fatu ba zai gyara hakan ba.",
        "Don haka babban abu mai rai an gina shi da ƙwayoyin halitta ƙanana da yawa. Ƙwayoyin halitta masu girma ƙwarai kaɗan ba za su yi aiki ba. Ƙwayoyin halitta da suke buƙatar musayar abu da sauri ana siffanta su don ƙara firfiri. Ana lalata su, tsawaita su ko nannaɗe su. Ƙwayar gashin saiwa ƙarama ce, amma tana da dogon ɓangare. Tana samun firfiri ba tare da ta sami girma mai yawa ba. Rufin hanjin ƙanana yana aiki haka. Yana da tsinke-tsinke kamar yatsun hannu maimakon bututu mai santsi.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      figure: {
        spec: {
          kind: "venn",
          labelA: "Ƙwayar dabba",
          labelB: "Ƙwayar shuka",
          onlyA: 0,
          onlyB: 3,
          both: 4,
          neither: 0,
        },
        caption:
          "Zanen Venn na ƙwayar dabba da ta shuka: siffofi 4 suna tare a dukan biyu, ƙwayar shuka tana da ƙarin 3 (katanga, chloroplast, babban wurin ajiya).",
      },
      body:
        "Ƙwayar halittar dabba tana da fatu mai kula da abin da ke shiga da fita. Ruwan ƙwayar halitta shi ne wurin da ayyukan suke faruwa. Nucleus yana riƙe da umarnin gado. Mitochondria yana sakin makamashi daga glucose. Ribosome yana haɗa furotin. Kowane sashe yana da aiki ba suna kawai ba, don jerin sunaye ya sami ma'ana.",
      notation: "fatu · ruwan ƙwayar halitta · nucleus · mitochondria · ribosome",
      caption:
        "Fatun shi ne iyaka. Ba bangon ɗaki ba ne, domin yana zaɓar abin da ke wucewa. Ƙwayar halitta da ta rasa wannan kulawa za ta cika da duk abin da ke kewaye da ita. Za ta kuma rasa abubuwan da take buƙata.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "Oxygen yana shiga cikin ƙwayar halitta domin maida hankalinsa a waje ya fi na ciki. Don haka yana yaɗuwa a kan wannan bambanci. Carbon dioxide yana fita saboda wannan dalili a akasin haka. Numfashi yana sa yawansa ya fi abin da ake amfani da shi sauri.",
      notation: "oxygen: babba a waje → kaɗan a ciki · carbon dioxide: babba a ciki → kaɗan a waje",
      caption:
        "Yaɗuwa yana buƙatar banbanci a maida hankali. Yana kuma buƙatar hanya mai tsawo kaɗan. Ƙwayar halitta da aka lalata tana riƙe da duka. Shi ne ya sa siffar ƙwayar jini ja ta zama ɓangare na aikinta. Ba haɗari ne na zane ba.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Ƙwayar gashin saiwa tana da tsawo kuma siriri. Wannan siffa tana ba da firfirin waje mai girma da ke hulɗa da ƙasa. Wannan firfiri mai girma yana barin ruwa da ion na ma'adinai su wuce da sauri. Ƙwayar gajera mai kama da girma ɗaya ba za ta iya yin haka ba.",
      notation: "dogon ɓangare → firfiri mai girma → shan abu da sauri",
      caption:
        "Ɓangaren yana ƙara kaɗan ga girmar ƙwayar halitta. Don haka kusan duk ribar yana a firfirin. Radiator yana yin irin wannan ciniki. An gina shi da fikafikai saboda wannan dalili.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "Ƙwayar halittar shuka tana da katangar cellulose a wajen fatunta. Katangar tana da ƙarfi a kan ja. Wannan ƙarfin yana barin ƙwayar halitta ta riƙe siffarta. Yana kuma barin shuka ta tsaya a tsaye ba tare da kwarangwal ba. Wurin ajiya yana matsawa fatun a kan katangar, don haka nama yana zama da ƙarfi.",
      notation: "katangar ƙwayar halitta: cellulose · wurin ajiya: ajiyar ruwa da matsi",
      caption:
        "Shuka da ta rasa ruwa tana lankwashewa. Wurin ajiyarta ya ruɓe. Fatun ba ya matsawa a kan katangar kuma. Katangar tana nan har yanzu. Shi ne ya sa shuka ba ta faɗuwa gaba ɗaya ba.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Ƙwayar gashin saiwa tana da dogon ɓangare siriri da ke shiga cikin ƙasa. Bayyana yadda wannan siffa take taimaka wa shuka ta sha ruwa da ion na ma'adinai.",
      steps: [
        {
          move: "Ambaci aikin ƙwayar halitta da farko. Tana shan ruwa da ion na ma'adinai daga ƙasa.",
          why:
            "Siffar ba ta da ma'ana idan babu aikin. Idan babu aikin, ɓangaren abu ne kawai da za a haddace.",
        },
        {
          move: "Danganta ɓangaren da firfirin waje. Dogon siffar siriri tana ba da firfirin fatu mai girma da ke hulɗa da ƙasa.",
          why:
            "Shan abu yana faruwa a fadin fatu. Don haka saurin yana dogara da yawan fatun da ke buɗe. Dogon ɓangare yana buɗe fatu da yawa ga kusan girma ɗaya.",
        },
        {
          move: "Danganta firfirin da saurin. Firfiri mai yawa yana nufin ruwa da ion da yawa suna wucewa kowane daƙiƙa.",
          why:
            "Yaɗuwa da ɗauka mai amfani da makamashi duk suna dogara da yankin da ke akwai. Siffar ba ta canza ƙasa ko buƙatar shuka ba. Tana canza saurin da abu zai iya wucewa.",
        },
      ],
      answer:
        "Dogon ɓangaren yana ba ƙwayar halitta firfirin waje mai girma da ke hulɗa da ƙasa. Don haka ruwa da ion na ma'adinai za su iya wucewa fatu da sauri. Ƙwayar gajera mai kama da girma ɗaya ba za ta iya yin haka ba.",
    },
    {
      id: "w2",
      prompt:
        "Ƙwayar jini ja ba ta da nucleus. Ɗalibi ya ce hakan na nufin ba za ta iya zama ƙwayar halitta mai rai ba. Ka yi la'akari da maganar ɗalibin.",
      steps: [
        {
          move: "Faɗi abin da nucleus yake yi a al'ada. Yana riƙe da umarnin gado kuma yana tafiyar da ƙwayar halitta.",
          why:
            "Maganar tana dogara da abin da nucleus yake yi. Ƙwayar halitta da ba ta da shi ta rasa wani abu mai muhimmanci. Don haka maganar ba wauta ba ce.",
        },
        {
          move: "Bayyana abin da ƙwayar halitta take samu. Tana da ƙarin wuri ga haemoglobin, don haka kowace ƙwayar halitta tana ɗaukar ƙarin oxygen.",
          why:
            "Rashin ciniki ne, ba gazawa ba. Ƙwayar halitta da ta cika da haemoglobin tana ɗaukar ƙarin oxygen ga kowace ƙwayar. Wannan shi ne aikin da ƙwayar halitta take zama saboda shi.",
        },
        {
          move: "Kammala cewa har yanzu ƙwayar halitta ce mai rai, amma ta musamman wadda ba za ta iya rarrabuwa ba.",
          why:
            "Har yanzu tana yin numfashi da sauran ayyuka. Don haka tana raye ta gwajin da sauran ƙwayoyin halitta suke bi. Ba za ta iya gyara kanta ko rarrabuwa ba. Shi ne ya sa jiki yake ci gaba da yin sababbin ƙwayoyin halitta daga ƙwayoyin halitta masu tushe. Ƙwayar halitta mai tushe ba ta keɓe ba. Tana iya rarrabuwa ta zama wani nau'in ƙwayar halitta.",
        },
      ],
      answer:
        "Maganar ba daidai ba ce. Ƙwayar halitta tana raye, domin har yanzu tana yin ayyuka kamar numfashi. Amma ta rasa nucleus ɗinta a musayar ƙarin haemoglobin. Don haka ba za ta iya rarrabuwa ba, kuma tana rayuwa kusan wata huɗu kawai.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Ƙwayar halittar shuka tana da katangar ƙwayar halitta maimakon fatu.",
      whyItFails:
        "Katangar tana wajen fatun. Ba ta maye gurbinsa. Fatun yana nan har yanzu, kuma har yanzu yana kula da abin da ke shiga da fita. Ƙwayar halitta da ke da katanga kawai za ta zama akwati buɗaɗɗe. Katangar tana bayar da ƙarfi. Fatun yana bayar da kulawa.",
      correction:
        "Zana katangar a matsayin shimfiɗa ta waje. Zana fatun a matsayin shimfiɗa ta ciki daban. Sannan ka tambayi me kowanne yake yi. Ƙarfi da zaɓi ayyuka ne dabam, don haka ƙwayar halittar shuka tana buƙatar duka.",
      contrast: {
        wrong: "katangar ita ce murfin waje, don haka ba a buƙatar fatu",
        right: "katangar tana wajen fatun; fatun har yanzu yana kula da abin da ke wucewa",
      },
    },
    {
      id: "m2",
      belief: "Ƙwayoyin jini ja ba su da nucleus domin ƙwayoyin halitta ne masu sauƙi.",
      whyItFails:
        "Suna farawa da nucleus kuma suna rasa shi yayin da suke girma. Rashin keɓewa ne don aiki, domin yana ba da wuri ga haemoglobin. Ba alamar cewa ƙwayar halitta ta farko ba ce. Ƙwayar halitta da ba ta taɓa samun nucleus ba ba za ta iya riƙe umarnin yin haemoglobin ba.",
      correction:
        "Bayyana yadda ƙwayar halitta take girma. Ƙwayar halitta mai tushe tana rarrabuwa ta cika da haemoglobin. Sannan tana rasa nucleus ɗinta. Ƙwayar halitta da ta girma ta keɓe ce, ba mai sauƙi ba.",
      contrast: {
        wrong: "babu nucleus yana nufin ƙwayar halitta mai sauƙi ta farko",
        right: "ana rasa nucleus yayin girma don ƙwayar halitta ta ɗauki ƙarin oxygen",
      },
    },
    {
      id: "m3",
      belief: "Babbar ƙwayar halitta tana da kyau domin tana da ƙarin wuri ga ayyukanta.",
      whyItFails:
        "Babbar ƙwayar halitta tana da ƙarin girma. Amma firfirin wajenta yana ƙaruwa a hankali fiye da girmanta. Oxygen da sharar suna wucewa fatu. Don haka cikin babbar ƙwayar halitta ana ba shi abubuwa a hankali, ba da sauri ba. Girma ciniki ne tsakanin wuri da musayar abu.",
      correction:
        "Kwatanta firfirin waje da girma yayin da ƙwayar halitta take girma. Idan musayar abu ita ce iyaka, ƙwayar halitta dole ta kasance ƙarama. Ko kuma ta canza siffarta don ƙara firfiri, ba girma ba.",
      contrast: {
        wrong: "babbar ƙwayar halitta, ƙarin wuri, don haka tana aiki mafi kyau",
        right: "babbar ƙwayar halitta, ƙarancin firfiri ga kowane girma, don haka musayar abu ya zama iyaka",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Ƙwayar maniyyi tana da mitochondria da yawa a sashen da ke bayan kanta. Bayyana dalilin da ya sa hakan yake da amfani.",
      hint:
        "Me mitochondria yake saki, kuma me wutsiyar ƙwayar maniyyi take buƙata don motsi?",
      answer:
        "Mitochondria yana sakin makamashi daga glucose yayin numfashi, kuma wutsiya tana buƙatar makamashi don motsa ƙwayar maniyyi zuwa ga kwai, don haka mitochondria da yawa suna ba da wannan makamashin kusa da inda ake amfani da shi.",
      feedback: {
        correct:
          "Ka danganta tsarin da buƙatar makamashi na motsi, wanda shi ne dalilin da wannan tambaya take gwadawa.",
        incorrect:
          "Mitochondria baya ajiye bayanan gado na maniyyi. Faɗi aikin da yake sakin makamashi da sashen ƙwayar halitta da yake amfani da shi.",
      },
    },
    {
      id: "p2",
      prompt:
        "Ƙwayar halitta a cikin tafki tana da faɗin 1 mm, wadda ta fi ta al'ada girma ƙwarai. Bayyana matsala ɗaya da wannan yake haifar wa ƙwayar halitta.",
      hint:
        "Kwatanta firfirin waje na ƙwayar halitta da girmarta, kuma ka yi tunani game da yadda oxygen yake isa ciki.",
      answer:
        "Girmarta tana da yawa idan aka kwatanta da firfirin wajenta, don haka oxygen da ke yaɗuwa ta fatu ba zai iya isa ciki da sauri don ba da cikakkiyar ƙwayar halitta ba, kuma sharar ba za ta iya fita da sauri ba.",
      feedback: {
        correct:
          "Ka yi amfani da dangantakar firfiri da girma maimakon cewa kawai ƙwayar halitta ta yi girma ƙwarai.",
        incorrect:
          "Girma ba matsala ba ne shi kaɗai. Matsalar ita ce rabon firfiri da girma da abin da hakan yake yi wa yaɗuwa.",
      },
    },
    {
      id: "p3",
      prompt:
        "An bar shuka ba tare da ruwa ba kuma gangar jikinta ta lankwashe. Bayyana abin da ya faru a cikin ƙwayoyin halittar gangar jikin.",
      hint: "Me yake matsawa fatun a kan katangar ƙwayar halitta a al'ada?",
      answer:
        "Wurin ajiya ya rasa ruwa ya ruɓe, don haka ba ya matsawa fatun a kan katangar kuma. Idan babu wannan matsin, ƙwayoyin halitta suna rasa ƙarfinsu kuma gangar jikin tana lankwashewa.",
      feedback: {
        correct:
          "Ka haɗa rashin ruwa da wurin ajiya, da matsin a kan katanga, da siffar shuka.",
        incorrect:
          "Katangar ƙwayar halitta ba ta ɓace ba. Ka yi tunani game da abin da yake cika wurin ajiya da abin da yake yi wa matsin ciki na ƙwayar halitta.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Bayyana dalilin da ya sa ƙwayar maniyyi take buƙatar mitochondria da yawa da wutsiya. Sannan bayyana dalilin da ya sa ƙwayar jini ja ba ta buƙatar ko ɗaya.",
      modelAnswer:
        "Dukan ƙwayoyin halittar biyu an keɓe su don wani aiki na musamman, don haka siffofinsu sun bambanta. Ɗaya daga cikinsu, ƙwayar maniyyi, dole ta yi tafiya zuwa ga kwai. Tana da wutsiya don motsi. Tana kuma da mitochondria da yawa, don sakin makamashin da motsi yake buƙata. Ɗayan kuma, ƙwayar jini ja, dole ta ɗauki oxygen. Tana da siffar biconcave don firfiri mai girma. Tana rasa nucleus ɗinta don ba da wuri ga haemoglobin. Ba ta buƙatar yin tafiya da kanta ko rarrabuwa. Don haka wutsiya da mitochondria da yawa za su ɗauki wurin da ya fi dacewa a yi amfani da shi ga haemoglobin.",
      marking: [
        "Ya faɗi cewa dukan ƙwayoyin halittar biyu an keɓe su don ayyuka dabam.",
        "Ya danganta wutsiyar ƙwayar maniyyi da motsi, da mitochondria nata da sakin makamashi.",
        "Ya danganta siffar ƙwayar jini ja da firfirin waje, da rashin nucleus ɗinta da yawan haemoglobin.",
        "Ya bayyana bambancin a matsayin ciniki tsakanin ayyuka biyu maimakon cewa ɗaya ta fi ta ba.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Ƙwayar ganye da ƙwayar saiwa sun fito daga shuka ɗaya. Bayyana bambanci ɗaya tsakanin su, kuma ka faɗi dalilin da ya sa yake.",
      modelAnswer:
        "Ƙwayar ganye tana ɗauke da chloroplast. Ƙwayar saiwa ba ta ɗauke da shi ba. Haske yana isa ganye amma ba ya isa ƙasa. Don haka ganye ne kawai zai iya yin photosynthesis.",
      marking: [
        "Ya ambaci bambanci na gaske, kamar chloroplast ko rashin haske a ƙarƙashin ƙasa.",
        "Ya bayyana bambancin a kan aikin ƙwayar halitta da yanayin da take ciki.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Wanne organelle yake sakin makamashi daga glucose a cikin ƙwayar halittar dabba?",
      modelAnswer: "Mitochondrion.",
      marking: [
        "Ya ambaci mitochondrion.",
        "Ya bambanta shi da nucleus, wanda yake ajiye umarni maimakon sakin makamashi.",
      ],
      check: {
        accepted: ["mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Ƙwayar halitta mai kama da ƙwallo ta ninka diamita. Firfirin waje ya zama sau huɗu, amma girmarta ta zama sau takwas. Bayyana dalilin da ya sa hakan yake sa yaɗuwa kaɗai ba ya isa ga oxygen da sharar.",
      modelAnswer:
        "Yaɗuwa yana kawo oxygen ciki kuma yana fitar da sharar ta kan fatu. Don haka saurin yana dogara da firfirin da ke akwai. Buƙatar ƙwayar halitta ga oxygen tana dogara da girmarta. Kowane ɓangare na ruwan ƙwayar halitta yana numfashi. Idan diamita ta ninka, firfirin waje ya ƙaru sau huɗu. Girma ya ƙaru sau takwas. Don haka akwai rabin firfiri kawai ga kowane raka'a na girma. Fatun ba zai iya ba da isasshen oxygen ba. Ba zai iya cire sharar da sauri ba. Don haka yaɗuwa kaɗai ba ya isa. Ƙwayar halitta dole ta kasance ƙarama, ko ta zama lallausiya ko nannaɗɗiya.",
      marking: [
        "Ya faɗi cewa firfirin waje ya zama sau huɗu yayin da girma ya zama sau takwas.",
        "Ya danganta firfirin waje da saurin musayar abu, da girma da buƙatar oxygen da samar da sharar.",
        "Ya kammala cewa rabon firfiri da girma ya ragu da rabi, don haka yaɗuwa kaɗai ba za ta iya yi wa dukan ƙwayar halitta ba.",
        "Ya yi amfani da ra'ayin don bayyana dalilin da ya sa yawancin ƙwayoyin halitta suke zama ƙanana ko kuma suna da siffa lallausiya ko nannaɗɗiya.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani abu mai rai mai ƙwayar halitta ɗaya yana rayuwa a cikin tafki kuma ya fi ƙwayar halitta ta al'ada girma ƙwarai. Yana da siffa lallausiya kamar faranti da ƙananan wurin ajiyar ruwa masu yawa da ke fitar da ruwa. Bayyana yadda siffarsa da wurin ajiyarsa suke taimaka masa ya rayu. Yi amfani da firfirin waje da girma a amsarka.",
      whyItTransfers:
        "Wannan abu mai rai ba ƙwayar halitta ba ce daga zane na littafi, kuma ba a yi wa wani sashe alama ga ɗalibin ba. Dole a yi amfani da irin wannan tunanin firfiri da girma a kan wani siffar da ba a sani ba da kuma wata matsala, daidaiton ruwa, da darasin bai ambata ba.",
      answer:
        "Siffar lallausiya tana ba da firfirin waje mafi girma ga girmarta, don haka oxygen zai iya yaɗuwa ciki, sharar kuma ta fita da sauri ga babbar ƙwayar halitta. Wurin ajiyar ruwa mai fitarwa yana fitar da ruwan da ya shiga ta osmosis, domin abu mai rai a ruwa mai daddawa yana ɗaukar ruwa a kai a kai kuma in ba haka ba zai kumbura ya fashe.",
      marking: [
        "Ya danganta siffar lallausiya da firfirin waje mafi girma da saurin musayar abu.",
        "Ya bayyana cewa ruwa yana shiga ta osmosis daga tafkin.",
        "Ya bayyana cewa wurin ajiya yana cire ruwan da ya wuce kuma yana hana ƙwayar halitta fashewa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ambaci siffofi uku da ake samu a ƙwayar halittar shuka amma ba a ƙwayar halittar dabba ba.",
      answer: "Katangar ƙwayar halitta, chloroplast da babban wurin ajiya.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Me ya sa ƙwayar gashin saiwa ba ta da chloroplast?",
      answer:
        "Chloroplast yana shan haske don photosynthesis, kuma babu haske da ke isa saiwa a ƙarƙashin ƙasa, don haka ƙwayar halitta ba ta buƙatar su.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Bayyana dalilin da ya sa ƙwayar halitta da ta yi girma ƙwarai ba za ta iya dogaro da yaɗuwa kaɗai ba.",
      answer:
        "Girmarta tana ƙaruwa da sauri fiye da firfirinta, don haka fatu ba zai iya ba da isasshen oxygen ko cire sharar da sauri ga dukan ƙwayar halitta ba.",
      when: "month-later",
    },
  ],

  summary: [
    "Ƙwayar halitta sashe ne da fatu ya lulluɓe. Ayyukan rayuwa suna faruwa a cikinta. Kowane sashe yana nan saboda wani aiki.",
    "Ƙwayar halittar shuka tana ƙara katangar cellulose, chloroplast da babban wurin ajiya. Kowanne yana amsa wata matsala da shuka take fuskanta.",
    "Ƙwayar halitta ta musamman an siffanta ta don aiki ɗaya. Siffar shaida ce ga wannan aikin.",
    "Ƙwayoyin halitta suna zama ƙanana. Firfirin waje yana ƙaruwa a hankali fiye da girma, kuma hakan yana iyakance musayar abu.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana bayanin kowane zanen ƙwayar halitta a matsayin jerin sassan da aikinsu da wurinsu, don bayanin ya ɗauki koyarwa ba sunaye kawai ba.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana rubuta sunan kowane sashe a kowane zane tare da inuwa, don haka babu ɓangare da ke dogara da launi kawai.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana gabatar da kowane sashe a cikin tsari ɗaya na sassa uku — suna, aiki, dalilin da ya sa aikin yake da muhimmanci — don nauyin karatu ya kasance mai sauƙin hasashe.",
    },
    {
      need: "motor",
      alternative:
        "Darasin yana buƙatar rubutu ko zaɓi, ba ja ba; ana iya karanta zanen ba tare da hulɗa ba.",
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
      attribution: "An ambaci iyakar darasin a kan abin da aka wallafa na GCSE biology game da ilimin halittar ƙwayoyin halitta.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
