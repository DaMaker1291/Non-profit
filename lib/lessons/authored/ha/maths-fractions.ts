import type { AuthoredLesson } from "../../../lesson-contract";

// Juzu'i: lambar da ba adadi cikakke ba.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: fractions",
    level: "Key Stage 3 to Foundation GCSE",
    note: "An daidaita manufar da abin da aka buga na darasin. Ba a kwafi rubutun wata ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Yanke shawara wanne juzu'i biyu ya fi girma. Faɗi dalilin, ta amfani da girman ɓangarorin.",
      evidence:
        "Idan an ba shi uku bisa takwas da biyu bisa biyar, ɗalibin ya rubuta uku bisa takwas ya fi ƙanƙanta domin goma sha biyar bisa arba'in sun fi goma sha shida bisa arba'in kaɗan — ko kuma ya kwatanta kowanne da rabi — ba domin takwas ya fi huɗu girma ba.",
    },
    {
      statement: "Rubuta juzu'i mai daidaito. Faɗi dalilin da ya sa darajarsa take zama ɗaya.",
      evidence:
        "Ɗalibin ya samar da goma sha biyar bisa ashirin don uku bisa huɗu kuma ya ce ninka sama da ƙasa da lamba ɗaya yana canza sunan ɓangarorin ba tare da canza adadin ba.",
    },
    {
      statement: "Sanya juzu'i a kan layin lambobi daga sifili zuwa ɗaya. Karanta wurinsa a matsayin girmansa.",
      evidence:
        "Ɗalibin ya sanya biyar bisa takwas a dama na rabi da hagu na ɗaya, kuma ya bayyana dalilin da ya sa yake kusa da rabi fiye da ɗaya.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "An yanka sabulun cakulan zuwa ɓangarori huɗu daidai, ka ci ɗaya. An yanka wani sabulu iri ɗaya zuwa ɓangarori takwas daidai, ka ci ɗaya daga cikin waɗannan. Wanne ɓangare ya fi girma, kuma me ya sa?",
        answer:
          "Rubu'in. Yanke wannan sabulun zuwa ɓangarori da yawa yana sa kowane ɓangare ya zama ƙarami, don haka ɗaya bisa takwas rabin girman rubu'i ne.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "Menene ma'anar goma sha biyu a raba uku, a kalmomi?",
        answer:
          "Ko dai nawa ƙungiyoyin uku ne za su shiga cikin goma sha biyu, ko kuma girman kowane ɓangare idan an raba goma sha biyu zuwa sassa uku daidai. Dukkan amsoshin biyu huɗu ne.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "Menene 3 ninki 4, kuma menene 2 ninki 4?",
        answer:
          "12 da 8. Ninka lambar sama da lambar ƙasa da lamba ɗaya shi ne yadda ake yin juzu'i mai daidaito. Idan waɗannan gaskiyar ba su tabbata ba, gina su da ƙungiyoyi daidai gwargwado kafin ka ci gaba.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Abokai biyu sun sayi pizza iri ɗaya girman. Ɗaya ya yanka nasa zuwa yanka huɗu ya ci ɗaya. Ɗayan kuma ya yanka nasa zuwa yanka takwas ya ci ɗaya. Dukkansu sun ce sun ci yanka ɗaya. Ɗaya daga cikinsu ya ci pizza fiye da sau biyu.",
    why:
      "Duk suna iya zama gaskiya a lokaci ɗaya. Juzu'i lambobi biyu ne masu ayyuka biyu dabam. Lambar ƙasa ita ce girman kowane ɓangare. Tana faɗin ɓangarori nawa aka yanka dukan abin. Lambar sama tana ƙirga ɓangarorin da kake da su. Yawancin kuskuren juzu'i suna fitowa daga musanya waɗannan ayyuka biyu. Wannan darasi kuma yana amfani da ninkawa don yin juzu'i masu daidaito. Idan ninkawa bai tabbata ba, gina shi da ƙungiyoyi daidai gwargwado farko.",
  },

  explanation: [
    {
      heading: "Juzu'i yana ƙirga ɓangarori masu girman ɗaya",
      paragraphs: [
        "Rubuta juzu'i a matsayin cikakkun lambobi biyu da aka jera tare da layi a tsakani. A cikin biyar bisa takwas, ƙaramin lambar ana kiransa lambar ƙasa. Tana rubuta ɓangarori nawa daidai aka yanka dukan abin. Babbar lambar ana kiransa lambar sama. Tana ƙirga ɓangarori nawa daga cikin waɗannan kake ɗauka. Kowace ɓangare ɗaya bisa biyar ce a nan, don haka biyar daga cikinsu suna yin biyar bisa takwas. Layin yana nufin cikin, ba ɗebewa ba. Karanta juzu'in a matsayin ɓangarori biyar, kowanne ɗaya bisa takwas.",
        "Juzu'i na rukuni yana da lambar sama ɗaya. Ɗaya bisa biyar juzu'i ne na rukuni, ɗaya bisa takwas kuma wani ne. Babbar lambar ƙasa tana nufin ƙaramin ɓangare. Yanka kek ɗaya zuwa sassa biyar daidai, kowane sashe ɗaya bisa biyar ne. Yanka wannan kek ɗaya zuwa sassa takwas maimakon, kowane ɓangare ya fi ƙanƙanta. Kowane ɓangare dole ya ragu idan an raba dukan abin ga hanyoyi da yawa. Kek ɗin kansa bai girma ba. Don haka ɗaya bisa takwas ya fi ɗaya bisa biyar ƙanƙanta, ko da yake takwas ya fi biyar yawa. Lambar ƙasa tana faɗin girman ɓangare. Ba ta taɓa faɗin adadin ɓangarorin da kake da su ba.",
      ],
    },
    {
      heading: "Adadi ɗaya, sunaye da yawa",
      paragraphs: [
        "Ninka lambar sama da lambar ƙasa da lamba ɗaya yana yin juzu'i mai daidaito. Ɗauki ɗaya bisa biyu ka ninka lambobin biyu da uku. Za ka sami uku bisa shida. Ɓangarorin yanzu sun fi ƙanƙanta kuma sun fi yawa. Adadin duka ya kasance daidai. Shi ya sa alamar daidai ta dace tsakanin juzu'i biyu. Ka canza suna, ba daraja ba. Biyu bisa uku ya zama huɗu bisa shida, sannan shida bisa tara, sannan takwas bisa goma sha biyu. Kowane mataki yana riƙe darajar ɗaya. Ka'idar tana ɗauka cewa ka ninka lambobin biyu da lamba ɗaya maras sifili.",
        "Don kwatanta juzu'i biyu, ba su lambar ƙasa ɗaya. Uku bisa huɗu da biyu bisa uku ba za a iya kwatanta su da lambobin sama kawai ba. Sake rubuta uku bisa huɗu a matsayin tara bisa goma sha biyu. Sake rubuta biyu bisa uku a matsayin takwas bisa goma sha biyu. Yanzu ɓangarorin sun yi daidai da girman, don haka adadin yake yanke hukunci. Tara ya fi takwas yawa, don haka uku bisa huɗu ya fi girma. Wannan tunani ɗaya yana sauƙaƙa juzu'i. Nemo maɓallin lamba na biyu. Goma sha biyu bisa goma sha takwas ana raba sama da ƙasa da shida, yana ba da biyu bisa uku. Tsaya idan babu wani maɓalli sama da ɗaya da ya rage. Sauƙaƙawa yana ɗauka cewa maɓallin da kake cirewa ba sifili ba ne.",
      ],
    },
    {
      heading: "Juzu'i lamba ɗaya ne a kan layi",
      paragraphs: [
        "Kowane juzu'i aya ɗaya ce a kan layin lambobi. Uku bisa huɗu yana tsakanin sifili da ɗaya. Ya fi kusa da ɗaya fiye da sifili. Da zarar ka ga juzu'in a matsayin aya, kwatance da tarawa suna zama sauƙi. Kana kwatanta wurare, ba zazzage ka'idoji ba. Juzu'i da ya fi ɗaya kamar bakwai bisa huɗu ma aya ne. Bakwai bisa huɗu ya fi ɗaya. Rubuta shi a matsayin ɗaya cikakke da uku bisa huɗu, wanda muke kira ɗaya da uku bisa huɗu. Bakwai bisa huɗu a raba huɗu yana ba da ɗaya da uku sun rage. Adadi gauraye yana nuna cikakkun abubuwan kawai a gefen ɓangaren da ya rage.",
        "Layin lambobi yana ba da gwajin sauri a kan rabi. Ninka lambar sama sau biyu ka kwatanta da lambar ƙasa. Idan ninkin ya fi ƙanƙanta, juzu'in yana ƙasa da rabi. Uku bisa takwas yana ba da shida, wanda ya fi takwas ƙanƙanta. Don haka uku bisa takwas yana ƙasa da rabi. Biyu bisa biyar yana ba da huɗu, wanda ya fi biyar ƙanƙanta. Don haka biyu bisa biyar ma yana ƙasa da rabi. Don zaɓi tsakanin su, sake rubuta dukkansu da lambar ƙasa ɗaya. Wannan gwajin har yanzu yana ɗauka cewa lambar ƙasa tabbatacce ce.",
      ],
    },
    {
      heading: "Adadi na goma da kashi sunan lamba ɗaya ne",
      paragraphs: [
        "Uku bisa huɗu ana iya rubuta shi a matsayin sifili da saba'in da biyar. Wannan adadin kuma shine kashi saba'in da biyar cikin ɗari. Canza siffar ba ya canza girman lambar. Juzu'i, adadi na goma da kashi hanyoyi uku ne na rubuta daraja ɗaya. Ganin uku bisa huɗu a fili yana sauƙaƙa dukkan batutuwan biyu na gaba. Idan babu wannan hoton, kashi na iya zama kamar jerin dabaru. Gabanin zai kasance a cikin tunanin juzu'i. Ka ɗauki wannan hoton tunani ɗaya a dukkan siffofin uku.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Adadi ɗaya, an rubuta shi a hanyoyi uku. Kowane layi lamba ɗaya ce. Babu ɗaya daga cikinsu da yake tarawa.",
      notation: "3/4 = 0.75 = 75%",
      caption:
        "Uku bisa huɗu, sifili da saba'in da biyar, da kashi saba'in da biyar. Dukkansu suna tsaye a aya ɗaya a kan layin. Alamar daidai gaskiya ce. Sunan kawai ke canzawa.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Sanduna biyu masu girman ɗaya. Sandan sama yana da sassa huɗu, kuma uku a inuwa. Sandan ƙasa yana da sassa takwas, kuma shida a inuwa. Dukkan sandunan suna nuna adadin inuwa ɗaya. Wannan shi ne ma'anar uku bisa huɗu daidai da shida bisa takwas.",
      notation: "3/4 = 6/8",
      caption:
        "Yanka kowane rubu'i a rabi. Za ka sami adadi ninki biyu na ɓangarori. Kowane ɓangare rabin girman ne. Adadin inuwa ba ya motsawa. Shi ya sa ninka sassan biyu ke riƙe darajar.",
      figure: {
        spec: {
          kind: "bar",
          rows: [
            {
              parts: [
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1 },
              ],
              totalLabel: "sassan 4 · 3 a inuwa = 3/4",
            },
            {
              parts: [
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1 },
                { label: "", units: 1 },
              ],
              totalLabel: "sassan 8 · 6 a inuwa = 6/8",
            },
          ],
        },
        caption:
          "Sandan sama yana da uku daga cikin rubu'i huɗu a inuwa. Yanka kowane rubu'i a rabi yana ba da sandan ƙasa: shida daga cikin ɓangarori takwas daidai a inuwa, adadi ɗaya a cikin ɓangarori ninki biyu.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Layi daga sifili zuwa ɗaya. Yana nuna rabi, sannan rubu'i, sannan takwas. Uku bisa huɗu yana tsaye uku bisa huɗu na hanyar. Biyar bisa takwas yana nan da nan bayan tsakiya.",
      caption:
        "Wuri girma ne. Biyar bisa takwas ya wuce rabi. Biyar ya fi rabin takwas yawa. Kana iya ganin hakan ba tare da lambar ƙasa ɗaya ba.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 0.125, label: "1/8" },
            { value: 0.25, label: "1/4" },
            { value: 0.375, label: "3/8" },
            { value: 0.5, label: "1/2" },
            { value: 0.625, label: "5/8" },
            { value: 0.75, label: "3/4" },
            { value: 0.875, label: "7/8" },
            { value: 1, label: "1" },
          ],
          marks: [
            { value: 0.75, label: "3/4 = 6/8", tone: "accent" },
          ],
        },
        caption:
          "Uku bisa huɗu da shida bisa takwas suna sauka a aya ɗaya, domin yanka kowane rubu'i a rabi yana ninka adadin ba tare da canza adadi ba. Biyar bisa takwas yana hagu na wannan aya kuma dama na rabi.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Wanne ya fi girma, uku bisa takwas ko biyu bisa biyar? Nuna yadda kake yanke shawara.",
      steps: [
        {
          move:
            "Dubi girman ɓangarorin farko. Juzu'i ɗaya yana ƙirga takwas. Ɗayan yana ƙirga biyar. Ba za ka iya kwatanta lambobin sama ba tukuna.",
          why:
            "Uku da biyu suna iya kwatantawa ne kawai idan dukkan ƙirgagiyoyin suna amfani da ɓangare masu girman ɗaya. A nan ba haka suke ba.",
        },
        {
          move:
            "Sake rubuta juzu'in biyu da arba'in a ƙasa. Uku bisa takwas ya zama goma sha biyar bisa arba'in. Biyu bisa biyar ya zama goma sha shida bisa arba'in.",
          why:
            "Arba'in ita ce ƙaramar lambar da takwas da biyar duk suke rabawa. Ninka sama da ƙasa da lamba ɗaya yana riƙe darajar.",
        },
        {
          move:
            "Kwatanta adadin arba'in. Goma sha biyar ya fi goma sha shida ƙanƙanta. Don haka uku bisa takwas shi ne ƙaramin juzu'i.",
          why:
            "Da zarar ɓangarorin sun yi girman ɗaya, lambar sama ƙirga ce kawai. Goma sha biyar na girman ɗaya ya fi goma sha shida na wannan girman ƙanƙanta.",
        },
      ],
      answer: "uku bisa takwas ya fi biyu bisa biyar ƙanƙanta (15/40 a kan 16/40, don haka 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "Wani girke-girke yana amfani da uku bisa huɗu na buhun gari. Wani kuma yana amfani da biyar bisa shida. Wanne ya fi amfani, kuma nawa ne bambancin?",
      steps: [
        {
          move:
            "Nemo lambar ƙasa ɗaya ga huɗu da shida. Goma sha biyu yana aiki.",
          why:
            "Ɓangarorin girman dabam ne a yanzu. Ba za ka iya kwatanta ko debe su ba har sai sun yi daidai. Goma sha biyu ita ce ƙaramar lambar da huɗu da shida duk suke rabawa.",
        },
        {
          move:
            "Canza dukkansu. Uku bisa huɗu ita ce tara bisa goma sha biyu. Biyar bisa shida ita ce goma bisa goma sha biyu.",
          why:
            "Kowane mataki yana ninka sama da ƙasa da lamba ɗaya. Adadin garin ba ya canzawa. Adadin kawai yake canzawa.",
        },
        {
          move:
            "Kwatanta goma bisa goma sha biyu da tara bisa goma sha biyu. Goma debe tara shine ɗaya bisa goma sha biyu.",
          why:
            "Ɓangarori daidai suna nufin za ka iya debe adadin kai tsaye. Amsar ɗaya bisa goma sha biyu na buhu ce. Ba ɗaya bisa goma sha biyu na girke-girke ba ce.",
        },
      ],
      answer: "biyar bisa shida ya fi girma, da 1/12 na buhu",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Ɗaya bisa takwas ya fi ɗaya bisa huɗu girma, domin takwas ya fi huɗu girma.",
      whyItFails:
        "Lambar ƙasa tana ƙirga ɓangarorin. Babbar lambar ƙasa tana nufin kowane ɓangare ya fi ƙanƙanta. Yanka sanda ɗaya zuwa takwas, ba huɗu ba. Kowane ɓangare rabin girman da yake dā ne. Lambobin ƙasa suna bayyana yankan. Ba su bayyana adadin ba.",
      correction:
        "Karanta ƙasa a matsayin girma da sama a matsayin adadi. Sanda da aka yanka zuwa takwas tana da ƙananan ɓangarori fiye da wannan sanda da aka yanka zuwa huɗu. Ɓangarori da yawa suna raba dukan abu ɗaya.",
      contrast: {
        wrong: "1/8 > 1/4 domin 8 > 4",
        right: "1/8 < 1/4 domin ɗaya bisa takwas rabin girman rubu'i ne",
      },
    },
    {
      id: "m2",
      belief:
        "Juzu'i biyu masu lambobin ƙasa dabam ana iya kwatanta su ta kallon lambobin sama.",
      whyItFails:
        "Lambar sama tana ƙirga ɓangarori. Babban ɓangare da ƙaramin ɓangare abu ɗaya ne. Ba za a iya ƙirga yanka biyu manya da yanka uku ƙanana a kai da juna ba. Sanya yanka su zama girman ɗaya farko. Kwatanta sama kawai yana amsa tambaya dabam.",
      correction:
        "Sanya ɓangarorin girman ɗaya farko. Nemo lambar ƙasa ɗaya, sannan kwatanta adadin. Ko kuma kwatanta kowane juzu'i da rabi. Hakan ba ya buƙatar canji.",
      contrast: {
        wrong: "3/8 > 2/5 domin 3 > 2",
        right: "3/8 < 2/5 domin 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Haɗa juzu'i biyu yana nufin haɗa sama da haɗa ƙasa.",
      whyItFails:
        "Haɗa ƙasa yana canza girman kowane ɓangare a amsar. Sannan jimlar ba ta yin daga ɓangarorin da ka fara da su ba. Ɗaya bisa biyu da ɗaya bisa biyu zai zama biyu bisa huɗu. Amma rabi biyu cikakke ɗaya ne. Jimlar ta bayyana wani aiki dabam.",
      correction:
        "Haɗa adadin ɓangarori waɗanda riga suna girman ɗaya. Idan lambobin ƙasa sun yi daidai, haɗa sama kawai. Idan ba su yi daidai ba, canza farko. Sannan haɗa sama.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Wanne ya fi girma, biyu bisa uku ko uku bisa biyar? Nuna lambar ƙasa ɗaya da ka yi amfani da ita.",
      hint:
        "Ƙaramar lambar da uku da biyar duk suke rabawa ita ce goma sha biyar. Canza juzu'in biyu zuwa goma sha biyar kafin kwatance.",
      answer: "biyu bisa uku ya fi girma: 2/3 = 10/15 da 3/5 = 9/15",
      feedback: {
        correct:
          "Ka canza dukkansu zuwa goma sha biyar ka kwatanta goma da tara. Lambar ƙasa ɗaya ita ce ta ba da damar kwatancen.",
        incorrect:
          "Duba wace lamba ka canza zuwa. Idan an kwatanta sama kai tsaye, ɓangarorin har yanzu girman dabam ne — canza dukkansu zuwa goma sha biyar farko.",
      },
    },
    {
      id: "p2",
      prompt: "Rubuta juzu'in da ya yi daidai da uku bisa huɗu da lambar ƙasa ashirin.",
      hint:
        "Tambayi nawa aka ninka huɗu da shi ya kai ashirin, sannan ninka sama da wannan lambar.",
      answer: "goma sha biyar bisa ashirin",
      feedback: {
        correct:
          "Huɗu ninki biyar shine ashirin, don haka uku ninki biyar shine goma sha biyar. Ninka sassan biyu da biyar ya canza sunan ɓangarorin ba tare da canza adadi ba.",
        incorrect:
          "Idan ka rubuta uku bisa ashirin, ƙasa kawai ka canza — hakan yana sa juzu'in ya fi ƙanƙanta sau biyar. Duk abin da ka ninka ƙasa da shi, ninka sama da shi ma.",
      },
    },
    {
      id: "p3",
      prompt: "Shanya biyar bisa takwas, ɗaya bisa biyu da tara bisa goma sha shida bisa tsari, ƙarami da farko.",
      hint:
        "Goma sha shida lambar ƙasa ɗaya ce ga dukkansu uku. Canza kowane juzu'i kafin shanyawa.",
      answer: "ɗaya bisa biyu, sannan tara bisa goma sha shida, sannan biyar bisa takwas",
      feedback: {
        correct:
          "A cikin goma sha shida ukun su ne takwas, tara da goma, don haka tsarin shine ɗaya bisa biyu, tara bisa goma sha shida, biyar bisa takwas.",
        incorrect:
          "Duba canjin biyar bisa takwas: takwas ninki biyu shine goma sha shida, don haka sama ma dole ya ninki biyu zuwa goma. Shanyawa da lambobin sama kawai zai sanya biyar bisa takwas farko maimakon ƙarshe.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Bayyana dalilin da ya sa ɗaya bisa takwas ya fi ɗaya bisa huɗu ƙanƙanta. Faɗi dalilin da ya sa takwas ya fi huɗu girma ba ya yanke hukunci.",
      modelAnswer:
        "Lambar ƙasa tana faɗin ɓangarori nawa daidai aka yanka dukan abin zuwa, don haka tana bayyana girman kowane ɓangare ba adadin da kake da shi ba. Yanka wannan dukan abu zuwa ɓangarori takwas maimakon huɗu yana sa kowane ɓangare rabin girman yake dā, don haka ɗaya bisa takwas rabin ɗaya bisa huɗu ne.",
      marking: [
        "Ya ce lambar ƙasa tana bayyana adadi (ko girman) ɓangarorin, ba adadin da aka ɗauka ba.",
        "Ya yi amfani da yanka dukan abu ɗaya zuwa ɓangarori da yawa, don haka kowane ɓangare dole ya fi ƙanƙanta.",
        "Ya kammala cewa ɗaya bisa takwas ya fi ɗaya bisa huɗu ƙanƙanta, daidai da tunanin da ya bayar.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Sam ya rubuta ɗaya bisa biyu da ɗaya bisa biyu daidai da biyu bisa huɗu. Bayyana abin da ya ɓace ka ba da amsar daidai.",
      modelAnswer:
        "Sam ya haɗa lambobin ƙasa, wanda ya canza girman ɓangarorin a amsar. Rabi da rabi riga suna girman ɗaya, don haka lambobin sama kawai ya kamata a haɗa: ɗaya da ɗaya shine rabi biyu, wato cikakke ɗaya. Amsar ɗaya ce, ba biyu bisa huɗu ba.",
      marking: [
        "Ya gane cewa haɗa lambobin ƙasa ya canza girman ɓangarorin.",
        "Ya ce ana haɗa juzu'i masu lambar ƙasa ɗaya ta haɗa lambobin sama kawai.",
        "Ya ba da amsar daidai ta cikakke ɗaya.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "An raba sandan zuwa sassa huɗu daidai kuma uku daga cikinsu a inuwa. Haɗa kowane bayani da matsayin da yake bayyana a zanen.",
      modelAnswer:
        "Kowane sashe daga cikin sassa huɗu daidai ɗaya bisa huɗu ne. Uku daga cikinsu a inuwa, don haka juzu'in inuwan uku bisa huɗu ne. Lambar ƙasa huɗu ce domin an yanka dukan abin zuwa sassa huɗu daidai, yayin da lambar sama uku ce domin uku daga cikin waɗannan sassan a inuwa.",
      marking: [
        "Ya gane sashe ɗaya daidai a matsayin ɗaya bisa huɗu na dukan abin.",
        "Ya gane sashen da ba a inuwa a matsayin rubu'in da ya rage.",
        "Ya haɗa rubu'i uku a inuwa da juzu'in uku bisa huɗu.",
        "Ya haɗa lambar ƙasa huɗu da adadin sassa daidai a dukan abin.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "Murabba'i da aka raba zuwa sassa huɗu a tsaye daidai. Sassan uku na hagu a inuwa, sashen dama kuma ba a inuwa. Matsayi 1 yana nuna sashe ɗaya a inuwa (ɗaya bisa huɗu na sandan). Matsayi 2 yana nuna sashen da ba a inuwa (rubu'in ƙarshe). Matsayi 3 yana nuna ƙasan sandan (dukan abin da aka yanka zuwa sassa huɗu daidai, lambar ƙasa). Matsayi 4 yana nuna saman sandan (sassan inuwa da aka ƙirga, uku, lambar sama).",
        shapes: [
          { kind: "rect", x: 20, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 100, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 180, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 260, y: 30, width: 80, height: 70 },
        ],
        targets: [
          { id: "t1", x: 60, y: 65 },
          { id: "t2", x: 300, y: 65 },
          { id: "t3", x: 180, y: 125 },
          { id: "t4", x: 140, y: 18 },
        ],
        labels: [
          { id: "l1", text: "Sashe ɗaya a inuwa: ɗaya bisa huɗu na sandan", targetId: "t1" },
          { id: "l2", text: "Sashen da ba a inuwa: rubu'in ƙarshe", targetId: "t2" },
          { id: "l3", text: "Ƙasan sandan: dukan abin da aka yanka zuwa sassa huɗu daidai, lambar ƙasa", targetId: "t3" },
          { id: "l4", text: "Saman sandan: sassan inuwa da aka ƙirga, uku, lambar sama", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Rubuta juzu'in da ya yi daidai da biyu bisa uku da lambar ƙasa goma sha biyu.",
      modelAnswer: "8/12",
      marking: [
        "Ya ninka lambar ƙasa da huɗu ya kai goma sha biyu.",
        "Ya ninka lambar sama da wannan ninki, huɗu, ya sami takwas.",
        "Ya ce darajar ba ta canzawa domin an ninka sassan biyu da lamba ɗaya.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Sanya biyar bisa takwas a kan layin lambobi tsakanin sifili da ɗaya. Ya fi kusa da rabi ko da ɗaya? Bayyana da wuri, ba da adadi na goma ba.",
      modelAnswer:
        "Biyar bisa takwas ya wuce rabi, domin biyar ya fi rabin takwas yawa. Rabi huɗu bisa takwas ne, don haka biyar bisa takwas ya fi rabi ɗaya bisa takwas. Yana ƙasa da ɗaya da uku bisa takwas. Ɗaya bisa takwas nisa ƙarama ce fiye da uku bisa takwas, don haka biyar bisa takwas ya fi kusa da rabi fiye da ɗaya.",
      marking: [
        "Ya sanya biyar bisa takwas tsakanin rabi da ɗaya, ba ƙasa da rabi ba.",
        "Ya yi amfani da takwas a matsayin rukuni ɗaya: rabi huɗu bisa takwas ne.",
        "Ya kwatanta nisan ɗaya bisa takwas da uku bisa takwas kuma ya kammala ya fi kusa da rabi.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Ajuje biyu masu girman ɗaya sun yi jarrabawa ɗaya. Uku bisa biyar na Aji A sun ci, kuma biyar bisa takwas na Aji B sun ci. Wanne aji ya fi yawan ɓangaren da ya ci? Yanke shawara ba tare da amfani da kashi ba. Faɗi yadda ka sani.",
      whyItTransfers:
        "Kwatancen ɗaya ne da misalin da aka warware ya yi, amma sanannen hoton sandan ba ya nan kuma an bayyana adadin a matsayin ɓangare na ƙungiya ba sassa na siffa ba. Ɗalibin dole ya zaɓi hanyar ba ya bin zane kawai.",
      answer:
        "Aji B: biyar bisa takwas ya fi uku bisa biyar girma, domin a cikin arba'in su ne ashirin da biyar bisa arba'in a kan ashirin da huɗu bisa arba'in.",
      marking: [
        "Ya zaɓi hanyar kwatanta mai inganci (lambar ƙasa ɗaya ko kwatance da rabi).",
        "Ya nuna darajojin da aka canza ko tunanin da ke tabbatar da tsarin.",
        "Ya ambaci Aji B kuma ya danganta kammalawar da kwatancen.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ba tare da kalkuleta ba, faɗi wanne ya fi girma: bakwai bisa goma sha biyu ko huɗu bisa bakwai.",
      answer:
        "Bakwai bisa goma sha biyu: a cikin tamanin da huɗu su ne arba'in da tara bisa tamanin da huɗu a kan arba'in da takwas bisa tamanin da huɗu. Bakwai bisa goma sha biyu ya fi tamanin da huɗu ɗaya, don haka lambar ƙasa ɗaya ce take yanke hukunci ko da yake bambancin ƙarami ne.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Rubuta sifili da shida a matsayin juzu'i a siffarsa mafi sauƙi, ka bayyana alaƙarsa da goma bisa goma.",
      answer: "Uku bisa biyar, domin sifili da shida shida bisa goma ne kuma sassan biyu suna rarrabuwa da biyu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Wani ɗalibi ya ce ɗaya bisa tara ya fi ɗaya bisa goma girma domin tara ya fi goma girma. Me za ka ce masa?",
      answer:
        "Lambar ƙasa ita ce adadin ɓangarorin da aka yanka dukan abin, don haka ɗaya bisa tara ɓangare ne mafi girma fiye da ɗaya bisa goma — a nan ɗalibin yana da tsari daidai bisa kuskure amma dalili kuskure, wanda zai gaza a tambaya ta gaba.",
      when: "month-later",
    },
  ],

  summary: [
    "Lambar ƙasa ita ce girman kowane ɓangare. Ana kiranta lambar ƙasa. Lambar sama tana ƙirga ɓangarorin, ita ce lambar sama.",
    "Ɓangarori da yawa suna nufin ƙananan ɓangarori. Babbar lambar ƙasa ita ce ƙaramin juzu'i.",
    "Ninka sama da ƙasa da lamba ɗaya. Kana canza sunan ɓangarorin. Adadin yana zama ɗaya.",
    "Juzu'i lamba ɗaya ne a wuri ɗaya a kan layin. Adadi na goma da kashi wuri ɗaya ne a wani rubutu.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana sanar da kowane juzu'i da kalmomi — uku bisa takwas — kuma ana bayyana hoton sandan a matsayin adadin sassan inuwa daga cikin adadin sassan daidai.",
    },
    {
      need: "dyslexia",
      alternative:
        "Sakin jumloli gajeru ne kuma kowane misalin da aka warware yana maimaita matakai uku ɗaya a tsari ɗaya, don tsarin ya zama mai sauƙin tsammani ko da lambobin sun canza.",
    },
    {
      need: "motor",
      alternative:
        "Babu wani abu a darasin da ke buƙatar ja. Ana rubuta ko zaɓar amsoshi, kuma ana iya karanta layin lambobi ba tare da mu'amala ba.",
    },
    {
      need: "colour-vision",
      alternative:
        "An bambanta sassan inuwa na hoton sandan da tsari da adadin da aka rubuta, ba da launi kawai ba.",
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
      attribution:
        "An daidaita manufar da abin da aka buga na GCSE mathematics subject content for number.",
      reproduction: "none",
      note: "An ambaci iyaka kawai. Ba a kwafi rubutun wata ka'ida ko littafi ba, kuma ba a kwafi tambaya ba.",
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
      lessonVersion: "1.1.1",
    },
  ],
};
