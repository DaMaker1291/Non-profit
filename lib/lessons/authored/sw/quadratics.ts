import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Mwalimu asilia wa Kiswahili bado hajakagua.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, aljebra: milinganyo ya mraba na grafu",
    level: "Hatua muhimu 4, GCSE Higher",
    note:
      "Wigo umetajwa dhidi ya maudhui ya hisabati ya GCSE yaliyochapishwa. Hakuna maandishi ya muhtasari au kitabu cha kiada yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Tatua mlinganyo wa mraba kwa kutenganisha kwa vigawo (factorise). Eleza kwa nini zao lenye thamani ya sifuri hugawanyika kuwa milinganyo miwili rahisi.",
      evidence:
        "Akipewa x² jumlisha tano x jumlisha sita sawa na sifuri, mwanafunzi huandika vigawo viwili, huweka kila kigawo sawa na sifuri, na kueleza kwamba zao linaweza kuwa sifuri tu ikiwa angalau kigawo kimoja ni sifuri.",
    },
    {
      statement:
        "Amua kama mlinganyo wa mraba una suluhu mbili, moja au hakuna suluhu halisi. Tumia kibaguzi (discriminant) kuamua. Unganisha idadi hiyo na grafu.",
      evidence:
        "Kwa x² toa nne x jumlisha tano sawa na sifuri, mwanafunzi huhesabu kibaguzi kama hasi nne, husema hakuna mizizi halisi, na kusema parabola haivuki mhimili wa x.",
    },
    {
      statement:
        "Geuza umbo au hali halisi kuwa mlinganyo wa mraba. Kataa suluhu ambalo hali haiwezi kuruhusu.",
      evidence:
        "Kwa mstatili ambao urefu wake ni sentimita tano zaidi ya upana wake na eneo lake ni sentimita za mraba ishirini na nne, mwanafunzi huunda x mara x jumlisha tano sawa na ishirini na nne, huitatua, na kukataa mzizi hasi kwa sababu upana hauwezi kuwa hasi.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Panua (x + 2)(x + 3).",
        answer:
          "x² jumlisha tano x jumlisha sita. Kila muhula katika mabano ya kwanza huzidishwa na kila muhula katika mabano ya pili. Kisha mihula miwili ya x huunganishwa.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Grafu ya y sawa na x² inaonekanaje? Inavuka mhimili wa x wapi?",
        answer:
          "Ni mkunjo wenye umbo la U, unaoitwa parabola. Khatua yake ya chini iko kwenye asili. Inagusa mhimili wa x kwenye x sawa na sifuri. Haivuki mahali pengine popote.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Bustani ya mstatili ina urefu wa mita tano zaidi ya upana wake. Eneo lake ni mita za mraba ishirini na nne. Unaweza kukisi upana na kuendelea kuangalia. Kuna njia bora. Ita upana x. Eneo ni x mara x jumlisha tano. Weka hilo sawa na ishirini na nne. Mlinganyo unaopata ni mlinganyo wa mraba. Kuutatua kunakupa upana mmoja unaofaa.",
    why:
      "Mlinganyo wa mraba si fomula ya kukumbuka. Ni kiungo kati ya kiasi mbili. Kimoja kinategemea mraba wa kingine. Kwa hiyo grafu yake ni mkunjo, si mstari mnyoofu. Mkunjo unaweza kuvuka mhimili wa x mara mbili, mara moja, au bila kuvuka kabisa. Mikato hiyo ndiyo suluhu. Umbo lililotenganishwa kwa vigawo, mraba uliokamilishwa na kibaguzi vyote vinasoma mkunjo huo huo. Kila kimoja hujibu swali tofauti. Somo hili linafundisha kila kimoja kinakuambia nini. Kisha njia usiyoijua bado ni tatizo unaloweza kuanza.",
  },

  explanation: [
    {
      heading: "Mlinganyo wa mraba hueleza mkunjo. Mizizi yake ni mahali mkunjo unakutana na mhimili",
      paragraphs: [
        "Msemo wa mraba una muhula wa x² kama kipeo chake cha juu. Mfano mmoja ni x² jumlisha tano x jumlisha sita. Grafu yake ni parabola. Hiyo ni mkunjo laini wenye umbo la U. Hufunguka juu wakati kizidishi cha x² ni chanya. Hufunguka chini wakati kizidishi hicho ni hasi. Kizidishi ni namba iliyo mbele ya herufi. Suluhu za mlinganyo ni thamani za x ambapo mkunjo unavuka mhimili wa x. Katika nukta hizo msemo ni sawa na sifuri. Thamani hizo pia huitwa mizizi. Mkunjo unaweza kuvuka mara mbili, kugusa mara moja, au kukosa mhimili. Kwa hiyo mlinganyo wa mraba unaweza kuwa na suluhu halisi mbili, moja, au hakuna. Suluhu halisi ni thamani unayoweza kuipanga kwenye mstari.",
        "Picha hiyo hukagua kila jibu la aljebra. Ikiwa kutenganisha kwa vigawo kunatoa mizizi miwili, parabola inapaswa kuvuka kwenye thamani hizo mbili. Kibaguzi ni namba inayotokana na vizidishi. Ni b² toa nne a c. Hueleza ni mizizi mingapi halisi ipo. Kibaguzi hasi kinamaanisha mkunjo uko juu ya mhimili au chini yake. Jibu lisilokubaliana na picha si kosa dogo. Mojawapo ya maelezo hayo mawili si sahihi. Kutokukubaliana huko ni taarifa unayohitaji. Mikato hiyo pia ina jina. Huitwa ikatizo la x (x-intercepts).",
      ],
    },
    {
      heading: "Kutenganisha kwa vigawo hufanya kazi kwa sababu zao ni sifuri tu wakati kigawo ni sifuri",
      paragraphs: [
        "Ukweli huu huitwa sifa ya zao la sifuri (zero product property). Ikiwa namba mbili zinazidiana kupata sifuri, angalau moja yake lazima iwe sifuri. Tuseme x jumlisha mbili mara x jumlisha tatu sawa na sifuri. Basi mabano moja lazima yawe sifuri. Aidha x jumlisha mbili ni sifuri, au x jumlisha tatu ni sifuri. Hiyo inatoa x sawa na hasi mbili au x sawa na hasi tatu. Hatua hiyo si hila ya alama ya sawa. Ni ukweli kuhusu kuzidisha. Hugeuza mlinganyo mmoja wa mraba kuwa milinganyo miwili ya mstari. Mlinganyo wa mstari una x kwa kipeo cha kwanza tu.",
        "Kutenganisha kwa vigawo huandika jumla kama zao. Hugeuza upanuzi, unaozidisha mabano. Panua x jumlisha mbili mara x jumlisha tatu. Unapata x² jumlisha tano x jumlisha sita. Kwa hiyo mlinganyo wa mraba unaweza kuandikwa tena kama zao. Kigezo kisichobadilika (constant) na kizidishi cha kati lazima vitokane na jozi moja. Kigezo kisichobadilika ni namba isiyo na herufi. Jozi lazima izidiane kupata kigezo kisichobadilika. Pia lazima ijumlishe kupata kizidishi cha x. Wakati kizidishi cha x² si kimoja, jozi lazima ihesabu hicho pia. Ndiyo sababu kupanua vigawo tena si hiari. Ndiyo njia ya kujua kuwa ni sahihi.",
      ],
    },
    {
      heading: "Kukamilisha mraba na kibaguzi hujibu maswali tofauti",
      paragraphs: [
        "Kukamilisha mraba huandika mlinganyo wa mraba upya kuzunguka kigeuko chake (turning point). Kigeuko ni khatua ya chini au ya juu kwenye mkunjo. Chukua nusu ya kizidishi cha x. Ipe mraba. Iongeze na uiondoe, ili thamani isibadilike. Sasa x² jumlisha sita x jumlisha tano ni x jumlisha tatu² toa nne. Mabano yanaonyesha thamani ndogo zaidi. Ni hasi nne, kwenye x sawa na hasi tatu. Nukta hiyo inaitwa kilele (vertex). Kiwango cha juu ni thamani ya juu zaidi. Kiwango cha chini ni thamani ya chini zaidi. Tumia umbo hili wakati swali linauliza kiwango cha juu au cha chini. Pia hujibu swali la kigeuko. Mstari wima unaopita kwenye kilele ni mhimili wa ulinganifu. Mkunjo ni mfano wa kioo kila upande.",
        "Kibaguzi kinakuambia ni mizizi mingapi halisi ipo. Huhitaji kuipata. Ni b² toa nne a c, namba hiyo hiyo ya awali. Kipeo cha pili cha namba ni thamani ambayo mraba wake ni namba hiyo. Thamani chanya hutoa mizizi miwili. Sifuri hutoa mzizi mmoja unaorudiwa. Mzizi unaorudiwa ni thamani moja inayotumika mara mbili. Thamani hasi haitoi mizizi halisi. Ni ukaguzi wa grafu na wa utenganishaji kwa vigawo. Si mbadala wa chochote kati ya hivyo viwili. Mwanafunzi anayejua maumbo yote matatu anaweza kuchagua ule swali linalohitaji. Hapaswi kutumia njia pekee anayoikumbuka.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; x² ni mraba wa x, na x² + 5x + 6 hutoa (x + 2)(x + 3). Inasema kwamba 2 na 3 huzidisha kupata 6 na kujumlisha kupata 5.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "Kupanua upande wa kulia hurudisha upande wa kushoto kwa usahihi. Mzizi ni thamani inayofanya kila mabano kuwa sifuri. Kwa hiyo mizizi ni hasi mbili na hasi tatu. Si chanya mbili na chanya tatu.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; kupanua mabano huzidisha kila muhula wa kwanza kwa kila muhula wa pili. Inaonyesha kwamba (x + 2)(x + 3) = x² + 5x + 6, na x² ni mraba wa x.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Kila muhula katika mabano ya kwanza hukutana na kila muhula katika mabano ya pili. Zao nne ni x², mbili x, tatu x na sita. Mihula miwili ya x ni zao tofauti ambazo zinajumlishwa. Ndiyo sababu kizidishi cha kati ni tano.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni namba isiyojulikana, bila kipimo; a, b na c ni vizidishi, bila kipimo; b² ni mraba wa b. Inasema kwamba x = (−b ± √Δ)/2a, ambapo Δ = b² − 4ac ni kibaguzi na √Δ ni mzizi wa pili.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "Kibaguzi chanya hutoa mizizi miwili halisi. Sifuri hutoa mzizi mmoja unaorudiwa. Kibaguzi hasi hakitoi mizizi halisi. Fomula bado hufanya kazi, lakini mzizi wa pili wa namba hasi si halisi.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Tatua x² + 5x + 6 = 0 kwa kutenganisha kwa vigawo.",
      steps: [
        {
          move:
            "Tafuta namba mbili. Lazima zizidiane kupata sita na kujumlisha kupata tano. Hapa ni mbili na tatu.",
          why:
            "Kigezo kisichobadilika ni zao la namba mbili zilizo kwenye mabano. Kizidishi cha x ni jumla yake. Kagua masharti yote mawili kabla ya kuandika mabano. Hiyo huzuia jozi inayotimiza moja tu.",
        },
        {
          move: "Andika mlinganyo wa mraba kama (x + 2)(x + 3) = 0.",
          why:
            "Kupanua hurudisha x² jumlisha tano x jumlisha sita. Kwa hiyo umbo lililotenganishwa kwa vigawo ni sawa na hilo. Mlinganyo haujabadilika. Ni namna ya kuuandika tu iliyobadilika.",
        },
        {
          move:
            "Tumia sifa ya zao la sifuri. Chukua x + 2 = 0. Chukua x + 3 = 0. Kwa hiyo x = −2 au x = −3.",
          why:
            "Zao ni sifuri tu wakati kigawo kimoja ni sifuri. Kwa hiyo kila mabano hutoa mlinganyo wa mstari. Kutatua yote mawili hutoa mizizi yote miwili. Mizizi ni hasi kwa sababu kila mabano limewekwa sawa na sifuri.",
        },
      ],
      answer: "x = −2 au x = −3",
    },
    {
      id: "w2",
      prompt:
        "Mstatili una urefu wa sentimita tano zaidi ya upana wake. Eneo lake ni sentimita za mraba 24. Tafuta upana wake.",
      steps: [
        {
          move:
            "Acha upana uwe x. Urefu ni x + 5. Andika mlinganyo wa eneo x(x + 5) = 24.",
          why:
            "Eneo ni upana mara urefu. Taja upana kwanza. Kisha urefu unaweza kuandikwa kwa kigeu kilekile. Kwa hiyo mlinganyo una kitu kisichojulikana kimoja, si viwili.",
        },
        {
          move:
            "Panua na panga upya: x² + 5x − 24 = 0. Kisha tenganisha kwa vigawo kama (x + 8)(x − 3) = 0.",
          why:
            "Mlinganyo lazima kwanza uwe sawa na sifuri. Ndipo tu unaweza kutumia sifa ya zao la sifuri. Nane na hasi tatu zinazidiana kupata hasi ishirini na nne. Pia zinajumlisha kupata tano.",
        },
        {
          move:
            "Tatua vigawo: x = −8 au x = 3. Kataa −8. Upana hauwezi kuwa hasi. Kwa hiyo upana ni 3 cm.",
          why:
            "Thamani zote mbili zinatatua aljebra. Moja tu inaeleza mstatili huu. Kukagua jibu dhidi ya hali ni sehemu ya kutatua tatizo la mfano. Si ziada ya hiari.",
        },
      ],
      answer: "Upana ni 3 cm, kwa hiyo urefu ni 8 cm.",
    },
    {
      id: "w3",
      prompt:
        "Kwa x² − 6x + 10 = 0, tumia kibaguzi. Sema ni mizizi mingapi halisi ipo. Eleza maana yake kwenye grafu.",
      steps: [
        {
          move: "Andika a = 1, b = −6 na c = 10. Kisha weka kwenye b² − 4ac.",
          why:
            "Kibaguzi hufanya kazi tu katika umbo ax² + bx + c = 0. Soma vizidishi kwanza, pamoja na alama zake. Hiyo huzuia kosa la alama kabla ya kuanza. Hapa b ni hasi sita, si sita.",
        },
        {
          move: "Hesabu Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "Kibaguzi hasi huweka namba hasi chini ya kipeo cha pili. Hakuna namba halisi ambayo mraba wake ni −4. Kwa hiyo fomula haiwezi kutoa mzizi halisi.",
        },
        {
          move:
            "Kibaguzi ni −4. Kwa hiyo hakuna mizizi halisi. Parabola haivuki mhimili wa x. Kilele chake kiko juu ya mhimili.",
          why:
            "Alama ya kibaguzi huhesabu mikato. Chanya hutoa miwili. Sifuri hutoa moja. Hasi haitoi hata moja. Mraba uliokamilishwa unaonyesha ukweli huo huo. Umbo hilo ni (x − 3)² + 1. Thamani yake ndogo zaidi ni 1, kwenye x = 3.",
        },
      ],
      answer:
        "Hakuna mizizi halisi, kwa sababu kibaguzi ni −4. Parabola haivuki mhimili wa x.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Ikiwa (x + 2)(x + 3) = 6, basi x + 2 = 6. Au x + 3 = 6.",
      whyItFails:
        "Sifa ya zao la sifuri inahitaji zao la sifuri. Sita ina jozi nyingi za vigawo. Kwa hiyo zao la sita halilazimishi mabano yoyote kuwa sawa na sita. Panga mlinganyo upya kwanza. Upande mmoja lazima uwe sifuri kabla ya kutenganisha vigawo.",
      correction:
        "Hamisha kila muhula upande mmoja kwanza. Panua na kurahisisha. Kisha tenganisha kwa vigawo msemo unaosawa na sifuri. Ndipo tu weka kila kigawo sawa na sifuri.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, kwa hiyo x = 4 au x = 3",
        right: "x² + 5x + 6 = 6 inakuwa x² + 5x = 0, kwa hiyo x(x + 5) = 0 na x = 0 au x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "Mizizi ya (x + 2)(x + 3) = 0 ni mbili na tatu.",
      whyItFails:
        "Mzizi ni thamani inayofanya mabano kuwa sifuri. Mabano x jumlisha mbili ni sifuri wakati x ni hasi mbili. Si sifuri wakati x ni chanya mbili. Kusoma namba zilizo ndani ya mabano kama mizizi hupindua kila alama.",
      correction:
        "Weka kila mabano sawa na sifuri. Tatua mlinganyo huo mdogo. Mzizi una alama kinyume na namba iliyo kwenye mabano.",
      contrast: {
        wrong: "mizizi ni 2 na 3",
        right: "x + 2 = 0 hutoa x = −2, na x + 3 = 0 hutoa x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "Mlinganyo wa mraba kila mara una suluhu mbili. Kwa hiyo jibu lenye mzizi mmoja lazima lisiwe kamili.",
      whyItFails:
        "Mzizi unaorudiwa bado ni thamani moja. Kibaguzi hasi hakitoi mizizi halisi hata kidogo. Idadi ya suluhu halisi ni sifa ya mkunjo. Si kanuni kwamba kila mlinganyo wa mraba hutoa namba mbili tofauti.",
      correction:
        "Tumia kibaguzi au grafu kwanza. Amua ni mizizi mingapi halisi ipo. Ikiwa kibaguzi ni sifuri, sema kuna mzizi mmoja unaorudiwa. Ikiwa ni hasi, sema hakuna mizizi halisi.",
      contrast: {
        wrong: "kila mlinganyo wa mraba una mizizi miwili tofauti",
        right: "x² − 4x + 4 = (x − 2)² una mzizi mmoja unaorudiwa, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Tenganisha kwa vigawo na utatue x² + 7x + 12 = 0.",
      hint:
        "Tafuta namba mbili zinazidiana kupata kumi na mbili na kujumlisha kupata saba. Andika mabano kwanza, kisha weka kila mabano sawa na sifuri.",
      answer: "(x + 3)(x + 4) = 0, kwa hiyo x = −3 au x = −4.",
      feedback: {
        correct:
          "Tatu na nne zinazidiana kupata kumi na mbili na kujumlisha kupata saba, na kuweka kila mabano sawa na sifuri kunatoa mizizi miwili hasi.",
        incorrect:
          "Kagua masharti yote mawili: jozi lazima izidiane kupata kumi na mbili na kujumlisha kupata saba. Kisha kumbuka kwamba mabano sawa na sifuri hutoa alama kinyume kwa x.",
      },
    },
    {
      id: "p2",
      prompt: "Tatua x² − 4x = 0.",
      hint:
        "Kuna kigawo cha pamoja cha x katika mihula yote miwili. Kitoa kabla ya kutafuta mabano mawili.",
      answer: "x(x − 4) = 0, kwa hiyo x = 0 au x = 4.",
      feedback: {
        correct:
          "Kutoa kigawo cha pamoja kunatoa zao sawa na sifuri, kwa hiyo mzizi mmoja ni sifuri na mwingine unatoka kwenye x toa nne sawa na sifuri.",
        incorrect:
          "Usigawanye pande zote mbili kwa x: hiyo hupoteza suluhu x sawa na sifuri. Tenganisha kwa vigawo badala yake, ili vigawo vyote viwili vionekane.",
      },
    },
    {
      id: "p3",
      prompt:
        "Kimo cha mpira kwa mita baada ya t sekunde ni h = 12t − 5t². Hukurudi ardhini lini?",
      hint:
        "Ardhi ni h = 0. Tenganisha upande wa kulia kwa kutoa t, kisha tatua vigawo vyote viwili.",
      answer: "t(12 − 5t) = 0, kwa hiyo t = 0 au t = 2.4 sekunde.",
      feedback: {
        correct:
          "Suluhu mbili ni wakati wa kurusha na wakati wa kutua. Swali linauliza linarudi lini, kwa hiyo suluhu isiyo sifuri ni sekunde 2.4.",
        incorrect:
          "Suluhu zote mbili ni sahihi kihisabati, lakini t sawa na sifuri ni wakati wa kurusha. Kurudi ardhini ni mzizi mwingine.",
      },
    },
    {
      id: "p4",
      prompt:
        "Tumia kibaguzi kwenye 2x² + 3x + 5 = 0. Kuna mizizi mingapi halisi? Usitatue mlinganyo.",
      hint:
        "Tambua a = 2, b = 3 na c = 5. Hesabu b² − 4ac na usome alama yake; usichukue kipeo cha pili.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Kwa sababu kibaguzi ni hasi, hakuna mizizi halisi.",
      feedback: {
        correct:
          "Umetumia kibaguzi kama hesabu ya mizizi halisi: hasi inamaanisha parabola Haivuki mhimili wa x kamwe, kwa hiyo hakuna thamani halisi ya x inayofanya msemo kuwa sifuri.",
        incorrect:
          "Kagua uingizwaji kabla ya kutafsiri alama: b² = 9 na 4ac = 4 × 2 × 5 = 40, kwa hiyo Δ = −31. Kibaguzi hasi kinamaanisha hakuna mizizi halisi; hakimaanishi kwamba mizizi ni hasi.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Sifuri ni maalum. (x + 2)(x + 3) = 0 hutoa x = −2 au x = −3. Sita si sifuri. Kwa hiyo (x + 2)(x + 3) = 6 haitoi x = 4 au x = 3. Eleza kwa nini kila kisa kinafuata.",
      modelAnswer:
        "Sifuri ni maalum. Zao la namba mbili ni sifuri tu wakati angalau namba moja ni sifuri. Kwa hiyo kila mabano yanaweza kuwekwa sawa na sifuri. Hiyo hutoa x = −2 au x = −3. Sita si sifuri. Jozi nyingi za namba zinazidiana kupata sita. Kwa hiyo hakuna mabano yanayolazimishwa kuwa sawa na sita. Mlinganyo wenye sita lazima upangwe upya ili uwe sawa na sifuri. Ndipo tu vigawo vyake vinaweza kutenganishwa.",
      marking: [
        "Husema sifa ya zao la sifuri: zao ni sifuri tu ikiwa kigawo ni sifuri.",
        "Huitumia kwa usahihi kwenye mlinganyo sawa na sifuri na hupata mizizi yote miwili hasi.",
        "Hueleza kwamba zao lisilo sifuri halilazimishi kigawo chochote kuwa sawa na zao hilo.",
        "Hutambua kwamba mlinganyo wa pili lazima upangwe upya kuwa sifuri kabla ya kutenganisha kwa vigawo.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Tatua x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 au x = 5",
      marking: [
        "Hutenganisha kwa vigawo kama (x − 2)(x − 5) = 0.",
        "Huweka kila kigawo sawa na sifuri na hutoa mizizi yote miwili.",
      ],
      check: {
        accepted: ["x = 2 au x = 5", "x=2 au x=5", "2 au 5", "x = 2 or x = 5", "x=2 or x=5", "2 or 5", "2, 5"],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "x² − 4x + 5 = 0 ina mizizi mingapi halisi? Tumia kibaguzi.",
      modelAnswer: "hakuna mizizi halisi",
      marking: [
        "Huweka a = 1, b = −4 na c = 5 kwenye b² − 4ac.",
        "Hutafsiri kibaguzi hasi kama hakuna mizizi halisi.",
      ],
      check: {
        accepted: ["hakuna mizizi halisi", "mizizi halisi 0", "mizizi halisi sifuri", "no real roots", "0 real roots", "zero real roots"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Grafu ya y = x² − 5x + 6 ni parabola. Taja ikatizo lake la x (x-intercepts) mbili. Tumia kibaguzi kuthibitisha mizizi miwili halisi. Toa mlinganyo wa mhimili wake wa ulinganifu.",
      modelAnswer:
        "Kutenganisha kwa vigawo hutoa (x − 2)(x − 3). Kwa hiyo ikatizo la x ni x = 2 na x = 3. Kibaguzi ni b² − 4ac = 25 − 24 = 1. Ni chanya, kwa hiyo kuna mizizi miwili halisi tofauti. Parabola inavuka mhimili wa x mara mbili. Mhimili wa ulinganifu uko katikati kati ya mizizi. Hiyo ni x = (2 + 3) / 2 = 2.5.",
      marking: [
        "Hutenganisha kwa vigawo au hupata ikatizo la x 2 na 3 kwa njia nyingine.",
        "Huhesabu kibaguzi kama 1 na kusoma thamani chanya kama mizizi miwili halisi.",
        "Hutoa mhimili wa ulinganifu x = 2.5, katikati kati ya mizizi.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Njia ya mstatili ina urefu wa mita 2 zaidi ya upana wake. Eneo lake ni mita za mraba 35. Unda mlinganyo wa mraba na uutatue. Taja upana. Eleza kwa nini suluhu moja inakataliwa.",
      modelAnswer:
        "Acha upana uwe x mita. Kisha urefu ni x + 2 mita. Kwa hiyo x(x + 2) = 35, ambayo hutoa x² + 2x − 35 = 0. Kutenganisha kwa vigawo hutoa (x + 7)(x − 5) = 0. Kwa hiyo x = −7 au x = 5. Upana hauwezi kuwa hasi. Kwa hiyo upana ni 5 m na urefu ni 7 m. Kagua: 5 × 7 = mita za mraba 35.",
      marking: [
        "Hueleza upana kama x na huandika urefu kama x + 2, kisha huunda x(x + 2) = 35.",
        "Hupanga upya kuwa x² + 2x − 35 = 0 na kutenganisha kwa usahihi kama (x + 7)(x − 5).",
        "Hupata mizizi yote miwili na kukataa −7 kwa sababu ya upana halisi.",
        "Hutaja upana kama 5 m na kukagua eneo.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Jukwaa la mstatili lina urefu wa mita tatu zaidi ya upana wake. Kanuni ya usalama inasema eneo lake lazima liwe angalau mita za mraba arobaini. Tafuta upana mdogo zaidi wa namba nzima unaotimiza kanuni hiyo. Eleza kwa nini mzizi hasi unakataliwa.",
      whyItTransfers:
        "Mazingira ni kigezo cha usanifu badala ya mlinganyo wa kitabu, na ukosefu wa usawa hubadilisha jibu linalokubalika. Mwanafunzi bado lazima aunde mlinganyo wa mraba, uutatue, na kutafsiri mizizi katika muktadha.",
      answer:
        "Acha upana uwe x, kwa hiyo x(x + 3) ni angalau 40. Mlinganyo wa mpaka x² + 3x − 40 = 0 hutenganishwa kwa vigawo kama (x + 8)(x − 5) = 0, ukitoa x = 5 au x = −8. Upana mdogo zaidi wa namba nzima unaotimiza kanuni ni 5 m; mzizi hasi unakataliwa kwa sababu upana hauwezi kuwa hasi.",
      marking: [
        "Hunda msemo wa eneo x(x + 3) na kuweka ukosefu wa usawa au mlinganyo wa mpaka.",
        "Hutatua mlinganyo wa mraba kwa usahihi na kupata 5 na −8.",
        "Hukataa −8 kwa sababu ya upana halisi.",
        "Huchagua 5 kama upana mdogo zaidi wa namba nzima unaotimiza kanuni ya eneo.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Tenganisha kwa vigawo na utatue x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, kwa hiyo x = −3 au x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Kibaguzi hasi kinakuambia nini kuhusu grafu ya mlinganyo wa mraba?",
      answer:
        "Parabola haivuki mhimili wa x, kwa hiyo mlinganyo hauna mizizi halisi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Mstatili una upana x na urefu x + 4. Eneo lake ni 21. Unda na utatue mlinganyo, kisha eleza kwa nini mzizi mmoja unakataliwa.",
      answer:
        "x² + 4x − 21 = 0, kwa hiyo (x + 7)(x − 3) = 0 na x = 3 au x = −7. Upana lazima uwe chanya, kwa hiyo x = 3 na urefu ni 7.",
      when: "month-later",
    },
  ],

  summary: [
    "Mizizi ya mlinganyo wa mraba ni mahali parabola yake inakutana na mhimili wa x. Kunaweza kuwa miwili, moja au hakuna.",
    "Kutenganisha kwa vigawo hugeuza zao sawa na sifuri kuwa milinganyo miwili ya mstari. Zao ni sifuri tu wakati kigawo ni sifuri.",
    "Kukamilisha mraba huonyesha kigeuko. Kibaguzi kinakuambia ni mizizi mingapi halisi ipo.",
    "Katika tatizo la mfano, tatua aljebra. Kisha kataa mzizi wowote ambao hali haiwezi kuruhusu.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila msemo husomwa kwa maneno pamoja na alama, mabano yakitajwa, na mizizi ya grafu hufafanuliwa kama thamani kwenye mhimili wa x.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kila mfano uliofanyiwa hufuata hatua tatu zilezile zilizoitwa — tafuta jozi, andika vigawo, weka kila kigawo sawa na sifuri — kwa hiyo muundo unatabirika wakati namba zinabadilika.",
    },
    {
      need: "colour-vision",
      alternative:
        "Sehemu za mfano wa eneo zimeandikwa misemo yake pamoja na kupakwa rangi, kwa hiyo hakuna sehemu inayotegemea rangi.",
    },
    {
      need: "motor",
      alternative:
        "Somo linahitaji kuandika au kuchagua, si kuvuta; mfano wa eneo na grafu vinasomeka bila kuingiliana.",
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
        "Maelezo yote, mifano, mazoezi na tathmini ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui ya hisabati ya GCSE yaliyochapishwa kwa aljebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
      lessonVersion: "1.1.0",
    },
  ],
};
