import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the work, power and efficiency lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  conceptId: "work-power",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, makamashi: aiki, iko da inganci",
    level: "Matakin Maɓalli na 4",
    note: "An ambaci iyakar abin koyarwa daga abin da aka wallafa na GCSE Physics game da aiki, iko da inganci. Misalan ɗagawa da injina na asali ne.",
  },
  objectives: [
    {
      statement:
        "Ka lissafta aikin da aka yi idan ƙarfi ya motsa abu nisa a alkiblar ƙarfin.",
      evidence:
        "Ga abu mai nauyin 2 kg da aka ɗaga da 1.5 m, ɗalibin yana lissafta aikin da aka yi a kan ƙarfin nauyi a matsayin 29.4 J.",
    },
    {
      statement:
        "Ka lissafta iko a matsayin aikin da aka yi a raba da lokaci, kuma ka faɗi raka'arsa.",
      evidence:
        "Ɗalibin ya gano cewa yin aikin 29.4 J a cikin 0.5 s yana buƙatar 58.8 W.",
    },
    {
      statement:
        "Ka lissafta inganci a matsayin fitarwa mai amfani a raba da jimillar shigarwa, kuma ka bayyana inda sauran makamashin yake zuwa.",
      evidence:
        "Ɗalibin ya gano inganci na 0.75 ga inji da ke amfani da 200 J don ba da aikin da amfani na 150 J, kuma ya bayyana cewa an canja joule 50 ɗin da suka rage zuwa muhalli.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "Menene ka'idar adana makamashi?",
        answer:
          "Ba a iya ƙirƙirar makamashi ko lalata shi; ana canza shi tsakanin wuraren ajiya, jimillar kuma tana nan ba ta canzawa.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question: "Menene makamashin ajiyar nauyi, kuma yaya ake lissafta shi?",
        answer:
          "Makamashin da wani abu yake adanawa idan an ɗaga shi a cikin filin ƙarfin nauyi; kusa da Duniya shi ne mgh.",
        targets: ["energy-conservation"],
      },
    ],
  },
  introduction: {
    hook: "Ɗaga akwati zuwa kan shelf da ɗaukar shi a kan tsani na iya yin adadin aiki ɗaya a kan ƙarfin nauyi, amma tsanin yana ɗaukar lokaci mai tsawo. Aiki yana auna makamashin da ƙarfi yake canjawa; iko kuma yana auna saurin da wannan canjin yake faruwa. Fitilar 60 W tana canja 60 J kowane daƙiƙa, yayin da tukunyar lantarki mai 1,200 W take canja wannan 60 J ɗin a cikin kashi ɗaya bisa ashirin na daƙiƙa.",
    why: "Yawancin lokuta ana ɗaukar aiki da iko a matsayin sunaye ɗaya na ƙoƙari, wanda yake ɓoye ilimin kimiyyar lissafi. Aiki shi ne ƙarfi sau gusarwa a alkiblar ƙarfin, don haka ɗaukar akwati a kwance ba ya yin aiki a kan ƙarfin nauyi ko da yake yana gajiya. Iko shi ne saurin canjin makamashi, kuma inganci yana kwatanta fitarwa mai amfani da jimillar shigarwa.",
  },
  explanation: [
    {
      heading: "Aiki shi ne ƙarfi sau gusarwa a alkiblar ƙarfin",
      paragraphs: [
        "Ƙarfi yana yin aiki idan ya motsa wani abu a kan layinsa. Ka'idar ita ce W = Fs. F shi ne ƙarfi a newton, kuma s ita ce gusarwa a mita. Dole a auna gusarwar a alkiblar ƙarfin. Raka'ar ita ce joule, wadda take daidai da newton mita ɗaya. Ka ɗaga abu mai nauyin 2 kg da 1.5 m. Ƙarfin nauyinsa shi ne 2 × 9.8 = 19.6 N. Sa'an nan aikin shi ne 19.6 × 1.5 = 29.4 J. Wannan aikin shi ne makamashin da aka canja zuwa wurin ajiyar nauyi. Ka sauke abin da wannan nisa kuma wurin ajiyar zai mayar da makamashin.",
        "Dole ƙarfi da gusarwa su dosa hanya ɗaya kafin a ƙidaya dukan nisan. Akwatin da aka ɗauka a kwance a cikin ɗaki ba ya samun wani tsayi. Ƙarfin nauyinsa yana ja a tsaye zuwa ƙasa, amma motsin yana gefe. Su biyun suna madaidaici ga juna, don haka ƙarfin nauyin ba ya yin aiki. Ka'idar tana ɗaukar cewa ƙarfin yana nan ba ya canzawa. Tana kuma ɗaukar cewa ƙarfin yana dosa ga motsi. Idan ba haka ba, yi amfani da sashen ƙarfin da yake kan wannan layin kawai. Keken da aka tura a kan bene ita ce misali mai sauƙi. Turawa tana aiki a alkiblar motsi, don haka ana ƙidaya dukan turawar. Gogayya tana aiki a akasin hanya, don haka gogayya tana yin aiki mara kyau. Mai ɗaukar akwatin har yanzu yana gajiya. Igiyoyin tsoka suna yin aikin ciki, wannan kuma wani ƙarfi ne dabam.",
      ],
      taught: {
        paragraphs: [
          "Ƙarfi yana yin aiki idan ya motsa wani abu a kan layinsa. Ka'idar ita ce W = Fs. F shi ne ƙarfi a newton, kuma s ita ce gusarwa a mita. Dole a auna gusarwar a alkiblar ƙarfin. Raka'ar ita ce joule, wadda take daidai da newton mita ɗaya.",
          "Ka ɗaga abu mai nauyin 2 kg da 1.5 m. Ƙarfin nauyinsa shi ne 2 × 9.8 = 19.6 N. Sa'an nan aikin shi ne 19.6 × 1.5 = 29.4 J. Wannan aikin shi ne makamashin da aka canja zuwa wurin ajiyar nauyi. Ka sauke abin da wannan nisa kuma wurin ajiyar zai mayar da makamashin.",
          "Dole ƙarfi da gusarwa su dosa hanya ɗaya kafin a ƙidaya dukan nisan. Akwatin da aka ɗauka a kwance a cikin ɗaki ba ya samun wani tsayi. Ƙarfin nauyinsa yana ja a tsaye zuwa ƙasa, amma motsin yana gefe. Su biyun suna madaidaici ga juna, don haka ƙarfin nauyin ba ya yin aiki.",
          "Ka'idar tana ɗaukar cewa ƙarfin yana nan ba ya canzawa. Tana kuma ɗaukar cewa ƙarfin yana dosa ga motsi. Idan ba haka ba, yi amfani da sashen ƙarfin da yake kan wannan layin kawai. Keken da aka tura a kan bene ita ce misali mai sauƙi. Turawa tana aiki a alkiblar motsi, don haka ana ƙidaya dukan turawar. Gogayya tana aiki a akasin hanya, don haka gogayya tana yin aiki mara kyau.",
          "Mai ɗaukar akwatin har yanzu yana gajiya. Igiyoyin tsoka suna yin aikin ciki, wannan kuma wani ƙarfi ne dabam.",
        ],
        keyTerms: ["aiki", "gusarwa", "joule"],
        question:
          "Ƙarfi na 50 N ya motsa wani akwati da 4 m a alkiblar ƙarfin. Nawa ne aikin da aka yi?",
        choices: [
          {
            text: "200 J",
            correct: true,
            why: "W = F s = 50 N × 4 m = 200 J.",
          },
          {
            text: "54 J",
            correct: false,
            why: "Ka ninka ƙarfi da nisa; kada ka haɗa su.",
          },
          {
            text: "12.5 J",
            correct: false,
            why: "Wannan yana raba ƙarfi da nisa maimakon ninkawa.",
          },
          {
            text: "200 N",
            correct: false,
            why: "Ana auna aiki a joule, ba a newton ba.",
          },
        ],
        why: "Aiki shi ne ƙarfi a ninka da gusarwa a alkiblar ƙarfin.",
        rule: "Aiki shi ne W = Fs, ana auna shi a joule, kuma gusarwa a alkiblar ƙarfin kawai ake ƙidaya.",
        quickGo: {
          prompt:
            "Akwati ana ɗaukarsa a kwance a cikin ɗaki a tsayin da bai canzawa. Nawa ne aikin da ƙarfin nauyi yake yi a kansa?",
          choices: [
            {
              text: "Sifili, domin ƙarfin nauyi yana madaidaici da motsi",
              correct: true,
              why: "Ƙarfin nauyi yana ja zuwa ƙasa, motsin kuma gefe, don haka babu gusarwa a alkiblar ƙarfin.",
            },
            {
              text: "m g h, domin akwatin yana da nauyi",
              correct: false,
              why: "Tsayin bai canza ba, don haka gusarwar tsaye sifili ce.",
            },
            {
              text: "Daidai da ƙarfi sau tsayin ɗakin",
              correct: false,
              why: "Ƙarfi da gusarwa suna madaidaici ga juna, don haka samfurinsu a kan ƙarfin sifili ne.",
            },
            {
              text: "Aiki mara kyau",
              correct: false,
              why: "Ƙarfin nauyi yana yin aiki sifili a nan, ba aiki mara kyau ba.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "W = Fs",
          meaning: "W shi ne aiki a joule, F shi ne ƙarfi a newton, kuma s ita ce gusarwa a mita a alkiblar ƙarfin.",
          example: "Ƙarfin nauyi na 19.6 N da aka ɗaga da 1.5 m yana ba da W = 19.6 × 1.5 = 29.4 J.",
        },
      },
    },
    {
      heading: "Iko shi ne saurin yin aiki",
      paragraphs: [
        "Iko shi ne P = W/t, kuma ana auna shi a watt. Watt ɗaya shi ne joule ɗaya a kowane daƙiƙa. Idan ka yi aikin 29.4 J a cikin 0.5 s, kana buƙatar 58.8 W. Idan ka yi wannan aikin a cikin 2 s, kana buƙatar 14.7 W kawai. Makamashin da aka canja ɗaya ne. Sai saurin canjin kawai ya canza. Fitilar 60 W tana canja 60 J kowane daƙiƙa. Tukunyar lantarki mai 1,200 W tana canja 60 J a cikin kashi ɗaya bisa ashirin na daƙiƙa. Injin da ke da iko mafi girma ba koyaushe yake yin aiki mafi yawa ba. Yana yin aikin ɗaya da sauri.",
        "Wannan ra'ayi yana aiki ga kowane wurin ajiya ko canja wuri. Ikokin lantarki shi ne P = VI. Ikon injina ga ƙarfin da baya canzawa shi ne P = Fv. Babban ra'ayin da ke tattare da su shi ne makamashi a kowane daƙiƙa. Wannan lissafin yana ɗaukar cewa saurin canjin makamashi baya canzawa. Lifta da ke hawa a sauri mai tsayawa tana da ikon da baya canzawa. Lifta da take farawa daga tsayawa ba ta da haka. Idan saurin ya canza, yi amfani da matsakaicin iko maimakon. Kana kuma iya lissafta makamashin kowane sashe sannan ka haɗa su.",
      ],
      taught: {
        paragraphs: [
          "Iko shi ne P = W/t, kuma ana auna shi a watt. Watt ɗaya shi ne joule ɗaya a kowane daƙiƙa. Idan ka yi aikin 29.4 J a cikin 0.5 s, kana buƙatar 58.8 W. Idan ka yi wannan aikin a cikin 2 s, kana buƙatar 14.7 W kawai.",
          "Makamashin da aka canja ɗaya ne. Sai saurin canjin kawai ya canza. Fitilar 60 W tana canja 60 J kowane daƙiƙa. Tukunyar lantarki mai 1,200 W tana canja 60 J a cikin kashi ɗaya bisa ashirin na daƙiƙa. Injin da ke da iko mafi girma ba koyaushe yake yin aiki mafi yawa ba. Yana yin aikin ɗaya da sauri.",
          "Jimillar aiki shi ne iko sau lokaci, don haka W = Pt. Wannan ra'ayi yana aiki ga kowane wurin ajiya ko canja wuri. Ikokin lantarki shi ne P = VI. Ikon injina ga ƙarfin da baya canzawa shi ne P = Fv. Babban ra'ayin da ke tattare da su shi ne makamashi a kowane daƙiƙa.",
          "Wannan lissafin yana ɗaukar cewa saurin canjin makamashi baya canzawa. Lifta da ke hawa a sauri mai tsayawa tana da ikon da baya canzawa. Lifta da take farawa daga tsayawa ba ta da haka. Idan saurin ya canza, yi amfani da matsakaicin iko maimakon. Kana kuma iya lissafta makamashin kowane sashe sannan ka haɗa su.",
        ],
        keyTerms: ["iko", "watt", "matsakaicin iko"],
        question: "Inji yana yin aikin 600 J a cikin 3 s. Menene ikonsa?",
        choices: [
          {
            text: "200 W",
            correct: true,
            why: "P = W ÷ t = 600 J ÷ 3 s = 200 W.",
          },
          {
            text: "1,800 W",
            correct: false,
            why: "Ka ninka aiki da lokaci ne kawai idan kana son makamashi daga iko; a nan sai ka raba.",
          },
          {
            text: "600 W",
            correct: false,
            why: "Ka raba da 3 s ɗin ma, ba ka yi amfani da 600 J kawai ba.",
          },
          {
            text: "200 J",
            correct: false,
            why: "Ana auna iko a watt, ba a joule ba.",
          },
        ],
        why: "Iko shi ne aiki a raba da lokaci.",
        rule: "Iko shi ne P = W/t, ana auna shi a watt, kuma yana auna saurin canjin makamashi.",
        quickGo: {
          prompt:
            "Inji mai 2,000 W yana aiki na 1 s. Inji mai 100 W yana aiki na 100 s. Wanne yake yin aiki mafi yawa?",
          choices: [
            {
              text: "Inji mai 100 W, da 10,000 J",
              correct: true,
              why: "W = P t: 2,000 × 1 = 2,000 J, yayin da 100 × 100 = 10,000 J.",
            },
            {
              text: "Inji mai 2,000 W, domin yana da iko mafi yawa",
              correct: false,
              why: "Iko shi ne sauri. Jimillar aiki yana kuma dogara da tsawon lokacin da yake aiki.",
            },
            {
              text: "Dukansu suna yin aiki ɗaya",
              correct: false,
              why: "2,000 J da 10,000 J ba daidai suke ba.",
            },
            {
              text: "Babu ɗayansu da yake yin aiki",
              correct: false,
              why: "Dukansu suna canja makamashi, don haka dukansu suna yin aiki.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "P = W/t",
          meaning: "P shi ne iko a watt, W shi ne aiki a joule, kuma t shi ne lokaci a daƙiƙa.",
          example: "29.4 J da aka canja a cikin 0.5 s yana ba da 58.8 W.",
        },
      },
    },
    {
      heading: "Inganci yana kwatanta fitarwa mai amfani da jimillar shigarwa",
      paragraphs: [
        "Inganci yana kwatanta fitarwa mai amfani da jimillar shigarwa. Ka raba makamashin da ke da amfani da makamashin da aka bayar. Wani inji yana ɗauka 200 J kuma yana ba da aikin da amfani na 150 J. Ingancinsa shi ne 150/200 = 0.75. Ka ninka da 100 don rubuta 75%. Sauran 50 J ɗin ba a rasa su ba. An canja su zuwa muhalli, galibi ta hanyar zafi da sauti. Injin gaske ba zai iya yin fiye da 1 ba.",
        "Wannan samfurin yana ɗaukar cewa shigarwa da fitarwa sun shafi lokaci ɗaya. Yana kuma ɗaukar cewa mun ƙidaya kowane wurin ajiya. Ka yi cajin waya, caja ɗin zai yi zafi. Don haka rabon abin da ke da amfani daga shigarwa yana ƙasa da 1. Makamashi na iya zama a cikin inji na ɗan lokaci. Sa'an nan awo na ɗan gajeren lokaci zai iya bayyana kamar ya fi 1, wanda yake kamar ba zai yiwu ba. Ba doka ce ta lalace ba. Makamashin da ya ɓace yana cikin wani wurin ajiya da muka bar a waje. Ka auna na isasshen lokaci, jimillar kuma za ta daidaita kuma.",
      ],
      taught: {
        paragraphs: [
          "Inganci yana kwatanta fitarwa mai amfani da jimillar shigarwa. Ka raba makamashin da ke da amfani da makamashin da aka bayar. Wani inji yana ɗauka 200 J kuma yana ba da aikin da amfani na 150 J. Ingancinsa shi ne 150/200 = 0.75. Ka ninka da 100 don rubuta 75%.",
          "Sauran 50 J ɗin ba a rasa su ba. An canja su zuwa muhalli, galibi ta hanyar zafi da sauti. Injin gaske ba zai iya yin fiye da 1 ba.",
          "Wannan samfurin yana ɗaukar cewa shigarwa da fitarwa sun shafi lokaci ɗaya. Yana kuma ɗaukar cewa mun ƙidaya kowane wurin ajiya. Ka yi cajin waya, caja ɗin zai yi zafi. Don haka rabon abin da ke da amfani daga shigarwa yana ƙasa da 1.",
          "Makamashi na iya zama a cikin inji na ɗan lokaci. Sa'an nan awo na ɗan gajeren lokaci zai iya bayyana kamar ya fi 1, wanda yake kamar ba zai yiwu ba. Ba doka ce ta lalace ba. Makamashin da ya ɓace yana cikin wani wurin ajiya da muka bar a waje. Ka auna na isasshen lokaci, jimillar kuma za ta daidaita kuma.",
        ],
        keyTerms: ["inganci", "fitarwa mai amfani", "jimillar shigarwa"],
        question:
          "Inji yana amfani da 200 J kuma yana ba da aikin da amfani na 150 J. Menene ingancinsa?",
        choices: [
          {
            text: "75%",
            correct: true,
            why: "Inganci = 150 ÷ 200 = 0.75, ko kuma 75%.",
          },
          {
            text: "50%",
            correct: false,
            why: "Wannan yana amfani da 50 J da aka ɓata, ba fitarwar da ke da amfani ta 150 J ba.",
          },
          {
            text: "133%",
            correct: false,
            why: "Inganci ba zai iya wuce 100% ba; ka raba fitarwa mai amfani da jimillar shigarwa.",
          },
          {
            text: "150%",
            correct: false,
            why: "Ka raba da jimillar shigarwa ta 200 J, kada ka bar fitarwa mai amfani a matsayin kashi.",
          },
        ],
        why: "Inganci shi ne fitarwa mai amfani a raba da jimillar shigarwa.",
        rule: "Inganci yana kwatanta fitarwa mai amfani da jimillar shigarwa kuma ba zai iya wuce 1 ba.",
        quickGo: {
          prompt:
            "Fitila tana amfani da 100 J na makamashin lantarki kuma tana samar da 20 J na haske mai amfani. Menene ingancinta?",
          choices: [
            {
              text: "20%",
              correct: true,
              why: "20 ÷ 100 = 0.2, ko kuma 20%.",
            },
            {
              text: "80%",
              correct: false,
              why: "80% shi ne sashen da aka canja zuwa muhalli, ba sashen mai amfani ba.",
            },
            {
              text: "5%",
              correct: false,
              why: "Wannan yana raba jimillar shigarwa da fitarwa mai amfani, a kuskure.",
            },
            {
              text: "100%",
              correct: false,
              why: "Joule 20 kawai daga cikin 100 J ɗin ne haske mai amfani.",
            },
          ],
          why: "",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body: "W shi ne aiki a joule; F shi ne ƙarfi a newton; s ita ce nisa a mita. Ka'idar W = Fs tana cewa aiki ya yi daidai da ƙarfi sau nisa.",
      notation: "W = Fs",
      caption: "Ƙarfin nauyi na 19.6 N da aka ɗaga da 1.5 m yana ba da W = 19.6 × 1.5 = 29.4 J. Dole gusarwar ta kasance a alkiblar ƙarfin.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body: "P shi ne iko a watt; W shi ne aiki a joule; t shi ne lokaci a daƙiƙa. Ka'idar P = W/t tana cewa iko ya yi daidai da aiki a raba da lokaci.",
      notation: "P = W/t",
      caption: "29.4 J da aka canja a cikin 0.5 s yana ba da 58.8 W. Wannan aikin a cikin 2 s yana ba da 14.7 W, domin saurin ya yi ƙasa.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body: "W shi ne aiki a J; P shi ne iko a W; F shi ne ƙarfi a N; s ita ce nisa a m; t shi ne lokaci a s. Maɓallin yana nuna raka'o'in a cikin ka'idojin.",
      notation: "W: J · P: W · F: N · s: m · t: s",
      caption: "Joule ɗaya newton mita ɗaya ne, watt ɗaya kuma joule ɗaya a kowane daƙiƙa. Raba joule da daƙiƙa yana ba da watt; ninka newton da mita yana ba da joule.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "An ɗaga abu mai nauyin 2 kg a tsaye da 1.5 m. Ka lissafta aikin da aka yi a kan ƙarfin nauyi, ana ɗaukar g = 9.8 N/kg.",
      steps: [
        {
          move: "Ka lissafta ƙarfin nauyi: W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          why: "Ƙarfin ɗagawa dole ya daidaita ƙarfin nauyi don ɗaga abin a sauri mai tsayawa, don haka ƙarfin da ake buƙata shi ne ƙarfin nauyi.",
        },
        {
          move: "Yi amfani da aiki = ƙarfi × nisa: W = 19.6 N × 1.5 m.",
          why: "Gusarwa tana tsaye, a alkiblar ƙarfin ɗagawa, don haka dukan nisan yana ƙidaya.",
        },
        {
          move: "Saka lambobi: W = 29.4 J.",
          why: "Joule ita ce raka'ar makamashin da aka canja. Aikin an adana shi a matsayin makamashin ajiyar nauyi.",
        },
      ],
      answer: "Aikin da aka yi a kan ƙarfin nauyi shi ne 29.4 J.",
    },
    {
      id: "w2",
      prompt:
        "Inji yana amfani da 200 J na makamashin lantarki kuma yana ba da aikin injina mai amfani na 150 J. Ka lissafta ingancinsa da makamashin da aka ɓata.",
      steps: [
        {
          move: "Yi amfani da inganci = fitarwa mai amfani / jimillar shigarwa = 150 J / 200 J.",
          why: "Inganci yana kwatanta makamashin mai amfani da jimillar makamashin da aka bayar. Dole dukkanin adadin su kasance a raka'a ɗaya.",
        },
        {
          move: "Ka raba: inganci = 0.75, ko kuma 75%.",
          why: "Rabon ba shi da raka'a. Ninka da 100 yana nuna shi a matsayin kashi.",
        },
        {
          move: "Makamashin da aka ɓata = 200 J − 150 J = 50 J.",
          why: "Adana makamashi yana nufin makamashin da ya ɓace an canja shi zuwa muhalli, galibi ta zafi da sauti, ba a lalata shi ba.",
        },
      ],
      answer: "Ingancin shi ne 0.75, kuma 50 J an canja su zuwa muhalli.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Ɗaukar akwati a kwance yana yin aiki a kan ƙarfin nauyi domin mai ɗauka yana gajiya.",
      whyItFails:
        "Ƙarfin nauyi yana aiki zuwa ƙasa yayin da gusarwar take a kwance, don haka ƙarfi da gusarwa suna madaidaici ga juna kuma aikin da aka yi a kan ƙarfin nauyi sifili ne. Gajiyar tana zuwa daga tsokoki suna yin aikin ciki da kuma daga saurin motsa da goyon bayan akwatin, ba daga ɗaga shi ba.",
      correction:
        "Yi amfani da sashen ƙarfin da yake a alkiblar gusarwa kawai. Ga ɗauka a kwance a tsayi mai tsayawa, ƙarfin nauyin tsaye ba shi da gusarwa a alkiblarsa.",
      contrast: {
        wrong: "Ɗaukar akwati a cikin ɗaki yana yin aiki mgh.",
        right: "Ɗaukar shi a tsayi mai tsayawa ba ya yin aiki a kan ƙarfin nauyi; ɗaga shi kuma yana yi.",
      },
    },
    {
      id: "m2",
      belief: "Inji mai iko mafi yawa koyaushe yana yin aiki mafi yawa.",
      whyItFails:
        "Iko shi ne saurin yin aiki, ba jimillar ba. Inji mai 2,000 W da ke aiki na 1 s yana yin 2,000 J, yayin da inji mai 100 W da ke aiki na 100 s yana yin 10,000 J. Injin mai iko mafi yawa zai iya yin aiki da sauri, amma jimillar yana dogara da lokaci ma.",
      correction:
        "Ka ninka iko da lokaci don kwatanta jimillar aiki. Yi amfani da P = W/t ka sake sanya shi zuwa W = Pt idan an san saurin da tsawon lokacin.",
      contrast: {
        wrong: "Inji mai 2,000 W yana yin aiki mafi yawa domin ikonsa ya fi girma.",
        right: "Jimillar aiki yana dogara da iko da lokaci; inji mai 100 W da ke aiki mai tsawo zai iya yin fiye da haka.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Ƙarfi na 50 N ya motsa akwati da 4 m a alkiblar ƙarfin. Ka lissafta aikin da aka yi.",
      hint: "Ka ninka ƙarfi a newton da nisa a mita.",
      answer: "W = 50 N × 4 m = 200 J.",
      feedback: {
        correct: "Ka ninka ƙarfi da gusarwa kuma ka ba da makamashin a joule.",
        incorrect:
          "Aiki shi ne 50 × 4 = 200 J. Raba da nisa zai ba da ƙarfi, ba aiki ba.",
      },
    },
    {
      id: "p2",
      prompt: "Inji yana yin aikin 600 J a cikin 3 s. Ka lissafta ikonsa.",
      hint: "Ka raba aikin a joule da lokaci a daƙiƙa.",
      answer: "P = 600 J / 3 s = 200 W.",
      feedback: {
        correct: "Ka raba aiki da lokaci kuma ka riƙe raka'ar watt.",
        incorrect:
          "Iko shi ne 600/3 = 200 W. Ninkawa zai ba da 1,800 J s, wanda ba iko ba ne.",
      },
    },
    {
      id: "p3",
      prompt:
        "Fitila tana amfani da 100 J na makamashin lantarki kuma tana samar da haske mai amfani na 20 J. Menene ingancinta?",
      hint: "Ka raba fitarwa mai amfani da jimillar shigarwa, sannan ka ninka da 100 idan ana son kashi.",
      answer: "20/100 = 0.2, ko kuma 20%.",
      feedback: {
        correct: "Ka kwatanta fitarwa mai amfani da jimillar shigarwa.",
        incorrect:
          "Ingancin shi ne 20 J / 100 J = 0.2. Sauran 80 J ana canja su ta hanyar zafi.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Ka lissafta aikin da aka yi wajen ɗaga 5 kg da 2.0 m. Yi amfani da g = 9.8 N/kg. Ka ba da raka'ar.",
      modelAnswer: "98 J",
      marking: [
        "Yana lissafta ƙarfin nauyi a matsayin 5 × 9.8 = 49 N.",
        "Yana ninka da 2.0 m don samun 98 J tare da raka'a.",
      ],
      check: {
        accepted: ["98 J", "98J"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Inji yana canja makamashi 900 J a cikin 6.0 s. Ka lissafta ikonsa, kuma ka faɗi raka'a.",
      modelAnswer: "150 W",
      marking: [
        "Yana amfani da P = W/t.",
        "Yana raba 900 da 6.0 don samun 150 W tare da raka'a.",
      ],
      check: {
        accepted: ["150 W", "150W"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Inji yana amfani da 500 J na makamashin lantarki kuma yana ba da aikin injina mai amfani na 375 J. Ka lissafta ingancinsa a matsayin juzu'i, kuma ka faɗi ko yana ƙasa da 1.",
      modelAnswer: "0.75, wanda yake ƙasa da 1",
      marking: [
        "Yana amfani da inganci = fitarwa mai amfani / jimillar shigarwa.",
        "Yana raba 375 da 500 don samun 0.75 kuma ya faɗi cewa 0.75 < 1.",
      ],
      check: {
        accepted: [
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "75%",
          "0.75 (75%)",
          "0.75, wanda yake ƙasa da 1",
          "0.75 (ƙasa da 1)",
          "75%, ƙasa da 1",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da ya sa ɗaukar akwati a kwance ba ya yin aiki a kan ƙarfin nauyi. Ka bayyana dalilin da ya sa inganci ba zai iya wuce 1 ba.",
      modelAnswer:
        "Ƙarfin nauyi yana aiki a tsaye yayin da gusarwar take a kwance, don haka ƙarfin ba shi da sashe a alkiblar gusarwa kuma aikin da aka yi a kan ƙarfin nauyi sifili ne. Ingaci shi ne fitarwa mai amfani a raba da jimillar shigarwa. Ana adana makamashi, don haka fitarwa mai amfani ba za ta iya wuce jimillar shigarwa ba; duk wani bambanci ana canja shi zuwa muhalli, kuma inganci sama da 1 zai nuna an ƙirƙiri makamashi.",
      marking: [
        "Ya bayyana cewa ƙarfi da gusarwa suna madaidaici ga juna ga ɗauka a kwance.",
        "Ya bayyana inganci a matsayin fitarwa mai amfani a kan jimillar shigarwa.",
        "Ya yi amfani da adana makamashi don hana inganci sama da 1.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Wani famfo yana ɗaga ruwa kg 30 ta tsayin 5 m kowane 10 s. Ka lissafta aikin da ake yi kowane daƙiƙa da ikon famfon mai amfani. Ka nemo ingancin idan yana ɗaukar 200 W. Ka faɗi wani zato.",
      whyItTransfers:
        "Darasin yana lissafta aiki da iko ga ɗagawa ɗaya. Famfon yana maimaita ɗagawa a ci gaba, don haka ɗalibin dole ya haɗa mgh da sauri sannan ya kwatanta ikon mai amfani da ikon shigarwa.",
      answer:
        "Aiki ga kowane ɗagawa = mgh = 30 × 9.8 × 5 = 1,470 J. Yin haka kowane 10 s yana ba da ikon mai amfani na 147 W. Inganci = 147/200 = 0.735, ko kuma 73.5%. Lissafin yana ɗaukar cewa ana ɗaga ruwan a sauri mai tsayawa, dukan ruwan da aka ɗaga yana kaiwa tsayi ɗaya, kuma an yi watsi da asara banda bambancin shigarwa da fitarwa.",
      marking: [
        "Yana lissafta aikin kowane ɗagawa a matsayin 1,470 J.",
        "Yana raba da 10 s don samun 147 W.",
        "Yana raba ikon mai amfani da ikon shigarwa don samun kusan 73.5% kuma ya faɗi wani zato.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Menene aiki, kuma menene raka'arsa?",
      answer:
        "Aiki shi ne ƙarfi sau gusarwa a alkiblar ƙarfin, ana auna shi a joule.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Menene iko, kuma yaya ake lissafta shi?",
      answer:
        "Iko shi ne saurin canjin makamashi, P = W/t, ana auna shi a watt.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Yaya ake lissafta inganci?",
      answer:
        "Makamashin fitarwa mai amfani a raba da jimillar makamashin shigarwa, galibi ana nuna shi a matsayin kashi.",
      when: "month-later",
    },
  ],
  summary: [
    "Shin za ka iya lissafta aiki da W = Fs kuma ka bayyana dalilin da ya sa ɗauka a kwance ba ya yin aiki a kan ƙarfin nauyi?",
    "Shin za ka iya lissafta iko da P = W/t?",
    "Shin za ka iya bayyana dalilin da ya sa inji mai iko mafi yawa ba yake yin aiki mafi yawa koyaushe ba?",
    "Shin za ka iya lissafta inganci kuma ka faɗi inda makamashin da aka ɓata yake zuwa?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kowane magana, tebur da zane ana faɗin su da kalmomi kuma, don haka mai karatu wanda ba zai iya ganin tsarin ba har yanzu yana jin abin da kowane sashe yake wakilta.",
    },
    {
      need: "motor",
      alternative:
        "Ana rubuta amsoshi a cikin filaye na al'ada ko a zaɓe su da maɓallan al'ada; ba a buƙatar ja, zane ko motsa alamar alfahari cikin lokaci.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana raba aikin zuwa gajerun layuka masu lakabi, kuma ana bayyana sabon kalma a inda ya fara bayyana maimakon a wani jerin kalmomi na daban.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Bayani, misalai, horo, jarrabawa, aikin canja wuri da tambayoyin tunawa sune na asali na OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar abin koyarwa a kan abin da aka wallafa na GCSE Physics, makamashi: aiki, iko da inganci.",
      reproduction: "none",
    },
  ],
  authors: [
    {
      author: "Ƙungiyar tsarin karatun OpenMind",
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
      translator: "OpenMind machine draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const HAUSA_TITLE = "Aiki, iko da inganci";
