import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored sound-acoustics lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "sound-acoustics",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference:
      "Fizikia ya GCSE, mawimbi: sauti, mwangwi, marudio na mwitikio",
    level: "Hatua muhimu 4",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya fizikia ya GCSE yaliyochapishwa kuhusu mawimbi ya sauti na mwangwi. Mifano ya mwangwi na bomba ni ya asili.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Eleza kwamba sauti ni wimbi la longitudinali na inahitaji kati.",
      evidence:
        "Mwanafunzi anaeleza kwamba chembe hutetemeka sambamba na mwelekeo wa mwendo, na kwamba pasipo chembe hakuna sauti.",
    },
    {
      statement:
        "Tumia uhusiano wa mwangwi kupata umbali kutoka kwa muda uliopimwa.",
      evidence:
        "Kwa ucheleweshaji wa mwangwi wa 0.6 s na mwendo wa 340 m/s, mwanafunzi anagawanya kwa mbili na kupata ukuta uko mita 102 mbali.",
    },
    {
      statement:
        "Tumia v = fλ kuhusisha mwendo, marudio na urefu wa wimbi la sauti.",
      evidence:
        "Kwa sauti ya 170 Hz inayosafiri kwa 340 m/s, mwanafunzi anapata urefu wa wimbi wa 2 m.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question:
          "Kuna tofauti gani kati ya wimbi la transverse na wimbi la longitudinali?",
        answer:
          "Katika wimbi la transverse, mtetemo ni kwenye pembe mstatili na mwelekeo wa mwendo. Katika wimbi la longitudinali, mtetemo ni kando ya mwelekeo wa mwendo.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "Marudio ya wimbi hupima nini?",
        answer: "Idadi ya mitetemo kamili kwa sekunde, kwa hertz.",
        targets: ["waves-basics"],
      },
    ],
  },

  introduction: {
    hook:
      "Kengele inayolia ndani ya chupa ya kioo hupungua sauti kadri hewa inavyotolewa. Kengele bado inatetemeka, lakini hakuna kitu cha kupeleka mtetemo hadi sikioni mwako. Sauti ni wimbi la shinikizo ndani ya kati, si kitu kinachosafiri chenyewe. Hewani husafiri kwa takriban 340 m/s. Mwangwi kutoka ukuta ulio mita 100 mbali hurudi baada ya takriban nusu sekunde.",
    why:
      "Sauti ni mada ya mawimbi ambapo kati ni muhimu zaidi. Marudio huamua sauti ni ya juu au ya chini, ukubwa wa mtetemo huamua ukubwa wa sauti, na kati huamua mwendo. Mwangwi hugeuza mwendo huo kuwa kipimo cha umbali. Mawimbi yaliyosimama katika mabomba na nyuzi hufafanua noti za muziki. Somo hili huunganisha picha ya chembe na vipimo.",
  },

  explanation: [
    {
      heading: "Sauti ni wimbi la shinikizo la longitudinali",
      paragraphs: [
        "Chanzo kinachotetemeka husukuma na kuvuta hewa iliyokizunguka. Chembe za hewa husonga mbele na nyuma kando ya mstari ule ule ambao sauti husafiri. Wanasayansi huita hii wimbi la longitudinali. Chembe zinazosonga hukusanyika pamoja sehemu nyingine na kutawanyika sehemu nyingine. Sehemu zilizokusanyika huitwa migandamizo. Sehemu zilizotawanyika huitwa mipanuko. Chembe hazisafiri kutoka kwenye kengele hadi sikioni mwako. Badala yake, hupitisha msukumo kwa majirani zao. Ndiyo sababu sauti huvuka chumba bila hewa kufika sikioni mwako.",
        "Sauti inahitaji nyenzo ya kusafiria. Nyenzo hiyo huitwa kati. Katika ombwe hakuna chembe za kukandamiza. Kwa hiyo kengele iliyo ndani ya chupa tupu haitoi sauti kabisa. Kengele bado inatetemeka, lakini hakuna kitu cha kupeleka mtetemo mbali. Mwanga unaweza kuvuka ombwe, ndiyo sababu filamu huonyesha milipuko isiyo na sauti angani. Kielelezo hiki rahisi hudhani hewa ni mfululizo na mabadiliko ya shinikizo ni madogo. Gesi nyembamba sana au sauti kubwa sana ingehitaji kielelezo cha makini zaidi.",
      ],
      taught: {
        paragraphs: [
          "Chanzo kinachotetemeka husukuma na kuvuta hewa iliyokizunguka. Chembe za hewa husonga mbele na nyuma kando ya mstari ule ule ambao sauti husafiri. Wanasayansi huita hii wimbi la longitudinali.",
          "Chembe zinazosonga hukusanyika pamoja sehemu nyingine na kutawanyika sehemu nyingine. Sehemu zilizokusanyika huitwa migandamizo. Sehemu zilizotawanyika huitwa mipanuko.",
          "Chembe hazisafiri kutoka kwenye kengele hadi sikioni mwako. Badala yake, hupitisha msukumo kwa majirani zao. Ndiyo sababu sauti huvuka chumba bila hewa kufika sikioni mwako.",
          "Sauti inahitaji nyenzo ya kusafiria. Nyenzo hiyo huitwa kati. Katika ombwe hakuna chembe za kukandamiza. Kwa hiyo kengele iliyo ndani ya chupa tupu haitoi sauti kabisa.",
          "Kengele bado inatetemeka, lakini hakuna kitu cha kupeleka mtetemo mbali. Mwanga unaweza kuvuka ombwe, ndiyo sababu filamu huonyesha milipuko isiyo na sauti angani. Kielelezo hiki rahisi hudhani hewa ni mfululizo na mabadiliko ya shinikizo ni madogo. Gesi nyembamba sana au sauti kubwa sana ingehitaji kielelezo cha makini zaidi.",
        ],
        keyTerms: ["wimbi la longitudinali", "migandamizo", "mipanuko", "kati"],
        question: "Kwa nini sauti haiwezi kusafiri kupitia ombwe?",
        choices: [
          {
            text: "Hakuna chembe za kupeleka mtetemo",
            correct: true,
            why: "Sauti ni wimbi la kimakanika; ombwe halina kati ya kukandamiza na kupitisha usumbufu.",
          },
          {
            text: "Kwa sababu sauti si wimbi",
            correct: false,
            why: "Sauti ni wimbi la shinikizo la longitudinali.",
          },
          {
            text: "Kwa sababu mwanga husafiri kwa kasi zaidi",
            correct: false,
            why: "Mwendo wa mwanga hauhusiki; sauti inahitaji kati bila kujali.",
          },
          {
            text: "Kwa sababu ombwe ni baridi sana",
            correct: false,
            why: "Sababu si joto; sababu ni kutokuwepo kwa chembe.",
          },
        ],
        why: "Sauti inahitaji kati kwa sababu husafirishwa na mitetemo ya chembe.",
        rule:
          "Sauti ni wimbi la shinikizo la longitudinali na inahitaji kati ya kusafiria.",
        quickGo: {
          prompt:
            "Katika wimbi la sauti hewani, chembe za hewa husonga vipi?",
          choices: [
            {
              text: "Mbele na nyuma kando ya mwelekeo wa mwendo",
              correct: true,
              why: "Sauti ni longitudinali, kwa hiyo chembe hutetemeka kando ya mstari wa wimbi.",
            },
            {
              text: "Juu na chini kivuka na mwelekeo wa mwendo",
              correct: false,
              why: "Hiyo inaeleza wimbi la transverse, si sauti hewani.",
            },
            {
              text: "Kutoka chanzo hadi sikioni mwako",
              correct: false,
              why: "Chembe hupitisha msukumo; hazisafiri umbali wote.",
            },
            {
              text: "Hazisongi kabisa",
              correct: false,
              why: "Chembe hutetemeka kuzunguka nafasi zao za mapumziko.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading:
        "Marudio huamua sauti ni ya juu au ya chini; ukubwa wa mtetemo huamua ukubwa wa sauti",
      paragraphs: [
        "Marudio ni idadi ya mara hewa inatetemeka kila sekunde. Tunayapima kwa hertz, yaani mara kwa sekunde. Marudio makubwa husikika kama sauti ya juu. Marudio madogo husikika kama sauti ya chini. Kwa hivyo marudio husababisha sauti ya juu au ya chini. Watu wengi husikia kuanzia takriban 20 Hz hadi 20 kHz. Kilele cha kiwango hicho hupungua kadri watu wanavyozidi kuzeeka. Infrasauti iko chini ya kiwango tunachoweza kusikia. Altrasauti iko juu yake. Zote mbili ni mawimbi ya sauti, na zote mbili zinaweza kupimwa.",
        "Ukubwa wa mtetemo ni kiasi cha mabadiliko ya shinikizo. Mtetemo mkubwa husikika kama sauti kubwa. Ukubwa wa sauti hupimwa kwa desibeli, kwa kipimo kinachokua haraka. Ongezeko dogo la desibeli linaweza kumaanisha ongezeko kubwa la nishati. Kuongeza ukubwa wa mtetemo mara mbili hakuongezi kipimo cha desibeli mara mbili. Kati na joto lake huamua mwendo wa sauti. Hewani kwenye joto la kawaida, sauti husafiri kwa takriban 340 m/s. Sauti husafiri kwa kasi zaidi majini na kasi zaidi bado chumani.",
      ],
      taught: {
        paragraphs: [
          "Marudio ni idadi ya mara hewa inatetemeka kila sekunde. Tunayapima kwa hertz, yaani mara kwa sekunde. Marudio makubwa husikika kama sauti ya juu. Marudio madogo husikika kama sauti ya chini. Kwa hivyo marudio husababisha sauti ya juu au ya chini.",
          "Watu wengi husikia kuanzia takriban 20 Hz hadi 20 kHz. Kilele cha kiwango hicho hupungua kadri watu wanavyozidi kuzeeka. Infrasauti iko chini ya kiwango tunachoweza kusikia. Altrasauti iko juu yake. Zote mbili ni mawimbi ya sauti, na zote mbili zinaweza kupimwa.",
          "Ukubwa wa mtetemo ni kiasi cha mabadiliko ya shinikizo. Mtetemo mkubwa husikika kama sauti kubwa. Ukubwa wa sauti hupimwa kwa desibeli, kwa kipimo kinachokua haraka. Ongezeko dogo la desibeli linaweza kumaanisha ongezeko kubwa la nishati. Kuongeza ukubwa wa mtetemo mara mbili hakuongezi kipimo cha desibeli mara mbili.",
          "Kati na joto lake huamua mwendo wa sauti. Hewani kwenye joto la kawaida, sauti husafiri kwa takriban 340 m/s. Sauti husafiri kwa kasi zaidi majini na kasi zaidi bado chumani.",
        ],
        keyTerms: [
          "marudio",
          "sauti ya juu au ya chini",
          "ukubwa wa mtetemo",
          "ukubwa wa sauti",
          "desibeli",
        ],
        question:
          "Sauti inakuwa kubwa lakini sauti yake ya juu au ya chini haibadiliki. Nini kimebadilika?",
        choices: [
          {
            text: "Ukubwa wa mtetemo umeongezeka",
            correct: true,
            why: "Ukubwa wa sauti huamuliwa na ukubwa wa mtetemo, kwa hiyo sauti kubwa ina mtetemo mkubwa.",
          },
          {
            text: "Marudio yameongezeka",
            correct: false,
            why: "Marudio huamua sauti ni ya juu au ya chini. Hiyo haikubadilika, kwa hiyo marudio hayakubadilika.",
          },
          {
            text: "Mwendo wa sauti umeongezeka",
            correct: false,
            why: "Kati huamua mwendo, si ukubwa wa sauti.",
          },
          {
            text: "Urefu wa wimbi umeongezeka mara mbili",
            correct: false,
            why: "Mabadiliko ya ukubwa wa sauti ni mabadiliko ya mtetemo, si ya urefu wa wimbi.",
          },
        ],
        why:
          "Ukubwa wa sauti huamuliwa na ukubwa wa mtetemo, na sauti ya juu au ya chini huamuliwa na marudio.",
        rule:
          "Marudio huamua sauti ni ya juu au ya chini, ukubwa wa mtetemo huamua ukubwa wa sauti, na kati huamua mwendo.",
        quickGo: {
          prompt:
            "Wimbi la sauti lina marudio 170 Hz na husafiri kwa 340 m/s. Urefu wake wa wimbi ni upi?",
          choices: [
            {
              text: "2 m",
              correct: true,
              why: "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m.",
            },
            {
              text: "170 m",
              correct: false,
              why: "Gawanya mwendo kwa marudio, usiache marudio kama jibu.",
            },
            {
              text: "340 m",
              correct: false,
              why: "Huo ni mwendo, si urefu wa wimbi.",
            },
            {
              text: "0.5 m",
              correct: false,
              why: "Hiyo inagawanya marudio kwa mwendo, kinyume cha sahihi.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Mwangwi na mawimbi yaliyosimama",
      paragraphs: [
        "Mwangwi ni uakisi wa sauti kutoka kwenye uso mgumu. Sauti husafiri hadi ukutani na kurudi tena. Ikiwa mwendo wa kwenda na kurudi huchukua t sekunde, njia yote ni vt mita. Ukuta uko nusu ya umbali huo, kwa hiyo d = vt/2. Makofi yanayorudi baada ya 0.6 s yamesafiri mita 204. Ukuta uko mita 102 mbali. Kusahau kizidishi cha mbili ndilo kosa la kawaida. Hilo huongeza jibu mara mbili na kuweka ukuta mbali mno.",
        "Sauti huakisiwa kwenye miisho ya bomba au uzi. Mawimbi yaliyoakisiwa yanaweza kujumlishwa na kutengeneza wimbi lililosimama. Wimbi lililosimama lina sehemu zinazobaki tuli, zinazoitwa nodi. Pia lina sehemu zinazotetemeka zaidi, zinazoitwa antinodi. Bomba lililo wazi pande zote mbili huchukua nusu ya urefu wa wimbi kwenye noti yake ya chini kabisa. Kwa hiyo urefu wa wimbi ni mara mbili ya urefu wa bomba, na f = v/(2L). Bomba lililofungwa upande mmoja huchukua robo ya urefu wa wimbi badala yake. Ala halisi za muziki si mabomba rahisi. Umbo lao na mwisho wazi huhamisha noti kidogo.",
      ],
      taught: {
        paragraphs: [
          "Mwangwi ni uakisi wa sauti kutoka kwenye uso mgumu. Sauti husafiri hadi ukutani na kurudi tena. Ikiwa mwendo wa kwenda na kurudi huchukua t sekunde, njia yote ni vt mita. Ukuta uko nusu ya umbali huo, kwa hiyo d = vt/2.",
          "Makofi yanayorudi baada ya 0.6 s yamesafiri mita 204. Ukuta uko mita 102 mbali. Kusahau kizidishi cha mbili ndilo kosa la kawaida. Hilo huongeza jibu mara mbili na kuweka ukuta mbali mno.",
          "Sauti huakisiwa kwenye miisho ya bomba au uzi. Mawimbi yaliyoakisiwa yanaweza kujumlishwa na kutengeneza wimbi lililosimama. Wimbi lililosimama lina sehemu zinazobaki tuli, zinazoitwa nodi. Pia lina sehemu zinazotetemeka zaidi, zinazoitwa antinodi.",
          "Bomba lililo wazi pande zote mbili huchukua nusu ya urefu wa wimbi kwenye noti yake ya chini kabisa. Kwa hiyo urefu wa wimbi ni mara mbili ya urefu wa bomba, na f = v/(2L). Bomba lililofungwa upande mmoja huchukua robo ya urefu wa wimbi badala yake. Ala halisi za muziki si mabomba rahisi. Umbo lao na mwisho wazi huhamisha noti kidogo.",
        ],
        keyTerms: ["mwangwi", "wimbi lililosimama", "nodi", "antinodi"],
        question:
          "Mwangwi hurudi baada ya 0.4 s. Ikiwa sauti husafiri kwa 340 m/s, kiakisi kiko umbali gani?",
        choices: [
          {
            text: "68 m",
            correct: true,
            why: "d = v t / 2 = 340 × 0.4 / 2 = 68 m.",
          },
          {
            text: "136 m",
            correct: false,
            why: "Huo ni umbali wa kwenda na kurudi. Kiakisi kiko nusu ya hapo.",
          },
          {
            text: "340 m",
            correct: false,
            why: "Zidisha mwendo kwa muda kisha ugawanye kwa mbili.",
          },
          {
            text: "34 m",
            correct: false,
            why: "Hiyo inagawanya kwa 4 badala ya 2.",
          },
        ],
        why:
          "Muda wa mwangwi ni wa kwenda na kurudi, kwa hiyo umbali wa upande mmoja ni nusu ya njia yote.",
        rule:
          "Umbali wa mwangwi ni d = vt/2 kwa sababu sauti husafiri hadi kiakisi na kurudi.",
        quickGo: {
          prompt:
            "Sauti ina marudio 500 Hz na urefu wa wimbi 0.68 m. Mwendo wake ni upi?",
          choices: [
            {
              text: "340 m/s",
              correct: true,
              why: "v = f λ = 500 Hz × 0.68 m = 340 m/s.",
            },
            {
              text: "500 m/s",
              correct: false,
              why: "Zidisha marudio kwa urefu wa wimbi; usiache marudio kama mwendo.",
            },
            {
              text: "0.68 m/s",
              correct: false,
              why: "Huo ni urefu wa wimbi, si mwendo.",
            },
            {
              text: "735 m/s",
              correct: false,
              why: "Gawanya marudio kwa urefu wa wimbi, usizidishe.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "d = vt/2",
          meaning:
            "d ni umbali wa mwangwi wa upande mmoja kwa mita, v ni mwendo wa sauti kwa mita kwa sekunde, na t ni muda wa kwenda na kurudi kwa sekunde.",
          example:
            "Kwa 340 m/s na mwendo wa kwenda na kurudi wa 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "d ni umbali wa mwangwi kwa mita; v ni mwendo wa sauti kwa mita kwa sekunde; t ni muda wa kwenda na kurudi kwa sekunde. Fomula d = vt/2 inasema umbali ni mwendo mara muda wote, ukigawanywa kwa mbili.",
      notation: "d = vt/2",
      caption:
        "Kwa 340 m/s na mwendo wa kwenda na kurudi wa 0.6 s, umbali wote ni mita 204, kwa hiyo kiakisi kiko mita 102 mbali.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "v ni mwendo wa wimbi kwa mita kwa sekunde; f ni marudio kwa hertz; λ ni urefu wa wimbi kwa mita. Fomula inasema mwendo ni marudio mara urefu wa wimbi kwa wimbi lolote, pamoja na sauti.",
      notation: "v = fλ",
      caption:
        "Sauti ya 170 Hz kwa 340 m/s ina urefu wa wimbi wa 2 m. Kuongeza marudio mara mbili hupunguza urefu wa wimbi kwa nusu ikiwa mwendo haujabadilika.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "v ni mwendo kwa mita kwa sekunde; f ni marudio kwa hertz; λ na d ni urefu wa wimbi na umbali kwa mita; t na s ni muda na sekunde; m ni mita. Fomula inaonyesha vitengo vyake.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Hertz humaanisha kwa sekunde. Kuzidisha hertz kwa mita hutoa mita kwa sekunde, kwa hiyo vitengo vya mlinganyo wa wimbi vinaoana.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Makofi hurudi kama mwangwi baada ya 0.6 s. Ikiwa sauti husafiri kwa 340 m/s, ukuta uko umbali gani?",
      steps: [
        {
          move:
            "Tumia umbali = mwendo × muda kwa mwendo wa kwenda na kurudi: 340 m/s × 0.6 s = 204 m.",
          why:
            "Sauti husafiri hadi ukutani na kurudi katika muda uliopimwa, kwa hiyo njia yote ni mwendo mara muda.",
        },
        {
          move: "Gawanya umbali wote kwa mbili: 204 m / 2 = 102 m.",
          why:
            "Ukuta uko mahali sauti inapogeuka, kwa hiyo umbali wa upande mmoja ni nusu ya njia yote.",
        },
        {
          move: "Ukuta uko mita 102 mbali.",
          why:
            "Jibu ni umbali, kwa hiyo liko kwa mita. Muda uliopimwa ulikuwa wa kwenda na kurudi, si wa upande mmoja.",
        },
      ],
      answer: "Ukuta uko mita 102 mbali.",
    },
    {
      id: "w2",
      prompt:
        "Wimbi la sauti lina marudio 170 Hz na husafiri kwa 340 m/s. Kokotoa urefu wake wa wimbi.",
      steps: [
        {
          move: "Panga upya v = fλ kuwa λ = v/f.",
          why:
            "Urefu wa wimbi ndicho kiasi kisichojulikana. Kugawanya mwendo kwa marudio hukitenga.",
        },
        {
          move: "Weka λ = 340 m/s / 170 Hz.",
          why:
            "Hertz ni kwa sekunde, kwa hiyo mita kwa sekunde ikigawanywa kwa kwa sekunde hubaki mita.",
        },
        {
          move: "λ = 2 m.",
          why:
            "Urefu wa wimbi ni umbali kati ya migandamizo mfululizo. Marudio madogo yangeleta urefu mkubwa wa wimbi kwa mwendo ule ule.",
        },
      ],
      answer: "Urefu wa wimbi ni 2 m.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Sauti inaweza kusafiri kupitia ombwe kwa sababu ni wimbi.",
      whyItFails:
        "Sauti ni wimbi la kimakanika linalosafirishwa na mwingiliano wa chembe. Ombwe hauna chembe za kukandamiza, kwa hiyo hakuna kati ya kupeleka usumbufu. Kuwa wimbi hakutoshi; aina ya wimbi ni muhimu.",
      correction:
        "Jiulize kama wimbi linahitaji kati. Sauti na mawimbi ya maji yanahitaji; mawimbi ya sumakuumeme kama mwanga hayahitaji.",
      contrast: {
        wrong: "Sauti ni wimbi, kwa hiyo husafiri angani.",
        right:
          "Sauti inahitaji kati; katika ombwe hakuna kitu cha kupeleka mtetemo.",
      },
    },
    {
      id: "m2",
      belief:
        "Muda wa mwangwi unaweza kuzidishwa moja kwa moja kwa mwendo kupata umbali wa ukuta.",
      whyItFails:
        "Muda wa mwangwi ni wa kwenda na kurudi, kwa hiyo sauti imesafiri mara mbili ya umbali wa ukuta. Kutumia muda wote hutoa umbali mara mbili wa sahihi.",
      correction:
        "Gawanya umbali wa kwenda na kurudi kwa mbili, au gawanya muda kwa mbili kabla ya kuzidisha. Andika d = vt/2 na uone kizidishi cha mbili.",
      contrast: {
        wrong: "340 × 0.6 = 204 m hadi ukutani",
        right: "340 × 0.6 / 2 = 102 m hadi ukutani",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Kwa nini sauti haiwezi kusafiri kutoka kwenye kengele hadi sikioni mwako kupitia ombwe?",
      hint:
        "Fikiri kile wimbi la sauti linahitaji ili kupeleka nishati mbele.",
      answer:
        "Sauti husafirishwa na mitetemo ya chembe, na ombwe halina chembe za kutetemeka.",
      feedback: {
        correct: "Umeunganisha sharti la kati na picha ya chembe.",
        incorrect:
          "Ombwe halina chembe, kwa hiyo hakuna kati ya kupeleka migandamizo na mipanuko ya wimbi la sauti.",
      },
    },
    {
      id: "p2",
      prompt:
        "Mwangwi hurudi baada ya 0.4 s. Ikiwa sauti husafiri kwa 340 m/s, kiakisi kiko umbali gani?",
      hint:
        "Sauti husafiri kwenda na kurudi, kwa hiyo gawanya umbali wote kwa mbili.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "Umeigawanya umbali wa kwenda na kurudi kwa mbili.",
        incorrect:
          "Njia yote ni mita 136, kwa hiyo kiakisi kiko mita 68 mbali. Kusahau kugawanya kwa mbili hutoa umbali mara mbili.",
      },
    },
    {
      id: "p3",
      prompt:
        "Sauti ina marudio 500 Hz na urefu wa wimbi 0.68 m. Mwendo wake ni upi?",
      hint:
        "Panga upya mlinganyo wa wimbi ili mwendo uwe marudio mara urefu wa wimbi, kisha weka thamani hizo mbili.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "Umetumia v = fλ na ukabaki na vitengo.",
        incorrect:
          "Mwendo ni 500 × 0.68 = 340 m/s. Kugawanya kungetoa urefu wa wimbi au kipindi, si mwendo.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Mwangwi hurudi baada ya 0.8 s. Ikiwa sauti husafiri kwa 340 m/s, ukuta uko umbali gani? Toa kitengo.",
      modelAnswer: "136 m",
      marking: [
        "Hukokotoa umbali wa kwenda na kurudi kama 340 × 0.8 = 272 m.",
        "Hugawanya kwa mbili kupata 136 m pamoja na kitengo.",
      ],
      check: {
        accepted: ["136 m", "136m"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Sauti ya 250 Hz husafiri kwa 340 m/s. Urefu wake wa wimbi ni upi? Toa kitengo.",
      modelAnswer: "1.36 m",
      marking: [
        "Hupanga upya v = fλ kuwa λ = v/f.",
        "Hugawanya 340 kwa 250 kupata 1.36 m pamoja na kitengo.",
      ],
      check: {
        accepted: ["1.36 m", "1.36m"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Noti inafanywa kuwa kubwa bila kubadilisha sauti yake ya juu au ya chini. Taja kiasi cha wimbi kilichoongezeka na kile kilichobaki kile kile.\nSema kinachotokea kwa urefu wa wimbi. Mwendo hewani haujabadilika.",
      modelAnswer:
        "Ukubwa wa mtetemo umeongezeka, ndiyo hufanya sauti kuwa kubwa. Marudio yamebaki yale yale, kwa hiyo sauti ya juu au ya chini haijabadilika. Kwa kuwa mwendo katika hewa ile ile haujabadilika na v = fλ, urefu wa wimbi pia haujabadilika.",
      marking: [
        "Hutambua ukubwa wa mtetemo kama kiasi kilichoongezeka.",
        "Hutambua marudio hayakubadilika, kwa hiyo sauti ya juu au ya chini haijabadilika.",
        "Husema urefu wa wimbi hubaki ule ule wakati marudio na mwendo havijabadilika.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini sauti haiwezi kusafiri kupitia ombwe. Eleza jinsi mwangwi unavyopima umbali.\nSema kwa nini muda uliopimwa lazima ugawanywe kwa mbili.",
      modelAnswer:
        "Sauti ni wimbi la longitudinali linalosafirishwa na mitetemo ya chembe, kwa hiyo inahitaji kati; ombwe halina chembe. Mwangwi ni uakisi, na muda uliopimwa ni wa sauti kusafiri hadi kiakisi na kurudi. Kwa hiyo umbali wa upande mmoja ni mwendo mara nusu ya muda, d = vt/2.",
      marking: [
        "Hueleza kwamba sauti inahitaji kati ya chembe.",
        "Hueleza mwangwi kama wimbi la sauti lililoakisiwa.",
        "Hutumia hoja ya kwenda na kurudi kuhalalisha kugawanya muda kwa mbili.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Bomba lililo wazi pande zote mbili lina urefu wa 0.5 m. Mwendo wa sauti ndani ya bomba ni 340 m/s. Tafuta marudio ya msingi. Eleza kwa nini bomba hutoa noti bila uzi. Taja dhana moja.",
      whyItTransfers:
        "Somo linatumia muda wa mwangwi na mlinganyo wa wimbi. Bomba huleta wimbi lililosimama lenye sharti la mpaka, kwa hiyo mwanafunzi lazima aunganishe urefu wa wimbi na urefu wa bomba kabla ya kutumia v = fλ.",
      answer:
        "Kwa bomba lililo wazi pande zote mbili, noti ya chini kabisa ina antinodi kwenye kila mwisho. Ina nodi moja katikati. Kwa hiyo urefu wa bomba ni nusu ya urefu wa wimbi. Hivyo λ = 2L = 1.0 m. Kisha f = v/λ = 340/1.0 = 340 Hz. Safu ya hewa huitikia kwa sababu uakisi kwenye miisho wazi huimarisha marudio fulani. Hesabu hudhani mwendo ni 340 m/s kote, bomba lina umbo moja na marekebisho ya mwisho ni madogo.",
      marking: [
        "Huhusisha urefu wa wimbi wa msingi na mara mbili ya urefu wa bomba.",
        "Hutumia v = fλ kupata 340 Hz.",
        "Hueleza mwitikio na kutaja dhana kuhusu bomba au mwendo.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Kwa nini sauti inahitaji kati?",
      answer:
        "Husafirishwa na mitetemo ya chembe, kwa hiyo pasipo chembe hakuna kitu cha kupeleka usumbufu mbele.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Marudio ya sauti huamua nini?",
      answer:
        "Sauti yake ya juu au ya chini; marudio makubwa husikika kama noti ya juu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Unawezaje kukokotoa umbali hadi kiakisi kutoka muda wa mwangwi?",
      answer: "Tumia d = vt/2, kwa sababu sauti husafiri hadi hapo na kurudi.",
      when: "month-later",
    },
  ],

  summary: [
    "Unaweza kueleza kwa nini sauti inahitaji kati?",
    "Unaweza kutofautisha sauti ya juu au ya chini na ukubwa wa sauti kwa kutumia marudio na ukubwa wa mtetemo?",
    "Unaweza kukokotoa umbali wa mwangwi kwa d = vt/2?",
    "Unaweza kutumia v = f λ kupata urefu wa wimbi au mwendo?",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila usemi, jedwali na mchoro pia huelezwa kwa maneno, kwa hiyo msomaji asiyeweza kuona mpangilio bado husikia kila sehemu inawakilisha nini.",
    },
    {
      need: "motor",
      alternative:
        "Majibu huandikwa katika sehemu za kawaida au huchaguliwa kwa vitufe vya kawaida; hakuna kukokota, kuchora au kusogeza kwa muda.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kazi hugawanywa katika mistari mifupi yenye lebo, na neno jipya hufafanuliwa mahali linapotokea kwa mara ya kwanza badala ya kamusi tofauti.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note:
        "Maelezo, mifano, mazoezi, tathmini, kazi ya uhamisho na maswali ya ukumbusho ni ya asili ya OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya muhtasari rasmi uliochapishwa wa Fizikia ya GCSE, mawimbi: sauti, mwangwi, marudio na mwitikio.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind machine draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const SWAHILI_TITLE = "Sauti";
