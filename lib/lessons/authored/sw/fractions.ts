import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Bado haijakaguliwa na mwalimu asilia wa
// Kiswahili. Kwa Kiingereza angalia lib/lessons/authored/maths-fractions.ts.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, namba: sehemu",
    level: "Key Stage 3 hadi Foundation GCSE",
    note: "Lengo limeandikwa kutoka maudhui ya somo yaliyochapishwa. Hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Amua ipi kati ya sehemu mbili ni kubwa zaidi. Sema kwa nini, ukitumia ukubwa wa vipande.",
      evidence:
        "Akipewa tatu juu ya nane na mbili juu ya tano, mwanafunzi anaandika kwamba tatu juu ya nane ni ndogo kwa sababu kumi na tano juu ya arobaini ni chini ya kumi na sita juu ya arobaini — au analinganisha kila moja na nusu — badala ya kusema kwa sababu nane ni kubwa kuliko nne.",
    },
    {
      statement:
        "Andika sehemu sawa (equivalent fraction). Sema kwa nini thamani yake haibadiliki.",
      evidence:
        "Mwanafunzi anatoa kumi na tano juu ya ishirini kwa tatu juu ya nne na anasema kwamba kuzidisha juu na chini kwa namba ile ile hubadilisha jina la vipande bila kubadilisha kiasi kilichopo.",
    },
    {
      statement:
        "Weka sehemu kwenye mstari wa namba kutoka sifuri hadi moja. Soma nafasi yake kama ukubwa wake.",
      evidence:
        "Mwanafunzi anaweka tano juu ya nane kulia ya nusu na kushoto ya moja, na anasema kwa nini iko karibu zaidi na nusu kuliko na moja.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "Baa ya chokoleti imekatwa katika vipande vinne sawa na unakula kimoja. Baa ya pili inayofanana imekatwa katika vipande vinane sawa na unakula kimoja kati ya hivyo. Kipande kipi kilikuwa kikubwa, na kwa nini?",
        answer:
          "Robo. Kukata baa ile ile katika vipande vingi hufanya kila kipande kuwa kidogo, kwa hiyo moja ya nane ni nusu ya ukubwa wa robo.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "Kumi na mbili kugawanywa kwa tatu kunamaanisha nini, kwa maneno?",
        answer:
          "Inamaanisha ama makundi mangapi ya matatu yanaingia katika kumi na mbili, au kila sehemu ni kubwa kiasi gani kumi na mbili ikigawanywa katika sehemu tatu sawa. Majibu yote mawili ni nne.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "3 mara 4 ni nini, na 2 mara 4 ni nini?",
        answer:
          "12 na 8. Kuzidisha kiasi cha juu na cha chini kwa namba ile ile ndiyo jinsi sehemu sawa hutengenezwa. Kama ukweli huu hauna uhakika, ujenge kwa makundi sawa kabla ya kuendelea.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Marafiki wawili wanaagiza pizza ya ukubwa sawa. Mmoja anaikata katika vipande vinne na anakula kipande kimoja. Mwingine anaikata katika vipande vinane na anakula kipande kimoja. Wote wanasema walikula kipande kimoja. Mmoja wao alikula pizza mara mbili zaidi.",
    why:
      "Yote mawili yanaweza kuwa kweli kwa wakati mmoja. Sehemu ni namba mbili zenye kazi mbili tofauti. Namba ya chini ni ukubwa wa kila kipande. Inasema nzima ilikatwa katika vipande vingapi. Namba ya juu huhesabu vipande ulivyonavyo. Makosa mengi ya sehemu yanatoka kwa kubadilisha kazi hizo mbili. Somo hili pia linatumia kuzidisha kutengeneza sehemu sawa. Kama kuzidisha hakuna uhakika, kujenge kwa makundi sawa kwanza.",
  },

  explanation: [
    {
      heading: "Sehemu huhesabu vipande vya ukubwa mmoja",
      paragraphs: [
        "Andika sehemu kama namba mbili kamili zilizopangwa moja juu ya nyingine na mstari kati yao. Katika tano juu ya nane, namba ya chini inaitwa asili. Inaandika nzima ilikatwa katika vipande vingapi sawa. Namba ya juu inaitwa kiasi. Inahesabu ni vipande vingapi kati ya hivyo unavyochukua. Kila kipande ni moja ya nane hapa, kwa hiyo vitano vyake hutengeneza tano juu ya nane. Mstari unamaanisha kati ya, si kutoa. Soma sehemu kama vipande vitano, kila kimoja ni moja ya nane.",
        "Sehemu ya kitengo ina kiasi cha moja. Moja ya tano ni sehemu ya kitengo, na moja ya nane ni nyingine. Asili kubwa zaidi inamaanisha kipande kidogo zaidi. Kata keki moja katika sehemu tano sawa na kila sehemu ni moja ya tano. Kata keki ile ile katika sehemu nane badala yake na kila kipande ni kidogo. Kila sehemu lazima ipungue wakati nzima inagawanywa kwa njia nyingi zaidi. Keki yenyewe haikukua. Kwa hiyo moja ya nane ni ndogo kuliko moja ya tano, ingawa nane ni zaidi ya tano. Namba ya chini inakuambia ukubwa wa kipande. Haiambii kamwe una vipande vingapi.",
      ],
    },
    {
      heading: "Kiasi kimoja, majina mengi",
      paragraphs: [
        "Kuzidisha kiasi cha juu na asili kwa namba ile ile hutengeneza sehemu sawa. Chukua nusu moja na uzidishe namba zote mbili kwa tatu. Unapata tatu juu ya sita. Vipande sasa ni vidogo na vipo vingi zaidi. Kiasi cha jumla kinabaki sawa kabisa. Ndiyo sababu alama ya sawa inafaa kati ya sehemu hizo mbili. Ulibadilisha jina, si thamani. Mbili juu ya tatu inakuwa nne juu ya sita, kisha sita juu ya tisa, kisha nane juu ya kumi na mbili. Kila hatua inaweka thamani sawa. Sheria inadhani unazidisha namba zote mbili kwa thamani ile ile isiyo sifuri.",
        "Kulinganisha sehemu mbili, zipe asili moja. Tatu juu ya nne na mbili juu ya tatu haziwezi kulinganishwa kwa namba za juu peke yake. Andika tatu juu ya nne kama tisa juu ya kumi na mbili. Andika mbili juu ya tatu kama nane juu ya kumi na mbili. Sasa vipande vinalingana kwa ukubwa, kwa hiyo hesabu zinaamua. Tisa ni zaidi ya nane, kwa hiyo tatu juu ya nne ni kubwa zaidi. Wazo hilo hilo hurahisisha sehemu. Tafuta kigawo cha pamoja cha namba zote mbili. Kumi na mbili juu ya kumi na nane hutoa juu na chini kwa sita, ikitoa mbili juu ya tatu. Acha wakati hakuna kigawo cha zaidi ya moja kilichobaki. Kurahisisha kunadhani kigawo unachotoa si sifuri.",
      ],
    },
    {
      heading: "Sehemu ni namba moja kwenye mstari",
      paragraphs: [
        "Kila sehemu ni nukta moja kwenye mstari wa namba. Tatu juu ya nne iko kati ya sifuri na moja. Iko karibu zaidi na moja kuliko na sifuri. Unapoona sehemu kama nukta, kulinganisha na kujumlisha huwa rahisi. Unalinganisha nafasi, si kubadilisha sheria. Sehemu isiyo ya kawaida kama saba juu ya nne pia ni nukta. Saba juu ya nne ni zaidi ya moja. Iandike kama moja nzima na tatu juu ya nne, ambayo tunaiita moja na robo tatu. Saba juu ya nne ikigawanywa kwa nne inatoa moja na tatu zilizobaki. Namba mchanganyiko huonyesha nzima kando ya sehemu iliyobaki.",
        "Mstari wa namba hutoa jaribio la haraka dhidi ya nusu. Zidisha kiasi cha juu mara mbili na ulinganishe na asili. Kama mara mbili ni ndogo, sehemu iko chini ya nusu. Tatu juu ya nane hutoa sita, ambayo ni chini ya nane. Kwa hiyo tatu juu ya nane iko chini ya nusu. Mbili juu ya tano hutoa nne, ambayo ni chini ya tano. Kwa hiyo mbili juu ya tano pia iko chini ya nusu. Kuchagua kati yao, ziandike zote kwa asili moja. Jaribio hili bado linadhani asili ni chanya.",
      ],
    },
    {
      heading: "Desimali na asilimia hutaja namba ile ile",
      paragraphs: [
        "Tatu juu ya nne inaweza kuandikwa kama sifuri nukta saba tano. Kiasi kile kile pia ni asilimia sabini na tano. Kubadilisha umbo hakubadilishi ukubwa wa namba. Sehemu, desimali na asilimia ni njia tatu za kuandika thamani moja. Kuona tatu juu ya nne kwa uwazi hufanya mada zote mbili zinazofuata kuwa rahisi. Bila picha hiyo, asilimia zinaweza kuhisi kama mbinu za hila. Pengo lingekuwa kweli katika wazo la sehemu. Lete picha hiyo hiyo ya akili katika umbo zote tatu.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Kiasi kile kile, kimeandikwa kwa njia tatu. Kila mstari ni namba moja. Hakuna wowote ni jumla.",
      notation: "3/4 = 0.75 = 75%",
      caption:
        "Tatu juu ya nne, sifuri nukta saba tano na asilimia sabini na tano. Zote tatu ziko kwenye nukta moja ya mstari. Alama za sawa ni kweli. Jina tu linabadilika.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Baa mbili za ukubwa sawa. Baa ya juu ina sehemu nne, na tatu zimetiwa rangi. Baa ya chini ina sehemu nane, na sita zimetiwa rangi. Baa zote zinaonyesha kiasi kile kile cha rangi. Hiyo ndiyo maana ya tatu juu ya nne ni sawa na sita juu ya nane.",
      notation: "3/4 = 6/8",
      caption:
        "Kata kila robo kwa nusu. Unapata vipande mara mbili zaidi. Kila kipande ni nusu ya ukubwa. Kiasi cha rangi hakisogei. Ndiyo sababu kuzidisha sehemu zote mbili huweka thamani.",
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
              totalLabel: "sehemu 4 · 3 zimetiwa rangi = 3/4",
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
              totalLabel: "sehemu 8 · 6 zimetiwa rangi = 6/8",
            },
          ],
        },
        caption:
          "Baa ya juu ina robo tatu kati ya nne zimetiwa rangi. Kukata kila robo kwa nusu kunatoa baa ya chini: sita kati ya nane sehemu sawa zimetiwa rangi, kiasi kile kile katika vipande mara mbili zaidi.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Mstari kutoka sifuri hadi moja. Unaonyesha nusu, kisha robo, kisha nane. Tatu juu ya nne iko robo tatu ya njia. Tano juu ya nane iko kidogo baada ya katikati.",
      caption:
        "Nafasi ni ukubwa. Tano juu ya nane iko baada ya nusu. Tano ni zaidi ya nusu ya nane. Unaweza kuona hilo bila asili ya pamoja.",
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
          "Tatu juu ya nne na sita juu ya nane zinafika kwenye nukta moja, kwa sababu kukata kila robo kwa nusu huzidisha hesabu bila kubadilisha kiasi. Tano juu ya nane iko kushoto ya nukta hiyo na kulia ya nusu.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ni ipi iliyo kubwa zaidi, tatu juu ya nane au mbili juu ya tano? Onyesha jinsi unavyoamua.",
      steps: [
        {
          move:
            "Angalia ukubwa wa vipande kwanza. Sehemu moja inahesabu nane. Nyingine inahesabu tano. Haunaweza kulinganisha namba za juu bado.",
          why:
            "Tatu na mbili zinalinganishika tu wakati hesabu zote mbili zinatumia kipande cha ukubwa sawa. Hapa hazitumii.",
        },
        {
          move:
            "Andika sehemu zote mbili na arobaini chini. Tatu juu ya nane inakuwa kumi na tano juu ya arobaini. Mbili juu ya tano inakuwa kumi na sita juu ya arobaini.",
          why:
            "Arobaini ni namba ndogo zaidi ambayo nane na tano zote zinaigawanya. Kuzidisha juu na chini kwa namba ile ile huweka thamani.",
        },
        {
          move:
            "Linganisha hesabu za arobaini. Kumi na tano ni chini ya kumi na sita. Kwa hiyo tatu juu ya nane ni sehemu ndogo zaidi.",
          why:
            "Vipande vikiwa vya ukubwa sawa, namba ya juu ni hesabu tupu. Kumi na tano za ukubwa mmoja ni chini ya kumi na sita za ukubwa huo huo.",
        },
      ],
      answer: "tatu juu ya nane ni ndogo kuliko mbili juu ya tano (15/40 dhidi ya 16/40, kwa hiyo 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "Mapishi moja yanatumia tatu juu ya nne ya mfuko wa unga. Mengine yanatumia tano juu ya sita. Yapi yanatumia zaidi, na kwa kiasi gani?",
      steps: [
        {
          move: "Tafuta asili ya pamoja ya nne na sita. Kumi na mbili inafaa.",
          why:
            "Vipande ni ukubwa tofauti sasa. Huwezi kulinganisha au kutoa hadi vilingane. Kumi na mbili ni namba ndogo zaidi ambayo nne na sita zote zinaigawanya.",
        },
        {
          move: "Badilisha zote mbili. Tatu juu ya nne ni tisa juu ya kumi na mbili. Tano juu ya sita ni kumi juu ya kumi na mbili.",
          why:
            "Kila hatua huzidisha juu na chini kwa namba ile ile. Kiasi cha unga hakibadiliki. Hesabu tu inabadilika.",
        },
        {
          move: "Linganisha kumi juu ya kumi na mbili na tisa juu ya kumi na mbili. Kumi toa tisa ni moja juu ya kumi na mbili.",
          why:
            "Vipande sawa vinamaanisha unaweza kutoa hesabu moja kwa moja. Jibu ni moja ya kumi na mbili ya mfuko. Si moja ya kumi na mbili ya mapishi.",
        },
      ],
      answer: "tano juu ya sita ni kubwa zaidi, kwa 1/12 ya mfuko",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Moja ya nane ni kubwa kuliko moja ya nne, kwa sababu nane ni kubwa kuliko nne.",
      whyItFails:
        "Namba ya chini huhesabu vipande. Chini kubwa Zaidi inamaanisha kila kipande ni kidogo zaidi. Kata baa moja katika nane, si nne. Kila kipande ni nusu ya ukubwa wake wa awali. Namba za chini zinaeleza ukataji. Hazielezi kiasi.",
      correction:
        "Soma chini kama ukubwa na juu kama hesabu. Baa iliyokatwa katika nane ina vipande vidogo kuliko baa ile ile iliyokatwa katika nne. Vipande vingi zaidi vinagawana nzima ile ile.",
      contrast: {
        wrong: "1/8 > 1/4 kwa sababu 8 > 4",
        right: "1/8 < 1/4 kwa sababu nane ni nusu ya ukubwa wa robo",
      },
    },
    {
      id: "m2",
      belief:
        "Sehemu mbili zenye namba za chini tofauti zinaweza kulinganishwa kwa kuangalia namba zao za juu.",
      whyItFails:
        "Namba ya juu huhesabu vipande. Kipande kikubwa na kipande kidogo si kitu kimoja. Vipande viwili vikubwa na vipande vitatu vidogo haviwezi kuhesabiwa dhidi ya kimoja kingine. Fanya vipande viwe ukubwa sawa kwanza. Kulinganisha juu peke yake hujibu swali tofauti.",
      correction:
        "Fanya vipande viwe ukubwa sawa kwanza. Tafuta asili ya pamoja, kisha linganisha hesabu. Au linganisha kila sehemu na nusu. Hiyo haihitaji kubadilisha.",
      contrast: {
        wrong: "3/8 > 2/5 kwa sababu 3 > 2",
        right: "3/8 < 2/5 kwa sababu 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Kujumlisha sehemu mbili kunamaanisha kujumlisha juu na kujumlisha chini.",
      whyItFails:
        "Kujumlisha chini hubadilisha ukubwa wa kila kipande kwenye jibu. Ndipo jumla haitengenezwi na vipande ulivyoanza navyo. Nusu moja jumlisha nusu moja ingekuwa mbili juu ya nne. Lakini nusu mbili ni nzima moja. Jumla imeeleza kazi tofauti.",
      correction:
        "Jumlisha hesabu za vipande ambavyo tayari ni ukubwa sawa. Kama chini zinalingana, jumlisha juu tu. Kama hazilingani, badilisha kwanza. Kisha jumlisha juu.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ni ipi iliyo kubwa zaidi, mbili juu ya tatu au tatu juu ya tano? Onyesha asili ya pamoja uliyotumia.",
      hint:
        "Namba ndogo zaidi ambayo tatu na tano zote zinaigawanya ni kumi na tano. Badilisha sehemu zote mbili kuwa kumi na tano kabla ya kulinganisha.",
      answer: "mbili juu ya tatu ni kubwa zaidi: 2/3 = 10/15 na 3/5 = 9/15",
      feedback: {
        correct:
          "Ulibadilisha zote mbili kuwa kumi na tano na ukalinganisha kumi na tisa. Asili ya pamoja ndiyo iliyofanya kulinganisha kuwezekane.",
        incorrect:
          "Angalia namba uliyobadilisha kwenda. Kama namba za juu zilinganishwa moja kwa moja, vipande vilikuwa bado ukubwa tofauti — badilisha zote mbili kuwa kumi na tano kwanza.",
      },
    },
    {
      id: "p2",
      prompt: "Andika sehemu sawa na tatu juu ya nne yenye asili ishirini.",
      hint:
        "Jiulize nne ilizidishwa kwa nini kufikia ishirini, kisha zidisha juu kwa namba ile ile.",
      answer: "kumi na tano juu ya ishirini",
      feedback: {
        correct:
          "Nne mara tano ni ishirini, kwa hiyo tatu mara tano ni kumi na tano. Kuzidisha sehemu zote mbili kwa tano kulibadilisha jina la vipande bila kubadilisha kiasi.",
        incorrect:
          "Kama uliandika tatu juu ya ishirini, chini tu ilibadilika — hiyo inafanya sehemu kuwa ndogo mara tano. Kile unachozidisha chini kwayo, zidisha juu pia.",
      },
    },
    {
      id: "p3",
      prompt: "Panga tano juu ya nane, nusu na tisa juu ya kumi na sita kwa mpangilio, ndogo kwanza.",
      hint:
        "Kumi na sita ni asili ya pamoja kwa zote tatu. Badilisha kila sehemu kabla ya kupanga.",
      answer: "nusu, kisha tisa juu ya kumi na sita, kisha tano juu ya nane",
      feedback: {
        correct:
          "Katika kumi na sita zote tatu ni nane, tisa na kumi, kwa hiyo mpangilio ni nusu, tisa juu ya kumi na sita, tano juu ya nane.",
        incorrect:
          "Angalia ubadilishaji wa tano juu ya nane: nane mara mbili ni kumi na sita, kwa hiyo juu lazima pia iongezeke mara mbili kuwa kumi. Kupanga kwa namba za juu peke yake kungeweka tano juu ya nane kwanza badala ya mwisho.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini moja ya nane ni ndogo kuliko moja ya nne. Sema kwa nini nane kuwa kubwa kuliko nne haiamui.",
      modelAnswer:
        "Namba ya chini inasema nzima ilikatwa katika vipande vingapi sawa, kwa hiyo inaeleza ukubwa wa kila kipande badala ya idadi uliyonayo. Kukata nzima ile ile katika vipande nane badala ya nne hufanya kila kipande kuwa nusu ya ukubwa, kwa hiyo moja ya nane ni nusu ya moja ya nne.",
      marking: [
        "Anasema kwamba asili inaeleza idadi (au ukubwa) wa vipande, si kiasi kilichochukuliwa.",
        "Anatumia nzima ile ile iliyokatwa katika vipande vingi, kwa hiyo kila kipande lazima kiwe kidogo.",
        "Anahitimisha kwamba moja ya nane ni ndogo kuliko moja ya nne, kwa uwiano na hoja.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Sam anaandika nusu moja jumlisha nusu moja ni sawa na mbili juu ya nne. Eleza kosa lililofanyika na utoe jibu sahihi.",
      modelAnswer:
        "Sam alijumlisha asili, jambo ambalo hubadilisha ukubwa wa vipande kwenye jibu. Nusu na nusu tayari ni ukubwa sawa, kwa hiyo namba za juu tu zinapaswa kujumlishwa: moja jumlisha moja ni nusu mbili, yaani nzima moja. Jibu ni moja, si mbili juu ya nne.",
      marking: [
        "Anatambua kwamba kujumlisha asili kulibadilisha ukubwa wa vipande.",
        "Anasema kwamba sehemu zenye asili sawa hujumlishwa kwa kujumlisha kiasi cha juu tu.",
        "Anatoa jibu sahihi la nzima moja.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "Baa imegawanywa katika sehemu nne sawa na tatu kati yao zimetiwa rangi. Linganisha kila maelezo na nafasi kwenye mchoro inayoifafanua.",
      modelAnswer:
        "Kila sehemu moja kati ya nne sawa ni robo moja. Tatu kati yao zimetiwa rangi, kwa hiyo sehemu iliyotiwa rangi ni tatu juu ya nne. Asili ni nne kwa sababu nzima ilikatwa katika sehemu nne sawa, wakati kiasi ni tatu kwa sababu tatu kati ya sehemu hizo zimetiwa rangi.",
      marking: [
        "Anatambua sehemu moja sawa kama robo moja ya nzima.",
        "Anatambua sehemu isiyotiwa rangi kama robo iliyobaki.",
        "Anahuisha robo tatu zilizotiwa rangi na sehemu tatu juu ya nne.",
        "Anahuisha asili nne na idadi ya sehemu sawa katika nzima.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "Mstatili umegawanywa katika sehemu nne sawa za wima. Sehemu tatu za kushoto zimetiwa rangi na sehemu ya kulia haijatiwa rangi. Nafasi 1 inaonyesha sehemu moja iliyotiwa rangi (robo moja ya baa). Nafasi 2 inaonyesha sehemu isiyotiwa rangi (robo ya mwisho). Nafasi 3 iko chini ya baa (nzima iliyokatwa katika sehemu nne sawa, asili). Nafasi 4 iko juu ya baa (sehemu zilizotiwa rangi zilizohesabiwa, tatu, kiasi).",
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
          { id: "l1", text: "Sehemu moja iliyotiwa rangi: robo moja ya baa", targetId: "t1" },
          { id: "l2", text: "Sehemu isiyotiwa rangi: robo ya mwisho", targetId: "t2" },
          { id: "l3", text: "Chini ya baa: nzima iliyokatwa katika sehemu nne sawa, asili", targetId: "t3" },
          { id: "l4", text: "Juu ya baa: sehemu zilizotiwa rangi zilizohesabiwa, tatu, kiasi", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Andika sehemu sawa na mbili juu ya tatu yenye asili kumi na mbili.",
      modelAnswer: "8/12",
      marking: [
        "Anazidisha asili kwa nne kufikia kumi na mbili.",
        "Anazidisha kiasi kwa kipengele kile kile, nne, kupata nane.",
        "Anasema kwamba thamani haibadiliki kwa sababu sehemu zote mbili zilizidishwa kwa namba ile ile.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths", "nane juu ya kumi na mbili"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Weka tano juu ya nane kwenye mstari wa namba kati ya sifuri na moja. Iko karibu zaidi na nusu au na moja? Eleza kwa kutumia nafasi, si desimali.",
      modelAnswer:
        "Tano juu ya nane iko baada ya nusu, kwa sababu tano ni zaidi ya nusu ya nane. Nusu ni nne juu ya nane, kwa hiyo tano juu ya nane ni moja juu ya nane juu ya nusu. Iko tatu juu ya nane chini ya moja. Moja juu ya nane ni umbali mdogo kuliko tatu juu ya nane, kwa hiyo tano juu ya nane iko karibu zaidi na nusu kuliko na moja.",
      marking: [
        "Anaweka tano juu ya nane kati ya nusu na moja, si chini ya nusu.",
        "Anatumia nane kama kitengo cha pamoja: nusu ni nne juu ya nane.",
        "Analinganisha umbali wa moja juu ya nane na tatu juu ya nane na anahitimisha iko karibu zaidi na nusu.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Madarasa mawili ya ukubwa sawa hufanya mtihani ule ule. Tatu juu ya tano ya Darasa A hufaulu na tano juu ya nane ya Darasa B hufaulu. Darasa lipi lilikuwa na sehemu kubwa zaidi ya waliopita? Amua bila kutumia asilimia. Sema jinsi unavyojua.",
      whyItTransfers:
        "Kulinganisha ni kule kule ambako mfano wa kazi ulifanya, lakini mfano wa baa unaojulikana haupo na kiasi kinaelezwa kama sehemu ya kundi badala ya sehemu ya umbo. Mwanafunzi lazima achague mbinu badala ya kufuata mchoro.",
      answer:
        "Darasa B: tano juu ya nane ni kubwa kuliko tatu juu ya tano, kwa sababu katika arobaini ni ishirini na tano juu ya arobaini dhidi ya ishirini na nne juu ya arobaini.",
      marking: [
        "Anachagua mbinu halali ya kulinganisha (asili ya pamoja au kulinganisha na nusu).",
        "Anaonyesha thamani zilizobadilishwa au hoja inayothibitisha mpangilio.",
        "Anataja Darasa B na anahuisha hitimisho na kulinganisha.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Bila kikokotoo, sema ipi ni kubwa zaidi: saba juu ya kumi na mbili au nne juu ya saba.",
      answer:
        "Saba juu ya kumi na mbili: katika themanini na nne ni arobaini na tisa juu ya themanini na nne dhidi ya arobaini na nane juu ya themanini na nne. Saba juu ya kumi na mbili ni kubwa kwa moja juu ya themanini na nne, kwa hiyo asili ya pamoja inaamua ingawa tofauti ni ndogo.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Andika sifuri nukta sita kama sehemu katika umbo lake rahisi, na ueleze uhusiano na kumi.",
      answer: "Tatu juu ya tano, kwa sababu sifuri nukta sita ni sita juu ya kumi na sehemu zote mbili zinagawanywa kwa mbili.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Mwanafunzi anasema moja juu ya tisa ni kubwa kuliko moja juu ya kumi kwa sababu tisa ni kubwa kuliko kumi. Ungemwambia nini?",
      answer:
        "Namba ya chini ni idadi ya vipande ambavyo nzima ilikatwa, kwa hiyo moja ya tisa ni kipande kikubwa kuliko moja ya kumi — hapa mwanafunzi ana mpangilio sahihi kwa bahati na sababu isiyo sahihi, ambayo itashindwa kwenye swali linalofuata.",
      when: "month-later",
    },
  ],

  summary: [
    "Namba ya chini ni ukubwa wa kila kipande. Inaitwa asili. Namba ya juu huhesabu vipande, na inaitwa kiasi.",
    "Vipande vingi vinamaanisha vipande vidogo. Namba kubwa ya chini ni sehemu ndogo.",
    "Zidisha juu na chini kwa namba ile ile. Unabadilisha jina la vipande. Kiasi kinabaki sawa.",
    "Sehemu ni namba moja mahali kimoja kwenye mstari. Desimali na asilimia ni mahali pale pale katika maandishi mengine.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila sehemu hutangazwa kwa maneno — tatu juu ya nane — na mfano wa baa unaelezwa kama idadi ya sehemu zilizotiwa rangi kati ya idadi ya sehemu sawa.",
    },
    {
      need: "dyslexia",
      alternative:
        "Aya ni fupi na kila mfano wa kazi unarudia hatua tatu zile zile kwa mpangilio ule ule, kwa hiyo muundo unatabirika hata namba zinabadilika.",
    },
    {
      need: "motor",
      alternative:
        "Hakuna kitu kwenye somo kinachohitaji kukokota. Majibu yanaandikwa au yanachaguliwa, na mstari wa namba unasomeka bila mwingiliano.",
    },
    {
      need: "colour-vision",
      alternative:
        "Sehemu zilizotiwa rangi za mfano wa baa hutofautishwa kwa mchoro na kwa hesabu iliyoandikwa, si kwa rangi peke yake.",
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
      attribution:
        "Lengo limeandikwa kutoka maudhui ya somo la GCSE mathematics kwa namba yaliyochapishwa.",
      reproduction: "none",
      note: "Imetajwa kwa wigo tu. Hakuna maandishi ya muhtasari au kitabu yaliyonakiliwa, na hakuna swali lililonakiliwa.",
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
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.1.1",
    },
  ],
};
