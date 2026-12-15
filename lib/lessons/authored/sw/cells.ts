import type { AuthoredLesson } from "../../../lesson-contract";
import { BIOLOGY_CELLS } from "../biology-cells";

// RASIMU YA KISWAHILI — Batch 42. Bado mwalimu asilia wa Kiswahili hajakagua.
// Tafsiri hii inafuata muundo na sayansi za somo la Kiingereza.
export const SWAHILI_LESSON: AuthoredLesson = {
  ...BIOLOGY_CELLS,
  curriculum: {
    reference: "GCSE Biology, biolojia ya seli: muundo wa seli, seli maalum na eneo la uso",
    level: "Key Stage 3 hadi GCSE",
    note: "Wigo umeorodheshwa dhidi ya maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  objectives: [
    {
      statement:
        "Taja miundo ambayo seli za wanyama zinashiriki. Sema kila mmoja hufanya nini kwa seli. Usiandike jina tu.",
      evidence:
        "Mwanafunzi anaeleza kiwamboseli (cell membrane) kama ukingo unaodhibiti kinachoingia na kutoka, sitoplazimu (cytoplasm) kama mahali athari hutokea, kiini kama hifadhi ya nyenzo za urithi, na mitochondria kama mahali nishati hutolewa kutoka glukosi.",
    },
    {
      statement: "Eleza jinsi umbo la seli maalum inavyosaidia kufanya kazi moja.",
      evidence:
        "Kwa seli ya unywele wa mzizi (root hair cell), mwanafunzi anahusisha kichomo kirefu na eneo kubwa la uso, na hivyo kasi kubwa ya kunyonya maji na ayoni za madini.",
    },
    {
      statement: "Eleza kwa nini seli nyingi ni ndogo. Tumia uhusiano kati ya eneo la uso na ujazo.",
      evidence:
        "Mwanafunzi anasema kwamba seli inapokua ujazo wake huongezeka haraka kuliko eneo la uso, kwa hiyo kiwamboseli hakiwezi tena kutoa oksijeni ya kutosha na kuondoa taka za kutosha kwa seli nzima.",
    },
  ],
  priorKnowledge: {
    ...BIOLOGY_CELLS.priorKnowledge,
    check: [
      {
        id: "d1",
        question: "Kipimo kidogo zaidi ambacho kiumbe hai kimeundwa nacho ni kipi?",
        answer:
          "Seli. Viumbe vingine hai ni seli moja. Kila kiumbe kikubwa zaidi kimeundwa na seli nyingi zinazofanya kazi pamoja.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "Nyumba ina kuta, vyumba na mfumo wa kupasha joto. Sehemu ipi ya seli inafanana na ukuta? Sehemu ipi inafanana na mfumo wa kupasha joto?",
        answer:
          "Kiwamboseli (cell membrane) kinafanana na ukuta. Kinatenganisha ndani na nje. Mitochondria inafanana na mfumo wa kupasha joto. Hutoa nishati.",
        targets: ["cells"],
      },
    ],
  },
  introduction: {
    hook:
      "Vunja uso wa ngozi yako. Pengo hufungwa ndani ya siku chache. Hakuna kinachoongezwa kutoka nje. Seli zilizo kwenye ukingo wa jeraha hugawanyika na kujaza nafasi. Seli inaweza kufanya hivyo kwa sababu ni karakana inayoweza kujinakili. Jeraha kwenye shina la mmea hupona vivyo hivyo. Ndiyo hivyo pia kwa mchubuko kwenye magamba ya samaki, na jeraha kwenye jani.",
    why:
      "Seli ni kipimo kidogo zaidi kinachoweza kufanya michakato yote ya uhai. Huingiza maada. Hutoa nishati. Hujenga molekuli. Hujinakili maelekezo yake yenyewe. Karibu kila swali katika biolojia linauliza seli inafanya nini. Ndiyo sababu sehemu zilizo ndani yake ni muhimu. Orodha ya majina si maelezo. Kila sehemu ipo kwa sababu ya kazi. Umbo la seli ni ushahidi wa kazi inayoifanya.",
  },
  explanation: [
    {
      heading: "Seli ni ukingo unaozunguka karakana ya kemikali",
      paragraphs: [
        "Kila seli imefunikwa kwa kiwamboseli (cell membrane). Kiwamboseli ni tabaka jembamba. Kinatenganisha ndani na nje. Pia kinadhibiti kinachopita ndani. Udhibiti huo ndio sehemu muhimu. Ukuta tupu haungeruhusu kitu kuingia wala kutoka. Seli haingeweza kuingiza glukosi au oksijeni. Haingeweza kuondoa taka inazozalisha. Ndani ya kiwamboseli kuna sitoplazimu (cytoplasm). Hiyo ni mmumunyo wa maji. Athari nyingi za seli hutokea hapo. Sitoplazimu pia inashikilia nyenzo za urithi. Nyenzo hizo hubeba maelekezo ya kujenga na kuendesha seli. Kila sehemu iliyo ndani ya seli yenye kazi yake huitwa oganeli (organelle).",
        "Seli za wanyama hushikilia nyenzo zao za urithi ndani ya kiini. Pia zina mitochondria. Hizo ni mahali nishati hutolewa kutoka glukosi. Kutolewa huko hutokea wakati wa upumuaji (respiration). Seli za mimea zina sehemu hizo za msingi. Zinaongeza tatu zaidi. Kila nyongeza hujibu tatizo ambalo mmea unao. Mnyama hana tatizo hilo. Mmea hauwezi kutembea kutafuta mwanga au maji. Hauwezi kutumia mifupa kusimama wima.",
      ],
    },
    {
      heading: "Seli za mimea huongeza miundo mitatu, kila moja kwa sababu",
      paragraphs: [
        "Seli ya mmea ina ukutaseli (cell wall) nje ya kiwamboseli chake. Ukuta huo hufanywa kwa selulosi. Selulosi ni maada imara. Uimara huo huiwezesha mmea kusimama bila mifupa. Kiwamboseli bado kipo, ndani ya ukuta. Bado kinadhibiti kinachoingia. Kwa hiyo seli ya mmea si sanduku tu. Seli ya mmea inapoingiza maji, vakuoli (vacuole) huvimba. Inasukuma kiwamboseli dhidi ya ukuta. Shinikizo hilo hushikilia shina laini likiwa imara badala ya kulegea.",
        "Kloroplasti hushikilia klorofili. Klorofili ni rangi ya kijani. Hufyonza mwanga. Mmea kisha hutengeneza glukosi kutoka kaboni dioksidi na maji. Seli ya mzizi haina kloroplasti. Hakuna mwanga unaofika chini ya udongo. Ndiyo sababu mmea hutegemea majani yake kwa sukari. Vakuoli ya kudumu huhifadhi maji na vitu vilivyoyeyuka. Inabaki ndani ya seli, tofauti na tone ndogo la muda. Kila moja ya miundo hii ni ushahidi wa jinsi mmea unavyoishi.",
      ],
    },
    {
      heading: "Umaalumu ni umbo linalofanya kazi",
      paragraphs: [
        "Seli nyingi katika kiumbe kikubwa ni maalum. Hiyo inamaanisha umbo lazo na sehemu zake zinaendana na kazi moja. Seli ya damu nyekundu ina bonde kila upande. Umbo hilo huitwa biconcave. Huipa seli eneo kubwa la uso kwa ujazo wake. Kwa hiyo seli inaweza kuchukua na kutoa oksijeni haraka. Seli pia hupoteza kiini chake inapokomaa. Hiyo huacha nafasi zaidi kwa hemoglobini. Hemoglobini ni rangi inayobeba oksijeni. Bila kiini seli haiwezi kugawanyika wala kujirekebisha. Huishi takriban miezi minne.",
        "Seli ya unywele wa mzizi (root hair cell) ina kichomo kirefu na chembamba ndani ya udongo. Kichomo huongeza eneo la uso la seli. Maji na ayoni za madini kisha vinaweza kuvuka kiwamboseli haraka. Seli ya spermu (sperm cell) ina mkia wa kusogea. Pia ina mitochondria nyingi. Mitochondria hizo hutoa nishati ambayo mwendo unahitaji. Seli ya neva ni ndefu. Seli moja inaweza kubeba ishara umbali mrefu. Katika kila kisa umbo si mapambo. Ni namna ya kimwili ya kazi hiyo. Ayoni za madini zinaweza pia kuingizwa kwa usafirishaji amilifu (active transport). Usafirishaji amilifu ni mwendo unaotumia nishati, si usambazaji (diffusion). Unaweza kusukuma maada dhidi ya mteremko. Mteremko ni tofauti katika mkusanyiko.",
      ],
    },
    {
      heading: "Kwa nini seli hubaki ndogo",
      paragraphs: [
        "Seli inapokua, ujazo wake hupanda haraka sana kuliko eneo lake la uso. Ujazo hukua kwa mchepuo wa tatu wa urefu. Eneo hukua kwa mraba wa urefu. Seli inayozidisha upana mara mbili ina ujazo mara nane. Ina kiwamboseli mara nne tu. Oksijeni na glukosi huingia kupitia kiwamboseli. Taka hutoka vivyo hivyo. Seli kubwa haiwezi kutoa ndani yake haraka vya kutosha. Kiwamboseli bora hakiwezi kurekebisha hilo.",
        "Kwa hiyo kiumbe kikubwa hujengwa kwa seli nyingi ndogo. Seli chache kubwa mno hazingefanya kazi. Seli zinazohitaji kubadilishana haraka zimeundwa kuongeza eneo la uso. Zimebanwa, zimelembezwa au zimekunjwa. Seli ya unywele wa mzizi ni ndogo, lakini ina kichomo kirefu. Inapata eneo la uso bila kupata ujazo mwingi. Utando wa ndani ya utumbo mdogo hufanya kazi vivyo hivyo. Una mishipa kama vidole badala ya mrija laini.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      body:
        "Seli ya mnyama ina kiwamboseli kinachodhibiti kinachoingia na kutoka. Sitoplazimu ni mahali athari hutokea. Kiini hushikilia maelekezo ya urithi. Mitochondria hutoa nishati kutoka glukosi. Ribosomu hukusanya protini. Kila sehemu ina kazi badala ya jina tu, ili orodha iwe na maana.",
      notation: "kiwamboseli · sitoplazimu · kiini · mitochondria · ribosomu",
      caption:
        "Kiwamboseli ni ukingo. Si ukuta wa chumba, kwa sababu kinachagua kinachovuka. Seli iliyopoteza udhibiti huo ingejazwa na kila kitu kinachoizunguka. Pia ingepoteza vitu inavyohitaji.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "Oksijeni huingia kwenye seli kwa sababu mkusanyiko wake nje ni mkubwa kuliko ndani. Kwa hiyo inasambaa (diffuse) chini ya mteremko huo. Kaboni dioksidi hutoka kwa sababu hiyo hiyo kinyume. Upumuaji huifanya iwe ya haraka kuliko inavyotumika.",
      notation: "oksijeni: juu nje → chini ndani · kaboni dioksidi: juu ndani → chini nje",
      caption:
        "Usambazaji unahitaji tofauti katika mkusanyiko. Pia unahitaji njia fupi. Seli iliyobanwa inashikilia vyote viwili. Ndiyo sababu umbo la seli ya damu nyekundu ni sehemu ya kazi yake. Si bahati mbaya ya mchoro.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Seli ya unywele wa mzizi ni ndefu na nyembamba. Umbo hili hutoa eneo kubwa la uso linalogusana na udongo. Eneo hilo kubwa huruhusu maji na ayoni za madini kuvuka haraka. Seli fupi na mviringo ya ujazo sawa haiwezi kufanya hivyo.",
      notation: "kichomo kirefu → eneo kubwa la uso → unyonyaji wa haraka",
      caption:
        "Kichomo huongeza kidogo tu kwenye ujazo wa seli. Kwa hiyo karibu faida yote iko kwenye eneo la uso. Radiator hufanya biashara hiyo hiyo. Imeundwa na mabawa kwa sababu hiyo hiyo.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "Seli ya mmea ina ukuta wa selulosi nje ya kiwamboseli chake. Ukuta ni imara chini ya mvutano. Uimara huo huruhusu seli kushikilia umbo lake. Pia huruhusu mmea kusimama wima bila mifupa. Vakuoli inasukuma kiwamboseli dhidi ya ukuta, kwa hiyo tishu zinabaki imara.",
      notation: "ukutaseli: selulosi · vakuoli: hifadhi ya maji na uvimbe (turgor)",
      caption:
        "Mmea uliopoteza maji hunyauka. Vakuoli zake zimepungua. Kiwamboseli hakikandamizwi tena dhidi ya ukuta. Ukuta bado upo. Ndiyo sababu mmea hauanguki kabisa.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Seli ya unywele wa mzizi ina kichomo kirefu na chembamba ndani ya udongo. Eleza jinsi umbo hili linavyosaidia mmea kunyonya maji na ayoni za madini.",
      steps: [
        {
          move: "Taja kazi ya seli kwanza. Inanyonya maji na ayoni za madini kutoka udongo.",
          why:
            "Umbo halina maana bila kazi. Bila kazi, kichomo ni kipengele cha kukariri tu.",
        },
        {
          move: "Husisha kichomo na eneo la uso. Umbo refu na nyembamba hutoa eneo kubwa la kiwamboseli linalogusana na udongo.",
          why:
            "Unyonyaji hutokea kupitia kiwamboseli. Kwa hiyo kasi hutegemea kiwamboseli kiasi gani kimefichuliwa. Kichomo kirefu hufichua kiwamboseli zaidi kwa ujazo karibu uleule.",
        },
        {
          move: "Husisha eneo la uso na kasi. Eneo kubwa linamaanisha maji na ayoni nyingi zaidi huvuka kila sekunde.",
          why:
            "Usambazaji na usafirishaji amilifu vyote hutegemea eneo lililopo. Umbo halibadilishi udongo wala hitaji la mmea. Hubadilisha jinsi maada inavyovuka haraka.",
        },
      ],
      answer:
        "Kichomo kirefu huipa seli eneo kubwa la uso linalogusana na udongo. Kwa hiyo maji na ayoni za madini vinaweza kuvuka kiwamboseli haraka. Seli fupi na mviringo haikuweza kufanya hivyo.",
    },
    {
      id: "w2",
      prompt:
        "Seli ya damu nyekundu haina kiini. Mwanafunzi anasema hii inamaanisha haiwezi kuwa seli hai. Tathmini kauli ya mwanafunzi.",
      steps: [
        {
          move: "Sema kiini kawaida hufanya nini. Hushikilia maelekezo ya urithi na kudhibiti seli.",
          why:
            "Kauli inategemea kiini ni kwa ajili ya nini. Seli isiyo na kiini imepoteza kitu muhimu. Kwa hiyo kauli si ya kipuuzi.",
        },
        {
          move: "Eleza seli inapata nini. Ina nafasi zaidi kwa hemoglobini, kwa hiyo kila seli hubeba oksijeni zaidi.",
          why:
            "Kupoteza ni biashara, si kushindwa. Seli iliyojaa hemoglobini hubeba oksijeni zaidi kwa kila seli. Hiyo ni kazi ambayo seli ipo kwa ajili yake.",
        },
        {
          move: "Hitimisha kwamba bado ni seli hai, lakini ni maalum isiyoweza kugawanyika.",
          why:
            "Bado hufanya upumuaji na athari nyingine. Kwa hiyo ni hai kwa kigezo kile kile cha seli nyingine. Haiwezi kujirekebisha wala kugawanyika. Ndiyo sababu mwili huendelea kutengeneza mpya kutoka kwa seli shina (stem cells). Seli shina si maalum. Inaweza kugawanyika na kuwa aina nyingine ya seli.",
        },
      ],
      answer:
        "Kauli ni mbaya. Seli ni hai, kwa sababu bado hufanya athari kama upumuaji. Lakini ilipoteza kiini chake kwa kubadilishana na hemoglobini zaidi. Kwa hiyo haiwezi kugawanyika, na huishi takriban miezi minne tu.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Seli ya mmea ina ukutaseli badala ya kiwamboseli.",
      whyItFails:
        "Ukuta uko nje ya kiwamboseli. Hauchukui nafasi yake. Kiwamboseli bado kipo, na bado kinadhibiti kinachoingia na kutoka. Seli yenye ukuta tu ingekuwa sanduku lililo wazi. Ukuta hutoa uimara. Kiwamboseli hutoa udhibiti.",
      correction:
        "Chora ukuta kama tabaka la nje. Chora kiwamboseli kama tabaka la ndani tofauti. Kisha uliza kila mmoja hufanya nini. Uimara na uteuzi ni kazi tofauti, kwa hiyo seli ya mmea inahitaji vyote viwili.",
      contrast: {
        wrong: "ukuta ni kifuniko cha nje, kwa hiyo kiwamboseli hakihitajiki",
        right: "ukuta uko nje ya kiwamboseli; kiwamboseli bado kinadhibiti kinachovuka",
      },
    },
    {
      id: "m2",
      belief: "Seli za damu nyekundu hazina kiini kwa sababu ni seli rahisi.",
      whyItFails:
        "Huanza na kiini na hukipoteza zinapokomaa. Kupoteza huko ni umaalumu, kwa sababu kunatoa nafasi kwa hemoglobini. Si ishara kwamba seli ni ya awali. Seli ambayo haikuwa na kiini kamwe haikuweza kushikilia maelekezo ya kutengeneza hemoglobini.",
      correction:
        "Eleza jinsi seli inavyokua. Seli shina hugawanyika na kujazwa hemoglobini. Kisha hupoteza kiini chake. Seli iliyokomaa ni maalum, si rahisi.",
      contrast: {
        wrong: "hakuna kiini inamaanisha seli rahisi ya awali",
        right: "kiini hupotea wakati wa kukomaa ili seli ibebe oksijeni zaidi",
      },
    },
    {
      id: "m3",
      belief: "Seli kubwa ni bora kwa sababu ina nafasi zaidi kwa athari za seli.",
      whyItFails:
        "Seli kubwa ina ujazo mkubwa zaidi. Lakini eneo lake la uso hukua polepole kuliko ujazo wake. Oksijeni na taka huvuka kiwamboseli. Kwa hiyo ndani ya seli kubwa hupata vitu polepole, si haraka. Ukubwa ni biashara kati ya nafasi na kubadilishana.",
      correction:
        "Linganisha eneo la uso na ujazo seli inavyokua. Kama kubadilishana ndio kikwazo, seli lazima ibaki ndogo. Au lazima ibadilishe umbo kuongeza eneo la uso, si ujazo.",
      contrast: {
        wrong: "seli kubwa, nafasi zaidi, kwa hiyo inafanya kazi vizuri",
        right: "seli kubwa, eneo dogo kwa kila kipimo cha ujazo, kwa hiyo kubadilishana kunakuwa kikwazo",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Seli ya spermu ina mitochondria nyingi katika sehemu ya seli iliyo nyuma kidogo ya kichwa chake. Eleza kwa nini hii ni muhimu.",
      hint:
        "Mitochondria hutoa nini, na mkia wa seli ya spermu unahitaji nini kusogea?",
      answer:
        "Mitochondria hutoa nishati kutoka glukosi wakati wa upumuaji, na mkia unahitaji nishati kusogeza seli ya spermu kuelekea yai, kwa hiyo mitochondria nyingi hutoa nishati hiyo karibu na mahali inapotumika.",
      feedback: {
        correct:
          "Uluhusisha muundo na mahitaji ya nishati ya mwendo, ambayo ni hoja swali hili linalojaribu.",
        incorrect:
          "Mitochondria haihifadhi nyenzo za urithi za spermu. Taja mchakato unaotoa nishati na sehemu ya seli inayoitumia.",
      },
    },
    {
      id: "p2",
      prompt:
        "Seli katika bwawa ina upana wa 1 mm, kubwa zaidi kuliko seli ya kawaida. Eleza tatizo moja hii inayounda kwa seli.",
      hint:
        "Linganisha eneo la uso la seli na ujazo wake, na fikiria jinsi oksijeni inavyofika ndani.",
      answer:
        "Ujazo wake ni mkubwa ikilinganishwa na eneo lake la uso, kwa hiyo oksijeni inayosambaa ndani kupitia kiwamboseli haiwezi kufika ndani kwa haraka ya kutosha kutoa seli nzima, na taka haziwezi kusambaa nje kwa haraka ya kutosha.",
      feedback: {
        correct:
          "Ulitumia uhusiano wa eneo la uso na ujazo badala ya kusema tu kwamba seli ni kubwa mno.",
        incorrect:
          "Kuwa kubwa si tatizo lenyewe. Tatizo ni uwiano wa eneo la uso na ujazo na jinsi huo unavyoathiri usambazaji.",
      },
    },
    {
      id: "p3",
      prompt:
        "Mmea unaachwa bila maji na shina lake linaelemewa. Eleza kilichotokea ndani ya seli za shina.",
      hint: "Nini kawaida husukuma kiwamboseli dhidi ya ukutaseli?",
      answer:
        "Vakuoli zimepoteza maji na kupungua, kwa hiyo hazisukumi tena kiwamboseli dhidi ya ukutaseli. Bila shinikizo hilo seli hupoteza uimara na shina linaelemewa.",
      feedback: {
        correct:
          "Uliunganisha upotevu wa maji na vakuoli, na shinikizo kwenye ukuta, na umbo la mmea.",
        incorrect:
          "Ukutaseli haujatoweka. Fikiria nini hujaza vakuoli na hilo hufanya nini kwa shinikizo la ndani ya seli.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini seli ya spermu inahitaji mitochondria nyingi na mkia. Kisha eleza kwa nini seli ya damu nyekundu haihitaji vyote viwili.",
      modelAnswer:
        "Seli zote mbili ni maalum kwa kazi fulani, kwa hiyo miundo yao inatofautiana. Seli ya spermu lazima isafiri hadi kwenye yai. Ina mkia wa kusogea. Pia ina mitochondria nyingi, kutoa nishati ambayo mwendo unahitaji. Seli ya damu nyekundu lazima ibebe oksijeni. Ina umbo la biconcave kwa eneo kubwa la uso. Hupoteza kiini chake kutoa nafasi kwa hemoglobini. Haihitaji kusogea yenyewe wala kugawanyika. Kwa hiyo mkia na mitochondria nyingi zingechukua nafasi ambayo ingetumika vizuri zaidi kwa hemoglobini.",
      marking: [
        "Anasema kwamba seli zote mbili ni maalum kwa kazi tofauti.",
        "Anahusisha mkia wa seli ya spermu na mwendo na mitochondria yake na kutoa nishati.",
        "Anahusisha umbo la seli ya damu nyekundu na eneo la uso na kutokuwa na kiini na uwezo wa hemoglobini.",
        "Anaeleza tofauti kama biashara kati ya kazi mbili badala ya seli moja kuwa bora.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Seli ya jani na seli ya mzizi zinatoka kwenye mmea uleule. Eleza tofauti moja kati yao, na sema kwa nini ipo.",
      modelAnswer:
        "Seli ya jani ina kloroplasti. Seli ya mzizi haina. Mwanga hufika kwenye jani lakini si kwenye udongo. Kwa hiyo jani peke yake linaweza kufanya usanisinuru.",
      marking: [
        "Anataja tofauti halisi, kama kloroplasti au kukosekana kwa mwanga chini ya udongo.",
        "Anaeleza tofauti kwa suala la kazi ya seli na mazingira yake.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ni oganeli ipi hutoa nishati kutoka glukosi katika seli ya mnyama?",
      modelAnswer: "Mitochondria.",
      marking: [
        "Anataja mitochondria.",
        "Anaitofautisha na kiini, ambacho huhifadhi maelekezo badala ya kutoa nishati.",
      ],
      check: {
        accepted: [
          "mitochondrion",
          "mitochondria",
          "the mitochondrion",
          "the mitochondria",
          "mitokondria",
        ],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Seli ya mviringo inazidisha kipenyo mara mbili. Eneo lake la uso linakuwa kubwa mara nne, lakini ujazo wake unakuwa mkubwa mara nane. Eleza kwa nini hii hufanya usambazaji peke yake usitoshe kwa oksijeni na taka.",
      modelAnswer:
        "Usambazaji huleta oksijeni ndani na kupeleka taka nje kupitia kiwamboseli. Kwa hiyo kasi hutegemea eneo la uso lililopo. Hitaji la oksijeni la seli hutegemea ujazo wake. Kila sehemu ya sitoplazimu hupumua. Kipenyo kinapozidishwa mara mbili, eneo la uso hupanda kwa kipengele cha nne. Ujazo hupanda kwa kipengele cha nane. Kwa hiyo kuna eneo la kiwamboseli la nusu tu kwa kila kipimo cha ujazo. Kiwamboseli hakiwezi tena kutoa oksijeni ya kutosha. Hakiwezi kuondoa taka haraka ya kutosha pia. Kwa hiyo usambazaji peke yake hautoshi. Seli lazima ibaki ndogo, au ibanwe au ikunjwe.",
      marking: [
        "Anasema kwamba eneo la uso linakuwa kubwa mara nne wakati ujazo unakuwa mkubwa mara nane.",
        "Anahusisha eneo la uso na kasi ya kubadilishana na ujazo na hitaji la oksijeni na uzalishaji wa taka wa seli.",
        "Anahitimisha kwamba uwiano wa eneo la uso kwa ujazo hupungua kwa nusu, kwa hiyo usambazaji peke yake hauwezi kuhudumia seli nzima.",
        "Anatumia wazo hilo kueleza kwa nini seli nyingi hubaki ndogo au zina umbo lililobanwa au kukunjwa.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Kiumbe cha seli moja kinaishi katika bwawa na ni kikubwa zaidi kuliko seli ya kawaida. Kina umbo lililobanwa kama bamba na vakuoli nyingi ndogo zinazochukua (contractile) zinazosukuma maji nje. Eleza jinsi umbo lake na vakuoli zake vinavyosaidia kuishi. Tumia eneo la uso na ujazo katika jibu lako.",
      whyItTransfers:
        "Kiumbe si seli kutoka mchoro wa kitabu, na hakuna muundo ulioandikwa kwa ajili ya mwanafunzi. Hoja hiyo hiyo ya eneo la uso lazima itumike kwenye umbo lisilojulikana na kwenye tatizo, usawazishaji wa maji, ambalo somo halikuutaja.",
      answer:
        "Umbo lililobanwa hutoa eneo kubwa la uso kwa ujazo wake, kwa hiyo oksijeni inaweza kusambaa ndani na taka kusambaa nje kwa haraka ya kutosha kwa seli kubwa. Vakuoli zinazochukua husukuma nje maji ya ziada yanayoingia kwa osmosi, kwa sababu kiumbe cha maji baridi huingiza maji mfululizo na vinginevyo kingevimba na kupasuka.",
      marking: [
        "Anahusisha umbo lililobanwa na uwiano mkubwa wa eneo la uso kwa ujazo na kubadilishana kwa haraka.",
        "Anaeleza kwamba maji huingia kwa osmosi kutoka bwawa.",
        "Anaeleza kwamba vakuoli huondoa maji ya ziada na kuzuia seli kupasuka.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Taja miundo mitatu inayopatikana katika seli ya mmea lakini si katika seli ya mnyama.",
      answer: "Ukutaseli, kloroplasti na vakuoli ya kudumu.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Kwa nini seli ya unywele wa mzizi haina kloroplasti?",
      answer:
        "Kloroplasti hufyonza mwanga kwa usanisinuru, na hakuna mwanga unaofika kwenye mzizi chini ya udongo, kwa hiyo seli haiihitaji.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Eleza kwa nini seli inayokua kubwa mno haiwezi kutegemea usambazaji peke yake.",
      answer:
        "Ujazo wake huongezeka haraka kuliko eneo lake la uso, kwa hiyo kiwamboseli hakiwezi kutoa oksijeni ya kutosha au kuondoa taka haraka ya kutosha kwa seli nzima.",
      when: "month-later",
    },
  ],
  summary: [
    "Seli ni kipimo kilichofunikwa kwa kiwamboseli. Athari za uhai hutokea ndani yake. Kila muundo upo kwa sababu ya kazi.",
    "Seli za mimea huongeza ukuta wa selulosi, kloroplasti na vakuoli ya kudumu. Kila kimoja hujibu tatizo ambalo mmea unakabiliana nalo.",
    "Seli maalum ina umbo kwa ajili ya kazi moja. Umbo ni ushahidi wa kazi hiyo.",
    "Seli hubaki ndogo. Eneo la uso hukua polepole kuliko ujazo, na hilo huzuia kubadilishana.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila mchoro wa seli unaelezwa kama orodha ya miundo na kazi na mahali pake, kwa hiyo maelezo yanabeba mafundisho badala ya majina tu.",
    },
    {
      need: "colour-vision",
      alternative:
        "Miundo katika kila mchoro imeandikwa majina pamoja na kupakwa rangi, kwa hiyo hakuna sehemu inayotegemea rangi peke yake.",
    },
    {
      need: "dyslexia",
      alternative:
        "Kila muundo unatambulishwa kwa mpangilio ule ule wa sehemu tatu — jina, kazi, kwa nini kazi ni muhimu — kwa hiyo mzigo wa kusoma unatabirika.",
    },
    {
      need: "motor",
      alternative:
        "Somo linahitaji kuandika au kuchagua, si kuvuta; michoro inasomeka bila kuingiliana.",
    },
  ],
  provenance: [
    {
      ...BIOLOGY_CELLS.provenance[0],
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      note:
        "Maelezo, mifano, mazoezi na tathmini zote katika somo hili ni asilia za OpenMind.",
    },
    {
      ...BIOLOGY_CELLS.provenance[1],
      attribution:
        "Wigo umeorodheshwa dhidi ya maudhui rasmi ya GCSE biolojia kwa biolojia ya seli.",
    },
  ],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
