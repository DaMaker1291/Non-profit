import type { AuthoredLesson } from "../../../lesson-contract";

// Daidaiton murabba'i: mabuɗin shine tsari — ninkin da ya zama sifili.
// Wannan darasi yana koyar da tsarin kafin tsarin saka a cikin baka.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: ma'auni huɗu da jadawali",
    level: "Maɓalli na 4, GCSE Mafi Girma",
    note:
      "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE a fannin lissafi. Ba a ɗauko wani rubutu na ƙayyadaddun manhaja ko littafin karatu ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Warware daidaiton murabba'i ta hanyar saka a cikin baka. Bayyana dalilin da yasa ninkin da ya zama sifili yake rabuwa zuwa daidaito biyu masu sauƙi.",
      evidence:
        "Idan aka ba shi x² da biyar x da shida daidai da sifili, ɗalibin yana rubuta ɓangarorin biyu, yana sa kowane ɓangare sifili, kuma yana bayyana cewa ninki na iya zama sifili ne kawai idan aƙalla ɓangare ɗaya sifili ne.",
    },
    {
      statement:
        "Yanke shawara ko daidaiton murabba'i yana da amsoshi biyu, ɗaya ko babu na gaske. Yi amfani da mai rarrabewa don yanke shawarar. Haɗa adadin da zane.",
      evidence:
        "Ga x² debe huɗu x da biyar daidai da sifili, ɗalibin yana lissafin mai rarrabewa a matsayin debe huɗu, yana cewa babu tushen gaske, kuma yana cewa parabola ba ya ratsa layin x.",
    },
    {
      statement:
        "Mai da siffa ko al'amari na gaske zuwa daidaiton murabba'i. Watsar da amsar da al'amarin ba zai yarda da ita ba.",
      evidence:
        "Ga murabba'in da tsawonsa ya fi faɗinsa da santimita biyar kuma yankinsa santimita murabba'i ashirin da huɗu, ɗalibin yana gina x sau x da biyar daidai da ashirin da huɗu, yana warware shi, kuma yana watsar da tushen mara kyau domin tsayi ba zai iya zama mara kyau ba.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Faɗaɗa (x + 2)(x + 3).",
        answer:
          "x² da biyar x da shida. Kowane ɓangare a bakan farko yana ninka kowane ɓangare a bakan biyu. Sai ɓangarorin x biyu su haɗu.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Yaya zanen y daidai da x² yake kama? A ina yake ratsa layin x?",
        answer:
          "Lanƙwasa ce mai siffar U, ana kiranta parabola. Ƙarƙashin wurinta yana a mafari. Yana taɓa layin x a x daidai da sifili. Ba ya ratsawa wani wuri dabam.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani lambun murabba'i yana da tsayi mita biyar a fi faɗinsa. Yankinsa mita murabba'i ashirin da huɗu. Kana iya kiyasta faɗinsa ka ci gaba da dubawa. Akwai hanya mafi kyau. Kira faɗin x. Yankin shi ne x sau x da biyar. Sa wannan daidai da ashirin da huɗu. Daidaiton da za ka samu daidaiton murabba'i ne. Warware shi yana ba faɗin da ya dace.",
    why:
      "Daidaiton murabba'i ba dabara ba ce da za a haddace. Haɗi ne tsakanin adadi biyu. Ɗaya yana dogara da murabba'in ɗayan. Don haka zanensa lanƙwasa ce, ba layi madaidaici ba. Lanƙwasar tana iya ratsa layin x sau biyu, sau ɗaya, ko ko kaɗan. Waɗannan ratsawar sune amsoshi. Siffar da aka saka a cikin baka, murabba'in da aka cika da mai rarrabewa duk suna karanta lanƙwasa ɗaya. Kowanne yana amsa tambaya dabam. Wannan darasi yana koyar da abin da kowanne yake gaya maka. Sa'annan dabarar da ba ka gani ba har yanzu matsala ce da za ka iya fara.",
  },

  explanation: [
    {
      heading: "Daidaiton murabba'i yana bayanin lanƙwasa. Tushensa shi ne inda lanƙwasar ta haɗu da layin",
      paragraphs: [
        "Maganar murabba'i tana da ɓangaren x² a matsayin maɗaukaki mafi girma. Misali ɗaya shi ne x² da biyar x da shida. Zanen sa parabola ne. Wannan lanƙwasa ce mai siffar U mai santsi. Yana buɗewa zuwa sama idan coefficient na x² mai kyau ne. Yana buɗewa zuwa ƙasa idan wannan coefficient mara kyau ne. Coefficient ita ce lambar da ke gaban harafi. Amsoshin daidaiton su ne darajojin x inda lanƙwasar take ratsa layin x. A waɗannan wuraren maganar tana daidai da sifili. Waɗannan darajojin ana kuma kiran su tushe. Lanƙwasa na iya ratsawa sau biyu, taɓawa sau ɗaya, ko ta kasa layin. Don haka daidaiton murabba'i na iya samun amsoshi biyu, ɗaya ko babu na gaske. Amsa ta gaske ita ce darajar da za ka iya sanyawa a layin.",
        "Wannan hoton yana duba kowace amsar aljebra. Idan saka a cikin baka ya ba tushe biyu, parabola ya kamata ya ratsa a waɗannan darajojin biyu. Mai rarrabewa lamba ce da aka yi daga coefficient. Shi ne b² debe huɗu a c. Yana gaya maka tushe na gaske nawa ne. Mai rarrabewa mara kyau yana nufin lanƙwasar tana sama da layin ko ƙasansa. Amsar da ta saba wa hoton ba ƙaramin kuskure ba ne. Ɗaya daga cikin bayanin biyu ba daidai ba ne. Wannan sabani shi ne bayanin da kake buƙata. Ratsawar kuma suna da suna. Su ne yankewar x.",
      ],
    },
    {
      heading: "Saka a cikin baka yana aiki domin ninki yana sifili ne kawai idan ɓangare sifili ne",
      paragraphs: [
        "Ana kiran wannan gaskiyar dokar sifili a ninkawa (zero product property). Idan lambobi biyu sun ninka zuwa sifili, aƙalla ɗayansu dole ya zama sifili. A ce x da biyu sau x da uku daidai da sifili. Sa'annan ɗaya bakan dole ya zama sifili. Ko x da biyu sifili ne, ko x da uku sifili ne. Wannan yana ba x daidai da debe biyu ko x daidai da debe uku. Matakin ba dabarar alamar daidai ba ce. Gaskiya ce game da ninkawa. Yana mai da daidaiton murabba'i ɗaya zuwa daidaito biyu na layi. Daidaiton layi yana da x a maɗaukaki na farko kawai.",
        "Saka a cikin baka yana rubuta jimla a matsayin ninki. Yana juya faɗaɗawa, wadda ke ninka bakan. Faɗaɗa x da biyu sau x da uku. Za ka sami x² da biyar x da shida. Don haka ana iya rubuta daidaiton murabba'i a matsayin ninki. Lambarsa da coefficient na tsakiya dole su fito daga biyun ɗaya. Lambar da ba ta da harafi ita ce lambar da ba a haɗa ta da wani harafi ba. Biyun dole su ninka zuwa lambar. Dole su kuma ƙara zuwa coefficient na x. Idan coefficient na x² ba ɗaya ba ne, biyun dole su kula da shi ma. Shi yasa faɗaɗa ɓangarorin baya ba zaɓi ba ne. Shi ne hanyar da za ka san daidai suke.",
      ],
    },
    {
      heading: "Cika murabba'i da mai rarrabewa suna amsa tambayoyi dabam",
      paragraphs: [
        "Cika murabba'i yana sake rubuta daidaiton murabba'i a kusa da wurin juyawarsa. Wurin juyawa shi ne mafi ƙanƙanta ko mafi girma a lanƙwasar. Ɗauki rabin coefficient na x. Ninka shi biyu. Ƙara shi ka debe shi, don darajar ba ta canzawa. Yanzu x² da shida x da biyar ya zama x da uku duka biyu a murabba'i debe huɗu. Bakan yana nuna mafi ƙanƙanta daraja. Ita ce debe huɗu, a x daidai da debe uku. Wannan wurin ana kiransa koli. Mafi girma shine mafi girma daraja. Mafi ƙanƙanta shi ne ƙasan. Yi amfani da wannan siffar idan tambaya tana neman mafi girma ko mafi ƙanƙanta. Yana kuma amsa tambayar wurin juyawa. Layin tsaye da ke ratsa koli shi ne layin tsakiyar siffa. Lanƙwasar hoto ce a madubi a kowane gefe.",
        "Mai rarrabewa yana gaya maka tushe na gaske nawa ne. Ba dole ka same su ba. Shi ne b² debe huɗu a c, lambar da ta gabata. Tushen murabba'in lamba shi ne darajar da murabba'inta ke ba ta. Daraja mai kyau yana ba tushe biyu. Sifili yana ba tushe ɗaya da aka maimaita. Tushe da aka maimaita daraja ɗaya ce da aka yi amfani da ita sau biyu. Daraja mara kyau ba ta ba tushen gaske ba. Dubawa ce a kan zane da kuma saka a cikin baka. Ba madadin ko ɗayansu ba ce. Ɗalibin da ya san duka siffofi uku zai iya zaɓar wadda tambaya take buƙata. Ba dole ya yi amfani da hanya ɗaya da ya tuna ba.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x shi ne lambar da ba a sani ba, babu raka'a; x² shi ne murabba'i (x sau kanta). Ka'idar tana cewa x²+5x+6=(x+2)(x+3), don haka tushen shine x=−2 da x=−3.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "Faɗaɗa gefen dama yana mayar da gefen hagu daidai. Tushe daraja ce da ke sa baka sifili. Don haka tushen su ne debe biyu da debe uku. Ba biyu mai kyau da uku mai kyau ba ne.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: -3,
          xMax: 3,
          yMin: -1,
          yMax: 5,
          points: [
            { x: -2, y: 4 },
            { x: -1, y: 1 },
            { x: 0, y: 0 },
            { x: 1, y: 1 },
            { x: 2, y: 4 },
          ],
        },
        caption: "Zanen y = x² parabola ce; kolinta (0, 0) kuma layin y shi ne layin tsakiyar siffarta.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x shi ne lambar da ba a sani ba, babu raka'a; x² shi ne murabba'i (x sau kanta). Faɗaɗawar tana nuna (x+2)(x+3)=x²+2x+3x+6=x²+5x+6.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Kowane ɓangare a bakan farko yana haɗuwa da kowane ɓangare a bakan biyu. Ninkin huɗu su ne x², biyu x, uku x da shida. Ɓangarorin x biyu ninki ne dabam da suka haɗu. Shi yasa coefficient na tsakiya biyar ne.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b da c su ne adadi, babu raka'a; x shi ne abin da ba a sani ba, babu raka'a; Δ shi ne canji, babu raka'a. Ka'idar tana cewa x=(−b±√(b²−4ac))/2a; √ shi ne tushen murabba'i.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "Mai rarrabewa mai kyau yana ba tushe na gaske biyu. Sifili yana ba tushe ɗaya da aka maimaita. Mai rarrabewa mara kyau ba ya ba tushen gaske. Dabara har yanzu tana aiki. Amma tushen murabba'in lambar mara kyau ba ta gaske ba ce.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Warware x² + 5x + 6 = 0 ta hanyar saka a cikin baka.",
      steps: [
        {
          move:
            "Nemi lambobi biyu. Dole su ninka zuwa shida kuma su ƙara zuwa biyar. A nan su ne biyu da uku.",
          why:
            "Lambar da ba ta da harafi ita ce ninkin lambobin biyu a cikin baka. Coefficient na x shi ne jimlarsu. Duba duka sharuɗɗan biyu kafin ka rubuta baka. Hakan yana hana biyun da ya dace da ɗaya kawai.",
        },
        {
          move: "Rubuta daidaiton murabba'i a matsayin (x + 2)(x + 3) = 0.",
          why:
            "Faɗaɗawa yana ba x² da biyar x da shida. Don haka siffar da aka saka a cikin baka daidai take. Daidaiton bai canza ba. Yadda aka rubuta shi kawai ya canza.",
        },
        {
          move:
            "Yi amfani da dokar sifili a ninkawa. Ɗauki x + 2 = 0. Ɗauki x + 3 = 0. Don haka x = −2 ko x = −3.",
          why:
            "Ninki yana sifili ne kawai idan ɓangare ɗaya sifili ne. Don haka kowane baka yana ba daidaiton layi ɗaya. Warware duka yana ba tushe biyu. Tushen suna da debe domin an sa kowane baka daidai da sifili.",
        },
      ],
      answer: "x = −2 ko x = −3",
    },
    {
      id: "w2",
      prompt:
        "Murabba'i yana da tsayi santimita biyar a fi faɗinsa. Yankinsa santimita murabba'i 24. Nemi faɗinsa.",
      steps: [
        {
          move:
            "Bari faɗin ya zama x. Tsayin shi ne x + 5. Rubuta daidaiton yanki x(x + 5) = 24.",
          why:
            "Yanki shine faɗi sau tsayi. Ambaci faɗin da farko. Sai ana iya rubuta tsayi daga mai canji ɗaya. Don haka daidaiton yana da abin da ba a sani ba ɗaya, ba biyu ba.",
        },
        {
          move:
            "Faɗaɗa ka sake tsara: x² + 5x − 24 = 0. Sai saka a cikin baka a matsayin (x + 8)(x − 3) = 0.",
          why:
            "Dole daidaiton ya zama daidai da sifili da farko. Sai kawai za ka iya amfani da dokar sifili a ninkawa. Takwas da debe uku suna ninka zuwa debe ashirin da huɗu. Suna kuma ƙara zuwa biyar.",
        },
        {
          move:
            "Warware bakan: x = −8 ko x = 3. Watsar da −8. Faɗi ba zai iya zama mara kyau ba. Don haka faɗin 3 cm ne.",
          why:
            "Duka darajojin suna warware aljebrar. Ɗaya kawai yana bayanin wannan murabba'in. Duba amsar a kan al'amarin ɓangare ne na warware matsala da aka tsara. Ba ƙari ba ne na zaɓi.",
        },
      ],
      answer: "Faɗin 3 cm ne, don haka tsayin 8 cm ne.",
    },
    {
      id: "w3",
      prompt:
        "Ga x² − 6x + 10 = 0, yi amfani da mai rarrabewa. Ce tushe na gaske nawa ne. Bayyana me wannan yake nufi a zane.",
      steps: [
        {
          move: "Rubuta a = 1, b = −6 da c = 10. Sai saka a b² − 4ac.",
          why:
            "Mai rarrabewa yana aiki ne kawai a siffar ax² + bx + c = 0. Karanta coefficient da farko, tare da alamominsu. Hakan yana hana kuskuren alama kafin ya fara. A nan b shine debe shida, ba shida ba.",
        },
        {
          move: "Lissafa Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "Mai rarrabewa mara kyau yana sa lambar mara kyau a ƙarƙashin tushen murabba'i. Babu lambar gaske da murabba'inta ke ba −4. Don haka dabara ba za ta iya ba tushen gaske ba.",
        },
        {
          move:
            "Mai rarrabewa −4 ne. Don haka babu tushe na gaske. Parabola ba ya ratsa layin x. Kolinsa yana sama da layin.",
          why:
            "Alamar mai rarrabewa tana ƙidaya ratsawar. Mai kyau yana ba biyu. Sifili yana ba ɗaya. Mara kyau yana ba babu. Cika murabba'i yana nuna wannan gaskiyar. Siffar ita ce (x − 3)² + 1. Mafi ƙanƙanta darajarta 1 ce, a x = 3.",
        },
      ],
      answer:
        "Babu tushe na gaske, domin mai rarrabewa −4 ne. Parabola ba ya ratsa layin x.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Idan (x + 2)(x + 3) = 6, to x + 2 = 6. Ko x + 3 = 6.",
      whyItFails:
        "Dokar sifili a ninkawa tana buƙatar ninki ya zama sifili. Shida yana da biyoyin ninkawa da yawa. Don haka ninki na shida ba ya tilasta kowane baka ya zama shida. Sake tsara daidaiton da farko. Dole gefe ɗaya ya zama sifili kafin ka raba bakan.",
      correction:
        "Matsar da kowane ɓangare zuwa gefe ɗaya da farko. Faɗaɗa ka sauƙaƙa. Sai saka maganar da ta zama sifili a cikin baka. Sai kawai ka sa kowane ɓangare sifili.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, don haka x = 4 ko x = 3",
        right: "x² + 5x + 6 = 6 ya zama x² + 5x = 0, don haka x(x + 5) = 0 kuma x = 0 ko x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "Tushen (x + 2)(x + 3) = 0 su ne biyu da uku.",
      whyItFails:
        "Tushe daraja ce da ke sa baka sifili. Bakan x da biyu sifili ne idan x debe biyu ne. Ba sifili ba ne idan x biyu mai kyau ne. Karanta lambobin da ke cikin baka a matsayin tushe yana juya kowace alama.",
      correction:
        "Sa kowane baka daidai da sifili. Warware wannan ƙaramin daidaiton. Tushen yana da alamar da ta saba wa lambar da ke cikin baka.",
      contrast: {
        wrong: "tushen su ne 2 da 3",
        right: "x + 2 = 0 yana ba x = −2, kuma x + 3 = 0 yana ba x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "Daidaiton murabba'i kullum yana da amsoshi biyu. Don haka amsar mai tushe ɗaya dole ta kasance ba ta cika ba.",
      whyItFails:
        "Tushe da aka maimaita daraja ɗaya ce. Mai rarrabewa mara kyau ba ya ba tushen gaske kwata-kwata. Adadin amsoshi na gaske siffa ce ta lanƙwasar. Ba doka ba ce cewa kowane daidaiton murabba'i yana ba lambobi biyu dabam.",
      correction:
        "Yi amfani da mai rarrabewa ko zane da farko. Yanke shawara tushe na gaske nawa ne. Idan mai rarrabewa sifili ne, ce akwai tushe ɗaya da aka maimaita. Idan mara kyau ne, ce babu tushen gaske.",
      contrast: {
        wrong: "kowane daidaiton murabba'i yana da tushe biyu dabam",
        right: "x² − 4x + 4 = (x − 2)² yana da tushe ɗaya da aka maimaita, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Saka a cikin baka ka warware x² + 7x + 12 = 0.",
      hint:
        "Nemi lambobi biyu da suke ninka zuwa goma sha biyu kuma su ƙara zuwa bakwai. Rubuta baka da farko, sai ka sa kowane baka sifili.",
      answer: "(x + 3)(x + 4) = 0, don haka x = −3 ko x = −4.",
      feedback: {
        correct:
          "Uku da huɗu suna ninka zuwa goma sha biyu kuma suna ƙara zuwa bakwai, sa kowane baka sifili kuma yana ba tushen debe biyu.",
        incorrect:
          "Duba duka sharuɗɗan: biyun dole su ninka zuwa goma sha biyu kuma su ƙara zuwa bakwai. Sai ka tuna cewa baka daidai da sifili yana ba x alamar da ta saba wa lambar.",
      },
    },
    {
      id: "p2",
      prompt: "Warware x² − 4x = 0.",
      hint:
        "Akwai lambar da ke cikin ɓangarori biyu, wato x. Cire ta kafin ka nemi baka biyu.",
      answer: "x(x − 4) = 0, don haka x = 0 ko x = 4.",
      feedback: {
        correct:
          "Cirewar lambar da ke cikin duka yana ba ninki daidai da sifili, don haka tushe ɗaya sifili ne ɗayan kuma ya fito daga x debe huɗu daidai da sifili.",
        incorrect:
          "Kada ka raba gefe biyu da x: hakan yana ɓatar da amsar x daidai da sifili. Saka a cikin baka maimakon haka, don ɓangarori biyu su kasance a gani.",
      },
    },
    {
      id: "p3",
      prompt:
        "Tsayin ƙwallo a mita bayan t daƙiƙa shi ne h = 12t − 5t². Yaushe yake komawa ƙasa?",
      hint:
        "Ƙasa ita ce h = 0. Saka gefen dama a cikin baka ta hanyar cire t, sai ka warware ɓangarori biyu.",
      answer: "t(12 − 5t) = 0, don haka t = 0 ko t = 2.4 daƙiƙa.",
      feedback: {
        correct:
          "Amsoshin biyu su ne lokacin jefawa da lokacin saukowa. Tambaya tana neman lokacin komawa, don haka amsar da ba sifili ba ita ce daƙiƙa 2.4.",
        incorrect:
          "Amsoshin biyu daidai ne a lissafi, amma t daidai da sifili lokacin jefawa ne. Komawa ƙasa shine ɗayan tushen.",
      },
    },
    {
      id: "p4",
      prompt:
        "Yi amfani da mai rarrabewa a kan 2x² + 3x + 5 = 0. Tushe na gaske nawa ne? Kada ka warware daidaiton.",
      hint:
        "Gane a = 2, b = 3 da c = 5. Lissafa b² − 4ac ka karanta alamarsa; kada ka ɗauki tushen murabba'i.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Domin mai rarrabewa mara kyau ne, babu tushen gaske.",
      feedback: {
        correct:
          "Ka yi amfani da mai rarrabewa a matsayin ƙidayar tushe na gaske: mara kyau yana nufin parabola ba ya taɓa ratsa layin x, don haka babu darajar x ta gaske da ke sa maganar sifili.",
        incorrect:
          "Duba saka amsar kafin ka fassara alamar: b² = 9 kuma 4ac = 4 × 2 × 5 = 40, don haka Δ = −31. Mai rarrabewa mara kyau yana nufin babu tushen gaske; ba yana nufin tushen suna da mara kyau ba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Sifili na musamman ne. (x + 2)(x + 3) = 0 yana ba x = −2 ko x = −3. Shida ba sifili ba ne. Don haka (x + 2)(x + 3) = 6 ba ya ba x = 4 ko x = 3. Bayyana dalilin da yasa kowane al'amari yake bi.",
      modelAnswer:
        "Sifili na musamman ne. Ninkin lambobi biyu yana sifili ne kawai idan aƙalla lamba ɗaya sifili ce. Don haka ana iya sa kowane baka sifili. Wannan yana ba x = −2 ko x = −3. Shida ba sifili ba ne. Biyoyin lambobi da yawa suna ninka zuwa shida. Don haka ba a tilasta kowane baka ya zama shida. Dole a sake tsara daidaiton da shida don ya zama sifili. Sa'annan kawai za a iya raba ɓangarorinsa.",
      marking: [
        "Ya faɗi dokar sifili a ninkawa: ninki yana sifili ne kawai idan ɓangare sifili ne.",
        "Ya yi amfani da ita daidai ga daidaiton daidai da sifili kuma ya sami tushen debe biyu.",
        "Ya bayyana cewa ninki da ba sifili ba ba ya tilasta kowane ɓangare ya zama wannan ninkin.",
        "Ya gane cewa dole a sake tsara daidaiton biyu zuwa sifili kafin saka a cikin baka.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Warware x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 ko x = 5",
      marking: [
        "Ya saka a cikin baka a matsayin (x − 2)(x − 5) = 0.",
        "Ya sa kowane ɓangare sifili kuma ya ba tushe biyu.",
      ],
      check: {
        accepted: ["x = 2 or x = 5", "x=2 or x=5", "2 or 5", "2, 5"],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Tushe na gaske nawa ne x² − 4x + 5 = 0 yake da su? Yi amfani da mai rarrabewa.",
      modelAnswer: "babu tushe na gaske",
      marking: [
        "Ya saka a = 1, b = −4 da c = 5 a b² − 4ac.",
        "Ya fassara mai rarrabewa mara kyau a matsayin babu tushen gaske.",
      ],
      check: {
        accepted: ["no real roots", "0 real roots", "zero real roots"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Zanen y = x² − 5x + 6 parabola ne. Ambaci yankewar x guda biyu. Yi amfani da mai rarrabewa don tabbatar da tushe na gaske biyu. Ba daidaiton layin tsakiyar siffarsa.",
      modelAnswer:
        "Saka a cikin baka yana ba (x − 2)(x − 3). Don haka yankewar x su ne x = 2 da x = 3. Mai rarrabewa shi ne b² − 4ac = 25 − 24 = 1. Yana da kyau, don haka akwai tushe na gaske biyu dabam. Parabola yana ratsa layin x sau biyu. Layin tsakiyar siffa yana tsakiyar tushen. Wato x = (2 + 3) / 2 = 2.5.",
      marking: [
        "Ya saka a cikin baka ko ya sami yankewar x biyu 2 da 3.",
        "Ya lissafa mai rarrabewa a matsayin 1 kuma ya karanta daraja mai kyau a matsayin tushe na gaske biyu.",
        "Ya ba daidaiton layin tsakiyar siffa x = 2.5, tsakiyar tushen.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Wata hanya murabba'i tana da tsayi mita 2 a fi faɗinta. Yankinta mita murabba'i 35. Gina daidaiton murabba'i ka warware shi. Ambaci faɗin. Bayyana dalilin da yasa aka watsar da amsa ɗaya.",
      modelAnswer:
        "Bari faɗin ya zama x mita. Sa'annan tsayin x + 2 mita ne. Don haka x(x + 2) = 35, wanda yake ba x² + 2x − 35 = 0. Saka a cikin baka yana ba (x + 7)(x − 5) = 0. Don haka x = −7 ko x = 5. Faɗi ba zai iya zama mara kyau ba. Don haka faɗin 5 m ne kuma tsayin 7 m ne. Duba: 5 × 7 = 35 murabba'i mita.",
      marking: [
        "Ya ayyana faɗin a matsayin x ya rubuta tsayin a matsayin x + 2, sannan ya gina x(x + 2) = 35.",
        "Ya sake tsara zuwa x² + 2x − 35 = 0 kuma ya saka a cikin baka daidai a matsayin (x + 7)(x − 5).",
        "Ya sami tushen biyu kuma ya watsar da −7 da dalili game da faɗin zahiri.",
        "Ya ambaci faɗin a matsayin 5 m kuma ya duba yankin.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani dandali murabba'i yana da tsayi mita uku a fi faɗinsa. Dokar tsaro tana cewa yankinsa dole ya kai aƙalla murabba'i mita arba'in. Nemi mafi ƙanƙanta faɗi cikakke lamba da ke biya dokar. Bayyana dalilin da yasa aka watsar da tushen mara kyau.",
      whyItTransfers:
        "Al'amarin ƙayyadaddun ƙira ne a maimakon daidaiton littafi, kuma rashin daidaito yana canza abin da ake ɗauka a matsayin amsa mai karɓuwa. Ɗalibin har yanzu dole ya gina daidaiton murabba'i, ya warware shi, kuma ya fassara tushen a cikin mahallin.",
      answer:
        "Bari faɗin ya zama x, don haka x(x + 3) aƙalla 40 ne. Daidaiton iyaka x² + 3x − 40 = 0 ana saka shi a cikin baka a matsayin (x + 8)(x − 5) = 0, yana ba x = 5 ko x = −8. Mafi ƙanƙanta faɗi cikakke lamba da ke biya dokar 5 m ne; ana watsar da tushen mara kyau domin faɗi ba zai iya zama mara kyau ba.",
      marking: [
        "Ya gina maganar yanki x(x + 3) ya kuma kafa rashin daidaito ko daidaiton iyaka.",
        "Ya warware daidaiton murabba'i daidai kuma ya sami 5 da −8.",
        "Ya watsar da −8 da dalili game da faɗin zahiri.",
        "Ya zaɓi 5 a matsayin mafi ƙanƙanta faɗi cikakke lamba da ke biya dokar yanki.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Saka a cikin baka ka warware x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, don haka x = −3 ko x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Me mai rarrabewa mara kyau yake gaya maka game da zanen daidaiton murabba'i?",
      answer:
        "Parabola ba ya ratsa layin x, don haka daidaiton ba shi da tushen gaske.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Murabba'i yana da faɗi x da tsayi x + 4. Yankinsa 21. Gina ka warware daidaiton, kuma bayyana dalilin da yasa aka watsar da tushe ɗaya.",
      answer:
        "x² + 4x − 21 = 0, don haka (x + 7)(x − 3) = 0 kuma x = 3 ko x = −7. Faɗi dole ya zama mai kyau, don haka x = 3 kuma tsayin 7 ne.",
      when: "month-later",
    },
  ],

  summary: [
    "Tushen daidaiton murabba'i shi ne inda parabola yake haɗuwa da layin x. Yana iya zama biyu, ɗaya ko babu.",
    "Saka a cikin baka yana mai da ninki daidai da sifili zuwa daidaito biyu na layi. Ninki yana sifili ne kawai idan ɓangare sifili ne.",
    "Cika murabba'i yana nuna wurin juyawa. Mai rarrabewa yana gaya maka tushe na gaske nawa ne.",
    "A cikin matsala da aka tsara, warware aljebrar. Sai ka watsar da kowane tushe da al'amarin ba zai yarda da shi ba.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowace magana a cikin kalmomi da alamomi, tare da ambaton baka, kuma ana bayyana tushen zane a matsayin darajojin da ke kan layin x.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kowane misali da aka warware yana bin matakai uku masu suna ɗaya — nemi biyun, rubuta baka, sa kowane ɓangare sifili — don tsarin ya zama sananne yayin da lambobin suke canzawa.",
    },
    {
      need: "colour-vision",
      alternative:
        "Yankunan zanen yanki an yi musu alama da maganganunsu duk da kuma inuwa, don babu ɓangare da ke dogara da launi kawai.",
    },
    {
      need: "motor",
      alternative:
        "Darasin yana buƙatar rubutawa ko zaɓi, ba ja ba; ana iya karanta zanen yanki da zane ba tare da mu'amala ba.",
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
        "Dukan bayani, misalai, horo da kimantawa a wannan darasin na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics kan algebra.",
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
      lessonVersion: "1.1.0",
    },
  ],
};
