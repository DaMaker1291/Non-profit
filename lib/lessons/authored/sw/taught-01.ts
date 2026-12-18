import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    hook:
      "Mhudumu wa duka anasoma lebo ya bei kwa sauti: arobaini na tano, si nne na tano. Tarakimu mbili ni maumbo yale yale ya 4 na 5 peke yao. Nafasi yao inaleta tofauti gani?",
    why:
      "Namba iliyoandikwa si orodha ya tarakimu. Kila safu ina thamani yake isiyobadilika, na tarakimu iliyo ndani yake inasema kuna ngapi za safu hiyo. Sheria hii moja inaruhusu alama kumi kuandika namba yoyote, na inaeleza kwa nini kuhamisha, desimali na kulinganisha namba hufanya kazi.",
    sections: [
      {
        heading: "Kila safu ina thamani yake",
        paragraphs: [
          "Kila tarakimu katika namba inawakilisha kiasi cha safu yake. Katika 452, 4 ina thamani ya mamia manne, 5 ina thamani ya makumi matano na 2 ina thamani ya mamoja mawili. Jumlisha kiasi hicho na unapata namba yenyewe. Kusogeza tarakimu kwenye safu nyingine hubadilisha thamani yake.",
          "Kuvunja namba kwa thamani ya nafasi ni kuigawanya kwa kiasi cha kila safu. Kwa mfano, 452 = 400 + 50 + 2 na 3,040 = 3,000 + 40. Soma kila safu kwa sauti kabla ya kusema namba nzima, ili thamani ya nafasi ya kila tarakimu iwe wazi.",
        ],
        keyTerms: ["thamani ya nafasi", "safu", "tarakimu"],
        question: "Katika namba 452, 5 ina thamani gani?",
        choices: [
          c("50", true, "5 iko katika safu ya makumi, kwa hiyo inahesabu makumi matano, yaani 50."),
          c("5", false, "Tano ni thamani ya tarakimu peke yake. Safu yake inaifanya iwe na thamani ya makumi matano."),
          c("500", false, "Hiyo ni thamani ambayo 5 ingekuwa nayo katika safu ya mamia. Katika 452, mamia ni 4."),
          c("5,000", false, "Hiyo ni thamani katika safu ya maelfu, ambapo hakuna tarakimu katika 452."),
        ],
        why: "Thamani ya tarakimu inatoka kwenye safu yake. Katika 452, 5 iko katika makumi na ina thamani ya 50.",
        rule: "Thamani ya tarakimu ni tarakimu hiyo ikizidishwa kwa thamani ya safu yake.",
        formula: {
          notation: "452 = 400 + 50 + 2\n605 = 600 + 5\nmamia 4, makumi 5, mamoja 2",
          meaning:
            "Umbo lililopanuliwa huandika thamani ya kila safu. Safu yenye sifuri haiongezi kitu kwenye jumla, lakini bado inashika nafasi yake katika namba iliyoandikwa.",
          example:
            "Katika 452, 5 ina thamani ya 50 kwa sababu iko katika safu ya makumi, ya pili kuanzia kulia.",
        },
        quickGo: q("Katika 3,040, 4 ina thamani gani?", [
          c("40", true, "4 iko katika safu ya makumi: ina thamani ya makumi manne, yaani 40."),
          c("4", false, "Nne ni tarakimu peke yake. Safu yake inaifanya iwe na thamani ya makumi manne."),
          c("400", false, "Hiyo ni safu ya mamia. Katika 3,040, tarakimu ya mamia ni 0."),
          c("4,000", false, "Hiyo ni safu ya maelfu, ambapo 3 iko."),
        ]),
      },
      {
        heading: "Kila safu ni kumi ya safu iliyo kulia",
        paragraphs: [
          "Kila safu ina thamani ya nakala kumi za safu iliyo upande wake wa kulia. Mamoja kumi hutengeneza kumi moja, makumi kumi hutengeneza mia moja, na mamia kumi hutengeneza elfu moja. Kusogeza tarakimu safu moja kushoto huzidisha thamani yake kwa 10. Kusogeza safu moja kulia hugawanya thamani yake kwa 10.",
          "Mfuatano huo unaendelea upande wa kulia wa nukta ya desimali. Safu ya kwanza baada ya nukta huhesabu sehemu za kumi za moja, na inayofuata huhesabu sehemu za mia; kila moja ni moja ya kumi ya safu iliyo kushoto kwake. Nukta ya desimali inaonyesha mahali safu ya mamoja inapoishia. Si ukuta kati ya namba mbili tofauti.",
        ],
        keyTerms: ["nukta ya desimali", "safu", "desimali"],
        question: "Kuna makumi mangapi katika mia moja?",
        choices: [
          c("10", true, "Mia moja ni makundi kumi ya mamoja kumi, kwa hiyo makumi kumi hutengeneza mia moja."),
          c("100", false, "Hiyo ni idadi ya mamoja katika mia moja, si idadi ya makumi."),
          c("1", false, "Kumi moja ni 10 tu. Mia moja ina makumi kumi."),
          c("1,000", false, "Elfu moja ni mamia kumi, ambayo ni makumi mia moja."),
        ],
        why: "Kila safu ni kumi ya safu iliyo kulia kwake, kwa hiyo mia moja ina makumi kumi.",
        rule: "Kusogeza safu moja kushoto huzidisha thamani ya tarakimu kwa kumi, na kusogeza safu moja kulia huigawanya kwa kumi.",
        formula: {
          notation: "mia 1 = makumi 10 = mamoja 100\n3.5 = mamoja 3 + tano za kumi = 3.50\n7.04 = mamoja 7 + sifuri za kumi + nne za mia",
          meaning:
            "Thamani ya nafasi inaendelea baada ya nukta ya desimali: kwanza kumi za kumi, kisha mia za kumi. Sifuri ya mwisho haiongezi thamani.",
          example:
            "5 iliyo katika 3.5 inahesabu tano za kumi, kwa sababu iko katika safu ya kwanza baada ya nukta ya desimali.",
        },
        quickGo: q("Thamani ya 5 katika 3.5 ni ipi?", [
          c("Tano za kumi", true, "5 iko katika safu ya kwanza baada ya nukta, kwa hiyo inahesabu tano za kumi, au 0.5."),
          c("Mamoja matano", false, "Safu ya mamoja iko kushoto ya nukta na ina 3."),
          c("Tano za mia", false, "Safu ya mia za kumi ni ya pili baada ya nukta na ni tupu katika 3.5."),
          c("Makumi matano", false, "Makumi yako safu mbili kushoto ya nukta; katika 3.5 hakuna tarakimu hapo."),
        ]),
      },
      {
        heading: "Sifuri huiacha safu wazi",
        paragraphs: [
          "Sifuri iliyo katikati ya namba huiweka tarakimu nyingine katika safu sahihi. Ni kishika nafasi, si kiasi. Katika 3,040, sifuri inaiacha safu ya mamia wazi. Ikiiondoa, tarakimu zote zilizo kushoto kwake zinasogea kulia: 3,040 inakuwa 340, namba tofauti kabisa.",
          "Usiamue namba ipi ni kubwa zaidi kwa kuhesabu tarakimu. Tafuta safu ya kushoto kabisa ambapo namba zinatautofautiana na ulinganishe hapo. Safu hiyo ina thamani kubwa kuliko safu zote zilizo kulia kwake pamoja. Ni wakati tarakimu zinafanana tu ndipo usogee safu moja kulia.",
        ],
        keyTerms: ["kishika nafasi", "safu", "tarakimu"],
        question: "Namba ipi ni elfu tatu na arobaini?",
        choices: [
          c("3,040", true, "3 iko katika maelfu, sifuri inaiacha safu ya mamia wazi, na 4 iko katika makumi."),
          c("340", false, "Namba hii haina maelfu. Tarakimu zilisogea kulia sifuri ilipoondolewa."),
          c("3,004", false, "Hapa 0 iko katika makumi na 4 iko katika mamoja: hiyo ni elfu tatu na nne."),
          c("30,040", false, "Namba hii ina 3 katika makumi ya maelfu: ni elfu thelathini na arobaini."),
        ],
        why: "Sifuri iliyo katika safu ya mamia inaweka 3 katika maelfu na 4 katika makumi.",
        rule: "Sifuri huiacha safu wazi, na safu ya kushoto inayotofautiana huamua namba ipi ni kubwa zaidi.",
        formula: {
          notation: "3,040 = 3,000 + 40\n3,400 = 3,000 + 400\nkwa hiyo 3,040 < 3,400\n4,099 < 4,100 (mamia: 0 < 1)",
          meaning:
            "Umbo lililopanuliwa linaonyesha jinsi sifuri inaiacha safu ya mamia wazi. Kulinganisha kuanzia kushoto hutafuta tofauti ya kwanza inayoamua.",
          example:
            "4,099 na 4,100 zote zina maelfu manne. Katika safu ya mamia kuna 0 dhidi ya 1, kwa hiyo 4,100 ni kubwa zaidi.",
        },
        quickGo: q("Namba ipi ni kubwa zaidi: 4,099 au 4,100?", [
          c("4,100", true, "Maelfu ni sawa. Katika safu ya mamia, 1 ni zaidi ya 0, kwa hiyo 4,100 ni kubwa zaidi."),
          c("4,099", false, "99 inaonekana kubwa, lakini hiyo ni makumi na mamoja. Safu ya mamia huamua kwanza."),
          c("Ni sawa", false, "Zinatofautiana kwa 1. Safu ya mamia ni 0 katika 4,099 na 1 katika 4,100."),
          c("Haiwezi kuamuliwa", false, "Linganisha safu kuanzia kushoto. Tofauti ya kwanza iko katika mamia."),
        ]),
      },
    ],
    summary: [
      "Unaweza kusema thamani ya tarakimu yoyote kutoka safu yake?",
      "Unaweza kueleza kwa nini kusogeza tarakimu safu moja kushoto huzidisha thamani kwa kumi?",
      "Unaweza kutumia sifuri kama kishika nafasi na kulinganisha namba safu kwa safu?",
    ],
  },

  multiplication: {
    hook:
      "Ukumbi una safu kumi na nne za viti ishirini na tatu. Hakuna anayehesabu kila kiti. Viti vinatengeneza mstatili, na mstatili unaweza kukatwa vipande rahisi: safu kumi za ishirini na tatu na safu nne za ishirini na tatu.",
    why:
      "Kuzidisha huunganisha makundi sawa. Kuvunja namba kwa thamani ya nafasi hubadilisha zao moja gumu kuwa zao rahisi na kisha kujumlisha sehemu hizo. Thamani ya nafasi pia inaeleza kwa nini safu ya makumi ya kuzidisha kwa kuandika husogea safu moja kushoto, na kwa nini kuzidisha kwa namba chini ya moja hufanya zao kuwa dogo.",
    sections: [
      {
        heading: "Kuzidisha huunganisha makundi sawa",
        paragraphs: [
          "Kuzidisha huunganisha makundi sawa. Makundi manne ya matatu hutengeneza kumi na mbili, ambayo pia ni 3 + 3 + 3 + 3. Mpangilio huonyesha makundi yale yale kwa safu na kolamu, kwa mfano safu nne za vipande vitatu. Kigawo ni moja ya namba zinazozidishwa, na zao ni jumla ya vipande vyote.",
          "Jedwali la kuzidisha huhifadhi zao hizi ili usilazimike kuzijenga tena kila mara. Kuzidisha ni kubadilika: kubadilisha mpangilio wa vigawo hakuubadilishi zao, kwa hiyo 4 × 3 na 3 × 4 zote ni 12. Kujua mpangilio wote mawili huharibia ukweli unaoweza kutumia. Hii huitwa sheria ya kubadilisha mpangilio.",
        ],
        keyTerms: ["kigawo", "zao", "mpangilio", "sheria ya kubadilisha mpangilio"],
        question: "Meza moja ina safu 4 za vikombe 3. Kuna vikombe vingapi?",
        choices: [
          c("12", true, "Makundi manne sawa ya matatu hutengeneza 4 × 3 = 12 vikombe."),
          c("7", false, "Saba ni 4 + 3, ambayo inajumlisha safu moja na kundi moja. Kuna makundi manne ya matatu."),
          c("4", false, "Nne ni idadi ya safu, si jumla ya vikombe."),
          c("3", false, "Tatu ni idadi ya vikombe katika safu moja, si katika safu zote nne."),
        ],
        why: "Makundi manne sawa ya matatu huzidisha kupata kumi na mbili; kujumlisha 4 + 3 kungechanganya namba mbili vibaya.",
        rule: "Kuzidisha huhesabu idadi ya makundi sawa, na kubadilisha mpangilio wa vigawo hakuubadilishi zao.",
        formula: {
          notation: "makundi 4 ya 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nkigawo × kigawo = zao\n6 × 7 = 7 × 6 = 42",
          meaning:
            "Kigawo kimoja huhesabu makundi na kingine huhesabu ukubwa wa kila kundi. Zao ni jumla ya vipande vyote.",
          example:
            "Safu sita za viti saba hutengeneza viti 42. Safu saba za viti sita pia hutengeneza 42, kwa sababu mpangilio wa vigawo hauna maana.",
        },
        quickGo: q("Msemo upi unaonyesha makundi 5 ya 6?", [
          c("5 × 6", true, "Makundi matano sawa yenye sita kila moja ni zao 5 × 6."),
          c("5 + 6", false, "Kujumlisha huunganisha kundi la tano na kundi la sita. Swali hili lina makundi matano ya sita."),
          c("6 − 5", false, "Kutoa hutafuta tofauti. Hakuhesabu makundi sawa."),
          c("6 ÷ 5", false, "Kugawanya hugawanya au hupanga kiasi. Makundi matano ya sita ni kuzidisha."),
        ]),
      },
      {
        heading: "Vunja kwa thamani ya nafasi",
        paragraphs: [
          "Ili kuzidisha namba kubwa, ivunje kwa thamani ya nafasi na uzidisha kila sehemu kwa kigawo kile kile. Kwa 23 × 4, vunja 23 kuwa 20 na 3. Kisha 20 × 4 = 80 na 3 × 4 = 12, na 80 + 12 = 92. Sheria ya ugawaji inahalalisha hatua hii: kizidishi hufikia kila sehemu ya namba iliyovunjwa.",
          "Mbinu ya gridi huchora kuvunja hiko hiko kama mstatili uliokatwa vipande viwili. Mfano wa eneo unaonyesha vipande hivyo. Kuzidisha kwa njia fupi huandika hesabu hiyo hiyo kwa safu. 3 × 4 ikitoa 12, andika 2 kwenye safu ya mamoja na hamisha kumi moja kwenye safu ya makumi. Kuhamisha ni kubadilishana mamoja kumi kwa kumi moja, kwa hiyo safu zinabaki na thamani ya nafasi. Zao la sehemu ni 80 na 12.",
        ],
        keyTerms: ["zao la sehemu", "sheria ya ugawaji", "kuhamisha", "mfano wa eneo"],
        question: "23 × 4 ni nini?",
        choices: [
          c("92", true, "Vunja 23 kuwa 20 na 3. Kisha 20 × 4 = 80 na 3 × 4 = 12, na 80 + 12 = 92."),
          c("83", false, "Hii inajumlisha vibaya 3 × 4 = 12 au inapoteza makumi. Zao kamili ni 80 + 12 = 92."),
          c("86", false, "Hii inaonekana kama kuzidisha mara mbili. Zidisha kila sehemu kwa 4: 80 + 12 = 92."),
          c("812", false, "Hii inaandika zao za sehemu kando kando bila kuzijumlisha: 80 na 12 haziwezi kubaki katika safu tofauti hivyo."),
        ],
        why: "Vunja 23 kuwa 20 na 3, zidisha sehemu zote mbili kwa 4, kisha jumlisha zao za sehemu.",
        rule: "Ili kuzidisha kwa thamani ya nafasi, vunja namba kwa sehemu za safu zake, zidisha kila sehemu kwa kigawo hicho hicho, kisha jumlisha matokeo.",
        formula: {
          notation: "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning:
            "Sheria ya ugawaji huzidisha kila sehemu ya namba iliyovunjwa kwa kigawo. Kujumlisha sehemu mbili hurudisha zao kamili.",
          example:
            "Kwa 34 × 6, zidisha 30 kwa 6 kupata 180 na 4 kwa 6 kupata 24. Kujumlisha kunatoa 204.",
        },
        quickGo: q("Fanya 47 × 3.", [
          c("141", true, "Vunja 47 kuwa 40 na 7. Kisha 40 × 3 = 120, 7 × 3 = 21, na 120 + 21 = 141."),
          c("121", false, "Hii inajumlisha 120 + 1. Sehemu ya mamoja ni 7 × 3 = 21, si 1."),
          c("147", false, "Hii inachukulia 7 × 3 kama 27. Zao sahihi la mamoja ni 21, na 120 + 21 = 141."),
          c("132", false, "Hii inajumlisha 12 badala ya 21 kwa mamoja. 40 × 3 = 120 na 7 × 3 = 21."),
        ]),
      },
      {
        heading: "Zao la sehemu la pili husogea safu moja kushoto",
        paragraphs: [
          "Kwa 23 × 14, vunja 14 kuwa 10 na 4. Safu kumi za 23 hutengeneza 230, na safu nne hutengeneza 92. Hizi ni zao la sehemu, na jumla yao ni 322. 1 iliyo katika 14 iko katika safu ya makumi, kwa hiyo inahesabu kumi, si moja. Ndiyo sababu zao la sehemu la pili husogea safu moja kushoto katika mbinu ya kuandika.",
          "Mfano wa eneo kamili una vipande vinne: kumi kwa ishirini, kumi kwa tatu, nne kwa ishirini na nne kwa tatu. Thamani zao ni 200, 30, 80 na 12, ambazo zinajumlisha kupata 322 tena. Kila tarakimu inakutana na kila tarakimu, kwa hiyo vipande vinne vinashika mstatili wote.",
        ],
        keyTerms: ["zao la sehemu", "mfano wa eneo", "safu"],
        question: "23 × 14 ni nini?",
        choices: [
          c("322", true, "23 × 10 = 230 na 23 × 4 = 92, kwa hiyo 230 + 92 = 322."),
          c("115", false, "Hii inajumlisha 23 na 92. Zao la makumi ni 230, si 23, kwa sababu 1 iliyo katika 14 ina thamani ya kumi."),
          c("230", false, "Hili ni zao la sehemu la makumi tu. Nne za mamoja bado zinahitaji kuongeza 92."),
          c("92", false, "Hili ni zao la sehemu la mamoja tu. Safu kumi za 23 haziko ndani yake."),
        ],
        why: "1 iliyo katika 14 inahesabu kumi, kwa hiyo 23 × 10 = 230 ni zao la sehemu la kwanza, kisha 23 × 4 = 92.",
        rule: "Unapozidisha kwa namba ya tarakimu mbili, kila tarakimu huzidisha namba yote ya juu, na zao la sehemu la makumi husogea safu moja kushoto.",
        formula: {
          notation: "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning:
            "Kuvunja 14 kuwa 10 na 4 hunatoa zao mbili za sehemu. Zao la makumi ni kubwa mara kumi, kwa hiyo husogea safu moja kushoto.",
          example:
            "Kwa 34 × 12, makundi kumi ya 34 hutengeneza 340 na makundi mawili hutengeneza 68. Kujumlisha kunatoa 408.",
        },
        quickGo: q("Fanya 17 × 13.", [
          c("221", true, "17 × 10 = 170 na 17 × 3 = 51, kwa hiyo 170 + 51 = 221."),
          c("68", false, "Hii inajumlisha 17 na 51. Zao la makumi ni 170, mara kumi ya 17, si 17."),
          c("201", false, "Angalia jumla: 170 + 51 = 221, si 201."),
          c("191", false, "Hii inajumlisha 170 + 21. Zao la mamoja ni 17 × 3 = 51, si 21."),
        ]),
      },
      {
        heading: "Tabiri ukubwa kabla ya kufanya kazi",
        paragraphs: [
          "Kuzidisha hakufanyi namba kuwa kubwa kila mara. Kizidishi kinapokuwa chini ya 1, zao huwa dogo kuliko kigawo kingine, kwa sababu kuzidisha kwa sehemu sahihi huchukua sehemu ya kiasi. Nusu ya nusu ni robo, kwa hiyo 0.5 × 0.5 = 0.25. Kizidishi zaidi ya 1 hufanya zao kuwa kubwa zaidi.",
          "Kwa desimali, zidisha tarakimu kama namba kamili na uhesabu nafasi za desimali katika vigawo ili kuweka nukta ya desimali. Kisha angalia ukubwa. Katika 0.4 × 0.6, nne mara sita ni 24 na nafasi mbili za desimali zinatoa 0.24, ambayo ni chini ya 0.4 kama inavyotarajiwa. Makadirio husika nukta iliyowekwa mahali pabaya kabla ya kukubali jibu.",
        ],
        keyTerms: ["kizidishi", "desimali", "kigawo"],
        question: "Zao lipi lazima liwe chini ya 0.4?",
        choices: [
          c("0.4 × 0.6", true, "Kizidishi 0.6 kiko chini ya 1, kwa hiyo kuchukua sita za kumi za 0.4 kunatoa zao dogo kuliko 0.4."),
          c("0.4 × 1.5", false, "Kizidishi 1.5 kiko zaidi ya 1, kwa hiyo zao ni kubwa kuliko 0.4."),
          c("0.4 × 2", false, "Kuzidisha kwa 2 huongeza 0.4 mara mbili, kwa hiyo zao ni kubwa zaidi."),
          c("0.4 × 1.2", false, "Kizidishi 1.2 kiko zaidi ya 1, kwa hiyo zao ni kubwa kuliko 0.4."),
        ],
        why: "Kizidishi chini ya 1 huchukua sehemu ya kigawo kingine, kikifanya zao kuwa dogo zaidi.",
        rule: "Kuzidisha kwa namba chini ya 1 hufanya zao kuwa dogo kuliko kigawo kingine, wakati kuzidisha kwa namba zaidi ya 1 huifanya kuwa kubwa zaidi.",
        formula: {
          notation: "0.4 × 0.6:\n4 × 6 = 24\n1 + 1 = nafasi 2 za desimali\n0.4 × 0.6 = 0.24\n0.24 < 0.4 kwa sababu 0.6 < 1\n0.5 × 0.5 = 0.25",
          meaning:
            "Nafasi za desimali za vigawo hujumlishwa. Ukaguzi wa ukubwa hutumia kizidishi: chini ya 1 hupunguza kigawo kingine, zaidi ya 1 huongeza.",
          example:
            "Nusu ya nusu ni robo, kwa hiyo 0.5 × 0.5 = 0.25, ambayo ni ndogo kuliko vigawo vyote viwili. Kuzidisha 0.5 kwa 2 kunatoa 1, ambayo ni kubwa zaidi.",
        },
        quickGo: q("Bila kukokotoa, 0.7 × 0.8 ni zaidi au chini ya 0.7?", [
          c("Chini", true, "Kizidishi 0.8 kiko chini ya 1, kwa hiyo 0.7 × 0.8 huchukua nane za kumi za 0.7 na ni chini ya 0.7."),
          c("Zaidi", false, "Kizidishi chini ya 1 huchukua sehemu ya namba. Hakiiongezi."),
          c("Sawa", false, "Kuzidisha kwa 0.8 hubadilisha kiasi isipokuwa kigawo kingine kiwe sifuri."),
          c("Haiwezi kuamuliwa bila kukokotoa", false, "Linganisha kizidishi na 1: 0.8 iko chini ya 1, na hilo huamua mwelekeo."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza kuzidisha kama makundi sawa na kutaja vigawo na zao?",
      "Unaweza kuvunja namba kwa thamani ya nafasi ili kuzidisha?",
      "Unaweza kueleza kwa nini zao la sehemu la makumi husogea safu moja kushoto?",
      "Unaweza kutabiri kama zao litakuwa kubwa au dogo kabla ya kukokotoa?",
    ],
  },
};
