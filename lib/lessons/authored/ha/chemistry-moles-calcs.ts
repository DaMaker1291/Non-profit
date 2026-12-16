import type { AuthoredLesson } from "../../../lesson-contract";

// Mol gada ce, ba ka'idar da za a haddace ba. Darsin yana farawa da aunawa
// nauyi sannan ya juya shi, don ɗalibi ya ga mol a matsayin abin da ke mai da
// samfurin da ake iya aunawa abin da ake iya ƙidaya. Sannan maida hankali,
// rabon mol a daidaito da sinadarin da ya fara ƙarewa suna zuwa a jere.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, quantitative chemistry: the mole, relative formula mass, concentration, reacting masses and limiting reactants",
    level: "Key Stage 4 / GCSE",
    note:
      "An ambaci iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE game da ilimin sinadari na awo. Kowane bayani, misali, atisaye da awo na asali ne; ba a sake buga wani rubutu na tsari, tambayar jarrabawa ko tsarin ba da maki ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka bayyana mol a matsayin adadi na dindindin na ƙwayoyin zarra. Ka yi amfani da nauyin tsari na dangi wajen mai da nauyi zuwa adadi a mol.",
      evidence:
        "Ɗalibi ya lissafta nauyin tsari na dangi na NaOH a matsayin 40, ya mai da 8.0 g zuwa 0.20 mol, kuma ya juya lissafin ya dawo da 8.0 g daga 0.20 mol.",
    },
    {
      statement:
        "Ka gano adadin abun da ya narka a cikin halli. Ka yi amfani da maida hankalinsa da girmansa. Ka fara mai da cm³ zuwa dm³.",
      evidence:
        "Ɗalibi ya lissafta cewa 25.0 cm³ na halli 0.100 mol/dm³ yana ɗauke da 0.00250 mol, kuma ya bayyana dalilin da ya sa amfani da 25 maimakon 0.0250 zai zama kuskure sau 1000.",
    },
    {
      statement:
        "Ka yi amfani da lambobin da ke gaba a daidaitaccen lissafin sinadari a matsayin rabon mol. Ka lissafta adadin samfurin da aka samu.",
      evidence:
        "Domin C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, ɗalibi ya mai da 4.4 g na propane zuwa 0.10 mol, ya yi amfani da rabon 1:4 ga ruwa, kuma ya samu 0.40 mol ko 7.2 g na ruwa.",
    },
    {
      statement:
        "Ka nemo sinadarin da ya fara ƙarewa. Ka raba kowane adadi da lambar da ke gabansa ka kwatanta. Ka yi amfani da shi wajen lissafta yawan samfurin da za a iya samu.",
      evidence:
        "Idan an ba da 4.0 mol H₂ da 1.0 mol O₂ domin 2H₂ + O₂ → 2H₂O, ɗalibi ya gane oxygen ne yake iyakancewa kuma ya lissafta 2.0 mol na ruwa, yayin da 2.0 mol na hydrogen ya rage.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "Menene ma'anar CO₂ yake gaya maka game da atom ɗin da ke cikin molakul ɗaya?",
        answer:
          "Molakul ɗaya na CO₂ yana da atom ɗaya na carbon da atom biyu na oxygen. Ƙaramin lamba a ƙasa na alamar da ke gabansa kawai yake nufi. Don haka 2 yana ninka oxygen kawai. Ba ya ninka dukan ma'anar.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "Ma'anar wani abu da aka haɗa yana da tsari ɗaya. Cakuduwar abubuwa tana iya bambanta. Me ya sa wannan yake da muhimmanci idan ana ƙidaya ƙwayoyin zarra?",
        answer:
          "Ma'anar abin da aka haɗa yana ƙayyade rabon atom ɗinsa. Raka'ar tsari ɗaya koyaushe tana ɗauke da adadi ɗaya na kowane irin atom. Cakuduwa tana iya ɗauke da rabo daban na ɓangarorinta. Don haka ba za a iya bayyana cakuduwa da ma'anar ƙwayar zarra ɗaya ba.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "Wani girki yana amfani da ƙwai 2 ga kowane 200 g na gari. Menene ma'anar kiran ƙwai a matsayin sinadarin da ya fara ƙarewa?",
        answer:
          "Adadin ƙwai shi ne yake ƙayyade girki nawa cikakke za ka iya yi. Gari na iya ragewa. Ƙarin gari ba zai iya yin wani girki ba da zarar ƙwai sun ƙare. Adadin da ya fara ƙarewa shi ne ake amfani da shi farko, a cikin rabon da girkin yake buƙata.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "Ba za ka iya ƙidaya ƙwayoyin zarra 6.02 × 10²³ ɗaya bayan ɗaya ba. Kana iya auna nauyin samfurin. Mol yana haɗa waɗannan ayyuka biyu. Adadi ne na dindindin na ƙwayoyin zarra. Nauyin mol ɗaya a gram yana daidai da nauyin tsari na dangi na abun. Wannan nauyin shi ne nauyin mol, a gram ga kowane mol. Don haka masanin sinadari na iya mai da karatun ma'auni zuwa ƙidayar ƙwayoyin zarra. Sannan ƙidayar ta koma nauyin samfurin.",
    why:
      "Kowane lissafin sinadari yana yin mataki ɗaya. Ka nemi adadin a mol da farko. Sannan ka yi amfani da rabo. Ba za a iya kwatanta nauyi, girmar halli da daidaitaccen lissafin sinadari kamar yadda suke ba. Mol yana ba su raka'a ɗaya ta gama gari. Yana kuma ƙayyade abin da aiki zai iya samarwa. Sinadarin da ya fara ƙarewa shi ne yake iyakance samfurin. Hakan gaskiya ne duk yawan ƙarin sinadarin da ka ƙara.",
  },

  explanation: [
    {
      heading: "Mol ƙidaya ce da ake iya aunawa",
      paragraphs: [
        "Mol adadin abu ne. Yana ɗauke da ƙwayoyin zarra 6.02 × 10²³. Wannan lambar ita ce lambar Avogadro. Mol ba nauyi ba ne ko girma ba. Ƙidaya ce. Raka'arta tana da girma domin atom ɗin suna da ƙanƙanta sosai.",
        "An zaɓi wannan lambar saboda dalili. Nauyin mol ɗaya a gram yana daidai da nauyin tsari na dangi. Mol ɗaya na carbon-12 12 g ne. Mol ɗaya na ruwa kusan 18 g ne. Mol ɗaya na sodium hydroxide 40 g ne. Kowane samfurin yana ɗauke da adadi ɗaya na raka'o'in tsari. Nauyin sun bambanta.",
        "Ana rubuta nauyin tsari na dangi a matsayin Mr. Ka haɗa nauyin dangi na kowane atom a cikin ma'anar. Domin NaOH, Mr = 23 + 16 + 1 = 40. Domin CO₂, Mr = 12 + 2 × 16 = 44. Ƙaramin lamba a ƙasa na atom ɗin da ke gabansa kawai yake nufi. Don haka 2 a cikin CO₂ yana ninka oxygen kawai.",
        "Mr rabo ne. Ba shi da raka'a. Nauyin mol shi ne nauyin mol ɗaya. Raka'arsa g/mol. Lambar tasa tana daidai da Mr. Alaƙar ita ce n = m ÷ M. A nan n mol ne, m nauyi ne a gram, M kuma nauyin mol. Ka duba raka'a: gram a raba gram ga kowane mol yana barin mol. Rubuta Mr da raka'a yana haɗa rabo da nauyi.",
      ],
    },
    {
      heading: "Ka yi aiki a mol, sannan ka koma ga raka'ar da ake tambaya",
      paragraphs: [
        "Yawancin tambayoyi suna ba da adadi ɗaya suna neman wani. Ka fara mai da adadin da aka ba da shi zuwa mol. Sannan ka yi amfani da alaƙar sinadari. Sannan ka mai da amsar zuwa raka'ar da ake tambaya. Wannan tsari yana raba lissafin lambobi da rabo.",
        "Ka ɗauki 8.0 g na sodium hydroxide. Mr = 40, don haka M = 40 g/mol. Sannan n = 8.0 ÷ 40 = 0.20 mol. Ka koma wata hanya: m = 0.20 × 40 = 8.0 g. Matakin juyawa shi ne dubawa. Dole ya dawo da nauyin da ke cikin tambayar.",
        "Tambayar halli tana ba da maida hankali da girma maimakon nauyi. Maida hankali shi ne adadin abun da ya narka a cikin dm³ ɗaya na halli. Raka'arsa mol/dm³. dm³ ɗaya 1000 cm³ ne. Don haka ka fara raba girma a cm³ da 1000. Sannan ka yi amfani da n = c × V, tare da V a dm³.",
        "Ka ɗauki 25.0 cm³ na sodium hydroxide 0.100 mol/dm³. V = 25.0 ÷ 1000 = 0.0250 dm³. Sannan n = 0.100 × 0.0250 = 0.00250 mol. Amfani da 25 maimakon 0.0250 yana ba da 2.5 mol. Wannan ya fi girma sau dubu ga irin wannan ƙaramin girma.",
        "Alaƙar ɗaya tana aiki da baya. Domin nemo maida hankali, yi amfani da c = n ÷ V. Domin nemo girma, yi amfani da V = n ÷ c. Ka rubuta raka'a a kowane saka lamba. Lamba da take daidai a wata raka'a tana iya zama maras ma'ana a wata.",
      ],
    },
    {
      heading: "Daidaitaccen lissafin sinadari yana ba da rabon mol",
      paragraphs: [
        "Lambobin da ke gaba a daidaitaccen lissafin sinadari suna ba da rabon da ƙwayoyin zarra suke amsawa. Ka ɗauki 2H₂ + O₂ → 2H₂O. Molakul biyu na hydrogen suna haɗuwa da molakul ɗaya na oxygen. Suna yin molakul biyu na ruwa. Idan ka ninka, rabon ɗaya ne. Mol biyu na hydrogen suna amsawa da mol ɗaya na oxygen. Suna yin mol biyu na ruwa.",
        "Lambobin da ke gaba ba nauyi ba ne. Mol biyu na H₂ nauyinsu kusan 4 g ne. Mol ɗaya na O₂ nauyinsa kusan 32 g ne. Rabon 4 zuwa 32 rabon nauyi ne. Ba rabon amsawa ba ne. Ka fara mai da kowane nauyi zuwa mol.",
        "Kona propane cikakken misali ne. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Rabon shi ne mol 1 na propane zuwa mol 5 na oxygen. Yana ba da mol 3 na carbon dioxide da mol 4 na ruwa. Ka ɗauki 4.4 g na propane. Nauyin mol ɗinsa 44 g/mol. Don haka n = 4.4 ÷ 44 = 0.10 mol. Rabon sannan yana ba da mol 0.40 na ruwa. Nauyinsa 0.40 × 18 = 7.2 g.",
        "Rabo na daidaitaccen lissafin sinadari ne. Ba na samfurin ba ne. Wani nauyi daban na propane yana canza mol ɗin da suke amsawa. Ba ya canza rabon 1:4. Ka daidaita lissafin sinadari da farko. Lissafin da ba a daidaita ba ba ya ba da rabo mai aminci.",
      ],
    },
    {
      heading: "Sinadarin da ya fara ƙarewa yana ƙarewa farko",
      paragraphs: [
        "Ba koyaushe ake ba da sinadaran a cikin rabo daidai ba. Ɗaya daga cikinsu yana ƙarewa farko. Wannan sinadarin shi ne sinadarin da ya fara ƙarewa (limiting reactant). Yana iyakance adadin samfurin. Ɗayan kuma yana da yawa fiye da buƙata. Wani ɓangare nasa yana ragewa. Sinadarin da ya fara ƙarewa ba koyaushe ne wanda yake da ƙaramin nauyi ba. Ba koyaushe ne wanda yake da ƙarancin mol ba.",
        "Ka raba adadin kowane sinadari da lambar da ke gabansa. Ƙaramin sakamakon rabawa yana nuna sinadarin da ya fara ƙarewa. Ka ɗauki 2H₂ + O₂ → 2H₂O tare da 4.0 mol H₂ da 1.0 mol O₂. Hydrogen yana ba da 4.0 ÷ 2 = 2.0. Oxygen yana ba da 1.0 ÷ 1 = 1.0. Oxygen yana da ƙaramin sakamako. Don haka oxygen yana iyakance aikin. Samfurin shi ne mol 2.0 na ruwa. Sannan mol 2.0 na hydrogen ya rage.",
        "Duba mai sauri cikin kalmomi yana ba da amsa ɗaya. Mol biyu na hydrogen suna buƙatar mol ɗaya na oxygen. Mol huɗu na hydrogen za su buƙaci mol biyu na oxygen. Ɗaya kawai yake nan. Don haka oxygen yana ƙarewa farko. Wannan dubawar tana da sauƙin faɗa. Kwatanta rabawa da lambar gaba tana aiki a kowane yanayi.",
        "Da zarar ka sami sinadarin da ya fara ƙarewa, yi amfani da adadinsa tare da rabo. Kada ka haɗa samfurori daga duka sinadaran biyu. Kada ka yi amfani da adadin da ya rage kamar duk ya amsa. Sinadarin da ya ƙare shi ne yake ƙayyade iyakan samfurin.",
      ],
    },
    {
      heading: "Ka duba raka'a, girman lamba da kuma lissafin juyawa",
      paragraphs: [
        "Dubawa uku suna kama yawancin kuskuren mol. Na farko, raka'a. Gram a raba nauyin mol yana ba da mol. Maida hankali × girma a dm³ yana ba da mol. Mol × nauyin mol yana ba da gram. Na biyu, girman lamba. Gram kaɗan na abu yawanci ɓangare ne na mol. Na uku, juyawa. Ka ninka amsarka ka ga ko darajar farko ta dawo.",
        "Ka riƙe juyawar girma a waje da rabo. Canza 25.0 cm³ zuwa 0.0250 dm³ matakin awo ne. Yin amfani da lambobin da ke gaba matakin sinadari ne. Layi ɗaya maras suna yana ɓoye wanne mataki ya yi kuskure.",
        "Ka kusantar a ƙarshe kawai. Ka ba da raka'ar da tambayar take nema. 0.0025 mol a bayyane yake. 0.0025 kawai zai iya zama nauyi, girma ko ƙidaya. Amsar maida hankali tana buƙatar mol/dm³. Amsar nauyi tana buƙatar gram. Amsar adadi tana buƙatar mol.",
        "A ƙarshe, ka tambayi ko amsar tana da ma'ana a sinadari. Aiki ba zai iya samar da fiye da abin da sinadarin da ya fara ƙarewa ya ba da izini ba. Halli ba zai iya ɗaukar abun da ya narka fiye da yadda ka zuba ba. Nauyi ba zai iya bayyana daga wofi ba. Lambobin da sinadari ya kamata su yi daidai.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "Wannan alaƙar tana mai da nauyin da aka auna zuwa adadi. Nauyin mol shi ne nauyin mol ɗaya. Yana mai da gram zuwa mol. Lambarsa tana daidai da nauyin tsari na dangi, wanda ba shi da raka'a.",
      notation: "n = m ÷ M        m = n × M        M in g/mol        Mᵣ is dimensionless",
      caption:
        "Domin sodium hydroxide, Mr = 23 + 16 + 1 = 40. Don haka M = 40 g/mol. Sannan 8.0 g ÷ 40 g/mol = 0.20 mol. Komawa baya: 0.20 mol × 40 g/mol = 8.0 g.",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "2 mol H₂", units: 2, shade: true },
            { label: "1 mol O₂", units: 1 },
          ],
          totalLabel: "3 mol",
        },
        caption: "Rabon 2 mol H₂ da 1 mol O₂ shi ne 2 : 1; jimillar gas 3 mol.",
      },
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "Maida hankali shi ne adadi ga kowane girma na halli. Ka mai da girma zuwa dm³ kafin ka saka lamba. dm³ ɗaya 1000 cm³ ne.",
      notation: "c = n ÷ V        n = c × V        V in dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25.0 cm³ = 0.0250 dm³. Don haka 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol. Amfani da 25 dm³ zai yi girma sau dubu.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "Lambobin da ke gaba su ne rabon mol. Ba rabon nauyi ba ne. Ka mai da kowane nauyi zuwa mol kafin ka yi amfani da shi.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
      caption:
        "4.4 g na propane 0.10 mol ne, domin Mr(C₃H₈) = 44. Don haka nauyin mol ɗinsa M = 44 g/mol. Rabon 1:4 sannan yana ba da mol 0.40 na ruwa. Wannan nauyin 7.2 g ne.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "Mol ɗaya na kowane abu yana ɗauke da adadi ɗaya na ƙwayoyin zarra. Su ƙwayoyin sun bambanta a nauyi. Mol ɗaya na ruwa yana ɗauke da raka'o'in tsari 6.02 × 10²³. Haka ma mol ɗaya na carbon dioxide. Nauyin su sun bambanta domin H₂O da CO₂ suna da nauyin tsari na dangi daban.",
      notation:
        "1 mol H₂O = 6.02 × 10²³ formula units ≈ 18 g   ·   1 mol CO₂ = 6.02 × 10²³ formula units ≈ 44 g",
      caption:
        "Ƙidaya ɗaya ce. Nauyin kowane ƙwayar zarra ba ɗaya ba ne. Don haka mol yana haɗa ƙidayar ƙwayoyin zarra da nauyin da ake iya aunawa. Ba nauyi na dindindin ba ne kansa.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "Ba koyaushe sinadaran suke cikin rabo daidai ba. Ka raba kowane adadi da lambar da ke gabansa. Ƙaramin sakamako na sinadarin da ya fara ƙarewa ne. Wannan sinadarin shi ne yake sarrafa samfurin.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4.0 mol H₂ ÷ 2 = 2.0   ·   1.0 mol O₂ ÷ 1 = 1.0   ·   O₂ is limiting   ·   2.0 mol H₂O forms",
      caption:
        "Oxygen yana ƙarewa farko. Don haka samfurin yana tsayawa a mol 2.0, ko da hydrogen yana nan. Mol 2.0 na hydrogen da ya rage shi ne abin da ya wuce buƙata.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Ka nemo adadin mol a cikin 8.0 g na sodium hydroxide, NaOH. Yi amfani da Na = 23, O = 16 da H = 1. Sannan ka nemo nauyin 0.20 mol na NaOH.",
      steps: [
        {
          move: "Ka haɗa kowane atom a cikin ma'anar domin samun nauyin tsari na dangi.",
          why:
            "NaOH yana da sodium ɗaya, oxygen ɗaya da hydrogen ɗaya. Don haka 23 + 16 + 1 = 40. Nauyin tsari na dangi 40 ne, ba shi da raka'a. Nauyin mol 40 g/mol ne. Wannan ne nauyin mol ɗaya.",
        },
        {
          move: "Ka raba nauyi da nauyin mol. A nan n = m ÷ M = 8.0 ÷ 40.",
          why:
            "Ka duba raka'a: gram a raba gram ga kowane mol = mol. Rabawa da nauyin mol yana mai da nauyi zuwa ƙidayar ƙwayoyin zarra. Kana iya auna wannan nauyin a ma'auni.",
        },
        {
          move: "Za ka samu n = 0.20 mol. Sannan ka juya matakin domin ɓangare na biyu.",
          why:
            "0.20 × 40 = 8.0 g. Dawo da nauyin farko yana nuna rabawa da nauyin mol sun yi daidai.",
        },
      ],
      answer:
        "Mr(NaOH) = 23 + 16 + 1 = 40. Don haka M = 40 g/mol. 8.0 g ÷ 40 g/mol = 0.20 mol. Nauyin 0.20 mol shine 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "w2",
      prompt:
        "Wani halli yana da maida hankali na 0.100 mol/dm³. Ka nemo adadin abun da ya narka a cikin 25.0 cm³ na hallin.",
      steps: [
        {
          move: "Ka canza girma daga cm³ zuwa dm³.",
          why:
            "Maida hankali yana a mol/dm³. Don haka girma dole ya kasance a dm³. dm³ ɗaya 1000 cm³ ne. Don haka 25.0 cm³ = 0.0250 dm³.",
        },
        {
          move: "Ka ninka maida hankali da girma: n = c × V.",
          why:
            "0.100 mol/dm³ × 0.0250 dm³ yana ba da 0.00250 mol. Raka'ar dm³ tana soke juna. Mol ne kawai yake ragewa.",
        },
        {
          move: "Ka duba girman lambar da kuma lissafin juyawa.",
          why:
            "Ƙaramin girma na halli mai rauni ya kamata ya ɗauki adadi kaɗan. Raba 0.00250 da 0.0250 za ka samu 0.100 mol/dm³. Wannan shi ne maida hankalin da ka fara da shi.",
        },
      ],
      answer:
        "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "Daidaiton shi ne 2H₂ + O₂ → 2H₂O. Ka haɗa 4.0 mol na hydrogen da 1.0 mol na oxygen. Ka nemo sinadarin da ya fara ƙarewa. Ka lissafta yawan ruwan da zai iya samuwa. Yawan hydrogen nawa ya rage?",
      steps: [
        {
          move: "Ka raba adadin kowane sinadari da lambar da ke gabansa.",
          why:
            "Hydrogen: 4.0 ÷ 2 = 2.0. Oxygen: 1.0 ÷ 1 = 1.0. Ƙaramin sakamako yana nuna sinadarin da yake ƙarewa farko. Wannan shi ne oxygen.",
        },
        {
          move: "Ka yi amfani da adadin sinadarin da ya fara ƙarewa tare da rabon samfurin.",
          why:
            "Mol ɗaya na O₂ yana yin mol biyu na H₂O. Don haka mol 1.0 na O₂ yana yin mol 2.0 na H₂O. Oxygen shi ne yake iyakance samfurin, ba yawan hydrogen ba.",
        },
        {
          move: "Ka debe hydrogen ɗin da ya amsa daga hydrogen ɗin da aka bayar.",
          why:
            "Mol biyu na H₂ suna amsawa da mol ɗaya na O₂. Don haka mol 2.0 na H₂ ana amfani da su. Daga mol 4.0, hakan yana barin mol 2.0 na hydrogen a matsayin abin da ya wuce buƙata.",
        },
      ],
      answer:
        "Oxygen shi ne yake iyakancewa, domin 1.0 ÷ 1 ya fi 4.0 ÷ 2 ƙanƙanta. Aikin yana samar da mol 2.0 na ruwa. Mol 2.0 na hydrogen ya rage ba a amsa ba.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Mol nauyi ne, don haka mol ɗaya na kowane abu yana da nauyi ɗaya.",
      whyItFails:
        "Mol ƙidayar ƙwayoyin zarra 6.02 × 10²³ ce. Ba nauyi na dindindin ba ne. Mol ɗaya na carbon-12 12 g ne. Mol ɗaya na ruwa kusan 18 g ne. Ƙwayoyin zarransu suna da nauyi daban. Ƙidaya ɗaya ce. Nauyin kowane ƙwayar zarra ba ɗaya ba ne.",
      correction:
        "Ka raba ƙidaya da nauyi. Mol ɗaya koyaushe yana ɗauke da lambar Avogadro na ƙwayoyin zarra. Nauyinsa a gram yana daidai da nauyin tsari na dangi na wannan abun.",
      contrast: {
        wrong:
          "mol ɗaya na kowane abu yana da nauyi ɗaya domin mol nauyi ne",
        right:
          "mol ɗaya yana ɗauke da adadi ɗaya na ƙwayoyin zarra, amma nauyinsa yana daidai da nauyin tsari na dangi na wannan abun a gram",
      },
    },
    {
      id: "m2",
      belief:
        "Lambobin da ke gaba a daidaitaccen lissafin sinadari ana iya amfani da su kai tsaye a matsayin rabon nauyi.",
      whyItFails:
        "Lambobin da ke gaba suna ƙidaya ƙwayoyin zarra, ba gram ba. Mol biyu na hydrogen kusan 4 g ne. Mol ɗaya na oxygen kusan 32 g ne. Don haka rabon nauyi ba 2 zuwa 1 ba ne. Yin amfani da nauyi a matsayin lambobin gaba yana ba da samfurin da ba daidai ba.",
      correction:
        "Ka fara mai da kowane nauyi zuwa mol. Ka yi amfani da rabon lambobin gaba ga adadi. Sannan ka mai da samfurin zuwa raka'ar da ake tambaya.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O yana nufin 2 g na hydrogen yana amsawa da 1 g na oxygen",
        right:
          "daidaiton yana nufin mol 2 na hydrogen yana amsawa da mol 1 na oxygen; ka mai da gram zuwa mol kafin amfani da wannan rabo",
      },
    },
    {
      id: "m3",
      belief:
        "Sinadarin da ya fara ƙarewa shi ne wanda yake da ƙaramin nauyi. Ko kuma wanda yake da ƙarancin mol.",
      whyItFails:
        "Sinadarin da ya fara ƙarewa yana ƙarewa farko. Yana ƙarewa a cikin rabon da daidaiton yake buƙata. Sinadarin da yake da ƙaramin adadi zai iya zama abin da ya wuce buƙata. Hakan yana faruwa idan daidaiton yana buƙatar kaɗan daga garesa. Kwatanta adadi kai tsaye zai iya kiran sinadarin da ba daidai ba.",
      correction:
        "Ka raba kowane adadi da lambar da ke gabansa. Ka kwatanta sakamakon. Ƙaramin sakamako shi ne sinadarin da ya fara ƙarewa. Ka yi amfani da adadinsa wajen lissafta samfurin.",
      contrast: {
        wrong:
          "oxygen yana iyakancewa domin mol 1 ƙaramin lamba ne fiye da mol 4 na hydrogen",
        right:
          "oxygen yana iyakancewa domin 1.0 ÷ 1 ya fi 4.0 ÷ 2 ƙanƙanta idan an haɗa lambobin gaba",
      },
    },
    {
      id: "m4",
      belief:
        "Girma a cm³ ana iya saka shi kai tsaye a cikin n = c × V.",
      whyItFails:
        "Maida hankali shi ne adadi ga kowane dm³. Ba ga kowane cm³ ba ne. Saka 25.0 cm³ a matsayin 25 dm³ yana sa amsar ta fi girma sau 1000. Lissafin yana daidai ne kawai idan raka'o'in suka yi daidai.",
      correction:
        "Ka fara mai da girma zuwa dm³. Ka raba cm³ da 1000. Sannan ka ninka da maida hankali a mol/dm³. Raka'ar girma tana soke juna.",
      contrast: {
        wrong:
          "25.0 cm³ na 0.100 mol/dm³ yana ɗauke da 0.100 × 25 = 2.5 mol",
        right:
          "25.0 cm³ = 0.0250 dm³, don haka adadin shi ne 0.100 × 0.0250 = 0.00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Ka lissafta nauyin tsari na dangi na calcium carbonate, CaCO₃. Yi amfani da Ca = 40, C = 12 da O = 16. Sannan ka lissafta adadin mol a cikin 10.0 g na CaCO₃.",
      hint:
        "Ka haɗa calcium ɗaya, carbon ɗaya da oxygen uku. Sannan ka raba nauyi da jimillar.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, don haka M = 100 g/mol. n = 10.0 ÷ 100 = 0.10 mol.",
      feedback: {
        correct:
          "Daidai ne. Oxygen uku suna ba da 48, don haka nauyin mol 100 g/mol ne kuma 10.0 g 0.10 mol ne.",
        incorrect:
          "Ka duba ƙaramin lamba a ƙasan oxygen: CaCO₃ yana da atom uku na oxygen, waɗanda suke ba da 3 × 16 = 48. Nauyin mol 40 + 12 + 48 = 100 g/mol ne, don haka ka raba 10.0 da 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "Wani halli yana ɗauke da 0.0500 mol na abun da ya narka a cikin 250 cm³ na hallin. Ka lissafta maida hankalinsa a mol/dm³.",
      hint:
        "Ka mai da 250 cm³ zuwa dm³ kafin ka raba adadi da girma.",
      answer:
        "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
      feedback: {
        correct:
          "Daidai ne. Girman 0.250 dm³ ne, kuma raba 0.0500 mol da shi yana ba da 0.200 mol/dm³.",
        incorrect:
          "Kada ka raba da 250. Ka fara mai da girma: 250 cm³ = 0.250 dm³, sannan ka raba 0.0500 da 0.250.",
      },
    },
    {
      id: "p3",
      prompt:
        "Domin C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0.10 mol na propane yana ƙonewa gaba ɗaya. Ka lissafta adadin carbon dioxide da aka samu da nauyinsa. Yi amfani da M(CO₂) = 44 g/mol.",
      hint:
        "Lambar gaba na CO₂ 3 ce, yayin da ta propane 1 ce. Ka yi amfani da wannan rabon kafin mai da shi nauyi.",
      answer:
        "Rabon propane da carbon dioxide 1:3 ne, don haka 0.10 mol na propane yana ba da 0.30 mol na CO₂. Nauyinsa 0.30 mol × 44 g/mol = 13.2 g.",
      feedback: {
        correct:
          "Daidai ne. Ka ninka da 3 domin rabon mol, sannan da 44 domin nauyi.",
        incorrect:
          "Daidaiton yana samar da mol uku na CO₂ ga kowane mol ɗaya na propane. Yi amfani da 0.10 × 3 = 0.30 mol, sannan ka ninka da 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Ka nemo adadin mol a cikin 5.0 g na calcium carbonate, CaCO₃. Yi amfani da M = 100 g/mol.",
      modelAnswer: "0.050 mol",
      marking: [
        "Yana amfani da n = nauyi ÷ nauyin mol.",
        "Yana saka 5.0 g da 100 g/mol; raka'ar g/mol na nauyin mol M ne.",
        "Yana ba da 0.050 mol tare da raka'a.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Ka nemo adadin abun da ya narka a cikin 40.0 cm³ na halli 0.250 mol/dm³. Ka ba da amsar a mol kuma ka nuna canjin girma.",
      modelAnswer: "0.0100 mol",
      marking: [
        "Yana mai da 40.0 cm³ zuwa 0.0400 dm³ ta raba da 1,000.",
        "Yana amfani da n = c × V = 0.250 × 0.0400.",
        "Yana ba da 0.0100 mol tare da raka'a.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Daidaiton shi ne 2H₂ + O₂ → 2H₂O. Ka haɗa 4.0 mol na hydrogen da 1.0 mol na oxygen. Ka nemo sinadarin da ya fara ƙarewa. Ka lissafta yawan ruwan da zai iya samuwa. Ka faɗi dalilin da ya sa ɗayan sinadarin yake da yawa fiye da buƙata.",
      modelAnswer:
        "Ka raba kowane adadi da lambar da ke gabansa. Hydrogen yana ba da 4.0 ÷ 2 = 2.0. Oxygen yana ba da 1.0 ÷ 1 = 1.0. Oxygen yana da ƙaramin sakamako. Don haka oxygen shi ne yake iyakancewa. Mol ɗaya na oxygen yana yin mol biyu na ruwa. Don haka mol 2.0 na ruwa yana samuwa. Mol biyu na hydrogen suna amsawa da wannan mol ɗaya na oxygen. Wannan yana barin mol 2.0 daga cikin mol 4.0 na hydrogen na asali ba a amsa ba. Hydrogen yana da yawa fiye da buƙata. An ba da fiye da abin da oxygen zai iya amfani da shi.",
      marking: [
        "Yana raba adadin kowane sinadari da lambar da ke gabansa.",
        "Yana gane oxygen a matsayin sinadarin da ya fara ƙarewa.",
        "Yana amfani da rabon oxygen zuwa ruwa 1:2 don samun mol 2.0 na ruwa.",
        "Yana bayyana cewa mol 2.0 na hydrogen ya rage domin wannan adadin ne kawai ya amsa.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12.0 g na magnesium yana amsawa gaba ɗaya da hydrochloric acid mai yawa: Mg + 2HCl → MgCl₂ + H₂. Ka nemo nauyin hydrogen da aka samu. Yi amfani da M(Mg) = 24 g/mol da M(H₂) = 2 g/mol.",
      modelAnswer:
        "Adadin magnesium n = m ÷ M = 12.0 g ÷ 24 g/mol = 0.50 mol. Daidaiton yana ba da mol ɗaya na H₂ ga kowane mol na Mg. Don haka mol 0.50 na H₂ yana samuwa. Nauyinsa m = n × M = 0.50 mol × 2 g/mol = 1.0 g. Acid yana da yawa fiye da buƙata. Don haka magnesium shi ne sinadarin da ya fara ƙarewa.",
      marking: [
        "Yana mai da 12.0 g na Mg zuwa 0.50 mol ta amfani da nauyin mol ɗinsa.",
        "Yana amfani da rabon Mg zuwa H₂ na 1:1 don samun mol 0.50 na H₂.",
        "Yana mai da mol 0.50 na H₂ zuwa 1.0 g ta amfani da M(H₂) = 2 g/mol.",
        "Yana gane magnesium a matsayin mai iyakancewa domin acid yana da yawa.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt: "Menene nauyin 0.25 mol na carbon dioxide, CO₂? Yi amfani da M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Yana amfani da m = n × M.",
        "Yana saka 0.25 mol da 44 g/mol ya samu 11 g tare da raka'a.",
      ],
      check: { accepted: ["11 g", "11g", "11", "eleven grams"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani ɗalibi yana da 10.0 g na calcium carbonate, CaCO₃, da hydrochloric acid mai yawa. Aikin shi ne CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Ka lissafta nauyin carbon dioxide da za a iya samarwa. Yi amfani da M(CaCO₃) = 100 g/mol da M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "Darsin ya yi amfani da konewar propane wajen haɗa nauyi, mol da rabon daidaitaccen lissafin sinadari. A nan ɗalibi dole ya yi amfani da wannan jerin ga wani aiki daban mai rabon gas 1:1 da sinadari mai yawa, maimakon maimaita lambobin propane.",
      answer:
        "10.0 g na CaCO₃ 10.0 ÷ 100 = 0.10 mol ne. Daidaiton yana ba da mol ɗaya na CO₂ ga kowane mol na CaCO₃, don haka mol 0.10 na CO₂ yana samuwa. Nauyinsa 0.10 × 44 = 4.4 g. Acid yana da yawa, don haka ba ya iyakance samfurin; calcium carbonate shi ne sinadarin da ya fara ƙarewa.",
      marking: [
        "Yana lissafta adadin CaCO₃ a matsayin 0.10 mol.",
        "Yana amfani da rabon mol 1:1 don samun mol 0.10 na CO₂.",
        "Yana mai da mol 0.10 na CO₂ zuwa 4.4 g.",
        "Yana gane CaCO₃ a matsayin mai iyakancewa domin acid yana da yawa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Ka faɗi abin da mol yake. Ka bayyana dalilin da ya sa mol ɗaya na ruwa da mol ɗaya na carbon dioxide suke da nauyi daban.",
      answer:
        "Mol ƙwayoyin zarra 6.02 × 10²³ ne. Mol ɗaya na ruwa nauyinsa kusan 18 g ne kuma mol ɗaya na carbon dioxide nauyinsa 44 g ne domin ƙwayoyinsu suna da nauyin tsari na dangi daban, ko da adadin ƙwayoyin zarra ɗaya ne.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka lissafta adadin abun da ya narka a cikin 50.0 cm³ na halli 0.200 mol/dm³.",
      answer:
        "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Domin N₂ + 3H₂ → 2NH₃, an haɗa mol 2.0 na nitrogen da mol 3.0 na hydrogen. Ka gane sinadarin da ya fara ƙarewa kuma ka lissafta adadin ammonia da aka samu.",
      answer:
        "Nitrogen: 2.0 ÷ 1 = 2.0. Hydrogen: 3.0 ÷ 3 = 1.0. Hydrogen shi ne yake iyakancewa. Daidaiton yana ba da mol biyu na ammonia ga kowane mol uku na hydrogen, don haka mol 3.0 na hydrogen yana samar da mol 2.0 na ammonia.",
      when: "month-later",
    },
  ],

  summary: [
    "Mol ƙwayoyin zarra 6.02 × 10²³ ne. Mol ɗaya yana da nauyi a gram daidai da nauyin tsari na dangi. Wannan nauyin shi ne nauyin mol, a g/mol.",
    "Ka mai da nauyi zuwa mol da n = m ÷ M. Ka mai da girma zuwa dm³ kafin ka yi amfani da n = c × V.",
    "Lambobin da ke gaba a daidaitaccen lissafin sinadari suna ba da rabon mol. Ba sa ba da rabon nauyi. Ka fara mai da kowane nauyi zuwa mol.",
    "Sinadarin da ya fara ƙarewa shi ne wanda adadinsa a raba da lambar gabansa ya fi ƙanƙanta. Yana iyakance samfurin. Ɗayan yana da yawa fiye da buƙata.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowace ka'ida tare da raka'arta, kuma kowane saka lamba ana biye da dubawar raka'a a cikin kalmomi: gram a raba gram ga kowane mol yana ba da mol.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana gane sinadarin da ya fara ƙarewa da sakamakon lambobi da kalmar mai iyakancewa, ba da launi ba. Ana rubuta sinadarin da ya wuce buƙata a rubutu kuma ana faɗin adadinsa da ya rage.",
    },
    {
      need: "dyslexia",
      alternative:
        "Lissafi yana bin tsari ɗaya na layi huɗu: ka'ida, saka lamba, lissafi, amsa da raka'a. Ana amfani da wannan tsari ɗaya a dukkan misalan aiki da awo.",
    },
    {
      need: "motor",
      alternative:
        "Duk amsoshi ana rubuta su. Ba a buƙatar jawo daidaito ko daidaita shi ta matsar da abubuwa, kuma ana iya saka amsar mol da lambobi na yau da kullun kamar 0.0025.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note:
        "Dukkan bayani, lissafi, atisaye, awo da kuma aikin canja wuri na calcium carbonate na asali ne na OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE chemistry game da ilimin sinadari na awo da mol.",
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
      language: "ha",
      status: "machine",
      translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
