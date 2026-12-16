import type { AuthoredLesson } from "../../../lesson-contract";

// Ninkawa: haɗa ƙungiyoyi daidai gwargwado.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: multiplication and written methods",
    level: "Key Stage 2 to Key Stage 3",
    note: "An daidaita manufar da abin da ake koyarwa a jami'a; ba a kwafi rubutun wata ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ninka lamba mai lambobi biyu da lamba mai lamba ɗaya. Raba ta bisa darajar wuri.",
      evidence:
        "Ɗalibin ya lissafta 23 ninki 4 a matsayin 92 ta wajen yin ashirin huɗu da uku huɗu daban, maimakon ƙirga ashirin da uku sau huɗu.",
    },
    {
      statement: "Ninka lambobi biyu masu lambobi biyu. Fara samfurin ɓangare na biyu gida ɗaya zuwa hagu.",
      evidence:
        "Ɗalibin ya lissafta 23 ninki 14 a matsayin 322 kuma ya bayyana dalilin da ya sa samfurin ɓangare na biyu yake 230 ba 23 ba.",
    },
    {
      statement: "Faɗi lokacin da ninkawa ke sa lamba ta zama ƙarama. Yi hasashen girman samfur kafin ka lissafta shi.",
      evidence:
        "Ɗalibin ya ce ninka da lamba ƙasa da ɗaya yana ɗaukar wani ɓangare na adadin, don haka 0.5 ninki 0.5 shine 0.25 ba 2.5 ba.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "A cikin 23, menene darajar 2?",
        answer: "Ashirin, domin yana cikin gidan goma.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Idan ka motsa lamba gida ɗaya zuwa hagu, me ke faruwa da darajarta?",
        answer: "Tana ninka sau goma, shi ya sa samfurin ɓangare yake motsawa gida ɗaya.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Menene 7 ninki 8, kuma menene 230 da 92?",
        answer:
          "56 da 322. Hanyar tana ɗauka cewa ka san tebirin ninkawa da tarawa a gida, ba tana koyar da su sabo ba. Idan 7 takwas bai tabbata ba, gina shi a matsayin biyar takwas da biyu takwas. Idan 230 da 92 bai tabbata ba, haɗa gidajen goma da na ɗaya farko; dukan hanyoyin biyu suna dawowa ga samfur ɗaya.",
        targets: [],
      },
      {
        id: "d4",
        question: "Menene 20 da 3?",
        answer:
          "23. Rarraba 23 zuwa 20 da 3 shi ne matakin da hanyar ke amfani da shi. Idan hakan bai bayyana ba, nuna shi da goma biyu da uku ɗaya, sannan ka sake haɗa su.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani zaure yana da layuka goma sha huɗu na kujeru ashirin da uku. Babu wanda yake ƙirga kowace kujera. Kujerun sun yi murabba'i mai ɗin dacewa. Kana iya yanke murabba'in zuwa ɓangarorin da suke da sauƙin ƙirgawa. Goma layuka na ashirin da uku, da huɗu layuka na ashirin da uku.",
    why:
      "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado. Hanyoyin rubutu suna yanke murabba'i zuwa ɓangarorin da ka riga ka sani. Shi ya sa darajar wuri take da muhimmanci a nan. Kana iya raba amsar zuwa ɓangaren goma da ɓangaren ɗaya. Sannan ka haɗa ɓangarorin baya. Wannan kuma yana bayyana dalilin da ya sa ninkawa za ta iya sa lamba ta zama ƙarama. Darasin yana buƙatar fasaha biyu na baya: tebirin ninkawa, da tarawa a gida. Tambayoyin farko na uku suna gwada su. Idan ɗaya daga cikinsu ba ya nan, ana nuna hanyar dawowa.",
  },

  explanation: [
    {
      heading: "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado",
      paragraphs: [
        "Ninkawa hanya ce mai sauri ta haɗa ƙungiyoyi daidai gwargwado. Ƙungiyoyi huɗu na uku suna yin goma sha biyu. Kowace ƙungiya tana ɗauke da adadi ɗaya. Maimaita tarawa yana ba da wannan jimlar a nan. Uku da uku da uku da uku suna yin goma sha biyu. Bakwai zai amsa huɗu da uku maimakon. Wannan tambaya ce dabam. Jerin gida (array) wani hoto ne na wannan abu. Ka yi tunanin layuka huɗu da kujeru uku a kowane layi. Samfurin shi ne adadin kujerun duka. A nan samfurin goma sha biyu ne.",
        "Tebirin ninkawa yana adana waɗannan gaskiyar. Sanin cewa shida bakwai suna yin arba'in da biyu yana adana lokaci a gaba. Za ka iya raba lamba, kimantawa da lura da tsari cikin sauri. Ba za ka sake gina kowane samfur daga farko ba. Gaskiyar da ka haddace tana sakin hankalinka don hanyar rubutu. Maɓallan lamba (factors) su ne lambobin da kake ninkawa tare. A cikin huɗu ninki uku, maɓallan su ne huɗu da uku. Juya tsarinsu ba ya canza amsar. Wannan ake kira ka'idar juye-juye (commutative law).",
      ],
    },
    {
      heading: "Raba bisa darajar wuri",
      paragraphs: [
        "Ashirin da uku ninki huɗu yana da wahala da farko. Ashirin da uku ba gaskiyar da tebirin ya haddace ba ce. Don haka raba ta zuwa ashirin da uku. Rarrabawa yana nufin raba bisa darajar wuri. Ƙungiyoyi huɗu na ashirin suna yin tamanin. Ƙungiyoyi huɗu na uku suna yin goma sha biyu. Tamanin da goma sha biyu suna yin casa'in da biyu. Rarrabawar daidai ce domin sassan suna komawa zuwa ashirin da uku. Kowane ɓangare yana samun mai ninka ɗaya, huɗu. Ka'idar rarrabawa (distributive law) tana ba da hujjar wannan mataki.",
        "Hanyar jadawali (grid method) tana zana wannan rarrabuwar a matsayin murabba'i. Ka yi tunanin murabba'in tsayinsa ashirin da uku da faɗinsa huɗu, an yanke shi biyu. Ɗaya daga cikin ɓangarorin ashirin ya faɗa huɗu, yana ɗaukar tamanin. Ɗayan kuma uku ya faɗa huɗu, yana ɗaukar goma sha biyu. Haɗa ɓangarorin biyu zai ba ka casa'in da biyu. Gajeren ninkawa yana rubuta wannan aiki a gida. Idan huɗu uku sun yi goma sha biyu, goma sha biyun ya cika gidan ɗaya. Goma ɗaya suna zama goma ɗaya, don haka ana ɗaukar ɗaya. Sannan ana ƙara wannan goma a gidan goma. Ɗauka yana aiki domin goma ɗaya suna daidai da goma ɗaya. Musanya ne, ba sihiri ba. Hanyar jadawali tana ɗauka cewa kowace lamba tana riƙe darajar wurinta. Wannan ɗauka tana ɗaukar ashirin a matsayin goma biyu, ba kamar lamba biyu kawai ba.",
      ],
    },
    {
      heading: "Samfurin ɓangare na biyu yana motsawa gida ɗaya zuwa hagu",
      paragraphs: [
        "Yanzu ka ninka ashirin da uku da goma sha huɗu. Ka yi tunanin layuka goma sha huɗu na kujeru ashirin da uku. Yanke layukan goma sha huɗu zuwa layuka goma da layuka huɗu. Layuka goma na ashirin da uku suna yin ɗari biyu da talatin. Layuka huɗu suna yin casa'in da biyu, kamar dā. Haɗa sassan: ɗari biyu da talatin da casa'in da biyu suna yin ɗari uku da ashirin da biyu. Waɗannan ɓangarorin biyu su ne samfuran ɓangare. 1 a cikin goma sha huɗu yana da darajar goma, ba ɗaya ba. Shi ya sa samfurin ɓangare na biyu yake motsawa gida ɗaya zuwa hagu. Rubuta ashirin da uku ba tare da motsi ba shi ne kuskuren da aka saba. Yana ɗaukar goma a matsayin ɗaya.",
        "Cikakken jadawali na ashirin da uku da goma sha huɗu yana nuna ɓangarori huɗu. Su ne goma da ashirin, goma da uku, huɗu da ashirin, da huɗu da uku. Darajarsu ita ce ɗari biyu, talatin, tamanin da goma sha biyu. Jimlar kuma ita ce ɗari uku da ashirin da biyu. Tsarin maɓallan ba ya canza samfurin. Takwas ninki biyar yana daidai da biyar ninki takwas, dukkansu arba'in. Samfurin yanki (area model) yana ɗauka cewa ɓangarorin suna riƙe tsayin da ba ya canzawa. Yana kuma ɗauka cewa ɓangarorin sun yi daidai ba gibi ba kuma ba a binne juna ba.",
      ],
    },
    {
      heading: "Yi hasashen girman kafin ka lissafta",
      paragraphs: [
        "Ninkawa ba koyaushe take sa lamba ta zama babba ba. Ninka da lamba ƙasa da ɗaya yana ɗaukar juzu'i na adadin. Rabin rabi shine rubu'i, don haka 0.5 ninki 0.5 shine 0.25. Wannan ya fi 0.5 ninki 2 ƙanƙanta sau huɗu. Hanyar rubutu tana aiki kuma. Ninka lambobi a matsayin cikakkun lambobi, sannan sanya digon goma. Ƙirga wuraren goma a cikin maɓallan biyu don sanya shi. Biyar bisa goma ninki biyar bisa goma yana da wuraren goma biyu a amsarsa. Kimantawa mai sauri yana kama digon da aka sanya a waje mara kyau. Arba'in ninki talatin shine dubu ɗaya da ɗari biyu, don haka amsar mai lambobi huɗu ta dace. Wannan ka'ida tana riƙe da dogon ninkawa na adadi na goma.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Samfur mai lambobi biyu da aka raba bisa darajar wuri. An rubuta ɗaukar (carry).",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "Murabba'in ya rabu zuwa ashirin huɗu da uku huɗu. Goma sha biyun da ya fito daga gidan ɗaya yana yin goma ɗaya. Wannan goman yana shiga gidan goma.",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "3", units: 3 },
            { label: "3", units: 3 },
            { label: "3", units: 3 },
            { label: "3", units: 3 },
          ],
          totalLabel: "12",
        },
        caption: "Sassan huɗu daidai, kowanne yana da 3; jimlar 12.",
      },
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Murabba'i mai faɗin goma sha huɗu da tsayin ashirin da uku. Goma da ɗaya na kowace lamba suna yanka shi zuwa ɓangarori huɗu.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Ɓangarori huɗu, samfuran ɓangare huɗu. Ɓangaren 200 shi ne wanda layin da aka motsa yake wakilta.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Tsalle huɗu na ashirin da uku. Raba su a matsayin tsalle huɗu na ashirin da tsalle huɗu na uku.",
      notation: "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      caption:
        "Tsallan ba tsalle huɗu na 23 da aka zana daidai gwargwado ba ne. Ƙungiyoyi huɗu ɗaya ne, an raba su bisa darajar wuri. Huɗu ashirin sun kai tamanin. Huɗu uku sun ƙara goma sha biyu. Sassan sun sake haɗuwa a casa'in da biyu.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Lissafta 23 ninki 4.",
      steps: [
        {
          move: "Raba 23 zuwa 20 da 3 kafin ka ninka.",
          why:
            "Ashirin da uku ba gaskiyar da ka haddace ba ce. Ashirin da uku kuwa gaskiyar da ka sani ce. Rarrabawar tana mai da samfur mai wahala ɗaya ya zama sauƙi biyu.",
        },
        {
          move: "Ninka kowane ɓangare da 4. Ashirin huɗu suna yin 80. Uku huɗu suna yin 12.",
          why:
            "Ɓangarorin biyu suna samun 4 ɗaya. Tare su ne dukan lambar. Ninka ɓangare ɗaya kawai zai amsa tambaya dabam.",
        },
        {
          move: "Haɗa sassan: 92. Ɗauki goman da ke cikin 12 ka sanya shi a gidan goma.",
          why:
            "Tamanin da goma sha biyu suna yin casa'in da biyu. Goman da ke cikin goma sha biyun shi ne dalilin da hanyar take rubuta ɗauka. Ba ta rubuta goma sha biyu a gidan ɗaya ba.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Lissafta 23 ninki 14.",
      steps: [
        {
          move: "Raba 14 zuwa 10 da 4. Ninka 23 da kowane ɓangare.",
          why:
            "Layuka goma sha huɗu na ashirin da uku su ne layuka goma da layuka huɗu. Rarrabawar tana barin kowane samfur ya zama ƙarami wanda za ka tabbata da shi.",
        },
        {
          move: "Layuka huɗu suna ba da 92. Layuka goma suna ba da 230. Ninka da goma yana motsa kowace lamba gida ɗaya zuwa hagu.",
          why:
            "1 a cikin 14 yana cikin gidan goma. Yana ninka da goma, ba da ɗaya ba. Wannan motsi shi ya sa layi na biyu ya fara gida ɗaya zuwa hagu.",
        },
        {
          move: "Haɗa samfuran ɓangare biyu. 230 da 92 shine 322.",
          why:
            "Sassan biyu su ne ɓangarorin murabba'i ɗaya. Jimlarsu ita ce adadin kujeru. Rubuta 23 maimakon 230 yana ɓatar da ɗari biyu.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Layi na biyu na hanyar rubutu shine samfurin ɗaya da aka sake rubutawa.",
      whyItFails:
        "An ninka layi na biyu da lambar goma. Don haka kowace lamba a cikinsa tana da girma sau goma. Ashirin da uku ninki 1 da ke cikin goma sha huɗu shine ɗari biyu da talatin. Ba ashirin da uku ba ne. Barin motsi yana ɓatar da ɗari biyu. Sannan 23 ninki 14 yana ba da 115, kusan ɓangare na uku na ainihin amsar.",
      correction:
        "Rubuta sifili a gidan ɗaya na layi na biyu. Ko kuma fara shi gida ɗaya zuwa hagu. Faɗi da baki cewa layin yana ƙirga goman. Wurin da aka sanya shi ne lissafin. Ba zaɓin tsari kawai ba.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Ninkawa koyaushe tana sa lamba ta zama babba. Don haka samfurin dole ya fi maɓallan biyu girma.",
      whyItFails:
        "Ninkawa tana ƙara adadi ne kawai idan mai ninkan ya fi ɗaya. Rabin rabi shine rubu'i. Don haka 0.5 ninki 0.5 shine 0.25. Wannan ya fi kowane ɓangare ƙanƙanta. Maɓalli (factor) ɗaya ne daga cikin lambobin da kake ninkawa. Ɗalibin da yake tunanin haka yana karɓar digon da aka sanya a waje mara kyau. 2.5 ya dace da hasashe. 0.25 bai dace ba.",
      correction:
        "Yi hasashen girman kafin ka lissafta. Biyu bisa goma na uku bisa goma dole ya fi uku bisa goma ƙanƙanta. Idan lambobin sun ba da amsa babba, digon yana waje mara kyau. Hasashen zai kama shi.",
      contrast: {
        wrong: "0.5 × 0.5 = 2.5, domin ninkawa tana sa lambobi girma",
        right: "0.5 × 0.5 = 0.25, domin rabin rabi shine rubu'i",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Lissafta 68 ninki 7.",
      hint: "Raba 68 zuwa 60 da 8, sannan ka ninka kowane ɓangare da 7.",
      answer: "476, domin sittin bakwai suna 420 kuma takwas bakwai suna 56",
      feedback: {
        correct: "Raba bisa darajar wuri ya riƙe samfuran biyu cikin tebirin.",
        incorrect: "Sittin bakwai suna yin 420, takwas bakwai suna yin 56; haɗa su zai ba ka 476.",
      },
    },
    {
      id: "p2",
      prompt: "Lissafta 34 × 12. Faɗi dalilin da ya sa layi na biyu ya fara gida ɗaya zuwa hagu.",
      hint: "Goma sha biyu ita ce goma da biyu. Ninka da kowanne ka daidaita sakamakon bisa darajar wuri.",
      answer: "408, domin goma 34 suna 340 kuma biyu 34 suna 68",
      feedback: {
        correct: "Ka sanya samfurin goman a inda darajarsa take.",
        incorrect: "1 a cikin 12 yana da darajar goma, don haka 34 ninki goma shine 340, ba 34 ba.",
      },
    },
    {
      id: "p3",
      prompt: "Ba tare da lissafta ba, yanke shawara ko 0.4 ninki 0.6 ya fi 0.4 ko ya fi ƙasa.",
      hint: "Mai ninkan yana ƙasa da ɗaya, don haka ka tambayi wane ɓangare na 0.4 kake ɗauka.",
      answer: "Ya fi ƙasa, domin shida bisa goma na 0.4 wani ɓangare ne na 0.4",
      feedback: {
        correct: "Hasashen shi ne binciken da yake kama digon da aka sanya a waje mara kyau.",
        incorrect: "Kana ɗaukar shida bisa goma na 0.4, wanda dole ya fi 0.4 kanta ƙanƙanta.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Lissafta 36 ninki 17.",
      modelAnswer: "612",
      marking: [
        "Ya ninka da lambar goma a matsayin goma, yana motsa samfurin gida ɗaya zuwa hagu: goma 36 suna 360, ba 36 ba.",
        "Ya haɗa samfuran ɓangare biyu: 360 da 252 suna 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya lissafta 23 ninki 14 a matsayin 115, ya rubuta 23 sannan 92 a layi na gaba ya haɗa. Bayyana kuskuren ka ba da amsar daidai.",
      modelAnswer:
        "Layi na biyu shine samfurin 23 da 1 da ke cikin 14, kuma wannan 1 yana da darajar goma, don haka layin yakamata ya zama 230 ba 23 ba. Layuka goma sha huɗu na ashirin da uku su ne layuka goma na ashirin da uku da layuka huɗu, wato 230 da 92, suna ba da 322. 115 na ɗalibin jimlar layuka huɗu da layi ɗaya ne, don haka yana ƙirga layuka biyar maimakon goma sha huɗu.",
      marking: [
        "Ya gane cewa 1 a cikin 14 yana ninka a matsayin goma, ba ɗaya ba.",
        "Ya nuna samfurin ɓangare na biyu a matsayin 230, ko kuma ya bayyana motsin gida.",
        "Ya ba da 322 kuma ya danganta shi da ɓangarorin biyu na murabba'in.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Ba tare da lissafta samfurin ba, yanke shawara ko 0.6 ninki 0.8 ya fi 0.6 girma ko ya fi ƙasa. Bayyana shawararka.",
      modelAnswer:
        "Ya fi ƙasa. 0.8 ya ƙasa da ɗaya, don haka ninka da shi yana ɗaukar takwas bisa goma na 0.6 maimakon ƙara masa. Ɓangare na adadi mai kyau ya fi dukan adadin ƙanƙanta, don haka samfurin shine 0.48, ƙasa da 0.6.",
      marking: [
        "Ya ce 0.8 yana ƙasa da ɗaya, don haka aikin yana ɗaukar ɓangare na 0.6.",
        "Ya kammala cewa samfurin ya fi 0.6 ƙanƙanta, ba girma ba.",
        "Ya ba da 0.48 a matsayin darajar da ta dace.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Lissafta 27 ninki 43.",
      modelAnswer: "1161",
      marking: [
        "Ya raba 43 zuwa 40 da 3, yana riƙe darajar goma na 4.",
        "Ya yi amfani da 27 × 40 = 1,080 da 27 × 3 = 81, sannan ya haɗa su ya sami 1,161.",
      ],
      check: { accepted: ["1161", "1,161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani mai shimfiɗa fale yana rufe bene mai faɗin fale goma sha biyu da tsayin fale talatin da huɗu, kuma yana da fale 400 a motarsa. Yi amfani da ninkawa da za ka iya ba da hujja. Yanke shawara ko motar tana ɗauke da isassun fale. Bayyana yadda ka san amsar tana da girman da ya dace.",
      whyItTransfers:
        "Lambobin suna buƙatar hanyar lambobi biyu, tambayar tana neman shawara ba samfur kawai ba, kuma ɗalibin dole ya ba da hujjar girman amsar a yanayin da kuskure yake da kuɗi.",
      answer:
        "Bene yana buƙatar fale 408, domin goma 34 suna 340 kuma biyu 34 suna 68. Motar tana ɗauke da 400, don haka ya rage mata takwas; kimantawa ta kusan 400 tana tabbatar da girman.",
      marking: [
        "Ya ninka 34 da 12, yana raba 12 zuwa goma da biyu.",
        "Ya ba da 408 kuma ya kwatanta shi da 400.",
        "Ya faɗi shawarar cewa motar ba ta isa ba, daidai da samfurin.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Lissafta 46 ninki 3.",
      answer: "138, domin arba'in uku suna 120 kuma shida uku suna 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ba tare da lissafta ba, 0.7 ninki 0.8 ya fi 0.7 ko ya fi ƙasa?",
      answer: "Ya fi ƙasa, domin takwas bisa goma na 0.7 wani ɓangare ne na shi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Murabba'i mai faɗin fale 18 da tsayin fale 24. Lissafta yankinsa ka bayyana samfuran ɓangare biyu.",
      answer:
        "Fale 432. Raba 24 zuwa 20 da 4: 18 ninki 20 shine 360, kuma 18 ninki 4 shine 72; samfuran ɓangare biyu suna haɗuwa zuwa 432.",
      when: "month-later",
    },
  ],

  summary: [
    "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado. Murabba'i shi ne hotonta na halitta.",
    "Raba lamba bisa darajar wuri yana mai da samfur mai wahala ɗaya ya zama sauƙi biyu.",
    "Lambar goma tana ƙirga goman. Don haka samfurinta na ɓangare yana motsawa gida ɗaya zuwa hagu.",
    "Ninka da lamba ƙasa da ɗaya yana ɗaukar ɓangare. Don haka samfurin ya fi ƙanƙanta.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana sanar da kowane samfurin ɓangare tare da mai ninkan da ya samar da shi, domin a bayyana motsin gida maimakon a gan shi kawai.",
    },
    {
      need: "dyslexia",
      alternative:
        "An yi wa samfurin yanki lakabi da dukkan samfuran ɓangare huɗu, kuma hanyar rubutu tana gefensa da lakabi masu dacewa.",
    },
    {
      need: "motor",
      alternative:
        "Ana iya shigar da samfuran ɓangare ɗaya a kowane layi, shafin kuma yana daidaita gida, don kuskuren tazara ba zai ɓata hanyar ba.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Duk bayanai, misalai, horo da jarrabawa a wannan darasi na OpenMind ne.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar abin da za a koyar bisa abin da aka buga na GCSE mathematics subject content for number.",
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
