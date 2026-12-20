import type { AuthoredLesson } from "../../../lesson-contract";

export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, namba: vipeo vya namba kamili na sehemu, mizizi, na kanuni za vipeo kwa kuzidisha na kugawanya vipeo",
    level: "Hatua muhimu 3 hadi GCSE Foundation na Higher",
    note:
      "Wigo umetajwa kwa kufuata maudhui rasmi ya somo la GCSE la hisabati kwa namba. Somo linaonyesha kanuni badala ya kudai kukumbuka, na linaweka wazi sharti la msingi sawa. Hakuna maandishi ya muhtasari, kitabu au somo la kibiashara yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Eleza kipeo kama hesabu ya vigawo vinavyojirudia. Fanya kipeo bila kuchukulia kipeo kama kizidishi.",
      evidence:
        "Mwanafunzi anasema 3⁴ ni 3 × 3 × 3 × 3 = 81 badala ya 12, anaeleza kwa nini 2¹⁰ ni 1024 badala ya 20, na anasoma 2x³ kama 2 × x³ badala ya (2x)³.",
    },
    {
      statement:
        "Tumia kanuni za kuzidisha, kugawanya na kipeo cha kipeo kwenye usemi wenye msingi sawa. Sema kwa nini kila kanuni ni kweli.",
      evidence:
        "Mwanafunzi hurahisisha 3a² × 4a³ kuwa 12a⁵, 8x⁵ ÷ 2x² kuwa 4x³ na (2x³)² × x⁴ kuwa 4x¹⁰, akitoa hesabu ya vipeo kutoka nakala zilizoandikwa na akikataa kuunganisha 2³ × 3² kuwa kipeo kimoja.",
    },
    {
      statement:
        "Eleza na ufanye vipeo vya sifuri, hasi na sehemu. Vitoe kutoka kanuni ya kugawanya na kutoka kugeuza kuzidisha.",
      evidence:
        "Mwanafunzi anatoa a⁰ = 1 kutoka aⁿ ÷ aⁿ, anafanya 2⁻³ kama 1/8, na anafanya 27²⁄³ kama 9 kwa kuchukua mzizi wa kubuni kabla ya kupiga mraba, akisema namba ipi ni mzizi na ipi ni kipeo.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Fanya 2 + 3 × 4.",
        answer:
          "14. Kuzidisha huja kabla ya kujumlisha hapa. Kwa hiyo 3 × 4 = 12, kisha 2 + 12 = 14. Kusoma kutoka kushoto kwenda kulia kungelitoa 20. Hilo ni jibu la kagua lijalo.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Fanya (2 + 3) × 4.",
        answer:
          "20. Mabano hufanywa kwanza. 2 + 3 = 5, kisha 5 × 4 = 20. Mabano hubadilisha shughuli ipi inafanya kwanza. Katika somo hili mabano pia hubadilisha msingi wa kipeo.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Karatasi ina unene wa takriban 0.1 mm. Ikunje katikati mara kumi. Rundo lingekuwa na unene wa 0.1 × 2¹⁰ = 102.4 mm. Hiyo ni takriban upana wa mkono wako. Rundo lina tabaka 1024. Halina tabaka 10 × 2 = 20. Namba ndogo iliyoinuliwa hapa inaitwa kipeo. Kipeo huhesabu nakala ngapi unazidisha. Kwa hiyo kuongeza mara mbili mara kwa mara kunakua haraka sana kuliko kuongeza mara kwa mara. Alama hiyo hiyo ya ufupi inaonyesha kwa nini 2⁵ × 2³ = 2⁸. Lakini 2⁵ + 2³ ni 40. Kanuni ya kuzidisha huunganisha nakala. Kujumlisha hakufanyi hivyo.",
    why:
      "Kipeo si shughuli mpya. Ni ufupi wa kuzidisha kwa kurudia. Ndiyo sababu kanuni ni rahisi. Chukua a² × a³. Kuiandika kunatoa nakala tano za a, kwa hiyo hesabu zinaongezwa. Kugawanya a⁵ kwa a² kunaondoa mbili kati ya hizo. (a²)³ ni makundi matatu ya nakala mbili. Kanuni zinatumika tu wakati msingi ni sawa. Nakala za namba tofauti haziwezi kuhesabiwa pamoja. Vipeo vya sifuri, hasi na sehemu si tofauti tatu tofauti. Kipeo a⁰ kinatoka kugawanya kipeo kwa yenyewe. Kipeo a⁻² kinatoka kushusha kutoa chini ya sifuri. Kipeo a¹⁄² kinatoka kuuliza namba ipi ikizidishwa yenyewe inatoa a. Somo linaisha na kagua moja kwa dai lolote lenye shaka. Ingiza namba ndogo. Fanya pande zote mbili.",
  },

  explanation: [
    {
      heading: "Kipeo huhesabu nakala. Hakizidishi.",
      paragraphs: [
        "Alama aⁿ inamaanisha nakala n za a zilizozidishwa pamoja. Kwa hiyo a⁵ = a × a × a × a × a. a ni msingi. Msingi ni namba inayozidishwa. 5 ni kipeo. Jina lingine la kipeo ni namba kipeo (exponent). Kipeo huhesabu nakala. Si kizidishi. 3⁴ = 3 × 3 × 3 × 3 = 81. Si 3 × 4 = 12. Vilevile 2¹⁰ = 1024, si 20. Kufanya kipeo ni kukokotoa thamani yake. Ndiyo sababu vipeo hukua haraka sana. Kuongeza mara mbili kipeo kunapiga mraba thamani, kwa sababu a²ⁿ = (aⁿ)². Kuongeza mara mbili kizidishi kunazidisha matokeo mara mbili tu.",
        "Alama hii tayari iko katika vipimo vya eneo na ujazo. Mraba wenye upande wa 5 cm una eneo 5² = 25 cm². Hiyo ni mraba 5 × 5 wa 1 cm². Mchemraba wenye upande wa 5 cm una ujazo 5³ = 125 cm³. Katika aljebra ufupi huo huo hufanya usemi uwe mfupi. Zao x · x · x ni x³. Kipeo kinamilikiwa na namba iliyoandikwa juu yake tu. Kwa hiyo 2x³ inamaanisha 2 × x³. 2 ni kizidishi (coefficient). Kizidishi ni namba inayozidisha sehemu ya herufi. Mabano hubadilisha msingi. (2x)³ = 8x³, wakati 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Kuzidisha huongeza hesabu. Kugawanya hutoa.",
      paragraphs: [
        "Anza na a² × a³ = (a × a)(a × a × a) = a⁵. Makundi mawili ya nakala yameandikwa moja baada ya lingine. Kwa hiyo hesabu zao zinaongezwa. Kwa jumla aᵐ × aⁿ = aᵐ⁺ⁿ. Hii inatumika tu wakati msingi ni sawa. Sharti hilo si mapambo. 2³ × 2² = 2⁵. Lakini 2³ × 3² haiwezi kuandikwa kama kipeo kimoja. Nakala ni za namba tofauti. Thamani yake ni 8 × 9 = 72, si 6⁵.",
        "Kugawanya kunaondoa nakala. Sasa gawanya a⁵ kwa a². Nakala mbili zinaondoka, na tatu zinabaki. Kwa hiyo aᵐ ÷ aⁿ = aᵐ⁻ⁿ, mradi a si sifuri. Vizidishi hushughulikiwa tofauti na vipeo. Kizidishi si kipeo cha msingi. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Pia 8x⁵ ÷ 2x² = 4x³. Kipeo kilichoinuliwa kwa kipeo kingine huzidisha vipeo. (a²)³ inamaanisha nakala tatu za a². Hiyo ni nakala sita za a. Kwa hiyo (aᵐ)ⁿ = aᵐⁿ. Hii ni kanuni tofauti na kuzidisha. Kuchanganya hizi mbili ni kosa la kawaida zaidi la vipeo.",
      ],
    },
    {
      heading: "Vipeo vya sifuri na hasi vinaendeleza mfumo.",
      paragraphs: [
        "Kanuni ni a⁰ = 1 kwa msingi wowote ambao si sifuri. Si ufafanuzi uliobuniwa kujaza pengo. Gawanya aⁿ kwa aⁿ. Hiyo inatoa aⁿ⁻ⁿ = a⁰. Kwa mfano 5³ ÷ 5³ = 125 ÷ 125 = 1. Kwa hiyo 5⁰ = 1. Msingi haupaswi kuwa sifuri. 0ⁿ ÷ 0ⁿ ingegawanya kwa sifuri. 0⁰ haijafafanuliwa. Thamani haijafafanuliwa wakati kanuni inapotoa jibu kabisa. Sifuri kwa kipeo hasi haijafafanuliwa kwa sababu hiyo hiyo.",
        "Kipeo hasi kinamaanisha kigeuzi (reciprocal). Kigeuzi ni 1 ikigawanywa kwa namba. Kipeo hasi si thamani hasi. Kanuni ya kutoa inaendelea chini ya sifuri. 2² ÷ 2⁵ = 2⁻³. Mgawanyo huo huo ni 4 ÷ 32 = 1/8. Kwa hiyo 2⁻³ = 1/8. Kwa jumla a⁻ⁿ = 1/aⁿ, mradi a si sifuri. Matokeo ni chanya wakati a ni chanya. Vipeo vinavyoshuka vya 2 vinaonyesha mfumo bila aljebra. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Kila muhula ni nusu ya uliotangulia. Kipeo hasi husogeza kipeo chini ya mstari wa sehemu. Hakibadilishi ishara ya jibu.",
      ],
    },
    {
      heading: "Kipeo cha sehemu ni mzizi. Mitego miwili inabaki.",
      paragraphs: [
        "Kipeo cha sehemu kinamaanisha mzizi. Mzizi ni namba inayozidishwa yenyewe kutoa msingi. Mzizi wa mraba wa a ukipigwa mraba unatoa a. Mzizi wa kubuni wa a ukipigwa kubuni unatoa a. Mzizi wa nne wa a hutoa a ukitumika mara nne. Ikiwa a¹⁄² × a¹⁄² = a¹, basi a¹⁄² ikizidishwa yenyewe inatoa a. Kwa hiyo a¹⁄² = √a, kwa a ≥ 0. Asili ya sehemu ni mzizi. Kiasi ni kipeo. Kwa hiyo aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Kisha 16³⁄⁴ = (⁴√16)³ = 2³ = 8. Mzizi wa nne wa 16 ni 2. Kisha 2 kwa kipeo cha tatu ni 8. Pia 27²⁄³ = (³√27)² = 3² = 9. Kipeo cha sehemu hakimaanishi kuzidisha kwa sehemu. 16³⁄⁴ ni 8, si 12.",
        "Mitego miwili inabaki baada ya kanuni zote zilizo juu. Ya kwanza ni kipeo kinamilikiwa na nini. 2x³ inamaanisha 2 × x³. Lakini (2x)³ inamaanisha (2x)(2x)(2x) = 8x³. Kwa x = 2 ya kwanza ni 16 na ya pili ni 64. Mabano yaliyokosekana si tofauti ndogo. Mtego wa pili ni kutumia kanuni kwenye shughuli isiyo sahihi. Kuzidisha kunatoa a² × a³ = a⁵. Lakini a² + a³ si a⁵. Kwa a = 2 ni 4 + 8 = 12, wakati a⁵ ni 32. Kanuni ikiwa na shaka, ingiza namba ndogo. Kuingiza kunamaanisha kuweka namba mahali pa herufi. Kisha fanya pande zote mbili. Kanuni inayoshindikana kwa a = 2 si kanuni.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a ni namba isiyojulikana, bila kipimo; kipeo kinaonyesha ni mara ngapi namba hiyo inazidishwa yenyewe. Inasema kwamba a² × a³ = a⁵ kwa sababu mraba na mchemraba huunganisha nakala, na (a²)³ = a⁶ kwa sababu vipeo huzidishwa.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "Mstari wa kwanza una nakala mbili, kisha nakala tatu. Hiyo ni tano kwa jumla, kwa hiyo vipeo vinaongezwa. Mstari wa pili unaondoa mbili kati ya nakala tano. Tatu zinabaki, kwa hiyo vipeo vinatolewa. Mstari wa tatu ni makundi matatu ya nakala mbili. Hiyo ni sita kwa jumla, kwa hiyo vipeo vinazidishwa. Kizidishi 3 × 4 ni tofauti. Kinahesabu muhula mzima, si nakala za a.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Kipeo chanya huonyesha kuzidisha namba yenyewe, na kipeo cha sifuri huonyesha 1. Inaonyesha kwamba 2⁵ = 32, 2⁰ = 1, na vipeo hasi kama 2⁻¹ = 1/2 humaanisha kugawanya.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   kila muhula ni uliotangulia ukigawanywa kwa 2",
      caption:
        "Kila hatua inagawanya kwa 2. Kupita 2¹ kunalazimisha 2⁰ = 1. Kisha 2⁻¹ = 1/2 na 2⁻² = 1/4. Thamani zinabaki chanya. Kipeo tu kinakuwa hasi. Kipeo hasi kinaonyesha kugawanya, si namba hasi.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a ni namba isiyojulikana, bila kipimo; kipeo cha sehemu kinaonyesha mzizi kama mzizi wa pili au wa tatu. Inasema kwamba 16³⁄⁴ = (⁴√16)³ = 8 na aᵐ⁄ⁿ = (ⁿ√a)ᵐ, kwa hiyo mzizi huchukuliwa kwanza.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "Mpangilio ni chaguo, si kanuni. Unaweza kuchukua mzizi kabla au baada ya kipeo. Kuchukua mzizi kwanza kunabakiza namba ndogo. Mzizi wa nne wa 16 ni 2, kisha 2³ ni 8. Kuinua kwanza kungelitoa mzizi wa nne wa 4096. Hiyo ni 8 ile ile, lakini ngumu kuiona.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Rahisisha 3a² × 4a³. Kagua matokeo kwa a = 2.",
      steps: [
        {
          move: "Zidisha vizidishi: 3 × 4 = 12.",
          why:
            "Kizidishi kinahesabu nakala kamili za a² na a³. Si kipeo cha a, kwa hiyo kanuni ya vipeo haiihusiki. Kinazidisha peke yake.",
        },
        {
          move: "Jumlisha vipeo vya msingi sawa: a² × a³ = a²⁺³ = a⁵.",
          why:
            "Andika nakala. (a × a)(a × a × a) ni nakala tano za a. Ishara ya kuzidisha imeunganisha makundi tayari. Kwa hiyo hesabu zinaongezwa, hazizidishwi.",
        },
        {
          move: "Unganisha sehemu mbili: 3a² × 4a³ = 12a⁵.",
          why:
            "Usemi ni namba mara kipeo. Kizidishi na kipeo vinazidishwa, havijumlishwi. Kuandika 12a⁵ kunabakiza kizidishi nje ya kipeo. Ndicho usemi wa awali ulimaanisha.",
        },
        {
          move: "Kagua kwa a = 2. Usemi wa awali ni 3 × 4 × 4 × 8 = 384. Na 12a⁵ ni 12 × 32 = 384.",
          why:
            "Kuingiza namba kunahesabu usemi wa awali na jibu kando. Kizidishi kisicho sahihi au kipeo kisicho sahihi kingetoa namba mbili tofauti. Kazi nadhifu haiwezi kuficha hilo, kwa sababu 12 na 5 zote lazima zibaki.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Rahisisha (2x³)² × x⁴. Kagua matokeo kwa x = 2.",
      steps: [
        {
          move: "Piga mraba kizidishi. Zidisha mara mbili kipeo kilicho ndani ya mabano. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "Mabano yanafanya 2x³ kuwa msingi. Kwa hiyo kipeo kinahusika na sehemu zote mbili: (2x³)(2x³). Kizidishi kinapigwa mraba. Kipeo kinazidishwa, kwa sababu nakala tatu zikiwa mraba ni nakala sita.",
        },
        {
          move: "Zidisha kwa x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "Mis ingi yote sasa ni x. Kwa hiyo kanuni ya kuzidisha inaongeza hesabu. Nakala sita na nne hufanya kumi. Kizidishi 4 kinabaki kama kilivyo. Kipeo x⁴ hakina kizidishi chake zaidi ya 1.",
        },
        {
          move: "Kagua kwa x = 2. (2 × 8)² = 256, kisha 256 × 16 = 4096. Na 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "Ukaguzi unafanya shughuli za awali kwa mpangilio wao wa awali. Hiyo inajumuisha mabano. Kwa hiyo unakamata kipeo kwenye msingi usio sahihi. Pia unakamata kipeo kilichoongezwa badala ya kuzidishwa.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Fanya 27²⁄³ bila kikokotoo.",
      steps: [
        {
          move: "Soma asili kama mzizi. 27¹⁄³ = ∛27 = 3, kwa sababu 3³ = 27.",
          why:
            "Asili 3 inauliza namba ipi inapigwa kubuni kutoa 27. Hicho ni mzizi wa kubuni. Kuupata kwanza kunabakiza namba ndogo.",
        },
        {
          move: "Soma kiasi kama kipeo. Inua mzizi kwa kipeo 2, kwa hiyo 3² = 9.",
          why:
            "Kiasi huhesabu nakala ngapi za mzizi unazidisha. Mzizi kwanza, kisha mraba, kunatoa jibu lile lile. Hesabu ni rahisi kwa njia hii.",
        },
        {
          move: "Kagua kwa kugeuza kipeo. 9³⁄² = (√9)³ = 3³ = 27. Hiyo inarudisha msingi, kwa hiyo 27²⁄³ = 9 inalingana.",
          why:
            "Vipeo 2/3 na 3/2 vinazidishwa kutoa 1. Kwa hiyo kimoja hufuta kingine, na msingi lazima urudi. Mzizi usio sahihi au kipeo kisicho sahihi hakungeweza kurudisha 27.",
        },
        {
          move: "Toa matokeo: 27²⁄³ = 9. Asili 3 ilitoa mzizi 3. Kiasi 2 kilitoa mraba 9.",
          why:
            "Kusema sehemu ipi ya kipeo ilitoa namba ipi kunafanya njia iweze kutumika tena. 9 si bahati nasibu ya 27. Ni mzizi wa kubuni uliopigwa mraba.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, kwa sababu huzidisha vipeo unapozidisha vipeo.",
      whyItFails:
        "Ishara ya kuzidisha imeunganisha makundi mawili ya nakala tayari. Kwa hiyo hesabu zinaongezwa. (a × a)(a × a × a) ni nakala tano, si sita. Kuzidisha vipeo ni kanuni ya kipeo cha kipeo. (a²)³ = a⁶ ni usemi tofauti. Jaribu a = 2. Kisha a² × a³ ni 4 × 8 = 32. Hiyo ni 2⁵, si 2⁶ = 64.",
      correction:
        "Jumlisha vipeo unapozidisha vipeo vya msingi sawa. Toa unapogawanya. Zidisha tu kwa kipeo cha kipeo. Kanuni tatu zikichanganyika, kagua kwa msingi mdogo.",
      contrast: {
        wrong: "a² × a³ = a⁶, kwa hiyo 2² × 2³ = 64",
        right: "a² × a³ = a⁵, kwa hiyo 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² ni namba hasi, kwa sababu kipeo ni hasi.",
      whyItFails:
        "Ishara ya kipeo inaonyesha kugawanya. Haiweki ishara ya thamani. Endelea na vipeo vinavyoshuka vya 2. 2⁰ = 1, 2⁻¹ = 1/2 na 2⁻² = 1/4. Vyote ni chanya. Kipeo hasi husogeza kipeo chini ya mstari wa sehemu. Kwa hiyo a⁻² = 1/a². Kwa msingi chanya hiyo ni chanya.",
      correction:
        "Andika kipeo hasi kama kigeuzi kabla ya kukifanya. Kanuni ni a⁻ⁿ = 1/aⁿ. Kisha chukua ishara kutoka msingi, si kutoka kipeo. Msingi hasi kwa kipeo cha sawa ni chanya. Hiyo ni kanuni tofauti kuhusu msingi.",
      contrast: {
        wrong: "2⁻² = −4, kwa sababu kipeo ni hasi",
        right: "2⁻² = 1/2² = 1/4, ambayo ni chanya",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, kwa sababu kipeo kinahusika na muhula wote.",
      whyItFails:
        "Kipeo kinamilikiwa na namba iliyoandikwa juu yake tu. Katika 2a³ msingi ni a. Kizidishi 2 kiko nje ya kipeo. Katika (2a)³ mabano yanafanya 2a kuwa msingi. Kwa hiyo 2 pia inapigwa kubuni. Kwa a = 2, 2a³ ni 2 × 8 = 16. Na (2a)³ ni 4³ = 64.",
      correction:
        "Andika mabano wakati kizidishi kiko ndani ya kipeo. Soma 2a³ kama 2 × a³. Soma (2a)³ kama 2³ × a³ = 8a³. Kuweka thamani kunaonyesha tofauti mara moja.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, wakati (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Andika 5⁴ × 5³ kama kipeo kimoja.",
      hint:
        "Msingi ni sawa katika vigawo vyote viwili. Hesabu nakala za 5: nne katika kipeo cha kwanza na tatu katika cha pili.",
      answer:
        "5⁷. Nakala ni 5 × 5 × 5 × 5 na 5 × 5 × 5, saba kwa jumla, kwa hiyo vipeo vinaongezwa: 4 + 3 = 7. Thamani ni 78,125, ambayo ni 5⁷.",
      feedback: {
        correct:
          "Ulijumlisha hesabu kwa sababu mis ingi ililingana, ndiyo kanuni ya kuzidisha inavyosema.",
        incorrect:
          "Jumlisha vipeo badala ya kuvizidisha: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Nakala nne na tatu hufanya nakala saba, wakati 5¹² ingekuwa makundi manne ya nakala tatu, usemi tofauti.",
      },
    },
    {
      id: "p2",
      prompt: "Rahisisha 8x⁵ ÷ 2x².",
      hint:
        "Gawanya vizidishi kando na vipeo vya x, kisha toa vipeo kwa sababu shughuli ni kugawanya.",
      answer:
        "4x³. Vizidishi vinatoa 8 ÷ 2 = 4, na vipeo vinatoa x⁵⁻² = x³. Kagua kwa x = 2: 8 × 32 = 256 na 2 × 4 = 8, kwa hiyo kiasi ni 32, ambayo ni 4 × 8 = 4x³.",
      feedback: {
        correct:
          "Ulitenganisha kizidishi na kipeo na ukatoa vipeo, kisha ukakagua matokeo kwa namba.",
        incorrect:
          "Gawanya vizidishi na utoe vipeo: 8 ÷ 2 = 4 na 5 − 2 = 3, kwa hiyo jibu ni 4x³. Kuzidisha vipeo kungechukulia kugawanya kama kipeo cha kipeo, jambo ambalo si hivyo.",
      },
    },
    {
      id: "p3",
      prompt: "Fanya 2⁻³ na 16¹⁄².",
      hint:
        "Kipeo hasi kinamaanisha kigeuzi, kwa hiyo andika 2⁻³ kama 1/2³ kabla ya kufanya. Nusu ya kipeo inamaanisha mzizi wa mraba.",
      answer:
        "2⁻³ = 1/2³ = 1/8, ambayo ni 0.125. 16¹⁄² = √16 = 4, kwa sababu 4 × 4 = 16. Hakuna jibu hasi: kipeo hasi kilionyesha kugawanya, na kipeo cha sehemu kilionyesha mzizi.",
      feedback: {
        correct:
          "Uliandika kipeo hasi kama kigeuzi na kipeo cha sehemu kama mzizi kabla ya kufanya hesabu yoyote.",
        incorrect:
          "Andika upya kwanza: 2⁻³ = 1/2³ = 1/8, si −8, na 16¹⁄² = √16 = 4. Ishara ya kipeo na ukubwa wa kipeo vina kazi tofauti.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini a⁰ = 1, kwa a ≠ 0. Eleza kwa nini a⁻² = 1/a². Tumia kanuni ya kugawanya na mfano wa namba katika kila hali.",
      modelAnswer:
        "Anza na kanuni ya kugawanya, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Inatumika kwa a ≠ 0, kwa sababu kugawanya kwa sifuri haijafafanuliwa. Ikiwa m na n ni sawa, kanuni inatoa aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Andika mgawanyo huo. Ni namba iliyogawanywa yenyewe, ambayo ni 1. Kwa hiyo a⁰ lazima iwe 1. Kwa mfano 5³ ÷ 5³ = 125 ÷ 125 = 1. Kanuni inatoa 5³⁻³ = 5⁰. Kwa hiyo 5⁰ = 1. Sasa gawanya kipeo kidogo kwa kikubwa. a² ÷ a⁴ = a²⁻⁴ = a⁻². Ukiandika, mgawanyo unaondoa nakala mbili na kubakiza 1/a². Kwa hiyo a⁻² = 1/a². Kwa mfano 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. Kanuni inatoa 3⁻², kwa hiyo 3⁻² = 1/9. Kipeo hasi kinatoka kutoa kipeo kikubwa kutoka kidogo. Kinaonyesha kigeuzi. Si thamani hasi.",
      marking: [
        "Husema kanuni ya kugawanya na sharti a ≠ 0.",
        "Hutoa a⁰ kutoka aⁿ ÷ aⁿ na mfano wa namba kama 5³ ÷ 5³ = 1.",
        "Hutoa a⁻² kutoka kipeo kidogo kilichogawanywa kwa kikubwa, au kwa kuendeleza mfumo chini ya sifuri.",
        "Hutoa mfano wa namba kama 3⁻² = 1/9 na husema kuwa thamani ni chanya, si hasi.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Rahisisha 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Huzidisha vizidishi: 4 × 3 = 12.",
        "Hujumlisha vipeo vya msingi sawa: 2 + 5 = 7, ikitoa 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Fanya 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Huchukua mzizi wa kubuni kwanza: 27¹⁄³ = 3.",
        "Hupiga mraba mzizi: 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Uvumi unaanza na mtu mmoja. Katika kila saa, kila mtu aliyeusikia saa iliyotangulia anawaambia watu watatu wapya. Andika idadi inayousikia katika saa n kama kipeo. Ni wangapi wanausikia katika saa 4, na ni watu wangapi kwa jumla wameusikia kufikia hapo, akiwemo mtu wa kwanza? Baada ya saa ngapi idadi inayousikia katika saa moja inazidi 100 kwa mara ya kwanza? Eleza kwa nini jibu si 3n. Eleza kwa nini jumla si 3⁵.",
      whyItTransfers:
        "Somo linafanya vipeo kimoja na kurahisisha usemi wa aljebra. Hapa mwanafunzi lazima atengeneze mfano kwa kipeo, ahesabu saa moja na jumla inayoongezeka, atafute saa ya kwanza inayopita kizingiti, na aeleze makosa mawili tofauti — kuchukulia ukuaji kama mfuatano wa kujumlisha na kuchukulia jumla kama kipeo kinachofuata. Kanuni za vipeo ni za kawaida; kutengeneza usemi na kutenganisha hesabu ya saa na jumla inayoendelea ni jipya.",
      answer:
        "Saa 0 ina mtu 1 = 3⁰, saa 1 ina 3 = 3¹, saa 2 ina 9 = 3², kwa hiyo saa n ina wasikilizaji wapya 3ⁿ. Saa 4 ina 3⁴ = 81. Jumla kufikia saa 4 ni 1 + 3 + 9 + 27 + 81 = 121, ambayo ni (3⁵ − 1)/2. Saa 4 inatoa 81, chini ya 100, na saa 5 inatoa 3⁵ = 243, juu ya 100, kwa hiyo idadi ya kila saa inazidi 100 kwa mara ya kwanza katika saa 5. Jibu si 3n: katika saa 4 hiyo ingekuwa 12, kwa sababu inajumlisha watatu kila saa badala ya kuzidisha wasikilizaji wa saa iliyotangulia kwa tatu. Jumla si 3⁵ = 243: hiyo ni idadi inayousikia katika saa 5 peke yake, wakati jumla inahesabu kila saa akiwemo wa kwanza, kwa hiyo ni 121.",
      marking: [
        "Huandika idadi ya kila saa kama 3ⁿ, akitaja 3 kama kizidishi na n kama idadi ya saa.",
        "Hukesabu 3⁴ = 81 kwa saa 4.",
        "Hujumlisha saa kupata 121, au hutumia (3⁵ − 1)/2, na hutenganisha jumla inayoendelea na hesabu ya saa.",
        "Hutafuta saa 5 kama saa ya kwanza juu ya 100 (243) na hueleza kwa nini 3n na 3⁵ zote si majibu sahihi kwa maswali tofauti.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Andika a⁵ ÷ a² kama kipeo kimoja, na useme vipeo vinafanyiwa shughuli gani.",
      answer:
        "a³, kwa sababu nakala tano za a zikigawanywa kwa nakala mbili zinaondoa mbili na kubakiza tatu. Vipeo vinatolewa: 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "7⁰ ni nini, na kwa nini si 0?",
      answer:
        "7⁰ = 1. Kugawanya 7ⁿ kwa 7ⁿ kunatoa 7ⁿ⁻ⁿ = 7⁰, na namba isiyo sifuri ikigawanywa yenyewe ni 1. Thamani si 0 kwa sababu kipeo huhesabu nakala; nakala sifuri za kigawo huacha utambulisho wa kuzidisha, 1, si kitu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Fanya 25¹⁄² na 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, kwa sababu 5² = 25. 8¹⁄³ = ∛8 = 2, kwa sababu 2³ = 8. Asili ya kipeo cha sehemu ni mzizi.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ inamaanisha nakala n za a zilizozidishwa pamoja. Kipeo huhesabu nakala. Si kizidishi, kwa hiyo 3⁴ = 81, si 12.",
    "Kuzidisha vipeo vya msingi sawa huongeza vipeo. Kugawanya hutoe. Kipeo cha kipeo huzidisha vipeo. Mis ingi tofauti haiwezi kuunganishwa.",
    "a⁰ = 1 kwa a ≠ 0, kwa sababu aⁿ ÷ aⁿ = 1. Na a⁻ⁿ = 1/aⁿ. Kwa hiyo kipeo hasi kinamaanisha kigeuzi. Hakimaanishi thamani hasi.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Asili ni mzizi. Kiasi ni kipeo. Kwa hiyo 27²⁄³ = 9.",
    "Kipeo kinamilikiwa na msingi wake tu. 2x³ = 2 × x³, wakati (2x)³ = 8x³. Kanuni ikiwa na shaka, ingiza namba ndogo. Kisha fanya pande zote mbili.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila kipeo pia huandikwa kwa maneno katika sentensi inayoizunguka (a kwa kipeo cha 5, mzizi wa kubuni wa 27), na kila upanuzi hutolewa kama orodha ya vigawo, ili jibu lolote lisitegemee kusoma nafasi ya juu.",
    },
    {
      need: "low-vision",
      alternative:
        "Vipeo na mizizi huandikwa katika maandishi ya kusoma kwa ukubwa aliochagua mwanafunzi, na kanuni tatu hurudiwa kama orodha wazi badala ya kuwa ndani ya mchoro au lebo ndogo tu.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kila kanuni hutolewa kwenye mstari wake na sharti la msingi sawa kando yake, na ukaguzi wa namba ni utaratibu wa hatua mbili: ingiza thamani ndogo, fanya pande zote mbili, linganisha.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yote ya mazoezi na tathmini huandikwa. Hakuna kuvuta, kuchora au kuchagua kipeo kinachohitajika kuonyesha njia.",
    },
    {
      need: "no-audio",
      alternative:
        "Mafundisho ya somo yamo yote katika maandishi. Video ya hiari ya mpango haihitajiki kwa lengo lolote, na hali ya manukuu yake imeonyeshwa kuwa haijulikani badala ya kuelezwa kuwa na manukuu.",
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
        "Maelezo yote, mifano, mazoezi, tathmini na zoezi la uenezaji wa uvumi ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa kwa kufuata maudhui rasmi ya somo la GCSE la hisabati kwa namba: vipeo vya namba kamili na sehemu.",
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
