import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_12: Record<string, TaughtLesson> = {
  cells: {
    hook:
      "Vunja uso wa ngozi yako. Pengo hufungwa ndani ya siku chache. Hakuna kinachoongezwa kutoka nje. Seli zilizo kwenye ukingo wa jeraha hugawanyika na kujaza nafasi. Seli inaweza kufanya hivyo kwa sababu ni karakana inayoweza kujinakili. Jeraha kwenye shina la mmea hupona vivyo hivyo.",
    why:
      "Seli ni kipimo kidogo zaidi kinachoweza kufanya michakato yote ya uhai. Huingiza maada, hutoa nishati, hujenga molekuli na hujinakili maelekezo yake yenyewe. Karibu kila swali katika biolojia linauliza seli inafanya nini. Ndiyo sababu sehemu zilizo ndani yake ni muhimu.",
    sections: [
      {
        heading: "Seli ni ukingo unaozunguka karakana ya kemikali",
        paragraphs: [
          "Kila seli imefunikwa kwa kiwamboseli (cell membrane). Kiwamboseli ni tabaka jembamba linalotenganisha ndani na nje, na kinadhibiti kinachopita. Bila udhibiti huo, seli haingeweza kuingiza glukosi au oksijeni wala kuondoa taka.",
          "Ndani ya kiwamboseli kuna sitoplazimu (cytoplasm), mmumunyo wa maji ambapo athari nyingi za seli hutokea. Sitoplazimu pia inashikilia nyenzo za urithi, ambazo hubeba maelekezo ya kujenga na kuendesha seli.",
          "Kila sehemu iliyo ndani ya seli yenye kazi yake huitwa oganeli (organelle). Seli za wanyama hushikilia nyenzo zao za urithi ndani ya kiini, na zina mitochondria, mahali nishati hutolewa kutoka glukosi wakati wa upumuaji.",
        ],
        keyTerms: ["kiwamboseli", "sitoplazimu", "oganeli", "kiini", "mitochondria"],
        question: "Kazi ya kiwamboseli cha seli ni ipi?",
        choices: [
          c("Kinadhibiti kinachoingia na kutoka kwenye seli", true, "Kiwamboseli ni ukingo mwembamba unaodhibiti kinachopita. Huruhusu glukosi na oksijeni kuingia na taka kutoka."),
          c("Hutoa nishati kutoka glukosi", false, "Mitochondria hutoa nishati kutoka glukosi. Kiwamboseli kinadhibiti kinachoingia na kutoka."),
          c("Huhifadhi nyenzo za urithi", false, "Kiini huhifadhi nyenzo za urithi. Kiwamboseli kinadhibiti kinachoingia na kutoka."),
          c("Hutengeneza protini", false, "Ribosomu hutengeneza protini. Kiwamboseli kinadhibiti kinachoingia na kutoka."),
        ],
        why: "Kiwamboseli ni ukingo mwembamba unaodhibiti kinachopita. Huruhusu glukosi na oksijeni kuingia na taka kutoka.",
        rule: "Seli ni kipimo kilichofunikwa kwa kiwamboseli ambapo athari za uhai hutokea; kila oganeli ina kazi yake.",
        quickGo: q("Nishati hutolewa wapi kutoka glukosi katika seli ya mnyama?", [
          c("Katika mitochondria", true, "Mitochondria ni oganeli ambapo upumuaji hutoa nishati kutoka glukosi."),
          c("Katika kiini", false, "Kiini huhifadhi maelekezo ya urithi. Mitochondria hutoa nishati kutoka glukosi."),
          c("Kwenye kiwamboseli", false, "Kiwamboseli kinadhibiti kinachoingia na kutoka. Mitochondria hutoa nishati kutoka glukosi."),
          c("Katika sitoplazimu peke yake", false, "Baadhi ya upumuaji hutokea katika sitoplazimu, lakini mitochondria ndizo mahali kuu nishati hutolewa kutoka glukosi."),
        ]),
      },
      {
        heading: "Seli za mimea huongeza miundo mitatu, kila moja kwa sababu",
        paragraphs: [
          "Seli ya mmea ina ukutaseli (cell wall) nje ya kiwamboseli chake. Ukuta huo hufanywa kwa selulosi, maada imara inayoiwezesha mmea kusimama bila mifupa. Kiwamboseli bado kipo ndani ya ukuta, na bado kinadhibiti kinachoingia.",
          "Seli ya mmea inapoingiza maji, vakuoli (vacuole) huvimba na kusukuma kiwamboseli dhidi ya ukuta. Shinikizo hilo hushikilia shina laini likiwa imara badala ya kulegea.",
          "Kloroplasti hushikilia klorofili, rangi ya kijani inayofyonza mwanga kwa ajili ya usanisinuru. Seli ya mzizi haina kloroplasti kwa sababu hakuna mwanga unaofika chini ya udongo. Vakuoli ya kudumu huhifadhi maji na vitu vilivyoyeyuka.",
        ],
        keyTerms: ["ukutaseli", "vakuoli", "kloroplasti", "klorofili"],
        question: "Kwa nini seli ya mmea ina ukutaseli?",
        choices: [
          c("Hufanywa kwa selulosi na huipa seli uimara na msaada", true, "Ukutaseli ni tabaka la nje imara la selulosi. Huunga mkono seli na huiwezesha mmea kusimama wima. Kiwamboseli kilicho ndani kinadhibiti kinachoingia."),
          c("Kinadhibiti kinachoingia na kutoka kwenye seli", false, "Kiwamboseli kinadhibiti kinachoingia na kutoka. Ukutaseli hutoa uimara na msaada."),
          c("Kuhifadhi nyenzo za urithi", false, "Kiini huhifadhi nyenzo za urithi. Ukutaseli hutoa uimara na msaada."),
          c("Kufyonza mwanga kwa usanisinuru", false, "Kloroplasti hufyonza mwanga. Ukutaseli hutoa uimara na msaada."),
        ],
        why: "Ukutaseli ni tabaka la nje imara la selulosi. Huunga mkono seli na huiwezesha mmea kusimama wima. Kiwamboseli kilicho ndani kinadhibiti kinachoingia.",
        rule: "Seli za mimea huongeza ukutaseli wa selulosi, kloroplasti na vakuoli ya kudumu, kila kimoja kikitafuta tatizo la mmea.",
        quickGo: q("Kwa nini seli ya mzizi haina kloroplasti?", [
          c("Hakuna mwanga unaofika chini ya udongo, kwa hiyo haiwezi kufanya usanisinuru", true, "Kloroplasti hufyonza mwanga kwa ajili ya usanisinuru. Chini ya udongo hakuna mwanga, kwa hiyo seli ya mzizi haina kloroplasti na hutegemea sukari inayotengenezwa kwenye majani."),
          c("Mizizi haihitaji nishati", false, "Seli za mzizi zinaendelea kupumua na zinahitaji nishati. Hupata sukari kutoka kwenye majani."),
          c("Mizizi haina kiini", false, "Seli za mzizi zina kiini. Hazina kloroplasti kwa sababu hakuna mwanga chini ya udongo."),
          c("Mizizi ni seli za wanyama", false, "Mizizi ni seli za mimea. Hazina kloroplasti kwa sababu hakuna mwanga chini ya udongo."),
        ]),
      },
      {
        heading: "Umaalumu ni umbo linalofanya kazi",
        paragraphs: [
          "Seli nyingi katika kiumbe kikubwa ni maalum: umbo lazo na sehemu zake zinaendana na kazi moja. Seli ya damu nyekundu ina bonde kila upande, umbo linaloitwa biconcave. Huipa seli eneo kubwa la uso kwa ujazo wake, kwa hiyo oksijeni huchukuliwa na kutolewa haraka.",
          "Seli hiyo hupoteza kiini chake inapokomaa, ikiacha nafasi zaidi kwa hemoglobini, rangi inayobeba oksijeni. Bila kiini, seli haiwezi kugawanyika wala kujirekebisha, kwa hiyo huishi takriban miezi minne.",
          "Seli ya unywele wa mzizi (root hair cell) ina kichomo kirefu na chembamba ndani ya udongo, ambacho huongeza eneo la uso ili maji na ayoni za madini kuvuka kiwamboseli haraka. Seli ya spermu (sperm cell) ina mkia na mitochondria nyingi kwa ajili ya mwendo. Seli ya neva ni ndefu ili seli moja ibebe ishara umbali mrefu. Ayoni za madini zinaweza pia kuingizwa kwa usafirishaji amilifu (active transport), mwendo unaotumia nishati.",
        ],
        keyTerms: ["biconcave", "hemoglobini", "seli ya unywele wa mzizi", "usafirishaji amilifu"],
        question: "Kwa nini seli ya damu nyekundu hupoteza kiini chake?",
        choices: [
          c("Kufanya nafasi zaidi kwa hemoglobini", true, "Kupoteza kiini huacha nafasi zaidi kwa hemoglobini, inayobeba oksijeni. Biashara ni kwamba seli haiwezi kugawanyika wala kujirekebisha."),
          c("Kuisadia kugawanyika haraka", false, "Bila kiini, seli haiwezi kugawanyika kabisa. Hupoteza kiini kufanya nafasi kwa hemoglobini."),
          c("Kufanya iwe kubwa", false, "Kupoteza kiini hakufanyi seli kuwa kubwa. Hufanya nafasi kwa hemoglobini zaidi."),
          c("Kusaidia usanisinuru", false, "Seli za damu nyekundu ni seli za wanyama na hazifanyi usanisinuru."),
        ],
        why: "Kupoteza kiini huacha nafasi zaidi kwa hemoglobini, inayobeba oksijeni. Biashara ni kwamba seli haiwezi kugawanyika wala kujirekebisha.",
        rule: "Seli maalum ina umbo kwa ajili ya kazi moja; umbo lake ni ushahidi wa kazi hiyo.",
        quickGo: q("Kichomo kirefu cha seli ya unywele wa mzizi husaidia vipi?", [
          c("Huongeza eneo la uso ili maji na ayoni kunyonywa haraka", true, "Kichomo kirefu na chembamba hutoa eneo kubwa la uso linalogusana na udongo. Maji na ayoni za madini huvuka kiwamboseli haraka."),
          c("Husaidia seli kusogea ndani ya udongo", false, "Seli za unywele wa mzizi hazisogei. Kichomo huongeza eneo la uso kwa ajili ya unyonyaji."),
          c("Huhifadhi wanga kwa ajili ya mmea", false, "Kichomo ni kwa ajili ya unyonyaji. Wanga huhifadhiwa sehemu nyingine za mmea."),
          c("Hubeba oksijeni kwenye mmea", false, "Seli za unywele wa mzizi hunyonya maji na ayoni. Hazibebi oksijeni."),
        ]),
      },
      {
        heading: "Kwa nini seli hubaki ndogo",
        paragraphs: [
          "Seli inapokua, ujazo wake hupanda haraka sana kuliko eneo lake la uso. Ujazo hukua kwa mchepuo wa tatu wa urefu, na eneo hukua kwa mraba wa urefu. Seli inayozidisha upana mara mbili ina ujazo mara nane lakini kiwamboseli mara nne tu.",
          "Oksijeni na glukosi huingia kupitia kiwamboseli, na taka hutoka vivyo hivyo. Seli kubwa haiwezi kutoa ndani yake haraka vya kutosha. Kiwamboseli bora hakiwezi kurekebisha hilo.",
          "Kwa hiyo kiumbe kikubwa hujengwa kwa seli nyingi ndogo. Seli zinazohitaji usambazaji wa haraka zimeundwa kuongeza eneo la uso: zimebanwa, zimelembezwa au zimekunjwa. Seli ya unywele wa mzizi inapata eneo la uso bila kupata ujazo mwingi, na utando wa utumbo mdogo una mishipa kama vidole.",
        ],
        keyTerms: ["ujazo", "usambazaji"],
        question: "Kwa nini ujazo wa seli hukua haraka kuliko eneo lake la uso?",
        choices: [
          c("Ujazo hukua kwa mchepuo wa tatu wa urefu, na eneo kwa mraba", true, "Seli inayozidisha upana mara mbili ina ujazo uliozidishwa kwa 2 × 2 × 2 = 8, wakati eneo la uso linazidishwa kwa 2 × 2 = 4."),
          c("Ujazo hukua kwa mraba, na eneo kwa mchepuo wa tatu", false, "Ni kinyume chake. Ujazo hukua kwa mchepuo wa tatu na eneo kwa mraba."),
          c("Vyote hukua kwa kasi sawa", false, "Havikui sawa. Ujazo hukua kwa mchepuo wa tatu wa urefu na eneo kwa mraba, kwa hiyo ujazo hupanda haraka."),
          c("Eneo hukua tu wakati seli inagawanyika", false, "Eneo hukua kadri seli inavyokua. Hukua polepole tu kuliko ujazo."),
        ],
        why: "Seli inayozidisha upana mara mbili ina ujazo uliozidishwa kwa 2 × 2 × 2 = 8, wakati eneo la uso linazidishwa kwa 2 × 2 = 4.",
        rule: "Seli hubaki ndogo kwa sababu eneo la uso hukua polepole kuliko ujazo, na hilo huzuia usambazaji.",
        quickGo: q("Kwa nini utando wa utumbo mdogo umekunjwa kuwa mishipa kama vidole?", [
          c("Kuongeza eneo la uso ili kunyonya haraka", true, "Mishipa huongeza eneo la uso bila kuongeza ujazo mwingi. Hilo huruhusu virutubisho kunyonywa haraka."),
          c("Kufanya utumbo uwe mdogo", false, "Mishipa huongeza eneo la uso, haipunguzi ukubwa wa utumbo."),
          c("Kuhifadhi maji zaidi", false, "Mishipa ni kwa ajili ya kunyonya virutubisho, si kuhifadhi maji."),
          c("Kupunguza idadi ya seli", false, "Mishipa hufanywa na seli na huongeza eneo la uso kwa ajili ya unyonyaji."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza sehemu za seli ya mnyama na kazi zake?",
      "Unaweza kueleza miundo ya ziada katika seli ya mmea?",
      "Unaweza kueleza jinsi umbo la seli maalum linavyosaidia kazi yake?",
      "Unaweza kueleza kwa nini seli hubaki ndogo?",
    ],
  },

  photosynthesis: {
    hook:
      "Kiazi hubaki katika kabati la giza kwa mwezi mmoja. Hutoa chipukizi jembamba na lenye rangi isiyokolea. Kiazi hicho hicho kwenye dirisha hutoa chipukizi kifupi na cha kijani. Kiazi kilikuwa na nishati ile ile iliyohifadhiwa mahali pote. Kabatini hakikuwa na mwanga.",
    why:
      "Usanisinuru hubadilisha nishati ya mwanga kuwa nishati ya kemikali katika glukosi. Kila kitu mmea unaojenga huanzia hapo, na kila mnyororo wa chakula pia huanzia hapo. Lakini mmea si bamba la jua linalofanya kazi kwenye mwanga tu: pia hupumua, kila wakati, katika kila seli. Usawazishaji kati ya kasi hizo mbili unaelezea mabadilishano ya gesi ya jani.",
    sections: [
      {
        heading: "Mmenyuko, na mahali unapotokea",
        paragraphs: [
          "Usanisinuru huingiza kaboni dioksidi na maji, hutumia nishati ya mwanga, hutengeneza glukosi na kutoa oksijeni. Mlinganyo wa maneno unasema yote kwa mstari mmoja: kaboni dioksidi pamoja na maji hutoa glukosi pamoja na oksijeni.",
          "Mlinganyo wa alama uliosawazishwa hutumia sita za kila moja: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Mmenyuko hutokea ndani ya kloroplasti. Kloroplasti hushikilia klorofili, rangi ya kijani inayofyonza mwanga.",
          "Seli ya mzizi haina kloroplasti, kwa hiyo mzizi hauwezi kutengeneza sukari yake yenyewe. Mizizi hutegemea majani yaliyo juu yake. Oksijeni hutoka kwenye mmea kama gesi, na inatokana na kuvunja maji, si na kaboni dioksidi.",
        ],
        keyTerms: ["usanisinuru", "kloroplasti", "klorofili", "glukosi"],
        question: "Usanisinuru hutokea wapi?",
        choices: [
          c("Katika kloroplasti", true, "Kloroplasti hushikilia klorofili, rangi ya kijani inayofyonza mwanga. Athari za usanisinuru hutokea hapo."),
          c("Katika mitochondria", false, "Mitochondria hutoa nishati kutoka glukosi wakati wa upumuaji. Usanisinuru hutokea katika kloroplasti."),
          c("Katika kiini", false, "Kiini huhifadhi maelekezo ya urithi. Usanisinuru hutokea katika kloroplasti."),
          c("Kwenye ukutaseli", false, "Ukutaseli huipa seli uimara. Usanisinuru hutokea katika kloroplasti."),
        ],
        why: "Kloroplasti hushikilia klorofili, rangi ya kijani inayofyonza mwanga. Athari za usanisinuru hutokea hapo.",
        rule: "Usanisinuru hutumia nishati ya mwanga kutengeneza glukosi kutoka kaboni dioksidi na maji ndani ya kloroplasti, huku ukitoa oksijeni.",
        quickGo: q("Seli ya mzizi haina kloroplasti. Hiyo inamaanisha nini?", [
          c("Mzizi hauwezi kutengeneza sukari yake yenyewe", true, "Bila kloroplasti, seli ya mzizi haiwezi kufanya usanisinuru. Hutegemea sukari inayotengenezwa kwenye majani na kusafirishwa kuelekea chini."),
          c("Mzizi hauwezi kupumua", false, "Seli za mzizi zinaendelea kupumua. Hutumia sukari inayotengenezwa kwenye majani."),
          c("Mzizi hauwezi kunyonya maji", false, "Seli za unywele wa mzizi hunyonya maji kwa osmosi. Hazihitaji kloroplasti kwa hilo."),
          c("Mzizi hauwezi kuhifadhi wanga", false, "Mizizi inaweza kuhifadhi wanga inayotengenezwa kutoka sukari iliyosafirishwa kutoka kwenye majani."),
        ]),
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning:
            "Kaboni dioksidi na maji huitikia kwa kutumia nishati ya mwanga kutengeneza glukosi na oksijeni. C ni kaboni, H ni hidrojeni na O ni oksijeni.",
          example: "Molekuli sita za kaboni dioksidi na molekuli sita za maji hutoa molekuli moja ya glukosi na molekuli sita za oksijeni.",
        },
      },
      {
        heading: "Kipengele cha polepole zaidi huamua kasi",
        paragraphs: [
          "Mwanga zaidi kawaida huongeza kasi ya usanisinuru, lakini kupanda hakuendelei milele. Kwenye grafu ya kasi dhidi ya ukali wa mwanga, mstari hupanda wakati mwanga ndio kikwazo, kisha hutambaa.",
          "Kwenye sehemu tambarare, mwanga si kikwazo tena: mkusanyiko wa kaboni dioksidi au halijoto imechukua nafasi. Kipengele kilicho katika upungufu mkubwa zaidi ni kipengele kinachozuia (limiting factor), na hicho peke yake kinaweza kuongeza kasi sasa.",
          "Kaboni dioksidi hufanya kazi karibu vivyo hivyo kama mwanga. Halijoto hufanya kazi tofauti: joto huharakisha athari za enzaimu (enzyme), lakini baada ya kiwango bora enzaimu hubadilika umbo (denature) na kasi hushuka sana.",
        ],
        keyTerms: ["kipengele kinachozuia", "enzaimu"],
        question: "Grafu ya ukali wa mwanga inatambaa. Sehemu hiyo tambarare inamaanisha nini?",
        choices: [
          c("Kipengele kingine sasa kinazuia kasi", true, "Sehemu tambarare ni kasi iliyoacha kupanda, si kasi ya sifuri. Kitu kingine, kama kaboni dioksidi au halijoto, sasa kinaamua kasi."),
          c("Usanisinuru umesimama", false, "Sehemu tambarare ni kasi iliyoacha kupanda, si kasi ya sifuri. Usanisinuru bado hutokea."),
          c("Mwanga bado ni kipengele kinachozuia", false, "Kama mwanga bado ungezuia, mwanga zaidi ungeongeza kasi. Kwenye sehemu tambarare, kipengele kingine kimechukua nafasi."),
          c("Mmea umekosa klorofili", false, "Mmea bado una klorofili. Sehemu tambarare inamaanisha kipengele kingine kinazuia kasi."),
        ],
        why: "Sehemu tambarare ni kasi iliyoacha kupanda, si kasi ya sifuri. Kitu kingine, kama kaboni dioksidi au halijoto, sasa kinaamua kasi.",
        rule: "Kipengele kilicho katika upungufu mkubwa zaidi huzuia kasi; sehemu tambarare inamaanisha kipengele kingine kimechukua nafasi.",
        quickGo: q("Kwa nini kasi ya usanisinuru hushuka sana juu ya kiwango bora cha halijoto?", [
          c("Enzaimu hubadilika umbo na kupoteza umbo lazo", true, "Juu ya kiwango bora, joto la ziada huvunja vifungo dhaifu vinavyoshikilia umbo la enzaimu. Mahali pa kazi hupindika na enzaimu huacha kufanya kazi."),
          c("Mmea unakosa mwanga", false, "Mwanga si sababu. Kushuka kunasababishwa na joto linaloharibu enzaimu."),
          c("Kloroplasti hupotea", false, "Kloroplasti bado zipo, lakini enzaimu zilizo ndani yake zimepoteza umbo lazo."),
          c("Kaboni dioksidi huacha kusambaa", false, "Kaboni dioksidi bado inasambaa. Enzaimu haziwezi kuitumia kwa sababu zimebadilika umbo."),
        ]),
      },
      {
        heading: "Mimea pia hupumua, kila wakati",
        paragraphs: [
          "Upumuaji hutoa nishati kutoka glukosi na hutokea katika kila seli hai, gizani na kwenye mwanga. Usanisinuru unahitaji klorofili na mwanga, kwa hiyo jani mchana huendesha michakato yote miwili kwa wakati mmoja.",
          "Usiku jani hupumua tu. Michakato yote miwili hutumia gesi mbili zilezile kwa mwelekeo tofauti. Mwelekeo wa mabadilishano ya gesi hutegemea kasi hizo mbili.",
          "Gizani, oksijeni huingia na kaboni dioksidi hutoka. Kwenye mwanga mkali, usanisinuru kawaida huwa wa haraka zaidi, kwa hiyo kaboni dioksidi huingia na oksijeni hutoka. Kwenye kiwango cha kusawazisha (compensation point), kasi hizo mbili ni sawa na hakuna mabadilishano halisi ya gesi.",
        ],
        keyTerms: ["kiwango cha kusawazisha", "oksijeni", "kaboni dioksidi"],
        question: "Kwa nini jani huingiza oksijeni usiku?",
        choices: [
          c("Linapumua na halifanyi usanisinuru", true, "Usiku hakuna mwanga, kwa hiyo usanisinuru unasimama. Upumuaji unaendelea katika kila seli hai, ukitumia oksijeni na kutoa kaboni dioksidi."),
          c("Linafanya usanisinuru kwa kasi zaidi kuliko upumuaji", false, "Usiku hakuna mwanga, kwa hiyo usanisinuru hauwezi kutokea."),
          c("Limeacha kupumua", false, "Upumuaji hausimami kamwe katika seli hai. Unaendelea mchana na usiku."),
          c("Linatengeneza glukosi kutoka oksijeni", false, "Usanisinuru hutengeneza glukosi kutoka kaboni dioksidi na maji, si kutoka oksijeni."),
        ],
        why: "Usiku hakuna mwanga, kwa hiyo usanisinuru unasimama. Upumuaji unaendelea katika kila seli hai, ukitumia oksijeni na kutoa kaboni dioksidi.",
        rule: "Mimea hupumua kila wakati; mabadilishano ya gesi ni matokeo halisi ya usanisinuru na upumuaji.",
        quickGo: q("Kwenye kiwango cha kusawazisha, ni kweli kipi?", [
          c("Usanisinuru na upumuaji ni sawa, kwa hiyo hakuna mabadilishano halisi ya gesi", true, "Kwenye kiwango cha kusawazisha kasi hizo mbili ni sawa. Gesi zinazotengenezwa na mchakato mmoja hutumiwa na mwingine, kwa hiyo hakuna mabadilishano halisi."),
          c("Usanisinuru umesimama", false, "Usanisinuru bado hutokea. Ni sawa na upumuaji, hakusimami."),
          c("Upumuaji umesimama", false, "Upumuaji hausimami kamwe katika seli hai. Ni sawa na usanisinuru kwenye kiwango hiki."),
          c("Mmea hauishi", false, "Mmea unaishi. Michakato miwili imesawaziana."),
        ]),
      },
      {
        heading: "Jaribu dai, usilitaje tu",
        paragraphs: [
          "Pondweed ndani ya maji hutoa mapovu ya oksijeni. Sogeza taa mbali zaidi na mapovu machache hutoka. Panga kasi dhidi ya umbali na mstari hushuka.",
          "Mapovu ni kipimo cha kudhani (proxy) cha kasi tu: huhesabu bidhaa moja ya usanisinuru. Kwenye jani, stoma huruhusu gesi kuingia na kutoka, na hesabu hiyo ina maana tu kama hakuna kingine kinachobadilika. Halijoto, kaboni dioksidi na afya ya mmea lazima vibaki visivyobadilika.",
          "Rudia kila hesabu, na uache mmea upumzike kati ya vipimo. Dai kuhusu kipengele kinachozuia ni dai kuhusu jaribio la haki: badilisha kipengele kimoja, shikilia vingine, na tafuta wapi kasi inaacha kuitikia. Bila udhibiti huo, mabadiliko ya kasi yanaweza kuwa na sababu isiyo sahihi.",
        ],
        keyTerms: ["kipengele kinachozuia", "stoma", "oksijeni"],
        question: "Kwa nini halijoto lazima ibaki isiyobadilika wakati wa kujaribu ukali wa mwanga?",
        choices: [
          c("Ili halijoto isiathiri kasi na kuchanganya matokeo", true, "Halijoto pia huathiri kasi. Kama inabadilika wakati mwanga unabadilika, huwezi kujua kipengele kipi kimesababisha mabadiliko. Ndiyo sababu lazima idhibitiwe."),
          c("Kwa sababu halijoto huzuia usanisinuru", false, "Halijoto haizuii usanisinuru kwa halijoto ya kawaida ya chumba. Huathiri kasi, ndiyo sababu lazima idhibitiwe."),
          c("Kwa sababu mapovu hufanywa na joto", false, "Mapovu ni gesi ya oksijeni, si joto."),
          c("Kwa sababu mwanga haupenya maji ya moto", false, "Mwanga hupenya maji ya moto. Halijoto hudhibitiwa ili jaribio liwe la haki."),
        ],
        why: "Halijoto pia huathiri kasi. Kama inabadilika wakati mwanga unabadilika, huwezi kujua kipengele kipi kimesababisha mabadiliko. Ndiyo sababu lazima idhibitiwe.",
        rule: "Jaribio la haki hubadilisha kipengele kimoja na kushikilia vingine visivyobadilika, ili matokeo yahusishwe na kipengele kilichobadilishwa.",
        quickGo: q("Kwa nini kuhesabu mapovu ya oksijeni ni kipimo cha kudhani cha kasi ya usanisinuru?", [
          c("Oksijeni ni bidhaa, kwa hiyo mapovu mengi kwa dakika yanamaanisha kasi kubwa", true, "Oksijeni hutolewa na usanisinuru. Kuhesabu mapovu kwa dakika kunatoa kipimo cha jinsi mmenyuko unavyotokea haraka, mradi vipengele vingine vidhibitiwe."),
          c("Mapovu huonyesha kwamba mmea unapumua", false, "Upumuaji hutumia oksijeni. Mapovu ni oksijeni inayotolewa na usanisinuru."),
          c("Mapovu hupima ukali wa mwanga", false, "Mapovu hupima kasi ya usanisinuru, si ukali wa mwanga moja kwa moja."),
          c("Mapovu hufanywa na kaboni dioksidi", false, "Mapovu ni oksijeni, bidhaa ya usanisinuru."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza mmenyuko wa usanisinuru na mahali unapotokea?",
      "Unaweza kueleza kipengele kinachozuia ni nini?",
      "Unaweza kueleza kwa nini mimea hupumua kila wakati?",
      "Unaweza kueleza jaribio la haki kwa kasi ya usanisinuru?",
    ],
  },
};
