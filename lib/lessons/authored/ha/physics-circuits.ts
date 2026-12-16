import type { AuthoredLesson } from "../../../lesson-contract";

// Wannan darasi na ilimin lissafi ne, an rubuta shi a kan openmind.lesson/1.0.
// A da'irar lantarki ɗalibi yana riƙe da samfuri da awo a lokaci ɗaya: ana kiyaye
// caji, ana canja makamashi, kuma ka'idojin jeri da rassa sakamako ne na kiyayewa.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, electricity: current, potential difference and resistance",
    level: "Key Stage 3 to GCSE",
    note: "An ambaci iyakar abin da ake koyarwa daga abin da aka buga na GCSE; ba a sake buga wani rubutu na tsari ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka yi amfani da alaƙar da ke tsakanin bambancin ƙarfin lantarki, gudanarwar lantarki da tsayin daka. Ka nemo kowane ɗaya daga cikin ukun idan an san biyun.",
      evidence:
        "Idan an ba da wutar lantarki volt 12 da ke tura ampere 3, ɗalibi ya sake sanya ka'idar ya samu tsayin daka daidai da ƙarfin lantarki a raba gudana, kuma ya ba da amsa ohm 4 tare da raka'a.",
    },
    {
      statement:
        "Ka annabta abin da ake rabawa a haɗin jeri da kuma a haɗin rassa. Ka faɗi ko gudanarwar lantarki ce ko bambancin ƙarfin lantarki. Ka ba da hujja daga kiyayewa.",
      evidence:
        "Ɗalibi ya ce gudanarwar lantarki ɗaya ce a kowane wuri a cikin jeri saboda caji ba zai iya taruwa ba, kuma bambancin ƙarfin lantarki suna haɗuwa saboda makamashi na kowane coulomb ana canjawa mataki-mataki.",
    },
    {
      statement:
        "Ka bayyana dalilin da ya sa bulb na biyu a haɗin rassa yake zama mai haske kamar dā. Ka bayyana dalilin da ya sa bulb na biyu a haɗin jeri yake rage hasken duka biyu.",
      evidence:
        "Ɗalibi ya danganta yanayin rassa da cewa kowane reshe yana da cikakken ƙarfin lantarkin tushe, kuma yanayin jeri da cewa ƙarfin lantarkin tushe yana rabawa tsakanin tsayin daka biyu.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "Menene batir yake yi wa cajin da ke gudana ta cikinsa?",
        answer:
          "Yana ba da makamashi ga caji. Kowane coulomb yana fita da makamashi mafi yawa fiye da yadda ya shigo. Wannan makamashi na kowane coulomb shi ne bambancin ƙarfin lantarki.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Wutar tocila tana amfani da joule ashirin na makamashi a cikin daƙiƙa huɗu. Menene ikonta, kuma menene lambar take nufi?",
        answer:
          "Watt biyar. Wannan yana nufin ana canja joule biyar na makamashi kowane daƙiƙa.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Bulbu biyu daidai suke. Batir ɗaya. Ka haɗa su ɗaya bayan ɗaya. Dukansu suna da haske kaɗan. Yanzu ka haɗa su gefe da gefe. Ka ba kowane bulb hanyarsa ta kansa zuwa batir. Dukan biyu suna da haske kamar bulb ɗaya kaɗai.",
    why:
      "Bulbulun ba su canza ba. Batir bai canza ba. Don haka bambancin dole ya kasance a cikin abin da kowane bulb yake samu. Da'irar lantarki labari ne na makamashi da aka faɗa da kuɗi biyu. Caji yana gudana, kuma ba ya ƙarewa. Makamashi na kowane caji ana miƙawa, kuma ana amfani da shi. Ka raba waɗannan biyu, wannan batu zai zama mai sauƙi.",
  },

  explanation: [
    {
      heading: "Gudanarwar lantarki wucewar caji ce, ba ƙarewar caji ba",
      paragraphs: [
        "Da'irar lantarki hanya ce rufaffiyar caji. Gudanarwar lantarki ita ce yawan saurin da caji yake wucewa a wani wuri. Muna auna ta da ampere. Ampere ɗaya ita ce coulomb ɗaya kowane daƙiƙa. Coulomb adadi ne mai yawa na caji. Ba a ƙirƙirar caji kuma ba a rasa shi. Don haka a cikin jeri ɗaya, caji ɗaya yana wucewa a kowane wuri. Gudanarwar lantarki ɗaya ce kafin bulb da bayansa.",
        "Bulb ba ya cinye gudanarwar lantarki. Yana ɗaukar makamashi daga cajin da ke wucewa ta cikinsa. Shi ne dalilin da ya sa ammeter yake karanta abu ɗaya a kowane wuri a cikin jeri. Ammeter ita ce na'urar da take auna gudanarwar lantarki. Karatun biyu a kowane gefen wani ɓangare ba na kafin da bayan ba ne. Idan gudanarwar lantarki tana ƙarewa, caji zai taru a cikin bulb. Babu wani abu a ilimin lissafi da ya ba da izinin haka.",
      ],
    },
    {
      heading: "Bambancin ƙarfin lantarki makamashi ne na kowane caji, kuma shi ne ake rabawa",
      paragraphs: [
        "Batir yana ba kowane coulomb adadi na makamashi. Yayin da caji ke wucewa ta wani ɓangare, wani makamashi yana fita a matsayin haske da zafi. Bambancin ƙarfin lantarki a kan wannan ɓangare yana ƙididdige wannan makamashi. Shi ne makamashin da aka canja ga kowane coulomb da ke wucewa. Raka'arsa volt. Volt ɗaya joule ɗaya ne ga kowane coulomb. Don haka lambar da raka'arta duka ɓangare ne na amsar.",
        "A cikin jeri, caji yana wucewa ta kowane ɓangare ɗaya bayan ɗaya. Makamashin kowane coulomb ana rabawa mataki-mataki. Don haka bambancin ƙarfin lantarki suna haɗuwa zuwa ƙarfin lantarkin tushe. A da'irar rassa, kowane reshe yana tsaye kai tsaye a kan tushen. Kowane reshe yana samun dukan makamashin kowane coulomb. Don haka kowane reshe yana da cikakken ƙarfin lantarkin tushe. Gudanarwar lantarki kuma tana rarrabuwa, domin caji yana da hanya fiye da ɗaya. Voltmeter yana auna bambancin ƙarfin lantarki. Ana haɗa shi a kan wani ɓangare, ba a cikin layin ba.",
      ],
    },
    {
      heading: "Tsayin daka shi ne hanawa da ke sa gudanarwar lantarki",
      paragraphs: [
        "Tsayin daka yana auna yadda wani ɓangare yake hana gudanarwar lantarki. Raka'arsa ohm. Ga wani ɓangare da ke zafinsa ɗaya, gudanarwar lantarki tana daidai gwargwado da bambancin ƙarfin lantarki. Daidai gwargwado yana nufin idan ɗaya ya ninku sau biyu, ɗayan ma ya ninku sau biyu. Ƙididdigar da ke cikin wannan alaƙa ita ce tsayin daka. Don haka bambancin ƙarfin lantarki yana daidai da gudanarwar lantarki sau tsayin daka. Sake sanya ka'idar ita ce ƙwarewar yau da kullun. Tsayin daka shi ne ƙarfin lantarki a raba gudana. Gudanarwar lantarki ita ce ƙarfin lantarki a raba tsayin daka.",
        "Wannan ka'ida tana ɗaukan zafin jiki ya kasance ɗaya. Fitilar filament tana zama da zafi idan tana haske. Tsayin dakarta yana ƙaruwa idan ta fi zafi. Don haka jadawalin gudanarwar lantarki a kan ƙarfin lantarki yana lanƙwasa. Layin ba madaidaici ba ne. Ambaton zato ɓangare ne na amfani da daidaito cikin gaskiya. Wasu ɓangarori suna karya wannan zato da gangan. Thermistor tana canza tsayin daka da zafin jiki. Diode yana barin gudanarwar lantarki ta wuce hanya ɗaya kawai.",
      ],
    },
    {
      heading: "Jeri da rassa sakamako ne, ba al'ada ba",
      paragraphs: [
        "A jeri hanya ɗaya ce. Gudanarwar lantarki ba ta da wani wuri da za ta je. Don haka ɗaya ce a ko'ina cikin jeri. Tsayin daka suna haɗuwa, domin ana tura caji ta kowace hanawa ɗaya bayan ɗaya. A rassa akwai hanyoyi da yawa. Gudanarwar lantarki tana rarrabuwa tsakaninsu. Duka tsayin daka yana raguwa. Sabuwar hanya tana sa caji ya fi sauƙin gudana. Don haka da'irar rassa tana jawo gudanarwar lantarki mafi yawa daga tushe ɗaya.",
        "Duka ka'idojin biyu suna fitowa daga gaskiya biyu ɗaya. Ana kiyaye caji a mahaɗa. Ana kiyaye makamashi na kowane coulomb a kewayen jeri. Ɗalibin da zai iya fitar da ka'idojin zai iya fara sabuwar tambaya. Wannan tambayar wata kila wadda bai taɓa gani ba. Ɗalibin da ya haddace 'jeri yana haɗawa' ba shi da abin da zai dogara da shi. Da'irar haɗin jeri da rassa tana buƙatar duka ka'idojin biyu a lokaci ɗaya.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "Alaƙar da ke tsakanin bambancin ƙarfin lantarki, gudanarwar lantarki da tsayin daka. Ka sake sanya ka'idar kafin ka saka lambobin. Sannan adadin da kake so ya kasance shi kaɗai a hagu.",
      notation: "V = I R",
      caption:
        "V shi ne bambancin ƙarfin lantarki a volt. I ita ce gudanarwar lantarki a ampere. R shi ne tsayin daka a ohm. Daidaiton yana aiki ga wani ɓangare a zafin jiki ɗaya.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "I (A)",
          yLabel: "V (V)",
          xMin: 0,
          xMax: 1,
          yMin: 0,
          yMax: 16,
          points: [
            { x: 0.2, y: 4 },
            { x: 0.4, y: 8 },
            { x: 0.6, y: 12 },
          ],
          line: { gradient: 20, intercept: 0 },
        },
        caption: "Ka'idar Ohm: jadawalin V da I layi ne madaidaici; tsayin daka a nan 20 Ω ne, domin V = 20I.",
      },
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "Kowane alama adadi ne mai raka'a. Raka'a ita ce take sa amsar a iya duba ta.",
      notation: "V in volts (V) · I in amperes (A) · R in ohms (Ω) · P in watts (W)",
      caption:
        "Amsar huɗu ba amsa ba ce. Ohm huɗu amsa ce. Volt huɗu zai zama wani magana daban game da da'irar.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "Da'irori biyu gefe da gefe. A da'irar jeri hanya ɗaya ce take ratsa duka bulbu biyu. Gudanarwar lantarki ɗaya ce take wucewa ta kowane bulb. Ƙarfin lantarkin tushe yana rabawa tsakaninsu. A da'irar rassa kowane bulb yana da reshensa. Kowane reshe yana da cikakken ƙarfin lantarkin tushe. Gudanarwar lantarki tana rabawa tsakanin rassan.",
      notation: "series: one path · parallel: two branches across the same supply",
      caption:
        "Kibiyoyin suna da muhimmanci. A jeri gudanarwar lantarki tana da hanya ɗaya. A rassa tana rabuwa a mahaɗa sannan ta sake haɗuwa. Ana rubuta alamar ƙarfin lantarki a kan kowane reshe. Ba a rubuta ta a kan dukan da'irar ba.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "Gudanarwar lantarki a kan bambancin ƙarfin lantarki, ga resistor mai tsayin daka ɗaya da kuma fitilar filament. Resistor yana ba da layi madaidaici da ke ratsa mafari. Bakan fitilar yana tashi idan ta yi zafi. Tsayin dakarta yana ƙaruwa tare da ita.",
      notation: "resistor: straight through origin · bulb: curve steepening then flattening",
      caption:
        "Gangarar layin madaidaici ita ce 1 a kan tsayin daka. Gangara tana nufin tsaurin tashi. Bakan ba kuskure ba ne. Zaton zafin jiki ɗaya ya daina aiki.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ƙarfin lantarki na volt 12 yana tura gudanarwar lantarki ta ampere 3 a cikin resistor. Ka nemo tsayin dakarsa.",
      steps: [
        {
          move: "Ka rubuta daidaiton. Ka sake sanya shi domin adadin da ake tambaya: R = V / I.",
          why:
            "Tambayar tana ba da V da I. Tana neman R. Don haka R dole ya kasance shi kaɗai kafin wata lamba ta shiga. Saka lambobi da farko sannan sake sanyawa daga baya shi ne inda kuskure yake farawa.",
        },
        {
          move: "Ka saka darajojin: R = 12 / 3.",
          why:
            "Volt 12 da ampere 3 suna riga a cikin raka'o'in da suka dace. Don haka ba a buƙatar juyawa. Rubuta raka'o'i kusa da lambobi yana nuna abin da rabawa take nufi.",
        },
        {
          move: "Ka lissafta ka faɗi raka'a: R = 4 Ω.",
          why:
            "Volt a raba ampere yana ba da ohm. Huɗu kawai ba ya faɗin wace raka'a take. Zai iya zama ohm huɗu, volt huɗu ko ampere huɗu.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Resistor biyu masu tsayin daka ohm 6 an haɗa su a jeri a kan ƙarfin lantarkin tushe na volt 12. Ka nemo gudanarwar lantarki a cikin da'irar da bambancin ƙarfin lantarki a kan kowane resistor.",
      steps: [
        {
          move: "Ka nemo dukan tsayin daka: R = 6 + 6 = 12 Ω.",
          why:
            "A jeri caji yana wucewa ta resisors biyu ɗaya bayan ɗaya. Don haka hanawa biyu suna haɗuwa. Gudanarwar lantarki ɗaya take gudana ta kowane ɗaya.",
        },
        {
          move: "Ka sake sanya V = I R domin ka keɓe gudanarwar lantarki. Sannan I = V / R = 12 / 12.",
          why:
            "Ƙarfin lantarkin tushe yana aiki a kan dukan haɗin jeri. Don haka dukan tsayin daka shi ne mai rarawa daidai ga dukan gudanarwar lantarki.",
        },
        {
          move: "Ka lissafta: I = 1 A. Sannan ka nemo kowane bambancin ƙarfin lantarki: V = I R = 1 × 6.",
          why:
            "Gudanarwar lantarki ɗaya ce ta kowane resistor. Don haka kowanne yana ɗaukar ampere ɗaya. Kowanen bambancin ƙarfin lantarki volt shida ne. Su biyu suna haɗuwa zuwa ƙarfin lantarkin tushe na volt 12. Wannan haɗuwa ita ce dubawar lissafin makamashi.",
        },
      ],
      answer: "1 A, tare da 6 V a kan kowane resistor",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Gudanarwar lantarki tana ƙarewa yayin da take kewaya da'irar. Don haka bulb yana amfani da wani ɓangare nata.",
      whyItFails:
        "Ana kiyaye caji. Idan bulb ya cinye gudanarwar lantarki, caji zai dole ya taru a cikinsa. Babu wani abu a ilimin lissafi da ya ba da izinin haka. Abin da bulb yake ɗauka makamashi ne, ba caji ba. Don haka gudanarwar lantarki bayan bulb daidai take da ta kafinsa.",
      correction:
        "Ka raba kuɗin biyu. Caji yana kewayawa a jeri kuma ba ya ƙarewa. Makamashi na kowane caji ana miƙawa a kowane ɓangare. Ammeter tana karanta daraja ɗaya a duk wurare a jeri. Karatun voltmeter shi ne yake canzawa.",
      contrast: {
        wrong: "gudanarwar lantarki bayan bulb ta fi ƙanƙanta domin bulb ya cinye wani ɓangare nata",
        right: "gudanarwar lantarki ɗaya ce; bulb ya canja makamashi daga cajin da ke wucewa ta cikinsa",
      },
    },
    {
      id: "m2",
      belief: "Ƙarfin lantarki ɗaya ne a kowane wuri a da'irar jeri.",
      whyItFails:
        "Bambancin ƙarfin lantarki shi ne makamashin da aka canja ga kowane coulomb. A cikin jeri kowane coulomb yana wucewa ta kowane ɓangare ɗaya bayan ɗaya. A ce kowane ɓangare yana ɗaukar cikakken ƙarfin lantarkin tushe. Sa'an nan caji zai sami makamashin da ba a ba shi ba. Don haka bambancin ƙarfin lantarki dole ya haɗu zuwa ƙarfin lantarkin tushe.",
      correction:
        "A jeri gudanarwar lantarki ɗaya ce a ko'ina. Bambancin ƙarfin lantarki yana haɗuwa. A rassa bambancin ƙarfin lantarki ɗaya ne a kan kowane reshe. Gudanarwar lantarki tana haɗuwa. Ka'idojin biyu kamar hoton madubi ne na juna.",
      contrast: {
        wrong: "jeri: 12 V a kan kowane bulb daga cikin biyu",
        right: "jeri: 6 V a kan kowane bulb daidai daga cikin biyu, suna haɗuwa zuwa 12 V",
      },
    },
    {
      id: "m3",
      belief: "Ƙara bulb na biyu a haɗin rassa yana sa da'irar ta fi wahalar tura gudanarwar lantarki. Don haka duka bulbu suna rage haske.",
      whyItFails:
        "Reshen rassa yana ba caji wata hanya. Wannan yana sa gudana ta fi sauƙi, ba wahala ba. Dukan tsayin daka yana raguwa, don haka tushe yana ba da gudanarwar lantarki mafi yawa. Kowany reshe har yanzu yana tsaye kai tsaye a kan tushe. Don haka kowane bulb yana riƙe cikakken ƙarfin lantarki kuma yana zama mai haske kamar dā.",
      correction:
        "A jeri tsayin daka suna haɗuwa. Kowanne ɓangare yana raba ƙarfin lantarki, don haka duka suna rage haske. A rassa kowane reshe yana ganin cikakken ƙarfin lantarkin tushe. Hasken bai canza ba, kuma batir yana ba da dukan gudanarwar lantarki mafi yawa.",
      contrast: {
        wrong: "rassa: bulbu biyu suna raba 12 V, don haka kowanne yana samun 6 V",
        right: "rassa: kowane reshe yana samun 12 V kuma gudanarwar lantarki suna haɗuwa",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Resistor mai tsayin daka ohm 8 yana ɗaukar gudanarwar lantarki ta ampere 2. Menene bambancin ƙarfin lantarki a kansa?",
      hint: "Ana tambayarka V, kuma daidaiton yana riga da V shi kaɗai a hagu.",
      answer: "16 V",
      feedback: {
        correct:
          "Ka saka a cikin V = I R kuma ka riƙe raka'a: ampere biyu sau ohm takwas shiba ne da volt goma sha shida.",
        incorrect:
          "Ka duba wane adadi ka lissafta. Raba maimakon ninkawa zai ba da kwata, wanda yake amsa mai kama da tsayin daka ga tambayar ƙarfin lantarki.",
      },
    },
    {
      id: "p2",
      prompt:
        "Bulbu uku daidai an haɗa su a jeri a kan ƙarfin lantarkin tushe na volt 12. Menene bambancin ƙarfin lantarki a kan kowane bulb, kuma wace gudanarwar lantarki take gudana idan kowane yana da tsayin daka ohm 4?",
      hint:
        "Ana raba ƙarfin lantarkin tushe daidai domin bulbulun daidai suke. Ka fara nemo dukan tsayin daka, sannan gudanarwar lantarki.",
      answer: "4 V a kan kowane bulb, da gudanarwar lantarki ta 1 A",
      feedback: {
        correct:
          "Volt 12 da aka raba tsakanin bulbu uku daidai volt huɗu ne kowanne, kuma volt 12 a kan ohm 12 ampere ɗaya ne.",
        incorrect:
          "Idan ka ba kowane bulb volt 12, bambancin ƙarfin lantarki zai haɗu zuwa volt 36 daga tushen volt 12. A jeri ƙarfin lantarki yana rabawa kuma gudanarwar lantarki ɗaya ce ga duka.",
      },
    },
    {
      id: "p3",
      prompt:
        "Bulbu biyu an haɗa su a rassa a kan ƙarfin lantarkin tushe na volt 6. Kowane yana da tsayin daka ohm 3. Ka nemo gudanarwar lantarki a kowane reshe. Sannan ka nemo dukan gudanarwar lantarki daga tushen.",
      hint:
        "Kowane reshe yana tsaye kai tsaye a kan tushen, don haka kowane reshe yana da cikakken volt shida. Ka fara lissafin reshe ɗaya.",
      answer: "2 A a kowane reshe, don haka 4 A a duka",
      feedback: {
        correct:
          "Kowane reshe ya ɗauki cikakken volt shida kuma ya jawo ampere biyu, kuma gudanarwar lantarki suna haɗuwa a mahaɗa domin ana kiyaye caji.",
        incorrect:
          "Idan ka raba ƙarfin lantarki biyu tsakanin rassan, ka ɗauki da'irar rassa kamar jeri. Kowane reshe yana haɗe kai tsaye a kan tushen.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da ya sa bulb na biyu a rassa ba ya rage hasken na farko. Ka bayyana dalilin da ya sa bulb na biyu a jeri yake rage hasken duka.",
      modelAnswer:
        "A rassa, kowane reshe yana tsaye kai tsaye a kan tushen. Don haka kowane bulb yana da cikakken bambancin ƙarfin lantarkin tushe. Kowane bulb yana canja makamashi ɗaya na kowane coulomb kamar dā. Tushe yana ba da dukan gudanarwar lantarki mafi yawa domin akwai hanyoyi biyu. A jeri hanya ɗaya ce. Caji yana wucewa ta duka bulbu. Bambancin ƙarfin lantarkin tushe yana rabawa tsakaninsu. Kowane bulb yana canja makamashi kaɗan na kowane coulomb. Don haka duka suna rage haske.",
      marking: [
        "Yana faɗin cewa kowane reshen rassa yana da cikakken bambancin ƙarfin lantarkin tushe.",
        "Yana faɗin cewa a jeri ana raba bambancin ƙarfin lantarki tsakanin ɓangarorin.",
        "Yana danganta bambancin ƙarfin lantarki a kan bulb da makamashin da aka canja ga kowane coulomb, don haka da haskensa.",
        "Yana bayyana canjin dukan gudanarwar lantarki a yanayin rassa a matsayin ƙarin hanya, ba canji a kowane reshe ba.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "An haɗa ƙarfin lantarkin tushe na volt 12 da haɗin jeri na resistor ohm 4 da resistor ohm 8. Ka nemo gudanarwar lantarki da bambancin ƙarfin lantarki a kan kowane resistor.",
      modelAnswer:
        "Dukan tsayin daka ohm 12 ne. Don haka gudanarwar lantarki ampere ɗaya ce. Resistor ohm 4 yana ɗaukar volt huɗu. Resistor ohm 8 yana ɗaukar volt takwas. Huɗu da takwas suna haɗuwa zuwa ƙarfin lantarkin tushe na volt 12.",
      marking: [
        "Yana haɗa tsayin daka domin haɗin jeri.",
        "Yana amfani da I = V / R tare da dukan tsayin daka don samun ampere ɗaya.",
        "Yana amfani da V = I R a kowane resistor daban domin samun volt huɗu da volt takwas, kuma ya duba sun haɗu zuwa tushen.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "An haɗa ƙarfin lantarkin tushe na 12 V a kan resistor 4 Ω. Ka amsa dukkan ɓangarori uku, ka nuna lissafi ga kowanne.",
      modelAnswer:
        "Ɓangare (a): I = V ÷ R = 12 ÷ 4 = 3 A. Ɓangare (b): V = I R = 0.50 × 4 = 2 V. Ɓangare (c): Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Yana amfani da gudanarwar lantarki = ƙarfin lantarki ÷ tsayin daka domin ɓangare (a).",
        "Yana ba da 3 A tare da raka'ar ampere domin ɓangare (a).",
        "Yana amfani da ƙarfin lantarki = gudanarwar lantarki × tsayin daka domin ɓangare (b).",
        "Yana ba da 2 V tare da raka'ar volt domin ɓangare (b).",
        "Yana amfani da caji = gudanarwar lantarki × lokaci domin ɓangare (c).",
        "Yana ba da 60 C tare da raka'ar coulomb domin ɓangare (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka lissafta gudanarwar lantarki a cikin resistor. Ka ba da amsarka a A.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Ka nuna lissafin da ka yi amfani da shi",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3"],
              label: "ƙarfin lantarki ÷ tsayin daka",
            },
            explanation:
              "Gudanarwar lantarki ita ce ƙarfin lantarki a raba tsayin daka. Don haka 12 V ÷ 4 Ω = 3 A. Raka'ar ampere tana cikin amsar. Gudanarwar lantarki ita ce adadin da ake lissaftawa, ba ƙarfin lantarki ba.",
          },
          {
            id: "b",
            prompt: "An canza gudanarwar lantarki zuwa 0.50 A. Ka lissafta bambancin ƙarfin lantarki a kan wannan resistor ɗin. Ka ba da amsarka a V.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Ka nuna lissafin da ka yi amfani da shi",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "gudanarwar lantarki × tsayin daka",
            },
            explanation:
              "Bambancin ƙarfin lantarki shi ne gudanarwar lantarki a ninka da tsayin daka. Don haka 0.50 A × 4 Ω = 2 V. Ƙaramar gudanarwar lantarki tana ba da ƙaramin bambancin ƙarfin lantarki a kan wannan resistor ɗin. Wannan ita ce alaƙar daidai gwargwado da daidaiton yake bayyanawa.",
          },
          {
            id: "c",
            prompt: "Gudanarwar lantarki ta 3 A tana gudana na 20 s. Ka lissafta cajin da aka canja. Ka ba da amsarka a C.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Ka nuna lissafin da ka yi amfani da shi",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "gudanarwar lantarki × lokaci",
            },
            explanation:
              "Caji shi ne gudanarwar lantarki a ninka da lokaci. Don haka 3 A × 20 s = 60 C. Ninkawa da lokaci yana tarawa cajin da ke wucewa kowane daƙiƙa. Don haka amsar caji ne gabaɗaya, ba sauri ba.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt: "Ka haɗa kowane ɓangaren da'ira da matsayinsa a zane.",
      modelAnswer:
        "Batir shi ne layukan biyu masu daidaito a hagu. Resistor shi ne murabba'in da ke kan layin sama. Ammeter ita ce da'irar da ke ɗauke da A a dama. Wayar haɗi ita ce layin da ke haɗa ɓangarorin.",
      marking: [
        "Yana gane alamar batir.",
        "Yana gane alamar resistor.",
        "Yana gane alamar ammeter.",
        "Yana gane wayar haɗi.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "Da'irar lantarki mai murabba'i. Batir yana kan layin hagu. Resistor yana kan layin sama. Ammeter, mai ɗauke da A, tana kan layin dama. Matsayi 1 yana nuna batir a layin hagu. Matsayi 2 yana nuna resistor a layin sama. Matsayi 3 yana nuna ammeter, mai ɗauke da A, a layin dama. Matsayi 4 yana nuna wayar haɗi a layin sama.",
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
          { id: "l1", text: "Batir: ɓangaren da ke ba da bambancin ƙarfin lantarki", targetId: "battery" },
          { id: "l2", text: "Resistor: ɓangaren da ke hana gudanarwar lantarki", targetId: "resistor" },
          { id: "l3", text: "Ammeter: na'urar da take auna gudanarwar lantarki", targetId: "ammeter" },
          { id: "l4", text: "Wayar haɗi: hanyar da take ɗaukar caji a kewayen da'irar", targetId: "wire" },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Mota tana da bulbu na fitilar gaba guda biyu daidai. Idan an haɗa su duka, batir yana ba da gudanarwar lantarki mafi yawa fiye da idan ɗaya kawai. Wani ɗalibi ya ce wannan yana tabbatar da cewa bulb na biyu yana amfani da ƙarin makamashi wanda na farko ba ya samu. Ka yi amfani da ka'idojin rassa wajen bayyana abin da ke faruwa. Ka bayyana dalilin da ya sa bulb na farko ba ya shafawa.",
      whyItTransfers:
        "Yanayin abin hawa ne maimakon zanen da'ira, kuma bayanin da ba daidai ba yana da ma'ana domin dukan gudanarwar lantarki da gaske yana ƙaruwa. Ɗalibi dole ya raba adadin reshe da adadin tushe, wanda shine tunani ɗaya a yanayin da babu zane.",
      answer:
        "Bulbulun suna cikin haɗin rassa, don haka kowane reshe yana da cikakken ƙarfin lantarkin batir kuma yana jawo gudanarwar lantarki ɗaya da yake jawo shi kaɗai. Batir yana ba da dukan gudanarwar lantarki mafi yawa domin akwai rassa biyu, ba domin bulb na farko ya rasa wani abu ba. Makamashi na kowane coulomb a kan bulb na farko bai canza ba, don haka haskensa bai canza ba.",
      marking: [
        "Yana gano haɗin rassa kuma ya faɗi cewa kowane reshe yana da cikakken ƙarfin lantarkin tushe.",
        "Yana bambanta dukan gudanarwar lantarki daga gudanarwar lantarki ta reshe.",
        "Yana kammala cewa bambancin ƙarfin lantarki a kan bulb na farko, don haka haskensa, bai canza ba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Resistor ohm 2 da resistor ohm 6 suna cikin haɗin rassa a kan ƙarfin lantarkin tushe na volt 12. Menene gudanarwar lantarki a kowane reshe?",
      answer: "Ampere shida a reshen ohm 2 da ampere biyu a reshen ohm 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Ka bayyana, ta fuskar makamashi na kowane coulomb, abin da karatun voltmeter na volt shida a kan bulb yake nufi.",
      answer:
        "Joule shida na makamashi ana canja su daga caji zuwa ga muhallin bulb, ga kowane coulomb na cajin da ke wucewa ta cikinsa — a matsayin haske da zafi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Jadawalin gudanarwar lantarki da ƙarfin lantarki na fitilar filament yana lanƙwasa sama. Menene hakan yake gaya maka game da tsayin dakarta idan ta yi zafi, kuma wane zato a cikin V = I R ya daina aiki?",
      answer:
        "Tsayin daka yana ƙaruwa idan filament ɗin ya yi zafi, don haka jadawalin ba layi madaidaici ba ne. Zaton cewa zafin jiki ya kasance ɗaya ya daina aiki.",
      when: "month-later",
    },
  ],

  summary: [
    "Ana kiyaye caji kuma yana gudana. Ana canja makamashi na kowane caji. Gudanarwar lantarki da bambancin ƙarfin lantarki sune awo na waɗannan ra'ayoyi biyu.",
    "A jeri gudanarwar lantarki ɗaya ce a ko'ina. Bambancin ƙarfin lantarki yana haɗuwa. A rassa bambancin ƙarfin lantarki ɗaya ne a kan kowane reshe. Gudanarwar lantarki tana haɗuwa.",
    "V = I R yana aiki ga wani ɓangare a zafin jiki ɗaya. Raka'a ɓangare ce ta amsar.",
    "Haske yana bin makamashin da aka canja ga kowane coulomb. Wannan shi ne bambancin ƙarfin lantarki a kan bulb ɗin.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana bayyana zanen da'ira a matsayin ɓangarori masu haɗi a tsarin karatu, tare da karanta alamar ƙarfin lantarki na kowane reshe kafin ɓangarorin da take nasa.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana iya kallon samfurin da'irar a girman girma tare da kibiyoyi masu bambancin launi, kuma ana rubuta kowane daraja a rubutu kusa da zane.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana ba da ka'idojin da'irar biyu a matsayin jimloli biyu gajeru masu daidaito, kuma misalan aiki suna bin tsari ɗaya na sake sanyawa, saka lamba, raka'a a kowane lokaci.",
    },
    {
      need: "motor",
      alternative:
        "Ba a buƙatar mu'amala: ana nuna yanayin rassa da jeri gefe da gefe maimakon ɗalibi ya gina su.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Dukkan bayani, misalai, atisaye da awo a wannan darasi na asali ne na OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar abin da ake koyarwa bisa ga abin da aka buga na GCSE physics game da wutar lantarki.",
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
      language: "ha",
      status: "machine",
      translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
