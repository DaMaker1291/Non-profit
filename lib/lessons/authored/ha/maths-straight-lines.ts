import type { AuthoredLesson } from "../../../lesson-contract";

// Layi madaidaici: ƙimar farawa ce da ƙayyadaccen saurin canji. y = mx + c.
// Gangara tashi ne bisa gudu; yankewa ita ce daraja idan x = 0.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra and graphs: straight-line graphs, gradient, intercept, equations of lines, parallel and perpendicular lines, and rates of change",
    level: "Key Stage 3 to GCSE",
    note:
      "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics. Dukan bayani, misalai, horo, kimantawa da kwatanta kuɗin sufuri na asali ne. Ba a ɗauko wani rubutu na ƙayyadaddun manhaja ko tambayar jarrabawa ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sami gangarar layi daga daidaitonsa ko daga wurare biyu. Ce abin da gangara take aunawa.",
      evidence:
        "Ɗalibin yana samun gangara ta (2, 5) da (6, 13) a matsayin 2, yana nuna rabawar canjin y da canjin x, kuma yana cewa y yana ƙaruwa da raka'a biyu ga kowane raka'a ɗaya a kwance.",
    },
    {
      statement:
        "Ambaci gangara da yankewar y a y = mx + c. Ka raba yankewar y da yankewar x.",
      evidence:
        "Ga y = 3x − 4, ɗalibin yana cewa gangarar 3 ce kuma layin yana ratsa layin tsaye a −4, kuma yana warware 3x − 4 = 0 don gano cewa yana ratsa layin kwance a 4/3.",
    },
    {
      statement:
        "Sami daidaiton layi madaidaici da yake ratsa wurare biyu. Sami shi daga wuri ɗaya da gangarar da aka ba.",
      evidence:
        "Ɗalibin yana samun daidaiton da yake ratsa (1, 3) da (4, 9) a matsayin y = 2x + 1, kuma yana duba cewa duka wuraren biyu suna biya daidaiton.",
    },
    {
      statement:
        "Gane gangarori masu kama da juna da masu kusurwa ta 90°. Yi amfani da su don warware matsala mai sauƙi ta lissafi ko tsari.",
      evidence:
        "Ɗalibin yana cewa layin da yake kusurwa ta 90° da y = 2x + 1 yana da gangara −1/2, kuma yana amfani da daidaiton kuɗi biyu don gano inda wata yarjejeniya ta zama mai arha.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "Me wurin (4, −2) yake nufi a jadawalin daidaitawa?",
        answer:
          "Yana raka'a huɗu zuwa dama na mafari. Yana raka'a biyu a ƙasa. Daidaitawar farko tana kwance. Ta biyu tana sama da ƙasa. Alamar debe tana sa wurin a ƙasan layin kwance.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Warware 3x − 5 = 10. Nuna kowane aikin juyawa.",
        answer:
          "Ƙara 5 a gefe biyu. Sai 3x = 15. Raba gefe biyu da 3. Sai x = 5. Kowane mataki yana kiyaye gefe biyu daidai.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "Ta yaya layin x yake bambanta da layin y?",
        answer:
          "Layin x shi ne layin lambobi a kwance. Kowane wuri a kansa yana da y = 0. Layin y shi ne layin lambobi a tsaye. Kowane wuri a kansa yana da x = 0. Wurin da ke kan layin x yana da daidaitawar y sifili. Wurin da ke kan layin y yana da daidaitawar x sifili.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani tasi yana biyan £3 don farawa da £2 ga kowane kilomita. Kuɗin tafiyar d kilomita shi ne 3 + 2d. Kilomita ɗaya yana biyan £5. Biyu suna biyan £7. Uku suna biyan £9. Waɗannan wuraren suna kan layi madaidaici. £3 ita ce inda layin yake farawa a d = 0. £2 ita ce nawa yake hawa ga kowane ƙarin kilomita. Kowane daidaiton layi madaidaici yana ɗauke da waɗannan gaskiyoyi biyu. Al'amarin ba dole ya zama tasi ba.",
    why:
      "Zane ɗan gajeren rubutu ne na dangantaka. Daidaiton shi ne dokar da ta yi shi. Ɗalibin da ke sanya wurare kawai zai iya bayyana layin. Amma ba zai iya cewa me yasa layin yake ratsawa a nan ba. Ba zai iya cewa inda layi biyu suka haɗu ba. Ka raba gangara da yankewa. Sa'annan layi yana da kundin tsari biyu. Ɗaya yana canza tsayi. Ɗayan yana ɗaga ko sauke layin ba tare da karkatar da shi ba. Yi amfani da wannan rabuwa don kwatanta saurin canji. Yi amfani da ita don tsara farashi. Yi amfani da ita don karanta zane a kimiyya.",
  },

  explanation: [
    {
      heading: "Gangara saurin canji ce, ba karkata da ka kiyasta da ido ba",
      paragraphs: [
        "Gangara tana auna yadda layin yake hawa da sauri. Ita ce canjin y da aka raba da canjin x. Wasu suna kiranta tashi bisa gudu (rise over run). Ɗauki wuraren (2, 5) da (6, 13). Canjin y shi ne 13 − 5 = 8. Canjin x shi ne 6 − 2 = 4. Don haka gangarar 8 ÷ 4 = 2 ce. Layin yana hawa raka'a biyu ga kowane raka'a ɗaya zuwa dama.",
        "Tsarin ɗebewar yana da muhimmanci. Fara da wuri na farko a duka bambance-bambancen. Sa'annan amsar za ta yi daidai da wadda aka fara da wuri na biyu. Juya bambanci ɗaya kawai sai alamar ta juya. Layin da ke sauka daga hagu zuwa dama yana da gangara mara kyau. Layin kwance yana da gangarar sifili. Gudun layin tsaye sifili ne. Don haka ba za a iya rubuta gangararsa ba. Layin tsaye ba aikin x ba ne. Ba za ka iya rubuta shi a matsayin y = mx + c ba.",
        "Gangara saurin canji ce, don haka raka'o'insa suna zuwa daga layukan. Zane na nisa da lokaci yana da mita a layi ɗaya da sakanni a ɗayan. Gangararsa tana cikin mita cikin daƙiƙa. Zane na kuɗi da yawa yana da gangara cikin fam ga kowane abu. Gangara ba tare da raka'o'insa ba tana ɓoye abin da layin yake faɗa game da al'amarin gaske.",
      ],
    },
    {
      heading: "Yankewa tana gaya wa inda layin yake farawa, ba inda ya ratsa ɗayan layin ba",
      paragraphs: [
        "Sa x = 0 a y = mx + c. Darajar da za ka samu ita ce c. Don haka layin yana ratsa layin tsaye a (0, c). Ɗauki y = 3x − 4. Layin yana ratsa layin tsaye a −4. Sauran ratsawa wata tambaya dabam ce. Ita ce inda y = 0. Warware 3x − 4 = 0 ka sami x = 4/3. Yankewar biyu yawanci lambobi dabam ne. Kira su duka c kuskure ne da ake yi kullum.",
        "Darajar m ita ce gangara. Ita ce lambar da ke gaban x. Ƙara 1 a x sai y ya canza da m. m mai kyau yana sa layin ya hawa. m mara kyau yana sa shi ya sauka. Canza c sai dukan layin ya koma sama ko ƙasa. Tsayinsa ba ya canzawa. Canza m sai layin ya karkata a kan yankewarsa. Layi biyu masu m ɗaya da c dabam suna kama da juna. Suna hawa da sauri ɗaya kuma ba sa haɗuwa. Idan m da c duka ɗaya ne, daidaiton biyu suna bayanin layi ɗaya. Sa'annan kowane wuri ana raba shi. Irin wannan biyun layi ɗaya ne, ba masu kama da juna ba.",
        "Layin kwance yana da daidaito y = c. Wannan daidai yake da y = 0x + c. Gangararsa sifili ce, domin y ba ya canzawa. Layin tsaye yana da daidaito x = a. Ba shi da gangara a ma'anar y = mx + c. Gangararsa ba a bayyana ta ba, ba marar iyaka ba ce. Ka raba waɗannan al'amura biyu na musamman. Sa'annan ba za ka yi amfani da dabara inda ba ta aiki ba.",
      ],
    },
    {
      heading: "Wurare biyu suna sa layin a wuri, haka ma wuri ɗaya da gangara",
      paragraphs: [
        "Fara samun gangarar. Sai ka saka ta a y = mx + c tare da ko wanne wuri. Saka wuri shine saka amsar. Ɗauki (1, 3) da (4, 9). Gangarar ita ce (9 − 3) ÷ (4 − 1) = 2. Saka x = 1 da y = 3 a y = 2x + c. Sai 3 = 2 + c, don haka c = 1. Daidaiton shi ne y = 2x + 1. Duba ɗayan wurin: 2 × 4 + 1 = 9.",
        "Wani lokaci ka san wuri ɗaya da gangara. Sa'annan yankewa kawai ba a sani ba. Ɗauki layi mai gangara −3 da yake ratsa (2, 7). Yana biya 7 = −3 × 2 + c. Don haka c = 13 kuma daidaiton shi ne y = −3x + 13. Ko wanne wuri yana aiki iri ɗaya. Idan wurare biyu sun ba da darajoji biyu na c, gangarar ba daidai ba ce.",
        "Layukan da ba sa haɗuwa suna raba gangara. Suna hawa da sauri ɗaya. Layukan da ke haɗuwa a kusurwa ta 90° suna da gangarori da ninkinsu yake ba −1. Don haka layin da yake kusurwa ta 90° da y = 2x + 1 yana da gangara −1/2. Alamar debe tana mai da hawan sauka. Juyawar lamba tana mai da kusurwar zuwa kusurwa ta 90°. Layin ba ya zama mai ƙarancin tsayi kawai. Wannan gaskiya ce game da lissafin siffofi. Ba doka ba ce da za a haddace ita kaɗai.",
      ],
    },
    {
      heading: "Zane kwatance ne da za ka iya karantawa",
      paragraphs: [
        "Kana iya kwatanta layi biyu da daidaitonsu. Ɗaya yarjejeniya ce 5 + 0.2d. Wata kuma 2 + 0.5d. Ta farko tana biyan kuɗi da yawa a farawa kuma kaɗan ga kowane kilomita. Sa su daidaita: 5 + 0.2d = 2 + 0.5d. Sai 3 = 0.3d kuma d = 10. A 10 km yarjejeniyoyin biyu suna biyan daidai. A ƙasa da 10 km ta biyu ta fi arha. A sama da 10 km ta farko ta fi arha. Wurin haɗuwar yana amsa tambaya ta gaske. Ba daidaitawa kawai ba ce.",
        "Haka kake karanta zane-zane a kimiyya. A zanen nisa da lokaci gangara ita ce gudu. Sashen kwance yana nufin abu yana tsaye. A zanen sauri da lokaci gangara ita ce haɓakar sauri. Yankin da ke ƙarƙashinsa shi ne motsi. Daidaiton layi madaidaici yana haɗa hoton da adadin. Don haka karanta gangara da yankewa tare da raka'o'insu da ma'anarsu.",
        "Zane na iya ɓatar da kai idan ba ka karanta layukan ba. Layin da yake kama da tsayi yana iya samun ƙaramin gangara. Wannan yana faruwa idan an danne ma'aunin tsaye. Layin da yake kama da kwance yana iya samun babban gangara. Wannan yana faruwa idan an miƙa ma'aunin kwance. Lambobin da ke kan layukan ɓangare ne na shaida. Daidaiton bai dogara da zane ba. Don haka amince da daidaiton idan biyu sun saba wa juna.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Daidaiton yana ambaton darajar farawa da saurin canji. Lambar da ke gaban x ita ce gangara. Lambar da ba ta da harafi ita ce daraja idan x = 0.",
      notation: "y = 2x + 1   ·   gangara 2   ·   yankewar y 1   ·   yana ratsa (0, 1)",
      caption:
        "Layin yana hawa raka'a biyu ga kowane raka'a ɗaya a kwance. Yana ratsa layin tsaye a 1. Nemi ɗayan ratsawar daban. Warware 2x + 1 = 0 sai x = −1/2.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: -1,
          xMax: 4,
          yMin: -1,
          yMax: 8,
          points: [
            { x: 0, y: 1 },
            { x: 1, y: 3 },
            { x: 2, y: 5 },
            { x: 3, y: 7 },
          ],
          line: { gradient: 2, intercept: 1 },
        },
        caption: "Layin madaidaici y = 2x + 1 yana da gangara 2; idan x ya ƙaru da 1, y yana ƙaruwa da 2.",
      },
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "Triangle na tashi bisa gudu shi ne gangara, an zana shi a kan layin. Ƙafar tsaye ita ce canjin y. Ƙafar kwance ita ce canjin x.",
      notation: "wurare (1, 3) da (4, 9)   ·   tashi 6   ·   gudu 3   ·   gangara 6 ÷ 3 = 2",
      caption:
        "Triangle ba ya canza layin. Yana sa rabawar a ganu da sauƙi. Shida bisa uku gangara ɗaya ce da biyu bisa ɗaya.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Gangarar layi mai kusurwa ta 90° ita ce juyawarta mara kyau. Ninka gangarori biyu za ka sami −1. Wannan ninkin alama ce ta kusurwa ta 90°.",
      notation: "y = 2x + 1   ·   gangara mai kusurwa ta 90° = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "Layin da yake kusurwa ta 90° yana sauka rabin raka'a ga kowane raka'a a kwance. Kana buƙatar alamar debe da juyawar lambar. Canza ɗaya kawai sai kusurwar ba ta 90° ba.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Layi biyu suna haɗuwa inda darajojin y ɗinsu suka daidaita. Warware wannan daidaiton sai ka sami x na haɗuwar. Ko wanne daidaito na asali zai ba y.",
      notation: "5 + 0.2d = 2 + 0.5d   →   3 = 0.3d   →   d = 10",
      caption:
        "A 10 km yarjejeniyoyin biyu suna biyan kuɗi ɗaya. Kowane daidaito magana ce game da kuɗi. Haɗuwar ita ce nisa inda maganganun biyu suka yarda.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Sami daidaiton layi madaidaici da yake ratsa (1, 3) da (4, 9).",
      steps: [
        {
          move: "Sami gangarar. Sai (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "Gangara ita ce canjin y da aka raba da canjin x. Yi amfani da wuraren a tsari ɗaya a duka bambance-bambancen.",
        },
        {
          move: "Saka gangarar da wuri ɗaya a y = 2x + c. Ɗauki (1, 3): 3 = 2 × 1 + c, don haka c = 1.",
          why:
            "Wurin yana kan layin, don haka daidaitawarsa dole ta dace da daidaiton. Saka su sai yankewa kawai ba a sani ba.",
        },
        {
          move: "Rubuta y = 2x + 1. Duba ɗayan wurin: 2 × 4 + 1 = 9.",
          why:
            "Ba ka yi amfani da wuri na biyu don samun c ba. Don haka dubawa ce mai zaman kanta da ke nuna daidaiton ya dace da layin ɗaya.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "Ga layin y = −3x + 12, ambaci gangara da yankewa biyu. Ce inda layin yake ratsa kowane layi.",
      steps: [
        {
          move: "Karanta gangarar daga lambar da ke gaban x. Gangarar ita ce −3.",
          why:
            "A y = mx + c lambar da ke ninka x ita ce gangara. Alamar debe tana da muhimmanci. Tana nufin layin yana sauka daga hagu zuwa dama.",
        },
        {
          move: "Yankewar y ita ce 12. Don haka layin yana ratsa layin tsaye a (0, 12).",
          why:
            "Lambar da ba ta da harafi ita ce darajar y idan x sifili ne. Wannan shi ne daidai ratsawar a layin tsaye.",
        },
        {
          move: "Warware −3x + 12 = 0. Sai −3x = −12 kuma x = 4. Layin yana ratsa layin kwance a (4, 0).",
          why:
            "Ratsawar a layin kwance ita ce inda y sifili ne. Dole ka warware ta. Ba za ka iya karanta ta daga lambar da ba ta da harafi ba.",
        },
      ],
      answer: "gangara −3; yankewar y (0, 12); yankewar x (4, 0)",
    },
    {
      id: "w3",
      prompt:
        "Yarjejeniyar waya tana biyan £12 a wata da ƙarin £0.10 ga kowane gigabyte. Ta biyu tana biyan £20 a wata ba tare da ƙarin kuɗin bayanai ba. Rubuta kuɗin wata ga g gigabytes. Ce yaushe yarjejeniyar farko ta fi arha.",
      steps: [
        {
          move: "Rubuta kuɗin farko a matsayin 12 + 0.10g. Rubuta na biyu a matsayin 20.",
          why:
            "Kuɗin wata shi ne yankewa. Kuɗin kowane gigabyte ita ce gangara. Yarjejeniyar biyu tana da gangarar sifili. Kuɗinta ba ya canzawa da bayanai.",
        },
        {
          move: "Sa su daidaita: 12 + 0.10g = 20. Sai 0.10g = 8 kuma g = 80.",
          why:
            "Wurin daidaito shi ne amfanin da kuɗin biyu suka daidaita. Shi ne iyaka tsakanin ɗaya ta fi arha da ɗayan ta fi arha.",
        },
        {
          move: "Gwada 50, ƙasa da 80. Ta farko tana biyan 17, ta biyu kuma 20. Don haka ta farko ta fi arha a ƙasa da gigabyte 80. A sama da 80 ta farko tana biyan kuɗi da yawa.",
          why:
            "Gwada kowane gefen haɗuwar yana nuna wanne gefen ya fi arha. Gwada haɗuwar kawai ba ya gaya maka hakan.",
        },
      ],
      answer: "Ta farko: 12 + 0.10g. Ta biyu: 20. Ta farko ta fi arha idan g bai kai gigabyte 80 ba.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Gangara ita ce gudu da aka raba da tashi.",
      whyItFails:
        "Juya rabawar yana juya kowace gangara. Layi mai tsayi sai a ce shi ɗan kwance ne. Layin da ke ratsa (0, 0) da (2, 6) yana tashi shida bisa gudu biyu. Don haka gangararsa 3 ce. Gudu da aka raba da tashi yana ba 1/3. Wannan yana bayanin layi mafi ƙarancin tsayi. Canjin tsaye dole ya kasance a sama. Gangara tana auna canjin y ga raka'a ɗaya na x.",
      correction:
        "Rubuta tashi bisa gudu. Sai ka saka bambance-bambancen biyu. Duba da mataki ɗaya. Motsa raka'a ɗaya dama. y ya kamata ya canza da gangarar. Layin da yake hawa shida bisa biyu yana hawa uku bisa ɗaya.",
      contrast: {
        wrong: "gangarar da ke ratsa (0, 0) da (2, 6) ita ce 2 ÷ 6 = 1/3",
        right: "gangarar da ke ratsa (0, 0) da (2, 6) ita ce 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "Lambar c a y = mx + c ita ce yankewar x.",
      whyItFails:
        "Lambar c ita ce darajar y idan x = 0. Don haka ita ce ratsawar a layin tsaye. Ɗauki y = 2x + 4. Layin yana ratsa layin tsaye a 4, ba layin kwance ba. Ratsawar layin kwance ita ce inda y = 0. Wannan yana warwarewa zuwa x = −2. Musanya biyun sai yankewar ta zauna a layin da ba daidai ba. Sa'annan kowane zane yana kuskure.",
      correction:
        "Saka x = 0 don samun yankewar y. Saka y = 0 don samun yankewar x. Tambayoyin biyu suna ba daidaito dabam kuma yawanci lambobi dabam.",
      contrast: {
        wrong: "y = 2x + 4 yana ratsa layin kwance a 4",
        right: "y = 2x + 4 yana ratsa layin tsaye a 4 da layin kwance a −2",
      },
    },
    {
      id: "m3",
      belief: "Layi mai kusurwa ta 90° yana da gangarar juyawa, alamar kuma ba ta canzawa.",
      whyItFails:
        "Juyawa kawai yana barin layin yana hawa. Ya kamata ya sauka. Sa'annan kusurwar ba ta 90° ba. Gangarorin layukan da ke haɗuwa a kusurwa ta 90° suna ninkawa zuwa −1. Kana buƙatar juyawa da canjin alama. Layin da yake kusurwa ta 90° da y = 3x yana da gangara −1/3, ba 1/3 ba.",
      correction:
        "Juya gangarar ka canza alamarta. Sai ka duba ninkin: 3 × (−1/3) = −1. Idan ninkin ba −1 ba ne, layukan ba su haɗuwa a kusurwa ta 90° ba.",
      contrast: {
        wrong: "layin da yake kusurwa ta 90° da y = 3x yana da gangara 1/3",
        right: "layin da yake kusurwa ta 90° da y = 3x yana da gangara −1/3, domin 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Sami gangarar layin da yake ratsa (2, 1) da (5, 10).",
      hint:
        "Debe daidaitawar y da na x a tsari ɗaya, sannan ka raba canjin y da canjin x.",
      answer: "3, domin (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "Canjin tsaye 9 ne, canjin kwance kuma 3, don haka layin yana hawa raka'a uku ga kowane raka'a ɗaya a kwance.",
        incorrect:
          "Canjin y shi ne 10 − 1 = 9, ba 5 − 2 = 3 ba. Raba 9 da 3 don samun gangara 3; juya rabawar zai ba 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "Ambaci gangara da yankewar y na y = −4x + 7.",
      hint:
        "Kwatanta daidaiton da y = mx + c. Alamar tana cikin coefficient na x.",
      answer: "gangara −4; yankewar y 7",
      feedback: {
        correct:
          "Coefficient na x shi ne −4, don haka layin yana sauka raka'a huɗu ga kowane raka'a a kwance, kuma lambar 7 ita ce daraja a x = 0.",
        incorrect:
          "Gangara ita ce dukan coefficient −4, ba 4 ba. Yankewar y ita ce lambar 7, wadda ita ce daraja idan x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Sami daidaiton layin da yake ratsa (2, 11) da gangara 3.",
      hint: "Saka x = 2 da y = 11 a y = 3x + c, sannan ka warware c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c yana ba c = 5, duba wurin kuma yana ba 3 × 2 + 5 = 11.",
        incorrect:
          "Wurin dole ya biya daidaiton: 11 = 6 + c, don haka c = 5. Daidaiton shi ne y = 3x + 5, ba y = 3x + 11 ba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Sami gangarar layin da yake ratsa (−1, 4) da (3, 12).",
      modelAnswer: "2",
      marking: [
        "Ya debe daidaitawar a tsari ɗaya: 12 − 4 = 8 da 3 − (−1) = 4.",
        "Ya raba canjin y da canjin x ya sami 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Layi yana da daidaito y = 4x − 8. Wani ɗalibi ya ce yankewar x ɗinsa −8 ce. Bayyana dalilin da yasa wannan ba daidai ba ne. Sami daidai yankewar x. Ambaci yankewar y.",
      modelAnswer:
        "Lambar −8 ita ce yankewar y. Ita ce darajar y idan x = 0. Don haka layin yana ratsa layin tsaye a (0, −8). Yankewar x ita ce inda y = 0. Warware 4x − 8 = 0. Sai 4x = 8 kuma x = 2. Layin yana ratsa layin kwance a (2, 0). Ɗalibin ya karanta lambar ba ta da harafi a matsayin yankewar da ba daidai ba. Yankewar biyu suna amsa tambayoyi dabam. Yawanci wurare dabam ne.",
      marking: [
        "Ya gane −8 ita ce yankewar y kuma ya bayyana cewa ita ce daraja a x = 0.",
        "Ya warware 4x − 8 = 0 daidai ya sami x = 2.",
        "Ya ambaci yankewar biyu a matsayin daidaitawa ko ya raba layukan a fili.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Layi yana kama da juna da y = −2x + 5 kuma yana ratsa (1, 1). Sami daidaitonsa.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Ya yi amfani da gangara ɗaya −2 domin layukan da ba sa haɗuwa suna raba gangara.",
        "Ya saka (1, 1) don samun yankewa 3 kuma ya duba wurin.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Zane yana nuna layin y = 2x − 1. Ambaci gangararsa da yankewar y ɗinsa. Sami yankewar x ɗinsa. Ce ma'anar gangarar ga kowane ƙarin raka'a 1 na x.",
      modelAnswer:
        "Daidaiton yana cikin siffar y = mx + c. Don haka gangarar 2 ce kuma yankewar y (0, −1) ce. Yankewar x ita ce inda y = 0. Sai 0 = 2x − 1 yana ba x = 0.5. Layin yana ratsawa a (0.5, 0). Gangara 2 tana nufin y yana ƙaruwa da 2 idan x ya ƙaru da 1. Layin yana hawa sau biyu gwargwadon yadda yake motsawa dama.",
      marking: [
        "Ya karanta gangara a matsayin 2 da yankewar y a matsayin (0, −1).",
        "Ya warware 2x − 1 = 0 don samun yankewar x 0.5.",
        "Ya bayyana gangara a matsayin canjin +2 a y ga kowane +1 a x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "An kwatanta nisan wani mai keke daga gida bayan t sa'o'i da d = 18t + 5. Wani mai keke na biyu yana farawa a nisan 20 km daga gida yana tuƙawa zuwa gida da gudun kilomita 12 a sa'a, don haka nisansa d = 20 − 12t. Sami lokacin da wurin da za su haɗu. Bayyana ma'anar gangarorin a nan.",
      whyItTransfers:
        "Dole ɗalibin ya fassara daidaiton biyu a matsayin tafiye-tafiye, ya gane cewa gangara ɗaya mai kyau ce ɗayan kuma mara kyau, ya warware haɗuwar, sannan ya mai da daidaitawar zuwa lokaci da nisa. Aljebrar kwatanci ɗaya ce na layi biyu, amma alamomi da ma'anar zahiri suna buƙatar shawara da zane kawai ba ya bayarwa.",
      answer:
        "Sa 18t + 5 = 20 − 12t. Sai 30t = 15, don haka t = 0.5 sa'a, wato mintuna 30. Saka amsar don samun d = 18 × 0.5 + 5 = 14 km daga gida. Gangarar mai keke na farko +18 tana nufin nisa daga gida yana ƙaruwa da kilomita 18 kowace sa'a. Gangarar na biyu −12 tana nufin nisa daga gida yana raguwa da kilomita 12 kowace sa'a, domin mai keken yana tuƙawa zuwa gida. Gangarorin suna da alamomi masu saba wa juna domin nisoshi suna canzawa a hanyoyi masu saba wa juna.",
      marking: [
        "Ya sa maganganun nisa biyu daidaita kuma ya warware t.",
        "Ya saka lokacin a ko wanne daidaito don samun nisan haɗuwar.",
        "Ya bayyana gangara mai kyau a matsayin motsi nesa da gida da marar kyau a matsayin motsi zuwa gida, tare da raka'o'in km a sa'a.",
        "Ya faɗi lokacin haɗuwar a matsayin sa'o'i 0.5 ko mintuna 30 da nisa a matsayin 14 km.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ambaci gangara da yankewar y na y = 5x − 2.",
      answer: "gangara 5; yankewar y −2, a wurin (0, −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Sami gangarar layin da yake ratsa (0, 4) da (3, 10).",
      answer: "2, domin (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Menene gangarar layi da yake kusurwa ta 90° da y = −1/2 x + 7?",
      answer: "2. Juyawar −1/2 mara kyau ita ce 2, kuma ninkinsu −1 ne.",
      when: "month-later",
    },
  ],

  summary: [
    "Layi madaidaici darajar farawa ce da ƙayyadaccen saurin canji. Shi ne y = mx + c. A nan m ita ce gangara. c ita ce yankewar y.",
    "Gangara ita ce canjin y da aka raba da canjin x. Saurin canji ce, don haka tana ɗauke da raka'o'in layukan.",
    "Yankewar y ita ce daraja a x = 0. Sami yankewar x ta hanyar warware y = 0. Yawanci wuri dabam ne.",
    "Wurare biyu suna sa layi a wuri. Fara samun gangarar. Sai ka saka wuri ɗaya don samun yankewar.",
    "Layukan da ba sa haɗuwa suna raba gangara. Gangarorin da ke kusurwa ta 90° suna ninkawa zuwa −1. Layi biyu suna haɗuwa inda daidaitonsu ya ba y ɗaya.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana bayyana kowane layi da daidaitonsa, gangararsa da yankewa biyu a cikin kalmomi, don zane ba shine kawai tushen dangantakar ba.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana faɗin tashi da gudu a matsayin bambance-bambancen lambobi kafin rabawar, kuma daidaiton an rubuta shi a girman rubutu ɗaya da rubutun ba a matsayin ƙaramin hoto ba.",
    },
    {
      need: "colour-vision",
      alternative:
        "Layukan biyu a kwatancen ana bambance su da daidaitonsu da alamominsu, haka ma da duk wani salo na gani, don a iya gane yarjejeniyar da ta fi arha ba tare da dogaro da launi ba.",
    },
    {
      need: "motor",
      alternative:
        "Ɗalibin yana rubuta gangarori da daidaiton; ba a buƙatar ja wurare ko zana layukan ba.",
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
        "Dukan rubutun koyarwa, misalai, horo, kimantawa da canjin masu keke biyu na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics kan zane-zanen layi madaidaici.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
