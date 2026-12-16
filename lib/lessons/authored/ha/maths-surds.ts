import type { AuthoredLesson } from "../../../lesson-contract";

// Surd cikakkiyar tushe ne, ba adadi na kusanci ba. Wannan darasi ya bambanta
// kusancin adadi da ainihin lamba, ya koyar da ka'idar ninka tushe wajen
// sauƙaƙawa, da kuma kawar da surd daga lambar ƙasa ta hanyar surd ko surd masu alaƙa.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: surds, simplifying square roots, adding and multiplying surds, and rationalising denominators",
    level: "Key Stage 4 to GCSE Higher",
    note:
      "An nuna iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE mathematics. Dukkan bayani, misalai, atisaye, awo da kuma aikin auna yanki daidai na asali ne na OpenMind. Ba a sake buga wani rubutu na tsari, littafi ko jarrabawa ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka faɗi abin da surd yake. Ka faɗi dalilin da ya sa cikakken tushe zai iya amfani da shi fiye da adadi na kusanci.",
      evidence:
        "Ɗalibi ya ce √2 lamba ce da ba a iya rubuta ta a matsayin juzu'i ba, 1.414 kusanci ne kawai, kuma ninka 1.414 sau biyu a kansa ba ya ba da 2 daidai.",
    },
    {
      statement:
        "Ka sauƙaƙa tushen murabba'i. Ka fitar da maɓallin murabba'i mafi girma ta amfani da ka'idar ninka tushe.",
      evidence:
        "Ɗalibi ya sauƙaƙa √72 zuwa 6√2 ta rubuta 72 a matsayin 36 × 2 da amfani da √36 = 6, kuma ya sauƙaƙa √50 zuwa 5√2.",
    },
    {
      statement:
        "Ka ƙara ko ninka surd kawai a lokacin da ka'ida ta ba da izini. Ka tattara surd masu kama.",
      evidence:
        "Ɗalibi ya sauƙaƙa √18 + √8 zuwa 5√2, amma ya ƙi √2 + √3 = √5 kuma ya bayyana dalilin da ya sa ba a iya haɗa jimlar.",
    },
    {
      statement:
        "Ka kawar da surd daga lambar ƙasa. Ka yi amfani da surd mai alaƙa idan lambar ƙasa tana da ɓangarori biyu.",
      evidence:
        "Ɗalibi ya nuna 6/√3 = 2√3 da 1/(3 + √2) = (3 − √2)/7, kuma ya nuna ninka da ya sa lambar ƙasa ta zama cikakkiyar lamba.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "Menene ninka lamba sau biyu a kanta? Menene tushen murabba'i na 49?",
        answer:
          "Ninka lamba sau biyu a kanta yana nufin ninka ta da kanta. Bakwai sau biyu a kansa 49 ne. Tushen murabba'i na 49 shi ne 7, domin 7 × 7 = 49. Tushen murabba'i yana tambaya wace lamba aka ninka sau biyu a kanta domin a samu wannan daraja.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "Menene 36 × 2? Me ya sa ya dace a raba 72 zuwa waɗannan maɓallai biyu?",
        answer:
          "36 × 2 = 72. Maɓallin 36 cikakken murabba'i ne. Tushen murabba'insa lamba ce cikakkiya. Raba lamba zuwa maɓallin murabba'i da saura yana sauƙaƙa tushe.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "Menene bambanci tsakanin 2√5 da √10?",
        answer:
          "2√5 yana nufin kwafin tushen murabba'i na biyar guda biyu. √10 shi ne tushen murabba'i na goma. Lambobi ne daban. 2√5 yana kusan 4.47, √10 kuma kusan 3.16. Lambar da ke waje tana ninka surd. Ba a ƙara ta da lambar da ke ciki ba.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani murabba'i yana da yanki na mita murabba'i 2. Gefensa tushen murabba'i na mita 2 ne. Babu wani juzu'i da zai rubuta wannan tsayi daidai. Adadin 1.414 yana ci gaba har abada kuma ba ya maimaitawa. A ce magini ya kusantar da gefen zuwa 1.4. Yankin ya zama mita murabba'i 1.96. Kuskure yana girma idan an ninka irin waɗannan tsawon da yawa. Ka bar gefen a matsayin √2, hanyar zuwa yankin za ta kasance daidai. Surd ita ce lambar da kanta, an rubuta ta domin ta kasance daidai.",
    why:
      "Surds suna bayyana duk lokacin da lissafi ya juya aikin ninka sau biyu. Hakan yana faruwa a ka'idar Pythagoras, tsarin daidaiton murabba'i, trigonometry da kuma yanki daidai. Kusantar da wuri yana mai da wani aiki daidai ya zama ƙaramin kuskure. Yana kuma ɓoye tsarin amsar. Sauƙaƙawa yana sa surds su zama masu kwatantawa. √50 da 5√2 lamba ɗaya ce. Ganin haka yana ba ka damar ƙara ko rage ɓangarori daidai. Waɗannan ka'idoji ba wani aljebra ne daban ba. Suna fitowa daga ninka sau biyu da kuma ka'idar ninka tushe.",
  },

  explanation: [
    {
      heading: "Cikakken tushe lamba ne, ba adadi ba",
      paragraphs: [
        "Tushen murabba'i na lamba shi ne darajar da idan aka ninka ta sau biyu a kanta za a samu wannan lambar. Tara ita ce uku sau biyu a kansa, don haka tushen murabba'i na 9 shi ne 3. Tushen murabba'i na 2 shi ne lambar tabbatacce wadda idan aka ninka ta sau biyu a kanta za a samu 2. Babu wani juzu'i da idan aka ninka shi sau biyu a kansa zai ba da 2 daidai. Irin wannan lamba ana kiranta lamba maras daidaito da juzu'i (irrational). Adadinsa na goma ba ya ƙarewa kuma ba ya maimaitawa. Don haka √2 yana riƙe da cikakkiyar daraja. Cikakkiyar daraja ita ce lambar da kanta, ba kwafinta da aka kusantar ba. Adadin 1.414 yana riƙe da gida huɗu kawai. Wannan kusanci ne. Yana kusa, amma ba lamba ɗaya ba ce. Tushen da aka bar shi a siffar alamar tushe ana kiransa surd. Surd yana riƙe da cikakkiyar daraja.",
        "Ka ninka gefen sau biyu a kansa don ka ga dalilin da ya sa wannan yake da muhimmanci. Gefen √2 yana ba da yanki daidai da 2. Ka kusantar da gefen zuwa 1.414, yankin zai zama 1.999396. Amsar ya kamata ta zama lamba cikakkiya. Yanzu ta ɗan yi ƙasa da haka. Ƙaramin gibi ɗaya na iya girma. Ka ninka tsawon da aka kusantar da yawa, giɓin ma yana ninkawa. Ka riƙe siffar daidai maimakon. Ka kusantar sau ɗaya, a ƙarshe. Sannan kai ne za ka zaɓi inda za a kusantar.",
        "Ana iya sauƙaƙa surd ba tare da kusantar da shi ba. 72 shi ne 36 × 2, kuma √36 shi ne 6. Don haka √72 = 6√2. Darajar ba ta canza ba. Hanya da aka rubuta shi kawai ta canza. Siffar da ta fi sauƙi tana nuna tsarin. Tana kuma sa sauƙin kwatanta surds biyu.",
      ],
    },
    {
      heading: "Ka'idar ninka tushe tana fitar da maɓallin murabba'i",
      paragraphs: [
        "Ka'idar ninka tushe tana cewa √(a × b) = √a × √b. Tana aiki idan a da b sifili ne ko sama da sifili. Wannan ka'ida ba hasashe ba ce. Ka ninka gefen dama sau biyu a kansa don ganinta. √a × √b × √a × √b yana ba da a × b. Ƙangarorin biyu sifili ne ko sama da sifili. Idan murabba'in su ɗaya ne, lambar ma ɗaya ce. Don haka ka'idar gaskiya ce. Haka ne maɓallin murabba'i yake fita daga tushe. Lambar murabba'i, wadda ake kira cikakken murabba'i, lamba ce cikakkiya wadda aka ninka ta da kanta.",
        "Domin √72, ka nemi maɓallin murabba'i mafi girma. Maɓallan lamba lambobi ne cikakkiya waɗanda idan aka ninka su za a samu lambar. 36 da 2 maɓallai ne, kuma 36 murabba'i ne. Don haka √72 = √36 × √2 = 6√2. Zaɓar 9 × 8 yana ba da 3√8. Wannan daidai ne amma bai cika ba, domin 8 yana riƙe da murabba'in 4 har yanzu. Maɓallin murabba'i mafi girma shi ne yake ba da siffar da ta fi sauƙi. Koyaushe ka duba cewa babu maɓallin murabba'i da ya rage a ciki.",
        "Ka'idar tana aiki ta wata hanya kuma, domin ninkawa. √3 × √12 = √36 = 6. √5 × √5 = 5, domin tushen biyu masu daidaito suna yin lambar da kanta. Lambar da ke gaba tana ninkawa da kanta. Lambar da ke gaba ana kiranta lambar ninka (coefficient). 2√3 × 4√5 = 8√15. Lambobin da ke gaba suna ninkawa tare. Lambobin da ke cikin tushe suna ninkawa tare. Ba sa tsallakewa.",
      ],
    },
    {
      heading: "Surd masu kama ne kawai ake iya haɗawa",
      paragraphs: [
        "Tarawa tana aiki kamar tattara ɓangarori masu kama. 3√2 + 4√2 = 7√2, domin akwai kwafin surd ɗaya guda bakwai. √2 + √3 ya bambanta. Tushen biyu lambobi ne daban. Jimlar su ba tushen jimlar ba ce. Ka duba da adadi. √2 + √3 yana kusan 3.146. √5 yana kusan 2.236. Su biyu sun yi nisa da juna, don haka ka'idar ta kasa. Surd masu lamba ɗaya a ƙarƙashin tushe su ne surd masu kama.",
        "Surd biyu da suka bambanta a surance za su iya zama masu kama. √18 = 3√2 da √8 = 2√2. Don haka √18 + √8 = 5√2. Ka sauƙaƙa kowane tushe da farko, kowane lokaci. Surd ɗaya na iya ɓoye a cikin lamba mafi girma. Canjin lambar da ke gaba ba ya canza surd. Lambar da ke ƙarƙashin tushe ne kawai take canzawa.",
        "Ana iya sauƙaƙa √2 + √8, domin ɓangare na biyu yana riƙe da √2. Ba a iya sauƙaƙa √2 + √3 ba. Gwajin shi ne ɓangaren da ke ƙarƙashin tushe, bayan an fitar da kowane maɓallin murabba'i. Idan waɗannan ɓangarorin sun yi daidai, ka tattara lambobin da ke gaba. Idan ba su yi ba, ka bar jimlar yadda take. Jimlar daidai da ba a haɗa ba cikakkiyar amsa ce. Ba kuskure ba ce.",
      ],
    },
    {
      heading: "Kawar da surd daga ƙasa yana riƙe da daraja",
      paragraphs: [
        "An yarda tushe ya kasance a ƙasan juzu'i. Lambar da ke ƙasan juzu'i ana kiranta lambar ƙasa. Irin waɗannan juzu'i suna da wahala a kwatanta su ko a haɗa su. Kawar da surd daga lambar ƙasa shine sake rubuta juzu'in da lamba cikakkiya a ƙasa. Ka ninka sama da ƙasa da abu ɗaya. Wannan ninka da 1 ne, don haka darajar ba ta canzawa. Domin 6/√3, ka ninka duka biyu da √3. Sama zai zama 6√3, ƙasa kuma 3. Amsar ita ce 2√3.",
        "Ƙasa kamar 3 + √2 tana buƙatar wani abin ninka daban. √2 kawai ba zai share ta ba, domin ƙasar jimla ce. Surd mai alaƙa shi ne waɗannan ɓangarori biyu da alamar tsakiya ta juya. A nan shi ne 3 − √2. Ka ninka su biyu: 9 − 2 = 7, lamba cikakkiya. Ƙangarorin tsallakewa suna soke juna. Wannan shi ne bambancin murabba'i biyu. Tsarin shi ne (a + b)(a − b) = a² − b². Ƙangarorin murabba'i biyu suna zama, ƙangarorin tsallakewa kuma suna tafiya. Ka ninka sama da wannan surd mai alaƙa. Don haka 1/(3 + √2) = (3 − √2)/7.",
        "Ka sami surd mai alaƙa ta canza alamar da ke tsakanin ɓangarorin. Kada ka canza alamar dukan ƙasa. Domin 5 − √3, surd mai alaƙa shi ne 5 + √3. Ninkin su 25 − 3 = 22. Alamar da ba daidai ba tana barin surd a ƙasa. Yawancin lokaci tana canza darajar kuma. Ka duba da adadi kafin da bayan. Kawar da surd daidai yana ba da adadi ɗaya, a wata siffa.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Maɓallin murabba'i na iya fita daga tushe. Tushen ninkin abu shi ne ninkin tushen su. Wannan ita ce ka'idar ninka tushe. Maɓallin murabba'i mafi girma shi ne yake ba da surd mafi sauƙi.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "Maɓallin 36 cikakken murabba'i ne. Tushensa lamba cikakkiya ce 6. Maɓallin 2 ba shi da maɓallin murabba'i sai 1. Don haka 6√2 an sauƙaƙa shi gaba ɗaya.",
      figure: {
        spec: {
          kind: "number-line",
          min: 1,
          max: 2,
          marks: [
            { value: 1, label: "1" },
            { value: 1.414, label: "√2" },
            { value: 1.732, label: "√3" },
            { value: 2, label: "2" },
          ],
        },
        caption: "A layin lambobi, √2 ≈ 1.414 da √3 ≈ 1.732; duka biyu suna tsakanin 1 da 2.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Surd masu kama suna haɗuwa ta tattara lambobin da ke gaba. Surd da ba su kama ba suna zama daban. Ka sauƙaƙa da farko, sannan surd ɗaya na iya bayyana.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 cannot be combined",
      caption:
        "Jimlar farko tana da kwafin surd ɗaya guda biyar. Ta biyu tana da surds biyu daban. Jimlar su ba tushen jimlar ba ce.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "Kawar da surd yana ninkawa da wani siffar 1. Idan ƙasa tana da ɓangarori biyu, surd mai alaƙa yana kawar da ƙangarorin tsallakewa.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "Ƙasa ta zama 7, domin ɓangarorin surd sun soke juna. Sama ma ta canza. Darajar juzu'in ba ta canzawa, domin an ninka shi da 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Ninka sau biyu yana kwatanta maganganun surd biyu. Magana ita ce jimla ko ninki ba tare da alamar daidai ba. Maganganu biyu tabbatattu masu murabba'i daban lambobi ne daban.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9.899   ·   (√5)² = 5",
      caption:
        "Murabba'in √2 + √3 ya fi 5 da yawa. Don haka √2 + √3 ba √5 ba ne. Ƙangaren tsallakewa 2√6 shi ne dalilin.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka sauƙaƙa √72.",
      steps: [
        {
          move: "Ka nemi maɓallin murabba'i mafi girma na 72. 36 × 2 = 72, kuma 36 murabba'i ne.",
          why:
            "Maɓallin murabba'i yana mai da wani ɓangare na tushe lamba cikakkiya. Mafi girma shi ne yake ba da amsa mafi sauƙi.",
        },
        {
          move: "Ka yi amfani da ka'idar ninka tushe. √72 = √36 × √2.",
          why:
            "Tushen ninkin abu shi ne ninkin tushen su. Don haka maɓallin murabba'i na iya fita daga tushe.",
        },
        {
          move: "√36 shi ne 6, don haka amsar ita ce 6√2.",
          why:
            "Shida daidai ne. Tushen 2 yana zama, domin 2 ba shi da maɓallin murabba'i.",
        },
        {
          move: "Ka duba cewa 2 ba shi da maɓallin murabba'i sama da 1. Sa'an nan 6√2 an sauƙaƙa shi gaba ɗaya.",
          why:
            "Maɓallin murabba'i da ya rage a ciki zai nufi ƙarin aiki. Dubawa tana nuna siffar ta cika.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Ka sauƙaƙa √18 + √8.",
      steps: [
        {
          move: "Ka sauƙaƙa kowane tushe. √18 = √(9 × 2) = 3√2, kuma √8 = √(4 × 2) = 2√2.",
          why:
            "Sauƙaƙawa da farko tana nuna surd ɗaya. Idan ba haka ba, ɓangarorin biyu suna kama da daban.",
        },
        {
          move: "Ƙangarorin biyu suna riƙe da √2. Ka tattara lambobin da ke gaba: 3 + 2 = 5, don haka jimlar ita ce 5√2.",
          why:
            "Lambar da ke gaba tana ƙidaya kwafin surd ɗaya. Wannan daidai yake da tattara ɓangarori masu kama.",
        },
        {
          move: "Ka duba da adadi: 4.243 + 2.828 = 7.071, kuma 5√2 shi ne 7.071.",
          why:
            "Dubawa da adadi tana nuna siffar da aka haɗa tana da daraja ɗaya da jimlar.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Ka kawar da surd daga lambar ƙasar 1/(3 + √2).",
      steps: [
        {
          move: "Ka ninka sama da ƙasa da surd mai alaƙa, 3 − √2.",
          why:
            "Wannan zaɓin yana sa ɓangarorin surd su soke juna. Ƙasa za ta zama lamba cikakkiya.",
        },
        {
          move: "Ka faɗaɗa ƙasa: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "Bakan biyu bambancin murabba'i biyu ne. Ƙangarorin tsallakewa suna soke juna.",
        },
        {
          move: "Sama ta zama 3 − √2, don haka juzu'in shi ne (3 − √2)/7.",
          why:
            "Sama dole ta sami wannan abin ninka. Hakan yana riƙe darajar a ɗaya.",
        },
        {
          move: "Ka duba: 1/(3 + 1.414) yana kusan 0.2265, kuma (3 − 1.414)/7 yana kusan 0.2265.",
          why:
            "Adadin bai canza ba. Kawar da surd ya canza siffar kawai, ba darajar ba.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Tushen murabba'i na jimla shi ne jimlar tushen murabba'i biyu. Don haka √2 + √3 = √5.",
      whyItFails:
        "Ka ninka ƙangarorin biyu sau biyu a kansu don ganin kuskuren. Murabba'in √5 shi ne 5. Murabba'in √2 + √3 shi ne 5 + 2√6. Wannan kusan 9.899 ne. Ƙangaren tsallakewa ba ya cikin ka'idar da aka ba da ita. Don haka ƙangarorin biyu ba daidai suke ba. Adadi ma suna tabbatarwa: √2 + √3 yana kusan 3.146, √5 kuma kusan 2.236.",
      correction:
        "Ka'idar ninka tushe domin ninkawa ce, ba domin tarawa ba. Ka ƙara surd kawai idan surd masu kama ne. Ka bar jimlolin da ba su kama ba a siffar daidai. Kada ka ƙirƙira haɗaɗɗen tushe.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 yana zama yadda yake; √2 × √3 = √6 domin ka'idar ninka tushe tana aiki",
      },
    },
    {
      id: "m2",
      belief: "Lambar da ke wajen surd tana iya shiga ciki. Sai a ƙara ta da lambar da ke ƙarƙashin tushe.",
      whyItFails:
        "2√5 yana nufin 2 × √5. Ba yana nufin √(5 + 2) ba. Domin matsar da 2 zuwa ciki, sai an ninka shi sau biyu a kansa da farko. 2√5 = √(4 × 5) = √20. Ƙarawa yana ba da √7, wadda ta fi ƙanƙanta. Domin fitar da maɓallin murabba'i, sai a ɗauki tushen murabba'insa. √20 = √(4 × 5) = 2√5. Lambar da ke gaba tana ninkawa. Ninka sau biyu da ɗaukar tushen murabba'i ne kawai suke riƙe darajar.",
      correction:
        "Ka ninka lamba sau biyu a kanta kafin matsar da ita cikin tushe. Ka ɗauki tushen murabba'i domin fitar da maɓallin murabba'i. Ƙarawa, ɗebewa ko raba ta yana canza darajar.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, domin murabba'in 2 shi ne 4 kuma 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Kawar da surd daga lambar ƙasa yana buƙatar surd ɗin ne kawai, ko da ƙasa tana da ɓangarori biyu.",
      whyItFails:
        "Ka ɗauki 3 + √2 ka ninka da √2. Za ka samu 3√2 + 2, kuma surd yana nan har yanzu. Ƙasar jimla ce, don haka abu ɗaya ba zai iya share ta ba. Kana buƙatar surd mai alaƙa, 3 − √2. Sa'an nan ƙangarorin tsallakewa suna soke juna, ta hanyar bambancin murabba'i biyu.",
      correction:
        "Ka yi amfani da surd ɗin kansa domin ƙasa mai ɓangare ɗaya, kamar √3. Ka yi amfani da surd mai alaƙa domin ƙasa mai ɓangarori biyu, kamar 3 + √2. Ka ninka sama da ƙasa da abu ɗaya.",
      contrast: {
        wrong: "1/(3 + √2) ana kawar da surd daga gare ta ta ninka da √2",
        right: "1/(3 + √2) ana kawar da surd daga gare ta ta ninka da (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka sauƙaƙa √50.",
      hint: "Ka nemi maɓallin murabba'i mafi girma na 50. Lambobin murabba'i su ne 1, 4, 9, 16, 25, 36 da 49.",
      answer: "5√2, domin 50 = 25 × 2 kuma √25 = 5.",
      feedback: {
        correct:
          "Ka fitar da maɓallin murabba'i mafi girma ka bar tushen 2 wanda ba a iya sauƙaƙawa, don haka surd ɗin an sauƙaƙa shi gaba ɗaya.",
        incorrect:
          "Maɓallin murabba'i mafi girma na 50 shi ne 25, ba 5 ba. √50 = √25 × √2 = 5√2, kuma 2 ba shi da maɓallin murabba'i da ya rage.",
      },
    },
    {
      id: "p2",
      prompt: "Ka sauƙaƙa √75 + √12.",
      hint: "Ka sauƙaƙa kowane tushe daban. Ka nemi maɓallin murabba'i mafi girma a 75 da 12, sannan ka duba ko surd ɗin da ya rage sun yi daidai.",
      answer: "7√3, domin √75 = 5√3 kuma √12 = 2√3.",
      feedback: {
        correct:
          "Tushen biyu suna ɗauke da √3 bayan sauƙaƙawa, don haka lambobin da ke gaba 5 da 2 suna haɗuwa zuwa 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 kuma √12 = √(4 × 3) = 2√3. Jimlar ita ce 7√3, ba √87 ba; ba kamar ka'idar ninka tushe ba, tarawa ba ta haɗa lambobin da ke ƙarƙashin tushe.",
      },
    },
    {
      id: "p3",
      prompt: "Ka kawar da surd daga 8/√2.",
      hint: "Ka ninka sama da ƙasa da √2. Ƙasa za ta zama 2, sannan ana iya sauƙaƙa juzu'in.",
      answer: "4√2",
      feedback: {
        correct: "Ninka da √2/√2 yana ba da 8√2/2, wanda yake sauƙaƙawa zuwa 4√2.",
        incorrect:
          "Ƙasa ta zama 2, ba 1 ba, don haka ana raba sama 8√2 da 2. Amsar ita ce 4√2, ba 8√2 ko 4 ba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka sauƙaƙa √98.",
      modelAnswer: "7√2",
      marking: [
        "Yana nemo maɓallin murabba'i mafi girma 49 kuma ya rubuta √98 = √49 × √2.",
        "Yana maye gurbin √49 da 7 kuma ya bar √2 a amsar.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya rubuta √2 + √8 = √10. Ka bayyana dalilin da ya sa hakan ba daidai ba ne. Ka ba da jimlar da aka sauƙaƙa daidai. Ka faɗi gwajin da zai kama kuskuren.",
      modelAnswer:
        "Ɗalibin ya ƙara lambobin da ke ƙarƙashin tushe. Amma tushen murabba'i na jimla ba jimlar tushen murabba'i ba ce. Ka sauƙaƙa √8 da farko: √8 = √(4 × 2) = 2√2. Sannan √2 + 2√2 = 3√2. √10 da aka ba da ita tana kusan 3.162. 3√2 tana kusan 4.243. Don haka darajar su ta bambanta. Ka ninka ƙangarorin biyu sau biyu a kansu, ko ka duba da adadi, domin a kama kuskuren. Murabba'in √2 + √8 yana da ƙangaren tsallakewa. √10 ba shi da shi.",
      marking: [
        "Yana faɗin cewa ba a iya ƙara tushe ta hanyar ƙara lambobin da ke cikinsu.",
        "Yana sauƙaƙa √8 zuwa 2√2 kuma ya tattara surd masu kama ya samu 3√2.",
        "Yana amfani da dubawa da adadi ko ninka sau biyu don nuna cewa √10 da 3√2 daban suke.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka kawar da surd daga lambar ƙasar 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Yana ninka sama da ƙasa da √5.",
        "Yana sauƙaƙa 10√5/5 zuwa 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Ka kawar da surd daga lambar ƙasar 5/(2 + √3). Ka nuna surd mai alaƙa. Ka faɗaɗa ƙasa. Ka duba amsar da adadi.",
      modelAnswer:
        "Ka ninka sama da ƙasa da surd mai alaƙa, 2 − √3. Wannan yana ba da 5(2 − √3)/((2 + √3)(2 − √3)). Ƙasa ita ce 4 − 3 = 1. Don haka amsar ita ce 5(2 − √3) = 10 − 5√3. Ka duba da adadi. 5/(2 + 1.732) yana kusan 1.340. 10 − 5(1.732) shi ma yana kusan 1.340. Don haka darajar ba ta canza ba.",
      marking: [
        "Yana zaɓar surd mai alaƙa 2 − √3, ba √3 kawai ba.",
        "Yana faɗaɗa ƙasa a matsayin bambancin murabba'i biyu ya samu 1.",
        "Yana ninka sama da wannan surd mai alaƙa kuma ya faɗi 10 − 5√3.",
        "Yana duba amsar ta lamba ko ta sanya daraja.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani murabba'i mai gefe-gude yana da tsayin gefe √7 + 2 mita da √7 − 2 mita. Ka lissafta yankinsa daidai. Ka nuna cewa amsar lamba cikakkiya ce. Ka bayyana dalilin da ya sa gefen biyu ba za su iya zama lambobi masu daidaito da juzu'i ba tare da ɗaya ba.",
      whyItTransfers:
        "Ɗalibi dole ya ninka surd masu alaƙa guda biyu, ya gane bambancin murabba'i biyu, kuma ya fassara amsar daidai a yanayin auna yanki. Tsayin gefuna a ɗaiɗaikunsu ba a iya rubuta su da juzu'i, amma ninkin su ana iya rubutawa da juzu'i; wannan sifa ce ta surd masu alaƙa ba daidaituwa ba. Aikin yana kuma neman dalili, ba lamba kawai ba.",
      answer:
        "Yanki = (√7 + 2)(√7 − 2) = 7 − 4 = 3 mita murabba'i. Ƙangarorin tsallakewa +2√7 da −2√7 sun soke juna domin bakan biyu surd masu alaƙa ne, suna barin bambancin murabba'i. Yankin da ya zama lamba cikakkiya ba ya mai da kowane gefe ya zama abin rubutawa da juzu'i: √7 ba a iya rubutawa da juzu'i, kuma ƙara ko ɗebewa da 2 ba ya kawar da wannan ɓangaren. Ninkin yana rubutawa da juzu'i domin ɓangarorin da ba a iya rubutawa da juzu'i daidai suke amma a alamun akasin juna.",
      marking: [
        "Yana ninka binomials biyu kuma ya soke ƙangarorin tsallakewa daidai.",
        "Yana samun yankin daidai na mita murabba'i 3.",
        "Yana bayyana cewa kowane gefe yana ɗauke da √7 don haka ba a iya rubutawa da juzu'i, amma ninkin su ana iya rubutawa da juzu'i domin bakan biyu surd masu alaƙa ne.",
        "Yana faɗin amsar da raka'o'in murabba'i.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka sauƙaƙa √45.",
      answer: "3√5, domin 45 = 9 × 5 kuma √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka sauƙaƙa √12 + √27.",
      answer:
        "√12 = 2√3 kuma √27 = 3√3, don haka jimlar ita ce 5√3. Tushen sun zama surd masu kama bayan sauƙaƙawa.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka kawar da surd daga 3/(2 − √3).",
      answer:
        "Ka ninka da (2 + √3)/(2 + √3). Ƙasa ta zama 4 − 3 = 1, don haka amsar ita ce 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "Surd cikakken tushe ne. Adadi kusanci ne kawai, ko da yana da gida da yawa.",
    "Ka sauƙaƙa tushe ta fitar da maɓallin murabba'i mafi girma. √72 = 6√2 kuma √50 = 5√2.",
    "Ka ƙara surd masu kama kawai. Ka sauƙaƙa da farko, kuma kada ka ƙara lambobin da ke ƙarƙashin tushe.",
    "Ka ninka da ka'idar ninka tushe. Lambobin da ke gaba suna zama a waje, tushen kuma a ciki.",
    "Ka kawar da surd daga ƙasa mai ɓangare ɗaya da surd ɗin kansa. Ka kawar da shi daga ƙasa mai ɓangarori biyu da surd mai alaƙa. Duka biyu ninka da 1 ne.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowane surd a matsayin tushen murabba'i na lamba, ana kuma karanta lambar da ke gaba a matsayin mai ninka, don kada a yi kuskuren ɗaukar biyu tushe biyar a matsayin tushen ashirin da biyar.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana shimfiɗa sauƙaƙawa a cikin gajerun layuka uku — maɓalli, raba tushe, lissafta tushen murabba'i — maimakon jerin alamu mai cike da cunkoso.",
    },
    {
      need: "low-vision",
      alternative:
        "Alamar tushe da lambar da ke ƙarƙashinta ana rubuta su da girman rubutun da aka ƙara kamar sauran bayani, kuma ana samun rubutun a matsayin tsarin magana ba a matsayin ƙaramin alama kawai ba.",
    },
    {
      need: "motor",
      alternative:
        "Duk amsoshi ana rubuta su; ba a buƙatar jawo maɓallai daga tushe ko yin sauƙaƙawa ta hanyar motsa abubuwa.",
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
        "Dukkan bayanin koyarwa, misalai, atisaye, awo da kuma aikin murabba'i mai surd masu alaƙa na asali ne na OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE mathematics game da surds.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
