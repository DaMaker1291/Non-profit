import type { AuthoredLesson } from "../../../lesson-contract";

export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: mpangilio wa shughuli, mabano na vipeo",
    level: "Hatua muhimu 2 hadi Hatua muhimu 3",
    note: "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Fanya usemi wenye shughuli kwa shughuli. Sema kwa nini kuzidisha hufanyika kabla ya kujumlisha.",
      evidence:
        "Mwanafunzi anafanya 2 + 3 × 4 kama 14 na anasema kuwa zao ni kiasi kimoja cha kumi na mbili ambacho mbili huongezwa kwake, badala ya kusoma tatu kama namba tofauti ya kujumlisha.",
    },
    {
      statement:
        "Tumia mpangilio wa shughuli, pamoja na mabano. Kuzidisha na kugawanya vina kiwango sawa, kwa hiyo fanya kutoka kushoto kwenda kulia.",
      evidence:
        "Mwanafunzi anafanya 12 ÷ 3 × 2 kama 8, si 2, na anasema kwamba kugawanya hufanyika kwanza kwa sababu kiko kushoto katika kiwango kile kile.",
    },
    {
      statement: "Ongeza mabano kwenye usemi ili upate thamani inayotakiwa.",
      evidence:
        "Mwanafunzi anaweka mabano kwenye 3 + 4 × 5 kama (3 + 4) × 5 kupata 35, na anaweza kusema kwa nini usemi bila mabano unatoa 23 badala yake.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "3 × 4 ni nini, na ni makundi mangapi ya tatu?",
        answer: "Kumi na mbili, yaliyofanywa na makundi manne ya tatu.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "Katika 156, tarakimu 5 ina thamani gani?",
        answer: "Hamsini, kwa sababu iko katika safu ya makumi.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Watu wawili wanasoma namba tatu zile zile. Mmoja anapata ishirini. Mwingine anapata kumi na nne. Hakuna aliyefanya kosa la hesabu. Wanatofautiana kuhusu shughuli ipi inakuja kwanza. Usemi ulioandikwa hauna sauti ya kusuluhisha hilo.",
    why:
      "Kwa hiyo tunatumia mpangilio uliokubaliwa. Unaitwa mpangilio wa shughuli. Umechapishwa, na kila mtu anaushirikia. Kazi yake ni kufanya usemi uwe na maana moja. Mpangilio si wa bahati nasibu. Kuzidisha hubaki kama kiasi kimoja kwa sababu ndicho kinachoelezwa tayari. Mabano huruhusu swali kusema kiasi gani kinachomaanishwa. Jifunze sababu, na kanuni itahitaji kukumbukwa kidogo.",
  },

  explanation: [
    {
      heading: "Usemi lazima uwe na maana moja",
      paragraphs: [
        "Usemi unaweza kuwa na shughuli zaidi ya moja. Ili kuufanya, kila mtu lazima ausome kwa njia moja. Kwa hiyo mpangilio ni kanuni iliyokubaliwa. Ni makubaliano, si chaguo la mtu binafsi. Bila hiyo, watu wawili wanaweza kutofautiana kwa uaminifu. Mmoja anasoma mbili jumlisha tatu mara nne kutoka kushoto kwenda kulia na anapata ishirini. Mwingine anazidisha kwanza na anapata kumi na nne. Mpangilio uliokubaliwa unaondoa mashaka hayo. Kila kikokotoo na lahajedwali hutii mpangilio huo huo.",
        "Kuzidisha kunashikilia kwa nguvu kwa sababu. Tatu mara nne ni kiasi kimoja. Ni kumi na mbili, kilichofanywa na makundi manne ya tatu. Mbili zilizo mbele huongezwa kwa kiasi hicho mara moja. Kusoma kutoka kushoto kwenda kulia kunachukulia tatu kama kitu cha kujumlisha. Kisha jumla inahesabu zaidi kuliko inavyopaswa. Makubaliano yanalinda kundi ambalo kuzidisha kunamaanisha tayari.",
      ],
    },
    {
      heading: "Mabano, kisha vipeo, kisha kuzidisha na kugawanya",
      paragraphs: [
        "Huu ni mpangilio. Mabano huja kwanza. Kisha vipeo. Kisha kuzidisha na kugawanya. Kisha kujumlisha na kutoa. Fanya kazi ndani ya mabano ya ndani kabisa kwanza. Bano lipo kusema kwamba sehemu hii ni kiasi kimoja. Vipeo vinakuja vinavyofuata, kwa sababu kipeo ni njia fupi ya kuandika vigawo sawa. Kuzidisha na kugawanya vina kiwango kimoja. Kujumlisha na kutoa vina kiwango cha chini yake. Wakati shughuli mbili zina kiwango kimoja, fanya kutoka kushoto kwenda kulia.",
        "Kipeo ni njia fupi ya kuandika kuzidisha kwa kurudia. Mbili kwa kipeo cha tatu inamaanisha mbili mara mbili mara mbili. Hiyo ni nane. Kipeo ni kiasi kimoja, kwa hiyo kifanye kabla ya kuzidisha kunakoizunguka. Katika tatu jumlisha mbili kwa kipeo cha tatu mara mbili, kipeo kinatoa nane. Kisha nane mara mbili ni kumi na sita. Kisha jumlisha tatu mara moja, na utapata kumi na tisa. Kipeo kinahusika tu na namba iliyo chini yake. Namba hiyo inaitwa msingi. Namba kipeo inahusika na msingi peke yake, si usemi wote.",
        "Kushirikiana kiwango ni muhimu kuliko inavyoonekana. Kumi na mbili ikigawanywa kwa tatu mara mbili ni nane. Si mbili. Kugawanya hufanyika kwanza, kisha kuzidisha. Mbili haiko chini ya ishara ya kugawanya. Kutoa hufanya kazi hiyo hiyo. Kumi toa tatu toa mbili ni tano. Kutoa kwa kwanza kunaacha saba. Kwa pili kunachukua mbili kutoka hapo. Soma usemi kama mfululizo wa hatua katika kila kiwango. Usiusome kama orodha ya alama.",
      ],
    },
    {
      heading: "Unaweza kuongeza mabano, si kuyatii tu",
      paragraphs: [
        "Mabano hayapo ili tuyatie tu. Unaweza kuyaandika. Mbili, tatu na nne hufanya kumi na nne wakati kuzidisha kunafanyika kwanza. Hufanya ishirini unapoweka mabano kwenye kujumlisha. Kwa hiyo namba zile zile zinaweza kubeba thamani tofauti. Kuandika mabano ni njia ambayo swali linaeleza kiasi gani linachomaanisha. Ingiza namba tena baada ya kuweka mabano. Kuingiza ni kuweka namba mahali pa herufi. Ndiyo njia ya kukagua kuwa hukubadilisha thamani.",
        "Kwa hiyo mabano ni chombo cha kutatua, si kanuni ya kuvumilia tu. Unaweza kuanza kutoka thamani inayotakiwa. Kisha uulize ni kundi gani linalotoa thamani hiyo. Tuseme tatu jumlisha nne mara tano lazima iwe thelathini na tano. Kisha kujumlisha lazima kuwekewe mabano. Njia iliyo na mabano tu ndiyo inayojumlisha kwanza. Kufanya kazi nyuma kutoka lengo ni hoja inayohitajika kwa swali la mabano. Pia ni hatua inayorukwa mara nyingi.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Bila mabano, kuzidisha hufanywa kabla ya kujumlisha. Inasema kwamba 3 × 4 = 12 kwanza, kisha 2 + 12 = 14.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "Zao ni kiasi kimoja. Kwa hiyo mbili huongezwa mara moja kwa kumi na mbili. Haiongezwi kwa tatu.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Mabano yanaamuru kujumlisha kwanza kabla ya kuzidisha. Inasema kwamba 2 + 3 = 5, kisha 5 × 4 = 20.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "Mabano hubadilisha ni kiasi gani ni kundi. Thamani hubadilika pamoja nayo. Njia yoyote si makosa. Zinajibu maswali tofauti.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Kuzidisha na kugawanya zina kiwango kimoja, kwa hiyo hufanywa kutoka kushoto kwenda kulia. Inasema kwamba 12 ÷ 3 = 4 kwanza, kisha 4 × 2 = 8.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Nne inatoka kwenye kugawanya. Mbili huzidisha nne hiyo. Kusoma mbili kama sehemu ya kigawanyo kungetoa mbili.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Fanya 2 + 3 × 4.",
      steps: [
        {
          move: "Tafuta kuzidisha kwanza: 3 × 4 = 12. Ni kiasi kimoja kilichowekwa katika kundi.",
          why:
            "Kuzidisha kunashikilia kwa nguvu kuliko kujumlisha. Kwa hiyo zao ni kiasi kimoja. Si namba mbili zinazoshughulikiwa mmoja baada ya mwingine.",
        },
        {
          move: "Jumlisha 2 kwa kiasi hicho: 2 + 12 = 14.",
          why:
            "Kujumlisha kumoja tu kunabaki. Kunahusika na zao zima. Hakuhusiki na tatu peke yake.",
        },
        {
          move: "Jaribu usomaji mwingine: (2 + 3) × 4 = 20. Mabano lazima yaandikwe wakati thamani hiyo inakusudiwa. Bila mabano, thamani ni 14.",
          why:
            "Kuona thamani zote mbili kunaonyesha kile mabano hufanya. Ni dai kuhusu kundi. Si mapambo ya nadhifu.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Fanya 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Fanya mabano kwanza: 2 + 4 = 6.",
          why:
            "Mabano yanasema jumla ni kiasi kimoja. Kiasi hicho ndicho kinachogawanywa.",
        },
        {
          move: "Gawanya: 36 ÷ 6 = 6.",
          why:
            "Kugawanya na kuzidisha vina kiwango kimoja. Kugawanya kulioko kushoto hufanyika kabla ya kuzidisha kulioko kulia.",
        },
        {
          move: "Zidisha matokeo kwa 3: 6 × 3 = 18. Kagua kwa kugeuza: 18 ÷ 3 × 6 = 36.",
          why:
            "Kugeuza kunarejesha namba ya kwanza. Hiyo inathibitisha mpangilio wa kiwango na mabano pamoja.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Fanya 3 + 2³ × 2.",
      steps: [
        {
          move: "Fanya kipeo kwanza: 2³ = 2 × 2 × 2 = 8.",
          why:
            "Kipeo ni kuzidisha kwa ufupi. Kwa hiyo ni kiasi kimoja, na kina kiwango cha juu kuliko shughuli zinazoizunguka.",
        },
        {
          move: "Zidisha 8 kwa 2: 8 × 2 = 16.",
          why:
            "Kuzidisha kuna kiwango cha juu kuliko kujumlisha. Kwa hiyo maliza zao kabla ya kujumlisha 3.",
        },
        {
          move: "Jumlisha 3 kwa zao: 3 + 16 = 19.",
          why:
            "3 iko nje ya zao. Inaongezwa mara moja kwa kiasi chote, si kwa msingi wa kipeo.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Fanya kazi kutoka kushoto kwenda kulia katika usemi wowote, kwa hiyo 2 + 3 × 4 = 20.",
      whyItFails:
        "Kutoka kushoto kwenda kulia husuluhisha usawa. Kunahusika tu na shughuli za kiwango kimoja. Kuzidisha kuna kiwango cha juu kuliko kujumlisha, kwa sababu zao tayari ni kundi la kumi na mbili. Mbili huongezwa kwa hilo mara moja. Kutumia suluhisho la usawa mapema kunajumlisha mbili kwa tatu. Hicho ni usemi tofauti na ule ulioandikwa.",
      correction:
        "Pitia usemi kutafuta kiwango cha juu kabisa kwanza. Mabano huja kwanza. Kisha vipeo. Kisha kuzidisha na kugawanya. Tumia kutoka kushoto kwenda kulia tu wakati shughuli mbili zina kiwango hicho.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, kujumlisha kwanza kwa sababu mbili iko kushoto",
        right: "2 + 3 × 4 = 14, kwa sababu 3 × 4 ni kiasi kimoja cha kumi na mbili",
      },
    },
    {
      id: "m2",
      belief: "Kugawanya kuna kiwango cha juu kuliko kuzidisha, kwa hiyo 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "Kugawanya na kuzidisha vina kiwango kimoja. Hakuna moja lenye nguvu zaidi. Kumi na mbili ikigawanywa kwa tatu ni nne. Kuzidisha nne hiyo kwa mbili kunatoa nane. Kusoma mbili kama sehemu ya kigawanyo kunafanya usemi kuwa kumi na mbili ikigawanywa kwa sita. Hilo ni swali tofauti, lenye jibu tofauti.",
      correction:
        "Shughulikia kuzidisha na kugawanya kama kiwango kimoja. Ndani ya kiwango hicho, fanya kazi kutoka kushoto kwenda kulia. Ishara ya kugawanya inahusika tu na namba iliyo mara moja baada yake. Haichukui kuzidisha kunakofuata.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, kuzidisha kigawanyo kwa mbili kwanza",
        right: "12 ÷ 3 × 2 = 8, kugawanya kwanza kwa sababu kugawanya kuko kushoto",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Fanya 5 + 2 × 6.",
      hint: "Tafuta kiwango cha juu zaidi katika usemi kabla ya kufanya hesabu yoyote.",
      answer: "17, kwa sababu 2 × 6 ni kumi na mbili na tano zaidi kunatoa kumi na saba",
      feedback: {
        correct: "Kuzidisha kulichukuliwa kama kiasi kimoja na kuongezwa mara moja.",
        incorrect:
          "Mbili mara sita ni kumi na mbili, na tano huongezwa kwa kumi na mbili hiyo badala ya mbili.",
      },
    },
    {
      id: "p2",
      prompt: "Fanya (8 − 3) × 4.",
      hint: "Mabano yanasema sehemu ipi ni kiasi kimoja.",
      answer: "20, kwa sababu mabano yanafanya tano na tano mara nne ni ishirini",
      feedback: {
        correct: "Mabano yalifanywa kwanza, kwa hiyo kuzidisha kulihusika na tofauti yote.",
        incorrect:
          "Nane toa tatu ni tano, na mabano yanafanya tofauti hiyo kuwa kiasi kinachozidishwa.",
      },
    },
    {
      id: "p3",
      prompt: "Weka mabano ili 3 + 4 × 5 iwe sawa na 35.",
      hint: "Fanya kazi nyuma kutoka lengo: ni kiasi gani kinachopaswa kuzidishwa kwa tano?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "Mabano yalifanya jumla kuwa kiasi kinachozidishwa, ndicho lengo lililotaka.",
        incorrect:
          "Ili jibu liwe thelathini na tano, saba lazima izidishwe kwa tano, kwa hiyo kujumlisha kunapaswa kuwekwa kwenye mabano.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Hufanya kugawanya kabla ya kujumlisha, kwa sababu kugawanya kuna kiwango cha juu kuliko kujumlisha.",
        "Hutoa matokeo kama 7.",
      ],
      check: { accepted: ["7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anaandika 3 + 4 × 5 = 35 na anasema alijumlisha kwanza kwa sababu kujumlisha kulikuja kwanza katika usemi. Eleza ubaya wake. Toa thamani sahihi. Sema nini kingefanya 35 kuwa sahihi.",
      modelAnswer:
        "Kujumlisha hakuna kiwango cha juu kuliko kuzidisha; nafasi ya alama katika usemi haiamui kiwango chake. Nne mara tano ni kiasi kimoja cha ishirini, na kujumlisha tatu kunatoa 23. Ili thamani iwe 35, saba ingepaswa kuzidishwa kwa tano, ambayo inahitaji kujumlisha kuwekwa kwenye mabano: (3 + 4) × 5 = 35. Mwanafunzi ametumia mpangilio wa kushoto-kulia mahali ambapo hauhusiki.",
      marking: [
        "Husema kuwa kuzidisha kuna kiwango cha juu kuliko kujumlisha bila kujali nafasi.",
        "Hutoa thamani sahihi, 23.",
        "Huandika namna yenye mabano (3 + 4) × 5 na hueleza kuwa inabadilisha kiasi kinachozidishwa.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Fanya 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Hufanya kipeo 2² kama 4 kabla ya kuzidisha.",
        "Huzidisha 3 × 4 = 12, kisha hujumlisha 5 kwa zao kupata 17.",
      ],
      check: { accepted: ["17"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Teksi inatoza £3 ya kudumu pamoja na £2 kwa kila kilometa. Mwanafunzi anafanya nauli ya kilometa saba kama (3 + 2) × 7 = 35 na anasema mabano hayana tofauti. Toa nauli sahihi na ueleze ni kiasi gani mabano yamebadilisha.",
      whyItTransfers:
        "Mwanafunzi lazima asome kanuni iliyoandikwa, aamue ni kiasi gani ni cha kudumu na kipi ni cha kila kilometa, na kuonyesha uamuzi huo kwa mpangilio wa shughuli. Hesabu yoyote kwenye ukurasa haionyeshi kama usomaji huo ulifanyika.",
      answer:
        "Nauli ni £17, kwa sababu 3 + 2 × 7 huzidisha mbili kwa kilometa saba kisha hujumlisha tatu ya kudumu. Mabano yanageuza tano kuwa kiwango cha kila kilometa, yakitoza kiasi cha kudumu mara saba; £3 ya kudumu hutozwa mara moja, kwa hiyo lazima ibaki nje ya kuzidisha.",
      marking: [
        "Hutoa £17.",
        "Hueleza kuwa £2 peke yake inazidishwa na kilometa saba.",
        "Hutaja kile mabano yalibadilisha: yalifanya ada ya kudumu kuwa sehemu ya kiwango.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Fanya 24 ÷ 4 + 2.",
      answer: "8, kwa sababu kugawanya kunatoa sita na mbili zaidi kunatoa nane.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fanya 2 × (7 − 3) + 5.",
      answer: "13, kwa sababu mabano yanatoa nne, mbili mara nne ni nane, na tano zaidi ni kumi na tatu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Fanya 5 + 3 × (8 − 2), ukitaja mpangilio uliofanyia kila sehemu.",
      answer:
        "23. Mabano yanatoa sita, kuzidisha kunatoa kumi na nane, na kujumlisha kunatoa ishirini na tatu; kuzidisha hufanyika kabla ya kujumlisha kunako nje ya mabano.",
      when: "month-later",
    },
  ],

  summary: [
    "Usemi una usomaji mmoja uliokubaliwa. Kila mtu anayeufanya anapata thamani ile ile.",
    "Mabano huja kwanza. Kisha vipeo. Kisha kuzidisha na kugawanya. Kisha kujumlisha na kutoa.",
    "Kuzidisha na kugawanya vina kiwango kimoja. Vilevile kujumlisha na kutoa. Ndani ya kiwango kimoja, fanya kazi kutoka kushoto kwenda kulia.",
    "Unaweza kuongeza mabano kusema kiasi gani unachomaanisha. Kufanya kazi nyuma kutoka lengo kunaonyesha yanapaswa kuwa wapi.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila hatua inatangazwa pamoja na shughuli ikitajwa na kiasi ilichotoa, ili kiwango kisikike kama uamuzi badala ya mpangilio wa alama.",
    },
    {
      need: "dyslexia",
      alternative:
        "Mabano yanaelezwa kwa maneno kando ya usemi, na kila mfano uliofanyiwa hueleza kiasi gani kinachoshughulikiwa kabla hesabu kuonekana.",
    },
    {
      need: "motor",
      alternative:
        "Majibu huandikwa thamani moja kwa wakati, ili usemi ufanywe hatua kwa hatua badala ya kisanduku kimoja kinachohitaji mnyororo wote.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa kwa kufuata maudhui rasmi ya somo la GCSE la hisabati kwa namba.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
