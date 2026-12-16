import type { AuthoredLesson } from "../../../lesson-contract";

// Indices — Hausa draft. Figures, formulas and accepted answers follow the
// English lesson; every learner-visible sentence is in Hausa.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: integer and fractional indices, roots, and the laws of indices for multiplying and dividing powers",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi na lambobi. Darasin yana fitar da ka'idodi maimakon ya nemi a haddace su, kuma yana kiyaye sharadin tushe ɗaya a fili. Ba a buga nassin ka'ida, littafin karatu ko darasin kasuwanci ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka bayyana maɗaukaki a matsayin adadin abubuwan da aka maimaita ninkawa. Ka warware maɗaukaki ba tare da ka ɗauki maɗaukakin a matsayin mai ninka ba.",
      evidence:
        "Ɗalibi ya ce 3⁴ shi ne 3 × 3 × 3 × 3 = 81 ba 12 ba, ya bayyana dalilin da yasa 2¹⁰ yake 1024 ba 20 ba, kuma ya karanta 2x³ a matsayin 2 × x³ ba (2x)³ ba.",
    },
    {
      statement:
        "Ka yi amfani da ka'idodin ninkawa, rabawa da maɗaukaki a kan maganganun da tushensu ɗaya. Ka faɗi dalilin da yasa kowace ka'ida take gaskiya.",
      evidence:
        "Ɗalibi ya sauƙaƙa 3a² × 4a³ zuwa 12a⁵, 8x⁵ ÷ 2x² zuwa 4x³ da (2x³)² × x⁴ zuwa 4x¹⁰, yana fitar da lissafin maɗaukaki daga rubutaccen maimaitawa kuma ya ƙi haɗa 2³ × 3² a matsayin maɗaukaki ɗaya.",
    },
    {
      statement:
        "Ka bayyana kuma ka warware maɗaukakin sifili, maras kyau da juzu'i. Ka fitar da su daga ka'idar rabawa da kuma juyawa daga ninkawa.",
      evidence:
        "Ɗalibi ya fitar da a⁰ = 1 daga aⁿ ÷ aⁿ, ya warware 2⁻³ a matsayin 1/8, kuma ya warware 27²⁄³ a matsayin 9 ta hanyar ɗaukar tushen kubu kafin yin murabba'i, yana faɗin wace lamba ce tushe wace ce maɗaukaki.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Ka warware 2 + 3 × 4.",
        answer:
          "14. Ninkawa tana faruwa kafin tarawa a nan. Don haka 3 × 4 = 12, sa'an nan 2 + 12 = 14. Karanta daga hagu zuwa dama zai ba da 20. Wannan shi ne amsar gwajin da ke gaba.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Ka warware (2 + 3) × 4.",
        answer:
          "20. Ana fara warware baka. 2 + 3 = 5, sa'an nan 5 × 4 = 20. Baka tana canza wane aiki zai fara aiki. A wannan darasi baka kuma tana canza tushen maɗaukaki.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Takardar rubutu tana da kauri kusan 0.1 mm. Ka ninka ta rabi sau goma. Tulin zai kasance da kauri 0.1 × 2¹⁰ = 102.4 mm. Wannan kusan fadin hannunka ne. Tulin yana da ɗaruruwan 1024. Ba shi da 10 × 2 = 20. Ƙaramin lambar da ke sama ana kiranta maɗaukaki. Maɗaukaki na ƙidaya sau nawa ake ninkawa. Don haka maimaita ninkawa yana girma da sauri fiye da maimaita tarawa. Wannan gajeriyar hanya ce ke nuna dalilin da yasa 2⁵ × 2³ = 2⁸. Amma 2⁵ + 2³ shi ne 40. Ka'idar ninkawa tana haɗa maimaitawa. Tarawa ba ta yin haka.",
    why:
      "Maɗaukaki ba sabon aiki ba ne. Gajeriyar rubutu ce ta maimaita ninkawa. Wannan shi ne dalilin da yasa ka'idodin suke da sauƙi. Ka ɗauki a² × a³. Rubuta shi yana ba da kwafi biyar na a, don haka adadin yana tarawa. Rabawa a⁵ da a² yana soke biyu. (a²)³ rukuni uku ne na kwafi biyu. Ka'idodin suna aiki ne kawai idan tushen ɗaya ne. Kwafin lambobi dabam ba za a iya lissafa su tare ba. Sifili, maras kyau da juzu'i ba keɓantattu uku ba ne. a⁰ na zuwa daga raba maɗaukaki da kansa. a⁻² na zuwa daga ci gaba da ɗebewa zuwa ƙasa da sifili. a¹⁄² na zuwa daga tambayar wace lamba a ninka ta da kanta ke ba da a. Darasin yana ƙare da gwaji ɗaya don kowace shakka. Saka ƙaramin lamba. Warware ɓangarorin biyu.",
  },

  explanation: [
    {
      heading: "Maɗaukaki na ƙidaya kwafi. Ba ya ninkawa.",
      paragraphs: [
        "Alamar aⁿ tana nufin kwafi n na a da aka ninka tare. Don haka a⁵ = a × a × a × a × a. a shi ne tushe. Tushe shi ne lambar da ake ninkawa. 5 shi ne maɗaukaki. Wani sunan maɗaukaki shi ne exponent. Maɗaukaki na ƙidaya kwafi. Ba mai ninka ba ne. 3⁴ = 3 × 3 × 3 × 3 = 81. Ba 3 × 4 = 12 ba. Haka kuma 2¹⁰ = 1024, ba 20 ba. Warware maɗaukaki shi ne nemo darajarsa. Wannan shi ne dalilin da yasa maɗaukaki ke girma da sauri. Ninka maɗaukaki sau biyu yana sa darajar ta zama murabba'i, saboda a²ⁿ = (aⁿ)². Ninka mai ninka sau biyu yana ninka sakamakon sau biyu kawai.",
        "Rubutun yana riga yana cikin raka'o'in fage da girma. Murabba'i mai gefe 5 cm yana da fage 5² = 25 cm². Wannan shi ne murabba'ai 5 × 5 na 1 cm². Kubu mai gefe 5 cm yana da girma 5³ = 125 cm³. A cikin aljebra wannan gajeriyar rubutu tana kiyaye maganganu a takaice. Ninkin x · x · x shi ne x³. Maɗaukaki na shafar lambar da aka rubuta shi a kanta kawai. Don haka 2x³ na nufin 2 × x³. 2 shi ne coefficient, wato lambar da ke ninka ɓangaren harafi. Baka tana canza tushe. (2x)³ = 8x³, yayin da 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Ninkawa na ƙara adadin kwafi. Rabawa na ɗebewa.",
      paragraphs: [
        "Fara da a² × a³ = (a × a)(a × a × a) = a⁵. An rubuta rukunin kwafi biyu ɗaya bayan ɗaya. Don haka adadinsu na tarawa. Gaba ɗaya aᵐ × aⁿ = aᵐ⁺ⁿ. Wannan yana aiki ne kawai idan tushen ɗaya ne. Wannan sharadin ba ado ba ne. 2³ × 2² = 2⁵. Amma 2³ × 3² ba za a rubuta shi a matsayin maɗaukaki ɗaya ba. Kwafin lambobi dabam ne. Darajarsa 8 × 9 = 72 ce, ba 6⁵ ba.",
        "Rabawa na soke kwafi. Yanzu raba a⁵ da a². Kwafi biyu sun soke, uku sun rage. Don haka aᵐ ÷ aⁿ = aᵐ⁻ⁿ, matukar a ba sifili ba ne. Ana sarrafa coefficient dabam da maɗaukaki. Coefficient ba maɗaukakin tushe ba ne. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Haka kuma 8x⁵ ÷ 2x² = 4x³. Maɗaukaki a kan maɗaukaki na ninka maɗaukakin. (a²)³ na nufin kwafi uku na a². Wannan kwafi shida ne na a. Don haka (aᵐ)ⁿ = aᵐⁿ. Wannan ka'ida ce dabam daga ninkawa. Haɗa ka'idodin biyu shi ne kuskuren maɗaukaki da aka fi yawan yi.",
      ],
    },
    {
      heading: "Maɗaukakin sifili da maras kyau na ci gaba da tsari.",
      paragraphs: [
        "Ka'idar ita ce a⁰ = 1 ga kowane tushe da ba sifili ba. Ba sabuwar ma'ana ba ce da aka ƙirƙira don cike gibi. Raba aⁿ da aⁿ. Wannan na ba da aⁿ⁻ⁿ = a⁰. Misali 5³ ÷ 5³ = 125 ÷ 125 = 1. Don haka 5⁰ = 1. Tushen ba dole ya zama sifili ba. 0ⁿ ÷ 0ⁿ zai raba da sifili. 0⁰ ba shi da ma'ana. Daraja ba ta da ma'ana idan ka'idar ba ta ba da amsa kwata-kwata. Sifili ga maɗaukaki maras kyau ba shi da ma'ana saboda wannan dalili.",
        "Maɗaukaki maras kyau na nufin juyawa. Juyawa shi ne 1 a raba da lambar. Maɗaukaki maras kyau ba daraja maras kyau ba ne. Ka'idar ɗebewa na ci gaba zuwa ƙasa da sifili. 2² ÷ 2⁵ = 2⁻³. Wannan rabawar ita ce 4 ÷ 32 = 1/8. Don haka 2⁻³ = 1/8. Gaba ɗaya a⁻ⁿ = 1/aⁿ, matukar a ba sifili ba ne. Sakamakon yana da kyau idan a yana da kyau. Maɗaukakin 2 masu sauka suna nuna tsarin ba tare da aljebra ba. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Kowane ajali rabin wanda ya gabata ne. Maɗaukaki maras kyau yana sa maɗaukakin ya sauka ƙarƙashin layin juzu'i. Ba ya canza alamarsa.",
      ],
    },
    {
      heading: "Maɗaukakin juzu'i tushe ne. Tarkuna biyu sun rage.",
      paragraphs: [
        "Maɗaukakin juzu'i na nufin tushe. Tushe shi ne lambar da idan an ninka ta da kanta ta ba da tushen farko. Tushen murabba'i na a, idan an ninka shi da kansa, yana ba da a. Tushen kubu na a, idan an ninka shi sau uku, yana ba da a. Tushen huɗu na a yana ba da a idan an yi amfani da shi sau huɗu. Idan a¹⁄² × a¹⁄² = a¹, to a¹⁄² a ninka shi da kansa yana ba da a. Don haka a¹⁄² = √a, ga a ≥ 0. Lambar ƙasa ta juzu'in ita ce tushe. Lambar sama ita ce maɗaukaki. Don haka aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Sa'an nan 16³⁄⁴ = (⁴√16)³ = 2³ = 8. Tushen huɗu na 16 shi ne 2. Sa'an nan 2 mai kubu shi ne 8. Haka kuma 27²⁄³ = (³√27)² = 3² = 9. Maɗaukakin juzu'i ba yana nufin ninka da juzu'in ba. 16³⁄⁴ shi ne 8, ba 12 ba.",
        "Tarkuna biyu sun tsira daga dukan ka'idodin da ke sama. Na farko shi ne inda maɗaukaki yake. 2x³ na nufin 2 × x³. Amma (2x)³ na nufin (2x)(2x)(2x) = 8x³. Idan x = 2, na farko shi ne 16, na biyu kuma 64. Rashin baka ba ƙaramin bambanci ba ne. Tarko na biyu shi ne yin amfani da ka'ida a kan aikin da bai dace ba. Ninkawa na ba da a² × a³ = a⁵. Amma a² + a³ ba a⁵ ba ne. Idan a = 2, shi ne 4 + 8 = 12, yayin da a⁵ shi ne 32. Idan ka yi shakka a kan ka'ida, saka ƙaramin lamba. Saka lamba a inda harafin yake. Sa'an nan ka warware ɓangarorin biyu. Ka'idar da ta kasa a a = 2 ba ka'ida ba ce.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Kowace ka'ida tana bayyana idan ka rubuta kwafin. Ka'idar ninkawa tana haɗa rukunin kwafi biyu. Ka'idar rabawa tana soke kwafi. Ka'idar maɗaukaki kan maɗaukaki tana ƙidaya rukunin kwafi.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "Layin farko yana da kwafi biyu, sa'an nan kwafi uku. Wannan kwafi biyar ne a jimla, don haka maɗaukaki na tarawa. Layin biyu na soke biyu daga cikin kwafi biyar. Uku sun rage, don haka maɗaukaki na ɗebewa. Layin uku rukuni uku ne na kwafi biyu. Wannan kwafi shida ne a jimla, don haka maɗaukaki na ninkawa. Coefficient 3 × 4 dabam ne. Yana ƙidaya dukan ajali, ba kwafin a ba.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 10,
          marks: [
            { value: 1, label: "1" },
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: 8, label: "8" },
          ],
        },
        caption: "Idan maɗaukakin 2 ya ci gaba mataki ɗaya, darajar tana ninkawa sau biyu: 1, 2, 4, 8.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Jerin maɗaukaki masu sauka na nuna maɗaukakin sifili da maras kyau. Suna ci gaba da wannan tsari ɗaya. Ba sabuwar ma'ana ba ce.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   kowane ajali rabin wanda ya gabata ne",
      caption:
        "Kowane mataki na raba da 2. Wuce 2¹ ya tilasta 2⁰ = 1. Sa'an nan 2⁻¹ = 1/2 da 2⁻² = 1/4. Darajojin suna zama masu kyau. Maɗaukaki ne kawai ke zama maras kyau. Maɗaukaki maras kyau na rubuta rabawa, ba lamba maras kyau ba.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Ana karanta maɗaukakin juzu'i a ɓangarori biyu. Lambar ƙasa tana ɗaukar tushe. Sa'an nan lambar sama tana ɗaga sakamakon zuwa maɗaukaki.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "Tsarin zaɓi ne, ba ka'ida ba. Kana iya ɗaukar tushe kafin ko bayan maɗaukaki. Ɗaukar tushe da farko na kiyaye lambobi ƙanana. Tushen huɗu na 16 shi ne 2, sa'an nan 2³ = 8. Ɗaga da farko zai ba da tushen huɗu na 4096. Wannan 8 ɗin ne, amma yana da wuyar gani.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka sauƙaƙa 3a² × 4a³. Ka gwada sakamakon da a = 2.",
      steps: [
        {
          move: "Ka ninka coefficient: 3 × 4 = 12.",
          why:
            "Coefficient na ƙidaya dukan kwafin a² da a³. Ba maɗaukakin a ba ne, don haka ka'idar maɗaukaki ba ta shafar shi. Yana ninkawa da kansa.",
        },
        {
          move: "Ka ƙara maɗaukakin tushe ɗaya: a² × a³ = a²⁺³ = a⁵.",
          why:
            "Rubuta kwafin. (a × a)(a × a × a) kwafi biyar ne na a. Alamar ninkawa ta riga ta haɗa rukunin. Don haka adadi na tarawa, ba ninkawa ba.",
        },
        {
          move: "Ka haɗa ɓangarorin biyu: 3a² × 4a³ = 12a⁵.",
          why:
            "Maganar lamba ce sau maɗaukaki. Ana ninka coefficient da maɗaukaki, ba a tarawa ba. Rubuta 12a⁵ na kiyaye coefficient a wajen maɗaukaki. Wannan shi ne abin da maganar ta asali take nufi.",
        },
        {
          move: "Ka gwada da a = 2. Asalin shi ne 3 × 4 × 4 × 8 = 384. Kuma 12a⁵ shi ne 12 × 32 = 384.",
          why:
            "Saka lamba na warware asalin da amsar dabam. Coefficient maras kyau ko maɗaukaki maras kyau zai ba da lambobi biyu dabam. Tsabtaccen aiki ba zai iya ɓoye hakan ba, domin duka 12 da 5 dole su tsira.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Ka sauƙaƙa (2x³)² × x⁴. Ka gwada sakamakon da x = 2.",
      steps: [
        {
          move: "Ka yi murabba'in coefficient. Ka ninka maɗaukakin da ke cikin baka sau biyu. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "Baka ta sa 2x³ ya zama tushe. Don haka maɗaukaki na shafar ɓangarorin biyu: (2x³)(2x³). An yi murabba'in coefficient. An ninka maɗaukaki, saboda kwafi uku da aka yi murabba'in su kwafi shida ne.",
        },
        {
          move: "Ka ninka da x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "Tushen duka biyu yanzu x ne. Don haka ka'idar ninkawa na ƙara adadi. Kwafi shida da kwafi huɗu suna ba da goma. Coefficient 4 na nan yadda yake. Maɗaukakin x⁴ ba shi da coefficient sai 1.",
        },
        {
          move: "Ka gwada da x = 2. (2 × 8)² = 256, sa'an nan 256 × 16 = 4096. Kuma 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "Gwajin na gudanar da ayyukan asali a tsarinsu na asali. Wannan ya haɗa da baka. Don haka yana kama maɗaukaki a kan tushe maras kyau. Yana kuma kama maɗaukaki da aka ƙara maimakon a ninka.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Ka warware 27²⁄³ ba tare da kalkuleta ba.",
      steps: [
        {
          move: "Ka karanta lambar ƙasa a matsayin tushe. 27¹⁄³ = ∛27 = 3, saboda 3³ = 27.",
          why:
            "Lambar ƙasa 3 tana tambayar wace lamba idan an yi ta kubu ta ba da 27. Wannan shi ne tushen kubu. Neman shi da farko na kiyaye lambobi ƙanana.",
        },
        {
          move: "Ka karanta lambar sama a matsayin maɗaukaki. Ɗaga tushen zuwa maɗaukakin 2, don haka 3² = 9.",
          why:
            "Lambar sama na ƙidaya kwafi nawa na tushen za a ninka. Tushe da farko, sa'an nan murabba'i, yana ba da amsa ɗaya. Lissafin ya fi sauƙi haka.",
        },
        {
          move: "Ka gwada ta juya maɗaukakin. 9³⁄² = (√9)³ = 3³ = 27. Wannan na dawo da tushe, don haka 27²⁄³ = 9 ya dace.",
          why:
            "Maɗaukakin 2/3 da 3/2 na ninkawa zuwa 1. Don haka ɗaya na kawar da ɗayan, kuma tushen dole ya dawo. Tushe maras kyau ko maɗaukaki maras kyau ba zai dawo da 27 ba.",
        },
        {
          move: "Ka faɗi sakamakon: 27²⁄³ = 9. Lambar ƙasa 3 ta ba da tushe 3. Lambar sama 2 ta ba da murabba'i 9.",
          why:
            "Faɗin wane ɓangare na maɗaukaki ya ba da wace lamba na sa hanyar a iya maimaita ta. 9 ba haɗari ba ne na 27. Tushen kubu ne da aka yi murabba'i.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, saboda kana ninka maɗaukaki idan kana ninka maɗaukaki.",
      whyItFails:
        "Alamar ninkawa ta riga ta haɗa rukunin kwafi biyu. Don haka adadi na tarawa. (a × a)(a × a × a) kwafi biyar ne, ba shida ba. Ninka maɗaukaki ka'ida ce ta maɗaukaki a kan maɗaukaki. (a²)³ = a⁶ magana ce dabam. Ka gwada a = 2. Sa'an nan a² × a³ shi ne 4 × 8 = 32. Wannan 2⁵ ne, ba 2⁶ = 64 ba.",
      correction:
        "Ka ƙara maɗaukaki idan kana ninka maɗaukakin tushe ɗaya. Ka ɗebe su idan kana rabawa. Ka ninka su kawai don maɗaukaki a kan maɗaukaki. Idan ka'idodin uku sun rikice, gwada da ƙaramin tushe.",
      contrast: {
        wrong: "a² × a³ = a⁶, don haka 2² × 2³ = 64",
        right: "a² × a³ = a⁵, don haka 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² lamba ce maras kyau, saboda maɗaukakin maras kyau ne.",
      whyItFails:
        "Alamar maɗaukaki na rubuta rabawa ne. Ba ya sa darajar ta zama maras kyau. Ci gaba da saukar da maɗaukakin 2. 2⁰ = 1, 2⁻¹ = 1/2 da 2⁻² = 1/4. Dukansu suna da kyau. Maɗaukaki maras kyau yana sa maɗaukakin ya sauka ƙarƙashin layin juzu'i. Don haka a⁻² = 1/a². Ga tushe mai kyau wannan yana da kyau.",
      correction:
        "Ka sake rubuta maɗaukaki maras kyau a matsayin juyawa kafin ka warware shi. Ka'idar ita ce a⁻ⁿ = 1/aⁿ. Sa'an nan ka ɗauki alamar daga tushe, ba daga maɗaukaki ba. Tushe maras kyau ga maɗaukaki daidai yana da kyau. Wannan ka'ida ce dabam game da tushe.",
      contrast: {
        wrong: "2⁻² = −4, saboda maɗaukakin maras kyau ne",
        right: "2⁻² = 1/2² = 1/4, wanda yake da kyau",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, saboda maɗaukaki na shafar dukan ajalin.",
      whyItFails:
        "Maɗaukaki na shafar lambar da aka rubuta shi a kanta kawai. A cikin 2a³ tushe shi ne a. Coefficient 2 yana wajen maɗaukaki. A cikin (2a)³ baka ta sa 2a ya zama tushe. Don haka 2 ɗin ma an yi shi kubu. Idan a = 2, 2a³ shi ne 2 × 8 = 16. Kuma (2a)³ shi ne 4³ = 64.",
      correction:
        "Ka rubuta baka duk lokacin da coefficient yake cikin maɗaukaki. Karanta 2a³ a matsayin 2 × a³. Karanta (2a)³ a matsayin 2³ × a³ = 8a³. Saka daraja a cikinsa na nuna bambancin nan take.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, yayin da (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka rubuta 5⁴ × 5³ a matsayin maɗaukaki ɗaya.",
      hint:
        "Tushen duka biyu ɗaya ne. Ka ƙidaya kwafin 5: huɗu a maɗaukakin farko da uku a na biyu.",
      answer:
        "5⁷. Kwafin sune 5 × 5 × 5 × 5 da 5 × 5 × 5, bakwai a jimla, don haka maɗaukaki na tarawa: 4 + 3 = 7. Darajarsa 78,125 ce, wadda ita ce 5⁷.",
      feedback: {
        correct:
          "Ka ƙara adadi saboda tushen ya yi daidai, wanda shi ne ainihin abin da ka'idar ninkawa take faɗi.",
        incorrect:
          "Ka ƙara maɗaukaki maimakon ninka su: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Kwafi huɗu da kwafi uku suna ba da kwafi bakwai, yayin da 5¹² zai zama rukuni huɗu na kwafi uku, wata magana ce dabam.",
      },
    },
    {
      id: "p2",
      prompt: "Ka sauƙaƙa 8x⁵ ÷ 2x².",
      hint:
        "Ka raba coefficient dabam daga maɗaukakin x, sa'an nan ka ɗebe maɗaukaki saboda aikin rabawa ne.",
      answer:
        "4x³. Coefficient suna ba da 8 ÷ 2 = 4, maɗaukakin kuma x⁵⁻² = x³. Ka gwada da x = 2: 8 × 32 = 256 da 2 × 4 = 8, don haka rabon 32 ne, wanda shi ne 4 × 8 = 4x³.",
      feedback: {
        correct:
          "Ka raba coefficient daga maɗaukaki ka ɗebe maɗaukakin, sa'an nan ka gwada sakamakon da lambobi.",
        incorrect:
          "Ka raba coefficient ka ɗebe maɗaukaki: 8 ÷ 2 = 4 da 5 − 2 = 3, don haka amsar ita ce 4x³. Ninka maɗaukaki zai ɗauki rabawar a matsayin maɗaukaki a kan maɗaukaki, wanda ba haka yake ba.",
      },
    },
    {
      id: "p3",
      prompt: "Ka warware 2⁻³ da 16¹⁄².",
      hint:
        "Maɗaukaki maras kyau yana nufin juyawa, don haka rubuta 2⁻³ a matsayin 1/2³ kafin warwarewa. Rabin maɗaukaki yana nufin tushen murabba'i.",
      answer:
        "2⁻³ = 1/2³ = 1/8, wanda shi ne 0.125. 16¹⁄² = √16 = 4, saboda 4 × 4 = 16. Babu amsar da take maras kyau: maɗaukaki maras kyau ya rubuta rabawa, maɗaukakin juzu'i kuma ya rubuta tushe.",
      feedback: {
        correct:
          "Ka sake rubuta maɗaukaki maras kyau a matsayin juyawa da maɗaukakin juzu'i a matsayin tushe kafin ka yi wani lissafi.",
        incorrect:
          "Ka sake rubutawa da farko: 2⁻³ = 1/2³ = 1/8, ba −8 ba, da 16¹⁄² = √16 = 4. Alamar maɗaukaki da girmansa ayyuka dabam ne.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da yasa a⁰ = 1, ga a ≠ 0. Ka bayyana dalilin da yasa a⁻² = 1/a². Ka yi amfani da ka'idar rabawa da misali na lambobi a kowane hali.",
      modelAnswer:
        "Fara da ka'idar rabawa, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Tana aiki ga a ≠ 0, saboda raba da sifili ba shi da ma'ana. Idan m da n daidai suke, ka'idar na ba da aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Rubuta wannan rabawar. Lamba ce da aka raba da kanta, wadda ita ce 1. Don haka a⁰ dole ya zama 1. Misali 5³ ÷ 5³ = 125 ÷ 125 = 1. Ka'idar na ba da 5³⁻³ = 5⁰. Don haka 5⁰ = 1. Yanzu raba ƙaramin maɗaukaki da babba. a² ÷ a⁴ = a²⁻⁴ = a⁻². Idan an rubuta, rabawar na soke kwafi biyu ta bar 1/a². Don haka a⁻² = 1/a². Misali 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. Ka'idar na ba da 3⁻², don haka 3⁻² = 1/9. Maɗaukaki maras kyau na zuwa daga ɗebe babban maɗaukaki daga ƙarami. Yana rubuta juyawa. Ba daraja maras kyau ba ne.",
      marking: [
        "Ya faɗi ka'idar rabawa da sharadin a ≠ 0.",
        "Ya fitar da a⁰ daga aⁿ ÷ aⁿ da misali na lambobi kamar 5³ ÷ 5³ = 1.",
        "Ya fitar da a⁻² daga raba ƙaramin maɗaukaki da babba, ko daga ci gaba da tsari ƙasa da sifili.",
        "Ya ba da misali na lambobi kamar 3⁻² = 1/9 kuma ya faɗi cewa darajar tana da kyau, ba maras kyau ba.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Ka sauƙaƙa 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Ya ninka coefficient: 4 × 3 = 12.",
        "Ya ƙara maɗaukakin tushe ɗaya: 2 + 5 = 7, ya ba da 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka warware 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Ya ɗauki tushen kubu da farko: 27¹⁄³ = 3.",
        "Ya yi murabba'in tushen: 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani jita-jita ya fara da mutum ɗaya. A kowace awa, kowane mutum da ya ji ta a awa da ta gabata na gaya wa mutane uku sababbi. Ka rubuta adadin masu jin ta a awa n a matsayin maɗaukaki. Nawa ne suka ji ta a awa na 4, kuma nawa ne mutane a jimla suka ji ta zuwa lokacin, har da mutum na farko? Bayan awa nawa adadin masu jinta a awa ɗaya zai fara wuce 100? Ka bayyana dalilin da yasa amsar ba 3n ba ce. Ka bayyana dalilin da yasa jimlar ba 3⁵ ba ce.",
      whyItTransfers:
        "Darasin yana warware maɗaukaki ɗaya da sauƙaƙa maganganun aljebra. A nan ɗalibi dole ya yi amfani da maɗaukaki don kwatanta wani tsari, ya lissafa awa ɗaya da jimla, ya nemo farkon awa da ya wuce iyaka, kuma ya bayyana kuskure biyu dabam — ɗaukar girma a matsayin layi da ɗaukar jimlar a matsayin maɗaukakin gaba. Ka'idodin maɗaukaki sananne ne; gina magana da raba lissafin awa daga jimlar ci gaba sababbi ne.",
      answer:
        "Awa 0 tana da mutum 1 = 3⁰, awa 1 tana da 3 = 3¹, awa 2 tana da 9 = 3², don haka awa n tana da sababbin masu ji 3ⁿ. Awa 4 tana da 3⁴ = 81. Jimlar zuwa awa 4 ita ce 1 + 3 + 9 + 27 + 81 = 121, wadda ita ce (3⁵ − 1)/2. Awa 4 tana ba da 81, ƙasa da 100, awa 5 kuma tana ba da 3⁵ = 243, sama da 100, don haka adadin awa ɗaya zai fara wuce 100 a awa 5. Amsar ba 3n ba ce: a awa 4 wannan zai zama 12, saboda yana ƙara uku kowace awa maimakon ninka masu sauraron awa da ta gabata sau uku. Jimlar ba 3⁵ = 243 ba ce: wannan adadin masu jin ta a awa 5 kaɗai ne, yayin da jimla ta ƙidaya kowace awa har da ta farko, don haka ita ce 121.",
      marking: [
        "Ya rubuta adadin awa a matsayin 3ⁿ, yana nuna 3 shi ne mai ninka kuma n adadin awanni.",
        "Ya lissafa 3⁴ = 81 don awa 4.",
        "Ya tara awanni zuwa 121, ko ya yi amfani da (3⁵ − 1)/2, kuma ya raba jimlar ci gaba daga adadin awa.",
        "Ya nemo awa 5 a matsayin farkon awa sama da 100 (243) kuma ya bayyana dalilin da yasa 3n da 3⁵ duka kuskure ne ga tambayoyi dabam.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka rubuta a⁵ ÷ a² a matsayin maɗaukaki ɗaya, kuma ka faɗi wane aiki ake yi da maɗaukakin.",
      answer:
        "a³, saboda kwafi biyar na a a raba da kwafi biyu na soke biyu ta bar uku. Ana ɗebe maɗaukakin: 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Menene 7⁰, kuma me yasa ba 0 ba ne?",
      answer:
        "7⁰ = 1. Raba 7ⁿ da 7ⁿ na ba da 7ⁿ⁻ⁿ = 7⁰, kuma lamba da ba sifili ba a raba da kanta 1 ce. Darajar ba 0 ba ce saboda maɗaukaki na ƙidaya kwafi; kwafi sifili na wani abu na bar 1, ba komai ba.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka warware 25¹⁄² da 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, saboda 5² = 25. 8¹⁄³ = ∛8 = 2, saboda 2³ = 8. Lambar ƙasa ta maɗaukakin juzu'i ita ce tushe.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ na nufin kwafi n na a da aka ninka tare. Maɗaukaki na ƙidaya kwafi. Ba mai ninka ba ne, don haka 3⁴ = 81, ba 12 ba.",
    "Ninka maɗaukakin tushe ɗaya na ƙara maɗaukaki. Rabawa na ɗebewa. Maɗaukaki a kan maɗaukaki na ninkawa. Tushen dabam ba za a haɗa su ba.",
    "a⁰ = 1 ga a ≠ 0, saboda aⁿ ÷ aⁿ = 1. Kuma a⁻ⁿ = 1/aⁿ. Don haka maɗaukaki maras kyau na nufin juyawa. Ba yana nufin daraja maras kyau ba.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Lambar ƙasa ita ce tushe. Lambar sama ita ce maɗaukaki. Don haka 27²⁄³ = 9.",
    "Maɗaukaki na shafar tushensa kawai. 2x³ = 2 × x³, yayin da (2x)³ = 8x³. Idan ka yi shakka a kan ka'ida, saka ƙaramin lamba. Sa'an nan ka warware ɓangarorin biyu.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana kuma rubuta kowane maɗaukaki cikin kalmomi a cikin jumlar da ke kewaye (a zuwa maɗaukakin 5, tushen kubu na 27), kuma ana ba da kowane buɗewa a matsayin jerin abubuwan ninkawa, don haka babu amsar da ke dogara da karanta matsayin rubutun sama.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana sanya maɗaukaki da tushe a cikin nassin karatu a girman da ɗalibi ya zaɓa, kuma ana maimaita ka'idodin uku a matsayin jeri bayyananne ba a cikin hoto ko ƙaramin alama kawai ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana faɗin kowace ka'ida a layinta tare da sharadin tushe ɗaya a gefenta, kuma gwajin lambobi hanya ce ta matakai biyu: saka ƙaramin daraja, warware ɓangarorin biyu, kwatanta.",
    },
    {
      need: "motor",
      alternative:
        "Dukan amsoshin ayyuka da jarrabawa ana rubuta su. Ba a buƙatar ja, zane ko zaɓin maɗaukaki a rubutun sama don nuna hanyar.",
    },
    {
      need: "no-audio",
      alternative:
        "Koyarwar darasin tana cikin rubutu gaba ɗaya. Bidiyon shirin na zaɓi ba a buƙatarsa don kowane manufa ba, kuma matsayin rubutunsa ana nuna shi a matsayin ba a sani ba maimakon a ce yana da rubutu.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta don OpenMind.",
      reproduction: "none",
      note:
        "Dukan bayanai, misalai, ayyuka, jarrabawa da kuma aikin jita-jita na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi na lambobi: maɗaukakin cikakke da juzu'i.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
