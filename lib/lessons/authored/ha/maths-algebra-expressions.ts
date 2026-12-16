import type { AuthoredLesson } from "../../../lesson-contract";

// Algebraic expressions — Hausa draft. Notation, figure geometry and accepted
// answers stay as authored in English.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expressions",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: notation, collecting like terms and expanding brackets",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi. Ba a buga nassin ka'ida ko littafin karatu ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka karanta 5x a matsayin adadin kwafin x. Ka bayyana bambancin da ke tsakanin 5x, 5 + x da x sau x.",
      evidence:
        "Ga x = 4, ɗalibi ya warware 5x a matsayin 20, ya bambanta shi da 5 + x = 9, kuma ya bayyana cewa x a ninka da x shi ne x² ba 2x ba.",
    },
    {
      statement:
        "Ka sauƙaƙa magana ta hanyar tara ɓangarorin da ke da harafi ɗaya. Ka faɗi dalilin da yasa ba za a haɗa ɓangarori dabam ba.",
      evidence:
        "Ɗalibi ya sauƙaƙa 7x + 4 − 3x + 9 zuwa 4x + 13, ya raba ɓangarorin x daga lambobi maras canji, kuma ya ƙi 3x + 2y = 5xy ta hanyar saka lamba.",
    },
    {
      statement:
        "Ka faɗaɗa baka ɗaya ta hanyar ninka kowane ɓangare da ke cikinta. Ka gwada amsar da wata daraja.",
      evidence:
        "Ɗalibi ya faɗaɗa 3(x + 4) zuwa 3x + 12, ya bayyana dalilin da yasa 3x + 4 ya yi ƙanƙanta, kuma ya gwada siffofin biyu a x = 2 ya sami 18 daga kowanne.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Ka warware 3 + 4 × 2.",
        answer:
          "11. Ninkawar ta ba da adadi ɗaya na takwas. An ƙara uku a kansa. Yin aiki daga hagu zuwa dama zai ba da 14 a kuskure.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Ka warware (3 + 4) × 2.",
        answer:
          "14. Baka ta sa bakwai ya zama adadin da ake ninkawa sau biyu. Wannan haɗi ne dabam daga gwajin farko.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Wata makaranta tana ajiye alkalan allonta a cikin kwalaye iri ɗaya. Kowane akwati yana ɗauke da adadin alkalan da ba a sani ba, amma adadinsu ɗaya ne a kowane akwati. A kan shirayi akwai kwalaye uku da alkalu huɗu a kwance. Kana iya rubuta jimlar a matsayin 3x + 4. Wannan ya fi zana kowane akwati guntu. Yana da amfani ne kawai idan har yanzu kana iya amsa tambayoyi. Alkalu nawa ne suke akwai idan akwati yana ɗaukar shida? Me zai faru idan wani malami ya ƙara wasu akwatuna biyu? Maganar bayani ce gajera game da adadi. Ba lambar sirri ba ce da za a haddace.",
    why:
      "Aljebra na farawa ne lokacin da ba a san lamba ba tukuna. Har yanzu dole ka ƙidaya ta, ka haɗa ta, ka kwatanta ta. Harafi suna ne na wannan lambar. Lambar da ke gaban harafin na faɗin kwafi nawa kake da su. Tambaya ɗaya na iya ba da harafin daraja dabam. A cikin magana ɗaya, harafin yana tsaye ne don daraja ɗaya. Matakai uku na biyo wannan tunani. Ka tara ɓangarorin da suke bayyana iri ɗaya. Ka faɗaɗa baka da ke ninka dukan adadi. Ka saka daraja don gwada cewa maganar har yanzu tana nufin abu ɗaya.",
  },

  explanation: [
    {
      heading: "Harafi lamba ce mai suna",
      paragraphs: [
        "A cikin 5x, ana kiran 5 coefficient. x shi ne abin da ba a sani ba. Maganar tana nufin kwafi biyar na x da aka haɗa tare. Idan x shi ne 4, darajar ita ce 20. Ba yana nufin biyar sai huɗu ba. Haka kuma ba yana nufin biyar da huɗu ba. Coefficient na gaya maka kwafi nawa kake da su na abin da ba a sani ba. Harafin na gaya maka wane abin da ba a sani ba ake ƙidayawa. Don haka 5x da 5 + x maganganu ne dabam. Suna ɗauke da alamomi biyu ɗaya, amma ba adadi ɗaya suke ɗauka ba.",
        "Harafi na iya zama mai canji. Mai canji lamba ce da take canzawa daga hali zuwa hali. Harafi na iya zama abin da ba a sani ba kuma. Abin da ba a sani ba lamba ce da ba ka gano ta ba tukuna. Littafi na dabuɗu yana da fam 3. Kuɗin littattafai n shi ne 3n. A nan n mai canji ne, saboda adadin littattafai na iya canzawa. Yanzu ka ɗauki akwatuna uku da alkalu huɗu a kwance, jimlar alkalu ashirin da biyu. A nan x abin da ba a sani ba ne, saboda daraja ɗaya ce ake nema. Aljebran yana aiki iri ɗaya a duka halaye biyu. Saka daraja, maganar ta zama lamba. Ka riƙe wannan ma'ana a ido. Sa'an nan ba za ka ɗauki x a matsayin abu ba. Ba za ka karanta x a matsayin gajeriyar hanyar rubuta lambar 1 ba.",
      ],
    },
    {
      heading: "Ɓangarori masu kama ne kawai ake iya ƙidayawa tare",
      paragraphs: [
        "Ɓangarori su ne sassan magana. Tarawa da ɗebewa na raba su. A cikin 7x + 4 − 3x + 9 akwai ɓangarori huɗu. Biyu ɓangarorin x ne. Biyu kuma lambobin da ba su canzawa. Ɓangarorin x masu kama ne, saboda ɓangaren harafinsu ɗaya ne daidai. Lambobin da ba su canzawa su ma masu kama ne, saboda ba su da ɓangaren harafi. Ka tara 7x da −3x ka sami 4x. Ka tara 4 da 9 ka sami 13. Maganar ta sauƙaƙa zuwa 4x + 13. Tsarin ɓangarorin ba ya canza daraja. Haɗa iyalai yana sa adadin ya bayyana da sauƙi.",
        "Ba za a haɗa ɓangarori da ke da haruffa dabam ba. Ba za ka ƙara coefficient ɗinsu ba. A cikin 3x + 2y, x da y abubuwa ne dabam da ba a sani ba. Maganar tana ƙidaya uku na wani abu da biyu na wani abu dabam. Don haka tana zama 3x + 2y. Rubuta 5xy na ƙirƙirar ninkin da ba ya cikin tambayar kwata-kwata. Saka lamba na nuna kuskuren da sauri. Ka ɗauki x = 2 da y = 2. Asalin maganar ita ce 10. Maganar 5xy ita ce 20. Wannan ka'ida ɗaya tana raba x da x². x ɗaya tsawon ne. x² fage ne. Don haka 3x + 2x² ba zai iya zama 5x² ko 5x mai kubu ba. Ɓangaren harafi na nuna adadi dabam-dabam.",
      ],
    },
    {
      heading: "Faɗaɗawa na ninka dukan abin da ke cikin baka",
      paragraphs: [
        "Baka na haɗa ɓangarori zuwa adadi ɗaya. A cikin 3(x + 4), dukan adadin x + 4 ana ninka shi sau uku. Don haka duka x da 4 ana ninka su sau uku. Wannan na ba da 3x + 12. Hoton fage na nuna dalilin. Ka zana murabba'i mai tsawo na raka'a uku. Ka raba fadinsa zuwa ɓangare mai suna x da ɓangare mai suna 4. Babban ɗakin yana da fage 3x. Ɗan ƙaramin ɗakin yana da fage 12. Jimlar fagen ita ce taɗakin biyu da aka haɗa. Faɗaɗawa na rubuta fagen ɗakin biyu dabam. Kira dukan murabba'in a lokaci ɗaya na yin aiki ɗaya a mataki ɗaya.",
        "Ka'idar tana kuma aiki da ɗebewa a cikin baka. Tana kuma aiki idan mai ninka maras kyau ne. A cikin 4(2x − 3), 4 na ninka 2x da −3. Wannan na ba da 8x − 12. A cikin −2(x + 5), alamar debe na cikin mai ninka. Dukan ninkin biyu suna canza alama, don haka amsar −2x − 10 ce. Kyakkyawan gwaji shi ne saka lamba bayan faɗaɗawa. Ka ɗauki x = 1. Sa'an nan 4(2x − 3) shi ne 4 × (−1) = −4. Kuma 8x − 12 shi ne 8 − 12 = −4. Idan darajojin biyu sun bambanta, ka manta ɓangare ko ka rasa alama.",
      ],
    },
    {
      heading: "Saka lamba na nuna maganar har yanzu tana nufin abu ɗaya",
      paragraphs: [
        "Saka lamba shi ne sanya lamba a maimakon kowane kwafin harafin. Sa'an nan ka warware sakamakon. Warwarewa shi ne nemo darajarsa. Shi ne gwaji mafi kai tsaye na sauƙaƙawa. Asalin magana da sauƙaƙar magana dole su ba da daraja ɗaya ga kowace lambar da aka yarda da ita. Ka ɗauki 7x + 4 − 3x + 9 da sauƙaƙawarta 4x + 13. A x = 2 asalin yana ba da 21: 14 + 4 − 6 + 9. Sauƙaƙar maganar ita ce 8 + 13 = 21. A ce ɗalibi ya rubuta 4x + 9. Sa'an nan darajar za ta zama 17. Gwajin na gano lambar da ta ɓace da sauri.",
        "Saka lamba kuma na mai da magana kayan aiki. Ka ɗauki murabba'i mai tsawo. Fadinsa x santimita ne. Tsawonsa ya ninka fadinsa sau biyu da ƙarin santimita biyar. Kewayensa shi ne 2x + 2(2x + 5). Wannan na sauƙaƙa zuwa 6x + 10. A x = 8 kewayen santimita 58 ne. Aljebran bai canza murabba'in ba. Ya mai da dangantakar gajera isa a warware ta, a kwatanta ta, a sake amfani da ita. Saka lambar ta ƙarshe ba ƙari ba ne. Tana haɗa maganar da adadin da take bayyanawa.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Coefficient na ƙidaya kwafin abu ɗaya da ba a sani ba. Akwatuna uku da kananan abubuwa huɗu a kwance sune kwafi uku na x da ƙarin huɗu. Ba lambobin uku da huɗu da aka rubuta kusa da juna ba ne.",
      notation: "3x + 4",
      caption:
        "3 na faɗin cewa akwai akwatuna uku. x na ba da sunan abin da ke cikin akwati. 4 na ƙidaya kananan abubuwa a kwance, don haka iyali ne dabam. Ba za a haɗa shi da akwatunan ba.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Murabba'i mai tsawo na raka'a uku yana da fadi x da 4. Ya rabu zuwa ɗakuna biyu. Fagen ɗakunan sune 3x da 12. Dukan fagen jimlar su ne.",
      notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      caption:
        "Hoton fage na nuna dalilin da yasa ake ninka kowane ɓangare da ke cikin baka. 12 ba ƙari ba ne. Fagen ɗaki na biyu ne.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 4, label: "4" },
          ],
          heightParts: [{ units: 3, label: "3" }],
        },
        caption:
          "Layuka uku masu tsawo 3 sun rufe zarra mai fadi x da zarra mai fadi 4. Fagen ɗakunan biyu sune 3x da 12. Dukan murabba'in shi ne 3x + 12. Baka tana bayyana adadi ɗaya. Kana iya karanta jimlar daga hoton.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Tara ɓangarori masu kama na fara rabewa bisa ɓangaren harafi. Ɓangarorin x da lambobin da ba su canzawa ana ƙidaya su a iyalai dabam. Sa'an nan a rubuta su tare.",
      notation: "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      caption:
        "Ɓangarorin x sun haɗa zuwa kwafi huɗu na x. Lambobin da ba su canzawa sun haɗa zuwa goma sha uku. Sakamakon biyu sun tsaya dabam, saboda suna bayyana irin adadi dabam.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka sauƙaƙa 7x + 4 − 3x + 9.",
      steps: [
        {
          move: "Ka haɗa ɓangarorin x tare. Ka haɗa lambobin da ba su canzawa tare. Wannan na ba da 7x − 3x da 4 + 9.",
          why:
            "Ɓangarori masu ɓangaren harafi ɗaya ne kawai ake iya ƙidayawa tare. Haɗawa da farko na sa ya yi wuya a haɗa ɓangaren x da lamba maras canji da kuskure.",
        },
        {
          move: "Ka ɗebe coefficient ɗin x: 7 − 3 = 4. Ɓangarorin x sun zama 4x.",
          why:
            "Coefficient na ƙidaya kwafin abin da ba a sani ba ɗaya. Adadinsu na ɗebewa. Ɓangaren harafin na zama x.",
        },
        {
          move: "Ka ƙara lambobin da ba su canzawa: 4 + 9 = 13. Sauƙaƙar maganar ita ce 4x + 13.",
          why:
            "Lambobin da ba su canzawa iyali ne dabam, don haka 13 na zama lamba maras canji. Amsar tana ɗauke da 4 daga ɓangarorin x da 13 daga lambobin da ba su canzawa.",
        },
      ],
      answer: "4x + 13",
    },
    {
      id: "w2",
      prompt: "Ka faɗaɗa kuma ka sauƙaƙa 3(2x − 5) + 4x.",
      steps: [
        {
          move: "Ka ninka ɓangarorin biyu da ke cikin baka da 3. 3 × 2x = 6x, kuma 3 × (−5) = −15.",
          why:
            "Baka adadi ɗaya ne da ake ninka sau uku. Kowane ɓangare da ke ciki ana ninka shi sau uku. Ninka 2x kawai zai bar −5 a girmansa na dā.",
        },
        {
          move: "Ka rubuta faɗaɗawar a matsayin 6x − 15 + 4x. Sa'an nan ka tara ɓangarorin x.",
          why:
            "6x da 4x ɓangarori masu kama ne. −15 lamba ce maras canji. Ɓangarori masu kama suna ba da 6x + 4x = 10x.",
        },
        {
          move: "Sauƙaƙar maganar ita ce 10x − 15. Ka gwada a x = 2. Asalin yana ba da 3(−1) + 8 = 5. Amsar tana ba da 20 − 15 = 5.",
          why:
            "Siffofin biyu suna ba da daraja ɗaya. Wannan na tabbatar faɗaɗawa da tara sun kiyaye maganar. Amsar tana ɗauke da 10 daga ɓangarorin x da 15 daga lamba maras canji.",
        },
      ],
      answer: "10x − 15",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "3x + 2y na sauƙaƙa zuwa 5xy, saboda kana ƙara coefficient ɗin kuma ka haɗa haruffan.",
      whyItFails:
        "Ƙarawa na ƙidaya kwafi nawa kake da su na kowane iri. Haruffan x da y iri dabam ne, don haka ba za a haɗa adadinsu ba. Haɗa haruffan kuma na mai da jimla ninki da ba ya cikinta kwata-kwata. Ka ɗauki x = 2 da y = 2. Asalin maganar ita ce 10. Ninkin 5xy shi ne 20.",
      correction:
        "Ka raba ɓangarorin da ke da haruffa dabam. Ka bar 3x + 2y yadda yake. Sa'an nan ka saka daraja a cikin asalin magana da a cikin sauƙaƙawar da aka ba da. Darajojin za su bambanta.",
      contrast: {
        wrong: "3x + 2y = 5xy",
        right: "3x + 2y na zama 3x + 2y, saboda x da y ɓangarori ne dabam",
      },
    },
    {
      id: "m2",
      belief: "3(x + 4) na faɗaɗa zuwa 3x + 4, saboda 3 na ninka x kawai.",
      whyItFails:
        "Baka na haɗa x + 4 a matsayin adadi ɗaya. 3 na ninka wannan adadin duka. 4 na cikin rukunin, don haka ana ninka shi ma. A x = 2 darajar gaskiya ita ce 18. Maganar 3x + 4 na ba da 10.",
      correction:
        "Ka zana ɗakunan biyu na hoton fage. Ko ka rubuta ninkawar a kan ɓangarorin biyu: 3 × x da 3 × 4. Sa'an nan ka saka daraja a cikin baka da a cikin faɗaɗawar. Rashin daidaito na nuna ka manta ɓangare.",
      contrast: {
        wrong: "3(x + 4) = 3x + 4",
        right: "3(x + 4) = 3x + 12",
      },
    },
    {
      id: "m3",
      belief: "x a ninka da x shi ne 2x, saboda ɓangarorin x biyu na ƙara coefficient ɗinsu.",
      whyItFails:
        "Ninkawa da tarawa ayyuka dabam ne. Kwafi biyu na x da aka ƙara suna ba da 2x. Kwafi biyu da aka ninka suna ba da x², saboda an yi amfani da harafin a matsayin mai ninka sau biyu. A x = 3, 2x shi ne 6. x² shi ne 9.",
      correction:
        "Ka tambaya ko maganar tana ƙidaya kwafi ko tana ninka abubuwan. Ka yi amfani da hoton fage don ninki. Murabba'i mai gefe x yana da fage x², ba sau biyu x ba. Ka rubuta coefficient da maɗaukaki a wurare dabam.",
      contrast: {
        wrong: "x × x = 2x",
        right: "x × x = x², yayin da x + x = 2x",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka sauƙaƙa 5x + 8 − 2x + 3.",
      hint:
        "Ka raba ɓangarorin x daga lambobin da ba su canzawa kafin ka yi wani lissafi. Ɓangarorin da ke iyali ɗaya ne kawai ake haɗawa.",
      answer:
        "Ɓangarorin x suna ba da 5x − 2x = 3x, lambobin da ba su canzawa kuma 8 + 3 = 11, don haka maganar ita ce 3x + 11.",
      feedback: {
        correct:
          "Ka tara kowane iyali dabam kuma ka hana ɓangaren x haɗuwa da lamba maras canji.",
        incorrect:
          "Ka haɗa 5x da −2x tare, sa'an nan ka haɗa 8 da 3 tare. Sakamakon biyu suna tsaya dabam: 3x + 11, ba 14x ba.",
      },
    },
    {
      id: "p2",
      prompt: "Ka faɗaɗa 2(3x + 4).",
      hint:
        "2 na ninka dukan baka, don haka dole ya kai duka 3x da 4.",
      answer:
        "2 × 3x = 6x kuma 2 × 4 = 8, don haka faɗaɗawar ita ce 6x + 8. Ka gwada a x = 1: 2(7) = 14 kuma 6 + 8 = 14.",
      feedback: {
        correct:
          "An ninka ɓangarorin biyu da ke cikin baka, kuma gwajin saka lamba na ba da daraja ɗaya daga siffofin biyu.",
        incorrect:
          "Ka ninka 4 ma kamar 3x. Baka adadi ɗaya ne da ake ninka sau biyu, don haka 2(3x + 4) shi ne 6x + 8, ba 6x + 4 ba.",
      },
    },
    {
      id: "p3",
      prompt: "Ka warware 4x − 3 idan x = −2.",
      hint:
        "Ka saka darajar maras kyau a cikin baka kafin ninkawa, don alamar ta bi lambar. Ana kammala ninkawa kafin ɗebewa.",
      answer:
        "4 × (−2) − 3 = −8 − 3 = −11. Darajar maras kyau ta sa ɓangare na farko ya zama maras kyau, kuma ɗebe uku ya kai sakamakon zuwa −11.",
      feedback: {
        correct:
          "Ka saka darajar maras kyau tare da alamarta kuma ka kammala ninkawa kafin ɗebewa.",
        incorrect:
          "Ka rubuta 4 × (−2) da farko, wanda shi ne −8, sa'an nan ka ɗebe 3: −8 − 3 = −11. Rubuta 4 × −2 ba tare da baka ba shi ne hanyar da alamar ke ɓacewa.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da yasa 3x + 2y ba zai iya zama 5xy ba. Ɗalibai da yawa suna faɗaɗa 3(x + 4) zuwa 3x + 4. Ka bayyana dalilin da yasa faɗaɗawar da ta dace ita ce 3x + 12. Ka yi amfani da saka lamba a akalla amsa ɗaya.",
      modelAnswer:
        "Ɓangarorin 3x da 2y suna da haruffa dabam. Suna bayyana irin adadi dabam, don haka ba za a ƙara adadinsu ba. Rubuta 5xy na mai da jimlar su ninki. A x = 2 da y = 2 asalin shi ne 10. Ninkin 5xy shi ne 20. Don haka sauƙaƙawar da aka ba da ta canza darajar. A cikin 3(x + 4) baka ta haɗa x + 4 a matsayin adadi ɗaya. 3 na ninka dukan rukunin, don haka ana ninka ɓangarorin biyu sau uku. Wannan na ba da 3x + 12. A x = 2 baka tana ba da 18. Maganar 3x + 12 ita ma tana ba da 18. Maganar 3x + 4 tana ba da 10 kawai. Hoton fage na nuna abu ɗaya. 12 fagen ɗaki na biyu ne, ba ƙari ba ne.",
      marking: [
        "Ya faɗi cewa x da y ɓangarori ne dabam, don haka ba za a ƙara coefficient ɗinsu ba.",
        "Ya bayyana cewa 5xy ninki ne ba jimla ba, kuma ya goyi bayan bambancin da saka lamba.",
        "Ya bayyana cewa mai ninka na ninka dukan baka, ba ɓangarensa na farko kawai ba.",
        "Ya faɗaɗa daidai zuwa 3x + 12 kuma ya yi amfani da saka lamba ko hoton fage don tabbatar da darajar.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Ka sauƙaƙa 8x + 5 − 3x + 2.",
      modelAnswer: "5x + 7",
      marking: [
        "Ya tara ɓangarorin x: 8x − 3x = 5x.",
        "Ya tara lambobin da ba su canzawa: 5 + 2 = 7, kuma ya raba iyalai biyu.",
      ],
      check: { accepted: ["5x + 7", "5x+7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka faɗaɗa 4(2x − 3).",
      modelAnswer: "8x − 12",
      marking: [
        "Ya ninka 4 da 2x ya sami 8x.",
        "Ya ninka 4 da −3 ya sami −12, yana kiyaye alamar maras kyau.",
      ],
      check: { accepted: ["8x - 12", "8x−12", "8x-12"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Murabba'i mai tsawo yana da fadi x santimita da tsawon 2x + 5 santimita. Ka rubuta magana don kewayensa kuma ka sauƙaƙa ta. Sa'an nan ka lissafa kewayen idan x = 8.",
      whyItTransfers:
        "Darasin yana sauƙaƙa maganganu da faɗaɗa baka ɗaya a misalin aiki. A nan ɗalibi dole ya zaɓi tsarin kewayawa, ya gina kwafi biyu na kowane girma, ya faɗaɗa baka, ya tara ɓangarorin da suka samu, sannan ya warware sauƙaƙar magana a cikin halin asali. Aljebran sananne ne; adadin da tsarin matakai ba a ba su ba.",
      answer:
        "Kewayen shi ne 2x + 2(2x + 5). Faɗaɗawa na ba da 2x + 4x + 10, wanda na sauƙaƙa zuwa 6x + 10. Idan x = 8, kewayen shi ne 6 × 8 + 10 = 48 + 10 = 58 santimita. Gwaji daga girman na ba da fadi 8 cm da tsawon 21 cm, don haka 2(8 + 21) = 58 cm.",
      marking: [
        "Ya gina kewayen a matsayin sau biyu fadi da sau biyu tsawon, maimakon ya ƙara ɗaya daga kowanne kawai.",
        "Ya faɗaɗa 2(2x + 5) zuwa 4x + 10 kuma ya tara ɓangarorin x ya sami 6x + 10.",
        "Ya saka x = 8 a cikin sauƙaƙar magana ya sami 58.",
        "Ya faɗi raka'a a matsayin santimita kuma ya gwada sakamakon daga girman na gaske.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka sauƙaƙa 4x + 3x − 2.",
      answer:
        "Ɓangarorin x sun haɗa zuwa 7x, yayin da lamba maras canji ta tsaya dabam, don haka maganar ita ce 7x − 2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka faɗaɗa 5(x − 2).",
      answer:
        "5 na ninka ɓangarorin biyu da ke cikin baka: 5x − 10. A x = 3 baka tana da 5 kuma faɗaɗawar ita ce 15 − 10 = 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Me yasa 3x + 2x² ba ya daidai da 5x²?",
      answer:
        "Ɓangaren harafi dabam ne: x da x² adadi ne dabam-dabam, don haka ba za a ƙara coefficient ɗinsu ba. A x = 2 asalin shi ne 6 + 8 = 14, yayin da 5x² shi ne 20.",
      when: "month-later",
    },
  ],

  summary: [
    "Coefficient na ƙidaya kwafin abu ɗaya da ba a sani ba. 3x na nufin kwafi uku na x. Ba yana nufin uku da x ba.",
    "Ɓangarori masu ɓangaren harafi ɗaya ne kawai ake iya tarawa. 3x + 2y da 3x + 2x² suna tsaya dabam.",
    "Faɗaɗawa na ninka kowane ɓangare da ke cikin baka. Don haka 3(x + 4) = 3x + 12.",
    "Ka saka daraja a cikin asalin magana da a cikin siffar da aka sauƙaƙa. Darajojin biyu dole su yi daidai.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowace magana a matsayin jumla da kuma alamomi: ana bayyana 3x a matsayin kwafi uku na x, kuma kowane matakin aiki na faɗin aikin kafin sakamakon.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana bayyana hoton fage cikin kalmomi, kuma ana sanya maganganu a cikin manyan ɓangarori masu hange mai ƙarfi ba tare da ma'ana ta dogara da launi ko ƙaramin rubutun sama kawai ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Darasin na raba iyalin da ake tarawa daga sakamakon lissafi a layinsa, don haka mai karatu ba dole ya bi ɓangarori iri biyu a cikin rubutu mai cike.",
    },
    {
      need: "motor",
      alternative:
        "Dukan ayyuka ana rubuta su ko a zaɓa, kuma ba a buƙatar ja da ɓangarori don amsa ba.",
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
        "Bayanai, misalai, ayyuka da jarrabawa na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi na algebra.",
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
