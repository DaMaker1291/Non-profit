import type { AuthoredLesson } from "../../../lesson-contract";

// Wuraren daidaitawa: biyu ba lambobi biyu kawai ba ne a haɗe; adireshi ne.
// (2, 5) da (5, 2) wurare dabam ne. Daidaito doka ce ga kowane wuri a layi.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Lissafin GCSE, algebra da jadawalai: daidaitawa a cikin duka quadrants huɗu, jadawalin madaidaiciya, da tsaka-tsakin layi na biyu.",
    level: "Maɓalli na 3 zuwa GCSE Foundation",
    note:
      "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE a fannin lissafi. Ba a ɗauko ƙayyadaddun manhaja, littafin karatu ko rubutun darasi na kasuwanci ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sanya ka karanta biyu (x, y) a kowane kwata na huɗun. Wannan ya haɗa da lambobi marasa kyau. Bayyana dalilin da yasa tsarin lambobin biyu yake ɓangare na adireshin.",
      evidence:
        "Ɗalibin yana sanya (3, -2) a dama uku da ƙasa biyu, yana bambance shi da (-3, 2) da (2, 3), yana ambaton kwatar, kuma yana cewa lambar sifili tana nufin babu motsi a wannan layin.",
    },
    {
      statement:
        "Yi amfani da daidaito a matsayin doka. Gina jadawalin daraja. Sanya wuraren ka haɗa su. Yanke shawara ta hanyar saka amsar ko wani wuri yana kan layin.",
      evidence:
        "Ga y = 2x + 1, ɗalibin yana samar da ( -1, -1), (0, 1), (1, 3) da (2, 5), kuma yana watsar da (2, 4) domin 2(2) + 1 = 5 ba 4 ba.",
    },
    {
      statement:
        "Bambance layi a kwance da layi a tsaye. Tambayi wane daidaitawa ne daidaiton yake sa a wuri ɗaya. Karanta inda layi biyu suka haɗu.",
      evidence:
        "Ɗalibin yana bayyana y = 3 a matsayin layi a kwance a tsayi 3 da x = -2 a matsayin layi a tsaye a -2, yana ba inda suka haɗu (-2, 3), kuma yana bayyana cewa haɗuwar ita ce biyun da ke biya daidaiton biyu.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Yi lissafin -3 + 5.",
        answer:
          "2. Fara a wurare uku hagu da sifili. Motsa wurare biyar dama. Za ka ƙare a wurare biyu dama da sifili. Sanya lambar daidaitawa mara kyau irin wannan motsi ne a kan layi.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Yi lissafin 2 × (-3) + 1.",
        answer:
          "-5. Ninka uku a hagu da biyu yana ba shida a hagu. Ƙara ɗaya yana matsar da wuri ɗaya baya zuwa sifili. Wannan shi ne daidai yadda x mara kyau yake shiga y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani gari an jera shi a kan jadawali. Tashar jirgin ƙasa tana tsakiyar. Wani aboki ya aiko sako: 'haɗu da ni a (3, 2)'. Kwata uku gabas da biyu arewa wurin shan shayi ne. Kwata biyu gabas da uku arewa kogin ne. Lambobin biyu ɗaya suna ambaton wurare biyu dabam. Wuraren daidaitawa adireshi ne. Tsarin shi ne ɓangaren da ke gaya maka wace hanya za ka fara bi.",
    why:
      "Jadawali yana mai da lambobi biyu wuri. Yana mai da daidaito tarin wurare. Shi yasa zane-zane (graphs) suna da amfani. Hoton ba ado bane kawai. Yana riƙe da kowane biyu da ke bin doka. Tambayoyi uku suna sa kowane zane da za a gani daga baya ya zama mai sauƙin fahimta. Wace lamba ce a kwance, wacece a tsaye? Me lambar sifili take nufi? Wace ƙima ce daidaiton yake sa a wuri ɗaya? Ɗalibin da zai iya amsa waɗannan uku yana iya sanya wuri. Yana iya gwada ko wuri yana kan layi. Yana iya bambance layi a kwance da layi a tsaye. Kuma yana iya karanta inda layi biyu suka haɗu. Haɗuwar ita ce daidai warware daidaito biyu tare.",
  },

  explanation: [
    {
      heading: "Biyu tafiya ce: fara a kwance, sai a tsaye",
      paragraphs: [
        "Lambar farko a (x, y) ita ce daidaitawar kwance. Ta biyu ita ce ta tsaye. Fara daga mafari (0, 0). Sai (3, -2) yana nufin motsa wurare uku dama da wurare biyu ƙasa. Tsari yana bin haruffa: x kafin y. Yana kuma bin yadda ake karanta adireshin taswira. Gabas yana zuwa kafin arewa. Tafiya a hanya tana zuwa kafin hawan matakala. Layukan biyu sun raba fili zuwa kwata huɗu. A saman dama, duka daidaitawa suna da kyau. A saman hagu, x mara kyau ne kuma y mai kyau ne. A ƙasan hagu, duka suna da mara kyau. A ƙasan dama, x mai kyau ne kuma y mara kyau ne.",
        "Daidaitawa sifili bayani ne, ba lambar da ta ɓace ba. (0, 3) yana nufin babu motsi a kwance kwata-kwata. Don haka wurin yana kan layin tsaye, tsayi uku. (4, 0) yana nufin babu motsi a tsaye, don haka yana kan layin kwance, dama huɗu. Shi yasa layukan su ne x = 0 da y = 0. Musanya lambobin biyu yana nuna wurin a kan layin y = x. (2, 5) dama biyu ne da sama biyar. (5, 2) dama biyar ne da sama biyu. Wurare dabam ne, sai idan lambobin biyu daidai suke. Gangara ko nisa da aka karanta daga wanda ba daidai ba shi ma zai zama kuskure.",
      ],
    },
    {
      heading: "Daidaito doka ce ta wanne wuri ya cancanta",
      paragraphs: [
        "y = 2x + 1 ba ya ambaton hoto. Yana faɗin dangantaka. Zaɓi x, ninka shi biyu, ƙara ɗaya. Sakamakon shi ne y da ya dace da shi. Zaɓi x = -1, 0, 1 da 2. Sa'annan y = -1, 1, 3 da 5. Don haka dukan biyoyin huɗu suna biya dokar. Su ne (-1, -1), (0, 1), (1, 3) da (2, 5). Sanya waɗannan biyoyin ka haɗa su. Za ka sami layi madaidaici. Madaidaicin ya zama gaskiya game da dokar. Kowane mataki na 1 a x yana ƙara daidaitaccen 2 a y. Lanƙwasa da ta ratsa wuraren dokar layi tana nuna kuskuren lissafi a jadawalin. Ba wani abu da aka gano game da dokar ba ne.",
        "Wuri yana kan layi daidai lokacin da daidaitawarsa biyu suka biya daidaiton. Gwada (2, 4). Saka x = 2: 2(2) + 1 = 5. Y na wurin shi ne 4. Don haka (2, 4) ba ya kan layi. Yana zama raka'a ɗaya a ƙasa da (2, 5). Gwajin ba zaɓi ba ne. Zane da aka karanta da ido na iya kuskure da murabba'i ɗaya. Jadawali na iya riƙe kuskure, sai hoton ya zana shi daidai. Yankewa shi ne wurin da x = 0. A nan shi ne (0, 1). Layin yana ratsa layin kwance inda y = 0. Sami wannan ta hanyar warware 2x + 1 = 0. Kada ka karanta shi daga jadawalin kawai.",
      ],
    },
    {
      heading: "Layukan kwance da tsaye suna sa daidaitawa ɗaya a wuri",
      paragraphs: [
        "Layin da daidaitonsa ya ƙunshi y kawai yana sa tsayin a wuri. Kowane wuri a y = 3 yana da y = 3, ko x ɗinsa nawa. Don haka (0, 3), (2, 3) da (-1, 3) duk suna kansa. Layin yana tafiya a kwance. Layin da daidaitonsa ya ƙunshi x kawai yana sa wurin kwance a wuri. Kowane wuri a x = -2 yana da x = -2. Don haka (-2, 0), (-2, 3) da (-2, -1) suna kansa. Layin yana tafiya a tsaye. Harafin da ke cikin daidaiton yana gaya maka wace daidaitawa aka ɗaure. Daidaitawar da aka ɗaure ita ce ke sa alkiblar. y ɗaure yana nufin layi a kwance. x ɗaure yana nufin layi a tsaye.",
        "Wannan ne kuma dalilin da yasa layukan suke da waɗannan daidaiton. Layin kwance shi ne y = 0. Layin tsaye shi ne x = 0. Ba wasu layukan biyu ba ne don haddacewa. Layukan su ne inda daidaitawa ɗaya ke sifili kullum. Layi kamar y = 2x yana ratsa mafari. Saka x = 0 yana ba y = 0. Layi kamar y = 2x + 1 ba ya ratsa mafari. Yankewarsa 1 ce. Karanta yankewa daga zane saka amsa ne a ɓoye. Duba ta hanyar nan yana kare ka daga layin da aka yi wa suna ba daidai ba. Yana kuma kare ka daga ma'aunin da bai daidaita ba.",
      ],
    },
    {
      heading: "Haɗuwa biyu ce da ke biya dokoki biyu",
      paragraphs: [
        "Inda layi biyu suka haɗu, wuri ɗaya yana kan duka biyu. Don haka daidaitawarsa tana biya daidaiton biyu a lokaci ɗaya. A ce y = x + 3 da y = 2x + 1 sun haɗu. Sa'annan a wurin haɗuwar x + 3 = 2x + 1. Wannan yana ba x = 2, sannan y = 5. Wurin (2, 5) yana biya dokar farko, domin 5 = 2 + 3. Yana biya ta biyu, domin 5 = 2(2) + 1. Wannan shi ne ma'anar warware daidaiton biyu a lokaci ɗaya. Zane hoton amsar ne. Ba wata hanya dabam ba ce.",
        "Zane gaskiya ne gwargwadon layukansa. A ce ma'aunin kwance da na tsaye sun bambanta. Sa'annan layi mai gangara 1 na iya kamar ya fi layi mai gangara 2 tsayi. Kusurwoyin da aka karanta daga hoton ba abin dogaro ba ne. Daidaitawar da aka karanta daga alamomin har yanzu daidai suke. Kullum ambaci layukan. Duba ma'aunin kafin ka bayyana siffa. Gwajin lissafi yana sasanta maganar wuri, layi ko haɗuwa. Saka amsar ka kwatanta. Wannan yana aiki ko da hoton ya nuna wani abu dabam.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Kowane nau'i na lamba biyu hanya ce: na farko yana tafiya a kwance, na biyu a tsaye, kuma alamar tana nuna hanya. Hoton yana nuna (3,−2) ita ce dama 3 da ƙasa 2.",
      notation:
        "(3, -2) = dama 3, ƙasa 2   ·   (-3, 2) = hagu 3, sama 2   ·   (0, -4) = babu motsi a kwance, ƙasa 4",
      caption:
        "Musanya lambobin yana musanya tafiyar. (3, -2) yana ƙasan dama, (-3, 2) kuma saman hagu. Sifili yana nufin babu motsi a wannan layin. Shi yasa (0, -4) yake kan layin tsaye, ba a cikin kwata ba.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: 5,
          points: [
            { x: 1, y: 2 },
            { x: 2, y: 4 },
            { x: 3, y: 1 },
          ],
        },
        caption: "A jadawalin daidaitawa, wurin (2, 4): 2 a kan layin x, 4 a kan layin y.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x shi ne shigarwa a kwance, babu raka'a; y shi ne fitarwa a tsaye, babu raka'a. Ka'idar tana cewa y=2x+1, x=2 yana ba da y=5, ba 4 ba.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   gwada (2, 4): 2(2) + 1 = 5, ba 4 ba",
      caption:
        "Wurin (2, 5) yana kan layi. Dokar tana samar da 5 daga x = 2. (2, 4) yana raka'a ɗaya a ƙasansa kuma ya kasa wannan gwajin. Yankewa (0, 1) shi ne layin jadawalin inda x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x shi ne haɗin kwance, babu raka'a; y shi ne haɗin tsaye, babu raka'a. Ka'idar tana cewa y=3 layi ne a kwance, x=−2 kuma a tsaye, don haka suna haɗuwa a (−2,3).",
      notation:
        "y = 3: (0, 3), (2, 3), (-1, 3)   ·   x = -2: (-2, 0), (-2, 3), (-2, -1)   ·   haɗuwa (-2, 3)",
      caption:
        "Kowane wuri a y = 3 yana da tsayi 3, ko x ɗinsa nawa. Wannan yana mai da shi layi a kwance. Kowane wuri a x = -2 yana da x = -2, ko tsayinsa nawa. Suna haɗuwa sau ɗaya, a (-2, 3). Wannan shi ne biyun da ya biya duka biyu.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Sanya A(3, -2), B(-3, 2) da C(0, -4) a kan jadawali ɗaya. Bayyana tafiyar zuwa kowane wuri. Ambaci inda kowanne yake.",
      steps: [
        {
          move: "Ga A(3, -2), motsa dama 3 daga mafari. Sai motsa ƙasa 2. A yana cikin kwatar ƙasan dama.",
          why:
            "Lambar farko tana kwance, ta biyu tana tsaye. Alamar debe a kan 2 tana sa motsin tsaye ya koma ƙasa. Ba ta sa shi ya koma hagu ba.",
        },
        {
          move: "Ga B(-3, 2), motsa hagu 3 sannan sama 2. B yana cikin kwatar saman hagu.",
          why:
            "Alamar debe ta na da x. Don haka tana juya motsin kwance kawai. B ba A ba ne da aka sauya alamarsa kawai.",
        },
        {
          move: "Ga C(0, -4), kada ka yi motsi a kwance. Tafi ƙasa 4. C yana kan layin tsaye, ba a cikin kwata ba.",
          why:
            "Daidaitawa sifili tana nufin wurin bai bar wannan layin ba. C yana kan layin y domin x = 0. Zai kasance kan layin x ne kawai idan y ɗinsa sifili ne.",
        },
        {
          move: "Duba tsarin. A shi ne (3, -2), ba (-2, 3) ba. Karanta biyun a baya zai sa A ya shiga saman hagu, inda B yake.",
          why:
            "Juya biyun ba ƙaramin kuskure ba ne. Yana matsar da wurin zuwa wata kwata dabam. Faɗi tafiyar da baki a matsayin dubawa: 'dama uku, ƙasa biyu'.",
        },
      ],
      answer:
        "A dama 3 ne da ƙasa 2, yana ƙasan dama. B hagu 3 ne da sama 2, yana saman hagu. C ƙasa 4 ne, yana kan layin tsaye.",
    },
    {
      id: "w2",
      prompt:
        "Cika jadawali ga y = 2x - 1. Yi amfani da x = -1, 0, 1 da 2. Sanya wuraren ka haɗa su. Sai yanke shawara ko (3, 4) yana kan layin.",
      steps: [
        {
          move: "Saka kowane x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "Jadawalin dokar ce da aka yi amfani da ita sau huɗu. Fara da x mara kyau. Ninka -1 da biyu yana ba -2, ba +2 ba, kuma hakan yana kiyaye layin farko daidai.",
        },
        {
          move: "Biyoyin su ne (-1, -3), (0, -1), (1, 1) da (2, 3). Sanya su. Haɗa su da layi madaidaici.",
          why:
            "Kowane biyu (x, y) ne, a wannan tsarin. Wuraren suna kan layi ɗaya domin kowane mataki na 1 a x yana ƙara 2 a y. Juya daga layi zai nuna wani layi na jadawalin yana da kuskure.",
        },
        {
          move: "Layin yana ratsa layin tsaye a (0, -1). Wannan shi ne darajar y idan x = 0.",
          why:
            "Yankewa rubutu ne a jadawalin, ba gaskiya dabam ba. Daidaiton da jadawalin ya kamata su ba wuri ɗaya.",
        },
        {
          move: "Gwada (3, 4). Saka x = 3 a dokar: 2(3) - 1 = 5. Y na wurin shi ne 4. Don haka (3, 4) ba ya kan layin. (3, 5) yana kan layin.",
          why:
            "Wuri yana cancanta ne kawai idan daidaitawarsa biyu suka biya daidaiton. Saka amsa shine gwajin. Zane da aka karanta da ido na iya kuskure da murabba'i ɗaya.",
        },
      ],
      answer:
        "Jadawali: -3, -1, 1, 3 ga x = -1, 0, 1, 2. Yankewa (0, -1). (3, 4) ba ya kan layin. Dokar tana ba 5 a x = 3.",
    },
    {
      id: "w3",
      prompt:
        "A kan jadawali ɗaya, bayyana layukan y = 3 da x = -2. Ba wurin da suka haɗu.",
      steps: [
        {
          move: "y = 3 yana sa tsayin a 3. Wurare kamar (0, 3), (2, 3) da (-1, 3) duk suna biya shi. Don haka layin yana a kwance.",
          why:
            "Daidaiton ya ƙunshi y kawai, don haka x yana da 'yanci. Daidaitawar kwance mai 'yanci tare da tsayi da aka sa yana ba layi daga hagu zuwa dama.",
        },
        {
          move: "x = -2 yana sa wurin kwance a -2. Wurare kamar (-2, 0), (-2, 3) da (-2, -1) duk suna biya shi. Don haka layin yana a tsaye.",
          why:
            "A nan y yana da 'yanci, x kuma an ɗaure shi. Harafin da ke cikin daidaiton shi ne daidaitawar da ba za ta iya canzawa ba. Wannan ne ke sa alkiblar.",
        },
        {
          move: "Haɗuwar dole ta biya duka biyu. x ɗinta -2 ne, y ɗinta kuma 3. Don haka ita ce (-2, 3).",
          why:
            "Wurin da ke kan layukan biyu dole ya bi daidaiton biyu a lokaci ɗaya. Karanta haɗuwar daga hoto. Sai ka gwada ta hanyar saka amsa. Hanyoyi biyu suna ba amsa ɗaya.",
        },
      ],
      answer: "y = 3 layi ne a kwance a tsayi 3. x = -2 layi ne a tsaye a -2. Suna haɗuwa a (-2, 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(2, 5) da (5, 2) suna ambaton wuri ɗaya. Dukansu suna amfani da lambobin 2 da 5.",
      whyItFails:
        "Tsari shi ne adireshin. (2, 5) dama biyu ne da sama biyar. (5, 2) dama biyar ne da sama biyu. Musanya biyun yana nuna wurin a kan layin y = x. Don haka wuraren biyu wurare dabam ne, sai idan lambobin sun daidaita. Duk wani karatu na gaba na gangara ko haɗuwa yana gaji kuskuren.",
      correction:
        "Faɗi tafiyar da baki kafin ka sanya: 'dama biyu, sama biyar'. Rubuta x kafin y kullum. A taswira, yi amfani da gabas kafin arewa. Idan wuri ya yi kama da ba daidai ba, fara duba tsarinsa. Sai ka duba lissafin.",
      contrast: {
        wrong: "(2, 5) da (5, 2) wuri ɗaya ne",
        right: "(2, 5) dama 2 ne da sama 5; (5, 2) dama 5 ne da sama 2",
      },
    },
    {
      id: "m2",
      belief: "(0, 3) yana kan layin x, domin daidaitawar farko sifili ce.",
      whyItFails:
        "x sifili yana nufin babu motsi a kwance. Don haka wurin bai bar layin tsaye ba. Yana sama 3, a kan layin y. Layin x shi ne tarin wuraren da y = 0, kamar (4, 0). Ba tarin wuraren da x = 0 ba ne.",
      correction:
        "Tambayi wace daidaitawa aka sa a sifili. Sai ka ambaci ɗayan layin. Layin tsaye shi ne x = 0. Layin kwance shi ne y = 0. Sanya wurin ka duba layin da yake kansa. Kada ka yi tunani daga matsayin lambar a cikin biyun.",
      contrast: {
        wrong: "(0, 3) yana kan layin x",
        right: "(0, 3) yana kan layin y; (3, 0) yana kan layin x",
      },
    },
    {
      id: "m3",
      belief: "y = 3 layi ne a tsaye, domin daidaiton ya fara da y.",
      whyItFails:
        "Daidaiton yana sa y, wato tsayi, ga kowane wuri. x yana da 'yanci. Tsayi da aka sa tare da wurin kwance mai 'yanci yana zana layi a kwance. Layin x = 3 yana akasin haka. Yana sa wurin kwance, don haka layin a tsaye ne.",
      correction:
        "Zaɓi wurare biyu da suka biya daidaiton. Idan suna da y ɗaya kuma sun bambanta a x, layin a kwance ne. Idan suna da x ɗaya kuma sun bambanta a y, yana a tsaye ne. Harafin da yake nan shi ne daidaitawar da aka ɗaure. Daidaitawar da aka ɗaure ita ce ke sa alkiblar.",
      contrast: {
        wrong: "y = 3 yana a tsaye",
        right: "y = 3 yana a kwance a tsayi 3; x = 3 yana a tsaye a 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Wuri yana wurare 4 hagu da wurare 3 ƙasa daga mafari. Rubuta daidaitawarsa ka ambaci kwatar da yake cikinta.",
      hint:
        "Hagu ita ce alkiblar kwance mara kyau, ƙasa kuma alkiblar tsaye mara kyau. Rubuta motsin kwance da farko.",
      answer:
        "Wurin shi ne (-4, -3). Duka daidaitawa marasa kyau ne, don haka yana cikin kwatar ƙasan hagu, kwata ta uku.",
      feedback: {
        correct:
          "Ka riƙe motsin kwance da farko kuma ka ba duka lambobin marasa kyau alkiblarsu, maimakon ka ɗauki alamomi a matsayin ado.",
        incorrect:
          "Hagu yana sa x mara kyau, ƙasa kuma y mara kyau, don haka biyun (-4, -3) ne a wannan tsarin. Rubuta (-3, -4) zai zama hagu 3 da ƙasa 4, wani wuri dabam.",
      },
    },
    {
      id: "p2",
      prompt:
        "Cika jadawalin daraja ga x = 0, 1 da 2. Yi amfani da y = 3x - 2. Sai yanke shawara ko (2, 5) yana kan layin.",
      hint:
        "Saka kowane x a dokar. Ga sashen ƙarshe, kwatanta y da dokar ta samar da y da ke cikin biyun, ba x kawai ba.",
      answer:
        "Jadawalin shi ne y = -2, 1 da 4 ga x = 0, 1 da 2. A x = 2 dokar tana ba 3(2) - 2 = 4, amma wurin yana da y = 5, don haka (2, 5) ba ya kan layin; (2, 4) yana kan layin.",
      feedback: {
        correct:
          "Ka yi amfani da dokar don samar da jadawalin kuma ka sake amfani da ita don gwada wurin, wannan aiki ɗaya ne a hanyoyi biyu.",
        incorrect:
          "Dokar tana ba 4 idan x = 2, ba 5 ba, don haka (2, 5) yana raka'a ɗaya sama da layin. Wuri yana kan layi ne kawai idan dokar ta samar da y ɗinsa daga x ɗinsa.",
      },
    },
    {
      id: "p3",
      prompt: "Bayyana layukan y = -1 da x = 4. Ba wurin da suka haɗu.",
      hint:
        "Tambayi wace daidaitawa kowane daidaito yake sa a wuri ɗaya. y da aka sa yana ba layi a kwance; x da aka sa yana ba layi a tsaye.",
      answer:
        "y = -1 yana a kwance a tsayi -1; x = 4 yana a tsaye a 4. Suna haɗuwa a (4, -1), biyun da x ɗinsa 4 kuma y ɗinsa -1.",
      feedback: {
        correct:
          "Ka ambaci alkiblar daga daidaitawar da kowane daidaito yake sa a wuri ɗaya, sannan ka haɗa darajojin biyu da aka sa don samun haɗuwar.",
        incorrect:
          "y = -1 yana sa tsayin, don haka yana a kwance; x = 4 yana sa wurin kwance, don haka yana a tsaye. Haɗuwar ita ce (4, -1), ba (-1, 4) ba.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Wuri P yana wurare 2 hagu da wurare 5 sama daga mafari. Rubuta daidaitawar P. Ambaci kwatarsa. Ce dalilin da yasa (2, 5) wani wuri dabam ne. Wani ɗalibi ya ce (0, 3) yana kan layin x. Gyara shi. Gwada (4, 7) ta hanyar saka amsa a y = 2x - 1.",
      modelAnswer:
        "P shi ne (-2, 5), a cikin kwatar saman hagu. (2, 5) dama 2 ne da sama 5. (-2, 5) hagu 2 ne da sama 5. Alamar x tana matsar da wurin zuwa wancan gefen layin tsaye. Don haka su biyu wurare dabam ne. (0, 3) ba shi da motsi a kwance. Don haka yana kan layin y, sama 3. Wurin da ke kan layin x yana da y = 0, kamar (3, 0). Yanzu gwada (4, 7). Saka x = 4 a y = 2x - 1: 2(4) - 1 = 7. Wannan ya yi daidai da y na wurin. Don haka (4, 7) yana kan layin. Saka amsa yana duba daidaitawa biyu a lokaci ɗaya. Karanta shi daga zane na iya kuskure da murabba'i ɗaya.",
      marking: [
        "Ya rubuta P a matsayin (-2, 5) kuma ya ambaci kwatar saman hagu, kwata ta biyu.",
        "Ya bayyana cewa alamar x, ba girman lambar kawai ba, ke bambance (2, 5) da (-2, 5).",
        "Ya gyara (0, 3) zuwa layin y kuma ya ba misalin wurin da ke kan layin x mai y = 0.",
        "Ya saka x = 4 a dokar, ya sami 7, kuma ya ƙarasa cewa (4, 7) yana kan layin.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Wuri yana wurare 3 dama da wurare 4 ƙasa daga mafari. Rubuta daidaitawarsa.",
      modelAnswer: "(3, -4)",
      marking: [
        "Ya rubuta motsin kwance da farko: 3.",
        "Ya yi amfani da mara kyau ga motsin ƙasa: -4, ya ba (3, -4).",
      ],
      check: { accepted: ["(3, -4)", "(3,-4)", "3, -4", "3,-4"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "A ina layin x = -2 yake ratsa layin x? Ba daidaitawar haɗuwar.",
      modelAnswer: "(-2, 0)",
      marking: [
        "Ya yi amfani da x = -2 ga layin tsaye.",
        "Ya sa y = 0 a kan layin x, ya ba (-2, 0).",
      ],
      check: { accepted: ["(-2, 0)", "(-2,0)", "-2, 0", "-2,0"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Jadawali yana ba y = 2x − 1. Darajojin x su ne −1, 0, 1 da 2. Cika jadawalin. Sanya wuraren ka haɗa su. Karanta darajar y idan x = 1.5. Bayyana dalilin da yasa wurin (2, 3) yake kan layin.",
      modelAnswer:
        "Darajojin y su ne −3, −1, 1 da 3. Idan an sanya su aka haɗa su, suna yin layi madaidaici. A x = 1.5 layin yana tsakiyar. Yana tsakanin y = 1 da y = 3. Don haka y = 2. Wurin (2, 3) yana kan layin. Saka x = 2 yana ba 2 × 2 − 1 = 3. Wannan ya yi daidai da daidaitawar y ɗinsa.",
      marking: [
        "Ya cika jadawalin da −3, −1, 1 da 3.",
        "Ya sanya wuraren ya haɗa su, kuma ya karanta y = 2 a x = 1.5.",
        "Ya saka x = 2 a y = 2x − 1 kuma ya nuna sakamakon 3 ne, don haka (2, 3) ya cancanta.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani manhaja na tafiya yana nuna hanyoyi biyu madaidaici a wani filin shakatawa: hanya A ita ce y = x + 3, hanya B kuma y = 2x + 1. An sa alamun tasha biyu a (-2, 1) da (2, 5). Nuna cewa duka tashoshin biyu suna kan hanya A. Yanke shawara wanne kuma yana kan hanya B. Sami inda hanyoyin suka haɗu ba tare da ka zana su ba. Bayyana ma'anar haɗuwar. Ce dalilin da yasa hoto zai iya ɓatar da kai game da tsayi.",
      whyItTransfers:
        "Darasin yana sanya jadawali, yana gwada wuri ɗaya a kan doka ɗaya, kuma yana karanta haɗuwa ɗaya. A nan dole ɗalibin ya gwada wurare biyu a kan dokoki biyu, ya yi amfani da wurin da aka raba a matsayin haɗuwa, ya warware biyun ta hanyar lissafi ba tare da jadawali ba, sannan ya yi tunani kan ma'anar amsa ta haɗin gwiwa da abin da ma'auni mara daidaito zai iya nunawa ko ya kasa nunawa. Lissafin sananne ne; shawarar game da waɗanne gaskiya ake kwatantawa sabuwa ce.",
      answer:
        "Ga hanya A, (-2, 1) yana ba -2 + 3 = 1, (2, 5) kuma yana ba 2 + 3 = 5, don haka duka tashoshin biyu suna kanta. Ga hanya B, (-2, 1) yana ba 2(-2) + 1 = -3, ba 1 ba, don haka ba ya kan B; (2, 5) yana ba 2(2) + 1 = 5, don haka yana kan B. Haɗuwar ita ce wurin da ke biya dokoki biyu: x + 3 = 2x + 1, don haka x = 2 sannan y = 5, wato (2, 5), tashar da hanyoyin biyu suka raba. Wannan haɗuwar ita ce amsar daidaiton biyu: ita ce biyun darajoji ɗaya da ke sa maganganun biyu gaskiya a lokaci ɗaya. Kwatanta tsayi da ido ba abin dogaro ba ne idan layukan suna da ma'auni dabam, domin a lokacin matakai daidai a kan layukan biyu suna zama nisa dabam a shafi; daidaitawar da aka karanta daga alamomin har yanzu daidai suke, amma kusurwar da ake gani ba ta daidai ba.",
      marking: [
        "Ya saka duka tashoshin biyu a y = x + 3 kuma ya nuna duk suna biya shi.",
        "Ya gwada duka tashoshin biyu a y = 2x + 1 kuma ya gano (2, 5) shi ne ke kan hanyoyi biyu.",
        "Ya warware x + 3 = 2x + 1 ya sami x = 2, sannan y = 5, kuma ya ambaci (2, 5) a matsayin haɗuwa.",
        "Ya bayyana cewa haɗuwar ita ce biyun da ke biya daidaiton biyu, kuma ma'aunin layukan da bai daidaita ba yana sa kwatanta tsayi da ido rashin dogaro.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Rubuta daidaitawar wurin da yake wurare 5 hagu da wurare 2 sama daga mafari.",
      answer: "(-5, 2): motsin kwance mara kyau ne kuma yana farko, motsin tsaye mai kyau ne kuma yana biyu.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Yanke shawara ko (3, 8) yana kan layin y = 3x - 1, yana nuna saka amsar.",
      answer:
        "Saka x = 3 yana ba 3(3) - 1 = 8, wanda ya yi daidai da y na wurin, don haka (3, 8) yana kan layin.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Bayyana layukan y = -2 da x = 4, kuma ba wurin da suka haɗu.",
      answer:
        "y = -2 yana sa tsayin, don haka yana a kwance a -2; x = 4 yana sa wurin kwance, don haka yana a tsaye a 4. Suna haɗuwa a (4, -2).",
      when: "month-later",
    },
  ],

  summary: [
    "Biyu (x, y) ne. Motsa a kwance da farko, sai a tsaye. Tsari shi ne adireshin, musanya lambobin kuma yana matsar da wurin.",
    "Daidaitawa sifili tana nufin babu motsi a wannan layin. Layin tsaye shi ne x = 0. Layin kwance shi ne y = 0.",
    "Daidaito doka ce ta waɗanne wurare suka cancanta. Gina jadawali don sanya layin. Saka amsa don yanke shawara ko wani wuri yana kansa.",
    "y da aka sa yana ba layi a kwance. x da aka sa yana ba layi a tsaye. Daidaitawar da aka ɗaure ita ce ke sa alkiblar.",
    "Inda layi biyu suka haɗu, daidaitawarsa tana biya daidaiton biyu a lokaci ɗaya. Wannan shi ne ma'anar warware su tare.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana bayyana kowane wuri a matsayin alkibla da nisa a cikin kalmomi da kuma lambobi biyu, kuma ana rubuta kowane jadawali a matsayin jerin (x, y) a tsari, don babu amsar da ke dogara da ganin jadawali.",
    },
    {
      need: "low-vision",
      alternative:
        "Daidaitawa da daidaiton an rubuta su a rubutun karatu a girman da ɗalibin ya zaɓa. Zanen da ke cikin shirin an bayyana shi da bayanin sa, amsar wannan darasin kuma tana ambaton wurin da kalmomi da alamomi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kullum ana faɗin motsin kwance kafin na tsaye, kuma ana yin amfani da dokar a matakai huɗu masu lamba a taƙaice maimakon jadawali mai cunkoso, don mai karatu ya iya bin aiki ɗaya a lokaci ɗaya.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ana ambaton kwata da layukan da daidaitawarsu da kalmomin alkibla — saman hagu, a kwance a tsayi 3 — ba da launi ba. Babu wani abu a darasin da ke buƙatar ɗalibi ya bambance layukan da launi.",
    },
    {
      need: "motor",
      alternative:
        "Dukan amsar horo da kimantawa ana rubuta su. Ba a buƙatar ja wurare, zana layukan ko danna jadawali don nuna hanyar.",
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
        "Dukan bayani, misalai, horo, kimantawa da canjin filin shakatawa na hanyoyi biyu na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics kan algebra da zane-zane.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Ƙungiyar tsarin karatun OpenMind",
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
