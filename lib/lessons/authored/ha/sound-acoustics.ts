import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the sound and acoustics lesson.
// All numbers, symbols, IDs, formulas and answer keys are unchanged from the English lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  conceptId: "sound-acoustics",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, igiyoyi: sauti, echo, frequency da resonance",
    level: "Maɓalli na 4 (Key Stage 4)",
    note: "Iyakar darasin tana ambaton abin da aka wallafa na GCSE physics game da igiyoyin sauti da echo. Misalan echo da bututu na asali ne.",
  },
  objectives: [
    {
      statement:
        "Bayyana cewa sauti igiyar longitudinal ce kuma yana buƙatar matsakaici.",
      evidence:
        "Ɗalibi ya bayyana cewa barbashi suna jijjigawa a layi ɗaya da hanyar tafiya, kuma idan babu barbashi babu sauti.",
    },
    {
      statement:
        "Yi amfani da alaƙar echo don nemo nisa daga lokacin da aka auna.",
      evidence:
        "Ga jinkirin echo na 0.6 s da saurin 340 m/s, ɗalibi ya raba biyu ya gano bangon yana nisa 102 m.",
    },
    {
      statement:
        "Yi amfani da v = fλ don danganta sauri, frequency da tsawon igiya na sauti.",
      evidence:
        "Ga sauti na 170 Hz da ke tafiya a 340 m/s, ɗalibi ya nemo tsawon igiya na 2 m.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question:
          "Menene bambanci tsakanin igiyar transverse da igiyar longitudinal?",
        answer:
          "A igiyar transverse, jijjigawar tana koɗaɗɗe da hanyar tafiya. A igiyar longitudinal, tana bin hanyar tafiya.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "Menene frequency na igiya yake aunawa?",
        answer: "Yawan cikakkiyar jijjigawa a kowace daƙiƙa, a hertz.",
        targets: ["waves-basics"],
      },
    ],
  },
  introduction: {
    hook: "Sautin kararrawa a cikin tulun gilashi yana yin ƙarami yayin da ake fitar da iskar da ke ciki. Kararrawar tana ci gaba da motsi, amma babu abin da zai kai jijjigawar zuwa kunnenka. Sauti igiyar matsi ce a cikin matsakaici, ba wani abu ba ne da yake tafiya da kansa. A iska yana tafiya a kusan 340 m/s. Echo daga bango mai nisa 100 m yana dawowa a kusan rabin daƙiƙa.",
    why: "Sauti shi ne batun igiyoyi da matsakaici yake da muhimmanci fiye da kowane a cikinsa. Frequency yana ƙayyade pitch, amplitude yana ƙayyade ƙarar sauti, matsakaici kuma yana ƙayyade sauri. Echo yana mai da wannan sauri a matsayin awo na nisa. Igiyoyin tsaye a cikin bututu da igiya suna bayyana bayanin kula na kiɗa. Wannan darasi yana haɗa hoton barbashi da awo.",
  },
  explanation: [
    {
      heading: "Sauti igiyar matsi ce ta longitudinal",
      paragraphs: [
        "Tushen da yake jijjigawa yana turawa yana kuma jawo iskar da ke kewaye da shi. Barbashin iska suna motsawa gaba da baya a kan layi ɗaya da sautin yake bi. Masana kimiyya suna kiran wannan igiyar longitudinal. Barbashin da ke motsi suna taruwa a wasu wurare suna kuma watsewa a wasu. Wuraren da suka taru ana kiransu matsewa (compressions). Wuraren da suka watse ana kiransu faɗaɗawa (rarefactions). Barbashin ba sa tafiya daga kararrawa zuwa kunnenka. Maimakon haka, suna miƙa turawar ga maƙwabtansu. Shi ya sa sauti yake ratsa ɗaki ba tare da iskar ta isa kunnenka ba.",
        "Sauti yana buƙatar wani abu don ya ratsa cikinsa. Ana kiran wannan abu matsakaici (medium). A cikin sarari maras iska (vacuum) babu barbashin da za a matse. Don haka kararrawa a cikin tulun da babu iska ba ta yin sauti ko kaɗan. Kararrawar tana ci gaba da jijjigawa, amma babu abin da yake ɗaukar jijjigawar zuwa waje. Haske yana iya ratsawa a vacuum, shi ya sa fina-finai suke nuna fashewar abubuwa ba sauti a sararin samaniya. Wannan sassauƙan samfurin yana ɗauka cewa iskar tana ci gaba ɗaya kuma canjin matsi ƙanana ne. Gas mai ƙaranci ƙwarai ko sauti mai ƙarfi ƙwarai za su buƙaci samfuri mai kyau fiye da haka.",
      ],
      taught: {
        paragraphs: [
          "Tushen da yake jijjigawa yana turawa yana kuma jawo iskar da ke kewaye da shi. Barbashin iska suna motsawa gaba da baya a kan layi ɗaya da sautin yake bi. Masana kimiyya suna kiran wannan igiyar longitudinal.",
          "Barbashin da ke motsi suna taruwa a wasu wurare suna kuma watsewa a wasu. Wuraren da suka taru ana kiransu matsewa. Wuraren da suka watse ana kiransu faɗaɗawa.",
          "Barbashin ba sa tafiya daga kararrawa zuwa kunnenka. Maimakon haka, suna miƙa turawar ga maƙwabtansu. Shi ya sa sauti yake ratsa ɗaki ba tare da iskar ta isa kunnenka ba.",
          "Sauti yana buƙatar wani abu don ya ratsa cikinsa. Ana kiran wannan abu matsakaici (medium). A cikin vacuum babu barbashin da za a matse. Don haka kararrawa a cikin tulun da babu iska ba ta yin sauti ko kaɗan.",
          "Kararrawar tana ci gaba da jijjigawa, amma babu abin da yake ɗaukar jijjigawar zuwa waje. Haske yana iya ratsawa a vacuum, shi ya sa fina-finai suke nuna fashewar abubuwa ba sauti a sararin samaniya. Wannan sassauƙan samfurin yana ɗauka cewa iskar tana ci gaba ɗaya kuma canjin matsi ƙanana ne. Gas mai ƙaranci ƙwarai ko sauti mai ƙarfi ƙwarai za su buƙaci samfuri mai kyau fiye da haka.",
        ],
        keyTerms: [
          "igiyar longitudinal",
          "matsewa",
          "faɗaɗawa",
          "matsakaici",
        ],
        question: "Me ya sa sauti ba zai iya tafiya a cikin vacuum ba?",
        choices: [
          {
            text: "Babu barbashi da za su ɗauki jijjigawar",
            correct: true,
            why: "Sauti igiyar inji ce; a vacuum babu matsakaicin da za a matse kuma a miƙa tashin hankalin.",
          },
          {
            text: "Domin sauti ba igiya ba ce",
            correct: false,
            why: "Sauti igiyar matsi ce ta longitudinal.",
          },
          {
            text: "Domin haske yana tafiya da sauri",
            correct: false,
            why: "Saurin haske ba shi da alaƙa; sauti yana buƙatar matsakaici ko ta yaya.",
          },
          {
            text: "Domin vacuum yana da sanyi ƙwarai",
            correct: false,
            why: "Zafin jiki ba shi ne dalilin ba; rashin barbashin ne dalilin.",
          },
        ],
        why: "Sauti yana buƙatar matsakaici domin jijjigawar barbashi ce ke ɗauke shi.",
        rule: "Sauti igiyar matsi ce ta longitudinal kuma yana buƙatar matsakaici don tafiya.",
        quickGo: {
          prompt:
            "A cikin igiyar sauti a iska, yaya barbashin iskar suke motsawa?",
          choices: [
            {
              text: "Gaba da baya a kan hanyar tafiya",
              correct: true,
              why: "Sauti longitudinal ne, don haka barbashin suna jijjigawa a kan layin da igiyar take bi.",
            },
            {
              text: "Sama da ƙasa, koɗaɗɗe da hanyar tafiya",
              correct: false,
              why: "Wannan yana kwatanta igiyar transverse, ba sauti a iska ba.",
            },
            {
              text: "Daga tushen har zuwa kunnenka",
              correct: false,
              why: "Barbashin suna miƙa turawar; ba sa tafiya dukan nisan.",
            },
            {
              text: "Ba sa motsi ko kaɗan",
              correct: false,
              why: "Barbashin suna jijjigawa a kewayen wuraren hutunsu.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Frequency shi ne pitch, amplitude kuma ƙarar sauti",
      paragraphs: [
        "Frequency shi ne yawan da iskar take jijjigawa a kowace daƙiƙa. Muna auna shi a hertz, wanda ke nufin sau nawa a kowace daƙiƙa. Ana jin frequency mai girma a matsayin sauti mai tsayi (pitch mai girma). Ana jin frequency ƙasa a matsayin pitch maras tsayi. Yawancin mutane suna jin daga kusan 20 Hz zuwa 20 kHz. Sarkar wannan gaɓoɓin yana raguwa yayin da mutum yake tsufa. Infrasound yana ƙasa da iyakar da muke iya ji. Ultrasound yana sama da ita. Dukansu igiyoyin sauti ne har yanzu, kuma ana iya auna su duka.",
        "Amplitude shi ne girman canjin matsi. Amplitude mafi girma ana jinsa a matsayin sauti mafi ƙarfi. Ana auna ƙarar sauti a decibel, a kan sikeli da yake ƙaruwa da sauri. Ƙaramin haɓaka a decibel yana iya nufin babban haɓaka a makamashi. Ninka amplitude sau biyu ba ya ninka karatun decibel sau biyu. Matsakaici da zafin jikinsa suna ƙayyade saurin sauti. A cikin iska a yanayin ɗaki, sauti yana tafiya a kusan 340 m/s. Sauti yana tafiya da sauri a cikin ruwa, kuma da sauri fiye da haka a cikin karfe.",
      ],
      taught: {
        paragraphs: [
          "Frequency shi ne yawan da iskar take jijjigawa a kowace daƙiƙa. Muna auna shi a hertz, wanda ke nufin sau nawa a kowace daƙiƙa. Ana jin frequency mai girma a matsayin sauti mai tsayi. Ana jin frequency ƙasa a matsayin pitch maras tsayi.",
          "Yawancin mutane suna jin daga kusan 20 Hz zuwa 20 kHz. Sarkar wannan gaɓoɓin yana raguwa yayin da mutum yake tsufa. Infrasound yana ƙasa da iyakar da muke iya ji. Ultrasound yana sama da ita. Dukansu igiyoyin sauti ne har yanzu, kuma ana iya auna su duka.",
          "Amplitude shi ne girman canjin matsi. Amplitude mafi girma ana jinsa a matsayin sauti mafi ƙarfi. Ana auna ƙarar sauti a decibel, a kan sikeli da yake ƙaruwa da sauri. Ƙaramin haɓaka a decibel yana iya nufin babban haɓaka a makamashi. Ninka amplitude sau biyu ba ya ninka karatun decibel sau biyu.",
          "Matsakaici da zafin jikinsa suna ƙayyade saurin sauti. A cikin iska a yanayin ɗaki, sauti yana tafiya a kusan 340 m/s. Sauti yana tafiya da sauri a cikin ruwa, kuma da sauri fiye da haka a cikin karfe.",
        ],
        keyTerms: [
          "frequency",
          "pitch",
          "amplitude",
          "ƙarar sauti",
          "decibel",
        ],
        question: "Sauti ya yi ƙarfi amma pitch ɗinsa bai canza ba. Me ya canza?",
        choices: [
          {
            text: "Amplitude ya ƙaru",
            correct: true,
            why: "Amplitude ne yake ƙayyade ƙarar sauti, don haka sauti mafi ƙarfi yana da amplitude mafi girma.",
          },
          {
            text: "Frequency ya ƙaru",
            correct: false,
            why: "Frequency ne yake ƙayyade pitch. Pitch ɗin bai canza ba, don haka frequency bai canza ba.",
          },
          {
            text: "Saurin sauti ya ƙaru",
            correct: false,
            why: "Matsakaici ne yake ƙayyade sauri, ba ƙarar sauti ba.",
          },
          {
            text: "Tsawon igiya ya ninka sau biyu",
            correct: false,
            why: "Canjin ƙarar sauti canjin amplitude ne, ba canjin tsawon igiya ba.",
          },
        ],
        why: "Amplitude ne yake ƙayyade ƙarar sauti, yayin da frequency yake ƙayyade pitch.",
        rule: "Frequency yana ƙayyade pitch, amplitude yana ƙayyade ƙarar sauti, matsakaici kuma yana ƙayyade sauri.",
        quickGo: {
          prompt:
            "Igiyar sauti tana da frequency 170 Hz kuma tana tafiya a 340 m/s. Menene tsawon igiyarta?",
          choices: [
            {
              text: "2 m",
              correct: true,
              why: "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m.",
            },
            {
              text: "170 m",
              correct: false,
              why: "Ka raba sauri da frequency, kada ka bar frequency a matsayin amsa.",
            },
            {
              text: "340 m",
              correct: false,
              why: "Wannan sauri ne, ba tsawon igiya ba.",
            },
            {
              text: "0.5 m",
              correct: false,
              why: "Wannan ya raba frequency da sauri, a juye hanya.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Echo da igiyoyin tsaye",
      paragraphs: [
        "Echo (amsar sauti) shi ne juyawar sauti daga wani ƙaƙƙarfan saman abu. Sautin yana tafiya zuwa bangon yana kuma dawowa. Idan tafiyar gaba da dawowa ta ɗauki t daƙiƙa, dukan nisan da aka bi shi ne vt mita. Bangon yana rabin wannan nisa, don haka d = vt/2. Tafawa da ta dawo bayan 0.6 s ta bi 204 m. Bangon yana nisa 102 m. Manta da rabin (factor of two) shi ne kuskuren da aka saba. Yana ninka amsar sau biyu kuma yana sa bangon ya zama nesa fiye da yadda yake.",
        "Sauti yana juyawa a ƙarshen bututu ko igiya. Igiyoyin da suka juyo suna iya haɗuwa don yin igiyar tsaye. Igiyar tsaye tana da wuraren da suke tsayawa shiru, ana kiransu nodes. Tana kuma da wuraren da suke motsi fiye da kowa, ana kiransu antinodes. Bututu mai buɗaɗɗun gefe biyu yana ɗaukar rabin tsawon igiya a sautinsa mafi ƙanƙanta. Don haka tsawon igiya ya ninka tsawon bututu sau biyu, kuma f = v/(2L). Bututu mai buɗaɗɗen gefe ɗaya yana ɗaukar kwata na tsawon igiya a maimakon haka. Kayan kiɗa na gaske ba bututu masu sauƙi ba ne. Siffarsu da buɗaɗɗen gefen suna ɗan canza bayanin kula.",
      ],
      taught: {
        paragraphs: [
          "Echo shi ne juyawar sauti daga wani ƙaƙƙarfan saman abu. Sautin yana tafiya zuwa bangon yana kuma dawowa. Idan tafiyar gaba da dawowa ta ɗauki t daƙiƙa, dukan nisan da aka bi shi ne vt mita. Bangon yana rabin wannan nisa, don haka d = vt/2.",
          "Tafawa da ta dawo bayan 0.6 s ta bi 204 m. Bangon yana nisa 102 m. Manta da rabin shi ne kuskuren da aka saba. Yana ninka amsar sau biyu kuma yana sa bangon ya zama nesa fiye da yadda yake.",
          "Sauti yana juyawa a ƙarshen bututu ko igiya. Igiyoyin da suka juyo suna iya haɗuwa don yin igiyar tsaye. Igiyar tsaye tana da wuraren da suke tsayawa shiru, ana kiransu nodes. Tana kuma da wuraren da suke motsi fiye da kowa, ana kiransu antinodes.",
          "Bututu mai buɗaɗɗun gefe biyu yana ɗaukar rabin tsawon igiya a sautinsa mafi ƙanƙanta. Don haka tsawon igiya ya ninka tsawon bututu sau biyu, kuma f = v/(2L). Bututu mai buɗaɗɗen gefe ɗaya yana ɗaukar kwata na tsawon igiya a maimakon haka. Kayan kiɗa na gaske ba bututu masu sauƙi ba ne. Siffarsu da buɗaɗɗen gefen suna ɗan canza bayanin kula.",
        ],
        keyTerms: [
          "echo",
          "igiyar tsaye",
          "node",
          "antinode",
        ],
        question:
          "Echo yana dawowa bayan 0.4 s. Idan sauti yana tafiya a 340 m/s, nawa ne nisan abin da ya juyar da sauti?",
        choices: [
          {
            text: "68 m",
            correct: true,
            why: "d = v t / 2 = 340 × 0.4 / 2 = 68 m.",
          },
          {
            text: "136 m",
            correct: false,
            why: "Wannan nisan tafiyar gaba da dawowa ne. Abin juyawar yana rabin wannan nisa.",
          },
          {
            text: "340 m",
            correct: false,
            why: "Ka ninka sauri da lokaci sannan ka raba biyu.",
          },
          {
            text: "34 m",
            correct: false,
            why: "Wannan ya raba da 4 maimakon 2.",
          },
        ],
        why: "Lokacin echo tafiya ce ta gaba da dawowa, don haka nisan hanya ɗaya rabin dukan hanyar ne.",
        rule: "Nisan echo shi ne d = vt/2 domin sauti yana tafiya zuwa abin juyawa yana kuma dawowa.",
        quickGo: {
          prompt:
            "Sauti yana da frequency 500 Hz da tsawon igiya 0.68 m. Menene saurinsa?",
          choices: [
            {
              text: "340 m/s",
              correct: true,
              why: "v = f λ = 500 Hz × 0.68 m = 340 m/s.",
            },
            {
              text: "500 m/s",
              correct: false,
              why: "Ka ninka frequency da tsawon igiya; kada ka bar frequency a matsayin sauri.",
            },
            {
              text: "0.68 m/s",
              correct: false,
              why: "Wannan tsawon igiya ne, ba sauri ba.",
            },
            {
              text: "735 m/s",
              correct: false,
              why: "Ka raba frequency da tsawon igiya, kada ka ninka.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "d = vt/2",
          meaning: "d shi ne nisan echo na hanya ɗaya a mita, v shi ne saurin sauti a mita kowace daƙiƙa, t kuma shi ne lokacin tafiyar gaba da dawowa a daƙiƙa.",
          example: "A 340 m/s da tafiyar gaba da dawowa ta 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body: "d shi ne nisan echo na hanya ɗaya a mita; v shi ne saurin sauti a mita kowace daƙiƙa; t kuma shi ne lokacin tafiyar gaba da dawowa a daƙiƙa. Ka'idar d = vt/2 tana cewa nisa ya yi daidai da sauri sau dukan lokaci a raba biyu.",
      notation: "d = vt/2",
      caption:
        "A 340 m/s da tafiyar gaba da dawowa ta 0.6 s, dukan nisan 204 m ne, don haka abin juyawa yana nisa 102 m.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body: "v shi ne saurin igiya a mita kowace daƙiƙa; f shi ne frequency a hertz; λ shi ne tsawon igiya a mita. Ka'idar igiya tana cewa sauri ya yi daidai da frequency sau tsawon igiya ga kowace igiya, har da sauti.",
      notation: "v = fλ",
      caption:
        "Sauti na 170 Hz a 340 m/s yana da tsawon igiya na 2 m. Ninka frequency sau biyu yana rage tsawon igiya da rabi idan saurin bai canza ba.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body: "v shi ne sauri a mita kowace daƙiƙa; f shi ne frequency a hertz; λ da d su ne tsawon igiya da nisa a mita; t da s su ne lokaci da daƙiƙa; m kuma mita. Maɓallin yana nuna raka'o'in da ka'idojin suke amfani da su.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Hertz yana nufin a kowace daƙiƙa. Ninka hertz da mita yana ba da mita kowace daƙiƙa, don haka raka'o'in ka'idar igiya sun yi daidai.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Tafawa tana dawowa a matsayin echo bayan 0.6 s. Idan sauti yana tafiya a 340 m/s, nawa ne nisan bangon?",
      steps: [
        {
          move: "Yi amfani da nisa = sauri × lokaci don tafiyar gaba da dawowa: 340 m/s × 0.6 s = 204 m.",
          why: "Sautin yana tafiya zuwa bangon yana kuma dawowa a cikin lokacin da aka auna, don haka dukan hanyar ita ce sauri sau lokaci.",
        },
        {
          move: "Raba dukan nisan da biyu: 204 m / 2 = 102 m.",
          why: "Bangon yana wurin juyawa na tafiyar gaba da dawowa, don haka nisan hanya ɗaya rabin dukan hanyar ne.",
        },
        {
          move: "Bangon yana nisa 102 m.",
          why: "Sakamakon nisa ne, don haka yana cikin mita. Lokacin da aka auna na tafiyar gaba da dawowa ne, ba na hanya ɗaya ba.",
        },
      ],
      answer: "Bangon yana nisa 102 m.",
    },
    {
      id: "w2",
      prompt:
        "Igiyar sauti tana da frequency 170 Hz kuma tana tafiya a 340 m/s. Ka lissafta tsawon igiyarta.",
      steps: [
        {
          move: "Sake sanya v = fλ zuwa λ = v/f.",
          why: "Tsawon igiya shi ne abin da ba a sani ba. Raba sauri da frequency ke keɓe shi.",
        },
        {
          move: "Saka λ = 340 m/s / 170 Hz.",
          why: "Hertz a kowace daƙiƙa ne, don haka mita kowace daƙiƙa a raba da a kowace daƙiƙa yana barin mita.",
        },
        {
          move: "λ = 2 m.",
          why: "Tsawon igiya shi ne tazara tsakanin matsewa biyu masu zuwa. Frequency ƙasa zai ba da tsawon igiya mafi tsawo a sauri ɗaya.",
        },
      ],
      answer: "Tsawon igiya 2 m ne.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Sauti yana iya tafiya a cikin vacuum domin igiya ce.",
      whyItFails: "Sauti igiyar inji ce da hulɗar barbashi ke ɗauka. Vacuum ba shi da barbashin da za a matse, don haka babu matsakaicin da zai ɗauki tashin hankalin. Kasancewa igiya ba ta isa ba; nau'in igiyar yana da muhimmanci.",
      correction: "Ka tambaya ko igiyar tana buƙatar matsakaici. Sauti da igiyoyin ruwa suna buƙatar; igiyoyin lantarki kamar haske ba sa buƙatar.",
      contrast: {
        wrong: "Sauti igiya ce, don haka yana tafiya a sararin samaniya.",
        right: "Sauti yana buƙatar matsakaici; a vacuum babu abin da zai ɗauki jijjigawar.",
      },
    },
    {
      id: "m2",
      belief: "Ana iya ninka lokacin echo da sauri kai tsaye don samun nisa zuwa bango.",
      whyItFails: "Lokacin echo na tafiyar gaba da dawowa ne, don haka sautin ya bi nisa sau biyu nisan zuwa bango. Amfani da dukan lokacin yana ba da nisa sau biyu na daidai.",
      correction: "Ka raba nisan gaba da dawowa da biyu ko ka raba lokacin da biyu kafin ninkawa. Rubuta d = vt/2 kuma ka riƙe ninki biyu a bayyane.",
      contrast: {
        wrong: "340 × 0.6 = 204 m zuwa bango",
        right: "340 × 0.6 / 2 = 102 m zuwa bango",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Me ya sa sauti ba zai iya tafiya daga kararrawa zuwa kunnenka ta cikin vacuum ba?",
      hint: "Ka yi tunani game da abin da igiyar sauti take buƙata don miƙa makamashi.",
      answer:
        "Barbashin iska ne ke ɗaukar sauti ta jijjigawarsu, kuma vacuum ba shi da barbashin da za su jijjiga.",
      feedback: {
        correct: "Ka danganta buƙatar matsakaici da hoton barbashi.",
        incorrect: "Vacuum ba shi da barbashi, don haka babu matsakaicin da zai ɗauki matsewa da faɗaɗawar igiyar sauti.",
      },
    },
    {
      id: "p2",
      prompt:
        "Echo yana dawowa bayan 0.4 s. Idan sauti yana tafiya a 340 m/s, nawa ne nisan abin juyawa?",
      hint: "Sauti yana tafiyar gaba da dawowa, don haka ka raba dukan nisan da biyu.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "Ka raba nisan gaba da dawowa da rabi.",
        incorrect: "Dukan hanyar 136 m ce, don haka abin juyawa yana nisa 68 m. Manta rabin yana ba da nisa sau biyu.",
      },
    },
    {
      id: "p3",
      prompt:
        "Sauti yana da frequency 500 Hz da tsawon igiya 0.68 m. Menene saurinsa?",
      hint: "Sake sanya ka'idar igiya domin sauri ya zama frequency a ninka da tsawon igiya, sannan ka saka lambobin biyu.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "Ka yi amfani da v = fλ kuma ka riƙe raka'o'in.",
        incorrect: "Saurin shi ne 500 × 0.68 = 340 m/s. Raba zai ba da tsawon igiya ko lokaci, ba sauri ba.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Echo yana dawowa bayan 0.8 s. Idan sauti yana tafiya a 340 m/s, nawa ne nisan bangon? Ka ba da raka'a.",
      modelAnswer: "136 m",
      marking: [
        "Yana lissafta nisan gaba da dawowa a matsayin 340 × 0.8 = 272 m.",
        "Yana raba shi da biyu ya sami 136 m tare da raka'a.",
      ],
      check: {
        accepted: ["136 m", "136m"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Sauti na 250 Hz yana tafiya a 340 m/s. Menene tsawon igiyarsa? Ka ba da raka'a.",
      modelAnswer: "1.36 m",
      marking: [
        "Yana sake sanya v = fλ zuwa λ = v/f.",
        "Yana raba 340 da 250 ya sami 1.36 m tare da raka'a.",
      ],
      check: {
        accepted: ["1.36 m", "1.36m"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "An ƙara ƙarar bayanin kula ba tare da canza pitch ɗinsa ba. Faɗi wace adadi ta igiya ta ƙaru kuma wace ta kasance ɗaya.\nFaɗi abin da ya faru da tsawon igiya. Saurin a cikin iska bai canza ba.",
      modelAnswer:
        "Amplitude ya ƙaru, wanda yake sa sauti ya yi ƙarfi. Frequency ya kasance ɗaya, don haka pitch ɗin bai canza ba. Domin saurin a cikin iska ɗaya bai canza ba kuma v = fλ, tsawon igiya ma bai canza ba.",
      marking: [
        "Yana gane amplitude a matsayin adadin da ya ƙaru.",
        "Yana gane frequency a matsayin wanda bai canza ba, don haka pitch bai canza ba.",
        "Yana faɗin cewa tsawon igiya yana kasancewa ɗaya idan frequency da sauri ba su canza ba.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Bayyana dalilin da ya sa sauti ba zai iya tafiya ta cikin vacuum ba. Bayyana yadda echo yake auna nisa.\nFaɗi dalilin da ya sa dole a raba lokacin da aka auna da biyu.",
      modelAnswer:
        "Sauti igiyar longitudinal ce da jijjigawar barbashi ke ɗauka, don haka yana buƙatar matsakaici; vacuum ba shi da barbashi. Echo juyawa ce, kuma lokacin da aka auna na sautin tafiya zuwa abin juyawa da dawowa ne. Don haka nisan hanya ɗaya shi ne sauri sau rabin lokacin, d = vt/2.",
      marking: [
        "Yana bayyana cewa sauti yana buƙatar matsakaicin barbashi.",
        "Yana kwatanta echo a matsayin igiyar sautin da ta juyo.",
        "Yana amfani da tunanin tafiyar gaba da dawowa don tabbatar da rabin lokaci.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Bututu mai buɗaɗɗun gefe biyu yana da tsawon 0.5 m. Saurin sauti a cikin bututun 340 m/s ne. Ka nemo frequency na farko. Bayyana dalilin da ya sa bututun yake yin sauti ba tare da igiya ba. Faɗi zato ɗaya.",
      whyItTransfers:
        "Darasin yana amfani da lokacin echo da ka'idar igiya. Bututun yana gabatar da igiyar tsaye tare da sharadi a gefen, don haka ɗalibi dole ya danganta tsawon igiya da tsawon bututu kafin ya yi amfani da v = fλ.",
      answer:
        "Ga bututu mai buɗaɗɗun gefe biyu, sauti mafi ƙanƙanta yana da antinode a kowane gefe. Yana da node ɗaya a tsakiya. Don haka tsawon bututun rabin tsawon igiya ne. Saboda haka λ = 2L = 1.0 m. Sannan f = v/λ = 340/1.0 = 340 Hz. Iskar da ke cikin bututun tana resonance domin juyawar a buɗaɗɗun gefen tana ƙarfafa wasu frequencies. Lissafin yana ɗauka cewa saurin 340 m/s ne a ko'ina, bututun daidai ne, kuma gyare-gyaren gefen ba su da muhimmanci.",
      marking: [
        "Yana danganta tsawon igiya na farko da tsawon bututu sau biyu.",
        "Yana amfani da v = fλ ya sami 340 Hz.",
        "Yana bayyana resonance kuma ya faɗi zato game da bututu ko sauri.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Me ya sa sauti yake buƙatar matsakaici?",
      answer:
        "Jijjigawar barbashi ce ke ɗauke shi, don haka idan babu barbashi babu abin da zai miƙa tashin hankalin.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Menene frequency na sauti yake ƙayyadewa?",
      answer: "Pitch ɗinsa; frequency mafi girma ana jinsa a matsayin sauti mafi tsayi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Yaya ake lissafta nisa zuwa abin juyawa daga lokacin echo?",
      answer: "Yi amfani da d = vt/2, domin sauti yana tafiya zuwa can yana kuma dawowa.",
      when: "month-later",
    },
  ],
  summary: [
    "Za ka iya bayyana dalilin da ya sa sauti yake buƙatar matsakaici?",
    "Za ka iya bambanta pitch da ƙarar sauti ta amfani da frequency da amplitude?",
    "Za ka iya lissafta nisan echo da d = vt/2?",
    "Za ka iya amfani da v = f λ don nemo tsawon igiya ko sauri?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kowane furci, tebur da sawu ana faɗin su a cikin kalmomi, don haka mai karatu da ba zai iya ganin tsarin ba har yanzu yana jin abin da kowane sashe yake wakilta.",
    },
    {
      need: "motor",
      alternative:
        "Ana rubuta amsoshi a cikin filaye na yau da kullun ko a zaɓe su da maɓallan standard; ba a buƙatar ja, zana ko motsa manuniya a kan kari.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana raba aikin zuwa gajerun layuka masu lakabi, kuma ana bayyana sabon kalma a inda ya fara bayyana maimakon a wani ƙamus na daban.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Bayani, misalai, ayyukan horo, jarrabawa, aikin canja wurin da tambayoyin tunawa na asali ne ga OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar a kan abin da aka wallafa na GCSE Physics: igiyoyi, sauti, echo, frequency da resonance.",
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
      translator: "OpenMind machine draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const HAUSA_TITLE = "Sauti";
