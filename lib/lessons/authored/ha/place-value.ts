import type { AuthoredLesson } from "../../../lesson-contract";

// Darasin farko na tushe a lissafi: darajar wuri.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "place-value",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: place value and the number system",
    level: "Key Stage 2 to Key Stage 3",
    note: "An daidaita manufar da abin da ake koyarwa a jami'a; ba a kwafi rubutun wata ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Karanta darajar lamba daga gidanta. Kwatanta lambobi biyu ta gidan da ya fi girma da ya bambanta, ba ta yawan lambobi ba.",
      evidence:
        "Idan an ba shi 3,040 da 3,400, ɗalibin ya ce 3,400 ya fi girma saboda lambar ɗari ita ce 4 ba 0 ba, kuma bai kwatanta 3040 da 3400 lamba-lamba daga hagu ba kamar kowace lamba tana da kanta.",
    },
    {
      statement: "Rubuta lamba a siffarta ta faɗaɗa. Sake gina ta daga sassanta.",
      evidence:
        "Ɗalibin ya rubuta 3,040 a matsayin 3,000 + 40, kuma ya bayyana cewa sifili a gidan ɗari yana riƙe gidan a fili ba ya ƙara komai ba.",
    },
    {
      statement: "Bayyana dalilin da ya sa motsa lamba gida ɗaya zuwa hagu ke ninka darajarta da goma.",
      evidence:
        "Ɗalibin ya ce kowane gida ya ninki gidan da ke hannunsa na dama sau goma, saboda haka wannan lambar a gida na gaba tana da darajar sau goma fiye da dā.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Ka ci gaba daga 8 da ɗaya. Me zai biyo bayan 9?",
        answer:
          "Goma: adadin goma ɗaya ana rubuta shi a matsayin 1 a gida na gaba. Idan ƙirge zuwa goma bai tabbata ba, ka ƙirga goma abubuwa da baki kafin ka fara darasi.",
        targets: [],
      },
      {
        id: "d2",
        question: "Wanne ya fi yawa, 7 ko 2?",
        answer:
          "Bakwai. Idan kwatanta adadi na lamba ɗaya bai tabbata ba, sanya bakwai abubuwa a gefen biyu ka haɗa su ɗaya bayan ɗaya; biyar da suka rage suna nuna bakwai ya fi yawa.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "Wani ma'aikacin shago ya karanta farashin a bayyane: arba'in da biyar, ba hudu da biyar ba. Lambobi biyun nan suna da siffa ɗaya a kan takardar. Wurin da suka tsaya ne kawai ya mai da su farashi.",
    why:
      "Lambobin da aka rubuta ba jerin lambobi ba ne kawai. Kowane wuri gida ne da yake da daraja ta dindindin. Lambar da ke cikinsa tana nuna adadin wannan gida. Wannan ka'ida ɗaya ce ke ba da damar rubuta kowace lamba da alamomi goma. Hakanan tana ba da damar lamba ɗaya ta zama hudu ko ɗari huɗu. Binciken farko guda biyu ba jarrabawa ba ne. Idan ƙirge zuwa goma bai tabbata ba, fara da gajeriyar gada. Idan kwatanta ƙananan ƙungiyoyi biyu bai tabbata ba, fara da wannan gada. Sannan ka dawo ga bayani na farko. Babu wani abu na gaba da ya dogara da sauri. Yana dogara da ƙirga ƙungiya da faɗin wace ƙungiya ce ta fi girma.",
  },

  explanation: [
    {
      heading: "Kowane gida yana da darajarsa",
      paragraphs: [
        "Ka ɗauki lambar ɗari huɗu da hamsin da biyu. Lambar 4 ba tana nufin huɗu ba. Tana nufin ɗari huɗu, saboda gidanta ke nan. Lambar 5 tana nufin goma biyar, wato hamsin. Lambar 2 tana nufin biyu ɗaya, wato adadi biyu. Idan ka haɗa adadin nan uku, za ka sami lambar kanta. Wannan shi ne dalilin da ya sa lamba ɗaya ke canza darajarta idan ta motsa. Lambar da aka rubuta adadi ne na wani abu. Gidan yana faɗin abin da ake ƙirgawa. An shirya gidajen kafin kowace lamba ta zo. Babu abin da ya shafi lambar kanta da zai zaɓi gidajen. Shi ya sa alamomi goma ke iya rubuta kowace adadi da kake so. 7 da aka sa a gidan goma yana nufin saba'in. Wannan siffa ɗaya a gidan dubu yana nufin dubu bakwai. Ɗaliban da suka manta da wannan sukan karanta lamba lamba-lamba. Suna cewa huɗu, biyar, biyu maimakon ɗari huɗu da hamsin da biyu. Karanta da gida yana gyara wannan ɗabi'a. Nuna kowane gida ka faɗi darajarsa kafin ka faɗi dukan lambar.",
        "Rarrabawa tana raba lamba zuwa adadin gidajen nan. Ɗari huɗu da biyar yana rabuwa zuwa ɗari huɗu da biyar ɗaya. Idan ka rubuta 400 + 5, ka nuna darajar wurin. Sake gina shi ta hanyar haɗa sassan baya. Wannan zai sake ba ka 405. Gidan sifili ba ya ƙara komai a tarawa, shi ya sa mutane sukan bar shi a wurin. Barin shi a lambar da aka rubuta wani abu ne daban. Tarawa na iya tsallake gida maras komai; lambar rubutacciya ba za ta iya ba.",
      ],
    },
    {
      heading: "Kowane gida ya ninki gidan da ke hannun damarsa sau goma",
      paragraphs: [
        "Ka haɗa goma ɗaya, ka sami goma ɗaya. Ka haɗa goma goma, ka sami ɗari ɗaya. Ka haɗa ɗari goma, ka sami dubu ɗaya. Don haka kowane gida yana da darajar kwafin gidansa na dama sau goma. Motsa lamba gida ɗaya zuwa hagu, darajarta ta ninki sau goma. Motsa ta gida ɗaya zuwa dama, darajarta ta rabu da goma. Lambar tana zama siffa ɗaya duk tsawon lokacin. Adireshinta ne kawai ke canzawa. Wannan ka'ida ce ke sa ɗauka (carry) yayi aiki idan gida ya wuce tara.",
        "A hannun dama na digon goma (decimal point) ka'idar tana juyawa. Kowane sabon gida a can ya zama ɗaya bisa goma na gidan da ya gabata. Don haka 5 nan da nan bayan digon yana nufin biyar bisa goma. Ba ya nufin ɗaya biyar. Digon alama ce tsakanin gidajen maƙwabta biyu. Ba katanga ba ce tsakanin lambobi biyu daban. Lambar kamar 3.5 jeri ɗaya ne na gidaje. Sassan cikakke da sassan goma na wannan lamba ɗaya ne. Shi ya sa 3.50 da 3.5 suna nufin adadi ɗaya. Sifili na ƙarshe ba ya ƙara daraja a can, ko da yake yana da amfani a wani wuri.",
      ],
    },
    {
      heading: "Sifili yana riƙe gida a buɗe",
      paragraphs: [
        "Yanzu ka dubi dubu uku da arba'in. Sifili yana tsaye a inda ɗari ya kamata ya kasance. Wannan gidan ba ya riƙe komai. Amma sifilin ba rashi kawai ba ne. Yana riƙe sauran lambobin a wuraren da suka dace. Idan ka cire wannan sifilin, kowace lamba da ke hannunsa na hagu za ta koma dama. Dubu uku da arba'in zai juya ya zama ɗari uku da huɗu. Wannan adadi ne dabam sosai. Wannan tunani yana ɗauka cewa kana karanta lambobi daga hagu zuwa dama a gidaje tsayayyu. Sifili mai riƙe wuri ne, kuma yana yin aiki na gaske. Lambar da ba ta da shi sabuwar lamba ce. Ba ta taƙaitaccen siffar tsohuwar ba ce.",
        "Wata tarkon ita ce tunanin cewa yawan lambobi yana nufin yawan adadi. Ɗari tara da casa'in da tara tana da lambobi uku. Dubu ɗaya yana da huɗu, kuma ya fi girma. Yanzu ka gwada wani bangare da gajeriyar lamba. Casa'in da tara ta fi ɗari ɗaya gajarta, kuma ita ce ƙarama. Tsawon kawai ba ya warware kwatance. Nemo gidan da ke hagu wanda ba shi da komai. Kwatanta lambobin da ke cikin sa da farko. Idan sun yi daidai ne kawai ka matsa dama zuwa gida na gaba. Wannan gida ɗaya yana da daraja fiye da dukkan gidajen da ke damarsa tare. Don haka yana warware yawancin kwatance kai tsaye.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "452 tana nufin ɗari huɗu, goma biyar da ɗaya biyu; kowane gida yana nuna darajarsa. Ka'idar tana cewa 400+50+2=452.",
      notation: "452 = 400 + 50 + 2",
      caption:
        "Huɗun suna da darajar ɗari huɗu. Biyun suna da darajar hamsin. Biyun suna da darajar biyu. Haɗa adadin nan uku za ka dawo da lambar.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Zanen gidan goma yana nuna 452 da faranti huɗu na ɗari, sanduna biyar na goma da kubes biyu. Ya nuna goma ɗaya suna yin sanda ɗaya, goma sanduna kuma faranti ɗaya.",
      notation: "4 hundreds + 5 tens + 2 ones",
      caption:
        "Kubes ɗaya goma suna yin sanda ɗaya. Sanduna goma suna yin faranti ɗaya. Don haka kowane gida ya ninki gidan da ke damarsa sau goma. Shi ya sa ɗauka (carry) ke aiki.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Layin lamba yana nuna 3,040 da 3,400; gidan ɗari ya bambanta, sifili ɗari ya fi huɗu ɗari ƙanƙanta, don haka 3,040 ta fi ƙanƙanta.",
      notation: "3,040 — 3,400",
      caption:
        "A cikin 3,040 lambar ɗari ita ce 0. A cikin 3,400 ita ce 4. Gidan da ya fi girma da ya bambanta shi ne yake yanke hukunci. A nan shi ne gidan ɗari.",
      figure: {
        spec: {
          kind: "number-line",
          min: 3000,
          max: 3500,
          ticks: [
            { value: 3000, label: "3,000" },
            { value: 3500, label: "3,500" },
          ],
          marks: [
            { value: 3040, label: "3,040" },
            { value: 3400, label: "3,400" },
          ],
        },
        caption:
          "3,040 yana nan da nan bayan 3,000. 3,400 yana da ɗari huɗu a hannun dama na wannan 3,000. Dukkan lambobin biyu suna da lambobi huɗu. Ƙirga lambobi ba zai iya yanke hukuncin wanne ya fi girma ba. Gidan ɗari ne yake yanke hukunci. Arba'in da ɗari huɗu shi ne bambancin da ya sanya su a wurare dabam.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Wanne ya fi girma, 452 ko 425? Bayyana amsarka.",
      steps: [
        {
          move: "Daidaici lambobin biyu bisa gida. Kada ka bi tsarin lambobi.",
          why:
            "Kwatanta daga hagu zuwa dama yana aiki ne kawai idan gidajen sun yi daidai. Rubuta lamba ɗaya a ƙarƙashin ɗaya. Sanya ɗaya a ƙarƙashin ɗaya. Sannan kowace lamba tana fuskantar lambar da ke wannan gidan.",
        },
        {
          move: "Fara kwatanta gidan da ya fi girma. Dukkansu suna da ɗari huɗu. Don haka gidan ɗari ba ya yanke hukunci.",
          why:
            "Gidan da ya fi girma da ya bambanta shi ne yake warware kwatancen. Yana da daraja fiye da dukkan gidajen da ke ƙasansa. Daidaitattun ɗari suna nufin ka matsa gida ɗaya zuwa dama.",
        },
        {
          move: "Kwatanta goma. Goma biyar a kan goma biyu. Don haka 452 ya fi girma.",
          why:
            "Hamsin ya fi ashirin yawa. Gidan ɗaya ba zai iya biyan bambancin talatin ba. Don haka 452 ya fi 425, ko da yake lambobin bayansa suna ba da wani tunani.",
        },
      ],
      answer: "452 ya fi girma, domin goma biyar ya fi goma biyu yawa",
    },
    {
      id: "w2",
      prompt: "Rubuta 3,040 a siffarta ta faɗaɗa. Faɗi abin da sifilin yake yi.",
      steps: [
        {
          move: "Karanta kowane gida bi da bi. Akwai dubu 3, ɗari 0, goma 4 da ɗaya 0.",
          why:
            "Siffar faɗaɗa tana aiki gida-gida daga hagu. Karanta lambobin a jere. Wannan yana hana gidajen su zamewa. Zamewa shi ne kuskuren da wannan mataki ke hana.",
        },
        {
          move: "Rubuta adadin da ba sifili ba kawai: 3,000 + 40.",
          why:
            "Ɗari sifili ba ya ƙara komai a tarawa. Don haka bar su a wajen haɗin. Bar su a lambar da aka rubuta kuma ka sami wani kuskure dabam.",
        },
        {
          move: "Riƙe sifilin a cikin ainihin lambar: 3,040. Yana riƙe gidan ɗari a buɗe tsakanin 3 da 4.",
          why:
            "Idan ba tare da wannan sifili ba, lambobin suna koma dama. Lambar tana karantawa a matsayin ɗari uku da huɗu. Sifilin yana da aiki. Ba ya nuna adadi.",
        },
      ],
      answer: "3,040 = 3,000 + 40, kuma sifilin yana riƙe gidan ɗari a buɗe",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Dogon lamba koyaushe ita ce ta fi girma.",
      whyItFails:
        "Tsawon yana ƙirga gidaje. Gida na iya zama maras komai ko ƙarami. Ɗari tara da casa'in da tara tana da lambobi uku. Dubu ɗaya yana da huɗu. Amma dubu ɗaya ya fi girma. Tsawon ba ya kula da darajar kowane gida.",
      correction:
        "Kwatanta gidan hagu na farko wanda ba shi da komai. Yana fiye da dukkan gidajen da ke damarsa. Don haka yana yanke hukunci kafin ka karanta wata lamba.",
      contrast: {
        wrong: "999 ya fi 1,000 girma saboda yawancin lambobinsa sun cika",
        right: "1,000 ya fi girma saboda gidansa mafi girma shi ne dubu",
      },
    },
    {
      id: "m2",
      belief: "Sifili ba ya ƙara komai, don haka ana iya barin shi a cikin lamba.",
      whyItFails:
        "Sifilin ba shi da daraja ta kansa. Amma yana riƙe gida a buɗe. Idan ka cire shi, kowace lamba da ke damarsa za ta koma gida ɗaya zuwa hagu. Sannan kowace lamba tana da wani daraja dabam. Dubu uku da arba'in ya zama ɗari uku da huɗu.",
      correction:
        "Karanta sifilin a matsayin umarni game da gidan. Ba adadi ba ne. Yana cewa wannan gidan ba shi da komai. Ba ya cewa za ka iya share gidan.",
      contrast: {
        wrong: "3,040 = 340",
        right: "3,040 = 3,000 + 40, gidan ɗari maras komai",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Menene darajar lambar 7 a cikin 5,720?",
      hint: "Faɗi gidan da 7 yake ciki kafin ka faɗi darajarsa.",
      answer: "Ɗari bakwai, domin yana cikin gidan ɗari",
      feedback: {
        correct: "Ka ambaci gidan farko, shi ya sa darajar ta biyo baya.",
        incorrect: "7 ba shi da darajar bakwai. Ƙirga gidajen daga dama: ɗaya, goma, ɗari.",
      },
    },
    {
      id: "p2",
      prompt: "Rubuta 6,005 a siffarta ta faɗaɗa.",
      hint: "Akwai gidaje biyu maras komai. Faɗi kowane gida kafin ka haɗa komai.",
      answer: "6,000 + 5",
      feedback: {
        correct: "Dubu shida da biyar ɗaya, gidan ɗari da gidan goma babu komai.",
        incorrect: "Duba gidajen: 6 a dubu, 0 ɗari, 0 goma, 5 ɗaya.",
      },
    },
    {
      id: "p3",
      prompt: "Wanne ya fi girma, 4,099 ko 4,100? Faɗi wane gida yake yanke hukunci.",
      hint: "Dubu sun yi daidai. Matsa gida ɗaya zuwa dama ka sake kwatanta.",
      answer: "4,100 ya fi girma; gidan ɗari ne ya yanke hukunci",
      feedback: {
        correct: "Dukkan lambobin suna da dubu huɗu. 4,099 ba shi da ɗari, 4,100 yana da ɗari ɗaya, don haka gidan ɗari ne ya yanke hukunci.",
        incorrect: "Kwatanta gida-gida daga hagu, ba lamba-lamba a cikin lambar ba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Rubuta 3,040 a matsayin lamba.",
      modelAnswer: "3040",
      marking: [
        "Ya rubuta lambobi huɗu, da gidajen da 3,040 yake da su.",
        "Ya riƙe sifilin tsakanin 3 da 4, domin 4 ya tsaya a gidan goma ba ya zamewa zuwa gidan ɗari.",
      ],
      check: { accepted: ["3040", "3,040"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya ce 999 ya fi 1,000 girma saboda uku daga lambobinsa sun cika yayin da 1,000 ke da ɗaya kawai. Bayyana abin da ke kuskure a wannan tunani.",
      modelAnswer:
        "Ƙirga lambobin da suka cika yana kwatanta gidaje kamar dukkansu suna da daraja ɗaya. Gidajen ba daidai suke ba: 1 a cikin 1,000 yana da darajar dubu ɗaya, wanda ya fi ɗari tara, goma tara da ɗaya tara na 999 haɗe. Gidan hagu na farko maras komai shi ne yake yanke hukunci.",
      marking: [
        "Ya ce gidaje suna da daraja dabam, ba dukkansu adadi ɗaya suke ƙirgawa ba.",
        "Ya gane gidan dubu ya fi gidan ɗari, goma da ɗaya tare girma.",
        "Ya kammala cewa 1,000 ya fi girma, daidai da tunanin da ya bayar.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A cikin 452, an motsa 5 gida ɗaya zuwa hagu. Faɗi sabuwar darajarsa. Bayyana dalilin da ya sa darajar ta canza da wannan ninki.",
      modelAnswer:
        "Ya zama 500 maimakon 50. 5 ya motsa daga gidan goma zuwa gidan ɗari. Kowane gida ya ninki gidan da ke damarsa sau goma, don haka wannan lambar a gida na gaba zuwa hagu tana da darajar sau goma fiye da dā: goma biyar sun zama ɗari biyar.",
      marking: [
        "Ya ba da 500, ba 50 ko 5 ba.",
        "Ya bayyana canjin a matsayin motsi daga gidan goma zuwa gidan ɗari.",
        "Ya ce akwai dangantakar goma-bisa-ɗaya tsakanin gidajen maƙwabta.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Wanne ya fi girma, 6,084 ko 6,408? Bayyana ta wajen ambaton gidan da ya fi girma da ya bambanta, ba ta wajen ƙirga lambobi ba.",
      modelAnswer:
        "6,408 ya fi girma. Dukkan lambobin suna da dubu 6, don haka gidan dubu ba ya yanke hukunci. Lambobin gidan ɗari sun bambanta: ɗari 4 a kan ɗari 0, kuma 400 ya fi 80 + 4. Don haka gidan da ya fi girma da ya bambanta ya sa 6,408 ya fi girma.",
      marking: [
        "Ya daidaita lambobin bisa gida kuma ya lura dubu sun yi daidai.",
        "Ya gane gidan ɗari shi ne gidan da ya fi girma da ya bambanta.",
        "Ya kammala 6,408 kuma ya kore ƙirga lambobi a matsayin dalili.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani na'urar kuɗi tana nuna 1,050 yayin da takardar kuɗi ta buga 1,500. Wani abokin ciniki ya ce takardar dole ta yi kuskure domin dukkan lambobin biyu suna da lambobi huɗu kuma lambobi biyu na farko ɗaya ne. Yi amfani da darajar wuri ka faɗi wanne ya fi girma. Bayyana dalilin da ya sa lambobin kawai ba su warware ba.",
      whyItTransfers:
        "Wurin da aikin yake takardar kuɗi ne ba takardar motsa jiki ba, kuma lambobin biyu sun bambanta a gidan da yake da sauƙin tsallakawa. Ɗalibin dole ya yi amfani da ka'idar gida a kwatancen gaske maimakon aikin rubutu kawai.",
      answer:
        "1,500 ya fi girma, domin lambar gidan ɗari ita ce 5 ba 0 ba. Dukkansu suna da dubu 1, don haka shawarar ta koma gidan ɗari.",
      marking: [
        "Ya daidaita lambobin bisa gida.",
        "Ya gane gidan ɗari shi ne wanda ya bambanta.",
        "Ya kammala cewa 1,500 ya fi girma, yana nuni da gida ba yawan lambobi ba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Menene darajar lambar 8 a cikin 2,806?",
      answer: "Ɗari takwas, domin yana cikin gidan ɗari.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Rubuta dubu huɗu da shida a lambobi.",
      answer: "4,006, gidan ɗari da goma maras komai.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Rubuta dubu talatin da ɗari huɗu da bakwai a lambobi, ka kuma faɗi darajar 3 ɗinsa.",
      answer:
        "30,407. 3 yana cikin gidan dubu goma, don haka yana da darajar dubu talatin; sifilin yana riƙe gidan dubu a buɗe kuma 4 yana nufin ɗari huɗu.",
      when: "month-later",
    },
  ],

  summary: [
    "Darajar lamba tana zuwa daga gidanta. Gidajen suna tafiya hagu da dama daga ɗaya.",
    "Kowane gida ya ninki gidan da ke damarsa sau goma. Lamba da ta koma hagu tana da darajar sau goma fiye da dā.",
    "Sifili yana riƙe gida a buɗe. Idan ka cire shi, lambobin suna zamewa. Sannan lambar tana canzawa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana sanar da kanun gidaje kafin lambobin da ke ƙasansu, don a ji lambar da gidanta tare ba jerin alamomi kawai ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana rarraba dogayen lambobi bisa gida da tazara a bayyane, kuma ana rubuta siffar faɗaɗa gida ɗaya a kowane layi.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana bambanta tushen goma da siffa da adadin da aka buga, ba da launi kawai ba.",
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
      attribution: "An ambaci iyakar abin da za a koyar bisa abin da aka buga na GCSE mathematics for number.",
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
