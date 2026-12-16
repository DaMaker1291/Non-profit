import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the energy changes lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-changes",
  version: "1.1.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, energy changes: exothermic and endothermic reactions, bond energies, reaction profiles and calorimetry",
    level: "Key Stage 3 to GCSE",
    note:
      "An ambaci iyakar darasin a kan abin da aka wallafa game da canjin makamashi. Duk bayani, misalai, ayyukan horo da jarrabawa na asali ne; ba a kwafi wani rubutu na musamman, tambayar jarrabawa ko tsarin ba da maki ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Rarraba aikin sinadari a matsayin mai fitar da zafi ko mai shan zafi. Yi amfani da canjin zafin jiki da alamar ΔH. Ka faɗi abin da alamar take nufi.",
      evidence:
        "Ga abin dumama hannu, buhunan sanyi da konewar methane, ɗalibin ya faɗi ko abin da ke kewaye yana ɗumi ko yana yin sanyi, ya bayar da alamar ΔH, kuma ya bayyana cewa alamar tana bayanin tsarin ne ba ma'aunin zafi ba.",
    },
    {
      statement:
        "Lissafa ΔH daga enthalpy na haɗi. Ka faɗi dalilin da ya sa amsar kiyasi ce kawai.",
      evidence:
        "Ga H₂ + Cl₂ → 2HCl, ɗalibin ya ƙara haɗin da suka karye (436 + 243 = 679), ya ƙara haɗin da suka samu (2 × 432 = 864), ya bayar da ΔH = −185 kJ/mol kuma ya ce enthalpy na haɗi a matsakaici ne yake sa amsar ta zama kiyasi.",
    },
    {
      statement:
        "Yi amfani da q = m c ΔT don nemo zafin da aka musayar. Ka raba shi da mol don samun ΔH ga kowane mol.",
      evidence:
        "Ɗalibin ya lissafa q ga nauyi da hawan zafin da aka faɗa, ya canza joules zuwa kilojoules, ya raba da adadin da ya yi aiki, kuma ya ba da alamar bisa ga ko ruwan ya yi zafi ko sanyi.",
    },
    {
      statement:
        "Bambanta makamashin kunna aiki da ΔH a kan zanen aikin makamashi. Ka faɗi abin da catalyst yake canzawa.",
      evidence:
        "Ɗalibin ya yi wa Eₐ alama a matsayin hawan daga sinadaran da ke shiga zuwa kololuwa, da ΔH a matsayin bambanci tsakanin matakin abin da ya shiga da na samfur, sannan ya ce catalyst yana rage Eₐ ba tare da ya motsa kowanne mataki ba.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["rates-reaction", "energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "Hydrogen da oxygen ba sa aiki a zafin ɗaki. Aikin yana fitar da makamashi mai yawa. Me ya sa ba ya faruwa?",
        answer:
          "Kwayoyin halitta dole su haɗu da farko. Haɗuwar dole ta ɗauki isasshen makamashi don karya haɗin. Sannan sabbin haɗi za su iya samuwa. A zafin ɗaki, haɗuwa kaɗan ne ke da wannan makamashin. Don haka aikin yana sannu ƙwarai. Har yanzu yana fitar da makamashi gaba ɗaya. Yana sannu ne kawai da ba a iya ganinsa.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "Kwallon ƙafa ya faɗo, ya bugi ƙasa sannan ya tsaya. An lalata makamashinsa ne? Ka faɗi inda ya tafi.",
        answer:
          "A'a. Wurin ajiyar makamashin motsi na ƙwallon ya ɓace. Makamashin ya koma wurin zafin ƙwallon, ƙasa da iska. Wani ɓangare ya zama sauti. Jimillar makamashin tsarin da ya fi girma ɗaya ne.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Ka buɗe abin dumama hannu kuma zai yi zafi. Ka fasa buhun sanyi kuma zai yi sanyi. Dukansu ayyukan sinadari ne. Ba a haɗa su da wuta ba. Bambancin shi ne alkiblar makamashin. A cikin abin dumama hannu, samfuran suna ɗauke da enthalpy kaɗan fiye da abin da ya shiga. Makamashin da ya rage yana fita a matsayin zafi. A cikin buhun sanyi, samfuran suna ɗauke da ƙari. Wannan ƙarin makamashin yana zuwa daga hannunka.",
    why:
      "Canjin makamashi shi ne yadda kimiyyar sinadari ke biyan kuɗin kanta. Man fetur yana da amfani domin konewarsa tana fitar da makamashi. Buhun sanyi yana da amfani domin narkar da gishiri yana shan makamashi. Wannan lissafin ɗaya yana bayanin zanen aikin makamashi. Yana bayanin dalilin da ya sa zanen yake da tuddai. Yana bayanin dalilin da ya sa catalyst yake sa aiki ya yi sauri. Ba ya sa aikin ya fitar da ƙarin makamashi. Yana kuma bayanin sakamakon calorimetry. Dole a raba hawan zafin da adadin da ya yi aiki. Wata ma'anar mai fitar da zafi ɗaya ba za ta iya amsa waɗannan tambayoyin ba.",
  },

  explanation: [
    {
      heading: "Alamar ΔH tana faɗin inda makamashin ya tafi",
      paragraphs: [
        "Enthalpy shi ne makamashin da tsarin yake riƙe da shi a matsayin matsi na dindindin. Aiki yana iya canza wannan riƙon. Samfuran na iya zama ƙasa fiye da abin da ya shiga. Ko kuma suna iya zama sama. ΔH shi ne bambancin. Shi ne samfur a debe abin da ya shiga. Idan samfuran suna riƙe da kaɗan, ΔH mara kyau ne. Wannan aikin yana fitar da zafi. Makamashin da ya bar tsarin yana dumama abin da ke kewaye. Idan samfuran suna riƙe da ƙari, ΔH tabbatacce ne. Wannan aikin yana shan zafi. Yana ɗaukar makamashi daga abin da ke kewaye, don haka suka yi sanyi.",
        "Ma'aunin zafi yana karanta abin da ke kewaye, ba tsarin ba. Shi ne ya sa alamar za ta iya zama kamar tana juyawa. Aikin da ke fitar da zafi yana da ΔH mara kyau. Har yanzu yana sa maganin ya yi zafi. Aikin da ke shan zafi yana da ΔH tabbatacce. Yana sa maganin ya yi sanyi. Aikin da ba ya jin zafi ko sanyi yana iya canza makamashi har yanzu. Canjin yana iya zama kaɗan. Aikin yana iya zama sannu. Sannan zafi yana fita daidai da saurin da yake shigowa.",
      ],
    },
    {
      heading: "Karya haɗi yana cin makamashi; ƙirƙirar haɗi yana biya shi",
      paragraphs: [
        "Haɗin covalent tsari ne mai ƙarfi na lantarki da ake rabawa. Jawo atom ɗin ya rabu yana ɗaukar makamashi. Don haka kowane haɗin da aka karya a cikin abin da ya shiga kuɗi ne. Ƙirƙirar sabon haɗi yana sakin makamashi. Don haka kowane haɗin da aka yi a cikin samfur biya ne. Aiki yana fitar da zafi idan biyan ya fi kuɗi girma. Karya haɗi ba ya sakin makamashi. Lissafin gaba ɗaya yana da abin da ya shigo fiye da abin da ya fita ne kawai.",
        "Enthalpy na haɗi a matsakaici ne. Ana auna kowanne ga haɗi a yanayin iskar gas. Don haka jimillar kiyasi ce, ba ƙimar daidai ba. Haɗin O–H ɗaya yana da enthalpy ɗan bambanci a ruwa da a cikin barasa. Teburin yana bayar da matsakaicin ƙima a cikin abubuwa da yawa. Hanyar tana hasashen alamar da kyau. Tana hasashen girman kiyasi da kyau. Ba za ta iya maye gurbin calorimeter ba idan ana buƙatar ƙimar daidai. Lissafin yana kuma ɗaukan cewa kowane haɗin da aka jera yana karyewa. Hakan gaskiya ne ga atom ɗin. Hanyar aikin na iya karya wasu haɗin dabam.",
      ],
    },
    {
      heading: "Calorimetry yana auna zafi, sannan mol yana raba shi",
      paragraphs: [
        "Kwandon da yake riƙe da ruwa ana kiransa calorimeter. Gwajin calorimetry yana barin aikin ya dumama ko ya sanyaya sanannen nauyin ruwa. Makamashin da aka musayar shi ne nauyin ruwan, sau ƙarfin ɗaukar zafi na musamman. Ka ninka haka da canjin zafin jiki. Ƙarfin ɗaukar zafi na musamman shi ne makamashin da ake buƙata don ɗaga gram ɗaya da digiri ɗaya na Celsius. Ga ruwa yana kusa da joules 4.18 ga kowane gram ga kowane digiri. Sakamakon, q, shi ne zafin adadin da ya yi aiki a wannan gwajin. Ba zafin cikakken mol ba ne.",
        "Don bayar da ΔH ga kowane mol, ka raba q da adadin mol da suka yi aiki. Ka canza joules zuwa kilojoules kafin ka bayar da kilojoules ga kowane mol. Sannan ka zaɓi alamar daga canjin zafin jiki. Idan ruwan ya yi zafi, aikin ya saki zafi. Don haka ΔH mara kyau ne. Raba shi ne inda amsoshi da yawa ke kuskure. q jimillar makamashi ne. Ba yana da ma'anar ga kowane mol ba sai an raba shi da adadin.",
      ],
    },
    {
      heading: "Zane yana nuna shinge da bambanci",
      paragraphs: [
        "Zanen aikin makamashi yana zana makamashi a kan tafiyar aikin. Abin da ya shiga yana kan mataki ɗaya. Samfur yana kan wani mataki. Tsakanin su akwai kololuwa. Hawan daga abin da ya shiga zuwa kololuwa shi ne makamashin kunna aiki. Wannan shi ne mafi ƙarancin makamashin da barbashi da suka haɗu suke buƙata don fara aikin. Bambanci tsakanin matakan biyu shi ne ΔH. Waɗannan manyan guda biyu ne dabam. Kuskure su shi ne kuskuren da zanen yake fi bayyanawa.",
        "Catalyst yana buɗe wata hanya dabam. Yana sa kololuwa ta yi ƙasa, don haka haɗuwa da yawa suna da isasshen makamashi. Sa'annan saurin aikin yana ƙaruwa. Catalyst baya motsa matakan abin da ya shiga ko samfur. Don haka ΔH baya canzawa. A aikin da ke fitar da zafi, samfuran suna ƙasa da abin da ya shiga. A aikin da ke shan zafi, suna sama da shi. Zanen zane ne kawai. Yana nuna shinge da bambanci. Baya nuna kowane mataki na ainihin hanyar aiki.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      figure: {
        spec: {
          kind: "number-line",
          min: 600,
          max: 900,
          marks: [
            { value: 864, label: "masu shiga", tone: "muted" },
            { value: 679, label: "samfur" },
          ],
          jump: { from: 864, to: 679, label: "ΔH = −185 kJ" },
        },
        caption: "A aikin da ke fitar da zafi, enthalpy na samfur ya yi ƙasa da na abin da ya shiga da 185 kJ; ΔH = −185 kJ.",
      },
      body:
        "Daidaitaccen lissafi yana kayyade haɗi nawa suke karyewa da nawa suke samuwa. Kwayar hydrogen ɗaya da kwayar chlorine ɗaya suna karya haɗi uku gaba ɗaya. Sannan kwayoyin hydrogen chloride biyu suna samun sabbin haɗi biyu.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "Lissafin ya daidaita. Kowane ɓangare yana da atom hydrogen biyu da atom chlorine biyu. Yi amfani da H–H 436, Cl–Cl 243 da H–Cl 432 kJ/mol. Sannan ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "Lissafin calorimetry yana ƙidaya zafin da ruwa ya samu. Nauyi dole ya kasance a gram. Ƙarfin ɗaukar zafi na musamman dole ya kasance a joules ga kowane gram ga kowane digiri. Canjin zafin jiki dole ya kasance a digiri Celsius. Sakamakon yana a joules.",
      notation: "q = m × c × ΔT",
      caption:
        "Ruwan yana da nauyin 100 g kuma ya yi zafi da 6.8 °C. Sannan q = 100 × 4.18 × 6.8 = 2842.4 J. Wannan shi ne zafin adadin da ya yi aiki. Har yanzu ba canjin enthalpy ga kowane mol ba ne.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "A kololuwa, barbashin da suka haɗu suna da isasshen makamashi don fara karya tsoffin haɗi. Kololuwar yanayin miƙa mulki ne. Ba samfur mai tsayawa ba ne. Barbashin da ba su kai ta ba suna tsalle su rabu ba tare da sun canza ba. Shi ne ya sa aikin da yake da kyau zai iya zama sannu.",
      notation: "masu shiga → yanayin miƙa mulki → samfur",
      caption:
        "Shingen shi ne makamashin kunna aiki. Bambanci tsakanin matakin abin da ya shiga da samfur shi ne ΔH. Catalyst yana rage shingen. Baya canza bambancin.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "Lissafin haɗi rabe-rabe ne, kuma tsari yana da muhimmanci. Ka ƙara kowane haɗin da ya karye a cikin abin da ya shiga. Ka ƙara kowane haɗin da ya samu a cikin samfur. Sannan ka debe jimillar ta biyu daga ta farko. Sakamako mara kyau yana nufin haɗin da suka samu sun saki fiye da haɗin da suka karye suka sha.",
      notation: "ΔH = Σ(haɗin da ya karye) − Σ(haɗin da ya samu)",
      caption:
        "Ga H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. Amsar kiyasi ce. Enthalpy na haɗi a matsakaici ne, ba ƙimar wannan aiki ɗaya ba.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Lissafa ΔH ga H₂ + Cl₂ → 2HCl. Yi amfani da H–H 436, Cl–Cl 243 da H–Cl 432 kJ/mol. Ka faɗi ko aikin yana fitar da zafi ko yana shan zafi.",
      steps: [
        {
          move: "Jeranta haɗin da suke karyewa a cikin abin da ya shiga: H–H ɗaya da Cl–Cl ɗaya.",
          why:
            "Karya haɗi shi ne kuɗin makamashi. Ka ƙidaya kowane haɗin abin da ya shiga da zai karye kafin ka kalli haɗin samfur.",
        },
        {
          move: "Ƙara enthalpy na haɗi: 436 + 243 = 679 kJ/mol da aka sha.",
          why:
            "Waɗannan matsakaicin ƙima ne na haɗin iskar gas. Jimillar tana kiyasin makamashin da ake buƙata don raba abin da ya shiga zuwa atom.",
        },
        {
          move: "Jeranta sannan ka ƙara haɗin da suka samu: haɗin H–Cl biyu. Wato 2 × 432 = 864 kJ/mol da aka saki.",
          why:
            "Haɗin H–Cl biyu ne suka samu. Daidaitaccen lissafi yana samar da kwayoyin hydrogen chloride biyu, ba ɗaya ba.",
        },
        {
          move: "Debe makamashin da aka saki daga makamashin da aka sha. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "Sakamako mara kyau yana nufin ƙirƙirar haɗi ya saki fiye da yadda karya haɗi ya sha. Don haka aikin yana fitar da zafi.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, don haka aikin yana fitar da zafi.",
    },
    {
      id: "w2",
      prompt:
        "Wani aiki ya ɗaga zafin 100 g na ruwa da 6.8 °C. Adadin da ya yi aiki 0.0500 mol ne. Ka ɗauki c = 4.18 J/g °C. Lissafa ΔH ga kowane mol.",
      steps: [
        {
          move: "Lissafa zafin da ruwa ya samu: q = 100 × 4.18 × 6.8 = 2842.4 J.",
          why:
            "Nauyin ruwan, ƙarfin ɗaukar zafi na musamman da hawan zafinsa su ne abubuwan shiga. Tare suke bayar da makamashin da ya sha. Raka'a ita ce joule.",
        },
        {
          move: "Canza zafin zuwa kilojoules: 2842.4 ÷ 1000 = 2.8424 kJ.",
          why:
            "Ana bayar da ΔH ga kowane mol a kilojoules ga kowane mol. Don haka sai an fara canza joules.",
        },
        {
          move: "Raba da adadin da ya yi aiki: 2.8424 ÷ 0.0500 = 56.848 kJ/mol.",
          why:
            "Gwajin ya auna zafin 0.0500 mol. Bai auna cikakken mol ba, don haka a ninka shi zuwa ɗaya.",
        },
        {
          move: "Zaɓi alamar. Ruwan ya yi zafi, don haka aikin ya saki zafi. Wannan yana bayar da ΔH = −56.8 kJ/mol.",
          why:
            "Ma'aunin zafi yana auna abin da ke kewaye. Hawan zafin jiki yana nufin tsarin ya rasa enthalpy zuwa gare su.",
        },
      ],
      answer: "ΔH = −56.8 kJ/mol, don haka aikin yana fitar da zafi.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Karya haɗi yana sakin makamashi, shi ne ya sa man fetur mai ƙonewa yake fitar da zafi.",
      whyItFails:
        "Karya kowane haɗi yana ɗaukar makamashi. Haɗi tsari ne mai tsayawa. Jawo shi ya rabu yana da kuɗi. Man fetur yana ƙonewa yana fitar da zafi saboda wani dalili dabam. Sabbin haɗin da ke cikin carbon dioxide da ruwa suna sakin makamashi fiye da haka. Haɗin da suka karye a cikin man fetur da oxygen sun sha kaɗan. Zafin shine bambancin. Ba ya zuwa daga karya haɗin ba.",
      correction:
        "Rubuta lissafin a layi biyu. Haɗin da suka karye kuɗi ne. Haɗin da suka samu biya ne. Alamar ΔH ita ce biya a debe kuɗi.",
      contrast: {
        wrong: "haɗin da ke cikin man fetur ya karye ya saki zafin",
        right:
          "karya haɗin man fetur yana cin makamashi; ƙirƙirar carbon dioxide da ruwa yana sakin ƙari, don haka bambancin yana fita a matsayin zafi",
      },
    },
    {
      id: "m2",
      belief: "Aikin da ke fitar da zafi yana da ΔH tabbatacce, domin zafin jiki yana ƙaruwa.",
      whyItFails:
        "ΔH yana bayanin tsarin. Zafin jiki yana bayanin abin da ke kewaye. A aikin da ke fitar da zafi, tsarin yana rasa enthalpy zuwa abin da ke kewaye. Don haka ΔH mara kyau ne, duk da cewa ma'aunin zafi yana hawa. Aikin da ke shan zafi yana da ΔH tabbatacce. Yana sanyaya abin da ke kewaye.",
      correction:
        "Yanke alamar daga alkiblar canjin makamashi. Kada ka karanta ta daga ma'aunin zafi. Mai fitar da zafi yana nufin makamashi yana barin tsarin, don haka ΔH mara kyau ne.",
      contrast: {
        wrong: "maganin ya yi zafi, don haka ΔH dole ya zama tabbatacce",
        right:
          "maganin ya yi zafi domin tsarin ya saki enthalpy, don haka ΔH mara kyau ne",
      },
    },
    {
      id: "m3",
      belief: "q daga m c ΔT shi ne canjin enthalpy ga kowane mol tun tuni.",
      whyItFails:
        "q shi ne zafin da aka musayar ga adadin da ya yi aiki a wannan gwajin. Raka'arsa joule ce. Enthalpy ga kowane mol yana buƙatar q a raba da mol ɗin. Sannan a canza zuwa kilojoules ga kowane mol. Ka ɗauki alamar daga canjin zafin jiki. Bayar da q shi kaɗai yana bayar da jimillar makamashi. Jimillar tana dogara da nawa ka yi amfani da shi.",
      correction:
        "Ka ɗauki raka'o'in tare. q yana a joules. n yana a moles. q ÷ n yana a joules ga kowane mol. Canza zuwa kilojoules ga kowane mol bayan rabon kawai.",
      contrast: {
        wrong: "q = 2842.4 J, don haka ΔH = 2842.4 kJ/mol",
        right:
          "q = 2842.4 J ga 0.0500 mol, don haka ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Yi amfani da enthalpy na haɗi don lissafa ΔH ga N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 da N–H 391 kJ/mol.",
      hint:
        "Ka ƙidaya haɗin H–H uku da suke karyewa da haɗin N–H shida da suke samuwa; coefficients na daidaitaccen lissafi su ne ke yanke shawarar adadin biyun.",
      answer:
        "Haɗin da ya karye = 945 + 3 × 436 = 2253 kJ/mol. Haɗin da ya samu = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, don haka aikin yana fitar da zafi.",
      feedback: {
        correct:
          "Daidai. Haɗin N–H shida suna zuwa daga kwayoyin NH₃ biyu, kowanne yana da haɗin N–H uku; alamar mara kyau tana nufin haɗin da suka samu sun saki fiye da haɗin da suka karye suka sha.",
        incorrect:
          "Duba adadin: haɗin H–H uku suna karyewa, kwayoyin NH₃ biyu kuma suna samun haɗin N–H shida. Sannan ka debe haɗin da suka samu daga haɗin da suka karye.",
      },
    },
    {
      id: "p2",
      prompt:
        "25.0 cm³ na hydrochloric acid 1.00 mol/dm³ an daidaita shi da sodium hydroxide mai yawa. Zafin jiki ya haura da 6.5 °C. Lissafa q, sannan ΔH ga kowane mol na ruwa da aka samu. Ka ɗauki maganin yana da yawa da ƙarfin ɗaukar zafi na ruwa.",
      hint:
        "25.0 cm³ na magani kusan 25.0 g ne. Canza ƙara zuwa dm³ kafin neman mol: 25.0 cm³ = 0.0250 dm³.",
      answer:
        "q = 25.0 × 4.18 × 6.5 = 679.25 J = 0.679 kJ. Mol na acid = 1.00 × 0.0250 = 0.0250 mol, kuma kowane mol na acid yana samar da mol ɗaya na ruwa. ΔH = −0.679 ÷ 0.0250 = −27.2 kJ/mol.",
      feedback: {
        correct:
          "Daidai. Alamar mara kyau ce domin zafin jiki ya haura, kuma raba da 0.0250 mol shi ne yake juya zafin da aka auna zuwa canjin enthalpy ga kowane mol.",
        incorrect:
          "Duba abubuwa biyu: 25.0 cm³ shi ne 0.0250 dm³, ba 25 dm³ ba; kuma dole a raba q da mol ɗin kafin a kira shi ΔH ga kowane mol.",
      },
    },
    {
      id: "p3",
      prompt:
        "Aikin da ke fitar da zafi yana da abin da ya shiga a 120 kJ/mol da samfur a 50 kJ/mol. Kololuwar zanen sa tana a 270 kJ/mol. Ka faɗi makamashin kunna aiki da ΔH. Bayyana abin da catalyst yake canzawa, da abin da baya canzawa.",
      hint:
        "Eₐ ita ce hawa daga abin da ya shiga zuwa kololuwa; ΔH shi ne matakin samfur a debe matakin abin da ya shiga.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Catalyst yana rage kololuwa, don haka Eₐ tana raguwa, amma baya motsa matakin abin da ya shiga ko na samfur, don haka ΔH tana nan a −70 kJ/mol.",
      feedback: {
        correct:
          "Daidai. Ana auna shingen daga abin da ya shiga, yayin da ake auna ΔH tsakanin matakan biyu, shi ne ya sa catalyst zai iya canza ɗaya ba tare da ya canza ɗayan ba.",
        incorrect:
          "Eₐ ita ce hawa daga abin da ya shiga zuwa kololuwa (150 kJ/mol), ba tsayin kololuwa daga sifili ba; ΔH ita ce samfur a debe abin da ya shiga, don haka 50 − 120 = −70 kJ/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Lissafa ΔH ga H₂ + Br₂ → 2HBr. Yi amfani da H–H 436, Br–Br 193 da H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Ya ƙara haɗin da suka karye: 436 + 193 = 629 kJ/mol.",
        "Ya ƙara haɗin da suka samu: 2 × 366 = 732 kJ/mol, sannan ya bayar da 629 − 732 = −103 kJ/mol.",
      ],
      check: {
        accepted: [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Wani aiki ya ɗaga zafin 50.0 g na ruwa da 4.0 °C. Lissafa zafin da ruwa ya samu. Ka ɗauki c = 4.18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Ya yi amfani da q = m c ΔT tare da nauyi a gram da canjin zafin a digiri.",
        "Ya bayar da 50.0 × 4.18 × 4.0 = 836 J tare da raka'a.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Catalyst yana sa aiki ya yi sauri. Canjin enthalpy tare da catalyst da kuma babu shi ɗaya ne. Bayyana dalilin da ya sa maganganun biyu duk gaskiya ne.",
      modelAnswer:
        "Catalyst yana buɗe wata hanya dabam. Wannan hanyar tana da ƙarancin makamashin kunna aiki. Don haka haɗuwa da yawa suna da isasshen makamashi don yin aiki. Saurin aikin yana ƙaruwa. Catalyst baya canza makamashin abin da ya shiga ko samfur. ΔH ita ce bambanci tsakanin waɗannan matakan biyu. Don haka ΔH baya canzawa. Catalyst yana rage shingen da ke tsakanin matakan. Baya motsa matakan. Ba a kuma idar da catalyst ɗin. Don haka zai iya maimaita wannan hanya dabam sau da yawa.",
      marking: [
        "Ya bayyana cewa catalyst yana rage makamashin kunna aiki ta hanyar samar da wata hanya dabam.",
        "Ya danganta ƙaramin shinge da yawan haɗuwar da suka yi nasara don haka saurin aiki ya ƙaru.",
        "Ya faɗi cewa matakan makamashi na abin da ya shiga da samfur, don haka ΔH, ba su canzawa.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Ɗalibi yana shirin gwajin calorimetry. Zinc yana aiki da maganin jan ƙarfe(II) sulfate. Bayyana abubuwan da za a auna. Bayyana yadda za a samu zafin da aka musayar. Sannan bayyana yadda za a samu ΔH ga kowane mol. Faɗi canji ɗaya da zai rage ɓarnar zafi.",
      modelAnswer:
        "Auna sanannen ƙara na maganin jan ƙarfe(II) sulfate. Ka ɗauki yawansa daidai da na ruwa, don ka samu nauyinsa. Rubuta zafin farko. Ƙara zinc sananne mai yawa. Ka juya shi. Rubuta mafi girman zafin da aka kai. Lissafa zafin da maganin ya samu da q = m c ΔT, ka yi amfani da c = 4.18 J/g °C. Nemo mol na jan ƙarfe(II) sulfate da suka yi aiki. Yi amfani da maida hankalinsa da ƙararsa. Canza q zuwa kilojoules. Raba da waɗannan mol ɗin. Aikin yana fitar da zafi, don haka maganin ya yi zafi kuma ΔH mara kyau ne: ΔH = −q/n. Yi amfani da kofi mai hana zafi ko murfi. Wannan yana rage ɓarnar zafi zuwa abin da ke kewaye. Ƙara zinc da sauri, don kada a rasa mafi girman zafin.",
      marking: [
        "Ya auna ƙara ko nauyin maganin, zafin farko da mafi girman zafin bayan ƙara zinc.",
        "Ya yi amfani da q = m c ΔT tare da nauyin maganin da hawan zafin, ya kuma canza joules zuwa kilojoules.",
        "Ya raba q da mol na jan ƙarfe(II) sulfate da suka yi aiki kuma ya ba ΔH alamar mara kyau domin maganin ya yi zafi.",
        "Ya ambaci ingantaccen gyara, kamar kwano mai hana zafi ko murfi, wanda zai rage ɓarnar zafi zuwa abin da ke kewaye.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Buhun sanyi yana ɗauke da ammonium nitrate a matsayin kauri wanda hatimi ya raba shi da ruwa. Idan hatimin ya karye, gishirin yana narkewa kuma buhun yana yin sanyi. Bayyana dalilin da ya sa buhun yake yin sanyi, ta amfani da ΔH da abin da ke kewaye. Ka hasashen alamar ΔH ga narkewar.",
      whyItTransfers:
        "Darasin ya yi amfani da aiki tsakanin sinadari biyu. A nan aikin narkewa ne, kuma dole ɗalibin ya tura wannan lissafin tsari da abin da ke kewaye zuwa canjin jiki maimakon aiki, sannan ya zaɓi alamar daga alkiblar canjin makamashi.",
      answer:
        "Narkewar ammonium nitrate yana shan zafi: aikin yana ɗaukar makamashi fiye da yadda yake saki. Tsarin (gishiri da ruwa) yana samun enthalpy, don haka ΔH tabbatacce ne. Wannan makamashin yana zuwa daga abin da ke kewaye, har da ruwa da buhun, don haka makamashin zafinsu yana raguwa kuma buhun yana jin sanyi. Ba a lalata makamashin ba; ya tafi daga abin da ke kewaye zuwa tsarin. Buhun yana da amfani domin jin sanyin yana dawwama yayin da gishirin yake ci gaba da narkewa.",
      marking: [
        "Ya gano aikin a matsayin mai shan zafi kuma ya ba ΔH alamar tabbatacce.",
        "Ya bayyana cewa ana ɗaukar makamashi daga abin da ke kewaye, yana rage zafinsu.",
        "Ya yi amfani da kiyayewar makamashi maimakon ya ce an ƙirƙiri sanyi ko makamashi ya ɓace.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Faɗi dangantakar da ke tsakanin karya haɗi, ƙirƙirar haɗi da alamar ΔH.",
      answer:
        "Karya haɗi yana sha makamashi kuma ƙirƙirar haɗi yana sakin sa. ΔH shi ne makamashin da aka sha a debe makamashin da aka saki; ΔH mara kyau yana nufin an saki fiye da yadda aka sha, don haka aikin yana fitar da zafi.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Wani aiki ya ɗaga zafin 150 g na ruwa da 10.0 °C. Ka ɗauki c = 4.18 J/g °C, lissafa zafin da ruwa ya samu.",
      answer: "q = 150 × 4.18 × 10.0 = 6270 J, ko 6.27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Bayyana dalilin da ya sa makamashin kunna aiki a zanen aikin makamashi ba shi ne adadi ɗaya da ΔH ba.",
      answer:
        "Makamashin kunna aiki shi ne tsayin daga abin da ya shiga zuwa kololuwa, shingen da haɗuwa dole ta tsallake. ΔH ita ce bambanci tsakanin matakin abin da ya shiga da samfur. Catalyst zai iya rage shingen ba tare da ya canza ΔH ba.",
      when: "month-later",
    },
  ],

  summary: [
    "ΔH ita ce enthalpy na samfur a debe ta abin da ya shiga. Mara kyau ce ga mai fitar da zafi, tabbatacce ga mai shan zafi.",
    "Karya haɗi yana cin makamashi. Ƙirƙirar haɗi yana sakin sa. Don haka ΔH = haɗin da ya karye − haɗin da ya samu. Matsakaicin enthalpy na haɗi yana sa sakamakon ya zama kiyasi.",
    "Calorimetry yana bayar da q = m c ΔT ga adadin da ya yi aiki. Raba da mol ɗin. Sannan canza zuwa kilojoules ga kowane mol.",
    "A kan zane, Eₐ ita ce hawa daga abin da ya shiga zuwa kololuwa. ΔH ita ce bambanci tsakanin matakan biyu. Catalyst yana canza hawan ne kawai.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana kuma faɗin kowane lissafi da lissafin magana, kuma ana bayanin zanen aikin makamashi a matsayin jerin matakai da tsawo maimakon zane mai launi.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana rubuta mai fitar da zafi da mai shan zafi da kalmomi da alamu, ba a bambanta su da launi kawai ba; kololuwa da matakan zanen suna ɗauke da rubutun kalmomi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kowane lissafi yana bin tsari ɗaya na layi huɗu: dangantaka, saka lambobi da raka'o'i, sakamako a kilojoules, da alamar tare da dalilinta.",
    },
    {
      need: "motor",
      alternative:
        "Ana buga ko zaɓi duk amsoshi; babu zanen da dole a ja, a zana ko a canza girmansa don kammala darasin.",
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
        "Duk bayani, misalai, ayyukan horo, jarrabawa da bayanin zanen aikin makamashi na farko ne na OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar darasin ne kawai a kan abin da aka wallafa na GCSE chemistry game da canjin makamashi.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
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
