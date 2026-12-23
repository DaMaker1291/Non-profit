import type { AuthoredLesson } from "../../../lesson-contract";
import { BIOLOGY_PHOTOSYNTHESIS } from "../biology-photosynthesis";

// RASIMU YA KISWAHILI — Batch 42. Bado mwalimu asilia wa Kiswahili hajakagua.
// Tafsiri hii inafuata muundo na sayansi za somo la Kiingereza.
export const SWAHILI_LESSON: AuthoredLesson = {
  ...BIOLOGY_PHOTOSYNTHESIS,
  authors: [
    {
      author: "Timu ya mtaala ya OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "GCSE Biology, bioenergetics: usanisinuru na vipengele vinavyozuia",
    level: "Hatua muhimu 3 hadi GCSE",
    note: "Wigo umeorodheshwa dhidi ya maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  objectives: [
    {
      statement:
        "Taja usanisinuru huingiza nini, hutengeneza nini na hutokea wapi. Sema mmea hufanya nini kwa kila bidhaa.",
      evidence:
        "Mwanafunzi anataja kaboni dioksidi na maji kama vinavyoitikia, glukosi na oksijeni kama bidhaa, anaweka mchakato katika kloroplasti, na kusema glukosi hutumika kwa ukuaji, kuhifadhiwa kama wanga au kupumua, wakati oksijeni inatoka kwenye jani.",
    },
    {
      statement:
        "Soma grafu ya kasi dhidi ya mwanga. Sema kipengele kipi kinazuia kasi katika sehemu fulani.",
      evidence:
        "Katika sehemu ya mwinuko wa mstari mwanafunzi anataja ukali wa mwanga kama kinachozuia; kwenye sehemu tambarare mwanafunzi anasema kipengele kingine, kama mkusanyiko wa kaboni dioksidi au halijoto, kimechukua nafasi na anapendekeza jinsi ya kukijaribu.",
    },
    {
      statement:
        "Eleza kwa nini mmea hutengeneza chakula na pia hupumua. Sema kwa nini mabadilishano ya gesi ya jani hubadilika.",
      evidence:
        "Mwanafunzi anasema kwamba upumuaji huendelea kila wakati katika kila seli hai, wakati usanisinuru hutokea tu kwenye mwanga, kwa hiyo katika giza jani huingiza oksijeni na kutoa kaboni dioksidi na kwenye mwanga mkali kinyume chake ni matokeo halisi.",
    },
  ],
  priorKnowledge: {
    ...BIOLOGY_PHOTOSYNTHESIS.priorKnowledge,
    check: [
      {
        id: "d1",
        question: "Enzaimu hufanya nini, na nini huitokea ikipata joto sana?",
        answer:
          "Huchochea mmenyuko kwa kushikilia kitu kinachoshughulikiwa katika mahali pa kazi. Ikizidi joto mahali pa kazi hubadilika umbo, kwa hiyo enzaimu hubadilika umbo na kasi hushuka.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question: "Kwa nini kasi ya mmenyuko ndani ya seli huacha kupanda pale enzaimu inapojazwa kabisa?",
        answer:
          "Kila mahali pa kazi pamejazwa, kwa hiyo kuongeza kitu kinachoshughulikiwa zaidi hakuwezi kuongeza kasi. Kitu kingine isipokuwa mkusanyiko wa kitu kinachoshughulikiwa kimekuwa kikwazo.",
        targets: ["enzymes"],
      },
    ],
  },
  introduction: {
    hook:
      "Kiazi hubaki katika kabati la giza kwa mwezi mmoja. Hutoa chipukizi jembamba na lenye rangi isiyokolea. Kiazi hicho hicho kwenye dirisha hutoa chipukizi kifupi na cha kijani. Kiazi kilikuwa na nishati ile ile iliyohifadhiwa mahali pote. Kabatini hakikuwa na mwanga.",
    why:
      "Usanisinuru hubadilisha nishati ya mwanga kuwa nishati ya kemikali katika glukosi. Kila kitu mmea unaojenga huanzia hapo. Kila mnyororo wa chakula pia huanzia hapo. Lakini mmea si bamba la jua linalofanya kazi kwenye mwanga tu. Pia hupumua, kila wakati, katika kila seli. Usawazishaji kati ya kasi hizo mbili unaelezea mabadilishano ya gesi ya jani. Huingiza gesi moja mchana na nyingine usiku.",
  },
  explanation: [
    {
      heading: "Mmenyuko, na mahali unapotokea",
      paragraphs: [
        "Usanisinuru huingiza kaboni dioksidi na maji. Hutumia nishati kutoka mwanga. Hutengeneza glukosi na kutoa oksijeni. Mlinganyo wa maneno unasema yote haya kwa mstari mmoja. Kaboni dioksidi pamoja na maji hutoa glukosi pamoja na oksijeni. Mlinganyo wa alama uliosawazishwa hutumia sita za kila moja. Kaboni dioksidi sita pamoja na maji sita hutoa glukosi moja na oksijeni sita. Mmenyuko hutokea ndani ya kloroplasti. Kloroplasti hushikilia klorofili. Klorofili ni rangi ya kijani inayofyonza mwanga. Seli ya mzizi haina kloroplasti. Kwa hiyo mzizi hauwezi kutengeneza sukari yake yenyewe. Mizizi hutegemea majani yaliyo juu yake.",
        "Glukosi si mafuta tu. Glukosi nyingine hutumika mara moja katika upumuaji. Nyingine hubadilishwa kuwa wanga na kuhifadhiwa. Wanga ndivyo mmea unavyohifadhi sukari kwa ajili ya usiku. Nyingine inakuwa selulosi kwa ajili ya kuta za seli. Nyingine huungana na nitrojeni kutengeneza asidi amino. Oksijeni hutoka kwenye mmea kama gesi. Oksijeni hutokana na kuvunja maji. Haitokani na kaboni dioksidi. Maelezo hayo huleta alama katika mtihani. Oksijeni hutoka kwenye jani kwa usambazaji. Mkusanyiko ndani ya jani ni mkubwa kuliko nje. Usambazaji hubeba oksijeni chini ya mteremko huo.",
      ],
    },
    {
      heading: "Kipengele cha polepole zaidi huamua kasi",
      paragraphs: [
        "Mwanga zaidi kawaida huongeza kasi ya usanisinuru. Kupanda hakuendelei milele. Kwenye grafu ya kasi dhidi ya ukali wa mwanga, mstari hupanda. Sehemu inayopanda inamaanisha mwanga ndio kikwazo. Mwanga unapatikana kwa upungufu mkubwa zaidi, kwa hiyo mwanga zaidi huongeza usanisinuru zaidi. Kisha mstari hutambaa. Kwenye sehemu tambarare, mwanga si kikwazo tena. Mkusanyiko wa kaboni dioksidi au halijoto imechukua nafasi. Kipengele kilicho katika upungufu mkubwa zaidi ndicho kinachozuia. Kipengele hicho peke yake kinaweza kuongeza kasi sasa. Enzaimu zinaonyesha mpangilio huo huo wa kujaa.",
        "Kaboni dioksidi hufanya kazi karibu vivyo hivyo kama mwanga. Ongeza mkusanyiko wa kaboni dioksidi na kasi hupanda. Kisha mstari hutanuka tena. Greenhouse huongeza kaboni dioksidi kwa sababu hiyo hasa. Halijoto hufanya kazi tofauti. Joto huharakisha athari za enzaimu ndani ya kloroplasti. Kwa muda kasi hupanda na halijoto. Baada ya kiwango bora enzaimu hubadilika umbo. Umbo lazo huharibiwa na huacha kufanya kazi. Kasi kisha hushuka sana, na mwanga hauwezi kuiokoa. Mmea wenye joto sana una tatizo kubwa kuliko mwanga hafifu.",
      ],
    },
    {
      heading: "Mimea pia hupumua, kila wakati",
      paragraphs: [
        "Upumuaji hutoa nishati kutoka glukosi. Hutokea katika kila seli hai. Hutokea gizani na kwenye mwanga. Usanisinuru unahitaji klorofili na mwanga. Kwa hiyo jani mchana huendesha michakato yote miwili kwa wakati mmoja. Usiku jani hupumua tu. Michakato yote miwili hutumia gesi mbili zilezile, kwa mwelekeo tofauti. Mwelekeo wa mabadilishano ya gesi unatokana na kasi hizo mbili. Gizani, oksijeni huingia na kaboni dioksidi hutoka. Kwenye mwanga mkali, usanisinuru kawaida huwa wa haraka zaidi. Kisha kaboni dioksidi huingia na oksijeni hutoka. Kwenye kiwango cha kusawazisha kasi hizo mbili ni sawa. Hakuna mabadilishano halisi ya gesi kabisa.",
      ],
    },
    {
      heading: "Jaribu dai, usilitaje tu",
      paragraphs: [
        "Pondweed ndani ya maji hutoa mapovu ya oksijeni. Sogeza taa mbali zaidi na mapovu machache hutoka. Panga kasi dhidi ya umbali na mstari hushuka. Mapovu ni kipimo cha kudhani cha kasi tu. Huhesabu bidhaa moja ya usanisinuru. Hesabu hiyo ina maana tu kama hakuna kingine kinachobadilika. Halijoto, kaboni dioksidi na afya ya mmea lazima vibaki visivyobadilika. Rudia kila hesabu, na uache mmea upumzike kati ya vipimo. Dai kuhusu kipengele kinachozuia ni dai kuhusu jaribio la haki. Badilisha kipengele kimoja, shikilia vingine, na tafuta wapi kasi inaacha kuitikia. Bila udhibiti huo, mabadiliko ya kasi yanaweza kuwa na sababu isiyo sahihi. Hii ni udhaifu wa kawaida zaidi katika majibu ya mtihani.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "biology.process",
      body:
        "C, H na O ni kaboni, hidrojeni na oksijeni, bila kipimo. Inaonyesha kwamba 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ hutumia mwanga kubadilisha kaboni dioksidi na maji kuwa glukosi na oksijeni.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "Nishati ya mwanga huendesha mshale. Ondoa mwanga na mchakato unasimama. Kila kitu kinachoitikia bado kipo.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "Seli za palisade ziko karibu na juu ya jani na zimejaa kloroplasti. Inaonyesha kwamba umbo hili huzikamata mwanga mwingi kwanza kabla mwanga haujafika kwenye tabaka za chini.",
      notation: "palisade mesophyll: kloroplasti nyingi, tabaka la juu",
      caption:
        "Muundo unatumikia kazi. Kloroplasti zikiwa chini zingekamata mwanga mdogo sana. Kujenga jani kungegharimu kiasi kile kile.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Stoma ziko upande wa chini wa jani na nafasi za hewa ziko kati ya seli za spongy. Inaonyesha kwamba hii hutoa njia fupi yenye unyevu kwa usambazaji wa gesi.",
      notation: "stoma + nafasi ya hewa: njia fupi ya usambazaji, eneo kubwa la uso",
      caption:
        "Usambazaji unahitaji mteremko na njia fupi. Muundo wa jani hutoa vyote viwili. Jani zito na kavu lingefanya usanisinuru hafifu, hata kwenye jua kamili.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "Pondweed iko sentimita 10, 20, 30 na 40 kutoka kwa taa, na mapovu ya oksijeni huhesabiwa kwa dakika moja kwa kila umbali. Inaonyesha kwamba kasi ya usanisinuru hupimwa kwa idadi ya mapovu kwa dakika wakati halijoto na kaboni dioksidi vinadhibitiwa.",
      notation: "umbali 10, 20, 30, 40 cm · mapovu kwa dakika yanarekodiwa · vipengele vingine vinadhibitiwa",
      caption:
        "Hesabu ya mapovu huwakilisha kasi. Vipengele vilivyodhibitiwa ndivyo vinavyokuwezesha kulaumu umbali. Bila hivyo, joto au kaboni dioksidi inaweza kuwa sababu.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Mwanafunzi anapima kasi ya usanisinuru wa pondweed. Ukali wa mwanga unaongezeka. Kasi inapanda, kisha inatambaa. Eleza kinachotokea katika kila sehemu ya grafu. Sema jinsi mwanafunzi anavyoweza kujaribu maelezo hayo.",
      steps: [
        {
          move:
            "Kwenye sehemu inayopanda, taja mwanga kama kipengele kinachozuia. Mwanga zaidi hutoa kasi zaidi.",
          why:
            "Kipengele kinazuia wakati kubadilisha kinabadilisha kasi. Kupanda ni ushahidi wa moja kwa moja. Mwanga unapatikana kwa upungufu mkubwa zaidi katika sehemu hizo.",
        },
        {
          move:
            "Kwenye sehemu tambarare, mwanga si kikwazo tena. Kipengele kingine kimechukua nafasi. Kaboni dioksidi au halijoto ndicho kinachowezekana zaidi.",
          why:
            "Kasi imeacha kuitikia mabadiliko uliyofanya. Hilo hutokea tu wakati kipengele kingine kimekuwa kizuizi kikuu.",
        },
        {
          move:
            "Jaribu. Endesha jaribio tena na kaboni dioksidi zaidi. Shikilia mwanga, halijoto na mmea vilevile. Uone kama sehemu tambarare inapanda.",
          why:
            "Dai ni kwamba kaboni dioksidi ndiyo inazuia kasi sasa. Jaribio la haki hubadilisha kipengele hicho tu. Kama sehemu tambarare inapanda, dai linashikilia. Kama haipandi, halijoto ndiyo jibu bora.",
        },
      ],
      answer:
        "Mwanga huzuia sehemu inayopanda. Kaboni dioksidi au halijoto huzuia sehemu tambarare. Ongeza kaboni dioksidi na shikilia kila kitu kingine. Kama ndicho kipengele kinachozuia, sehemu tambarare inapanda.",
    },
    {
      id: "w2",
      prompt:
        "Jani limefungwa katika chumba kinachopitisha mwanga. Kwenye mwanga mkali mkusanyiko wa kaboni dioksidi katika chumba hushuka; gizani hupanda. Eleza uchunguzi wote mbili ukitumia michakato miwili inayotokea kwenye jani.",
      steps: [
        {
          move:
            "Usanisinuru huchukua kaboni dioksidi ndani. Upumuaji huitoa nje. Vyote viwili vinatokea kwenye jani.",
          why:
            "Mchakato mmoja peke yake hauwezi kuelezea uchunguzi. Vyote viwili vipo kila wakati. Mwanga hubadilisha kasi ya usanisinuru.",
        },
        {
          move:
            "Kwenye mwanga mkali, usanisinuru ni wa haraka kuliko upumuaji. Matokeo halisi ni kaboni dioksidi kuingia.",
          why:
            "Mabadilishano halisi ni tofauti kati ya kasi mbili. Si swichi. Usanisinuru hutumia kaboni dioksidi haraka kuliko upumuaji unavyoizalisha.",
        },
        {
          move:
            "Gizani, usanisinuru umesimama. Upumuaji unaendelea. Matokeo halisi ni kaboni dioksidi kutoka nje.",
          why:
            "Upumuaji hauhitaji mwanga. Usanisinuru ukiwa sifuri, upumuaji peke yake husogeza kaboni dioksidi. Huiachia.",
        },
      ],
      answer:
        "Kwenye mwanga, usanisinuru unazidi upumuaji. Jani huchukua kaboni dioksidi. Gizani, usanisinuru unasimama na upumuaji unaendelea. Jani hutoa kaboni dioksidi.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Mimea hufanya usanisinuru badala ya kupumua, kwa hiyo huchukua kaboni dioksidi tu.",
      whyItFails:
        "Upumuaji hutokea katika kila seli hai, kila wakati. Hilo linajumuisha mimea, na linajumuisha mchana. Upumuaji ni mfululizo wa athari zilizodhibitiwa, kwa hatua. Usanisinuru ni mchakato wa ziada. Hauchukui nafasi ya upumuaji. Bila upumuaji, mmea hauwezi kutoa nishati iliyo katika glukosi iliyotengenezwa tu.",
      correction:
        "Vyote viwili vinaendelea mchana. Upumuaji peke yake unaendelea usiku. Unachopima ni matokeo halisi ya kasi hizo mbili. Ndiyo sababu mwelekeo unaweza kubadilika.",
      contrast: {
        wrong: "mimea huchukua kaboni dioksidi na kutoa oksijeni, kwa ufupi",
        right: "mimea hupumua kila wakati na hufanya usanisinuru kwenye mwanga; mabadilishano halisi ya gesi hutegemea kasi ipi ni kubwa",
      },
    },
    {
      id: "m2",
      belief: "Sehemu tambarare ya grafu ya ukali wa mwanga inamaanisha usanisinuru umesimama.",
      whyItFails:
        "Sehemu tambarare ni kasi iliyoacha kupanda. Si kasi ya sifuri. Usanisinuru bado hutokea kwenye sehemu tambarare. Mara nyingi ni wa haraka zaidi hapo kuliko mahali pengine popote mbeleni. Kilichosimama ni kuitikia mwanga.",
      correction:
        "Soma sehemu tambarare kama mabadiliko ya kipengele kinachozuia. Kitu kingine kinaamua kasi sasa. Mwanga zaidi hautasaidia.",
      contrast: {
        wrong: "kasi ni sifuri, kwa hiyo usanisinuru umesimama",
        right: "kasi ni ya mara kwa mara na kubwa, kwa hiyo kipengele kingine kimekuwa kikwazo",
      },
    },
    {
      id: "m3",
      belief: "Mmea hupata chakula chake kutoka udongo.",
      whyItFails:
        "Udongo hutoa maji na madini. Hautoi nishati. Sehemu kubwa ya masi ya mti hutoka kwa kaboni dioksidi iliyo hewani. Usanisinuru hushikilia kaboni hiyo ndani ya glukosi. Mmea ulio ndani ya maji, hewa na mwanga unaweza kukua. Mmea ulio kwenye udongo bila mwanga hauwezi.",
      correction:
        "Tenganisha malighafi na nishati. Mizizi huchukua maji na madini. Mwanga na hewa hutoa nishati na kaboni. Glukosi ni chakula cha mmea, na mmea hujitengenezea.",
      contrast: {
        wrong: "mmea hula virutubisho kutoka udongo",
        right: "mmea hutengeneza glukosi kutoka kaboni dioksidi na maji kwa kutumia mwanga, na huchukua madini kutoka udongo",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Greenhouse inawekwa katika joto na mwanga wa kutosha, lakini mimea bado hukua polepole. Pendekeza mabadiliko moja yanayoweza kuongeza kasi ya usanisinuru. Eleza sababu yako.",
      hint: "Joto na mwanga wa kutosha inamaanisha vipengele viwili tayari vinapatikana. Kitu kinachoitikia kipi hakijatajwa?",
      answer:
        "Ongeza mkusanyiko wa kaboni dioksidi, kwa mfano kwa kutumia kichoma cha parafini au mfumo wa kuongeza CO₂, kwa sababu mwanga na halijoto tayari vinatosha hivyo kaboni dioksidi ndicho kingekuwa kikwazo kinachowezekana.",
      feedback: {
        correct:
          "Ulitambua kipengele ambacho hakikuwa kimetolewa na ukatumia wazo la kipengele kinachozuia kuhalalisha mabadiliko.",
        incorrect:
          "Kuongeza mwanga au joto zaidi hakutaidia kama hivyo tayari vinatosha. Tafuta kitu kinachoitikia au hali ambayo maelekezo hayajaitaja.",
      },
    },
    {
      id: "p2",
      prompt:
        "Majani yote mawili yana ukubwa sawa. Jani lenye sehemu nyeupe lina ukingo mweupe. Eleza kwa nini linafanya usanisinuru kidogo kuliko jani la kijani kote.",
      hint: "Sehemu nyeupe haina nini, na kitu hicho ni kwa ajili ya nini?",
      answer:
        "Sehemu nyeupe hazina klorofili, kwa hiyo haziwezi kufyonza nishati ya mwanga na haziwezi kufanya usanisinuru, ikiacha eneo dogo linalofaa kwa ukubwa ule wa jani.",
      feedback: {
        correct:
          "Ulihusisha rangi iliyokosekana na kazi iliyokosekana, ambayo ni hoja ya muundo-hadi-kazi ambayo mada hii inahitaji.",
        incorrect:
          "Jani halina upungufu wa maji au kaboni dioksidi. Chunguza sehemu nyeupe haina nini.",
      },
    },
    {
      id: "p3",
      prompt:
        "Jani kwenye mwanga mkali linapatikana na mkusanyiko mkubwa wa oksijeni ndani kuliko nje. Eleza kwa nini oksijeni hutoka kwenye jani.",
      hint: "Usambazaji husogeza chembe kutoka mahali penye nyingi hadi penye chache.",
      answer:
        "Usanisinuru unazalisha oksijeni haraka kuliko upumuaji unavyoitumia, kwa hiyo mkusanyiko ndani ya jani ni mkubwa kuliko nje na oksijeni inasambaa nje chini ya mteremko.",
      feedback: {
        correct:
          "Uliunganisha kasi hizo mbili na mwelekeo wa usambazaji, ambao ni maelezo kamili.",
        incorrect:
          "Jani halisukumi oksijeni nje. Taja mchakato unaoisogeza na mteremko unaoiongoza.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini mabadilishano halisi ya gesi ya jani hubadilika kati ya mchana na usiku.",
      modelAnswer:
        "Upumuaji hutokea mfululizo katika seli zote hai na hutoa kaboni dioksidi wakati huchukua oksijeni. Usanisinuru hutokea tu kwenye mwanga, na huchukua kaboni dioksidi wakati hutoa oksijeni. Mchana usanisinuru kawaida huwa wa haraka kuliko upumuaji, kwa hiyo mabadilishano halisi ni kuchukua kaboni dioksidi na kutoa oksijeni. Usiku usanisinuru unasimama wakati upumuaji unaendelea, kwa hiyo mabadilishano halisi yanabadilika mwelekeo.",
      marking: [
        "Anasema kwamba upumuaji hutokea kila wakati na usanisinuru kwenye mwanga tu.",
        "Anasema mielekeo ya gesi kwa kila mchakato kwa usahihi.",
        "Anaeleza mabadilishano halisi kama tofauti kati ya kasi mbili badala ya swichi kati ya michakato.",
        "Anatumia hoja hiyo kwa hali ya mchana na usiku.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anadai kwamba mmea uliowekwa katika chombo kilichofungwa chenye mwanga hatimaye utaacha kufanya usanisinuru kwa sababu utatumia kaboni dioksidi yote. Eleza kitakachotokea kweli. Sema kwa nini dai ni sahihi kwa sehemu tu.",
      modelAnswer:
        "Usanisinuru utapungua kadri mkusanyiko wa kaboni dioksidi unavyoshuka, kwa sababu kaboni dioksidi inakuwa kipengele kinachozuia. Mmea pia hupumua na hutoa kaboni dioksidi, kwa hiyo mkusanyiko mdogo hubaki katika chombo kilichofungwa. Usanisinuru kisha unaendelea kwa kasi sawa na upumuaji, ambayo ni kiwango cha kusawazisha, na hakuna mabadilishano halisi ya kaboni dioksidi au oksijeni. Dai ni sahihi kwamba kaboni dioksidi inakuwa kikwazo, lakini si sahihi kwamba usanisinuru unasimama kabisa.",
      marking: [
        "Anatambua kaboni dioksidi kama kipengele kinachokuwa kikwazo.",
        "Anasema kwamba upumuaji unaendelea na hutoa kaboni dioksidi.",
        "Anahitimisha kwamba kasi hushuka hadi kiwango cha chini badala ya kusimama ghafla.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Kamilisha muhtasari wa usanisinuru. Kila pengo hukadiriwa kama jibu moja kamili, na benki ya maneno ina maneno mengi kuliko mapengo.",
      modelAnswer:
        "Kaboni dioksidi huingia kupitia stoma na maji hufika kupitia xilemu. Katika kloroplasti, klorofili hufyonza nishati ya mwanga. Bidhaa ni glukosi, ambayo mmea hutumia kwa upumuaji au huihifadhi kama wanga, na oksijeni, ambayo hutoka kwenye jani kwa usambazaji.",
      marking: [
        "Anataja kaboni dioksidi kama gesi inayochukuliwa ndani.",
        "Anataja maji kama kitu kingine kinachoitikia.",
        "Anataja kloroplasti kama oganeli.",
        "Anataja glukosi kama bidhaa ya kabohaidreti.",
        "Anataja oksijeni kama gesi inayotolewa.",
      ],
      gaps: {
        template:
          "Usanisinuru huchukua [[g1]] kutoka hewani na [[g2]] kutoka udongo. Hutokea katika [[g3]], ambapo klorofili hufyonza mwanga. Mmea hutengeneza [[g4]] na kutoa [[g5]].",
        wordBank: ["kaboni dioksidi", "maji", "kloroplasti", "glukosi", "oksijeni", "nitrojeni", "mitochondria"],
        gaps: [
          { id: "g1", label: "Gesi inayochukuliwa kutoka hewani", accepted: ["kaboni dioksidi", "carbon dioxide", "CO2", "carbon dioxide gas"] },
          { id: "g2", label: "Kitu kinachoitikia kutoka udongo", accepted: ["maji", "water", "H2O"] },
          { id: "g3", label: "Oganeli ambapo usanisinuru hutokea", accepted: ["kloroplasti", "chloroplast", "chloroplasts"] },
          { id: "g4", label: "Bidhaa ya kabohaidreti", accepted: ["glukosi", "sukari", "glucose", "sugar"] },
          { id: "g5", label: "Gesi inayotolewa", accepted: ["oksijeni", "oxygen", "O2", "oxygen gas"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Linganisha kila muundo au maada na kazi inayoifanya katika usanisinuru.",
      modelAnswer:
        "Klorofili hufyonza nishati ya mwanga; stoma huruhusu kaboni dioksidi kuingia; kloroplasti ni oganeli inayoshikilia klorofili; xilemu husafirisha maji hadi kwenye jani; na glukosi ni bidhaa ya kabohaidreti inayotumika kwa upumuaji au kuhifadhiwa kama wanga.",
      marking: [
        "Analinganisha klorofili na kufyonza mwanga.",
        "Analinganisha stoma na mabadilishano ya gesi.",
        "Analinganisha kloroplasti na mahali pa usanisinuru.",
        "Analinganisha xilemu na usafirishaji wa maji.",
        "Analinganisha glukosi na bidhaa ya kabohaidreti.",
      ],
      matching: {
        leftHeading: "Muundo au maada",
        rightHeading: "Kazi katika usanisinuru",
        left: [
          { id: "m1", text: "Klorofili" },
          { id: "m2", text: "Stoma" },
          { id: "m3", text: "Kloroplasti" },
          { id: "m4", text: "Xilemu" },
          { id: "m5", text: "Glukosi" },
        ],
        right: [
          { id: "r1", text: "Hufyonza nishati ya mwanga" },
          { id: "r2", text: "Huruhusu kaboni dioksidi kuingia kwenye jani" },
          { id: "r3", text: "Oganeli ambapo usanisinuru hutokea" },
          { id: "r4", text: "Husafirisha maji hadi kwenye jani" },
          { id: "r5", text: "Bidhaa ya kabohaidreti inayotumika kwa upumuaji au kuhifadhiwa kama wanga" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Grafu ya kasi dhidi ya ukali wa mwanga inapanda kwa kasi kwenye mwanga hafifu na kisha inakuwa tambarare kwenye 12 mm³ za oksijeni kwa dakika juu ya vitengo 20 vya mwanga visivyo maalum. Taja kipengele kinachozuia kasi juu ya vitengo 20. Eleza kwa nini mwanga zaidi hauongezi kasi.",
      modelAnswer:
        "Juu ya vitengo 20, mwanga si kipengele kinachozuia tena; sehemu tambarare imewekwa na kipengele kingine kama mkusanyiko wa kaboni dioksidi au halijoto. Athari za kukamata mwanga tayari zinatoa kiasi ambacho athari zinazotumia bidhaa zake zinaweza kushughulikia, kwa hiyo mwanga wa ziada hauwezi kuongeza kasi ya jumla. Grafu husomwa kwa kuangalia sehemu tambarare: kigeu kilicho kwenye mhimili wa mlalo kimeacha kuwa kizuizi.",
      marking: [
        "Anasoma sehemu tambarare kama mwanga usiozuia kasi tena.",
        "Anataja kipengele kingine kinachozuia, kama mkusanyiko wa kaboni dioksidi au halijoto.",
        "Anaeleza kwamba kipengele kingine kimejaa kabisa au kinapatikana kwa upungufu, kwa hiyo mwanga zaidi hauwezi kuongeza kasi.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Ziwa limekuwa na ukungu kwa sababu ya ukuaji wa mwani karibu na uso. Mimea inayoishi chini ya ziwa, mita kadhaa chini, inakufa. Tumia vipengele vinavyozuia kueleza kwa nini mimea inakufa. Pendekeza kwa nini kuongeza virutubisho kunaweza kufanya hali iwe mbaya zaidi.",
      whyItTransfers:
        "Mazingira ni ikolojia badala ya jani, na mnyororo wa sababu unapita kwenye kupenya kwa mwanga, usanisinuru chini ya ziwa na ushindani usoni. Mwanafunzi lazima atumie hoja hiyo hiyo ya kipengele kinachozuia bila grafu au mchoro ulioandikwa.",
      answer:
        "Mwani hufyonza mwanga karibu na uso, kwa hiyo mwanga mdogo unafika chini na mwanga unakuwa kipengele kinachozuia kwa mimea iliyo ndani ya maji, ambayo hufanya usanisinuru polepole mno kuishi. Kuongeza virutubisho hulisha mwani zaidi, hufanya maji kuwa na ukungu zaidi na kupunguza kupenya kwa mwanga hata zaidi.",
      marking: [
        "Anatambua mwanga kama kipengele kinachozuia kwa mimea iliyo ndani ya maji.",
        "Anahusisha mwanga mdogo na kasi ndogo ya usanisinuru na kifo cha mimea.",
        "Anaeleza kwamba virutubisho vya ziada huongeza ukuaji wa mwani na kupunguza zaidi kupenya kwa mwanga.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Taja vinavyoitikia na bidhaa za usanisinuru na oganeli ambapo hutokea.",
      answer:
        "Vinavyoitikia kaboni dioksidi na maji; bidhaa glukosi na oksijeni; katika kloroplasti.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Kwa nini kuongeza halijoto ya mmea unaofanya usanisinuru huongeza kasi hadi kiwango fulani na kisha kuipunguza sana?",
      answer:
        "Hali za joto zaidi huongeza kasi ya athari zinazodhibitiwa na enzaimu hadi kiwango bora; baada ya hapo enzaimu hubadilika umbo na kasi hushuka.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Mmea unawekwa gizani kwa siku mbili. Eleza kwa nini majani yake bado hutoa kaboni dioksidi.",
      answer:
        "Upumuaji unaendelea katika seli zote hai bila kujali mwanga, ukitoa kaboni dioksidi, wakati usanisinuru umesimama.",
      when: "month-later",
    },
  ],
  summary: [
    "Usanisinuru hutumia nishati ya mwanga. Hutengeneza glukosi kutoka kaboni dioksidi na maji katika kloroplasti.",
    "Kipengele cha polepole zaidi huamua kasi. Sehemu tambarare inamaanisha kipengele kingine kinazuia.",
    "Mimea hupumua kila wakati. Mabadilishano ya gesi ni matokeo halisi ya kasi mbili.",
    "Muundo unatumikia kazi. Kloroplasti, stoma na nafasi za hewa hufanya mchakato kuwa na ufanisi.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Mchoro wa mchakato unaelezwa kama orodha ya hatua kwa mpangilio na kichocheo cha kila hatua kikitajwa, na grafu inatolewa kama jedwali la thamani pamoja na maelezo yake.",
    },
    {
      need: "colour-vision",
      alternative:
        "Hali ya mwanga na giza kwenye grafu hutofautishwa kwa aina ya mstari na maandishi, si kwa rangi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Michakato miwili imeandikwa kama ulinganishaji wa safu mbili ili hali ya mchana na usiku isomwe kwa upana badala ya kutafutwa katika maandishi.",
    },
    {
      need: "low-vision",
      alternative:
        "Michoro yote inaweza kukuzwa, na kila lebo inapatikana kama maandishi kwa ukubwa sawa na maandishi ya kawaida.",
    },
  ],
  provenance: [
    {
      ...BIOLOGY_PHOTOSYNTHESIS.provenance[0],
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      note:
        "Maelezo, mifano, mazoezi na tathmini zote katika somo hili ni asilia za OpenMind.",
    },
    {
      ...BIOLOGY_PHOTOSYNTHESIS.provenance[1],
      attribution:
        "Wigo umeorodheshwa dhidi ya maudhui rasmi ya GCSE biolojia kwa bioenergetics.",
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
