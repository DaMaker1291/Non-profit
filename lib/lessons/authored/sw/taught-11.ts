import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "Jiko la gesi huchoma methani na mwali safi wa bluu. Boiler yenye hitilafu huchoma methani hiyo hiyo na mwali wa njano. Mwali huo hutoa gesi inayoweza kuwaua watu wakilala. Mafuta ni yale yale. Hewa inayofika kwenye moto si ile ile. Kiasi cha oksijeni kilichofika kwenye mwali kilibadilisha bidhaa.",
    why:
      "Kemia ina kauli moja kuu kuhusu atomi: mmenyuko hauundi atomi mpya wala hauziharibu, huzipanga upya tu. Mlinganyo wa kemikali lazima uandike uhifadhi huo. Ukweli ukiwa sahihi, mlinganyo pia unasema kiasi cha kila kemikali kinachohitajika na kinachotengenezwa.",
    sections: [
      {
        heading: "Mlinganyo uliosawazishwa huandika uhifadhi wa atomi",
        paragraphs: [
          "Mlinganyo uliosawazishwa ni mlinganyo wa kemikali unaoonyesha idadi sawa ya atomi za kila elementi kabla na baada ya mmenyuko. Atomi hupangwa upya tu. Katika mwako wa methani, CH₄ + 2O₂ → CO₂ + 2H₂O ina kaboni moja, hidrojeni nne na oksijeni nne kila upande.",
          "Hesabu kila elementi kando pande zote mbili. Kama hesabu moja inatofautiana, mlinganyo umeunda au kupoteza maada, na hakuna mmenyuko halisi unaofanya hivyo. Ndiyo sababu mlinganyo uliosawazishwa ni kumbukumbu ya uhifadhi, si maelezo ya jinsi mmenyuko unavyotokea.",
          "Vizidishi pia hupanga mchakato halisi. Jiko la gesi huchoma methani katika hewa nyingi na kutoa mwali wa bluu. Boiler yenye hitilafu huchoma methani hiyo hiyo katika hewa ndogo na kutoa kaboni monoksidi, ambayo inaweza kuwaua watu wakilala.",
        ],
        keyTerms: ["mlinganyo wa kemikali", "mlinganyo uliosawazishwa"],
        question:
          "Methani huchoma kwa CH₄ + 2O₂ → CO₂ + 2H₂O. Ni atomi ngapi za oksijeni ziko kila upande?",
        choices: [
          c("Nne kila upande", true, "2O₂ hutoa atomi nne za oksijeni, na CO₂ + 2H₂O pia hutoa nne. Mlinganyo unahifadhi oksijeni."),
          c("Mbili kila upande", false, "2O₂ inamaanisha molekuli mbili za oksijeni, yaani atomi nne za oksijeni, si mbili."),
          c("Tatu kila upande", false, "Hesabu oksijeni katika CO₂ na 2H₂O: mbili pamoja na mbili hufanya nne."),
          c("Sita kila upande", false, "Hesabu oksijeni katika 2O₂ upande wa kushoto na CO₂ + 2H₂O upande wa kulia: kuna nne kila upande, si sita."),
        ],
        why: "2O₂ hutoa atomi nne za oksijeni, na CO₂ + 2H₂O pia hutoa nne. Mlinganyo unahifadhi oksijeni.",
        rule: "Mlinganyo uliosawazishwa una idadi sawa ya atomi za kila elementi pande zote mbili, kwa sababu mmenyuko hupanga atomi upya tu.",
        quickGo: q("Propani huchoma kwa C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Ni atomi ngapi za oksijeni ziko upande wa kulia?", [
          c("Kumi", true, "3CO₂ hutoa atomi sita za oksijeni na 4H₂O hutoa nne, kwa hiyo upande wa kulia kuna kumi. O₂ tano upande wa kushoto pia hutoa kumi."),
          c("Nane", false, "Hesabu oksijeni katika 3CO₂ na 4H₂O: sita pamoja na nne hufanya kumi, si nane."),
          c("Tano", false, "Tano ni idadi ya molekuli za O₂ upande wa kushoto, si idadi ya atomi za oksijeni upande wa kulia."),
          c("Kumi na tatu", false, "Hesabu oksijeni katika 3CO₂ na 4H₂O: sita pamoja na nne hufanya kumi, si kumi na tatu."),
        ]),
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning:
            "CH₄ ni methani, O₂ ni oksijeni, CO₂ ni kaboni dioksidi na H₂O ni maji. Vizidishi huhesabu molekuli, na kila elementi ina idadi sawa ya atomi pande zote mbili.",
          example: "Kuna kaboni moja, hidrojeni nne na oksijeni nne kila upande.",
        },
      },
      {
        heading: "Kizidishi hubadilisha kiasi; namba ndogo iliyo ndani ya fomula hubadilisha kemikali",
        paragraphs: [
          "Namba iliyo mbele ya fomula ni kizidishi (coefficient). Inazidisha kemikali nzima: 2O₂ inamaanisha atomi nne za oksijeni, si mbili. Namba ndogo iliyo ndani ya fomula (subscript) ni sehemu ya kemikali yenyewe.",
          "H₂O ni maji, lakini H₂O₂ ni hidrojeni peroksidi, dawa ya kuua vijidudu. Zote ni kemikali halisi, kwa hiyo huwezi kubadilisha namba ndogo ya ndani ili kusawazisha. Kubadilisha H₂O kuwa H₂O₂ kunaweza kusawazisha hesabu za atomi, lakini kunaelezea mmenyuko mwingine.",
          "Hatua moja tu inaruhusiwa: kuweka kizidishi mbele ya fomula nzima au kubadilisha kizidishi kimoja. Endelea hadi kila elementi ilingane pande zote mbili. Seti ndogo zaidi ya namba nzima ndiyo jibu mtihani unatarajia.",
        ],
        keyTerms: ["kizidishi", "namba ndogo iliyo ndani ya fomula"],
        question: "Katika 2H₂ + O₂ → 2H₂O, nini maana ya 2 iliyo mbele ya H₂?",
        choices: [
          c("Molekuli mbili za hidrojeni", true, "Kizidishi huzidisha fomula nzima. 2H₂ inamaanisha molekuli mbili za hidrojeni, yaani atomi nne za hidrojeni."),
          c("Atomi mbili za hidrojeni katika kila molekuli", false, "Hiyo ingeandikwa H₂, na 2 ikiwa namba ndogo iliyo ndani ya fomula. 2 iliyo mbele huhesabu molekuli nzima."),
          c("Hidrojeni ina masi ya 2", false, "Kizidishi huhesabu chembe. Hakitoi masi kwa gramu."),
          c("Kuna atomi mbili za oksijeni", false, "2 iko mbele ya H₂, kwa hiyo huhesabu molekuli za hidrojeni, si za oksijeni."),
        ],
        why: "Kizidishi huzidisha fomula nzima. 2H₂ inamaanisha molekuli mbili za hidrojeni, yaani atomi nne za hidrojeni.",
        rule: "Kizidishi hubadilisha idadi ya chembe; namba ndogo iliyo ndani ya fomula ni sehemu ya kemikali na haibadilishwi ili kusawazisha.",
        quickGo: q("Mabadiliko yapi husawazisha H₂ + O₂ → H₂O bila kubadilisha kemikali?", [
          c("2H₂ + O₂ → 2H₂O", true, "Kuweka 2 mbele ya H₂ na H₂O hutoa hidrojeni nne na oksijeni mbili kila upande. Kubadilisha H₂O kuwa H₂O₂ kunabadilisha kemikali."),
          c("H₂ + O₂ → H₂O₂", false, "H₂O₂ ni hidrojeni peroksidi, si maji. Namba ndogo iliyo ndani ya fomula hubadilisha kemikali."),
          c("H₂ + O₂ → 2H₂O", false, "Hii hutoa atomi nne za hidrojeni upande wa kulia lakini mbili tu upande wa kushoto."),
          c("H₂ + 2O₂ → H₂O", false, "Hii hutoa atomi nne za oksijeni upande wa kushoto lakini moja tu upande wa kulia."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "Kizidishi 2 huzidisha fomula nzima. Molekuli mbili za hidrojeni na molekuli moja ya oksijeni hutengeneza molekuli mbili za maji.",
          example: "Kuna atomi nne za hidrojeni na atomi mbili za oksijeni kila upande.",
        },
      },
      {
        heading: "Mlinganyo uliosawazishwa hutoa uwiano wa moli, si uwiano wa masi",
        paragraphs: [
          "Vizidishi hutoa uwiano ambao chembe zinaitikia. H₂ mbili pamoja na O₂ moja hutoa H₂O mbili. Ukiihesabu kwa moli, uwiano ni uleule, kwa sababu moli ni idadi maalum ya chembe.",
          "Uwiano huo ni uwiano wa kiasi, kamwe si uwiano wa masi. Moli moja ya molekuli za oksijeni ina masi ya gramu 32, na moli moja ya molekuli za hidrojeni ina masi ya gramu 2. Uwiano wa moli na uwiano wa masi ni namba tofauti kabisa.",
          "Uwiano unadhani vitu vyote vinavyoitikia vipo kwa kiasi sahihi. Kitu kinachokosa kwanza (limiting reactant) huamua bidhaa ngapi zinaweza kutengenezwa. Kitu kingine kinazidi, na sehemu yake hubaki.",
        ],
        keyTerms: ["moli", "kitu kinachokosa kwanza"],
        question:
          "Katika 2H₂ + O₂ → 2H₂O, kama una moli 2 za H₂ na moli 1 ya O₂, ni moli ngapi za H₂O hutengenezwa?",
        choices: [
          c("Moli 2", true, "Mlinganyo hutoa moli mbili za maji kwa kila molekuli mbili za hidrojeni, kwa hiyo moli 2 za H₂ hutengeneza moli 2 za H₂O."),
          c("Moli 1", false, "Moli moja ya O₂ huitikia na moli mbili za H₂, na mlinganyo hutengeneza moli mbili za maji."),
          c("Moli 3", false, "Jumlisha moli tu kama mlinganyo unasema hivyo. Hapa moli mbili za H₂ hutoa moli mbili za H₂O."),
          c("Moli 4", false, "Kizidishi cha H₂O ni 2, si 4. Uwiano ni 2 : 1 : 2."),
        ],
        why: "Mlinganyo hutoa moli mbili za maji kwa kila molekuli mbili za hidrojeni, kwa hiyo moli 2 za H₂ hutengeneza moli 2 za H₂O.",
        rule: "Vizidishi vya mlinganyo uliosawazishwa hutoa uwiano wa moli, na kitu kinachokosa kwanza huamua bidhaa ngapi zinaundwa.",
        quickGo: q("Katika 2H₂ + O₂ → 2H₂O, kitu kipi kinachokosa kwanza kama unachanganya moli 2 za H₂ na moli 2 za O₂?", [
          c("H₂", true, "Moli 2 za H₂ zinahitaji moli 1 tu ya O₂, kwa hiyo H₂ inakwisha kwanza. O₂ ya ziada iko kwa wingi."),
          c("O₂", false, "Kuna O₂ zaidi kuliko H₂ inayohitaji, kwa hiyo O₂ iko kwa wingi, si kinachokosa kwanza."),
          c("Vyote viwili vinakosa kwanza", false, "Ni kitu kimoja tu kinachokwisha kwanza. Hapa H₂ inahitaji moli 1 ya O₂ na kuna moli 2."),
          c("Hakuna kinachokosa kwanza", false, "Katika uwiano maalum, kitu kimoja hukwisha kwanza kila wakati."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "Vizidishi 2, 1 na 2 ni uwiano wa moli: moli 2 za H₂ huitikia na moli 1 ya O₂ kutengeneza moli 2 za H₂O.",
          example: "Moli 2 za H₂ na moli 1 ya O₂ hutengeneza moli 2 za H₂O.",
        },
      },
      {
        heading: "Masi na moli huunganishwa na mgawanyo mmoja",
        paragraphs: [
          "Moli moja ina idadi ya chembe ya Avogadro, namba maalum na kubwa sana. Masi ya moli moja kwa gramu ni uzito wa formula kwa uwiano (relative formula mass). Maji yana uzito wa formula kwa uwiano wa 18, kwa hiyo moli moja ya maji ina masi ya gramu 18.",
          "Moli ni masi iliyogawanywa kwa uzito wa formula kwa uwiano. Uwiano wa mlinganyo kisha hukupeleka kwenye kemikali nyingine, na kuzidisha mara moja hukurudisha kwenye gramu. Kwa gramu 4.4 za propani, gawanya kwa 44 na unapata moli 0.1.",
          "Mlinganyo unatoa moli nne za maji kwa kila moli ya propani, kwa hiyo moli 0.1 za propani hutengeneza moli 0.4 za maji. Zidisha kwa 18 na unapata gramu 7.2. Andika hatua tatu kabla ya kubadilisha namba, ili vipimo vibaki sahihi.",
        ],
        keyTerms: ["moli", "uzito wa formula kwa uwiano"],
        question: "Ni moli ngapi ziko katika gramu 18 za maji? (M = 18 g/mol)",
        choices: [
          c("Moli 1", true, "Moli = masi ÷ uzito wa formula kwa uwiano = 18 ÷ 18 = moli 1."),
          c("Moli 18", false, "Gawanya masi kwa uzito wa formula kwa uwiano. 18 ÷ 18 = 1, si 18."),
          c("Moli 0.5", false, "Moli 0.5 ingekuwa gramu 9 za maji, si gramu 18."),
          c("Moli 324", false, "Hiyo inazidisha masi kwa uzito wa formula kwa uwiano. Kanuni ni kugawanya masi kwa uzito huo."),
        ],
        why: "Moli = masi ÷ uzito wa formula kwa uwiano = 18 ÷ 18 = moli 1.",
        rule: "Kutoka masi hadi masi, badilisha masi kuwa moli, tumia uwiano wa moli, kisha badilisha moli kurudi kwenye masi.",
        quickGo: q("Gramu 4.4 za propani (M = 44 g/mol) huchoma na kutoa maji. Hiyo ni moli ngapi za propani?", [
          c("Moli 0.1", true, "Moli = masi ÷ uzito wa formula kwa uwiano = 4.4 ÷ 44 = moli 0.1."),
          c("Moli 4.4", false, "Gawanya masi kwa uzito wa formula kwa uwiano. 4.4 ÷ 44 ni 0.1, si 4.4."),
          c("Moli 44", false, "44 ni uzito wa formula kwa uwiano, si idadi ya moli."),
          c("Moli 0.01", false, "4.4 ÷ 44 = 0.1. Angalia nafasi ya desimali."),
        ]),
        formula: {
          notation: "n = m / M",
          meaning:
            "n ni kiasi kwa moli, m ni masi kwa gramu na M ni uzito wa formula kwa uwiano, ambao hauna kipimo.",
          example: "Gramu 4.4 za propani zenye M = 44 hutoa n = 4.4 / 44 = moli 0.1.",
        },
      },
    ],
    summary: [
      "Unaweza kueleza kwa nini mlinganyo uliosawazishwa una atomi zilezile pande zote mbili?",
      "Unaweza kutofautisha kizidishi na namba ndogo iliyo ndani ya fomula?",
      "Unaweza kutumia mlinganyo uliosawazishwa kupata uwiano wa moli kati ya kemikali mbili?",
      "Unaweza kubadilisha masi kuwa moli, kutumia uwiano na kurudi kwenye masi?",
    ],
  },

  "energy-changes": {
    hook:
      "Fungua kifaa cha kutosha mkono na kinapata joto. Vunja kifuko cha baridi na kinapata baridi. Vyote ni mimenuko ya kemikali, na hakuna kinachochomekwa kwenye umeme. Tofauti ni mwelekeo wa nishati. Katika kifaa cha kutosha mkono, bidhaa zina enthalpi ndogo kuliko vinavyoitikia, na nishati iliyobaki hutoka kama joto. Katika kifuko cha baridi, bidhaa zina enthalpi zaidi, na nishati hiyo ya ziada hutoka kwenye mkono wako.",
    why:
      "Mabadiliko ya nishati yanaonyesha jinsi kemia inavyojilipia. Mafuta yana manufaa kwa sababu kuyachoma hutoa nishati. Kifuko cha baridi kina manufaa kwa sababu kuyeyusha chumvi hufyonza nishati. Hesabu hiyo hiyo inaelezea profaili ya mmenyuko na kwa nini kichocheo hufanya mmenyuko kuwa haraka bila kubadilisha nishati inayotolewa.",
    sections: [
      {
        heading: "Ishara ya ΔH inasema nishati ilienda upande gani",
        paragraphs: [
          "Enthalpi ni nishati ambayo mfumo unashikilia kwa shinikizo la mara kwa mara. Mmenyuko unaweza kubadilisha hifadhi hiyo: bidhaa zinaweza kuwa chini au juu kuliko vinavyoitikia. ΔH ni bidhaa ukiondoa vinavyoitikia.",
          "Bidhaa zikiwa na enthalpi ndogo, ΔH ni hasi na mmenyuko huo ni wa kutoa joto. Nishati iliyoondoka kwenye mfumo hupasha joto mazingira. Bidhaa zikiwa na enthalpi zaidi, ΔH ni chanya na mmenyuko huo ni wa kufyonza joto: huchukua nishati kutoka mazingira, kwa hiyo yanapata baridi.",
          "Kipimajoto husoma mazingira, si mfumo. Ndiyo sababu ishara inaweza kuonekana kinyume. Mmenyuko wa kutoa joto una ΔH hasi lakini unafanya mmumunyo kuwa na joto zaidi. Mmenyuko wa kufyonza joto una ΔH chanya na unafanya mmumunyo kuwa baridi zaidi.",
        ],
        keyTerms: ["enthalpi", "kutoa joto", "kufyonza joto", "ΔH"],
        question: "Mmenyuko una ΔH = −120 kJ/mol. Hii inamaanisha nini?",
        choices: [
          c("Ni wa kutoa joto na hutoa nishati kwa mazingira", true, "ΔH ni bidhaa ukiondoa vinavyoitikia. Thamani hasi inamaanisha bidhaa zina enthalpi ndogo, kwa hiyo nishati inaondoka kwenye mfumo na kupasha joto mazingira."),
          c("Ni wa kufyonza joto na huchukua nishati", false, "Mmenyuko wa kufyonza joto una ΔH chanya. ΔH hasi inamaanisha kutoa joto."),
          c("Hufanya mazingira kuwa baridi zaidi", false, "Mmenyuko wa kutoa joto hupasha joto mazingira. ΔH hasi haifanyi mazingira kuwa baridi."),
          c("Huna mabadiliko ya nishati", false, "ΔH = −120 kJ/mol si sifuri. Kuna nishati inayotolewa."),
        ],
        why: "ΔH ni bidhaa ukiondoa vinavyoitikia. Thamani hasi inamaanisha bidhaa zina enthalpi ndogo, kwa hiyo nishati inaondoka kwenye mfumo na kupasha joto mazingira.",
        rule: "ΔH ni bidhaa ukiondoa vinavyoitikia; hasi inamaanisha kutoa joto na chanya inamaanisha kufyonza joto.",
        quickGo: q("Mmenyuko wa kufyonza joto una ishara ipi ya ΔH?", [
          c("Chanya", true, "Katika mmenyuko wa kufyonza joto, bidhaa zina enthalpi zaidi kuliko vinavyoitikia, kwa hiyo ΔH ni chanya."),
          c("Hasi", false, "ΔH hasi ni wa kutoa joto. Wa kufyonza joto ni chanya."),
          c("Sifuri", false, "Sifuri ingemaanisha hakuna mabadiliko ya enthalpi. Kufyonza joto inamaanisha nishati inachukuliwa."),
          c("Haina ishara", false, "ΔH huwa na ishara inayoonyesha mwelekeo wa uhamishaji wa nishati."),
        ]),
      },
      {
        heading: "Kuvunja vifungo hutumia nishati; kutengeneza vifungo huirudisha",
        paragraphs: [
          "Kifungo cha kovalent ni mpangilio thabiti wa elektroni zinazoshirikiwa. Kuvuta atomi kando hutumia nishati, kwa hiyo kila kifungo kilichovunjika katika vinavyoitikia ni gharama. Kutengeneza kifungo kipya hutoa nishati, kwa hiyo kila kifungo kilichoundwa katika bidhaa ni malipo.",
          "Mmenyuko ni wa kutoa joto wakati malipo ni makubwa kuliko gharama, na wa kufyonza joto wakati gharama ni kubwa kuliko malipo. Kuvunja kifungo hakutoa nishati; daftari la jumla lina fedha nyingi za kuingia kuliko za kutoka.",
          "Enthalpi za vifungo (bond enthalpies) ni wastani, hupimwa kwa vifungo katika hali ya gesi, kwa hiyo jumla ni makadirio, si thamani kamili. Njia hii hutabiri ishara na ukubwa wa takriban vizuri, lakini chombo cha kupimia joto kinahitajika kwa thamani kamili.",
        ],
        keyTerms: ["enthalpi za vifungo", "kutoa joto", "kufyonza joto"],
        question: "Kwa nini kuvunja kifungo hutumia nishati?",
        choices: [
          c("Kifungo ni mpangilio thabiti, kwa hiyo kuvuta atomi kando hutumia nishati", true, "Kifungo cha kovalent ni mpangilio thabiti wa elektroni zinazoshirikiwa. Kuvuta atomi kando hutumia nishati; kutengeneza kifungo kipya hutoa nishati."),
          c("Kuvunja kifungo hutoa nishati", false, "Kuvunja kifungo hutumia nishati. Kutengeneza kifungo kipya hutoa nishati."),
          c("Vifungo ni dhaifu", false, "Vifungo ni mipangilio thabiti. Kuvivunja hutumia nishati, kiwe imara au la."),
          c("Kuvunja kifungo hufanya mazingira kuwa baridi zaidi", false, "Mazingira hupata baridi tu kama mmenyuko wote ni wa kufyonza joto. Kuvunja kifungo hutumia nishati kila wakati."),
        ],
        why: "Kifungo cha kovalent ni mpangilio thabiti wa elektroni zinazoshirikiwa. Kuvuta atomi kando hutumia nishati; kutengeneza kifungo kipya hutoa nishati.",
        rule: "Kuvunja vifungo hutumia nishati na kutengeneza vifungo hutoa nishati; ΔH ni vifungo vilivyovunjika ukiondoa vifungo vilivyoundwa.",
        quickGo: q("Katika mmenyuko wa kutoa joto, ni kweli kipi kuhusu vifungo?", [
          c("Nishati zaidi hutolewa kutengeneza vifungo kuliko inayotumika kuvunja vifungo", true, "Kutoa joto inamaanisha nishati inayotolewa vifungo vipya vinapoundwa ni kubwa kuliko nishati inayohitajika kuvunja vifungo vya awali."),
          c("Nishati zaidi hutumika kuvunja vifungo kuliko inayotolewa kutengeneza vifungo", false, "Hiyo ingekuwa kufyonza joto. Kutoa joto inamaanisha kutengeneza vifungo hutoa zaidi kuliko kuvunja hutumia."),
          c("Hakuna kifungo kinachovunjika", false, "Vifungo huvunjika katika vinavyoitikia katika mmenyuko wowote. Kutoa joto inamaanisha tu kwamba kutengeneza vifungo hutoa nishati zaidi."),
          c("Kuvunja vifungo hutoa nishati", false, "Kuvunja vifungo hutumia nishati. Joto hutoka kutengeneza vifungo vipya."),
        ]),
        formula: {
          notation: "ΔH = Σ(vifungo vilivyovunjika) − Σ(vifungo vilivyoundwa)",
          meaning:
            "ΔH ni mabadiliko ya enthalpi kwa kJ/mol; Σ ni jumla ya enthalpi za vifungo. Kuvunja vifungo ni gharama na kutengeneza vifungo ni malipo.",
          example: "Kama kuvunja vifungo hutumia 2,000 kJ/mol na kutengeneza vifungo hutoa 2,400 kJ/mol, ΔH = 2,000 − 2,400 = −400 kJ/mol.",
        },
      },
      {
        heading: "Upimaji wa joto hupima joto, kisha moli huigawanya",
        paragraphs: [
          "Jaribio la upimaji wa joto (calorimetry) huruhusu mmenyuko kupasha joto au kupoza masi inayojulikana ya maji. Joto linalobadilishana ni q = m × c × ΔT. Hapa m ni masi ya maji kwa gramu, c ni uwezo maalum wa joto (specific heat capacity), takriban 4.18 J/g°C kwa maji, na ΔT ni mabadiliko ya halijoto.",
          "Matokeo q ni joto la kiasi kilichoitikia katika jaribio hilo, si joto la moli nzima. Kuripoti ΔH kwa kila moli, gawanya q kwa idadi ya moli zilizoitikia.",
          "Badilisha joule kuwa kilojoule kabla ya kuripoti kilojoule kwa moli. Kisha chagua ishara kutokana na mabadiliko ya halijoto. Kama maji yalipata joto, mmenyuko ulitoa joto, kwa hiyo ΔH ni hasi.",
        ],
        keyTerms: ["upimaji wa joto", "uwezo maalum wa joto", "ΔH"],
        question: "Mmenyuko unapasha joto gramu 100 za maji kwa 5.0 °C. Ni nini q? Tumia c = 4.18 J/g°C.",
        choices: [
          c("2,090 J", true, "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J."),
          c("418 J", false, "Hiyo inagawanya kwa 5 badala ya kuzidisha. q = 100 × 4.18 × 5.0 = 2,090 J."),
          c("20,900 J", false, "Hiyo ni mara kumi kubwa sana. Angalia kuzidisha: 100 × 4.18 × 5.0 = 2,090 J."),
          c("0.0209 J", false, "Hiyo inagawanya kwa namba badala ya kuzidisha. q = 2,090 J."),
        ],
        why: "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J.",
        rule: "Upimaji wa joto hutoa q = m × c × ΔT kwa kiasi kilichoitikia; gawanya kwa moli na ubadilishe kuwa kJ/mol kupata ΔH.",
        quickGo: q("Kwa nini q lazima igawanywe kwa idadi ya moli?", [
          c("Kupata mabadiliko ya enthalpi kwa kila moli badala ya joto la jumla la jaribio", true, "q ni joto la jumla la kiasi kilichoitikia. Kugawanya kwa moli kunatoa nishati kwa kila moli, ambayo ni ΔH."),
          c("Kubadilisha joule kuwa kilojoule", false, "Kugawanya kwa moli hakubadilishi vipimo. Kubadilisha joule kuwa kilojoule, gawanya kwa 1,000."),
          c("Kufanya ishara iwe hasi", false, "Ishara hutoka kwenye mabadiliko ya halijoto, si kugawanya kwa moli."),
          c("Kupima mabadiliko ya halijoto", false, "Mabadiliko ya halijoto hupimwa kabla ya hesabu. Kugawanya kwa moli kunatoa nishati kwa kila moli."),
        ]),
        formula: {
          notation: "q = m × c × ΔT",
          meaning:
            "q ni joto kwa joule; m ni masi ya maji kwa gramu; c ni uwezo maalum wa joto kwa J/g°C; ΔT ni mabadiliko ya halijoto kwa °C.",
          example: "100 g × 4.18 J/g°C × 5.0 °C = 2,090 J.",
        },
      },
      {
        heading: "Profaili huonyesha kizuizi na tofauti",
        paragraphs: [
          "Profaili ya mmenyuko (reaction profile) hupanga nishati dhidi ya maendeleo ya mmenyuko. Vinavyoitikia viko kwenye kiwango kimoja na bidhaa ziko kwenye kiwango kingine, na kati yao kuna kilele. Kupanda kutoka kwa vinavyoitikia hadi kwenye kilele ni nishati ya uanzishaji (activation energy).",
          "Tofauti kati ya viwango viwili ni ΔH. Hizo ni urefu mbili tofauti, na kuzichanganya ni kosa ambalo mchoro unaonyesha vizuri zaidi.",
          "Kichocheo hufungua njia nyingine. Hupunguza kilele, kwa hiyo migongano mingi ina nishati ya kutosha na kasi hupanda. Kichocheo hakisogezi kiwango cha vinavyoitikia wala cha bidhaa, kwa hiyo ΔH haibadiliki.",
        ],
        keyTerms: ["nishati ya uanzishaji", "profaili ya mmenyuko", "ΔH"],
        question: "Kwenye profaili ya mmenyuko, urefu kutoka kwa vinavyoitikia hadi kwenye kilele huonyesha nini?",
        choices: [
          c("Nishati ya uanzishaji", true, "Kupanda kutoka kwa vinavyoitikia hadi kwenye kilele ni nishati ya uanzishaji. ΔH ni tofauti kati ya kiwango cha vinavyoitikia na cha bidhaa."),
          c("Mabadiliko ya enthalpi", false, "ΔH ni tofauti kati ya kiwango cha vinavyoitikia na cha bidhaa. Kupanda hadi kwenye kilele ni nishati ya uanzishaji."),
          c("Kiasi cha bidhaa", false, "Profaili ni mchoro wa nishati, si kiasi cha bidhaa."),
          c("Kasi ya mmenyuko", false, "Profaili huonyesha vizuizi vya nishati, si kasi moja kwa moja."),
        ],
        why: "Kupanda kutoka kwa vinavyoitikia hadi kwenye kilele ni nishati ya uanzishaji. ΔH ni tofauti kati ya kiwango cha vinavyoitikia na cha bidhaa.",
        rule: "Kwenye profaili, nishati ya uanzishaji ni kupanda hadi kwenye kilele na ΔH ni tofauti kati ya viwango; kichocheo hupunguza kilele tu.",
        quickGo: q("Kichocheo hubadilisha nini kwenye profaili ya mmenyuko?", [
          c("Hupunguza kilele cha nishati ya uanzishaji lakini huacha ΔH ile ile", true, "Kichocheo hutoa njia ya nishati ndogo, kwa hiyo kilele hupungua. Viwango vya vinavyoitikia na bidhaa havibadiliki, kwa hiyo ΔH pia haibadiliki."),
          c("Hubadilisha viwango vya vinavyoitikia na bidhaa", false, "Kichocheo hakibadilishi nishati ya vinavyoitikia wala ya bidhaa."),
          c("Hufanya ΔH iwe hasi zaidi", false, "Kichocheo huacha ΔH ile ile. Hupunguza nishati ya uanzishaji tu."),
          c("Huondoa nishati ya uanzishaji kabisa", false, "Kichocheo hupunguza nishati ya uanzishaji, lakini haiondoi kabisa."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza maana ya ΔH hasi?",
      "Unaweza kueleza kwa nini kuvunja vifungo hutumia nishati?",
      "Unaweza kutumia q = m × c × ΔT na kugawanya kwa moli?",
      "Unaweza kusoma nishati ya uanzishaji na ΔH kwenye profaili ya mmenyuko?",
    ],
  },
};
