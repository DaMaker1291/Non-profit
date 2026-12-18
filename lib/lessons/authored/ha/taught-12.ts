import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_12: Record<string, TaughtLesson> = {
  cells: {
    hook:
      "Ka tsage saman fatar jikinka. A cikin 'yan kwanaki ramin yana rufewa ba tare da an ƙara wani abu daga waje ba. Ƙwayoyin halitta da ke gefen yankin suna rarrabuwa su cika gurin. Haka yake a kan gangar jikin shuka, karce a kan sikeli na kifi, da rauni a ganyen shuka.",
    why:
      "Ƙwayar halitta ita ce mafi ƙaramar sashe da za ta iya gudanar da dukan ayyukan rayuwa. Tana shan abubuwa, tana sakin makamashi, tana gina kwayoyin halitta kuma tana kwafin umarninta. Kowane sashe a cikinta yana nan saboda wani aiki.",
    sections: [
      {
        heading: "Ƙwayar halitta ita ce iyaka da ke kewaye da masana'antar sinadari",
        paragraphs: [
          "Kowace ƙwayar halitta an lulluɓe ta da fatu. Fatu siriri ne da ke raba ciki da waje kuma yana kula da abin da ke wucewa. Idan babu wannan kulawa, ƙwayar halitta ba za ta iya shan glucose ko oxygen ba, kuma ba za ta iya cire sharar da take samarwa ba.",
          "A cikin fatun akwai ruwan ƙwayar halitta, wanda yawancin ayyukan ƙwayar halitta ke faruwa a cikinsa. Ruwan ƙwayar halitta yana kuma riƙe da bayanan gado. Kowane sashe a cikin ƙwayar halitta da yake da aikinsa ana kiransa organelle. Ƙwayar halittar dabba tana riƙe da bayananta a cikin nucleus kuma tana ɗauke da mitochondria, inda ake sakin makamashi daga glucose yayin numfashi.",
        ],
        keyTerms: ["fatu", "ruwan ƙwayar halitta", "organelle", "nucleus", "mitochondria"],
        question: "Menene aikin fatun ƙwayar halitta?",
        choices: [
          c("Yana kula da abin da ke shiga da fita daga ƙwayar halitta", true, "Fatu siriri ne da ke kula da abin da ke wucewa. Yana barin glucose da oxygen su shiga, kuma yana barin sharar ta fita."),
          c("Yana sakin makamashi daga glucose", false, "Mitochondria ne ke sakin makamashi daga glucose. Fatu yana kula da abin da ke shiga da fita."),
          c("Yana riƙe da bayanan gado", false, "Nucleus ne yake riƙe da bayanan gado. Fatu yana kula da abin da ke shiga da fita."),
          c("Yana yin furotin", false, "Ribosome ne yake yin furotin. Fatu yana kula da abin da ke shiga da fita."),
        ],
        why: "Fatu siriri ne da ke kula da abin da ke wucewa. Yana barin glucose da oxygen su shiga, kuma yana barin sharar ta fita.",
        rule: "Ƙwayar halitta rukunin da fatu ke kewaye ne inda ayyukan rayuwa suke faruwa; kowane organelle yana da aikinsa.",
        quickGo: q("A ina ake sakin makamashi daga glucose a cikin ƙwayar halittar dabba?", [
          c("A cikin mitochondria", true, "Mitochondria su ne organelle inda numfashi yake sakin makamashi daga glucose."),
          c("A cikin nucleus", false, "Nucleus yana riƙe da umarnin gado. Mitochondria ne ke sakin makamashi daga glucose."),
          c("A cikin fatun ƙwayar halitta", false, "Fatu yana kula da abin da ke shiga da fita. Mitochondria ne ke sakin makamashi daga glucose."),
          c("A cikin ruwan ƙwayar halitta kawai", false, "Wasu numfashi na faruwa a ruwan ƙwayar halitta, amma mitochondria ne babban wurin da ake sakin makamashi daga glucose."),
        ]),
      },
      {
        heading: "Ƙwayar halittar shuka tana ƙara sassan uku, kowanne da dalili",
        paragraphs: [
          "Ƙwayar halittar shuka tana da katangar ƙwayar halitta a wajen fatunta. An yi katangar da cellulose, abu mai ƙarfi da ke barin shuka ta tsaya a tsaye ba tare da ƙashi ba. Fatun yana nan har yanzu a cikin katangar, kuma har yanzu yana kula da abin da ke shiga.",
          "Idan ƙwayar halittar shuka ta sha ruwa, wurin ajiya yana kumbura kuma yana matsawa fatun a kan katanga; wannan matsin yana sa gangar jikin mara ƙarfi ya tsaya da ƙarfi. Chloroplast yana riƙe da chlorophyll, launi kore da yake shan haske don photosynthesis. Wurin ajiya yana ajiye ruwa da abubuwan da suka narke, kuma ƙwayar halittar saiwa ba ta da chloroplast domin babu haske a ƙarƙashin ƙasa.",
        ],
        keyTerms: ["katangar ƙwayar halitta", "cellulose", "wurin ajiya", "chloroplast", "chlorophyll"],
        question: "Me ya sa ƙwayar halittar shuka take da katangar ƙwayar halitta?",
        choices: [
          c("An yi ta da cellulose kuma tana ba ƙwayar halitta ƙarfi da goyon baya", true, "Katangar ƙwayar halitta waje ne mai ƙarfi da aka yi da cellulose. Yana goyon baya kuma yana barin shuka ta tsaya a tsaye. Fatun da ke ciki shi ne yake kula da abin da ke shiga."),
          c("Tana kula da abin da ke shiga da fita daga ƙwayar halitta", false, "Fatu ne yake kula da abin da ke shiga da fita. Katangar ƙwayar halitta tana ba da ƙarfi da goyon baya."),
          c("Tana riƙe da bayanan gado", false, "Nucleus ne yake riƙe da bayanan gado. Katangar ƙwayar halitta tana ba da ƙarfi da goyon baya."),
          c("Tana shan haske don photosynthesis", false, "Chloroplast ne yake shan haske. Katangar ƙwayar halitta tana ba da ƙarfi da goyon baya."),
        ],
        why: "Katangar ƙwayar halitta waje ne mai ƙarfi da aka yi da cellulose. Yana goyon baya kuma yana barin shuka ta tsaya a tsaye. Fatun da ke ciki shi ne yake kula da abin da ke shiga.",
        rule: "Ƙwayar halittar shuka tana ƙara katangar ƙwayar halitta da cellulose, chloroplast da wurin ajiya, kowanne yana magance wata matsala da shuka take fuskanta.",
        quickGo: q("Me ya sa ƙwayar halittar saiwa ba ta da chloroplast?", [
          c("Babu haske da ke isa gare ta a ƙarƙashin ƙasa, don haka ba za ta iya yin photosynthesis ba", true, "Chloroplast yana shan haske don photosynthesis. A ƙarƙashin ƙasa babu haske, don haka saiwa ba ta da shi kuma tana dogara ga sukari da ake yi a ganye."),
          c("Saiwa ba ta buƙatar makamashi", false, "Ƙwayoyin halittar saiwa suna numfashi kuma suna buƙatar makamashi. Suna samun sukari daga ganye."),
          c("Saiwa ba ta da nucleus", false, "Ƙwayoyin halittar saiwa suna da nucleus. Ba su da chloroplast domin babu haske a ƙarƙashin ƙasa."),
          c("Saiwa ƙwayoyin halittar dabba ne", false, "Saiwa ƙwayoyin halittar shuka ne. Ba su da chloroplast domin babu haske a ƙarƙashin ƙasa."),
        ]),
      },
      {
        heading: "Keɓewa don aiki siffa ce da take yin aiki",
        paragraphs: [
          "Yawancin ƙwayoyin halitta a cikin babban abu mai rai an keɓe su don ayyuka: siffarsu da sassansu sun dace da aiki ɗaya. Ƙwayar halittar jini ja tana da rami a kowane gefe, wato siffar biconcave, wadda take ba ta firfirin waje da ya fi girma ga girmanta don shan da sakin oxygen da sauri.",
          "Ƙwayar halittar jini ja kuma tana rasa nucleus ɗinta yayin da take girma, wanda yake barin wuri mai yawa ga haemoglobin, launi mai ɗaukar oxygen. Idan babu nucleus, ƙwayar halitta ba za ta iya rarrabuwa ko gyara kanta ba, don haka tana rayuwa kusan wata huɗu. Ƙwayar gashin saiwa tana da dogon ɓangare siriri da ke ƙara firfirin waje don shan ruwa da ion cikin sauri, ƙwayar maniyyi kuma tana da wutsiya da mitochondria da yawa don motsi.",
        ],
        keyTerms: ["an keɓe su", "biconcave", "haemoglobin", "firfirin waje"],
        question: "Me ya sa ƙwayar halittar jini ja take rasa nucleus ɗinta?",
        choices: [
          c("Don ta ba da wuri mai yawa ga haemoglobin", true, "Rasa nucleus yana barin ƙarin wuri ga haemoglobin, wanda yake ɗaukar oxygen. Sakamakon shi ne ƙwayar halitta ba za ta iya rarrabuwa ko gyara kanta ba."),
          c("Don ta taimaka ta yi rarrabuwa da sauri", false, "Idan babu nucleus ƙwayar halitta ba za ta iya rarrabuwa ba kwata-kwata. Tana rasa nucleus don ta ba da wuri ga haemoglobin."),
          c("Don ta zama babba", false, "Rasa nucleus ba ya sa ƙwayar halitta ta zama babba. Yana ba da wuri ga ƙarin haemoglobin."),
          c("Don ta taimaka a photosynthesis", false, "Ƙwayoyin halittar jini ja ƙwayoyin dabba ne kuma ba sa yin photosynthesis."),
        ],
        why: "Rasa nucleus yana barin ƙarin wuri ga haemoglobin, wanda yake ɗaukar oxygen. Sakamakon shi ne ƙwayar halitta ba za ta iya rarrabuwa ko gyara kanta ba.",
        rule: "Ƙwayar halitta da aka keɓe an siffanta ta don aiki ɗaya; siffarta shaida ce ga aikin.",
        quickGo: q("Yaya dogon ɓangaren ƙwayar gashin saiwa yake taimakawa?", [
          c("Yana ƙara firfirin waje don ruwa da ion a shanye su da sauri", true, "Dogon ɓangaren siriri yana ba da firfirin waje mai girma da ke taɓa ƙasa. Ruwa da ion na ma'adinai suna wucewa fatu da sauri."),
          c("Yana taimaka wa ƙwayar halitta ta motsa cikin ƙasa", false, "Ƙwayar gashin saiwa ba ta motsawa. Ɗangaren yana ƙara firfirin waje don shanyewa."),
          c("Yana ajiye sitaci ga shuka", false, "Ɗangaren don shanyewa ne. Ana ajiye sitaci a wani wuri a shuka."),
          c("Yana ɗaukar oxygen a cikin shuka", false, "Ƙwayar gashin saiwa tana shan ruwa da ion. Ba ta ɗaukar oxygen."),
        ]),
      },
      {
        heading: "Me ya sa ƙwayoyin halitta suke zama ƙanana",
        paragraphs: [
          "Yayin da ƙwayar halitta take girma, girmanta yana ƙaruwa da sauri fiye da firfirin waje. Girma yana ƙaruwa da kubu na tsawon, firfiri kuma yana ƙaruwa da murabba'i na tsawon. Ƙwayar halitta da ta ninka faɗinta tana da girma sau takwas amma fatu sau huɗu kawai.",
          "Oxygen da glucose suna shiga ta fatu, sharar kuma tana fita ta wannan hanya. Babban ƙwayar halitta ba zai iya ba da cikinta da sauri daidai ba, kuma ingantaccen fatu ba zai gyara hakan ba. Don haka babban abu mai rai an gina shi da ƙwayoyin halitta ƙanana da yawa. Ƙwayoyin halitta da suke buƙatar musayar abu da sauri ana siffanta su don ƙara firfiri, kamar ƙwayar gashin saiwa da rufin hanjin ƙanana.",
        ],
        keyTerms: ["girma", "firfirin waje", "musayar abu"],
        question: "Me ya sa girman ƙwayar halitta yake ƙaruwa da sauri fiye da firfirin waje?",
        choices: [
          c("Girma yana ƙaruwa da kubu na tsawon, firfiri kuma da murabba'i", true, "Idan ƙwayar halitta ta ninka faɗinta, girman ta yana ninkawa da 2 × 2 × 2 = 8, yayin da firfirin waje yana ninkawa da 2 × 2 = 4."),
          c("Girma yana ƙaruwa da murabba'i, firfiri kuma da kubu", false, "Akasin haka ne. Girma yana ƙaruwa da kubu, firfiri kuma da murabba'i."),
          c("Dukansu suna ƙaruwa daidai", false, "Ba sa ƙaruwa daidai. Girma yana ƙaruwa da kubu na tsawon, firfiri kuma da murabba'i, don haka girma yana ƙaruwa da sauri."),
          c("Firfiri yana ƙaruwa kawai idan ƙwayar halitta ta rarrabu", false, "Firfiri yana ƙaruwa yayin da ƙwayar halitta take girma. Yana ƙaruwa a hankali fiye da girma kawai."),
        ],
        why: "Idan ƙwayar halitta ta ninka faɗinta, girman ta yana ninkawa da 2 × 2 × 2 = 8, yayin da firfirin waje yana ninkawa da 2 × 2 = 4.",
        rule: "Ƙwayoyin halitta suna zama ƙanana domin firfirin waje yana ƙaruwa a hankali fiye da girma, wanda yake iyakance musayar abu.",
        quickGo: q("Me ya sa rufin hanjin ƙanana yake da tsinke-tsinke kamar yatsun hannu?", [
          c("Don ƙara firfirin waje don shanyewa da sauri", true, "Tsinke-tsinken suna ƙara firfirin waje ba tare da ƙara girma mai yawa ba. Hakan yana barin abubuwan gina jiki su shanye da sauri."),
          c("Don sa hanji ya zama karami", false, "Tsinke-tsinken suna ƙara firfirin waje, ba su rage girman hanji ba."),
          c("Don ajiye ƙarin ruwa", false, "Tsinke-tsinken don shan abubuwan gina jiki ne, ba ajiyar ruwa ba."),
          c("Don rage adadin ƙwayoyin halitta", false, "Tsinke-tsinken an yi su da ƙwayoyin halitta kuma suna ƙara firfirin waje don shanyewa."),
        ]),
      },
    ],
    summary: [
      "Ƙwayar halitta tana da fatu, ruwan ƙwayar halitta da organelle; kowanne yana da aikinsa.",
      "Ƙwayar halittar shuka tana ƙara katangar cellulose, chloroplast da wurin ajiya, kowanne da dalilinsa.",
      "Ƙwayar halitta da aka keɓe tana da siffar da ta dace da aikinta.",
      "Ƙwayoyin halitta suna zama ƙanana domin firfirin waje yana ƙaruwa a hankali fiye da girma.",
    ],
  },

  photosynthesis: {
    hook:
      "Dankalin Albasa yana kwana ɗaya a cikin akwati mai duhu, yana tsiro wata doguwar shuka mai haske. Irin dankalin nan a kan tebur kusa da taga yana tsiro gajera kore. Dankalin yana da irin wannan makamashin da aka ajiye a wuraren biyu, amma a cikin akwatin babu haske.",
    why:
      "Photosynthesis yana juya makamashin haske zuwa makamashin sinadari da ke cikin glucose. Duk abin da shuka take gina yana farawa a nan, kuma kowane sarkar abinci ma yana farawa a nan. Amma shuka ba faifan hasken rana ba ne da yake aiki a haske kawai: tana kuma yin numfashi koyaushe.",
    sections: [
      {
        heading: "Aikin, da inda yake faruwa",
        paragraphs: [
          "Photosynthesis yana shan carbon dioxide da ruwa, yana amfani da makamashi daga haske, yana gina glucose kuma yana sakin oxygen. Lissafin kalmomi shine: carbon dioxide da ruwa suna bayar da glucose da oxygen. Daidaitaccen lissafin alama yana amfani da shida na kowanne: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
          "Aikin yana faruwa a cikin chloroplast, wanda yake riƙe da chlorophyll, launi kore mai shan haske. Ƙwayar halittar saiwa ba ta da chloroplast, don haka saiwa ba za ta iya yin sukari da kanta ba kuma tana dogara ga ganyen da ke sama da ita. Oxygen yana barin shuka a matsayin iska, kuma yana zuwa daga karya ruwa, ba daga carbon dioxide ba.",
        ],
        keyTerms: ["photosynthesis", "chloroplast", "chlorophyll", "glucose"],
        question: "A ina photosynthesis yake faruwa?",
        choices: [
          c("A cikin chloroplast", true, "Chloroplast yana riƙe da chlorophyll, launi kore mai shan haske. Ayyukan photosynthesis suna faruwa a nan."),
          c("A cikin mitochondria", false, "Mitochondria suna sakin makamashi daga glucose yayin numfashi. Photosynthesis yana faruwa a cikin chloroplast."),
          c("A cikin nucleus", false, "Nucleus yana riƙe da umarnin gado. Photosynthesis yana faruwa a cikin chloroplast."),
          c("A cikin katangar ƙwayar halitta", false, "Katangar ƙwayar halitta tana ba da ƙarfi. Photosynthesis yana faruwa a cikin chloroplast."),
        ],
        why: "Chloroplast yana riƙe da chlorophyll, launi kore mai shan haske. Ayyukan photosynthesis suna faruwa a nan.",
        rule: "Photosynthesis yana amfani da makamashin haske don gina glucose daga carbon dioxide da ruwa a cikin chloroplast, yana kuma sakin oxygen.",
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning: "Carbon dioxide da ruwa suna aiki da makamashin haske don yin glucose da oxygen. C carbon ne, H hydrogen ne, O kuma oxygen ne.",
          example: "Kwayoyin carbon dioxide shida da kwayoyin ruwa shida suna ba da kwayar glucose ɗaya da kwayoyin oxygen shida.",
        },
        quickGo: q("Ƙwayar halittar saiwa ba ta da chloroplast. Menene hakan yake nufi?", [
          c("Saiwa ba za ta iya yin sukari da kanta ba", true, "Idan babu chloroplast, ƙwayar halittar saiwa ba za ta iya yin photosynthesis ba. Tana dogara ga sukari da ake yi a ganye."),
          c("Saiwa ba za ta iya numfashi ba", false, "Ƙwayoyin halittar saiwa suna numfashi. Suna amfani da sukari da ake yi a ganye."),
          c("Saiwa ba za ta iya shan ruwa ba", false, "Ƙwayar gashin saiwa tana shan ruwa ta osmosis. Ba ta buƙatar chloroplast don hakan."),
          c("Saiwa ba za ta iya ajiye sitaci ba", false, "Saiwa tana iya ajiye sitaci da aka yi daga sukari da ake ɗauka daga ganye."),
        ]),
      },
      {
        heading: "Abin da yake da ƙarancin wadata shi ne mai iyakancewa",
        paragraphs: [
          "Ƙarin haske yakan ƙara saurin photosynthesis, amma hawan ba ya ci gaba har abada. A kan jadawalin sauri da ƙarfin haske, layin yana hawa sannan ya kwanƙwasa. A sashin da ya kwanta, haske ba ya iyakancewa kuma: yawan carbon dioxide ko zafin jiki ya karbi ragamar, wato shi ne mai iyakancewa.",
          "Wannan abin da yake da ƙarancin wadata shi ne kawai zai iya ƙara saurin yanzu. Carbon dioxide yana aiki kusan haka da haske. Zafin jiki yana aiki dabam: zafi yana sa ayyukan enzyme su yi sauri, amma bayan matakin mafi kyau enzymes suna lalacewa, siffarsu tana ɓacewa kuma saurin yana faɗuwa da sauri.",
        ],
        keyTerms: ["mai iyakancewa", "enzyme", "lalacewa"],
        question: "Jadawalin ƙarfin haske ya kwanƙwasa. Menene yawan kwantacen yake nufi?",
        choices: [
          c("Wani abu ya karbi ragamar iyakance saurin", true, "Kwantacewa na nufin saurin ya daina hawa, ba ya zama sifili ba. Wani abu kamar carbon dioxide ko zafin jiki ne yanzu yake ƙayyade saurin."),
          c("Photosynthesis ya tsaya", false, "Kwantacewa na nufin saurin ya daina hawa, ba ya zama sifili ba. Photosynthesis yana faruwa har yanzu."),
          c("Haske har yanzu shi ne mai iyakancewa", false, "Idan haske har yanzu yana iyakancewa, ƙarin haske zai ƙara saurin. A kan kwantacen, wani abu ya karbi ragamar."),
          c("Shuka ta ƙare da chlorophyll", false, "Shuka tana da chlorophyll har yanzu. Kwantacewa na nufin wani abu ne yake iyakance saurin."),
        ],
        why: "Kwantacewa na nufin saurin ya daina hawa, ba ya zama sifili ba. Wani abu kamar carbon dioxide ko zafin jiki ne yanzu yake ƙayyade saurin.",
        rule: "Abin da yake da ƙarancin wadata shi ne yake iyakance saurin; kwantacewa na nufin wani abu dabam ya karbi ragamar.",
        quickGo: q("Me ya sa saurin photosynthesis yake faɗuwa da sauri sama da matakin mafi kyau na zafin jiki?", [
          c("Enzymes suna lalacewa kuma suna rasa siffarsu", true, "Sama da matakin mafi kyau, ƙarin zafi yana karya raunin haɗin da ke riƙe da siffar enzyme. Wurin da yake aiki yana lalacewa kuma enzyme yana daina aiki."),
          c("Shuka ta ƙare da haske", false, "Haske ba shi ne dalilin ba. Faɗuwar yana faruwa ne saboda zafi yana lalata enzymes."),
          c("Chloroplast ɗin suna ɓacewa", false, "Chloroplast ɗin suna nan har yanzu, amma enzymes ɗin da ke cikinsu sun rasa siffarsu."),
          c("Carbon dioxide ya daina yaɗuwa", false, "Carbon dioxide yana yaɗuwa har yanzu. Enzymes ɗin ba za su iya amfani da shi ba domin sun lalace."),
        ]),
      },
      {
        heading: "Shuka ma tana numfashi, koyaushe",
        paragraphs: [
          "Numfashi yana sakin makamashi daga glucose kuma yana faruwa a kowace ƙwayar halitta mai rai, a duhu da haske. Photosynthesis yana buƙatar chlorophyll da haske, don haka ganye a hasken rana yana gudanar da ayyukan biyu a lokaci ɗaya, yayin da da dare yana yin numfashi kawai.",
          "Ayyukan biyu suna amfani da iskar gas ɗaya a alkibla dabam. A duhu, oxygen yana shiga kuma carbon dioxide yana fita. A haske mai ƙarfi, photosynthesis yakan fi sauri, don haka carbon dioxide yana shiga kuma oxygen yana fita. A wurin daidaitawa, saurin biyu suna daidai, kuma babu mahaɗan musayar iska a gaba ɗaya.",
        ],
        keyTerms: ["numfashi", "wurin daidaitawa"],
        question: "Me ya sa ganye yake shan oxygen da dare?",
        choices: [
          c("Yana numfashi ba ya kuma yin photosynthesis", true, "Da dare babu haske, don haka photosynthesis yana tsaya. Numfashi yana ci gaba a kowace ƙwayar halitta mai rai, yana amfani da oxygen kuma yana sakin carbon dioxide."),
          c("Yana yin photosynthesis fiye da numfashi", false, "Da dare babu haske, don haka photosynthesis ba zai iya faruwa ba."),
          c("Ya daina numfashi", false, "Numfashi ba ya tsayawa a cikin ƙwayar halitta mai rai. Yana ci gaba da rana da dare."),
          c("Yana yin glucose daga oxygen", false, "Photosynthesis yana yin glucose daga carbon dioxide da ruwa, ba daga oxygen ba."),
        ],
        why: "Da dare babu haske, don haka photosynthesis yana tsaya. Numfashi yana ci gaba a kowace ƙwayar halitta mai rai, yana amfani da oxygen kuma yana sakin carbon dioxide.",
        rule: "Shuka tana numfashi koyaushe; musayar iska shi ne mahaɗan photosynthesis da numfashi.",
        quickGo: q("A wurin daidaitawa, menene gaskiya?", [
          c("Photosynthesis da numfashi suna daidai, don haka babu mahaɗan musayar iska", true, "A wurin daidaitawa saurin biyu suna daidai. Iskar da ɗaya yake samarwa ɗayan yana amfani da ita, don haka babu mahaɗan musayar."),
          c("Photosynthesis ya tsaya", false, "Photosynthesis yana faruwa har yanzu. Yana daidai da numfashi, ba ya tsayawa ba."),
          c("Numfashi ya tsaya", false, "Numfashi ba ya tsayawa a cikin ƙwayar halitta mai rai. Yana daidai da photosynthesis a wannan wurin."),
          c("Shuka ba ta raye", false, "Shuka tana raye. Ayyukan biyu suna daidai."),
        ]),
      },
      {
        heading: "Gwada maganar, kada ka faɗa ta kawai",
        paragraphs: [
          "Tsiron ruwa (pondweed) a cikin ruwa yana fitar da kumfa oxygen. Ka matsar da fitilar nesa kuma kumfa kaɗan ne ke fitowa; idan ka zana sauri da nisa, layin yana faɗuwa. Kumfa wakili ne kawai ga saurin domin suna ƙidaya samfur ɗaya na photosynthesis.",
          "Wannan ƙidaya tana da ma'ana ne kawai idan babu wani abu da ya canza. Zafin jiki, carbon dioxide da lafiyar shuka dole su kasance ɗaya, wato gwaji mai adalci. Canza abu ɗaya ka riƙe sauran, ka maimaita kowace ƙidaya, ka bar shuka ta huta tsakanin karatu, sannan ka gano inda saurin ya daina amsawa.",
        ],
        keyTerms: ["gwaji mai adalci", "samfur ɗaya"],
        question: "Me ya sa dole a riƙe zafin jiki a matsayin ɗaya yayin gwada ƙarfin haske?",
        choices: [
          c("Don zafin jiki kada ya shafi saurin ya rikita sakamakon", true, "Zafin jiki ma yana shafar saurin. Idan ya canza yayin da haske ke canzawa, ba za ka iya sanin wanne ne ya jawo canjin ba. Shi ya sa dole a riƙe shi."),
          c("Domin zafin jiki yana tsayar da photosynthesis", false, "Zafin jiki ba ya tsayar da photosynthesis a zafin ɗaki na al'ada. Yana shafar saurin, shi ya sa dole a riƙe shi."),
          c("Domin kumfa an yi su da zafi", false, "Kumfa iskar oxygen ne, ba zafi ba."),
          c("Domin haske ba ya shiga cikin ruwa mai dumi", false, "Haske yana shiga cikin ruwa mai dumi. Ana riƙe zafin jiki don gwajin ya kasance mai adalci."),
        ],
        why: "Zafin jiki ma yana shafar saurin. Idan ya canza yayin da haske ke canzawa, ba za ka iya sanin wanne ne ya jawo canjin ba. Shi ya sa dole a riƙe shi.",
        rule: "Gwaji mai adalci yana canza abu ɗaya kuma yana riƙe sauran, don sakamakon ya danganta ga abin da aka canza.",
        quickGo: q("Me ya sa ƙidaya kumfa oxygen ke zama wakili ga saurin photosynthesis?", [
          c("Oxygen samfur ne, don haka kumfa da yawa a minti yana nufin sauri mai yawa", true, "Photosynthesis yana sakin oxygen. Ƙidaya kumfa a minti yana ba da ma'aunin saurin aikin, idan an riƙe sauran abubuwan."),
          c("Kumfa suna nuna shuka tana numfashi", false, "Numfashi yana amfani da oxygen. Kumfa oxygen ne da photosynthesis yake sakin."),
          c("Kumfa suna auna ƙarfin haske", false, "Kumfa suna auna saurin photosynthesis, ba ƙarfin haske kai tsaye ba."),
          c("Kumfa an yi su da carbon dioxide", false, "Kumfa oxygen ne, samfur na photosynthesis."),
        ]),
      },
    ],
    summary: [
      "Za ka iya faɗin aikin photosynthesis da inda yake faruwa.",
      "Za ka iya bayanin abin da yake da ƙarancin wadata, wato mai iyakancewa.",
      "Za ka iya faɗin me ya sa shuka take numfashi koyaushe.",
      "Za ka iya bayanin gwaji mai adalci don saurin photosynthesis.",
    ],
  },
};
