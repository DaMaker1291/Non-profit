import type { AuthoredLesson } from "../../../lesson-contract";

// Cika murabba'i hoto ne kafin ya zama hanya. x² + 6x murabba'i ne mai gefe x
// da ƙarin ɗiga biyu daidai na 3 da x, da kuma kusurwa 3 × 3 da ba a cika ba;
// 9 shi ne ɓangaren da ke rufe wannan kusurwa. An gina ka'idar daga siffar.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: completing the square, turning points and solving quadratic equations",
    level: "Key Stage 4, Higher",
    note:
      "An nuna iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE mathematics. Samfurin baranda, misalai, atisaye, awo, aikin canja wuri da tunawa da su na asali ne na OpenMind. Ba a sake buga wani rubutu na tsari, littafi ko jarrabawa ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka cika murabba'i a daidaiton murabba'i kamar x² + bx + c. Ka rubuta shi a matsayin (x + p)² + q. Ka faɗi dalilin da ya sa darajar ba ta canzawa.",
      evidence:
        "Idan aka ba da x² + 6x + 5, ɗalibi ya rubuta (x + 3)² − 4, ya nuna cewa an ƙara 9 a cikin baka kuma an debe 9 a waje, kuma ya duba cewa duka siffofin biyu suna ba da 5 idan x ya zama sifili.",
    },
    {
      statement:
        "Ka karanta wurin juyawa da ƙarami ko girma daga siffar murabba'i da aka cika. Ka yi haka ko da alamar baka ba daidai ba ce.",
      evidence:
        "Domin (x − 4)² − 5, ɗalibi ya faɗi cewa mafi ƙanƙanta shi ne −5 kuma yana faruwa a x = 4, kuma ya bayyana cewa murabba'i ba zai iya zama maras kyau ba.",
    },
    {
      statement:
        "Ka warware daidaiton murabba'i ta hanyar yin cikakken murabba'i. Ka ɗauki duka tushen murabba'i biyu. Ka duba amsar ta sanya daraja.",
      evidence:
        "Domin x² + 4x + 1 = 0, ɗalibi ya kai (x + 2)² = 3, ya rubuta x = −2 + √3 ko x = −2 − √3, kuma ya saka ɗaya daga cikin tushen a cikin daidaiton asali don dubawa.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Ka faɗaɗa (x + 3)². Ka riƙe ɓangaren tsakiya.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. Wannan shi ne x² + 6x + 9. Ƙangarorin 3x guda biyu su ne ninkin tsallakewa. Ka tattara su. Kada ka watsar da su.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Ka warware x² − 5x + 6 = 0 ta hanyar sanya shi maɓallai. Wannan yana nufin rubuta shi a matsayin baka biyu. Ka faɗi abin da amsoshin biyu suke nufi a jadawali.",
        answer:
          "Maɓallan su ne (x − 2)(x − 3). Don haka x = 2 ko x = 3. Waɗannan su ne wurare biyu da baka mai siffar U, wato parabola, yake ratsa layin x.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani baranda murabba'i ne, x mita da x mita. Ana jera ɗiga biyu a gefuna biyu. Kowane ɗiga fadinsa mita 3. Siffar sabuwa kusan murabba'i ce. Amma akwai wani kusurwa murabba'i da ba a cika ba. Ƙigon biyu ba sa haɗuwa a nan. Wannan kusurwa mita 3 da mita 3 ce. Zuwa yanzu yankin shi ne x² + 3x + 3x. Wannan shi ne x² + 6x. Wannan kusurwa ita ce 9 da za ta kammala murabba'in.",
    why:
      "Darasoshi da yawa suna ba da cika murabba'i a matsayin jerin matakai. Ka raba lambar da ke ninka x biyu. Ka ninka ta sau biyu a kanta. Ka ƙara ta. Ka debe ta. Ɗalibi na iya faɗin jerin amma har yanzu ya yi amfani da lambar da ba daidai ba. Baranda yana ba matakan aikin da za ka iya gani. Rabin 6 shi ne fadin kowane ɗiga. Ninka 3 sau biyu a kansa yana ba da kusurwar da ta ɓace. Ƙara da debe 9 ɗaya yana canza rubutu, ba darajar ba. Da zarar siffar ta fahimce ka, wurin juyawa da tushe suna biyo ta.",
  },

  explanation: [
    {
      heading: "Murabba'i da ɗiga biyu daidai suna barin kusurwa a buɗe",
      paragraphs: [
        "x² + 6x ba cikakken murabba'i ba ne. Cikakken murabba'i baka ɗaya ne da aka ninka da kansa. x² murabba'i ne mai gefe x. 6x ɗiga biyu daidai ne, kowanne 3x. Ɗiga ɗaya yana tafiya a gefen ɗaya daga cikin gefuna biyu. Raba 6 zuwa 3 + 3 ba dabara ba ce. Ƙiɗan biyu daidai suke domin siffar farko murabba'i ce. Don haka kowane ɗiga yana ɗaukar rabin lambar da ke ninka x. Siffar ita ce murabba'i, ɗiga biyu da kusurwa da ta ɓace. Shi ne dalilin da ya sa baka ɗaya ba zai iya bayanta ba har yanzu.",
        "Kusurwar da ta ɓace mita 3 da mita 3 ce. Yankinta 9. Ka ƙara wannan kusurwa za ka samu x² + 6x + 9. Wannan murabba'i ne mai gefe x + 3. Faɗaɗawa yana nufin ninka abin da ke cikin baka. Ka faɗaɗa (x + 3)² za ka samu x² + 3x + 3x + 9. Waɗannan su ne ɓangarori huɗu ɗaya: murabba'in, ɗiga biyu da kusurwa. Hoton da faɗaɗawa suna bayyana abu ɗaya. Kowanne yana duba ɗayan. An raba 6 biyu saboda akwai ɗiga biyu daidai. Ba don 6 lamba ce mai sauƙi ba.",
      ],
    },
    {
      heading: "Ka ƙara kusurwa, sannan ka cire ta",
      paragraphs: [
        "Wani lokaci lambar da ba ta da x tana nan tun farko. A x² + 6x + 5, lambar da ba ta da x ita ce 5, ba 9 ba. Lambar da ba ta da x ita ce lamba maras canji. Ka ƙara 9 domin yin cikakken murabba'i. Sannan ka debe 9 nan take. Don haka rubutun shi ne (x² + 6x + 9) − 9 + 5. Canjin biyu suna soke juna. Darajar ɗaya ce ga kowane x. Baka yanzu cikakken murabba'i ne. Lambobin da suka rage ana iya haɗa su.",
        "Amsar ita ce (x + 3)² − 4. Baka ita ce murabba'in da aka cika. −4 shi ne abin da ya rage. 9 da aka ƙara yana fita, 5 kuma yana shiga. Lambar da ke ninka x ita ce lambar da ke gaban x. Ka'idar tana cikin layi ɗaya. Ka raba lambar da ke ninka x biyu. Ka ninka wannan rabin sau biyu a kansa. Ka saka rabin a cikin baka. Ka debe murabba'in daga lambar maras canji. Domin x² + 6x + 5 rabin shi ne 3. Murabba'insa 9. Sannan 5 − 9 = −4. Siffar ita ce (x + 3)² − 4.",
        "Alamar rabin tana bin alamar ɓangaren x. Domin x² − 6x rabin shi ne −3. Don haka baka ita ce (x − 3)². Murabba'in da ake debewa har yanzu 9 ne. Rubuta (x + 3)² domin x² − 6x ba ƙaramin kuskure ba ne. Ka faɗaɗa shi, ɓangaren tsakiya zai zama +6x. Alamar ba daidai ba ce, don haka maganar ta canza. Layin faɗaɗawa ɗaya yana kama wannan kuskuren. Shi ne dalilin da ya sa hanyar take ƙarewa da dubawa, ba da amsar da aka haddace ba.",
      ],
    },
    {
      heading: "Murabba'in da aka cika yana nuna wurin juyawa",
      paragraphs: [
        "Murabba'i ba ya zama maras kyau. (x + 3)² sifili ne a x = −3. Yana da kyau a duk sauran wurare. Don haka (x + 3)² − 4 aƙalla −4 ne. Yana kaiwa −4 kawai idan baka ya zama sifili. Wannan yana faruwa a x = −3. Don haka wurin juyawa shi ne (−3, −4). Wurin juyawa shi ne mafi ƙasƙanci ko mafi girma na baka. Layin tsaye da ke ratsa shi shi ne layin tsakiya. Baka yana yin kwatance a kowane gefen wannan layin. Wannan mafi ƙanƙanta ne, kuma ba ka buƙatar tebur ko hoto. Lambar da ke bayan baka ita ce mafi ƙanƙantar daraja. Lambar da ke mai da baka sifili ita ce x-coordinate. Alamarta akasin alamar baka ce.",
        "Idan an debe murabba'in, amsar tana juyawa. 5 − (x − 2)² yana da mafi girman 5 a x = 2. Murabba'i aƙalla sifili ne, kuma kana debe shi. Don haka saman baka shi ne 5. Alamar da ke gaban baka ita ce ke tantance mafi ƙanƙanta ko mafi girma. Alamar da ke cikin baka ita ce ke tantance x-coordinate. Ka raba waɗannan alamomi biyu. Wannan shi ne mafi yawan ƙwarewar.",
      ],
    },
    {
      heading: "Wannan mataki ɗaya yana warware daidaito",
      paragraphs: [
        "Cika murabba'i yana kuma warware daidaito waɗanda ba a iya sanya su maɓallai ba. Ka fara da x² + 4x + 1 = 0. Daidaito yana da alamar daidai, kuma yana neman darajojin x. Ka rubuta gefen hagu a matsayin (x + 2)² − 3. Ka matse −3 zuwa wancan gefe: (x + 2)² = 3. Murabba'in da ya yi daidai da 3 yana da tushen murabba'i biyu. Tushen murabba'i shi ne lambar da ninkinta sau biyu a kanta yake ba da darajar. Tushen su ne +√3 da −√3. Don haka x + 2 = √3 ko x + 2 = −√3. Wannan yana ba da x = −2 + √3 ko x = −2 − √3. Ɗaukar tushen tabbatacce kawai yana ɓatar da amsa ɗaya. Wannan asara ɗaya ce da barin ± a cikin tsarin daidaiton murabba'i.",
        "Tsarin daidaiton murabba'i shi ne wannan aiki da aka yi sau ɗaya da haruffa. Daidaiton murabba'i magana ce da ke ɗauke da x². Ka raba da a. Ka cika murabba'i da lambobin gaba na gaba. Tsarin yana bayyana tare da ± domin murabba'i yana da tushe biyu. Shi ne dalilin da ya sa tsarin ba ya buƙatar wata hujja daban domin a yarda da shi. Wannan hanyar ce da haruffa maimakon lambobi. Ƙangaren da ke ƙarƙashin tushe shi ne yake tantance tushen biyu. Suna iya zama na gaske, maimaituwa ko babu su. Jadawali yana nuna wannan gaskiya ɗaya.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "Baranda murabba'i ne mai gefe x, tare da ɗiga biyu na 3 da x. Kusurwar 3 da 3 ce, don haka yankinta 9. Kusurwar da aka yi wa alama ita ce ɓangaren da ke mai da siffar mai kusurwa zuwa murabba'i.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "Murabba'in x² da ɗigan 3x guda biyu suna yin x² + 6x. 9 da aka yi wa alama yana rufe kusurwar. Murabba'in da aka cika yana da gefe x + 3 da yanki (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "Murabba'in x² da ɗigan 3x guda biyu su ne siffar da ba ta cika ba. Kusurwar 3 da 3 ce kawai ta ɓace. An zana ta a cike. Ƙara 9 nata yana kammala murabba'i mai gefe x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Idan maganar tana riga da lambas maras canji, ka ƙara kusurwar da ta ɓace sannan ka sake debe ta. Canjin biyu suna soke juna. Darajar ba ta canzawa, baka kuma ya zama cikakken murabba'i.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "9 yana shiga cikin murabba'i sannan yana fita kai tsaye. A x = 0 duka siffofin biyu suna ba da 5. Wannan shi ne dubawa cewa darajar ba ta canza ba.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "Murabba'in da aka cika kwafi ne na y = x² da aka matsar. Baka yana matsar da baka a gefe. Lambar maras canji tana matsar da shi sama ko ƙasa. Don haka za ka iya karanta wurin juyawa daga lambobin.",
      notation: "y = (x + 3)² − 4   ·   turning point (−3, −4)",
      caption:
        "Murabba'in sifili ne a x = −3, don haka mafi ƙasƙanci yana nan. −4 da ke bayan baka yana matsar da dukan baka ƙasa da 4. Don haka −4 shi ne mafi ƙanƙantar daraja.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka rubuta x² + 6x + 5 a matsayin (x + p)² + q. Ka faɗi wurin juyawa.",
      steps: [
        {
          move: "Ka raba lambar da ke ninka x biyu. Rabin 6 shi ne 3. Don haka baka ita ce (x + 3).",
          why:
            "6x ɗiga biyu ne na 3x. Rabin lambar da ke ninka x yana ba da tsawon da aka ƙara wa x. Baka yana amfani da wannan rabin, ba 6 duka ba.",
        },
        {
          move: "Ka ninka rabin sau biyu a kansa: 3² = 9. Ka ƙara 9 cikin murabba'i sannan ka debe 9 a waje.",
          why:
            "9 ita ce kusurwar da ta ɓace. Ƙararta yana kammala murabba'in. Debe 9 ɗaya yana riƙe darajar.",
        },
        {
          move:
            "Ka rubuta (x + 3)² domin x² + 6x + 9. Sannan ka haɗa lambobin da ba su da x: (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "Baka yanzu cikakken murabba'i ne. Lambobin da suka rage su ne −9 da kuma 5 na asali. Suna haɗuwa zuwa −4.",
        },
        {
          move: "Baka sifili ne a x = −3. Don haka mafi ƙanƙanta shi ne −4. Wurin juyawa shi ne (−3, −4).",
          why:
            "Murabba'i ba ya zama maras kyau. Ƙaramin daraja shi ne lambar maras canji da ke bayan baka. x-coordinate ita ce ke mai da baka sifili.",
        },
      ],
      answer: "(x + 3)² − 4; wurin juyawa (−3, −4), mafi ƙanƙanta.",
    },
    {
      id: "w2",
      prompt: "Ka rubuta x² − 8x + 11 a siffar murabba'i da aka cika. Ka faɗi mafi ƙanƙantar darajarsa.",
      steps: [
        {
          move: "Ka raba −8 biyu ka samu −4. Don haka baka ita ce (x − 4).",
          why:
            "Alamar rabin tana bin alamar ɓangaren x. (x + 4) zai faɗaɗa zuwa +8x a tsakiya. Wannan alamar ba daidai ba ce.",
        },
        {
          move: "Ka ninka −4 sau biyu a kansa ka samu 16. Ka ƙara 16 ka debe 16.",
          why:
            "Murabba'in rabin maras kyau tabbatacce ne. Kusurwar da ta ɓace tana da yanki 16. Ƙara da debe lamba ɗaya yana riƙe darajar.",
        },
        {
          move: "Ka rubuta (x − 4)² − 16 + 11. Wannan shi ne (x − 4)² − 5.",
          why:
            "Ƙangarorin farko uku suna yin murabba'in da aka cika. Lambobin biyu suna haɗuwa zuwa −5.",
        },
        {
          move: "Baka sifili ne a x = 4. Don haka mafi ƙanƙanta shi ne −5, a wurin (4, −5).",
          why:
            "Murabba'i sifili ne a x = 4 kuma tabbatacce ne a sauran wurare. Wannan yana sa dukan maganar ta fi ƙanƙanta a nan.",
        },
      ],
      answer: "(x − 4)² − 5; mafi ƙanƙanta −5 a x = 4, wurin juyawa (4, −5).",
    },
    {
      id: "w3",
      prompt: "Ka warware x² + 4x + 1 = 0 ta hanyar cika murabba'i.",
      steps: [
        {
          move: "Rabin 4 shi ne 2. Don haka ka fara da (x + 2)².",
          why:
            "4 yana rabuwa zuwa ɗiga biyu daidai na 2x. Shi ne dalilin da ya sa baka yake amfani da 2, ba 4 ba.",
        },
        {
          move:
            "Ka ƙara 4 ka debe 4. Don haka x² + 4x + 1 ya zama (x + 2)² − 4 + 1. Wannan shi ne (x + 2)² − 3.",
          why:
            "4 yana kammala murabba'in. 4 ɗaya yana fita, kuma 1 na asali yana cikin −3.",
        },
        {
          move: "Ka sa murabba'in ya kai sifili: (x + 2)² − 3 = 0. Don haka (x + 2)² = 3.",
          why:
            "Matsar da lambar yana keɓe murabba'in. Ana iya ɗaukar tushe biyu daga wannan siffar.",
        },
        {
          move:
            "Ka ɗauki tushe biyu: x + 2 = √3 ko x + 2 = −√3. Don haka x = −2 + √3 ko x = −2 − √3.",
          why:
            "Duka √3 da −√3 suna ba da 3 idan aka ninka su sau biyu a kansu. Ɗaukar tushe ɗaya zai ɓatar da amsa ɗaya.",
        },
      ],
      answer: "x = −2 + √3 ko x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)² shi ne x² + 9, domin ninka baka sau biyu a kansa yana ninka kowane ɓangare sau biyu.",
      whyItFails:
        "Ninka baka sau biyu a kansa yana nufin ninka dukan baka da kansa. (x + 3)(x + 3) = x² + 3x + 3x + 9. Ƙangarorin 3x guda biyu su ne ɗiga a baranda. Barin su yana cire dukan ɓangaren tsakiya. A x = 1 murabba'in daidai shi ne 16. x² + 9 yana ba da 10. Don haka ka'idar ta riga ta kasa a darajar da za ka iya dubawa.",
      correction:
        "Ka rubuta baka sau biyu. Ka ninka kowane ɓangare na farko da kowane ɓangare na biyu. Sakamakon yana da ɓangaren tsakiya sai dai idan ninkin tsallakewa sun soke juna. Suna soke juna kawai a bambancin murabba'i biyu.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 yana zama (x + 3)² − 9. Dalilin da aka ba: 9 ita ce lambar da aka debe.",
      whyItFails:
        "Debewa yana cire kusurwar da aka ƙara. Amma an bar +5 na asali a waje. Don haka maganar ba ta zama daidai da wadda ka fara da ita ba. Ka sa x = 0 a duka biyu. Na asali yana ba da 5. (x + 3)² − 9 yana ba da 0. Lambar da ta rage dole ta haɗa da 5 da kuma 9 da aka debe.",
      correction:
        "Bayan cika murabba'i, ka haɗa dukan lambobin da suka rage. A nan −9 + 5 = −4. Don haka siffar ita ce (x + 3)² − 4. Ka sa x = 0: 9 − 4 = 5, kamar yadda ake buƙata.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "Baka domin x² − 6x + 5 ita ce (x + 3)². Dalilin da aka ba: rabin 6 shi ne 3.",
      whyItFails:
        "Rabin −6 shi ne −3, ba +3 ba. Alamar tana cikin ɓangaren x, don haka tana shiga cikin baka. Ka faɗaɗa (x + 3)², ɓangaren tsakiya zai zama +6x. Na asali yana da −6x. Wannan alamar ba daidai ba ce. Duban faɗaɗawa yana kama wannan kafin a yi amfani da siffar da ba daidai ba.",
      correction:
        "Ka raba lambar da ke ninka x mai alama biyu: −6 ÷ 2 = −3. Don haka baka ita ce (x − 3)². Ka faɗaɗa abin da ka zaba. Ɓangaren tsakiya dole ya dawo da alamar asali.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka rubuta x² + 10x + 7 a siffar murabba'i da aka cika. Ka faɗi mafi ƙanƙantar daraja.",
      hint:
        "Rabin 10 shi ne 5, don haka ka fara da (x + 5)². Ka ninka 5 sau biyu a kansa, sannan ka ƙara shi ka debe shi kafin ka haɗa lambobin da ba su da x.",
      answer: "(x + 5)² − 18; mafi ƙanƙanta shi ne −18 a x = −5.",
      feedback: {
        correct:
          "Ka raba 10 biyu, ka ninka 5 sau biyu ka samu 25, kuma ka haɗa −25 + 7 ka bar −18. Baka sifili ne a x = −5, don haka −18 shi ne mafi ƙanƙanta.",
        incorrect:
          "Baka ya kamata ta zama (x + 5)² kuma murabba'in da ake debe shi ne 25. Haɗa −25 da 7 na asali yana ba da −18, ba 7 ko −25 ba.",
      },
    },
    {
      id: "p2",
      prompt: "Ka rubuta x² − 4x + 1 a siffar murabba'i da aka cika. Ka faɗi wurin juyawarsa.",
      hint:
        "Rabin −4 shi ne −2, don haka baka tana amfani da alamar debe. Ka ninka −2 sau biyu a kansa ka samu 4, sannan ka ƙara 4 ka debe 4.",
      answer: "(x − 2)² − 3; wurin juyawa shi ne (2, −3), mafi ƙanƙanta.",
      feedback: {
        correct:
          "Baka ita ce (x − 2)² kuma lambobin da ba su da x suna haɗuwa zuwa −3. Baka sifili ne a x = 2, don haka mafi ƙanƙanta shi ne −3.",
        incorrect:
          "Rabin −4 shi ne −2, don haka baka ita ce (x − 2), ba (x + 2) ba. Bayan debe 4 da ƙara 1 na asali, lambar maras canji ita ce −3.",
      },
    },
    {
      id: "p3",
      prompt: "Ka warware x² + 6x + 2 = 0 ta hanyar cika murabba'i.",
      hint:
        "Rabin 6 shi ne 3. Ka rubuta (x + 3)², ka debe 9, ka kuma haɗa 2 na asali. Sannan ka keɓe murabba'in ka ɗauki tushe biyu.",
      answer: "(x + 3)² = 7, don haka x = −3 + √7 ko x = −3 − √7.",
      feedback: {
        correct:
          "Cika murabba'i yana ba da (x + 3)² − 7 = 0. Ɗaukar tushen murabba'i biyu yana ba da amsoshin daidai guda biyu.",
        incorrect:
          "Murabba'in da aka cika shi ne (x + 3)² − 7, ba (x + 3)² − 9 ba. Bayan matsar da 7 zuwa wancan gefe, ka ɗauki tushen tabbatacce da maras kyau; in ba haka ba za a ɓatar da amsa ɗaya.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Wace lamba za ka ƙara ka kuma debe domin cika murabba'i a x² + 12x?",
      modelAnswer: "36",
      marking: [
        "Yana raba lambar da ke ninka x, 12, biyu ya samu 6.",
        "Yana ninka rabin sau biyu a kansa ya samu 36, wadda ita ce kusurwar da ta ɓace.",
      ],
      check: {
        accepted: ["36", "36.0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "An rubuta x² − 10x + 27 a matsayin (x − 5)² + q. Menene mafi ƙanƙantar daraja?",
      modelAnswer: "2",
      marking: [
        "Yana cika murabba'i: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Yana karanta mafi ƙanƙanta a matsayin lambar maras canji da ke bayan murabba'in, wadda ita ce 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Ƙara 9 sannan debe 9 yana ƙara sifili. Ka bayyana dalilin da ya sa x² + 6x + 5 ba ya canzawa. Ka faɗi dalilin da ya sa (x + 3)² ba x² + 9 ba ce. Ka yi amfani da sanya daraja ɗaya domin kowane batu.",
      modelAnswer:
        "Ƙara 9 da debe 9 ƙara sifili ne. Don haka darajar ɗaya ce ga kowane x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. A x = 0 na asali yana ba da 5. Siffar da aka cika tana ba da 9 − 4. Wannan ma 5 ne. Amma (x + 3)² yana nufin (x + 3)(x + 3). Wannan yana faɗaɗawa zuwa x² + 3x + 3x + 9. Don haka shi ne x² + 6x + 9, ba x² + 9 ba. A x = 1 baka yana ba da 16. x² + 9 yana ba da 10. Ƙangarorin tsallakewa ba na zaɓi ba ne.",
      marking: [
        "Yana bayyana cewa ƙara da debe lamba ɗaya ƙara sifili ne, don haka darajar ba ta canzawa.",
        "Yana nuna siffar murabba'i da aka cika (x + 3)² − 4 da kuma sanya daraja da ya yi daidai da na asali.",
        "Yana faɗaɗa (x + 3)² zuwa x² + 6x + 9, yana ambaton ƙangarorin tsallakewa biyu.",
        "Yana amfani da sanya daraja na lamba don nuna cewa x² + 9 bai yi daidai da murabba'in ba.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Jadawalin y = (x + 3)² − 4 yana da wurin juyawa. Ka faɗi wuraren daidaitawarsa da layin tsakiyarsa. Ka bayyana yadda murabba'in da aka cika yake nuna cewa −4 shi ne mafi ƙanƙanta.",
      modelAnswer:
        "Wurin juyawa shi ne (−3, −4). Layin tsakiya shi ne layin tsaye x = −3 da ke ratsa wannan wurin. Murabba'i ba ya zama maras kyau. Don haka (x + 3)² aƙalla 0 ne ga kowane x. Ƙara −4, y kuma aƙalla −4 ne. Ana kaiwa darajar −4 idan x + 3 = 0. Wannan shi ne x = −3. Don haka −4 shi ne mafi ƙanƙanta, ba wani wuri kawai a kan baka ba.",
      marking: [
        "Yana faɗin wurin juyawa (−3, −4).",
        "Yana ba da layin tsakiya x = −3.",
        "Yana bayyana cewa (x + 3)² ba ya zama maras kyau, don haka y aƙalla −4 ne kuma yana kaiwa wannan darajar a x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani gidan wasan kwaikwayo yana lissafin ribarsa ta wata a ɗaruruwan fam a matsayin P = 80x − 2x² − 600, inda x shi ne farashin tikiti a fam. Ka cika murabba'i domin nemo farashin da ke ba da riba mafi yawa. Ka faɗi ribar mafi yawa. Ka bayyana dalilin da ya sa dole a fara fitar da −2.",
      whyItTransfers:
        "Daidaiton murabba'i yana da lambar farko −2 kuma yana bayyana mafi girma maimakon mafi ƙanƙanta, don haka ɗalibi dole ya fitar da maɓalli kafin cika murabba'i kuma ya fassara baka maras kyau daidai. Yanayin yana kuma buƙatar a faɗi amsar a fam da kuma a matsayin farashi, ba a matsayin wurin aljebra kawai ba.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. Baka sifili ne a x = 20, kuma lambar farko maras kyau tana mai da wurin juyawa mafi girma, don haka ribar mafi yawa ita ce ɗaruruwan fam 200, wato £20,000, a farashin tikiti £20. An fara fitar da −2 domin ka'idar cika murabba'i tana ɗaukan lambar farko ta zama 1; barin ta a ciki zai mai da baka ta faɗaɗa zuwa −2x² maimakon x².",
      marking: [
        "Yana fitar da −2 kafin cika murabba'i.",
        "Yana samun P = −2(x − 20)² + 200.",
        "Yana karanta mafi girma a matsayin ɗaruruwan fam 200, ko £20,000.",
        "Yana faɗin farashin tikiti £20 kuma ya bayyana dalilin da ya sa lambar farko maras kyau take mai da wannan mafi girma.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka rubuta x² + 8x + 7 a siffar murabba'i da aka cika.",
      answer: "(x + 4)² − 9, domin rabin 8 shi ne 4 kuma 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka warware (x − 2)² = 5, ka ba da tushe biyu.",
      answer: "x = 2 + √5 ko x = 2 − √5; ana buƙatar alamomi biyu domin duka suna ba da 5 idan aka ninka su sau biyu a kansu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Ka rubuta x² − 12x + 32 a siffar murabba'i da aka cika kuma ka faɗi wurin juyawarsa.",
      answer:
        "(x − 6)² − 4, don haka wurin juyawa shi ne (6, −4) kuma mafi ƙanƙanta ne.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx murabba'i ne mai gefe x tare da ɗiga biyu daidai. Rabin b shi ne fadin ɗigan. Ninka wannan rabin sau biyu a kansa yana ba da kusurwar da ta ɓace.",
    "Domin cika murabba'i, ka ƙara kusurwar a cikin baka. Ka debe lambar ɗaya a waje. Sannan ka haɗa lambobin da ba su da x.",
    "Siffar (x + p)² + q tana da wurin juyawa a (−p, q). Murabba'i ba ya zama maras kyau. Don haka q mafi ƙanƙanta ne idan an ƙara baka. Mafi girma ne idan an debe baka.",
    "Warware wannan hanya yana yin cikakken murabba'i sannan ya ɗauki tushe biyu. Lambar tabbatacce tana da tushen murabba'i tabbatacce da maras kyau.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowace magana ta murabba'i da aka cika a cikin kalmomi da kuma alamu: “x da uku, duka a murabba'i, a debe hudu”, don kada baka da lambar da aka debe su zama kamar ɓangarori daban.",
    },
    {
      need: "dyslexia",
      alternative:
        "An shimfiɗa hanyar a cikin matakai huɗu gajeru masu suna — raba biyu, ninka sau biyu, daidaita, karanta — tare da layi ɗaya ga kowane mataki maimakon jerin alamu mai cunkoso.",
    },
    {
      need: "colour-vision",
      alternative:
        "Samfurin baranda na tsari yana yi wa 9 alama da darajarsa banda inuwa, don haka ana iya gane kusurwar da aka ƙara ba tare da dogaro da launi kaɗai ba.",
    },
    {
      need: "motor",
      alternative:
        "Duk amsoshi ana rubuta su a cikin akwatunan rubutu na yau da kullun; hoton karantawa ne kawai kuma ba a buƙatar jawo ko matsar da alƙalami daidai.",
    },
    {
      need: "low-vision",
      alternative:
        "Hoton da bayaninsa ana rubuta su da girman rubutun bayanin, kuma bayanin yana faɗin murabba'in da aka cika a cikin kalmomi ga ɗalibin da ba zai iya karanta zane ba.",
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
        "Dukkan bayanin koyarwa, samfurin baranda, misalai, atisaye, awo, canja wuri da tunawa da su na asali ne na OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE mathematics game da algebra da daidaiton murabba'i.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-12",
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
