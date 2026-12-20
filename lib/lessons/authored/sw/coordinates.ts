import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored coordinates lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, aljebra na grafu: ratibu (coordinates) katika robo zote nne, grafu za mistari iliyonyooka, na makutano ya mistari miwili",
    level: "Hatua muhimu 3 hadi GCSE Foundation",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa. Hakuna maandishi ya muhtasari, kitabu au somo la kibiashara yanayonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Panga na usome jozi iliyopangwa katika robo yoyote ya nne ya mfumo wa ratibu (four quadrants). Hii inajumuisha ratibu hasi. Eleza kwa nini mpangilio wa namba mbili ni sehemu ya anwani.",
      evidence:
        "Mwanafunzi huweka (3, -2) sehemu tatu kulia na mbili chini, huitofautisha na (-3, 2) na (2, 3), hutaja robo (quadrant), na husema kwamba ratibu ya sifuri inamaanisha hakuna mwendo kwenye shoka hilo.",
    },
    {
      statement:
        "Tumia mlinganyo kama kanuni. Tengeneza jedwali la thamani. Panga pointi na uziunganishe. Amua kwa kubadilisha namba ikiwa pointi fulani iko kwenye mstari.",
      evidence:
        "Kwa y = 2x + 1 mwanafunzi hutoa jozi (-1, -1), (0, 1), (1, 3) na (2, 5), na anakataa (2, 4) kwa sababu 2(2) + 1 = 5 badala ya 4.",
    },
    {
      statement:
        "Tofautisha mstari wa mlalo na mstari wa wima. Uliza ni ratibu ipi ambayo mlinganyo wake huiweka. Soma mahali mistari miwili inakutana.",
      evidence:
        "Mwanafunzi hueleza y = 3 kama mstari wa mlalo kwenye urefu 3 na x = -2 kama mstari wa wima kwenye -2, anatoa makutano yao kama (-2, 3), na anaeleza kwamba makutano ni jozi inayokidhi milinganyo yote miwili.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Kokotoa -3 + 5.",
        answer:
          "2. Anza sehemu tatu kushoto ya sifuri. Sogea sehemu tano kulia. Unaishia sehemu mbili kulia ya sifuri. Kupanga ratibu hasi ni mwendo ule ule kwenye shoka.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Kokotoa 2 × (-3) + 1.",
        answer:
          "-5. Kuzidisha tatu kushoto mara mbili hutoa sita kushoto. Kujumlisha moja husogea sehemu moja kurudi kuelekea sifuri. Ndiyo namna x hasi inaingia katika y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "Mji umeundwa kwa mpangilio wa gridi. Kituo cha reli kiko katikati. Rafiki anatuma ujumbe 'tukutane (3, 2)'. Vitalu vitatu kuelekea mashariki na viwili kuelekea kaskazini ni kafeteria. Vitalu viwili mashariki na vitatu kaskazini ni mfereji. Namba hizi mbili zile zile hutaja mahali pawili tofauti. Ratibu ni anwani. Mpangilio ndio sehemu inayosema utaingia mtaa upi kwanza.",
    why:
      "Gridi hubadilisha jozi ya namba kuwa mahali. Hubadilisha mlinganyo kuwa seti ya maeneo. Ndiyo sababu grafu zinafaida. Picha si mapambo. Inashikilia kila jozi inayofuata kanuni. Maswali matatu hufanya kila grafu baadaye isomeke. Ni namba ipi ya mlalo, na ipi ya wima? Ratibu ya sifuri inamaanisha nini? Mlinganyo huweka kiasi kipi? Mwanafunzi anayeweza kujibu hayo matatu anaweza kupanga pointi. Mwanafunzi huyo anaweza kujaribu ikiwa pointi iko kwenye mstari. Anaweza kutofautisha mstari wa mlalo na wa wima. Na anaweza kusoma mahali mistari miwili inakutana. Makutano ni sawa na kutatua milinganyo miwili kwa wakati mmoja.",
  },

  explanation: [
    {
      heading: "Jozi ni safari: mlalo kwanza, kisha juu",
      paragraphs: [
        "Namba ya kwanza katika (x, y) ni ratibu ya mlalo. Ya pili ni ya wima. Anza kwenye kipenyo cha shoka (origin) (0, 0). Kisha (3, -2) inamaanisha sogea sehemu tatu kulia na mbili chini. Mpangilio hufuata alfabeti: x kabla ya y. Pia hufuata namna rejea ya ramani hutamkwa. Mashariki huja kabla ya kaskazini. Kwenye ukanda huja kabla ya kupanda ngazi. Shoka mbili hugawanya ubapa kuwa robo nne (quadrants). Kwenye juu-kulia, ratibu zote mbili ni chanya. Kwenye juu-kushoto, x ni hasi na y ni chanya. Kwenye chini-kushoto, zote ni hasi. Kwenye chini-kulia, x ni chanya na y ni hasi.",
        "Ratibu ya sifuri ni taarifa, si namba inayokosekana. (0, 3) inamaanisha hakuna mwendo wa mlalo kabisa. Kwa hiyo pointi iko kwenye shoka la wima, tatu juu. (4, 0) inamaanisha hakuna mwendo wa wima, kwa hiyo iko kwenye shoka la mlalo, nne kulia. Ndiyo sababu shoka ni mistari x = 0 na y = 0. Kubadilishana namba mbili huakisi pointi kwenye mstari y = x. (2, 5) ni mbili kulia na tano juu. (5, 2) ni tano kulia na mbili juu. Ni maeneo tofauti, isipokuwa namba mbili ziwe sawa. Mteremko au umbali unaosomwa kutoka namba isiyo sahihi pia utakuwa sahihi.",
      ],
    },
    {
      heading: "Mlinganyo ni kanuni ya pointi zinazomhusu",
      paragraphs: [
        "y = 2x + 1 haitaji picha. Inasema uhusiano. Chagua x, izidishishe mara mbili, jumlisha moja. Jibu ni y inayomhusu. Chagua x = -1, 0, 1 na 2. Kisha y = -1, 1, 3 na 5. Kwa hiyo jozi zote nne zinakidhi kanuni. Ni (-1, -1), (0, 1), (1, 3) na (2, 5). Panga jozi hizo na uziunganishe. Unapata mstari ulionyooka. Unyofu ni ukweli kuhusu kanuni. Kila hatua ya 1 katika x huongeza 2 isiyobadilika katika y. Mstari uliopinda kupitia pointi kutoka kanuni ya mstari unaonyesha kosa la hesabu kwenye jedwali. Si ugunduzi kuhusu kanuni.",
        "Pointi iko kwenye mstari hasa wakati ratibu zake mbili zinakidhi mlinganyo. Jaribu (2, 4). Badilisha x = 2: 2(2) + 1 = 5. y ya pointi ni 4. Kwa hiyo (2, 4) haiko kwenye mstari. Iko sehemu moja chini ya (2, 5). Ukaguzi si hiari. Grafu inayosomwa kwa macho inaweza kuwa mraba mmoja nje. Jedwali linaweza kuwa na kosa, na picha basi huchora kosa hilo kwa uaminifu. Makutano na shoka la wima (intercept) ni pointi ambapo x = 0. Hapa ni (0, 1). Mstari huvuka shoka la mlalo ambapo y = 0. Tafuta hilo kwa kutatua 2x + 1 = 0. Usilisome kutoka jedwali.",
      ],
    },
    {
      heading: "Mistari ya mlalo na wima huweka ratibu moja",
      paragraphs: [
        "Mstari ambao mlinganyo wake una y tu huweka urefu. Kila pointi kwenye y = 3 ina y = 3, bila kujali x yake. Kwa hiyo (0, 3), (2, 3) na (-1, 3) zote ziko juu yake. Mstari huo hupita kwa mlalo. Mstari ambao mlinganyo wake una x tu huweka mahali pa mlalo. Kila pointi kwenye x = -2 ina x = -2. Kwa hiyo (-2, 0), (-2, 3) na (-2, -1) ziko juu yake. Mstari huo hupita kwa wima. Herufi ya mlinganyo hukuambia ni ratibu ipi iliyokamatwa. Ratibu iliyokamatwa huamua mwelekeo. y iliyokamatwa inamaanisha mstari wa mlalo. x iliyokamatwa inamaanisha mstari wa wima.",
        "Hii pia ni sababu shoka lina milinganyo hiyo. Shoka la mlalo ni y = 0. Shoka la wima ni x = 0. Si mistari miwili zaidi ya kukariri. Shoka ni mistari ambapo ratibu moja daima ni sifuri. Mstari kama y = 2x hupitia kipenyo cha shoka. Kubadilisha x = 0 hutoa y = 0. Mstari kama y = 2x + 1 haupiti. Kikato chake ni 1. Kusoma kikato kutoka grafu ni kubadilisha kwa namba kwa kujificha. Kukikagua kwa njia hiyo hukulinda kutoka shoka lililowekwa lebo isiyo sahihi. Pia hukulinda kutoka kipimo kisicholingana.",
      ],
    },
    {
      heading: "Makutano ni jozi inayokidhi kanuni zote mbili",
      paragraphs: [
        "Mahali mistari miwili inakutana, pointi ile ile iko kwenye yote miwili. Kwa hiyo ratibu zake zinakidhi milinganyo yote miwili kwa wakati mmoja. Tuseme y = x + 3 na y = 2x + 1 zinakutana. Basi kwenye makutano x + 3 = 2x + 1. Hiyo hutoa x = 2, na kisha y = 5. Pointi (2, 5) inakidhi kanuni ya kwanza, kwa sababu 5 = 2 + 3. Inakidhi ya pili, kwa sababu 5 = 2(2) + 1. Hiyo ndiyo maana ya kutatua milinganyo ya pande mbili (simultaneous equations). Grafu ni picha ya jibu. Si njia tofauti.",
        "Grafu ni mwaminifu kama shoka zake. Tuseme kipimo cha mlalo na cha wima vinatofautiana. Basi mstari wenye mteremko 1 unaweza kuonekana mkali kuliko mstari wenye mteremko 2. Pembe zinazosomwa kutoka picha haziaminiki. Ratibu zinazosomwa dhidi ya lebo bado zinamini. Taja shoka daima. Kagua kipimo kabla ya kueleza umbo. Ukaguzi wa hesabu hutatua madai kuhusu pointi, mstari au makutano. Badilisha namba na ulinganishe. Hiyo hufanya kazi bila kujali picha inaonyesha nini.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Jozi ya namba ni mwendo wa mlalo kisha wima, bila kipimo. Inaonyesha (3, -2) ni kulia na chini, (-3, 2) ni kushoto na juu.",
      notation:
        "(3, -2) = 3 kulia, 2 chini   ·   (-3, 2) = 3 kushoto, 2 juu   ·   (0, -4) = hakuna mwendo wa mlalo, 4 chini",
      caption:
        "Kubadilishana namba hubadilisha safari. (3, -2) ni chini-kulia na (-3, 2) ni juu-kushoto. Sifuri inamaanisha hakuna mwendo kwenye shoka hilo. Ndiyo sababu (0, -4) iko kwenye shoka la wima, si kwenye robo.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x ni namba ya kwanza, bila kipimo; y ni namba ya pili, bila kipimo; kanuni y = 2x + 1 hutoa y kwa x. Inaonyesha kwamba (2, 5) iko kwenye mstari kwa sababu 4 + 1 = 5.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   jaribu (2, 4): 2(2) + 1 = 5, si 4",
      caption:
        "Pointi (2, 5) iko kwenye mstari. Kanuni hutoa 5 kutoka x = 2. (2, 4) iko sehemu moja chini yake na inashindwa ukaguzi huo huo. Kikato (0, 1) ni safu ya jedwali ambapo x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni mwendo wa mlalo, bila kipimo; y ni urefu wa wima, bila kipimo; mlinganyo y = 3 ni mstari wa mlalo na x = -2 ni mstari wa wima. Inaonyesha kwamba mistari hiyo inakutana kwenye (-2, 3).",
      notation:
        "y = 3: (0, 3), (2, 3), (-1, 3)   ·   x = -2: (-2, 0), (-2, 3), (-2, -1)   ·   makutano (-2, 3)",
      caption:
        "Kila pointi kwenye y = 3 ina urefu 3, bila kujali x yake. Hiyo huifanya kuwa mstari wa mlalo. Kila pointi kwenye x = -2 ina x = -2, bila kujali urefu wake. Zinakutana mara moja, kwenye (-2, 3). Hiyo ni jozi moja inayokidhi zote mbili.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Panga A(3, -2), B(-3, 2) na C(0, -4) kwenye gridi moja. Eleza safari ya kila pointi. Taja mahali kila moja iko.",
      steps: [
        {
          move: "Kwa A(3, -2), sogea sehemu 3 kulia kutoka kipenyo. Kisha sogea 2 chini. A iko kwenye robo ya chini-kulia.",
          why:
            "Namba ya kwanza ni ya mlalo na ya pili ni ya wima. Ile hasi kwenye 2 hupeleka mwendo wa wima chini. Hauelekezi kushoto.",
        },
        {
          move: "Kwa B(-3, 2), sogea sehemu 3 kushoto kisha 2 juu. B iko kwenye robo ya juu-kushoto.",
          why:
            "Ileya hasi ni ya ratibu ya x. Kwa hiyo hubadilisha mwendo wa mlalo tu. B si A yenye ishara zilizobadilishwa.",
        },
        {
          move: "Kwa C(0, -4), usifanye mwendo wa mlalo. Nenda 4 chini. C iko kwenye shoka la wima, si kwenye robo.",
          why:
            "Ratibu ya sifuri inamaanisha pointi haitoki kwenye shoka hilo. C iko kwenye shoka la y kwa sababu x = 0. Ingekuwa kwenye shoka la x tu ikiwa y yake ni 0.",
        },
        {
          move: "Kagua mpangilio. A ni (3, -2), si (-2, 3). Kusoma jozi kwa kinyume kungeweka A kwenye juu-kushoto, mahali B iko.",
          why:
            "Kubadilisha mpangilio wa jozi si kosa dogo. Huhamisha pointi hadi robo tofauti. Sema safari kwa sauti kama ukaguzi: 'tatu kulia, mbili chini'.",
        },
      ],
      answer:
        "A ni 3 kulia na 2 chini, kwenye chini-kulia. B ni 3 kushoto na 2 juu, kwenye juu-kushoto. C ni 4 chini, kwenye shoka la wima.",
    },
    {
      id: "w2",
      prompt:
        "Kamilisha jedwali la y = 2x - 1. Tumia x = -1, 0, 1 na 2. Panga pointi na uziunganishe. Kisha amua ikiwa (3, 4) iko kwenye mstari.",
      steps: [
        {
          move: "Badilisha kila x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "Jedwali ni kanuni iliyotumika mara nne. Shughulikia x hasi kwanza. Kuzidisha -1 mara mbili hutoa -2, si +2, na hiyo huweka safu ya kwanza sahihi.",
        },
        {
          move: "Jozi ni (-1, -3), (0, -1), (1, 1) na (2, 3). ZIpange. Ziunganishe kwa mstari ulionyooka.",
          why:
            "Kila jozi ni (x, y), kwa mpangilio huo. Pointi ziko kwenye mstari mmoja kwa sababu kila hatua ya 1 katika x huongeza 2 katika y. Mchepuko ungeonyesha safu isiyo sahihi.",
        },
        {
          move: "Mstari huvuka shoka la wima kwenye (0, -1). Hiyo ni thamani ya y wakati x = 0.",
          why:
            "Kikato ni sehemu ya jedwali, si ukweli tofauti. Mlinganyo na jedwali vinapaswa kutoa pointi hiyo hiyo.",
        },
        {
          move: "Jaribu (3, 4). Badilisha x = 3 kwenye kanuni: 2(3) - 1 = 5. y ya pointi ni 4. Kwa hiyo (3, 4) haiko kwenye mstari. (3, 5) iko.",
          why:
            "Pointi inamhusu tu wakati ratibu zake mbili zinakidhi mlinganyo. Kubadilisha namba ni ukaguzi. Grafu inayosomwa kwa macho inaweza kuwa mraba mmoja nje kwa urahisi.",
        },
      ],
      answer:
        "Jedwali: -3, -1, 1, 3 kwa x = -1, 0, 1, 2. Kikato (0, -1). (3, 4) haiko kwenye mstari. Kanuni hutoa 5 kwa x = 3.",
    },
    {
      id: "w3",
      prompt:
        "Kwenye gridi moja, eleza mistari y = 3 na x = -2. Toa pointi wanapokutana.",
      steps: [
        {
          move: "y = 3 huweka urefu kwenye 3. Pointi kama (0, 3), (2, 3) na (-1, 3) zote zinakidhi. Kwa hiyo mstari ni wa mlalo.",
          why:
            "Mlinganyo una y tu, kwa hiyo x iko huru. Ratibu ya mlalo huru pamoja na urefu uliowekwa hutoa mstari wa kushoto-kulia.",
        },
        {
          move: "x = -2 huweka mahali pa mlalo kwenye -2. Pointi kama (-2, 0), (-2, 3) na (-2, -1) zote zinakidhi. Kwa hiyo mstari ni wa wima.",
          why:
            "Hapa y iko huru na x imekamatwa. Herufi iliyo kwenye mlinganyo ni ratibu isiyoweza kubadilika. Ndiyo inayoamua mwelekeo.",
        },
        {
          move: "Makutano lazima yakidhi yote mawili. x yake ni -2 na y yake ni 3. Kwa hiyo ni (-2, 3).",
          why:
            "Pointi iliyo kwenye mistari yote miwili lazima itii milinganyo yote miwili kwa wakati mmoja. Soma makutano kutoka picha. Kisha ukague kwa kubadilisha namba. Njia zote mbili hutoa jibu lile lile.",
        },
      ],
      answer: "y = 3 ni wa mlalo kwenye urefu 3. x = -2 ni wa wima kwenye -2. Wanakutana kwenye (-2, 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(2, 5) na (5, 2) hutaja pointi ile ile. Zote zinatumia namba 2 na 5.",
      whyItFails:
        "Mpangilio ni anwani. (2, 5) ni mbili kulia na tano juu. (5, 2) ni tano kulia na mbili juu. Kubadilishana jozi huakisi pointi kwenye mstari y = x. Kwa hiyo pointi hizo mbili ni maeneo tofauti, isipokuwa namba ziwe sawa. Kila usomaji wa baadaye wa mteremko au makutano hurithi kosa hilo.",
      correction:
        "Sema safari kwa sauti kabla ya kupanga: 'mbili kulia, tano juu'. Andika x kabla ya y kila mara. Kwenye ramani, tumia mashariki kabla ya kaskazini. Ikiwa pointi inaonekana isiyo sahihi, kagua mpangilio wake kwanza. Kisha kagua hesabu.",
      contrast: {
        wrong: "(2, 5) na (5, 2) ni mahali pamoja",
        right: "(2, 5) ni 2 kulia na 5 juu; (5, 2) ni 5 kulia na 2 juu",
      },
    },
    {
      id: "m2",
      belief: "(0, 3) iko kwenye shoka la x, kwa sababu ratibu ya kwanza ni 0.",
      whyItFails:
        "x ya sifuri inamaanisha hakuna mwendo wa mlalo. Kwa hiyo pointi haitoki kwenye shoka la wima. Iko 3 juu, kwenye shoka la y. Shoka la x ni seti ya pointi zenye y = 0, kama (4, 0). Si seti ya pointi zenye x = 0.",
      correction:
        "Uliza ni ratibu ipi iliyowekwa sifuri. Kisha taja shoka lingine. Shoka la wima ni x = 0. Shoka la mlalo ni y = 0. Panga pointi na uangalie shoka inalolala. Usifikirie kutoka nafasi ya namba kwenye jozi.",
      contrast: {
        wrong: "(0, 3) iko kwenye shoka la x",
        right: "(0, 3) iko kwenye shoka la y; (3, 0) iko kwenye shoka la x",
      },
    },
    {
      id: "m3",
      belief: "y = 3 ni mstari wa wima, kwa sababu mlinganyo unaanza na y.",
      whyItFails:
        "Mlinganyo huweka y, ambayo ni urefu, kwa kila pointi. x iko huru. Urefu uliowekwa pamoja na mahali pa mlalo huru huchora mstari wa mlalo. Mstari x = 3 hufanya kinyume. Huweka mahali pa mlalo, kwa hiyo mstari huo ni wa wima.",
      correction:
        "Chagua pointi mbili zinazokidhi mlinganyo. Zikishirikiana y na kutofautiana x, mstari ni wa mlalo. Zikishirikiana x na kutofautiana y, ni wa wima. Herufi iliyopo ni ratibu iliyokamatwa. Ratibu iliyokamatwa huamua mwelekeo.",
      contrast: {
        wrong: "y = 3 ni wa wima",
        right: "y = 3 ni wa mlalo kwenye urefu 3; x = 3 ni wa wima kwenye 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Pointi iko sehemu 4 kushoto na sehemu 3 chini kutoka kipenyo cha shoka. Andika ratibu zake na utaje robo ilipo.",
      hint:
        "Kushoto ni mwelekeo hasi wa mlalo na chini ni mwelekeo hasi wa wima. Andika mwendo wa mlalo kwanza.",
      answer:
        "Pointi ni (-4, -3). Ratibu zote mbili ni hasi, kwa hiyo iko kwenye robo ya chini-kushoto, robo ya tatu.",
      feedback: {
        correct:
          "Uliweka mwendo wa mlalo kwanza na ukatoa mwelekeo kwa hasi zote mbili, badala ya kuzichukulia ishara kama mapambo.",
        incorrect:
          "Kushoto hufanya x kuwa hasi na chini hufanya y kuwa hasi, kwa hiyo jozi ni (-4, -3) kwa mpangilio huo. Kuandika (-3, -4) kungekuwa 3 kushoto na 4 chini, pointi tofauti.",
      },
    },
    {
      id: "p2",
      prompt:
        "Kamilisha jedwali la thamani kwa x = 0, 1 na 2. Tumia y = 3x - 2. Kisha amua ikiwa (2, 5) iko kwenye mstari.",
      hint:
        "Badilisha kila x kwenye kanuni. Kwa sehemu ya mwisho, linganisha y ambayo kanuni hutoa na y iliyo kwenye jozi, si x tu.",
      answer:
        "Jedwali ni y = -2, 1 na 4 kwa x = 0, 1 na 2. Kwa x = 2 kanuni hutoa 3(2) - 2 = 4, lakini pointi ina y = 5, kwa hiyo (2, 5) haiko kwenye mstari; (2, 4) iko.",
      feedback: {
        correct:
          "Ulitumia kanuni kutengeneza jedwali na ukaitumia tena kujaribu pointi, ambayo ni operesheni ile ile kwa mielekeo miwili.",
        incorrect:
          "Kanuni hutoa 4 wakati x = 2, si 5, kwa hiyo (2, 5) iko sehemu moja juu ya mstari. Pointi iko kwenye mstari tu wakati kanuni hutoa y yake kutoka x yake.",
      },
    },
    {
      id: "p3",
      prompt: "Eleza mistari y = -1 na x = 4. Toa pointi wanapokutana.",
      hint:
        "Uliza ni ratibu ipi kila mlinganyo huiweka. y iliyowekwa hutoa mstari wa mlalo; x iliyowekwa hutoa mstari wa wima.",
      answer:
        "y = -1 ni wa mlalo kwenye urefu -1; x = 4 ni wa wima kwenye 4. Wanakutana kwenye (4, -1), jozi moja ambayo x yake ni 4 na y yake ni -1.",
      feedback: {
        correct:
          "Ulitaja mwelekeo kutoka ratibu ambayo kila mlinganyo huiweka, kisha ukaunganisha thamani mbili zilizowekwa kupata makutano.",
        incorrect:
          "y = -1 huweka urefu, kwa hiyo ni wa mlalo; x = 4 huweka mahali pa mlalo, kwa hiyo ni wa wima. Makutano ni (4, -1), si (-1, 4).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Pointi P iko sehemu 2 kushoto na sehemu 5 juu kutoka kipenyo cha shoka. Andika ratibu za P. Taja robo yake. Sema kwa nini (2, 5) ni pointi tofauti. Mwanafunzi anasema (0, 3) iko kwenye shoka la x. Mrekebishe. Jaribu (4, 7) kwa kubadilisha namba katika y = 2x - 1.",
      modelAnswer:
        "P ni (-2, 5), kwenye robo ya juu-kushoto. (2, 5) ni 2 kulia na 5 juu. (-2, 5) ni 2 kushoto na 5 juu. Ishara ya ratibu ya x husogea pointi kuvuka shoka la wima. Kwa hiyo hizo mbili ni maeneo tofauti. (0, 3) haina mwendo wa mlalo. Kwa hiyo iko kwenye shoka la y, tatu juu. Pointi iliyo kwenye shoka la x ina y = 0, kama (3, 0). Sasa jaribu (4, 7). Badilisha x = 4 katika y = 2x - 1: 2(4) - 1 = 7. Hiyo ni sawa na y ya pointi. Kwa hiyo (4, 7) iko kwenye mstari. Kubadilisha namba hukagua ratibu zote mbili kwa wakati mmoja. Kusoma kutoka grafu kunaweza kuwa mraba mmoja nje.",
      marking: [
        "Huandika P kama (-2, 5) na kutaja robo ya juu-kushoto, ya pili.",
        "Hueleza kwamba ishara ya ratibu ya x, si ukubwa tu, inatofautisha (2, 5) na (-2, 5).",
        "Hurekebisha (0, 3) kuwa kwenye shoka la y na kutoa mfano wa pointi kwenye shoka la x yenye y = 0.",
        "Hubadilisha x = 4 kwenye kanuni, hupata 7, na huhitimisha kwamba (4, 7) iko kwenye mstari.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Pointi iko sehemu 3 kulia na sehemu 4 chini kutoka kipenyo cha shoka. Andika ratibu zake.",
      modelAnswer: "(3, -4)",
      marking: [
        "Huandika mwendo wa mlalo kwanza: 3.",
        "Hutumia hasi kwa mwendo wa chini: -4, ikitoa (3, -4).",
      ],
      check: { accepted: ["(3, -4)", "(3,-4)", "3, -4", "3,-4"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Mstari x = -2 huvuka shoka la x wapi? Toa ratibu za makutano.",
      modelAnswer: "(-2, 0)",
      marking: [
        "Hutumia x = -2 kwa mstari wa wima.",
        "Huweka y = 0 kwenye shoka la x, ikitoa (-2, 0).",
      ],
      check: { accepted: ["(-2, 0)", "(-2,0)", "-2, 0", "-2,0"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Jedwali hutoa y = 2x − 1. Thamani za x ni −1, 0, 1 na 2. Kamilisha jedwali. Panga pointi na uziunganishe. Soma thamani ya y wakati x = 1.5. Eleza kwa nini pointi (2, 3) iko kwenye mstari.",
      modelAnswer:
        "Thamani za y ni −3, −1, 1 na 3. Zikipangwa na kuunganishwa, huunda mstari ulionyooka. Kwa x = 1.5 mstari uko katikati. Uko kati ya y = 1 na y = 3. Kwa hiyo y = 2. Pointi (2, 3) iko kwenye mstari. Kubadilisha x = 2 hutoa 2 × 2 − 1 = 3. Hiyo inalingana na ratibu yake.",
      marking: [
        "Hukamilisha jedwali kwa −3, −1, 1 na 3.",
        "Hupanga na kuunganisha pointi, na kusoma y = 2 kwa x = 1.5.",
        "Hubadilisha x = 2 katika y = 2x − 1 na kuonyesha jibu ni 3, kwa hiyo (2, 3) inamhusu.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Programu ya kutembea inaonyesha njia mbili za moja kwa moja kwenye bustani: njia A ni y = x + 3 na njia B ni y = 2x + 1. Vituo viwili vimewekwa alama kwenye (-2, 1) na (2, 5). Onyesha kwamba vituo vyote viwili viko kwenye njia A. Amua kipi pia kiko kwenye njia B. Tafuta mahali njia zinakutana bila kuzichora. Eleza maana ya makutano. Sema kwa nini picha inaweza kupotosha kuhusu ukali wa mteremko.",
      whyItTransfers:
        "Somo hili hupanga jedwali, hujaribu pointi moja dhidi ya kanuni moja, na husoma makutano moja. Hapa mwanafunzi lazima ajaribu pointi mbili dhidi ya kanuni mbili, atumie pointi inayoshirikiwa kama makutano, atatue jozi kwa aljebra bila gridi, na kisha afikirie maana ya jibu linaloshirikiwa na kile kipimo kilichopotoka kinaweza na hakiwezi kuonyesha. Hesabu ni ya kawaida; uamuzi kuhusu ukweli upi unalinganishwa ni mpya.",
      answer:
        "Kwa njia A, (-2, 1) hutoa -2 + 3 = 1 na (2, 5) hutoa 2 + 3 = 5, kwa hiyo vituo vyote viwili viko juu yake. Kwa njia B, (-2, 1) hutoa 2(-2) + 1 = -3, si 1, kwa hiyo haiko kwenye B; (2, 5) hutoa 2(2) + 1 = 5, kwa hiyo iko. Makutano ni pointi inayokidhi kanuni zote mbili: x + 3 = 2x + 1, kwa hiyo x = 2 na kisha y = 5, ambayo ni (2, 5), kituo kinachoshirikiwa na njia zote mbili. Makutano hayo ni jibu la jozi ya milinganyo: ni jozi moja ya thamani inayofanya taarifa zote mbili kuwa kweli kwa wakati mmoja. Kulinganisha ukali kwa macho hakuaminiki wakati shoka zina vipimo tofauti, kwa sababu hatua sawa kwenye shoka mbili basi ni umbali tofauti kwenye ukurasa; ratibu zinazosomwa dhidi ya lebo zinabaki sahihi, lakini pembe inayoonekana haiaminiki.",
      marking: [
        "Hubadilisha vituo vyote viwili katika y = x + 3 na kuonyesha kwamba vinakidhi vyote viwili.",
        "Hujaribu vituo vyote viwili katika y = 2x + 1 na kutambua (2, 5) kama kile kilicho kwenye njia zote mbili.",
        "Hutatua x + 3 = 2x + 1 kupata x = 2, kisha y = 5, na kutaja (2, 5) kama makutano.",
        "Hueleza kwamba makutano ni jozi inayokidhi milinganyo yote miwili, na kwamba vipimo visivyolingana vya shoka hufanya ukali wa kuonekana uwe kigezo kisichoaminika.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Andika ratibu za pointi sehemu 5 kushoto na sehemu 2 juu kutoka kipenyo cha shoka.",
      answer: "(-5, 2): mwendo wa mlalo ni hasi na huja kwanza, mwendo wa wima ni chanya na huja pili.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Amua ikiwa (3, 8) iko kwenye mstari y = 3x - 1, ukionyesha kubadilisha namba.",
      answer:
        "Kubadilisha x = 3 hutoa 3(3) - 1 = 8, ambayo ni sawa na y ya pointi, kwa hiyo (3, 8) iko kwenye mstari.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Eleza mistari y = -2 na x = 4, na utoe pointi wanapokutana.",
      answer:
        "y = -2 huweka urefu, kwa hiyo ni wa mlalo kwenye -2; x = 4 huweka mahali pa mlalo, kwa hiyo ni wa wima kwenye 4. Wanakutana kwenye (4, -2).",
      when: "month-later",
    },
  ],

  summary: [
    "Jozi ni (x, y). Sogea kwa mlalo kwanza, kisha kwa wima. Mpangilio ni anwani, na kubadilishana namba huhamisha pointi.",
    "Ratibu ya sifuri inamaanisha hakuna mwendo kwenye shoka hilo. Shoka la wima ni x = 0. Shoka la mlalo ni y = 0.",
    "Mlinganyo ni kanuni ya pointi zinazomhusu. Tengeneza jedwali kupanga mstari. Badilisha namba kuamua ikiwa pointi fulani iko juu yake.",
    "y iliyowekwa hutoa mstari wa mlalo. x iliyowekwa hutoa mstari wa wima. Ratibu iliyokamatwa huamua mwelekeo.",
    "Mahali mistari miwili inakutana, ratibu zinakidhi milinganyo yote miwili kwa wakati mmoja. Ndiyo maana ya kuyatatua kwa wakati mmoja.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila pointi huelezwa kama mwelekeo na umbali kwa maneno pamoja na jozi ya namba, na kila jedwali huandikwa kama orodha ya jozi (x, y) kwa mpangilio, kwa hiyo hakuna jibu linalotegemea kuona gridi.",
    },
    {
      need: "low-vision",
      alternative:
        "Ratibu na milinganyo huwekwa kwenye maandishi ya kusoma kwa ukubwa aliochagua mwanafunzi. Mchoro wa mpango huelezwa na maelezo yake, na majibu ya somo hili hutaja pointi kwa maneno pamoja na alama.",
    },
    {
      need: "dyslexia",
      alternative:
        "Mwendo wa mlalo husemwa daima kabla ya wa wima, na kanuni hutumika kwa hatua nne fupi zilizohesabiwa badala ya jedwali zito, kwa hiyo msomaji anaweza kufuata operesheni moja kwa wakati.",
    },
    {
      need: "colour-vision",
      alternative:
        "Robo na mistari hutajwa kwa ratibu zake na kwa maneno ya mwelekeo — juu-kushoto, mlalo kwenye urefu 3 — kamwe kwa rangi. Hakuna kitu kwenye somo linalomtaka mwanafunzi kutofautisha mistari kwa rangi.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote ya mazoezi na tathmini huandikwa kwa kibodi. Hakuna kukokota pointi, kuchora mistari au kubofya gridi kunakohitajika kuonyesha njia.",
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
        "Maelezo yote, mifano, mazoezi, tathmini na uhamisho wa njia mbili za bustani ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa kwa aljebra na grafu.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
