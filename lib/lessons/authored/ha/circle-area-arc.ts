import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the arcs, sectors and circles lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  conceptId: "circle-area-arc",
  subject: "maths",
  curriculum: {
    reference: "GCSE Lissafi, lissafin siffa da ma'auni: baka, sashe da da'ira",
    level: "Maɓalli na 4",
    note: "Iyakar darasin tana ambaton abin da aka wallafa na lissafin GCSE game da da'ira, baka da sashe. Misalan na asali ne.",
  },
  objectives: [
    {
      statement:
        "Nemo yankin sashe. Nemo tsawon bakansa. Yi duka biyun a matsayin juzu'in dukan da'ira.",
      evidence:
        "Ga sashe mai radius 6 cm da kusurwa 60°, ɗalibin yana lissafa yankin a matsayin 6π cm² da tsawon baka a matsayin 2π cm.",
    },
    {
      statement: "Nemo kewayen sashe. Ƙara radius biyu ga baka.",
      evidence:
        "Ɗalibin yana lissafa kewayen sashen 60° a matsayin 12 + 2π cm, ba 2π kaɗai ba.",
    },
    {
      statement:
        "Faɗi dalilin da ya sa juzu'in θ/360 yake aiki ga yanki da kewaye. Yi amfani da shi don gwada kowace amsa da dukan da'ira.",
      evidence:
        "Ɗalibin ya faɗi cewa sashe juzu'i ɗaya ne na yankin da'ira da gefenta, kuma ya gwada cewa kowace amsar sashe ta fi ƙanƙanta fiye da cikakkiyar da'ira.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "Menene yankin da'ira? Radius ɗinta r ne.",
        answer:
          "πr². Ana ninka radius sau biyu a kanta, ba sau biyu ba. Radius shi ne layin daga tsakiya zuwa gefe.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "Menene kewayen da'ira mai radius r?",
        answer:
          "2πr. Hakanan πd ne. Kewaye shi ne nisa a duk faɗin zagaye. Diamita ninki biyu na radius ne.",
        targets: ["area-perimeter"],
      },
    ],
  },
  introduction: {
    hook:
      "An yanka pizza zuwa guda shida daidai. Kowace guda ɗaya bisa shida ce na pizza, don haka tana da ɗaya bisa shida na yanki da ɗaya bisa shida na ɓawon gefe. Kusurwar tsakiya digiri 60 ce. Ta yaya wannan juzu'i ɗaya yake ba da yankin guda da tsawon ɓawonta?",
    why:
      "Dabarun sashe guda biyu suna kama da juna, don haka ɗalibai suna musanya wacece ke amfani da radius murabba'i. Ra'ayin juzu'i yana cire wannan buƙata. Sashe guda ne na da'ira ɗaya, don haka juzu'i ɗaya yana aiki ga yankinsa da gefensa. Darasin kuma yana raba tsawon baka da kewaye.",
  },
  explanation: [
    {
      heading: "Kusurwar tsakiya tana ba da juzu'i",
      paragraphs: [
        "Cikakken juyi digiri 360 ne. Sashe shi ne guda da radius biyu suka yanke. Kusurwarsa ta tsakiya tana gaya maka girman gudan. Ka raba wannan kusurwa da 360. Amsar ita ce juzu'in da'irar da sashen ya ɗauka. A 60° juzu'in ɗaya bisa shida ne. A 90° ɗaya bisa huɗu ne. A 180° rabi ne. Gudan 30° ɗaya bisa goma sha biyu ne. Gudan 120° ɗaya bisa uku ne. Juzu'in yana kwatanta kusurwa biyu, don haka ba shi da raka'a. Yana aiki ga kowane sashe na da'ira ɗaya.",
        "Baka shi ne ɓangaren lanƙwasa na gefen. Tsawonsa shi ne wannan juzu'in na kewayen da'ira. Kewaye da'ira 2πr ne, don haka baka (θ/360) × 2πr ne. Yankin sashe shi ne juzu'i ɗaya na yankin da'ira. Yankin da'ira πr² ne, don haka yankin sashe (θ/360) × πr² ne. Dabarun biyu suna kama da juna. Sai dai dukan abin da suke ɗaukar juzu'i nasa ya bambanta. π kusan 3.14 ne ga kowace da'ira.",
      ],
      taught: {
        paragraphs: [
          "Cikakken juyi digiri 360 ne. Sashe shi ne guda da radius biyu suka yanke, kuma kusurwarsa ta tsakiya tana gaya maka girman gudan. Ka raba wannan kusurwa da 360, amsar ita ce juzu'in da'irar da sashen ya ɗauka: a 60° juzu'in ɗaya bisa shida ne, a 90° ɗaya bisa huɗu, a 180° rabi. Juzu'in yana kwatanta kusurwa biyu, don haka ba shi da raka'a.",
          "Baka shi ne ɓangaren lanƙwasa na gefen, kuma tsawonsa shi ne wannan juzu'in na kewaye: baka = (θ/360) × 2πr. Yankin sashe shi ne juzu'i ɗaya na yankin da'ira: yanki = (θ/360) × πr². Dabarun biyu suna kama da juna; sai dai dukan abin da suke ɗaukar juzu'i nasa ya bambanta. π kusan 3.14 ne ga kowace da'ira.",
        ],
        keyTerms: ["sashe", "radius", "baka", "kewaye"],
        question: "Wane juzu'i na cikakkiyar da'ira ne sashe mai kusurwar tsakiya 120°?",
        choices: [
          {
            text: "1/3",
            correct: true,
            why: "Juzu'in θ ÷ 360 = 120 ÷ 360 = 1/3 ne.",
          },
          {
            text: "1/6",
            correct: false,
            why: "Wannan 60 ÷ 360 ne. Ga 120°, juzu'in 120 ÷ 360 = 1/3 ne.",
          },
          {
            text: "1/2",
            correct: false,
            why: "Wannan 180 ÷ 360 ne. Ga 120°, juzu'in 1/3 ne.",
          },
          {
            text: "1/4",
            correct: false,
            why: "Wannan 90 ÷ 360 ne. Ga 120°, juzu'in 1/3 ne.",
          },
        ],
        why: "Juzu'in θ ÷ 360 = 120 ÷ 360 = 1/3 ne.",
        rule: "Sashe yana ɗaukar θ/360 na dukan da'ira, don haka yankinsa θ/360 na πr² ne kuma bakansa θ/360 na 2πr ne.",
        formula: {
          notation:
            "juzu'i = θ/360\ntsawon baka = (θ/360) × 2πr\nyankin sashe = (θ/360) × πr²\nθ = 60°, r = 6: juzu'i 1/6, baka (1/6) × 12π = 2π, yanki (1/6) × 36π = 6π",
          meaning:
            "Juzu'in kusurwa yana ninka dukan kewaye don ba da baka, kuma yana ninka dukan yanki don ba da yankin sashe.",
          example:
            "Ga sashen 90° mai radius 8: juzu'i 1/4, baka 1/4 × 16π = 4π cm, yanki 1/4 × 64π = 16π cm².",
        },
        quickGo: {
          prompt: "Da'ira tana da radius 10 cm. Menene yankin sashen 90°?",
          choices: [
            {
              text: "25π cm²",
              correct: true,
              why: "Juzu'i 90/360 = 1/4, kuma 1/4 × π × 10² = 25π cm².",
            },
            {
              text: "100π cm²",
              correct: false,
              why: "Wannan yankin dukan da'ira ne πr². Sashen 90° ɗaya bisa huɗu ne na shi: 25π cm².",
            },
            {
              text: "50π cm²",
              correct: false,
              why: "Wannan rabin da'ira ne. Sashen 90° ɗaya bisa huɗu ne, wanda ke ba da 25π cm².",
            },
            {
              text: "5π cm²",
              correct: false,
              why: "Wannan yana amfani da r maimakon r². Yankin 1/4 × π × 100 = 25π cm² ne.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Kewaye ba ɗaya ba ne da tsawon baka",
      paragraphs: [
        "Gefen sashe yana da ɓangarori uku. Ɗaya baka ne. Sauran biyun radius ne daga tsakiya. Kowanne radius yana tafiya daga tsakiya zuwa ƙarshen baka. Don haka kewaye shi ne baka da 2r. Sashen 60° mai radius 6 cm yana da baka 2π cm. Kewayensa 2π + 12 cm ne. Ɗalibin da ya rubuta 2π cm ya auna lanƙwasa kawai. Gefunan madaidaici har yanzu ɓangare ne na nisan zagaye. Ka yi tunanin gudan pizza. Ɓawon gefen shi ne baka. Gefunan da aka yanka biyu su ne radius.",
        "Rabin da'ira gwaji ne mai kyau ga ka'idar. Kusurwarsa 180° ce, don haka juzu'insa rabi ne. Bakansa rabin kewaye ne, wato πr. Gefensa madaidaici diamita ne, wato 2r. Don haka kewayensa πr + 2r ne. Cikakkiyar da'ira ba ta da radius madaidaici a gefenta. Shi ya sa kewayenta 2πr kawai take. Ka'idar juzu'i har yanzu tana aiki a kowane hali. Abin da ke canzawa shi ne yadda ƙarshen ke rufewa.",
      ],
      taught: {
        paragraphs: [
          "Gefen sashe yana da ɓangarori uku: baka ɗaya da radius biyu daga tsakiya zuwa ƙarshen baka. Tsawon baka shi ne ɓangaren lanƙwasa kawai; kewaye shi ne baka da 2r. Sashen 60° mai radius 6 cm yana da baka (1/6) × 2π × 6 = 2π cm, don haka kewayensa 2π + 12 cm ne. Ɗalibin da ya rubuta 2π cm ya auna lanƙwasa kawai; gefunan madaidaici har yanzu ɓangare ne na nisan zagaye.",
          "Rabin da'ira gwaji ne mai kyau. Kusurwarsa 180° ce, don haka juzu'insa rabi ne; bakansa rabin kewaye ne, πr, gefensa madaidaici kuma diamita ne, 2r, wanda ke ba da kewaye πr + 2r. Cikakkiyar da'ira ba ta da radius madaidaici a gefenta, don haka kewayenta 2πr kawai take. Ka'idar juzu'i tana aiki a kowane hali; abin da ke canzawa shi ne abin da ke rufe ƙarshen.",
        ],
        keyTerms: ["kewaye", "tsawon baka", "rabin da'ira", "diamita"],
        question: "Sashe yana da radius 5 cm da tsawon baka 4 cm. Menene kewayensa?",
        choices: [
          {
            text: "14 cm",
            correct: true,
            why: "Kewaye = baka + 2r = 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "4 cm",
            correct: false,
            why: "4 cm baka ne kawai. Kewaye yana ƙara radius biyu: 4 + 5 + 5 = 14 cm.",
          },
          {
            text: "9 cm",
            correct: false,
            why: "Wannan yana ƙara radius ɗaya ga baka. Sashe yana da radius madaidaici biyu, don haka 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "10 cm",
            correct: false,
            why: "Wannan 2r ne kawai kuma ya bar baka. Kewaye = 4 + 10 = 14 cm.",
          },
        ],
        why: "Kewaye = baka + 2r = 4 + 2 × 5 = 14 cm.",
        rule: "Kewayen sashe shi ne tsawon bakansa da radius biyu, ba baka kaɗai ba.",
        formula: {
          notation:
            "kewayen sashe = baka + 2r\nbaka ga θ = 60°, r = 6: (1/6) × 12π = 2π cm\nkewaye = 2π + 12 cm ≈ 18.28 cm\nrabin da'ira: baka πr + diamita 2r\ncikakkiyar da'ira: 2πr kawai",
          meaning:
            "Radius madaidaici biyu suna rufe gudan, don haka suna cikin kewayensa. Cikakkiyar da'ira ba ta da irin waɗannan gefuna madaidaici.",
          example:
            "Sashen 90° mai radius 10 yana da baka 1/4 × 20π = 5π cm da kewaye 5π + 20 cm, yayin da yankinsa 1/4 × 100π = 25π cm² ne.",
        },
        quickGo: {
          prompt: "Sashe yana da radius 4 cm da kusurwar tsakiya 90°. Menene kewayensa?",
          choices: [
            {
              text: "2π + 8 cm",
              correct: true,
              why: "Baka = 1/4 × 8π = 2π, kuma ƙara radius biyun yana ba da 2π + 8 cm.",
            },
            {
              text: "2π cm",
              correct: false,
              why: "Wannan baka ne kawai. Kewaye kuma yana ƙunshe da radius madaidaici biyu, wanda ke ƙara 8 cm: 2π + 8 cm.",
            },
            {
              text: "8π + 8 cm",
              correct: false,
              why: "Wannan yana amfani da cikakken kewaye 8π. Bakan 90° ɗaya bisa huɗu ne, 2π, don haka kewaye = 2π + 8 cm.",
            },
            {
              text: "π + 8 cm",
              correct: false,
              why: "Wannan yana raba baka rabi: 1/4 × 8π = 2π, ba π ba. Kewaye = 2π + 8 cm.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Gwada kowane sashe da dukan da'ira",
      paragraphs: [
        "Kowace amsar sashe dole ta fi ƙanƙanta fiye da dukan da'ira. Yankinsa bai kai πr² ba. Bakansa ya fi 2πr gajarta. Hakan gaskiya ne ga kowane kusurwa da bai kai 360° ba. Yanki da ya fi πr² girma ba zai iya zama daidai ba. Baka da ya fi kewaye tsawo ba zai iya zama daidai ba. Amsar da ta yi daidai da dukan da'ira tana nufin juzu'in ya zama 1. Ka duba kusurwar da ka saka. Ɗaya bisa shida na 36π 6π ne. Wannan ya yi ƙasa da 36π sosai, don haka ya wuce gwajin. Gudan 300° babba ne, amma yankinsa har yanzu bai kai πr² ba.",
        "Raka'a suna bin lissafi. Yanki yana ninka tsawon biyu, don haka yana amfani da raka'a murabba'i. Tsawon baka da kewaye tsawon ne, don haka suna amfani da raka'ar radius. Radius na 6 cm yana ba da yanki a cm². Yana ba da baka da kewaye a cm. Ka kula da raka'a sa'ad da kake duba amsa. Yankin sashe a cm yana nufin an yi amfani da 2πr bisa kuskure. Idan tambaya ta nemi cm², tana son yanki, ba baka ba. Ka daidaita raka'ar da ke cikin tambaya da raka'ar da ke cikin amsarka.",
      ],
      taught: {
        paragraphs: [
          "Kowace amsar sashe dole ta fi ƙanƙanta fiye da dukan da'ira: yankinsa bai kai πr² ba kuma bakansa bai kai 2πr ba. Ɗaya bisa shida na 36π 6π ne, wanda ya yi ƙasa da 36π sosai, don haka ya wuce gwajin; gudan 300° babba ne, amma yankinsa har yanzu bai kai πr² ba. Amsar da ta yi daidai da dukan da'ira tana nufin juzu'in ya zama 1, don haka ka duba kusurwar da ka saka.",
          "Raka'a suna bin lissafi. Yanki yana ninka tsawon biyu, don haka yana amfani da raka'a murabba'i; tsawon baka da kewaye tsawon ne, don haka suna amfani da raka'ar radius. Radius na 6 cm yana ba da yanki a cm² da baka da kewaye a cm. Idan tambaya ta nemi cm², tana son yanki, ba baka ba. Ka daidaita raka'ar da ke cikin tambaya da raka'ar da ke cikin amsarka.",
        ],
        keyTerms: ["raka'a murabba'i", "juzu'i", "radius"],
        question:
          "Ɗalibi ya sami yankin sashe a matsayin 2π cm ga da'ira mai radius 6 cm. Menene kuskuren da ya fi yiwuwa?",
        choices: [
          {
            text: "Ya yi amfani da 2πr, kewaye, maimakon πr².",
            correct: true,
            why: "Yanki yana buƙatar cm², don haka sakamako a cm yana nuna an yi amfani da dabarar tsawon 2πr maimakon πr².",
          },
          {
            text: "Ya yi amfani da juzu'in kusurwa mara daidai.",
            correct: false,
            why: "Juzu'i mara daidai zai canza lambar amma ba raka'a ba. cm (ba cm² ba) yana nuna an yi amfani da dabarar tsawon, 2πr, maimakon πr².",
          },
          {
            text: "Ya manta ya ƙara radius biyu.",
            correct: false,
            why: "Ƙara radius biyu na kewaye ne, ba yanki ba. Raka'ar cm tana nuna kuskuren: an yi amfani da kewaye 2πr maimakon πr².",
          },
          {
            text: "Ya ninka radius murabba'i sau biyu.",
            correct: false,
            why: "Ninka murabba'i sau biyu zai riƙe raka'a murabba'i, ba cm ba. Raka'ar cm tana nuna an yi amfani da dabarar tsawon, 2πr.",
          },
        ],
        why:
          "Yanki dole ya kasance a cm² kuma ya yi amfani da πr²; sakamako a cm daga 2πr tsawon baka ne.",
        rule:
          "Ka tabbatar yankin sashe bai kai πr² ba, bakansa bai kai 2πr ba, kuma raka'ar amsar ta dace da yanki (raka'a murabba'i) ko tsawon.",
        formula: {
          notation:
            "gwaji: yankin sashe < πr², baka < 2πr\nr = 6, θ = 60°: baka 2π cm, yanki 6π cm²\nraka'ar yanki: cm²\nraka'ar baka da kewaye: cm\nyankin sashen 300° = (5/6)πr² < πr²",
          meaning:
            "Sashe koyaushe ɓangare ne na da'irarsa, don haka duka yankinsa da bakansa dole su fi ƙanƙanta fiye da dukan. Raka'a suna nuna ko amsa yanki ne ko tsawon.",
          example:
            "Ga r = 6 da θ = 60°, dukan yankin 36π cm² ne kuma yankin sashe 6π cm² ne, ɗaya bisa shida na shi. Baka 2π cm ne, ɗaya bisa shida na kewayen 12π cm.",
        },
        quickGo: {
          prompt:
            "Sashe yana da radius 8 cm da kusurwa 45°. Wanne ne daidai yankin sashe tare da raka'a?",
          choices: [
            {
              text: "8π cm²",
              correct: true,
              why: "(45/360) × π × 8² = 1/8 × 64π = 8π cm².",
            },
            {
              text: "2π cm²",
              correct: false,
              why: "2π tsawon baka ne, a cm, ba yanki ba. Yanki = 1/8 × 64π = 8π cm².",
            },
            {
              text: "8π cm",
              correct: false,
              why: "Wannan yana da raka'ar tsawon, amma yanki yana buƙatar raka'a murabba'i. Lambar 8π daidai ce ga yankin: 8π cm².",
            },
            {
              text: "64π cm²",
              correct: false,
              why: "Wannan yankin dukan da'ira ne. Sashen 45° ɗaya bisa takwas ne: 8π cm².",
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
      kind: "maths.expression",
      body:
        "r shi ne radius a cm; θ shi ne kusurwar sashe a digiri; π shi ne pi, rabon da'ira maras raka'a. Wannan dabarar tana nufin θ/360 na πr² (r murabba'i, r × r) ga yanki da 2πr ga tsawon baka.",
      notation:
        "Yankin sashe = (θ/360) × πr²\nTsawon baka = (θ/360) × 2πr",
      caption:
        "A nan θ = 60° kuma r = 6. Juzu'in ɗaya bisa shida ne. Yankin 6π cm² ne. Baka 2π cm ne. Kowanne ɗaya bisa shida ne na cikakken ma'auni.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r shi ne radius a cm; θ shi ne kusurwar sashe a digiri; π shi ne pi, rabon da'ira maras raka'a. Dabarar tana cewa kewaye yana ƙara baka (θ/360 × 2πr) ga radius biyu.",
      notation:
        "Kewayen sashe = tsawon baka + 2r = (θ/360) × 2πr + 2r",
      caption:
        "Sashen 60° mai radius 6 yana da kewaye 2π + 12 cm. 12 ɗin ya fito daga gefunan madaidaici biyu. Bai fito daga baka ba.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "Kusurwar sashe juzu'i ne na cikakken juyi. Wannan juzu'in yana nuna alaƙar kusurwa da tsawon da yanki.",
      notation: "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      caption:
        "Juzu'in ba shi da raka'a. Yana ninka tsawon ko yankin cikakkiyar da'ira ba tare da canza darajarsa ba. Shi ya sa ra'ayi ɗaya ke rufe dabarun biyu.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Nemo yankin sashe mai radius 6 cm da kusurwar tsakiya 60°. Ba da amsar cikin π.",
      steps: [
        {
          move: "Rubuta juzu'in: 60/360 = 1/6.",
          why: "Kusurwar ɗaya bisa shida ce na cikakken juyi. Don haka yankin ɗaya bisa shida ne na yankin da'ira.",
        },
        {
          move: "Lissafa yankin dukan da'ira: π × 6² = 36π cm².",
          why: "Ana ninka radius murabba'i, ba sau biyu ba. Dukan yankin shi ne abin da juzu'in ke ragewa.",
        },
        {
          move: "Ninka: (1/6) × 36π = 6π cm².",
          why: "Amsar ta fi 36π ƙanƙanta, kamar yadda sashe dole ya kasance. Raka'ar santimita murabba'i ce, domin yanki ne.",
        },
      ],
      answer: "6π cm², kusan 18.85 cm².",
    },
    {
      id: "w2",
      prompt: "Nemo kewayen sashen ɗaya. Radius ɗinsa 6 cm ne kuma kusurwarsa 60° ce.",
      steps: [
        {
          move: "Nemo tsawon baka: (1/6) × 2π × 6 = 2π cm.",
          why: "Baka juzu'i ɗaya ne na kewaye. Kewaye 12π ne, don haka ɗaya bisa shida 2π ne.",
        },
        {
          move: "Ƙara radius biyu: 2π + 6 + 6.",
          why: "Gefen yana ƙunshe da gefunan madaidaici biyu daga tsakiya. Ba ɓangaren lanƙwasa kaɗai ba ne.",
        },
        {
          move: "Kewaye 12 + 2π cm ne. Wannan kusan 18.28 cm ne.",
          why: "Gefunan madaidaici suna ba da 12 cm. Baka yana ba da kusan 6.28 cm. Jimillar ta fi kowane ɓangare girma.",
        },
      ],
      answer: "12 + 2π cm, kusan 18.28 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Yankin sashe (θ/360) × 2πr ne.",
      whyItFails:
        "2πr kewaye ne. Wannan tsawon ne. Juzu'in tsawon har yanzu tsawon ne, ba yanki ba. Yanki yana buƙatar maɓallan tsawon biyu. Don haka dabarar yanki tana amfani da πr². Dabarun biyu suna kama da juna domin duka suna amfani da juzu'i ɗaya. Dukan abin da suke ɗaukar juzu'i ya bambanta.",
      correction:
        "Ka yanke shawara abin da tambaya take nema. Tana neman nisa a gefen zagaye ko saman ciki. Yi amfani da 2πr ga baka da πr² ga yanki. Sannan ka saka raka'a daidai.",
      contrast: {
        wrong: "Yankin sashe = (60/360) × 2π × 6 = 2π cm",
        right: "Yankin sashe = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "Kewayen sashe shi ne tsawon bakansa kawai.",
      whyItFails:
        "Baka ɓangaren lanƙwasa na gefen ne kawai. Sashe kuma yana da radius madaidaici biyu. Suna tafiya daga tsakiya zuwa ƙarshen baka. Bayar da baka shi kaɗai yana rage nisan zagayen siffar.",
      correction:
        "Ƙara baka ga 2r. Sashen 60° mai radius 6 yana da kewaye 2π + 12 cm. Ba 2π cm ba ne.",
      contrast: {
        wrong: "Kewaye = 2π cm",
        right: "Kewaye = 2π + 12 cm",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Sashe yana da radius 4 cm da kusurwa 90°. Nemo yankinsa.",
      hint: "Ɗaya bisa huɗu na yankin da'ira, πr².",
      answer: "Ɗaya bisa huɗu na 16π 4π cm² ne.",
      feedback: {
        correct: "Ka yi amfani da juzu'in ɗaya bisa huɗu da dabarar yanki.",
        incorrect:
          "90° ɗaya bisa huɗu ne na 360°, kuma dukan yankin 16π ne. Yankin sashe 4π cm² ne.",
      },
    },
    {
      id: "p2",
      prompt: "Sashe yana da radius 10 cm da kusurwa 36°. Nemo tsawon bakansa.",
      hint: "36° ɗaya bisa goma ne na cikakken juyi; kewaye 20π ne.",
      answer: "Ɗaya bisa goma na 20π 2π cm ne.",
      feedback: {
        correct: "Ka yi amfani da juzu'in ga kewaye maimakon yanki.",
        incorrect: "Kewaye 2π × 10 = 20π ne. Ɗaya bisa goma na hakan 2π cm ne, tsawon ne.",
      },
    },
    {
      id: "p3",
      prompt: "Sashe yana da radius 5 cm da kusurwa 180°. Menene kewayensa?",
      hint: "Gefen rabin da'ira shi ne baka da diamita.",
      answer: "Baka = 5π cm; kewaye = 5π + 10 cm.",
      feedback: {
        correct: "Ka ƙara diamita, wato radius biyun da suka haɗu.",
        incorrect:
          "Baka rabin kewaye ne, 5π. Gefen madaidaici diamita ne, 10 cm, don haka kewaye 5π + 10 cm ne.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Nemo yankin sashe mai radius 6 cm. Kusurwarsa 60° ce. Ba da amsar cikin π.",
      modelAnswer: "6π",
      marking: [
        "Yana amfani da juzu'in 60/360 = 1/6.",
        "Yana ninka da πr² = 36π ya sami 6π.",
      ],
      check: {
        accepted: ["6π", "6 pi", "6π cm²", "6 pi cm²"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Nemo tsawon baka na sashen ɗaya. Radius ɗinsa 6 cm ne kuma kusurwarsa 60° ce. Ba da amsar cikin π.",
      modelAnswer: "2π",
      marking: [
        "Yana amfani da juzu'i ɗaya 1/6 a kan kewaye.",
        "Yana ninka 1/6 da 12π ya sami 2π.",
      ],
      check: {
        accepted: ["2π", "2 pi", "2π cm", "2 pi cm"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Faɗi dalilin da ya sa juzu'in θ/360 yake aiki ga yanki da tsawon baka. Faɗi dalilin da ya sa kewayen sashe ba tsawon bakansa kawai ba.",
      modelAnswer:
        "Sashe shi ne ɓangaren da'irar da kusurwa θ ke sharewa. Don haka θ/360 ne na dukan da'ira. Wannan juzu'in yana aiki ga yankin πr². Yana kuma aiki ga kewaye 2πr. Duka biyu kaddarori ne na dukan abu ɗaya. Baka ɓangaren lanƙwasa na gefen ne kawai. Kewaye kuma yana ƙunshe da radius biyu. Suna tafiya daga tsakiya zuwa ƙarshen baka. Don haka kewaye shi ne baka da 2r.",
      marking: [
        "Ya bayyana sashe a matsayin juzu'i ɗaya na dukan da'ira a duka ma'aunan biyu.",
        "Ya ambaci πr² da 2πr a matsayin dukan abubuwan biyu da juzu'in yake ninkawa.",
        "Ya bambanta baka da radius madaidaici biyu a cikin kewaye.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Wata hanyar gudu tana da sassa madaidaici biyu na 80 m da ƙarshen rabin da'ira biyu masu radius 30 m. Ka lissafa jimillar tsawon zagaye ɗaya. Ka nemo yankin da ke ciki. Ka faɗi waɗanne sassa ke amfani da dabarun da'ira waɗanne kuma ba sa.",
      whyItTransfers:
        "Darasin yana magana da sashe ɗaya kawai. Hanyar tana haɗa sassa madaidaici da lanƙwasa kuma tana neman gefe da yanki duka, don haka ɗalibi dole ya rarraba siffar kuma ya guji amfani da dabarar sashe ga murabba'in.",
      answer:
        "Rabbin da'ira biyun suna yin da'ira ɗaya cikakkiya mai radius 30: kewaye 60π m, yanki 900π m². Sassan madaidaici biyu suna ƙara 160 m ga gefen. Murabba'i mai tsawo da ke tsakaninsu 80 m da 60 m ne, yankinsa 4800 m². Jimillar zagaye = 160 + 60π m; jimillar yanki = 4800 + 900π m².",
      marking: [
        "Ya haɗa rabin da'ira biyun zuwa da'ira ɗaya kuma ya yi amfani da kewaye da yanki daidai.",
        "Ya ƙara sassan madaidaici biyu ga gefen.",
        "Ya raba yankin murabba'i da yankin da'ira.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Wane juzu'i na da'ira ne sashen 90°?",
      answer: "Ɗaya bisa huɗu, domin 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Menene dabarar tsawon baka ga sashe?",
      answer: "(θ/360) × 2πr, juzu'i ɗaya na kewaye.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Wane ɓangarori biyu ne ke yin kewayen sashe?",
      answer: "Baka da radius biyu, don haka kewaye = baka + 2r.",
      when: "month-later",
    },
  ],
  summary: [
    "Za ka iya amfani da θ/360 don nemo juzu'in da'irar da sashe ya ɗauka?",
    "Za ka iya lissafa tsawon baka da θ/360 × 2πr da yankin sashe da θ/360 × πr²?",
    "Za ka iya nemo kewayen sashe ta ƙara bakansa ga radius biyu?",
    "Za ka iya gwada amsar sashe da dukan da'ira kuma ka yi amfani da raka'a daidai?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kowace magana, jadawali da bin diddigin ana faɗin su cikin kalmomi kuma, don haka mai karatu da ba zai iya ganin tsarin ba har yanzu yana jin abin da kowane ɓangare yake wakilta.",
    },
    {
      need: "motor",
      alternative:
        "Ana rubuta amsoshi a filaye na yau da kullum ko a zaɓa su da maɓallan da aka saba; ba a buƙatar ja, zana ko motsa mai nuni cikin ƙayyadadden lokaci.",
    },
    {
      need: "dyslexia",
      alternative:
        "An raba aikin zuwa gajerun layuka masu suna, kuma ana bayyana sabon kalma a inda ta fara bayyana maimakon a wani ƙamus daban.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Bayani, misalai, ayyukan horo, jarrabawa, aikin canja wuri da tambayoyin tunawa na asali ne na OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar darasin a kan abin da aka wallafa na lissafin GCSE, lissafin siffa da ma'auni: baka, sashe da da'ira.",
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

export const HAUSA_TITLE = "Baka, sashe da da'ira";
