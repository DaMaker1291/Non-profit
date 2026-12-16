import type { AuthoredLesson } from "../../../lesson-contract";

// Order of operations — Hausa draft. All learner-visible text is Hausa;
// formulas, notation and accepted answers stay as in the English lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: order of operations, brackets and powers",
    level: "Key Stage 2 to Key Stage 3",
    note: "Manufar an kwatanta ta da abin da aka buga a fannin lissafi; ba a buga nassin ka'ida ko littafin karatu ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka gwada magana da ke ɗauke da ayyuka da yawa. Ka faɗi dalilin da yasa ninkawa ke faruwa kafin tarawa.",
      evidence:
        "Ɗalibi ya warware 2 + 3 × 4 a matsayin 14 kuma ya ce ninkin ya zama adadi ɗaya na goma sha biyu da ake ƙara biyu a kansa, maimakon ya karanta uku a matsayin lamba dabam da za a ƙara.",
    },
    {
      statement:
        "Ka yi amfani da tsarin ayyuka, har da baka. Ninkawa da rabawa suna da matsayi ɗaya, don haka a bi daga hagu zuwa dama.",
      evidence:
        "Ɗalibi ya warware 12 ÷ 3 × 2 a matsayin 8, ba 2 ba, kuma ya ce rabawa ke faruwa da farko saboda yana hagu a wannan matsayi.",
    },
    {
      statement: "Ka ƙara baka a cikin magana domin ta ɗauki darajar da ake so.",
      evidence:
        "Ɗalibi ya sa baka a 3 + 4 × 5 ya zama (3 + 4) × 5 don ya sami 35, kuma zai iya faɗin dalilin da yasa siffar da ba ta da baka ke ba da 23.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "Nawa ne 3 × 4, kuma guda nawa ne na uku a cikinsa?",
        answer: "Goma sha biyu, wanda ya ƙunshi rukuni huɗu na uku.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "A cikin 156, nawa ne darajar 5?",
        answer: "Hamsin, saboda yana zama a gidan goma.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Mutane biyu suna karanta lambobi uku ɗaya. Ɗaya ya sami ashirin. Ɗayan kuma ya sami goma sha huɗu. Babu wanda ya yi kuskuren lissafi. Sun saba ne a kan wane aiki ne zai fara. Rubutaccen lissafi ba shi da murya da za ta sasanta su.",
    why:
      "Don haka muna amfani da tsari da aka yarda da shi. Ana kiransa tsarin ayyukan lissafi. An buga shi, kowa na bin sa. Aikinsa shi ne ya sa magana ta ɗauki ma'ana ɗaya kawai. Tsarin ba son rai ba ne. Ninkawa tana zama adadi ɗaya saboda ita ce ta farko take bayyana haka. Baka na ba da damar tambaya ta faɗi wane adadi take nufi. Idan ka koyi dalilan, ka'idar ba za ta buƙaci ƙwaƙwalwa da yawa ba.",
  },

  explanation: [
    {
      heading: "Magana dole ta ɗauki ma'ana ɗaya",
      paragraphs: [
        "Magana na iya ɗaukar ayyuka fiye da ɗaya. Don a warware ta, kowa dole ya karanta ta akan hanya ɗaya. Don haka tsarin ka'ida ce da aka yarda da ita. Al'ada ce, ba zaɓi na kai ba. Idan babu ita, mutum biyu za su iya samun amsa dabam da gaskiya. Ɗaya na karanta biyu da uku sau huɗu daga hagu zuwa dama ya sami ashirin. Ɗayan kuma yana ninka da farko ya sami goma sha huɗu. Tsarin da aka yarda da shi na kawar da wannan shakka. Kowane lissafi na na'ura da tebur na bin wannan tsari ɗaya.",
        "Ninkawa tana ɗaure da ƙarfi saboda dalili. Uku sau huɗu adadi ɗaya ne. Goma sha biyu ne, wanda aka yi da rukuni huɗu na uku. Biyun da ke gaba ana ƙara shi sau ɗaya a kan wannan adadin. Karanta daga hagu zuwa dama na ɗaukar uku a matsayin abin da za a ƙara. Sa'an nan jimlar ta ƙidaya fiye da abin da ya kamata. Al'adar na kare haɗin da ninkawa take nufi tun farko.",
      ],
    },
    {
      heading: "Baka, sai maɗaukaki, sai ninkawa da rabawa",
      paragraphs: [
        "Ga tsarin. Baka na farko. Sa'an nan maɗaukaki, wanda ake kuma kira index. Sa'an nan ninkawa da rabawa. Sa'an nan tarawa da ɗebewa. Yi aiki a cikin baka na ciki da farko. Baka yana wanzu domin ya ce wannan ɓangaren adadi ɗaya ne. Maɗaukaki na gaba, domin maɗaukaki hanya ce gajera ta rubuta ninkin abubuwa daidai. Ninkawa da rabawa suna kan matsayi ɗaya. Tarawa da ɗebewa suna kan matsayi da ke ƙasansu. Idan ayyuka biyu suna kan matsayi ɗaya, yi aiki daga hagu zuwa dama.",
        "Maɗaukaki hanya ce gajera ta rubuta ninkawa da aka maimaita. Biyu mai kubu yana nufin biyu sau biyu sau biyu. Wannan takwas ne. Maɗaukakin adadi ɗaya ne, don haka a fara warware shi kafin ninkawar da ke kewaye da shi. A cikin uku da biyu mai kubu sau biyu, maɗaukaki na ba da takwas. Sa'an nan takwas sau biyu goma sha shida ne. Sa'an nan a ƙara uku sau ɗaya, za ka sami goma sha tara. Maɗaukaki na shafi lambar da ke ƙarƙashinsa kawai. Ana kiran wannan lambar tushe. Maɗaukaki na shafi tushe ne kawai, ba dukan magana ba.",
        "Matsayi ɗaya yana da muhimmanci fiye da yadda yake kama. Goma sha biyu a raba uku sau biyu takwas ne. Ba biyu ba ne. Rabawa tana faruwa da farko, sa'an nan ninkawa. Biyun ba ya ƙarƙashin alamar rabawa. Ɗebewa haka yake. Goma deve uku deve biyu biyar ne. Ɗebewar farko ta bar bakwai. Na biyu ya dauki biyu daga wancan. Karanta magana a matsayin jerin matakai a kowane matsayi. Kada ka karanta ta a matsayin jerin alamomi kawai.",
      ],
    },
    {
      heading: "Kana iya ƙara baka, ba kawai bin su ba",
      paragraphs: [
        "Ba wai kawai ake bin baka ba. Kana iya rubuta su. Biyu, uku da huɗu suna ba da goma sha huɗu idan ninkawa ta fara. Suna ba da ashirin idan ka sa baka a kewayen tarawa. Don haka lambobi ɗaya na iya ɗaukar daraja dabam. Rubuta baka ita ce hanyar da tambaya take bayyana wane adadi take nufi. Bayan ka sa baka, ka mayar da lambobin cikin magana don gwada. Mayar da lambobi cikin magana shi ne auna darajarta. Haka za ka tabbatar ba ka canza darajar ba.",
        "Don haka baka kayan aiki ne na warwarewa, ba ka'ida da za a kawai bi ba. Kana iya farawa daga darajar da ake so. Sa'an nan ka tambaya wane haɗi zai ba da ita. A ce uku da huɗu sau biyar dole su zama talatin da biyar. Sa'an nan dole a sa baka a tarawar. Siffar da ke da baka ita ce kawai ke fara tarawa. Aiki da baya daga abin da ake so shi ne dalilin da tambayar baka take buƙata. Wannan kuma shi ne matakin da ake yawan tsallakewa.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Biyu da uku sau huɗu, ba tare da baka ba. Ninkawar adadi ɗaya ne na goma sha biyu.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "Ninkin adadi ɗaya ne. Don haka ana ƙara biyu sau ɗaya a kan goma sha biyu. Ba a ƙara shi a kan uku ba.",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "2", units: 2 },
            { label: "3 × 4 = 12", units: 12 },
          ],
          totalLabel: "2 + 3 × 4 = 14",
        },
        caption: "A cikin 2 + 3 × 4, da farko 3 × 4 = 12, sa'an nan a ƙara 2, jimla 14.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Lambobi uku ɗaya, amma yanzu tarawar tana cikin baka. Biyar shi ne adadi ɗaya yanzu.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "Baka na canza wane adadi ne rukuni ɗaya. Darajar ita ma tana canzawa. Babu siffar da ta yi kuskure. Su na amsa tambayoyi dabam.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Matsayi ɗaya, a karanta daga hagu zuwa dama: fara rabawa, sa'an nan ka ninka abin da ya rage.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Rabawa ta ba da huɗu. Biyu na ninka wancan huɗun. Idan an ɗauki biyun a matsayin ɓangaren mai rabawa, za a sami biyu.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka warware 2 + 3 × 4.",
      steps: [
        {
          move: "Fara ninkawa: 3 × 4 = 12. Ita ce adadi ɗaya da aka haɗa.",
          why:
            "Ninkawa tana ɗaure fiye da tarawa. Don haka ninkin adadi ɗaya ne. Ba lambobi biyu da za a bi su ɗaya bayan ɗaya ba.",
        },
        {
          move: "Ka ƙara 2 a kan wannan adadi: 2 + 12 = 14.",
          why:
            "Tarawa ɗaya ce kawai ta rage. Tana shafar dukan ninkin. Ba ta shafar uku shi kaɗai ba.",
        },
        {
          move: "Ka gwada wurin karatu: (2 + 3) × 4 = 20. Dole a rubuta baka idan wannan darajar ake nufi. Idan babu baka, darajar 14 ce.",
          why:
            "Ganin darajojin biyu na nuna abin da baka ke yi. Magana ce game da haɗawa. Ba kyauta ce ta tsabta ba.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Ka warware 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Fara warware baka: 2 + 4 = 6.",
          why:
            "Baka na cewa jimlar adadi ɗaya ce. Wannan adadin ne ake rabawa.",
        },
        {
          move: "Ka raba: 36 ÷ 6 = 6.",
          why:
            "Rabawa da ninkawa suna kan matsayi ɗaya. Rabawar da ke hagu tana faruwa kafin ninkawar da ke dama.",
        },
        {
          move: "Ka ninka sakamakon da 3: 6 × 3 = 18. Ka gwada ta juyawa: 18 ÷ 3 × 6 = 36.",
          why:
            "Juyawa na dawo da lambar da aka fara da ita. Wannan na tabbatar da matsayin duka tare da baka.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Ka warware 3 + 2³ × 2.",
      steps: [
        {
          move: "Fara maɗaukaki: 2³ = 2 × 2 × 2 = 8.",
          why:
            "Maɗaukaki ninkawa gajera ce. Don haka adadi ɗaya ne, kuma yana gaba da ayyukan da ke kewaye da shi.",
        },
        {
          move: "Ka ninka 8 da 2: 8 × 2 = 16.",
          why:
            "Ninkawa tana gaba da tarawa. Don haka a kammala ninkin kafin ƙara 3.",
        },
        {
          move: "Ka ƙara 3 a kan ninkin: 3 + 16 = 19.",
          why:
            "3 yana wajen ninkin. Ana ƙara shi sau ɗaya a kan dukan adadin, ba a kan tushen maɗaukaki ba.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Yi aiki daga hagu zuwa dama a kowace magana, don haka 2 + 3 × 4 = 20.",
      whyItFails:
        "Daga hagu zuwa dama na sasanta daidaito. Yana aiki ne kawai ga ayyukan da ke kan matsayi ɗaya. Ninkawa tana gaba da tarawa, saboda ninkin ya riga ya zama rukuni na goma sha biyu. Ana ƙara biyu sau ɗaya a kansa. Yin amfani da sasantawar da wuri na ƙara biyu a kan uku. Wannan magana ce dabam daga wadda aka rubuta.",
      correction:
        "Fara duba maganar don nemo mafi girman matsayi. Baka na farko. Sa'an nan maɗaukaki. Sa'an nan ninkawa da rabawa. Yi amfani da daga hagu zuwa dama kawai idan ayyuka biyu suna kan wannan matsayi ɗaya.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, a ƙara da farko saboda biyu yana hagu",
        right: "2 + 3 × 4 = 14, saboda 3 × 4 adadi ɗaya ne na goma sha biyu",
      },
    },
    {
      id: "m2",
      belief: "Rabawa tana gaba da ninkawa, don haka 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "Rabawa da ninkawa suna kan matsayi ɗaya. Babu wadda ta fi ƙarfin ɗayan. Goma sha biyu a raba uku huɗu ne. Ninka wancan huɗun da biyu na ba da takwas. Karanta biyun a matsayin ɓangaren mai rabawa na sa maganar ta zama goma sha biyu a raba shida. Wannan tambaya ce dabam, da amsa dabam.",
      correction:
        "Ka ɗauki ninkawa da rabawa a matsayin matsayi ɗaya. A cikin wannan matsayi, yi aiki daga hagu zuwa dama. Alamar rabawa tana shafar lambar da ke bayanta kawai. Ba ta taɓa ɗaukar ninkawar da ke biye ba.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, a ninka mai rabawa da biyu da farko",
        right: "12 ÷ 3 × 2 = 8, a raba da farko saboda rabawar tana hagu",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka warware 5 + 2 × 6.",
      hint: "Nemo mafi girman matsayi a cikin magana kafin ka yi wani lissafi.",
      answer: "17, saboda 2 × 6 goma sha biyu ne, kuma ƙara biyar ya ba da goma sha bakwai",
      feedback: {
        correct: "An ɗauki ninkawar a matsayin adadi ɗaya, kuma an ƙara ta sau ɗaya.",
        incorrect:
          "Biyu sau shida goma sha biyu ne, kuma ana ƙara biyar a kan wancan goma sha biyun, ba a kan biyun ba.",
      },
    },
    {
      id: "p2",
      prompt: "Ka warware (8 − 3) × 4.",
      hint: "Baka na cewa wane ɓangare ne adadi ɗaya.",
      answer: "20, saboda baka na ba da biyar, kuma biyar sau huɗu ashirin ne",
      feedback: {
        correct: "An fara warware baka, don haka ninkawar ta shafi dukan ɗebewar.",
        incorrect:
          "Takwas deve uku biyar ne, kuma baka na sa wannan ɗebewar ta zama adadin da ake ninkawa.",
      },
    },
    {
      id: "p3",
      prompt: "Ka saka baka domin 3 + 4 × 5 ya zama 35.",
      hint: "Yi aiki da baya daga abin da ake so: wane adadi ne dole a ninka da biyar?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "Baka ya sa jimlar ta zama adadin da ake ninkawa, wanda shi ne abin da ake so.",
        incorrect:
          "Domin amsar ta zama talatin da biyar, dole a ninka bakwai da biyar, don haka tarawar dole ta kasance cikin baka.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka warware 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Ya yi rabawa kafin tarawa, saboda rabawa tana gaba da tarawa.",
        "Ya ba da sakamakon a matsayin 7.",
      ],
      check: { accepted: ["7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya rubuta 3 + 4 × 5 = 35 kuma ya ce ya ƙara da farko saboda tarawa ce ta fara a maganar. Ka bayyana abin da ya yi kuskure. Ka ba da darajar da ta dace. Ka faɗi abin da zai sa 35 ya zama daidai.",
      modelAnswer:
        "Tarawa ba ta gaba da ninkawa; matsayin alama a cikin magana ba ya nuna matsayinta. Huɗu sau biyar adadi ɗaya ne na ashirin, kuma ƙara uku na ba da 23. Domin darajar ta zama 35, dole a ninka bakwai da biyar, wanda yake buƙatar tarawar ta kasance cikin baka: (3 + 4) × 5 = 35. Ɗalibin ya yi amfani da tsarin daga hagu zuwa dama a inda bai dace ba.",
      marking: [
        "Ya faɗi cewa ninkawa tana gaba da tarawa ko da a ina alamarta take.",
        "Ya ba da darajar da ta dace, 23.",
        "Ya rubuta siffar da baka (3 + 4) × 5 kuma ya bayyana cewa tana canza adadin da ake ninkawa.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka warware 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Ya warware maɗaukakin 2² a matsayin 4 kafin ninkawa.",
        "Ya ninka 3 × 4 = 12, sa'an nan ya ƙara 5 a kan ninkin ya sami 17.",
      ],
      check: { accepted: ["17"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani tasi yana karɓar fam 3 daidai gwargwado, da fam 2 don kowane kilomita da aka yi. Wani ɗalibi ya lissafa kuɗin kilomita bakwai a matsayin (3 + 2) × 7 = 35 kuma ya ce baka ba ta da bambanci. Ka ba da kuɗin da ya dace kuma ka bayyana wane adadi baka ta canza.",
      whyItTransfers:
        "Ɗalibi dole ya karanta ka'ida a rubuce, ya tantance wane adadi ne tsayayye kuma wane ne na kowane kilomita, sannan ya bayyana wannan shawarar a cikin tsarin ayyuka. Babu lissafi a shafin da zai nuna ko an karanta haka.",
      answer:
        "Kuɗin fam 17 ne, saboda 3 + 2 × 7 na ninka biyu da kilomita bakwai sa'an nan ya ƙara tsayayyen uku. Baka ta mai da biyar kuɗin kowane kilomita, tana cajin adadin tsayayye sau bakwai; fam 3 tsayayyen ana cajin sau ɗaya ne kawai, don haka dole ya tsaya wajen ninkawa.",
      marking: [
        "Ya ba da fam 17.",
        "Ya bayyana cewa fam 2 ne kawai ake ninkawa da kilomita bakwai.",
        "Ya ambaci abin da baka ta canza: ta sa kuɗin tsayayye ya zama ɓangaren kuɗin kowane kilomita.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka warware 24 ÷ 4 + 2.",
      answer: "8, saboda rabawa ta ba da shida, kuma ƙara biyu ya ba da takwas.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka warware 2 × (7 − 3) + 5.",
      answer: "13, saboda baka ta ba da huɗu, biyu sau huɗu takwas ne, kuma ƙara biyar ya ba da goma sha uku.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka warware 5 + 3 × (8 − 2), kuma ka ambaci tsarin da ka bi wajen warware kowane ɓangare.",
      answer:
        "23. Baka ta ba da shida, ninkawa ta ba da goma sha takwas, kuma tarawa ta ba da ashirin da uku; ninkawa tana faruwa kafin tarawar da ke wajen baka.",
      when: "month-later",
    },
  ],

  summary: [
    "Magana tana da karatu ɗaya da aka yarda da shi. Duk wanda ya warware ta yana samun daraja ɗaya.",
    "Baka na farko. Sa'an nan maɗaukaki, wanda ake kuma kira index. Sa'an nan ninkawa da rabawa. Sa'an nan tarawa da ɗebewa.",
    "Ninkawa da rabawa suna kan matsayi ɗaya. Hakanan tarawa da ɗebewa. A cikin matsayi ɗaya, yi aiki daga hagu zuwa dama.",
    "Kana iya ƙara baka don ka nuna wane adadi kake nufi. Aiki da baya daga abin da ake so na nuna inda baka ta dace.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana kiran kowane mataki tare da sunan aikin da adadin da ya samu, don haka ana jin matsayi a matsayin shawara ba jerin alamomi ba.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana bayyana baka cikin kalmomi kusa da magana, kuma kowane misali mai aiki yana faɗin wane adadi ake sarrafawa kafin lissafi ya bayyana.",
    },
    {
      need: "motor",
      alternative:
        "Ana rubuta amsoshi daya bayan daya, don haka ana warware magana mataki-mataki maimakon a cikin akwati ɗaya da ke buƙatar dukan jerin.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta don OpenMind.",
      reproduction: "none",
      note: "Dukan bayanai, misalai, ayyuka da jarrabawa a wannan darasi na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi na lambobi.",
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
