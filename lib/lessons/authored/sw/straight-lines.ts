import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Swahili translation of the authored straight-lines lesson.
// Awaiting review by a native Swahili-speaking teacher.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, aljebra na grafu: grafu za mistari iliyonyooka, mteremko (gradient), kikato (intercept), milinganyo ya mistari, mistari sambamba na ya kona ya mraba (perpendicular), na viwango vya mabadiliko",
    level: "Hatua muhimu 3 hadi GCSE",
    note:
      "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa. Maelezo yote, mifano, mazoezi, tathmini na kulinganisha kwa gharama ni ya asili. Hakuna maandishi ya muhtasari au swali la mtihani yanayonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Tafuta mteremko wa mstari kutoka mlinganyo wake au kutoka pointi mbili. Sema mteremko hupima nini.",
      evidence:
        "Mwanafunzi hupata mteremko kupitia (2, 5) na (6, 13) kama 2, huonyesha mgawanyo wa mabadiliko ya y kwa mabadiliko ya x, na husema kwamba y huongezeka vitengo viwili kwa kila kitengo kimoja kwa mlalo.",
    },
    {
      statement:
        "Taja mteremko na kikato cha y katika y = mx + c. Weka kikato cha y mbali na kikato cha x.",
      evidence:
        "Kwa y = 3x − 4 mwanafunzi husema kwamba mteremko ni 3 na mstari huvuka shoka la wima kwenye −4, na hutatua 3x − 4 = 0 kupata kwamba huvuka shoka la mlalo kwenye 4/3.",
    },
    {
      statement:
        "Tafuta mlinganyo wa mstari ulionyooka kupitia pointi mbili. Utafute kutoka pointi moja na mteremko uliotolewa.",
      evidence:
        "Mwanafunzi hupata mlinganyo kupitia (1, 3) na (4, 9) kama y = 2x + 1, na hukagua kwamba pointi zote mbili zinakidhi mlinganyo.",
    },
    {
      statement:
        "Tambua mteremko wa mistari sambamba na ya kona ya mraba (perpendicular). Itumie kutatua tatizo rahisi la jiometri au kielelezo.",
      evidence:
        "Mwanafunzi husema kwamba mstari wa kona ya mraba kwa y = 2x + 1 una mteremko −1/2, na hutumia milinganyo miwili ya gharama kupata wapi mpango mmoja unakuwa nafuu.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "Pointi (4, −2) inamaanisha nini kwenye gridi ya ratibu?",
        answer:
          "Iko vitengo vinne kulia ya kipenyo cha shoka. Iko vitengo viwili chini. Ratibu ya kwanza ni ya mlalo. Ya pili ni ya juu na chini. Ileya hasi huweka pointi chini ya shoka la mlalo.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Tatua 3x − 5 = 10. Onyesha kila operesheni ya kinyume.",
        answer:
          "Jumlisha 5 kwa pande zote mbili. Kisha 3x = 15. Gawanya pande zote mbili kwa 3. Kisha x = 5. Kila hatua huweka pande mbili sawa.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "Shoka la x linatofautianaje na shoka la y?",
        answer:
          "Shoka la x ni mstari wa namba uliolala. Kila pointi juu yake ina y = 0. Shoka la y ni mstari wa namba uliosimama. Kila pointi juu yake ina x = 0. Pointi kwenye shoka la x ina ratibu ya y ya sifuri. Pointi kwenye shoka la y ina ratibu ya x ya sifuri.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "Teksi hutoza £3 kuanza na £2 kwa kila kilomita. Nauli ya kilomita d ni 3 + 2d. Kilomita moja hugharimu £5. Mbili hugharimu £7. Tatu hugharimu £9. Pointi hizo ziko kwenye mstari ulionyooka. £3 ni mahali mstari unaanza kwa d = 0. £2 ni kiasi unachopanda kwa kila kilomita ya ziada. Kila mlinganyo wa mstari ulionyooka hubeba ukweli huu miwili. Hali hiyo si lazima iwe teksi.",
    why:
      "Grafu ni rekodi fupi ya uhusiano. Mlinganyo ni kanuni iliyoitengeneza. Mwanafunzi anayepanga pointi tu anaweza kueleza mstari. Mwanafunzi huyo hawezi kusema kwa nini mstari unavuka hapo. Hawezi kusema wapi mistari miwili inakutana. Weka mteremko na kikato mbali. Basi mstari una visu vya kudhibiti viwili. Kimoja hubadilisha ukali. Kingine huinua au hushusha mstari bila kuupinda. Tumia mgawanyo huo kulinganisha kiwango. Utumie kuiga gharama. Utumie kusoma grafu katika sayansi.",
  },

  explanation: [
    {
      heading: "Mteremko ni kiwango, si mwinamo unaokadiriwa kwa macho",
      paragraphs: [
        "Mteremko hupima jinsi mstari unavyopanda kwa kasi. Ni mabadiliko ya y yaliyogawanywa kwa mabadiliko ya x. Watu pia huiita kupanda juu ya kwenda mbele. Chukua pointi (2, 5) na (6, 13). Mabadiliko ya y ni 13 − 5 = 8. Mabadiliko ya x ni 6 − 2 = 4. Kwa hiyo mteremko ni 8 ÷ 4 = 2. Mstari hupanda vitengo viwili kwa kila kitengo kimoja kulia.",
        "Mpangilio wa kutoa unajalisha. Chukua pointi ya kwanza kwanza kwenye tofauti zote mbili. Basi jibu linalingana na lile la kuchukua pointi ya pili kwanza. Badilisha tofauti moja tu na ishara inabadilika. Mstari unaoshuka kushoto-kulia una mteremko hasi. Mstari uliolala una mteremko wa sifuri. Mwendo wa mlalo wa mstari wa wima ni sifuri. Kwa hiyo mteremko wake hauwezi kuandikwa. Mstari wa wima si kazi ya x. Hauwezi kuandika kama y = mx + c.",
        "Mteremko ni kiwango, kwa hiyo vipimo vyake vinatoka kwenye shoka. Grafu ya umbali-muda ina mita kwenye shoka moja na sekunde kwenye lingine. Mteremko wake uko kwa mita kwa sekunde. Grafu ya gharama-kiasi ina mteremko wa pauni kwa kipengele. Mteremko bila vipimo vyake huficha kile mstari unadai kuhusu hali halisi.",
      ],
    },
    {
      heading: "Kikato husema mstari unaanza wapi, si unavuka shoka lingine wapi",
      paragraphs: [
        "Weka x = 0 katika y = mx + c. Thamani unayopata ni c. Kwa hiyo mstari huvuka shoka la wima kwenye (0, c). Chukua y = 3x − 4. Mstari huvuka shoka la wima kwenye −4. Kuvuka lingine ni swali tofauti. Ni mahali y = 0. Tatua 3x − 4 = 0 na unapata x = 4/3. Vikato viwili mara nyingi ni namba tofauti. Kuita vyote viwili c ni chanzo cha kosa la kuaminika.",
        "Thamani m ni mteremko. Ni namba iliyo mbele ya x. Jumlisha 1 kwa x na y hubadilika kwa m. m chanya hufanya mstari upande. m hasi hufanya ushuke. Badilisha c na mstari wote husogea juu au chini. Ukali wake haubadiliki. Badilisha m na mstari hupinda kuhusu kikato chake. Mistari miwili yenye m sawa na c tofauti ni sambamba. Hupanda kwa kiwango kile kile na hazikutani kamwe. Ikiwa m na c ni sawa, milinganyo miwili hueleza mstari mmoja. Basi kila pointi inashirikiwa. Jozi hiyo inalingana, si sambamba.",
        "Mstari uliolala una mlinganyo y = c. Hiyo ni sawa na y = 0x + c. Mteremko wake ni sifuri, kwa sababu y haibadiliki. Mstari uliosimama una mlinganyo x = a. Hauna mteremko kwa maana ya y = mx + c. Mwinamo wake haujafafanuliwa, si usio na kikomo. Weka hali hizi mbili maalum mbali. Kisha huta tumia fomula mahali isipofanya kazi.",
      ],
    },
    {
      heading: "Pointi mbili huweka mstari, na pointi moja pamoja na mteremko pia",
      paragraphs: [
        "Tafuta mteremko kwanza. Kisha uiweke katika y = mx + c pamoja na pointi yoyote. Kuweka pointi ndani ni kubadilisha namba. Chukua (1, 3) na (4, 9). Mteremko ni (9 − 3) ÷ (4 − 1) = 2. Weka x = 1 na y = 3 katika y = 2x + c. Basi 3 = 2 + c, kwa hiyo c = 1. Mlinganyo ni y = 2x + 1. Kagua pointi nyingine: 2 × 4 + 1 = 9.",
        "Wakati mwingine unajua pointi moja na mteremko. Basi kikato tu hakijulikani. Chukua mstari wenye mteremko −3 kupitia (2, 7). Unakidhi 7 = −3 × 2 + c. Kwa hiyo c = 13 na mlinganyo ni y = −3x + 13. Pointi yoyote hufanya kazi vivyo hivyo. Ikiwa pointi mbili zinatoa thamani mbili tofauti za c, mteremko si sahihi.",
        "Mistari sambamba hushirikiana mteremko. Hupanda kwa kiwango kile kile. Mistari ya kona ya mraba (perpendicular) ina mteremko ambao ukizidishana hutoa −1. Kwa hiyo mstari wa kona ya mraba kwa y = 2x + 1 una mteremko −1/2. Ileya hasi hubadilisha kupanda kuwa kushuka. Kinyume (reciprocal) hubadilisha pembe kwa pembe ya mraba. Mstari haubadiliki tu kuwa mdogo wa mteremko. Hii ni kweli kuhusu jiometri. Si kanuni ya kukariri peke yake.",
      ],
    },
    {
      heading: "Grafu ni kulinganisha unayoweza kusoma",
      paragraphs: [
        "Unaweza kulinganisha mistari miwili kwa milinganyo yake. Mpango mmoja ni 5 + 0.2d. Mwingine ni 2 + 0.5d. Wa kwanza hugharimu zaidi kuanza na kidogo kwa kila kilomita. Viweke sawa: 5 + 0.2d = 2 + 0.5d. Kisha 3 = 0.3d na d = 10. Kwa kilomita 10 mipango yote miwili inagharimu sawa. Chini ya kilomita 10 wa pili ni nafuu. Juu ya kilomita 10 wa kwanza ni nafuu. Pointi ya makutano hujibu swali halisi. Si ratibu tu.",
        "Unasoma grafu za sayansi vivyo hivyo. Kwenye grafu ya umbali-muda mteremko ni kasi. Sehemu iliyolala inamaanisha kitu kimesimama. Kwenye grafu ya kasi-muda mteremko ni kuongeza kasi. Eneo chini yake ni uhamisho. Mlinganyo wa mstari ulionyooka huunganisha picha na kiasi. Kwa hiyo soma mteremko na kikato pamoja na vipimo na maana yake.",
        "Grafu inaweza kupotosha usiposoma shoka. Mstari unaoonekana mkali unaweza kuwa na mteremko mdogo. Hilo hutokea kipimo cha wima kikiwa kimebanwa. Mstari unaoonekana tulivu unaweza kuwa na mteremko mkubwa. Hilo hutokea kipimo cha mlalo kikinyooshwa. Namba kwenye shoka ni sehemu ya ushahidi. Mlinganyo hautegemei mchoro. Kwa hiyo amini mlinganyo wakati hizo mbili zinapotofautiana.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x ni mwendo wa mlalo, bila kipimo; y ni urefu, bila kipimo; mlinganyo y = 2x + 1 una mteremko 2 na kikato 1. Inasema kwamba mstari hupanda 2 kwa kila 1 na kuvuka y kwenye (0, 1).",
      notation: "y = 2x + 1   ·   mteremko 2   ·   kikato cha y 1   ·   kupitia (0, 1)",
      caption:
        "Mstari hupanda vitengo viwili kwa kila kitengo kimoja kwa mlalo. Huvuka shoka la wima kwenye 1. Tafuta kuvuka lingine tofauti. Tatua 2x + 1 = 0 na x = −1/2.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "Pembetatu ya kupanda na kwenda mbele inaonyesha mabadiliko ya y juu ya mabadiliko ya x kati ya pointi (1, 3) na (4, 9). Inasema kwamba kupanda 6 na kwenda mbele 3 hutoa mteremko 6 ÷ 3 = 2.",
      notation: "pointi (1, 3) na (4, 9)   ·   kupanda 6   ·   kwenda mbele 3   ·   mteremko 6 ÷ 3 = 2",
      caption:
        "Pembetatu haibadilishi mstari. Hufanya mgawanyo uonekane kwa urahisi. Sita juu ya tatu ni mteremko sawa na mbili juu ya moja.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x ni mwendo wa mlalo, bila kipimo; y ni urefu, bila kipimo. Inaonyesha kwamba mteremko wa kona ya mraba ni −1/2 kwa sababu 2 × (−1/2) = −1.",
      notation: "y = 2x + 1   ·   mteremko wa kona ya mraba = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "Mteremko wa mstari wa kona ya mraba ni kinyume cha mteremko wa kwanza, na ishara yake hubadilika. Kwa mteremko 2, jibu ni −1/2 kwa sababu 2 × (−1/2) = −1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "d ni umbali kwa km. Inasema kwamba 5 + 0.2d = 2 + 0.5d inatoa 3 = 0.3d, kwa hiyo d = 10 km.",
      notation: "5 + 0.2d = 2 + 0.5d   →   3 = 0.3d   →   d = 10",
      caption:
        "Kwa kilomita 10 mipango yote miwili hutoza sawa. Kila mlinganyo ni dai kuhusu gharama. Makutano ni umbali ambapo madai mawili yanakubaliana.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Tafuta mlinganyo wa mstari ulionyooka kupitia (1, 3) na (4, 9).",
      steps: [
        {
          move: "Tafuta mteremko. Kisha (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "Mteremko ni mabadiliko ya y yaliyogawanywa kwa mabadiliko ya x. Tumia pointi kwa mpangilio ule ule kwenye tofauti zote mbili.",
        },
        {
          move: "Weka mteremko na pointi moja katika y = 2x + c. Chukua (1, 3): 3 = 2 × 1 + c, kwa hiyo c = 1.",
          why:
            "Pointi iko kwenye mstari, kwa hiyo ratibu zake lazima zilingane na mlinganyo. Ziweke ndani na kikato tu hakijulikani.",
        },
        {
          move: "Andika y = 2x + 1. Kagua pointi nyingine: 2 × 4 + 1 = 9.",
          why:
            "Hukutumia pointi ya pili kupata c. Kwa hiyo ni ukaguzi huru kwamba mlinganyo unalingana na mstari ule ule.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "Kwa mstari y = −3x + 12, taja mteremko na vikato vyote viwili. Sema mahali mstari huvuka kila shoka.",
      steps: [
        {
          move: "Soma mteremko kutoka namba iliyo mbele ya x. Mteremko ni −3.",
          why:
            "Katika y = mx + c namba inayozidisha x ni mteremko. Ileya hasi inahesabiwa. Inamaanisha mstari hushuka kutoka kushoto kwenda kulia.",
        },
        {
          move: "Kikato cha y ni 12. Kwa hiyo mstari huvuka shoka la wima kwenye (0, 12).",
          why:
            "Namba isiyobadilika ni thamani ya y wakati x ni sifuri. Hiyo ni hasa kuvuka kwenye shoka la wima.",
        },
        {
          move: "Tatua −3x + 12 = 0. Kisha −3x = −12 na x = 4. Mstari huvuka shoka la mlalo kwenye (4, 0).",
          why:
            "Kuvuka kwenye shoka la mlalo ni mahali y ni sifuri. Lazima uitatue. Hauwezi kuisoma kutoka namba isiyobadilika.",
        },
      ],
      answer: "mteremko −3; kikato cha y (0, 12); kikato cha x (4, 0)",
    },
    {
      id: "w3",
      prompt:
        "Mkataba wa simu hugharimu £12 kwa mwezi pamoja na £0.10 kwa kila gigabaiti. Wa pili hugharimu £20 kwa mwezi bila malipo ya data. Andika gharama ya mwezi kwa gigabaiti g. Sema ni lini mkataba wa kwanza ni nafuu.",
      steps: [
        {
          move: "Andika gharama ya kwanza kama 12 + 0.10g. Andika ya pili kama 20.",
          why:
            "Malipo ya mwezi ni kikato. Malipo kwa kila gigabaiti ni mteremko. Mkataba wa pili una mteremko wa sifuri. Gharama yake haibadiliki kwa data.",
        },
        {
          move: "Viweke sawa: 12 + 0.10g = 20. Kisha 0.10g = 8 na g = 80.",
          why:
            "Pointi sawa ni matumizi ambapo gharama zote mbili ni sawa. Ni mpaka kati ya mmoja kuwa nafuu na mwingine kuwa nafuu.",
        },
        {
          move: "Jaribu 50, chini ya 80. Wa kwanza hugharimu 17 na wa pili 20. Kwa hiyo wa kwanza ni nafuu chini ya gigabaiti 80. Juu ya 80 wa kwanza hugharimu zaidi.",
          why:
            "Kujaribu upande wowote wa makutano huonyesha upande upi ni nafuu. Kujaribu makutano tu hakukuambii hilo.",
        },
      ],
      answer: "Wa kwanza: 12 + 0.10g. Wa pili: 20. Wa kwanza ni nafuu kwa g chini ya gigabaiti 80.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Mteremko ni kwenda mbele iliyogawanywa kwa kupanda.",
      whyItFails:
        "Kubadilisha mgawanyo hubadilisha mteremko wote. Mstari mkali basi huripotiwa kuwa tulivu. Mstari kupitia (0, 0) na (2, 6) hupanda sita juu ya kwenda mbele mbili. Kwa hiyo mteremko wake ni 3. Kwenda mbele iliyogawanywa kwa kupanda hutoa 1/3. Hiyo hueleza mstari tulivu zaidi. Mabadiliko ya wima lazima yawe juu. Mteremko hupima mabadiliko ya y kwa kitengo kimoja cha x.",
      correction:
        "Andika kupanda juu ya kwenda mbele. Kisha weka tofauti mbili. Kagua kwa hatua moja. Sogea kitengo kimoja kulia. y inapaswa kubadilika kwa mteremko. Mstari unaopanda sita kwa mbili hupanda tatu kwa moja.",
      contrast: {
        wrong: "mteremko kupitia (0, 0) na (2, 6) ni 2 ÷ 6 = 1/3",
        right: "mteremko kupitia (0, 0) na (2, 6) ni 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "Namba c katika y = mx + c ni kikato cha x.",
      whyItFails:
        "Namba isiyobadilika c ni thamani ya y wakati x = 0. Kwa hiyo ni kuvuka kwenye shoka la wima. Chukua y = 2x + 4. Mstari huvuka shoka la wima kwenye 4, si shoka la mlalo. Kuvuka kwenye shoka la mlalo ni mahali y = 0. Hilo hutatuliwa kuwa x = −2. Badilisha hivi viwili na kikato kinakaa kwenye shoka isiyo sahihi. Kisha kila mchoro unakuwa si sahihi.",
      correction:
        "Weka x = 0 kupata kikato cha y. Weka y = 0 kupata kikato cha x. Maswali mawili hutoa milinganyo tofauti na mara nyingi namba tofauti.",
      contrast: {
        wrong: "y = 2x + 4 huvuka shoka la mlalo kwenye 4",
        right: "y = 2x + 4 huvuka shoka la wima kwenye 4 na shoka la mlalo kwenye −2",
      },
    },
    {
      id: "m3",
      belief: "Mstari wa kona ya mraba (perpendicular) una mteremko wa kinyume (reciprocal), na ishara inabaki hiyo hiyo.",
      whyItFails:
        "Kinyume peke yake huweka mstari ukipanda. Unapaswa ushuke. Kisha pembe si ya mraba. Mteremko wa mistari ya kona ya mraba ukizidishana hutoa −1. Unahitaji kinyume na mabadiliko ya ishara. Mstari wa kona ya mraba kwa y = 3x una mteremko −1/3, si 1/3.",
      correction:
        "Pindua mteremko na ubadilishe ishara yake. Kisha kagua zao: 3 × (−1/3) = −1. Ikiwa zao si −1, mistari si ya kona ya mraba.",
      contrast: {
        wrong: "mstari wa kona ya mraba kwa y = 3x una mteremko 1/3",
        right: "mstari wa kona ya mraba kwa y = 3x una mteremko −1/3, kwa sababu 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Tafuta mteremko wa mstari kupitia (2, 1) na (5, 10).",
      hint: "Toa ratibu za y na ratibu za x kwa mpangilio ule ule, kisha gawanya mabadiliko ya y kwa mabadiliko ya x.",
      answer: "3, kwa sababu (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "Mabadiliko ya wima ni 9 na mabadiliko ya mlalo ni 3, kwa hiyo mstari hupanda vitengo vitatu kwa kila kitengo kimoja kwa mlalo.",
        incorrect:
          "Mabadiliko ya y ni 10 − 1 = 9, si 5 − 2 = 3. Gawanya 9 kwa 3 kupata mteremko 3; kubadilisha mgawanyo kungetoa 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "Taja mteremko na kikato cha y cha y = −4x + 7.",
      hint: "Linganisha mlinganyo na y = mx + c. Ishara ni ya kizidishi cha x.",
      answer: "mteremko −4; kikato cha y 7",
      feedback: {
        correct:
          "Kizidishi cha x ni −4, kwa hiyo mstari hushuka vitengo vinne kwa kila kitengo kimoja kwa mlalo, na namba isiyobadilika 7 ni thamani wakati x = 0.",
        incorrect:
          "Mteremko ni kizidishi kizima −4, si 4. Kikato cha y ni namba isiyobadilika 7, ambayo ni thamani wakati x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Tafuta mlinganyo wa mstari kupitia (2, 11) wenye mteremko 3.",
      hint: "Badilisha x = 2 na y = 11 katika y = 3x + c, kisha tatua c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c hutoa c = 5, na kukagua pointi hutoa 3 × 2 + 5 = 11.",
        incorrect:
          "Pointi lazima ikidhi mlinganyo: 11 = 6 + c, kwa hiyo c = 5. Mlinganyo ni y = 3x + 5, si y = 3x + 11.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Tafuta mteremko wa mstari kupitia (−1, 4) na (3, 12).",
      modelAnswer: "2",
      marking: [
        "Hutoa ratibu kwa mpangilio unaolingana: 12 − 4 = 8 na 3 − (−1) = 4.",
        "Hugawanya mabadiliko ya y kwa mabadiliko ya x kupata 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mstari una mlinganyo y = 4x − 8. Mwanafunzi anasema kikato chake cha x ni −8. Eleza kwa nini hii si sahihi. Tafuta kikato sahihi cha x. Taja kikato cha y.",
      modelAnswer:
        "Namba isiyobadilika −8 ni kikato cha y. Ni thamani ya y wakati x = 0. Kwa hiyo mstari huvuka shoka la wima kwenye (0, −8). Kikato cha x ni mahali y = 0. Tatua 4x − 8 = 0. Kisha 4x = 8 na x = 2. Mstari huvuka shoka la mlalo kwenye (2, 0). Mwanafunzi alisoma namba isiyobadilika kama kikato kisicho sahihi. Vikato hivi viwili hujibu maswali tofauti. Mara nyingi ni pointi tofauti.",
      marking: [
        "Hutambua −8 kama kikato cha y na hueleza kwamba ni thamani wakati x = 0.",
        "Hutatua 4x − 8 = 0 kwa usahihi kupata x = 2.",
        "Hutaja vikato vyote viwili kama ratibu au kutofautisha shoka kwa uwazi.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Mstari ni sambamba na y = −2x + 5 na hupitia (1, 1). Tafuta mlinganyo wake.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Hutumia mteremko ule ule −2 kwa sababu mistari sambamba hushirikiana mteremko.",
        "Hubadilisha (1, 1) kupata kikato 3 na hukagua pointi.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Grafu inaonyesha mstari y = 2x − 1. Taja mteremko wake na kikato chake cha y. Tafuta kikato chake cha x. Sema mteremko unamaanisha nini kwa kila kitengo kimoja cha ziada cha x.",
      modelAnswer:
        "Mlinganyo uko katika namna y = mx + c. Kwa hiyo mteremko ni 2 na kikato cha y ni (0, −1). Kikato cha x ni mahali y = 0. Kisha 0 = 2x − 1 hutoa x = 0.5. Mstari huvuka kwenye (0.5, 0). Mteremko wa 2 unamaanisha y huongezeka kwa 2 wakati x inaongezeka kwa 1. Mstari hupanda mara mbili ya kasi ya kwenda kulia.",
      marking: [
        "Husoma mteremko kama 2 na kikato cha y kama (0, −1).",
        "Hutatua 2x − 1 = 0 kupata kikato cha x 0.5.",
        "Hueleza mteremko kama mabadiliko ya +2 katika y kwa kila +1 katika x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Umbali wa mwendesha baiskeli kutoka nyumbani baada ya t saa unafananishwa na d = 18t + 5. Mwendesha baiskeli wa pili huanza kilomita 20 kutoka nyumbani na huendesha kuelekea nyumbani kwa kilomita 12 kwa saa, kwa hiyo umbali wao ni d = 20 − 12t. Tafuta wanakutana lini na wapi. Eleza mteremko unamaanisha nini hapa.",
      whyItTransfers:
        "Mwanafunzi lazima atafsiri milinganyo miwili kama safari, atambue kwamba mteremko mmoja ni chanya na mwingine hasi, atatue makutano, na kisha abadilishe ratibu kuwa muda na umbali. Aljebra ni kulinganisha mistari miwili kule kule, lakini ishara na maana halisi zinahitaji uamuzi ambao mchoro peke yake haukitoi.",
      answer:
        "Weka 18t + 5 = 20 − 12t. Kisha 30t = 15, kwa hiyo t = 0.5 saa, au dakika 30. Badilisha kupata d = 18 × 0.5 + 5 = kilomita 14 kutoka nyumbani. Mteremko +18 wa mwendesha wa kwanza unamaanisha umbali kutoka nyumbani huongezeka kwa kilomita 18 kila saa. Mteremko −12 wa pili unamaanisha umbali kutoka nyumbani hupungua kwa kilomita 12 kila saa, kwa sababu mwendesha anaelekea nyumbani. Miteremko ina ishara tofauti kwa sababu umbali unabadilika kwa mielekeo tofauti.",
      marking: [
        "Huweka semi mbili za umbali sawa na kutatua t.",
        "Hubadilisha muda kwenye mlinganyo wowote kupata umbali wa kukutana.",
        "Hueleza mteremko chanya kama kusogea mbali na hasi kama kusogea kuelekea nyumbani, kwa vipimo vya kilomita kwa saa.",
        "Hutaja muda wa kukutana kama saa 0.5 au dakika 30 na umbali kama kilomita 14.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Taja mteremko na kikato cha y cha y = 5x − 2.",
      answer: "mteremko 5; kikato cha y −2, kwenye pointi (0, −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Tafuta mteremko wa mstari kupitia (0, 4) na (3, 10).",
      answer: "2, kwa sababu (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Mteremko wa mstari wa kona ya mraba (perpendicular) kwa y = −1/2 x + 7 ni upi?",
      answer: "2. Kinyume hasi cha −1/2 ni 2, na zao lao ni −1.",
      when: "month-later",
    },
  ],

  summary: [
    "Mstari ulionyooka ni thamani ya kuanzia pamoja na kiwango kisichobadilika. Ni y = mx + c. Hapa m ni mteremko. c ni kikato cha y.",
    "Mteremko ni mabadiliko ya y yaliyogawanywa kwa mabadiliko ya x. Ni kiwango, kwa hiyo hubeba vipimo vya shoka.",
    "Kikato cha y ni thamani wakati x = 0. Tafuta kikato cha x kwa kutatua y = 0. Mara nyingi ni pointi tofauti.",
    "Pointi mbili huweka mstari. Tafuta mteremko kwanza. Kisha weka pointi moja ndani kupata kikato.",
    "Mistari sambamba hushirikiana mteremko. Miteremko ya kona ya mraba ukizidishana hutoa −1. Mistari miwili hukutana mahali milinganyo yake inatoa y sawa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila mstari huelezwa kwa mlinganyo wake, mteremko wake na vikato vyake vyote viwili kwa maneno, kwa hiyo grafu si chanzo pekee cha uhusiano.",
    },
    {
      need: "low-vision",
      alternative:
        "Kupanda na kwenda mbele husemwa kama tofauti za namba kabla ya mgawanyo, na mlinganyo huwekwa kwa maandishi makubwa sawa na maandishi ya kawaida badala ya picha ndogo.",
    },
    {
      need: "colour-vision",
      alternative:
        "Mistari miwili kwenye kulinganisha hutofautishwa kwa milinganyo na lebo zake pamoja na mtindo wowote wa kuonekana, kwa hiyo mpango wa bei nafuu unaweza kutambuliwa bila kutegemea rangi.",
    },
    {
      need: "motor",
      alternative:
        "Mwanafunzi huandika miteremko na milinganyo kwa kibodi; hakuna kukokota pointi au kuchora mistari kunakohitajika.",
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
        "Maandishi yote ya kufundisha, mifano, mazoezi, tathmini na uhamisho wa wenye baiskeli wawili ni ya asili ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa dhidi ya maudhui rasmi ya hisabati ya GCSE yaliyochapishwa kwa grafu za mistari iliyonyooka.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
