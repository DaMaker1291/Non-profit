import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 49 — Hausa draft of percentages.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "percentages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: percentages, percentage change and reverse percentages",
    level: "Key Stage 2 to Key Stage 4",
    note: "An tsara manufar bisa ga abin da aka wallafa a cikin kayan karatu; ba a rubuta wani yanki na ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka mai da juzu'i, adadi na goma da kashi cikin ɗari zuwa juna. Ka faɗi dalilin da ya sa kashi rabo ne na ɗari ɗaya.",
      evidence:
        "Ɗalibin ya bayyana cewa 85% da 0.85 da 85/100 darajar ɗaya ce da aka rubuta hanyoyi uku, kuma ya ce lambar ƙasa an daidaita ta a 100 don a kwatanta adadi biyu.",
    },
    {
      statement: "Ka nemo kashi na adadi. Yi amfani da sassan kashi goma ko mai ninka ɗaya.",
      evidence:
        "Ɗalibin ya lissafa kashi 15 na 40 a matsayin 6, ko ta haɗa kashi 10 da kashi 5 na 40 ko ta ninka 40 da 0.15, kuma zai iya duba amsar da kusan kashi goma.",
    },
    {
      statement:
        "Ka yi amfani da mai ninka don yin canjin kashi, da kuma juyar da shi. Ka faɗi dalilin da ya sa ƙaruwa da raguwa daidai ba sa warwarewa.",
      evidence:
        "Ɗalibin ya nemo asalin farashi daga £48 bayan rangwame kashi 20 a matsayin £60 ta raba da 0.8, kuma ya ce ƙaruwa kashi 20 sai raguwa kashi 20 yana ninka da 1.2 da 0.8 don ba da 0.96 na farkon.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "Me 4 a cikin kashi uku cikin huɗu yake gaya maka?",
        answer: "Cewa an raba gaba ɗaya zuwa sassa huɗu daidai kuma kowane sashe kashi ɗaya cikin huɗu ne.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Ka rubuta 0.25 a matsayin juzu'i a siffarsa mafi sauƙi.",
        answer: "Kashi ɗaya cikin huɗu, domin kashi 25 cikin ɗari yana sauƙaƙewa zuwa kashi ɗaya cikin huɗu.",
        targets: ["decimals"],
      },
    ],
  },

  introduction: {
    hook:
      "Shaguna biyu duka suna cewa rangwame kashi 15. Ɗaya yana cire shi daga kaya na £40. Ɗayan kuma daga kaya na £400. Kashin ɗaya ne. Ajiyar kuɗin ba ɗaya ba ce. Kashi ba adadi ba ne. Rabo ne na gaba ɗaya, ana ƙidaya shi cikin ɗari.",
    why:
      "Shi ya sa kashi yake da amfani. Rabin ƙaramin aji da rabin babban aji lambobi daban ne. Rabo ɗaya ne. Don kwatanta rabo, ana buƙatar raka'a ɗaya ta kowa. Kashi shi ne wannan raka'a: kashi ɗaya cikin ɗari na gaba ɗaya. Ka karanta shi a matsayin rabo, ba a matsayin lamba keɓe ba. Sa'an nan ayyuka uku sun zama ƙwarewa ɗaya. Mai da siffofi, nemo kashi da amfani da canji duk suna amfani da mai ninka.",
  },

  explanation: [
    {
      heading: "Kashi rabo ne da ake ƙidaya shi cikin ɗari",
      paragraphs: [
        "Kalmomin 'cikin ɗari' (per cent) suna nufin cikin ɗari ɗaya. Kashi yana rubuta rabo da lambar ƙasa da aka daidaita a ɗari ɗaya. Don haka 15% yana ambaton kashi goma sha biyar cikin ɗari na gaba ɗaya. Yana daidai da juzu'i 15/100 da adadi na goma 0.15. Hanyoyi uku na rubuta daraja har yanzu daraja ɗaya ce. Domin lambar ƙasa ba ta motsawa, kashi biyu suna kwatantawa daidai. Rangwame da sakamakon jarrabawa duk suna ƙidaya ɗari na gaban su. Ɗari ita ce raka'a ta kowa da ke sa kwatancen ya zama daidai. Juzu'ai biyu masu lambar ƙasa daban suna da wahalar kwatantawa. Rubuta duka a kan 100 yana sa su tsaya a matsayi ɗaya.",
        "Rabo na iya kuma zama ya fi gaba ɗaya girma. Farashi na iya ƙaruwa da 120%, wanda shi ne sau 1.2 na tsohon farashi. Rabon aji ba zai iya wuce 100% ba, ko da yake. Kashi da ya fi ƙasa da 1 ƙanƙanta ne, ba sifili ba. Rabin kashi ɗaya na 400 2 ne, domin 0.005 × 400 = 2. Juzu'ai suna canzawa zuwa kashi haka. Ka daidaita juzu'in don lambar ƙasarsa ta zama 100, ko ninka da 100. Kashi uku cikin huɗu kashi 75 cikin ɗari ne, don haka 75% ne. Sakamakon jarrabawa 80% yana nufin maki 80 cikin kowane maki 100 da za a iya samu. Ka tuna cewa kashi kullum yana aiki a kan gaban sa na kansa. Rabo ɗaya na gaba biyu daban yana ba da adadi biyu daban.",
      ],
    },
    {
      heading: "Kashi na adadi ninkawa ne",
      paragraphs: [
        "Don nemo kashi na adadi, ka mai da kashi zuwa adadi na goma ka ninka. Kashi goma sha biyar na arba'in 40 × 0.15 ne, wanda yake ba da 6. Raba kashin yana aiki kuma, kuma ba ya buƙatar ƙirgawa. Kashi goma na arba'in 4 ne. Sashen 5% rabin 4 ne, don haka 2. Haɗa 4 da 2 don samun 6. Rabawar tana aiki domin 15% kashi 10 ne da kashi 5. Wannan rabawar tana ɗaukar cewa sassan suna haɗuwa zuwa cikakken kashi. Mai ninka 0.15 kashi goma sha biyar cikin ɗari ne, don haka yana yin aiki ɗaya.",
        "Sashen kashi goma yana ba da duban girma cikin sauri. Kashi goma kashi ɗaya cikin goma na adadin. Don haka kashi 15 na 40 dole ya ɗan fi 4. Shida yana wuce wannan duban, 60 kuma ya gaza. Duban yana kuma nuna dalilin da ya sa kashi biyu na iya yaudara. Kashi goma sha biyar na babban adadi na iya doke kashi 40 na ƙaramin adadi. Ka kimu lambobin da farko, sa'an nan ka duba amsar daidai tana kama da ta dace. Ninkawar ita ce take yanke kwatancin. Kwatanta masu ninkawa maimakon kashi biyu, kuma sakamakon mafi girma zai bayyana.",
      ],
    },
    {
      heading: "Canji mai ninka ne, don haka ka juyar da shi da rabawa",
      paragraphs: [
        "Ƙaruwa kashi ashirin tana ninka da 1.2. Raguwa kashi ashirin tana ninka da 0.8. Canje-canje biyu a jere ninkawa biyu ne, kuma kana ninka su. Ƙaruwa sai raguwa daidai tana ba da 1.2 × 0.8 = 0.96. Adadin ƙarshe kashi casa'in da shida cikin ɗari ne na farkon, ba farkon kansa ba. Gwada fam arba'in. Yana ƙaruwa zuwa £48, sa'an nan ya ragu zuwa £38.40. Ninka mai ninka biyu yana ɗaukar cewa kowane kashi yana aiki a kan sabon adadi. Kashin na biyu yana aiki a kan farashin da ya riga ya ƙaru. Don haka canje-canjen biyu ba sa warwarewa. Tambayoyin riba da haraji suna amfani da tunanin mai ninka ɗaya.",
        "Tambayoyin juyar da kashi suna tafiyar da canjin a baya. Wannan yana ɗaukar cewa rangwamen an lissafa shi daga farashin kafin a yi amfani da shi. Wata riga tana tsada £48 bayan rangwame kashi ashirin. £48 kashi tamanin ne na farashin kafin sayarwa. Don haka ka raba £48 da 0.8, wanda yake ba da £60. Ƙara kashi ashirin a kan £48 kuskure ne da kowa ke yi. Yana ba da £57.60, kuma rangwame kashi ashirin a kansa £46.08 ne. Ka riƙe mai ninka ka raba da shi don komawa baya. Sa'an nan ka ninka da 1.2 don ƙara kashi ashirin a kansa kuma.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "Grid ɗin yana nuna 15% na 40=6. Kashi 15 cikin ɗari na 40 yana nufin ɗaukar 15 cikin 100 na 40, kuma kowane ɗari yana darajar 0.4.",
      notation: "15% na 40 = 6",
      caption:
        "Murabba'ai goma sha biyar cikin ɗari kashi goma sha biyar cikin ɗari ne. Idan aka yi amfani da shi a kan arba'in, kowane murabba'i darajarsa 0.4 ce. Goma sha biyar daga cikinsu suna yin 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15% na 40" }],
        },
        caption:
          "Shida kashi goma sha biyar cikin ɗari ne na hanyar daga 0 zuwa 40. Don haka 6 kashi 15 ne na 40. Alamomin suna raba gaba ɗaya zuwa sassa huɗu na goma. Shida yana tsakanin 0 da 10, ɗan fi rabin hanya. Jadawalin murabba'i na ɗari yana yin inuwa irin wannan rabon.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Ka'idar tana nuna 15% na 40=10%+5%=4+2=6. Raba kashi zuwa sassa masu sauƙi yana ba da amsa ba tare da kalkuleta ba.",
      notation: "15% na 40 = 10% + 5% = 4 + 2 = 6",
      caption:
        "Kashi goma kashi ɗaya cikin goma na adadin. Kashi biyar rabin wannan. Hanyar rabawa da mai ninka 0.15 suna daidaitawa.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Ka'idar tana cewa 40×1.2×0.8=38.40. Ƙaruwa da raguwa daidai gwargwado su ne sau biyu daban; ninka su yana nuna ba sa warwarewa.",
      notation: "40 × 1.2 × 0.8 = 38.40",
      caption:
        "Mai ninka na biyu yana aiki a kan farashin da ya ƙaru, ba a kan farkon ba. Tare suna ba da 0.96 na farkon, ba 1 ba.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka lissafa kashi 15 na 40.",
      steps: [
        {
          move: "Ka karanta kashi a matsayin rabo. 15% kashi goma sha biyar cikin ɗari ne, ko 0.15.",
          why:
            "Kashi juzu'i ne. Lambar ƙasarsa an daidaita ta a 100. Ka raba da 100 don rubuta adadi na goma.",
        },
        {
          move: "Ka ninka adadin da wannan rabon. 40 × 0.15 = 6.",
          why:
            "Kashi na adadi shi ne wannan rabon nasa. Aikin ninkawa ne, ba ƙa'ida dabam ba.",
        },
        {
          move: "Ka duba da hanyar rabawa. Kashi 10 na 40 4 ne. Kashi 5 kuma 2 ne. Don haka 4 + 2 = 6.",
          why:
            "Hanyoyi biyu suna daidaitawa. Amsar kuma tana kusa da kashi ɗaya cikin goma na kowane kashi goma. Hakan yana sa ta zama abin amincewa.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "Wata riga tana tsada £48 bayan rangwame kashi 20. Ka lissafa farashinta kafin rangwamen.",
      steps: [
        {
          move: "Ka ambaci abin da £48 yake. Bayan rangwame kashi 20, kashi 80 ne na asalin farashi.",
          why:
            "Rangwame kashi ashirin yana barin kashi tamanin. Don haka farashin da aka rubuta rabo ne na asalin, ba asalin kansa ba.",
        },
        {
          move: "Ka rubuta alaƙar a matsayin mai ninka. Asali × 0.8 = 48.",
          why:
            "Raguwar kashi ninkawa ɗaya ce. Wannan yana sa alaƙar ta juya baya ta rabawa.",
        },
        {
          move: "Ka raba don juya ta baya. 48 ÷ 0.8 = 60. Ka duba cewa 60 × 0.8 = 48.",
          why:
            "Rabawa da mai ninka yana dawo da adadin da rangwamen ya fara daga gare shi. Duban yana tabbatar da farashin £60.",
        },
      ],
      answer: "£60",
    },
    {
      id: "w3",
      prompt: "Ka rubuta 85% a matsayin adadi na goma. Ka rubuta shi a matsayin juzu'i a siffarsa mafi sauƙi. Ka bayyana dalilin da ya sa dukan sunayen uku suna bayyana adadi ɗaya.",
      steps: [
        {
          move: "Ka rubuta kashi a kan ɗari ɗaya. 85% = 85/100.",
          why:
            "Cikin ɗari yana nufin a kan ɗari. Lambar ƙasa 100 ce kafin kowane sauƙaƙawa.",
        },
        {
          move: "Ka raba da 100 don rubuta adadi na goma. 85/100 = 0.85.",
          why:
            "Rabawa da 100 yana motsa kowace lamba ginshiƙi biyu zuwa dama. Guda 85 suna zama goma 8 da ɗari 5.",
        },
        {
          move: "Ka sauƙaƙe ta raba sama da ƙasa da 5. 85/100 = 17/20.",
          why:
            "Darajar ba ta canzawa. An raba adadi da girman ɓangare duka biyu da 5. 17/20 rabo ɗaya ne da manyan ɓangarori.",
        },
      ],
      answer: "85% = 0.85 = 17/20",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Don nemo farashin kafin rangwame kashi 20, ka ƙara kashi 20 na farashin da aka rage. Sa'an nan £48 yana zama £57.60.",
      whyItFails:
        "Kashi ashirin na farashin da aka rage ya fito ne daga ƙaramin adadi. Ƙara shi ba zai dawo da asalin ba. Rangwamen ya fito daga asalin. £48 kashi tamanin ne na wancan asalin. Ƙara kashi ɗaya cikin biyar na £48 yana ba da farashin da zai rage zuwa £46.08, ba £48 ba. An yi amfani da kashin a kan gaban da ba daidai ba.",
      correction:
        "Ka yanke shawara wane adadi ne gaba ɗaya. Sa'an nan ka zaɓi aikin. Tafiya gaba tana ninka da mai ninka. Tafiya baya tana raba da mai ninka ɗaya. £48 ÷ 0.8 = £60.",
      contrast: {
        wrong: "48 + kashi 20 na 48 = £57.60",
        right: "48 ÷ 0.8 = £60, domin £48 kashi 80 ne na asalin",
      },
    },
    {
      id: "m2",
      belief: "Ƙaruwa kashi 20 sai raguwa kashi 20 tana dawo da farashi zuwa inda ya fara.",
      whyItFails:
        "Kashi biyu suna fitowa daga adadi daban. Ƙaruwar kashi ashirin ce na asalin. Raguwar kashi ashirin ce na farashin da ya ƙaru. Wannan farashin ya fi girma, don haka raguwar tana cire fiye da abin da ƙaruwar ta ƙara. A matsayin masu ninka, 1.2 × 0.8 = 0.96. Wannan yana barin kashi casa'in da shida na farkon. £40 yana zama £48, sa'an nan £38.40.",
      correction:
        "Ka ninka masu ninkawa. Kada ka ƙara ko ka debe kashi. Jodi ne kawai da sakamakon ninkawarsa 1 zai dawo da farkon. 1.2 × 0.8 0.96 ne.",
      contrast: {
        wrong: "40 → +20% → 48 → −20% → 40",
        right: "40 × 1.2 × 0.8 = 38.40, domin raguwar ana cirewa daga £48",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka lissafa kashi 30 na 80.",
      hint: "Kashi talatin guda uku ne na kashi goma, kashi goma kuma kashi ɗaya cikin goma ne.",
      answer: "24, domin kashi ɗaya cikin goma na 80 8 ne kuma uku daga cikinsu suna yin 24",
      feedback: {
        correct: "An gina kashin daga goma, wanda ba ya buƙatar ƙirgawa kuma yana da sauƙin duba.",
        incorrect:
          "Kashi goma na 80 8 ne, kashi talatin kuma uku ne daga cikinsu, don haka amsar ashirin da huɗu ce.",
      },
    },
    {
      id: "p2",
      prompt: "Ka ƙara 250 da kashi 12.",
      hint: "Ƙaruwa tana riƙe gaba ɗaya kuma tana ƙara rabon, don haka mai ninka ya fi ɗaya.",
      answer: "280, domin 250 × 1.12 = 280",
      feedback: {
        correct: "An rubuta ƙaruwar a matsayin mai ninka da ya fi ɗaya, don haka an riƙe adadin asali.",
        incorrect:
          "Kashi goma sha biyu na 250 30 ne, kuma ƙara shi a kan 250 yana ba da 280; mai ninka 1.12 yana yin matakan biyu a lokaci ɗaya.",
      },
    },
    {
      id: "p3",
      prompt: "Bayan rangwame kashi 25, wata jaket tana tsada £36. Ka lissafa farashinta kafin rangwamen.",
      hint: "Ka yanke shawarar wane rabo a cikin asalin £36 yake wakilta kafin ka raba.",
      answer: "£48, domin £36 kashi 75 ne na asalin kuma 36 ÷ 0.75 = 48",
      feedback: {
        correct: "An ɗauki farashin da aka rage a matsayin rabo na asalin, don haka rabawa ta juya canjin baya.",
        incorrect:
          "Rangwame kashi ɗaya cikin huɗu yana barin kashi uku cikin huɗu, don haka £36 kashi saba'in da biyar cikin ɗari ne na asalin kuma 36 a raba da 0.75 48 ne.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka lissafa kashi 18 na 50.",
      modelAnswer: "9",
      marking: [
        "Yana ninka da 0.18 ko yana gina adadin daga kashi 10 da kashi 8 maimakon ƙara kashin a kan adadin.",
        "Yana ba da sakamako a matsayin 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya ce kaya na £40 da aka ƙara kashi 20 sannan aka rage kashi 20 ya koma £40. Ka bayyana abin da yake faruwa a zahiri, da dalilin da ya sa kashi biyun ba sa warwarewa.",
      modelAnswer:
        "Ƙaruwar tana kai farashin zuwa £48, domin 40 × 1.2 = 48. Raguwar kashi ashirin ce na £48, ba na £40 ba, don haka tana cire £9.60 kuma tana barin £38.40. A matsayin masu ninka, canje-canjen biyu 1.2 da 0.8 ne, wanda sakamakon ninkawarsu 0.96: kashi casa'in da shida na farashin farawa, ba ɗari ba. Kashin biyu daidai suke amma ana ɗaukar su daga gaba daban, shi ya sa sakamakon ninkawarsu kaɗai zai iya gaya maka sakamakon.",
      marking: [
        "Yana ba da £38.40 da tsaka-tsakin £48.",
        "Yana faɗin cewa raguwar ana cirewa daga farashin da ya ƙaru.",
        "Yana amfani da masu ninka 1.2 da 0.8 da sakamakon ninkawarsu 0.96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Ka rubuta 85% a matsayin adadi na goma da kuma juzu'i a siffarsa mafi sauƙi. Ka bayyana dalilin da ya sa siffofin uku daraja ɗaya suke.",
      modelAnswer:
        "85% = 85/100 = 0.85 = 17/20. Siffar kashi tana ƙidaya ɗari, adadi na goma yana rubuta ɗari ɗin nan a cikin darajar wuri, 17/20 kuma rabo ɗaya ne da adadi da girman ɓangare duka an raba su da biyar. Babu ɗaya daga cikin ukun da ke canza adadin.",
      marking: [
        "Yana ba da 0.85.",
        "Yana sauƙaƙe 85/100 zuwa 17/20 ta raba sassan biyu da 5.",
        "Yana bayyana cewa siffofin sun bambanta a rubutu, ba a daraja ba.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Bayan rangwame kashi 15, keke tana tsada £68. Ka lissafa farashinta kafin rangwamen.",
      modelAnswer: "£80",
      marking: [
        "Yana gane £68 a matsayin kashi 85 na asalin, ba 100% a debe £68 ba.",
        "Yana raba da 0.85: 68 ÷ 0.85 = 80.",
        "Yana duba cewa 80 × 0.85 = 68.",
      ],
      check: { accepted: ["80", "£80", "80 pounds"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Shago A yana ba da rangwame kashi 15 sa'an nan kuma ƙarin rangwame kashi 10 na farashin da ya rage. Shago B yana ba da rangwame ɗaya na kashi 25. Wani ɗalibi ya ce shagunan biyu daidai suke domin 15 + 10 = 25. Ka yanke shawarar wanne ya fi arha ka bayyana, da amfani da masu ninka.",
      whyItTransfers:
        "Dole ɗalibi ya gane cewa rangwame masu zuwa suna ninkawa maimakon haɗuwa, sa'an nan ya kwatanta masu ninka gaba ɗaya biyu a kan farashin da ba a ambata sunansa ba. Babu abin da lissafin yake nuna ko an yi karatun daidai, wanda shi ne yake sa ya zama aikin transfer.",
      answer:
        "Shago B ya fi arha. Shago A yana ninka da 0.85 sa'an nan 0.9, yana ba da 0.765, wanda shi ne rangwame kashi 23.5; Shago B yana ninka da 0.75, rangwame kashi 25. Rangwamen na biyu a Shago A ana cirewa daga farashin da aka riga aka rage, don haka kashi goma yana cire ƙasa da kashi goma na asalin, kuma ba za a iya haɗa raguwar biyu ba.",
      marking: [
        "Yana ninka rangwame masu zuwa, 0.85 × 0.9 = 0.765.",
        "Yana kwatanta 0.765 da 0.75 kuma yana ambaton Shago B a matsayin mafi arha.",
        "Yana bayyana cewa rangwamen na biyu yana aiki a kan ƙaramin adadi, don haka kashin canji ba sa haɗuwa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka rubuta 45% a matsayin adadi na goma da kuma juzu'i a siffarsa mafi sauƙi.",
      answer: "0.45 da kashi tara cikin ashirin, domin kashi 45 cikin ɗari yana sauƙaƙewa da biyar.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka lissafa kashi 12.5 na 80.",
      answer: "10, domin 12.5% kashi ɗaya cikin takwas ne kuma kashi ɗaya cikin takwas na 80 10 ne.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka ƙara 80 da kashi 15, ka kuma bayyana mai ninkar da ka yi amfani da shi.",
      answer:
        "92. Ƙaruwar kashi 15 tana barin kashi 115 na asalin, don haka mai ninka 1.15 ne; 80 sau 1.15 92 ne. Ƙara kashi 15 na 80, wanda shi ne 12, yana ba da sakamako ɗaya.",
      when: "month-later",
    },
  ],

  summary: [
    "Kashi rabo ne. Girman ɓangarensa an daidaita shi a kashi ɗaya cikin ɗari na gaba ɗaya. Lambar ƙasa kullum 100 ce.",
    "Kashi na adadi ninkawa ne da wannan rabon. Sassan kashi goma suna ba da dubawa ba tare da ƙirgawa ba.",
    "Canjin kashi mai ninka ne. 1.2 domin ƙaruwa kashi 20. 0.8 domin raguwa kashi 20.",
    "Don juya canji baya, ka raba da mai ninka. Canje-canje masu zuwa suna ninkawa. Ba sa haɗuwa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowane kashi a matsayin rabo na gaba ɗaya da aka ambata sunansa, don haka ana jin adadin da gaba tare maimakon lamba mara suna da alama a bayanta.",
    },
    {
      need: "dyslexia",
      alternative:
        "Mai ninka na kowane canji ana rubuta shi a layinsa kafin lissafin, don haka kashi da ninkawa ba sa cunkushewa a jawabi ɗaya.",
    },
    {
      need: "motor",
      alternative:
        "Ana shigar da amsar a matsayin daraja ɗaya tare da raka'o'in da aka riga aka bayar, don haka ba a buƙatar buga alamar kuɗi ko alamar kashi ba.",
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
