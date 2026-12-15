import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Mwalimu asilia wa Kiswahili bado hajakagua.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, umeme: mkondo, tofauti ya uwezo na ukinzani",
    level: "Key Stage 3 hadi GCSE",
    note: "Wigo umetajwa kutoka maudhui ya somo yaliyochapishwa; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Tumia uhusiano kati ya tofauti ya uwezo, mkondo na ukinzani. Tafuta kimoja kati ya vitatu wakati viwili vingine vinajulikana.",
      evidence:
        "Akipewa umeme wa volti kumi na mbili unaotoa ampea tatu, mwanafunzi hupanga upya kupata ukinzani sawa na volteji iliyogawanywa kwa mkondo na kujibu ohm nne, pamoja na kizio.",
    },
    {
      statement:
        "Tabiri kinachoshirikiwa katika mzunguko wa mfululizo na katika mzunguko sambamba. Sema kama ni mkondo au tofauti ya uwezo. Thibitisha tabiri hiyo kwa uhifadhi.",
      evidence:
        "Mwanafunzi husema mkondo ni ule ule kila mahali kwenye mzunguko wa mfululizo kwa sababu chaji haiwezi kurundikana, na kwamba tofauti za uwezo zinajumlishwa kwa sababu nishati kwa kulombu huhamishwa kwa hatua.",
    },
    {
      statement:
        "Eleza kwa nini balbu ya pili iliyo sambamba inabaki na mwangaza ule ule. Eleza kwa nini balbu ya pili iliyo mfululizo inapunguza mwangaza wa zote mbili.",
      evidence:
        "Mwanafunzi huhusisha hali ya sambamba na kila tawi kupata volteji kamili ya umeme, na hali ya mfululizo na volteji ya umeme kugawanywa kati ya ukinzani mbili.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "Betri huifanyia nini chaji inayopita ndani yake?",
        answer:
          "Huipea chaji nishati. Kila kulombu hutoka likiwa na nishati zaidi kuliko lilipoingia. Nishati hiyo kwa kila kulombu ni tofauti ya uwezo.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Taa (torchi) hutumia joul ishirini za nishati katika sekunde nne. Nguvu yake ni ipi, na namba hiyo inamaanisha nini?",
        answer:
          "Wati tano. Hiyo inamaanisha joul tano za nishati huhamishwa kila sekunde.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Balbu mbili zinazofanana. Betri moja. Ziunganishe moja baada ya nyingine. Zote zinaonekana hafifu. Sasa ziunganishe kando kwa kando. Ipe kila balbu njia yake ya kurudi kwenye betri. Zote zinaonekana na mwangaza kama balbu moja peke yake.",
    why:
      "Balbu hazikubadilika. Betri haikubadilika. Kwa hiyo tofauti lazima iwe kile ambacho kila balbu hupata. Mzunguko ni hadithi ya nishati inayosimuliwa kwa sarafu mbili. Chaji inapita, na haitumiki kamwe. Nishati kwa chaji hupeanwa, na hutumika. Tenganisha hizi mbili, na mada hii ni rahisi.",
  },

  explanation: [
    {
      heading: "Mkondo ni chaji inayopita, si chaji inayotumika",
      paragraphs: [
        "Mzunguko ni njia iliyofungwa kwa chaji. Mkondo ni kasi ambayo chaji hupita kwenye nukta. Tunapima kwa ampea. Ampea moja ni kulombu moja kila sekunde. Kulombu ni kiasi kikubwa cha chaji. Chaji haitengenezwi na haipotei kamwe. Kwa hiyo katika mzunguko mmoja, chaji ile ile hupita kila nukta. Mkondo ni ule ule kabla ya balbu na baada yake.",
        "Balbu haitumii mkondo. Huchukua nishati kutoka kwa chaji inayopita ndani yake. Ndiyo sababu amimeta (ammeter) husoma kile kile mahali popote kwenye mzunguko wa mfululizo. Amimeta ni kipimo kinachopima mkondo. Visomo viwili pande zote za kijenzi si kabla na baada. Mkondo ungetumika, chaji ingerundikana ndani ya balbu. Hakuna kitu katika fizikia kinachoruhusu hilo.",
      ],
    },
    {
      heading: "Tofauti ya uwezo ni nishati kwa kila chaji, na ndiyo inayoshirikiwa",
      paragraphs: [
        "Betri huipa kila kulombu kiasi fulani cha nishati. Chaji inapopita kwenye kijenzi, nishati nyingine hutoka kama mwanga na joto. Tofauti ya uwezo (potential difference) katika kijenzi hicho huhesabu nishati. Ni nishati inayohamishwa kwa kila kulombu linalopita. Kizio chake ni volti. Volti moja ni joul moja kwa kulombu. Kwa hiyo namba na kizio chake vyote ni sehemu ya jibu.",
        "Katika mzunguko wa mfululizo, chaji hupita kila kijenzi kimoja baada ya kingine. Nishati kwa kila kulombu hupeanwa kwa hatua. Kwa hiyo tofauti za uwezo zinajumlishwa kupata volteji ya umeme. Katika mzunguko sambamba, kila tawi liko moja kwa moja kwenye umeme. Kila tawi hupata nishati yote kwa kila kulombu. Kwa hiyo kila tawi lina volteji kamili ya umeme. Mkondo kisha hugawanyika, kwa sababu chaji ina njia zaidi ya moja. Voltimita (voltmeter) hupima tofauti ya uwezo. Huunganishwa kwenye kijenzi, si mfululizo ndani yake.",
      ],
    },
    {
      heading: "Ukinzani ni kizuizi kinachoamua mkondo",
      paragraphs: [
        "Ukinzani (resistance) hupima kiasi ambacho kijenzi kinapinga mkondo. Kizio chake ni ohm. Kwa kijenzi kwenye halijoto isiyobadilika, mkondo ni sawia na tofauti ya uwezo. Sawa na sawia inamaanisha mmoja huzidisha mara mbili wakati mwingine unazidisha mara mbili. Kigezo kisichobadilika katika uhusiano huo ni ukinzani. Kwa hiyo tofauti ya uwezo ni sawa na mkondo mara ukinzani. Kupanga upya ni ujuzi wa kila siku. Ukinzani ni volteji iliyogawanywa kwa mkondo. Mkondo ni volteji iliyogawanywa kwa ukinzani.",
        "Kanuni hiyo inadhani halijoto inabaki ile ile. Balbu ya nyuzi (filament bulb) hupata joto inapong'aa. Ukinzani wake hupanda inapokuwa moto. Kwa hiyo grafu yake ya mkondo dhidi ya volteji ni mkunjo. Mstari si mnyoofu. Kutaja dhana hiyo ni sehemu ya kutumia mlinganyo kwa uaminifu. Vijenzi vingine huvunja dhana hiyo kwa makusudi. Themista (thermistor) hubadilisha ukinzani na halijoto. Dayodi (diode) huruhusu mkondo kupita upande mmoja tu.",
      ],
    },
    {
      heading: "Mfululizo na sambamba ni matokeo, si mapatano",
      paragraphs: [
        "Katika mfululizo kuna njia moja. Mkondo hauna pa pengine pa kwenda. Kwa hiyo ni ule ule kote kwenye mzunguko. Ukinzani unajumlishwa, kwa sababu chaji husukumwa kupitia kila kizuizi kimoja baada ya kingine. Katika sambamba kuna njia kadhaa. Mkondo hugawanyika kati yao. Ukinzani wote hupungua. Njia mpya hurahisisha chaji kupita. Kwa hiyo mzunguko sambamba huvuta mkondo zaidi kutoka kwenye umeme ule ule.",
        "Kanuni zote mbili zinatoka kwenye ukweli huo huo mbili. Chaji huhifadhiwa kwenye makutano. Nishati kwa kulombu huhifadhiwa kwenye mzunguko. Mwanafunzi anayeweza kuzitunga kanuni anaweza kuanza swali jipya. Swali hilo linaweza kuwa asiyewahi kuliona. Mwanafunzi aliyekariri 'mfululizo hujumlisha' hana kitu cha kurejea. Mzunguko mchanganyiko unahitaji kanuni zote mbili kwa wakati mmoja.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "Uhusiano kati ya tofauti ya uwezo, mkondo na ukinzani. Panga upya kabla ya kuweka namba. Kisha kiasi unachotaka kinabaki peke yake upande wa kushoto.",
      notation: "V = I R",
      caption:
        "V ni tofauti ya uwezo kwa volti. I ni mkondo kwa ampea. R ni ukinzani kwa ohm. Mlinganyo unashikilia kwa kijenzi kwenye halijoto isiyobadilika.",
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "Kila alama ni kiasi chenye kizio. Kizio ndicho kinachofanya jibu likaguliwe.",
      notation: "V kwa volti (V) · I kwa ampea (A) · R kwa ohm (Ω) · P kwa wati (W)",
      caption:
        "Jibu la nne si jibu. Ohm nne ni jibu. Volti nne ingekuwa dai tofauti kuhusu mzunguko.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "Mizunguko miwili kando kwa kando. Katika mzunguko wa mfululizo njia moja hupita kwenye balbu zote mbili. Mkondo ule ule hupita kila balbu. Volteji ya umeme hugawanyika kati yao. Katika mzunguko sambamba kila balbu ina tawi lake. Kila tawi lina volteji kamili ya umeme. Mkondo hugawanyika kati ya matawi.",
      notation: "mfululizo: njia moja · sambamba: matawi mawili kwenye umeme ule ule",
      caption:
        "Mishale ni muhimu. Katika mfululizo mkondo una njia moja. Katika sambamba hugawanyika kwenye makutano na kuungana tena. Lebo ya volteji imeandikwa kwenye kila tawi. Haikuandikwa kwenye mzunguko wote.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "Mkondo dhidi ya tofauti ya uwezo, kwa kipingamkondo kisichobadilika (fixed resistor) na kwa balbu ya nyuzi. Kipingamkondo hutoa mstari mnyoofu unaopita kwenye asili. Mkunjo wa balbu hupanda inapopata joto. Ukinzani wake hupanda pamoja nayo.",
      notation: "kipingamkondo: mnyoofu kupitia asili · balbu: mkunjo unaopanda kisha kulainika",
      caption:
        "Mteremko wa mstari mnyoofu ni moja juu ya ukinzani. Mteremko unamaanisha ugumu wa kupanda. Mkunjo si kosa. Dhana ya halijoto isiyobadilika imeacha kushikilia.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Umeme wa volti kumi na mbili husukuma mkondo wa ampea tatu kupitia kipingamkondo. Tafuta ukinzani wake.",
      steps: [
        {
          move: "Andika mlinganyo. Panga upya kwa kiasi kinachoulizwa: R = V / I.",
          why:
            "Swali linatoa V na I. Linauliza R. Kwa hiyo R lazima ibaki peke yake kabla namba yoyote kuingizwa. Kuweka namba kwanza na kupanga baadaye ndipo makosa huanza.",
        },
        {
          move: "Weka thamani: R = 12 / 3.",
          why:
            "Volti kumi na mbili na ampea tatu tayari ziko katika vizio sahihi. Kwa hiyo hakuna ubadilishaji unaohitajika. Kuandika vizio pembeni ya namba kunaonyesha maana ya mgawanyo.",
        },
        {
          move: "Hesabu na taja kizio: R = 4 Ω.",
          why:
            "Volti zilizogawanywa kwa ampea hutoa ohm. Nne peke yake haisemi ni kizio gani. Inaweza kuwa ohm nne, volti nne au ampea nne.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Vipingamkondo viwili vya ohm sita vimeunganishwa mfululizo kwenye umeme wa volti kumi na mbili. Tafuta mkondo katika mzunguko na tofauti ya uwezo kwenye kila kipingamkondo.",
      steps: [
        {
          move: "Tafuta ukinzani wote: R = 6 + 6 = 12 Ω.",
          why:
            "Katika mfululizo chaji hupita kupitia vipingamkondo vyote viwili kimoja baada ya kingine. Kwa hiyo vizuizi hivyo viwili vinajumlishwa. Mkondo ule ule hupita kwenye kila kimoja.",
        },
        {
          move: "Panga V = I R kupata mkondo peke yake. Kisha I = V / R = 12 / 12.",
          why:
            "Volteji ya umeme hufanya kazi kwenye mchanganyiko wote wa mfululizo. Kwa hiyo ukinzani wote ndicho kigawanyo sahihi kwa mkondo wote.",
        },
        {
          move: "Hesabu: I = 1 A. Kisha tafuta tofauti ya uwezo kwa kila kimoja: V = I R = 1 × 6.",
          why:
            "Mkondo ni ule ule kupitia vipingamkondo vyote viwili. Kwa hiyo kila kimoja huchukua ampea moja. Kila tofauti ya uwezo ni volti sita. Hizo mbili zinajumlishwa kupata umeme wa volti kumi na mbili. Hiyo jumla ni ukaguzi wa hesabu ya nishati.",
        },
      ],
      answer: "1 A, na 6 V kwenye kila kipingamkondo",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Mkondo hutumika unapozunguka mzunguko. Kwa hiyo balbu hutumia sehemu yake.",
      whyItFails:
        "Chaji huhifadhiwa. Balbu ingetumia mkondo, chaji ingelazimika kurundikana ndani yake. Hakuna kitu katika fizikia kinachoruhusu hilo. Balbu huchukua nishati, si chaji. Kwa hiyo mkondo baada ya balbu ni sawa na mkondo kabla yake.",
      correction:
        "Tenganisha sarafu hizo mbili. Chaji huzunguka mzunguko na haitumiki kamwe. Nishati kwa kila chaji hupeanwa kwenye kila kijenzi. Amimeta husoma thamani ile ile kote kwenye mzunguko wa mfululizo. Kisomo cha voltimita ndicho kinachobadilika.",
      contrast: {
        wrong: "mkondo baada ya balbu ni mdogo kwa sababu balbu ilitumia sehemu yake",
        right: "mkondo ni ule ule; balbu ilihamisha nishati kutoka kwa chaji iliyopita ndani yake",
      },
    },
    {
      id: "m2",
      belief: "Volteji ni ile ile kila mahali katika mzunguko wa mfululizo.",
      whyItFails:
        "Tofauti ya uwezo ni nishati inayohamishwa kwa kila kulombu. Katika mzunguko wa mfululizo kila kulombu hupita kila kijenzi kimoja baada ya kingine. Tuseme kila kijenzi kilichukua volteji kamili ya umeme. Basi chaji ingepata nishati ambayo haikupewa kamwe. Kwa hiyo tofauti za uwezo lazima zijumlishwe kupata volteji ya umeme.",
      correction:
        "Katika mfululizo mkondo ni ule ule kila mahali. Tofauti za uwezo zinajumlishwa. Katika sambamba tofauti ya uwezo ni ile ile kwenye kila tawi. Mikondo inajumlishwa. Kanuni hizi mbili ni kioo cha moja na nyingine.",
      contrast: {
        wrong: "mfululizo: 12 V kwenye kila balbu kati ya mbili",
        right: "mfululizo: 6 V kwenye kila balbu kati ya mbili zinazofanana, zikijumlisha 12 V",
      },
    },
    {
      id: "m3",
      belief: "Kuongeza balbu ya pili sambamba hufanya mzunguko mgumu zaidi wa kusukuma mkondo. Kwa hiyo balbu zote mbili hufifia.",
      whyItFails:
        "Tawi la sambamba huipea chaji njia nyingine. Hiyo hurahisisha kupita, si kugumu. Ukinzani wote hupungua, kwa hiyo umeme hutoa mkondo zaidi. Kila tawi bado liko moja kwa moja kwenye umeme. Kwa hiyo kila balbu huhifadhi volteji kamili na kubaki na mwangaza kama awali.",
      correction:
        "Katika mfululizo ukinzani unajumlishwa. Kila kijenzi hushiriki volteji, kwa hiyo zote mbili hufifia. Katika sambamba kila tawi linaona volteji kamili ya umeme. Mwangaza haubadiliki, na betri hutoa mkondo zaidi wa jumla.",
      contrast: {
        wrong: "sambamba: balbu mbili zinashiriki 12 V, kwa hiyo kila moja hupata 6 V",
        right: "sambamba: kila tawi hupata 12 V na mikondo inajumlishwa",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Kipingamkondo chenye ukinzani wa ohm nane kinabeba mkondo wa ampea mbili. Tofauti ya uwezo kwenye hicho ni ipi?",
      hint: "Unaulizwa V, na mlinganyo tayari una V peke yake upande wa kushoto.",
      answer: "16 V",
      feedback: {
        correct:
          "Uliweka kwenye V = I R na ukahifadhi kizio: ampea mbili mara ohm nane ni volti kumi na sita.",
        incorrect:
          "Kagua ni kiasi gani ulihesabu. Kugawanya badala ya kuzidisha kungetoa robo, ambayo ni jibu la aina ya ukinzani kwa swali la volteji.",
      },
    },
    {
      id: "p2",
      prompt:
        "Balbu tatu zinazofanana zimeunganishwa mfululizo kwenye umeme wa volti kumi na mbili. Tofauti ya uwezo kwenye kila balbu ni ipi, na mkondo gani unapita ikiwa kila moja ina ukinzani wa ohm nne?",
      hint:
        "Volteji ya umeme inashirikiwa kwa usawa kwa sababu balbu zinafanana. Tafuta ukinzani wote kwanza, kisha mkondo.",
      answer: "4 V kwenye kila balbu, na mkondo wa 1 A",
      feedback: {
        correct:
          "Volti kumi na mbili zilizoshirikiwa kati ya balbu tatu zinazofanana ni volti nne kwa kila moja, na volti kumi na mbili kwenye ohm kumi na mbili ni ampea moja.",
        incorrect:
          "Ukitoa volti kumi na mbili kwa kila balbu, tofauti za uwezo zingejumlisha volti thelathini na sita kutoka umeme wa volti kumi na mbili. Katika mfululizo volteji hushirikiwa na mkondo ni mmoja.",
      },
    },
    {
      id: "p3",
      prompt:
        "Balbu mbili zimeunganishwa sambamba kwenye umeme wa volti sita. Kila moja ina ukinzani wa ohm tatu. Tafuta mkondo katika kila tawi. Kisha tafuta mkondo wote kutoka kwenye umeme.",
      hint:
        "Kila tawi liko moja kwa moja kwenye umeme, kwa hiyo kila tawi lina volti sita kamili. Hesabu tawi moja kwanza.",
      answer: "2 A katika kila tawi, kwa hiyo 4 A kwa jumla",
      feedback: {
        correct:
          "Kila tawi lilichukua volti sita kamili na kuvuta ampea mbili, na mikondo inajumlishwa kwenye makutano kwa sababu chaji huhifadhiwa.",
        incorrect:
          "Ukigawanya volteji kwa nusu kati ya matawi, uliitendea mzunguko sambamba kana kwamba ni mfululizo. Kila tawi limeunganishwa moja kwa moja kwenye umeme.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini balbu ya pili sambamba haififishi ya kwanza. Eleza kwa nini balbu ya pili mfululizo hufifisha zote mbili.",
      modelAnswer:
        "Katika sambamba, kila tawi liko moja kwa moja kwenye umeme. Kwa hiyo kila balbu ina tofauti kamili ya uwezo ya umeme. Kila balbu huhamisha nishati ile ile kwa kila kulombu kama awali. Umeme hutoa mkondo zaidi wa jumla kwa sababu kuna njia mbili. Katika mfululizo kuna njia moja. Chaji hupita kupitia balbu zote mbili. Tofauti ya uwezo ya umeme inashirikiwa kati yao. Kila balbu huhamisha nishati ndogo kwa kila kulombu. Kwa hiyo zote mbili ni hafifu zaidi.",
      marking: [
        "Husema kwamba kila tawi la sambamba lina tofauti kamili ya uwezo ya umeme.",
        "Husema kwamba katika mfululizo tofauti ya uwezo inashirikiwa kati ya vijenzi.",
        "Huhusisha tofauti ya uwezo kwenye balbu na nishati inayohamishwa kwa kila kulombu, na kwa hiyo na mwangaza.",
        "Hueleza mabadiliko ya mkondo wote katika hali ya sambamba kama njia ya ziada, si kama mabadiliko ya kila tawi.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Umeme wa volti kumi na mbili umeunganishwa kwenye mchanganyiko wa mfululizo wa kipingamkondo cha ohm nne na kipingamkondo cha ohm nane. Tafuta mkondo na tofauti ya uwezo kwenye kila kipingamkondo.",
      modelAnswer:
        "Ukinzani wote ni ohm kumi na mbili. Kwa hiyo mkondo ni ampea moja. Kipingamkondo cha ohm nne huchukua volti nne. Kipingamkondo cha ohm nane huchukua volti nane. Nne na nane zinajumlisha kupata umeme wa volti kumi na mbili.",
      marking: [
        "Hujumlisha ukinzani kwa mchanganyiko wa mfululizo.",
        "Hutumia I = V / R na ukinzani wote kupata ampea moja.",
        "Hutumia V = I R kwenye kila kipingamkondo kando kupata volti nne na volti nane, na kukagua kwamba zinajumlisha umeme.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Umeme wa 12 V umeunganishwa kwenye kipingamkondo cha 4 Ω. Jibu sehemu zote tatu, ukionyesha hesabu kwa kila moja.",
      modelAnswer:
        "Sehemu (a): I = V ÷ R = 12 ÷ 4 = 3 A. Sehemu (b): V = I R = 0.50 × 4 = 2 V. Sehemu (c): Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Hutumia mkondo = volteji ÷ ukinzani kwa sehemu (a).",
        "Hutoa 3 A pamoja na kizio cha ampea kwa sehemu (a).",
        "Hutumia volteji = mkondo × ukinzani kwa sehemu (b).",
        "Hutoa 2 V pamoja na kizio cha volti kwa sehemu (b).",
        "Hutumia chaji = mkondo × muda kwa sehemu (c).",
        "Hutoa 60 C pamoja na kizio cha kulombu kwa sehemu (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Hesabu mkondo kupitia kipingamkondo. Toa jibu lako kwa A.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Onyesha hesabu uliyotumia",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3"],
              label: "volteji ÷ ukinzani",
            },
            explanation:
              "Mkondo ni volteji iliyogawanywa kwa ukinzani. Kwa hiyo 12 V ÷ 4 Ω = 3 A. Kizio cha ampea ni cha jibu. Mkondo ni kiasi kinachohesabiwa, si volteji.",
          },
          {
            id: "b",
            prompt: "Mkondo umebadilishwa kuwa 0.50 A. Hesabu tofauti ya uwezo kwenye kipingamkondo hicho hicho. Toa jibu lako kwa V.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Onyesha hesabu uliyotumia",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "mkondo × ukinzani",
            },
            explanation:
              "Tofauti ya uwezo ni mkondo uliozidishwa kwa ukinzani. Kwa hiyo 0.50 A × 4 Ω = 2 V. Mkondo mdogo hutoa tofauti ndogo ya uwezo kwenye kipingamkondo kile kile. Huo ni uhusiano wa sawia ambao mlinganyo unaeleza.",
          },
          {
            id: "c",
            prompt: "Mkondo wa 3 A unapita kwa 20 s. Hesabu chaji iliyohamishwa. Toa jibu lako kwa C.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Onyesha hesabu uliyotumia",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "mkondo × muda",
            },
            explanation:
              "Chaji ni mkondo uliozidishwa kwa muda. Kwa hiyo 3 A × 20 s = 60 C. Kuzidisha kwa muda hujumlisha chaji inayopita kila sekunde. Kwa hiyo jibu ni chaji ya jumla, si kasi.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt:
        "Oanisha kila kijenzi cha mzunguko na eneo lake kwenye mchoro.",
      modelAnswer:
        "Betri ni mistari miwili sambamba upande wa kushoto. Kipingamkondo ni mstatili ulio kwenye waya wa juu. Amimeta ni mduara ulioandikwa A upande wa kulia. Waya wa kuunganisha ni mstari unaounganisha vijenzi.",
      marking: [
        "Hutambua alama ya betri.",
        "Hutambua alama ya kipingamkondo.",
        "Hutambua alama ya amimeta.",
        "Hutambua waya wa kuunganisha.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "Mzunguko wa mstatili. Betri iko kwenye waya wa kushoto. Kipingamkondo kiko kwenye waya wa juu. Amimeta, iliyoandikwa A, iko kwenye waya wa kulia. Nafasi 1 inaonyesha betri kwenye waya wa kushoto. Nafasi 2 inaonyesha kipingamkondo kwenye waya wa juu. Nafasi 3 inaonyesha amimeta, iliyoandikwa A, kwenye waya wa kulia. Nafasi 4 inaonyesha waya wa kuunganisha kwenye waya wa juu.",
        shapes: [
          { kind: "line", x1: 40, y1: 40, x2: 340, y2: 40 },
          { kind: "line", x1: 340, y1: 40, x2: 340, y2: 140 },
          { kind: "line", x1: 340, y1: 140, x2: 40, y2: 140 },
          { kind: "line", x1: 40, y1: 140, x2: 40, y2: 40 },
          { kind: "line", x1: 28, y1: 78, x2: 52, y2: 78 },
          { kind: "line", x1: 32, y1: 92, x2: 48, y2: 92 },
          { kind: "rect", x: 160, y: 31, width: 60, height: 18 },
          { kind: "circle", cx: 340, cy: 90, r: 16 },
          { kind: "text", x: 335, y: 96, text: "A", size: 15 },
        ],
        targets: [
          { id: "battery", x: 16, y: 85 },
          { id: "resistor", x: 190, y: 22 },
          { id: "ammeter", x: 365, y: 120 },
          { id: "wire", x: 100, y: 40 },
        ],
        labels: [
          { id: "l1", text: "Betri: kijenzi kinachotoa tofauti ya uwezo", targetId: "battery" },
          { id: "l2", text: "Kipingamkondo: kijenzi kinachopinga mkondo", targetId: "resistor" },
          { id: "l3", text: "Amimeta: kipimo kinachopima mkondo", targetId: "ammeter" },
          { id: "l4", text: "Waya wa kuunganisha: njia inayobeba chaji kuzunguka mzunguko", targetId: "wire" },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Gari lina balbu mbili za taa zinazofanana. Zikiwa zimeunganishwa zote mbili, betri hutoa mkondo zaidi kuliko ikiwa moja. Mwanafunzi anasema hii inathibitisha kwamba balbu ya pili inatumia nishati ya ziada ambayo ya kwanza haipati tena. Tumia kanuni za sambamba kueleza kinachotokea. Eleza kwa nini balbu ya kwanza haiathiriwi.",
      whyItTransfers:
        "Mazingira ni gari badala ya mzunguko uliochorwa, na maelezo yasiyo sahihi yanaonekana ya kweli kwa sababu mkondo wote kweli hupanda. Mwanafunzi lazima atenganishe kiasi cha tawi na kiasi cha umeme, ambayo ni hoja ile ile katika muktadha usio na mchoro.",
      answer:
        "Balbu ziko sambamba, kwa hiyo kila tawi lina volteji kamili ya betri na huvuta mkondo ule ule kama ilivyokuwa peke yake. Betri hutoa mkondo zaidi wa jumla kwa sababu kuna matawi mawili, si kwa sababu balbu ya kwanza imepoteza kitu. Nishati kwa kila kulombu kwenye balbu ya kwanza haibadiliki, kwa hiyo mwangaza wake haubadiliki.",
      marking: [
        "Hutambua muunganisho wa sambamba na kusema kila tawi lina volteji kamili ya umeme.",
        "Hutenganisha mkondo wote na mkondo wa tawi.",
        "Huhitimisha kwamba tofauti ya uwezo ya balbu ya kwanza, na kwa hiyo mwangaza wake, haibadiliki.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Kipingamkondo cha ohm mbili na kipingamkondo cha ohm sita viko sambamba kwenye umeme wa volti kumi na mbili. Mkondo katika kila tawi ni upi?",
      answer: "Ampea sita katika tawi la ohm mbili na ampea mbili katika tawi la ohm sita.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Eleza, kwa kutumia nishati kwa kila kulombu, kisomo cha voltimita cha volti sita kwenye balbu kinamaanisha nini.",
      answer:
        "Joul sita za nishati huhamishwa kutoka kwenye chaji kwenda kwenye mazingira ya balbu, kwa kila kulombu linalopita ndani yake — kama mwanga na joto.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Grafu ya mkondo dhidi ya volteji ya balbu ya nyuzi hupinda juu. Hiyo inakuambia nini kuhusu ukinzani wake inapopata joto, na dhana ipi katika V = I R imeacha kushikilia?",
      answer:
        "Ukinzani hupanda nyuzi zinapopata joto, kwa hiyo grafu si mstari mnyoofu. Dhana kwamba halijoto inabaki ile ile imeacha kushikilia.",
      when: "month-later",
    },
  ],

  summary: [
    "Chaji huhifadhiwa na hupita. Nishati kwa kila chaji huhamishwa. Mkondo na tofauti ya uwezo ni vipimo vya mawazo hayo mawili.",
    "Katika mfululizo mkondo ni ule ule kila mahali. Tofauti za uwezo zinajumlishwa. Katika sambamba tofauti ya uwezo ni ile ile kwenye kila tawi. Mikondo inajumlishwa.",
    "V = I R inashikilia kwa kijenzi kwenye halijoto isiyobadilika. Kizio ni sehemu ya jibu.",
    "Mwangaza hufuata nishati inayohamishwa kwa kila kulombu. Hiyo ni tofauti ya uwezo kwenye balbu.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Mizunguko ya umeme hufafanuliwa kama vijenzi vilivyounganishwa kwa mpangilio wa kusoma, na lebo ya volteji ya kila tawi hutangazwa kabla ya vijenzi vyake.",
    },
    {
      need: "low-vision",
      alternative:
        "Mfano wa mzunguko unaweza kuonwa kwa ukubwa mkubwa na mishale yenye utofautishaji mkubwa, na kila thamani pia imechapishwa kama maandishi kando ya mchoro.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kanuni mbili za mzunguko zimetolewa kama jozi ya sentensi fupi zinazolingana, na mifano iliyofanyiwa hufuata mfuatano uleule wa kupanga, kuweka namba na kizio kila mara.",
    },
    {
      need: "motor",
      alternative:
        "Hakuna kuingiliana kunahitajika: hali ya sambamba na mfululizo zinaonyeshwa kando kwa kando badala ya kujengwa na mwanafunzi.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa dhidi ya maudhui ya fizikia ya GCSE yaliyochapishwa kwa umeme.",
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
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
