import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_09: Record<string, TaughtLesson> = {
  surds: {
    hook:
      "Mraba una eneo la mita za mraba 2. Ubavu wake ni √2 mita. Kwa nini ni bora kuhifadhi √2 kuliko 1.414 katikati ya hesabu?",
    why:
      "Namba za mizizi huhifadhi thamani halisi wakati hesabu inafuta mraba. Tunaweza kuzirahisisha, kuzijumlisha, kuzidisha na kuondoa mzizi kwenye asili kwa kanuni ya zao na tofauti ya miraba miwili, kisha kukadiria mara moja tu mwishoni.",
    sections: [
      {
        heading: "Mzizi halisi ni namba, si desimali",
        paragraphs: [
          "Mzizi wa mraba wa namba ni thamani inayoitoa namba hiyo ikipigwa mara mbili: √9 = 3 kwa sababu 3² = 9. Mzizi wa mraba wa 2 ni namba chanya inayopigwa mara mbili kutoa 2. Hakuna sehemu inayopigwa mara mbili kutoa 2 hasa, kwa hiyo √2 ni isiyo ya kawaida (irrational) na desimali yake haikomi kamwe na haijirudii. Mzizi ulioachwa katika namna ya alama ya mzizi huitwa namba ya mzizi (surd). Huhifadhi thamani halisi, ilhali 1.414 ni makadirio tu ya nafasi nne za desimali.",
          "Ubavu wa √2 mita hutoa eneo la mita za mraba 2 hasa, lakini kukadiria kuwa 1.414 hutoa 1.999396 na kosa linalokua urefu unapozidishwa. Namba ya mzizi (surd) inaweza kurahisishwa bila kukadiriwa: 72 = 36 × 2 na √36 = 6, kwa hiyo √72 = 6√2. Thamani haijabadilika; namna ya kuiandika tu imebadilika.",
        ],
        keyTerms: ["namba ya mzizi (surd)", "isiyo ya kawaida (irrational)"],
        question: "Ni kauli ipi kuhusu √2 iliyo kweli?",
        choices: [
          c(
            "Ni isiyo ya kawaida (irrational), kwa hiyo hakuna sehemu inayolingana nayo hasa.",
            true,
            "Hakuna sehemu inayopigwa mara mbili kutoa 2, kwa hiyo √2 ni isiyo ya kawaida na desimali yake haikomi kamwe na haijirudii.",
          ),
          c(
            "Ni 1.414 hasa.",
            false,
            "1.414 ni makadirio yaliyokadiriwa. Kupiga 1.414 mara mbili hutoa 1.999396, si 2 hasa.",
          ),
          c(
            "Ni ya kawaida (rational) kwa sababu desimali yake hujirudia.",
            false,
            "Desimali ya √2 haijirudii kamwe na haikomi kamwe; ndiyo sababu √2 ni isiyo ya kawaida.",
          ),
          c(
            "Si namba.",
            false,
            "√2 ni namba chanya ambayo mraba wake ni 2, takriban 1.414. Ni namba halisi; si sehemu tu.",
          ),
        ],
        why:
          "Hakuna sehemu inayopigwa mara mbili kutoa 2 hasa, kwa hiyo √2 ni isiyo ya kawaida na desimali yake haikomi kamwe na haijirudii; 1.414 ni makadirio tu.",
        rule:
          "Namba ya mzizi (surd) ni mzizi halisi ulioachwa katika namna ya mzizi, kama √2; desimali yake ni makadirio tu kwa sababu haikomi kamwe na haijirudii.",
        formula: {
          notation:
            "ubavu √2 m: eneo = (√2)² = 2 m²\nubavu 1.414 m: eneo = 1.414² = 1.999396 m²\n√72 = √(36 × 2) = 6√2",
          meaning:
            "Namba ya mzizi (surd) hutaja namba halisi, ilhali desimali huiweka kwa makadirio. Kurahisisha mzizi hubadilisha namna, si thamani.",
          example:
            "Kukadiria √2 kuwa 1.414 hufanya eneo la mraba kuwa dogo kidogo. Kuhifadhi 6√2 badala ya √72 huhifadhi thamani halisi kwa kutumia mzizi mdogo.",
        },
        quickGo: q("Ni ipi kati ya hizi ambayo ni namba ya mzizi (surd)?", [
          c(
            "√7",
            true,
            "7 haina kigawo cha mraba na hakuna sehemu inayopigwa mara mbili kutoa 7, kwa hiyo √7 ni isiyo ya kawaida na hubaki kama namba ya mzizi (surd).",
          ),
          c("√9", false, "√9 = 3 hasa, kwa hiyo ni namba nzima, si namba ya mzizi (surd)."),
          c("√16", false, "√16 = 4 hasa, kwa hiyo ni namba nzima, si namba ya mzizi (surd)."),
          c("√25", false, "√25 = 5 hasa, kwa hiyo ni namba nzima, si namba ya mzizi (surd)."),
        ]),
      },
      {
        heading: "Kanuni ya zao hutoa kigawo cha mraba nje",
        paragraphs: [
          "Kanuni ya zao la mizizi (product rule for roots) inasema √(a × b) = √a × √b kwa a na b zikiwa sifuri au zaidi. Ni kweli kwa sababu kupiga upande wa kulia mara mbili hutoa √a × √b × √a × √b = a × b, na pande zote mbili si hasi. Mraba kamili (perfect square) ni namba nzima iliyozidishwa kwa yenyewe, na kigawo kikubwa cha mraba (square factor) hutoa namna rahisi zaidi: √72 = √36 × √2 = 6√2. Kutumia 9 × 8 hutoa 3√8, ambayo ni sahihi lakini haijakamilika kwa sababu 8 bado ina mraba 4.",
          "Kanuni hiyo pia hufanya kazi kwa mwelekeo mwingine katika kuzidisha: √3 × √12 = √36 = 6, na √5 × √5 = 5. Namba iliyo mbele huitwa kizidishi (coefficient) na huzidisha peke yake: 2√3 × 4√5 = 8√15. Vizidishi vinazidishana pamoja, na namba zilizo ndani ya mizizi zinazidishana pamoja.",
        ],
        keyTerms: [
          "kanuni ya zao la mizizi (product rule for roots)",
          "mraba kamili (perfect square)",
          "kigawo kikubwa cha mraba (square factor)",
          "kizidishi (coefficient)",
        ],
        question: "Rahisisha √72.",
        choices: [
          c("6√2", true, "Kigawo kikubwa cha mraba cha 72 ni 36: √72 = √36 × √2 = 6√2."),
          c(
            "3√8",
            false,
            "Hii ni sahihi lakini haijarahisishwa kikamilifu, kwa sababu 8 bado ina mraba 4. Inakuwa 6√2.",
          ),
          c("36√2", false, "√36 ni 6, si 36. Urahisishaji sahihi ni 6√2."),
          c(
            "8√3",
            false,
            "72 si 64 × 3, kwa hiyo 8√3 hailengani nayo. Tumia 36 × 2 kupata 6√2.",
          ),
        ],
        why: "Andika 72 kama 36 × 2, chukua mzizi wa kila kigawo, na upate 6√2.",
        rule:
          "√(a × b) = √a × √b kwa a na b zisizo hasi; kwa hiyo rahisisha mzizi kwa kutoa kigawo kikubwa cha mraba.",
        formula: {
          notation:
            "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning:
            "Kigawo cha mraba kinaweza kutoka kwenye mzizi kama mzizi wake wa namba nzima. Vizidishi huzidishana tofauti na namba zilizo ndani ya mizizi.",
          example:
            "Kigawo 36 ni mraba kamili (perfect square) wenye mzizi 6, na kubaki 2 chini ya mzizi. Ukaguzi ni kwamba 2 haina kigawo cha mraba kikubwa kuliko 1.",
        },
        quickGo: q("Rahisisha √50.", [
          c("5√2", true, "Kigawo kikubwa cha mraba cha 50 ni 25: √50 = √25 × √2 = 5√2."),
          c(
            "2√5",
            false,
            "Hii inabadilishana mzizi na kizidishi. √50 = √25 × √2 = 5√2, na 2√5 ni takriban 4.47 tu.",
          ),
          c("25√2", false, "√25 ni 5, si 25. Urahisishaji sahihi ni 5√2."),
          c("10√2", false, "10√2 ina mraba 200, si 50. Tumia √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "Ni surd zinazofanana tu zinaweza kujumlishwa",
        paragraphs: [
          "Kujumlisha hufanya kazi kama kukusanya mihula inayofanana: 3√2 + 4√2 = 7√2 kwa sababu kuna nakala saba za √2. Lakini √2 + √3 si √5: kwa desimali √2 + √3 ni takriban 3.146, ilhali √5 ni takriban 2.236. Namba za mizizi zinazofanana ni zile zenye namba ile ile chini ya mzizi baada ya kurahisisha.",
          "Rahisisha kila mzizi kwanza kwa sababu namba ya mzizi (surd) inayoshirikiwa inaweza kujificha: √18 = 3√2 na √8 = 2√2, kwa hiyo √18 + √8 = 5√2. Kama sehemu zilizo chini ya mizizi zinalingana, kusanya vizidishi; kama hazilingani, acha jumla halisi kama ilivyo.",
        ],
        keyTerms: ["namba ya mzizi (surd)"],
        question: "Rahisisha √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 na √8 = 2√2, kwa hiyo jumla ni 5√2."),
          c(
            "√26",
            false,
            "Huwezi kujumlisha namba zilizo chini ya mizizi. Rahisisha kwanza: 3√2 + 2√2 = 5√2.",
          ),
          c(
            "5√10",
            false,
            "Hii inazidisha namba zilizo chini ya mizizi badala ya kuacha √2. Jumla ni 5√2.",
          ),
          c(
            "6√2",
            false,
            "Rahisisha kila mzizi kwanza: √18 = 3√2 na √8 = 2√2. Kisha 3 + 2 = 5, kupata 5√2.",
          ),
        ],
        why: "Rahisisha kuwa 3√2 + 2√2, kisha kusanya vizidishi kupata 5√2.",
        rule:
          "Jumlisha au toa namba za mizizi tu wakati zinafanana: rahisisha kila mzizi kwanza, kisha kusanya vizidishi vya mizizi inayolingana.",
        formula: {
          notation:
            "3√2 + 4√2 = 7√2\n√2 + √3 inabaki kama √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\nukaguzi: √18 ≈ 4.243, √8 ≈ 2.828, jumla ≈ 7.071 = 5√2",
          meaning:
            "Namba za mizizi hufanya kazi kama mihula ya aljebra: mizizi inayolingana ni mihula inayofanana ambayo vizidishi vyake vinajumlishwa. Mizizi isiyolingana haiwezi kuunganishwa kuwa mzizi mmoja.",
          example:
            "Kwa kuwa √18 ≈ 4.243 na √8 ≈ 2.828, jumla ni karibu 7.071, ambayo inalingana na 5√2. Ukaguzi wa desimali unathibitisha namna iliyorahisishwa.",
        },
        quickGo: q("Rahisisha √75 + √12.", [
          c("7√3", true, "√75 = 5√3 na √12 = 2√3, kwa hiyo jumla ni 7√3."),
          c(
            "√87",
            false,
            "Huwezi kujumlisha namba zilizo chini ya mizizi. Rahisisha kuwa 5√3 + 2√3 = 7√3.",
          ),
          c(
            "7√15",
            false,
            "Hii inaunganisha namba zilizo ndani ya mizizi vibaya. Zote mbili hurahisishwa kuwa vizidishi vya √3, kutoa 7√3.",
          ),
          c(
            "5√3",
            false,
            "Hii inahifadhi √75 tu. √12 hurahisishwa kuwa 2√3, kwa hiyo 5√3 + 2√3 = 7√3.",
          ),
        ]),
      },
      {
        heading: "Kuondoa mzizi kwenye asili huhifadhi thamani",
        paragraphs: [
          "Mzizi kwenye asili ya sehemu unaruhusiwa, lakini sehemu kama hizo ni ngumu kulinganisha au kujumlisha. Kuondoa mzizi kwenye asili (rationalise denominator) ni kuiandika upya na namba nzima chini kwa kuzidisha juu na chini kwa kitu kile kile, yaani kuzidisha kwa 1. Kwa 6/√3, zidisha zote kwa √3 kupata 6√3/3 = 2√3.",
          "Asili yenye mihula miwili kama 3 + √2 inahitaji jozi ya mabano yenye ishara tofauti katikati (conjugate): mihula hiyo hiyo miwili na ishara ya kati imebadilishwa, yaani 3 − √2. Zao lao ni 9 − 2 = 7 kwa sababu mihula ya kuvuka inafutana kwa tofauti ya miraba miwili, (a + b)(a − b) = a² − b². Kuzidisha juu na chini hutoa 1/(3 + √2) = (3 − √2)/7; kagua kwamba thamani ya desimali haijabadilika.",
        ],
        keyTerms: [
          "kuondoa mzizi kwenye asili (rationalise denominator)",
          "asili",
          "jozi ya mabano yenye ishara tofauti katikati (conjugate)",
        ],
        question: "Ondoa mzizi kwenye asili ya 1/(3 + √2).",
        choices: [
          c(
            "(3 − √2)/7",
            true,
            "Zidisha juu na chini kwa 3 − √2. Asili inakuwa 9 − 2 = 7, na kubaki (3 − √2)/7.",
          ),
          c(
            "(3 + √2)/7",
            false,
            "Namba ya juu lazima itumie conjugate 3 − √2, si 3 + √2. Jibu ni (3 − √2)/7.",
          ),
          c(
            "(3 − √2)/9",
            false,
            "Asili ni (3 + √2)(3 − √2) = 9 − 2 = 7, si 9. Jibu ni (3 − √2)/7.",
          ),
          c(
            "1/(3 − √2)",
            false,
            "Hii inabadilisha thamani bila kuzidisha juu na chini kwa conjugate ile ile. Kuondoa mzizi hutoa (3 − √2)/7.",
          ),
        ],
        why: "Zidisha juu na chini kwa 3 − √2 ili asili inakuwa 9 − 2 = 7.",
        rule:
          "Ili kuondoa mzizi kwenye asili yenye mihula miwili, zidisha namba ya juu na asili kwa conjugate, ambayo hubadilisha ishara kati ya mihula.",
        formula: {
          notation:
            "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning:
            "Kuzidisha kwa sehemu inayolingana na 1 hubadilisha namna bila kubadilisha thamani. Jozi ya mabano yenye ishara tofauti katikati (conjugate) huondoa mzizi kwenye asili yenye mihula miwili.",
          example:
            "Asili (3 + √2)(3 − √2) ni tofauti ya miraba miwili, kwa hiyo mihula ya mizizi inafutana na kubaki 9 − 2 = 7 tu. Thamani ya desimali kabla na baada ni takriban 0.2265.",
        },
        quickGo: q("Ondoa mzizi kwenye asili ya 8/√2.", [
          c("4√2", true, "Zidisha juu na chini kwa √2: 8√2/2 = 4√2."),
          c(
            "8√2",
            false,
            "Asili inakuwa 2, kwa hiyo 8√2 lazima igawanywe kwa 2 kupata 4√2.",
          ),
          c("4", false, "Namba ya juu bado ina √2. Jibu sahihi ni 4√2, si 4."),
          c("2√2", false, "8 ÷ 2 = 4, kwa hiyo jibu ni 4√2, si 2√2."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza namba ya mzizi (surd) ni nini na kwa nini mzizi halisi unaweza kuwa bora kuliko makadirio ya desimali?",
      "Unaweza kurahisisha mzizi wa mraba kwa kutoa kigawo kikubwa cha mraba (square factor)?",
      "Unaweza kujumlisha au kuzidisha namba za mizizi kwa usahihi na kukusanya zile zinazofanana?",
      "Unaweza kuondoa mzizi kwenye asili yenye muhula mmoja kwa kuzidisha kwa mzizi?",
      "Unaweza kuondoa mzizi kwenye asili yenye mihula miwili kwa kutumia jozi ya mabano yenye ishara tofauti katikati (conjugate) na kukagua thamani?",
    ],
  },

  "completing-square": {
    hook:
      "Patio ni mraba, mita x kwa mita x. Vipande viwili sawa vya upana wa mita 3 vinaenda kando ya pande mbili. Kona ya mita 3 kwa mita 3 inakosekana. Kwa nini kona hiyo ndiyo kipande kinachokamilisha mraba?",
    why:
      "Kukamilisha mraba si kukariri orodha ya hatua. Nusu ya kizidishi cha x ni upana wa kila kipande, na kupiga upana huo mraba hutoa kona inayokosekana. Kuandika umbo lililokamilishwa huonyesha kigeuko (turning point) na hutatua milinganyo ya mraba.",
    sections: [
      {
        heading: "Mraba na vipande viwili sawa huacha pengo",
        paragraphs: [
          "x² + 6x si mraba kamili (perfect square) kwa sababu si mabano yanayozidishwa na yenyewe. x² ni mraba wenye upande x. 6x ni vipande viwili sawa, kila kimoja 3x, kando ya pande mbili. Kugawanya 6 kuwa 3 + 3 hutoa upana wa kipande kama nusu ya kizidishi cha x. Umbo ni mraba pamoja na vipande viwili, likiacha kona ya mraba inayokosekana.",
          "Kona inayokosekana ina mita 3 kwa mita 3 na eneo 9. Kuiongeza hutoa x² + 6x + 9, ambayo ni (x + 3)². Kupanua mabano hutoa x² + 3x + 3x + 9, yaani vipande vinne vilevile. Kupata kona hiyo inayokosekana ndiyo maana ya kukamilisha mraba. Kizidishi 6 kiligawanywa kwa nusu kwa sababu vipande viwili sawa vinaliunda, na kupiga 3 mraba hutoa kona inayokosekana.",
        ],
        keyTerms: ["mraba kamili (perfect square)", "kukamilisha mraba", "kizidishi"],
        question: "Ni namba ipi inayokamilisha mraba wa x² + 6x?",
        choices: [
          c("9", true, "Nusu ya 6 ni 3, na 3² = 9. Kuongeza 9 hutoa (x + 3)²."),
          c(
            "6",
            false,
            "Sita ni kizidishi cha x. Kona inayokosekana ni mraba wa nusu ya kizidishi hicho, 3² = 9.",
          ),
          c(
            "3",
            false,
            "Tatu ni upana wa kipande, yaani nusu ya 6. Kona inayokosekana ina eneo 3 × 3 = 9.",
          ),
          c(
            "36",
            false,
            "Hii inapiga kizidishi kizima 6 mraba. Gawanya kwa nusu kwanza, kisha upige mraba: 3² = 9.",
          ),
        ],
        why:
          "Kona inayokosekana ina upande unaolingana na nusu ya kizidishi cha x, kwa hiyo eneo lake ni 3² = 9.",
        rule: "Kukamilisha mraba wa x² + bx, ongeza mraba wa nusu ya b.",
        formula: {
          notation:
            "x² + 6x\nnusu ya 6 = 3\n(x + 3)² = x² + 6x + 9\nkona inayokosekana = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning:
            "Vipande viwili sawa vina upana unaolingana na nusu ya kizidishi cha x. Kona ni mraba wa nusu hiyo.",
          example:
            "x² + 10x inahitaji nusu ya 10, ambayo ni 5, kisha 5² = 25, kutoa (x + 5)². x² − 8x inahitaji (−4)² = 16, kutoa (x − 4)².",
        },
        quickGo: q("Ni namba ipi inayokamilisha mraba wa x² + 14x?", [
          c("49", true, "Nusu ya 14 ni 7, na 7² = 49, kutoa (x + 7)²."),
          c("14", false, "Kumi na nne ni kizidishi cha x. Unahitaji mraba wa nusu yake."),
          c("7", false, "Saba ni upana wa kipande. Kona inayokosekana ina eneo 7² = 49."),
          c(
            "196",
            false,
            "Hii inapiga kizidishi kizima 14 mraba. Gawanya kwa nusu kwanza, kisha upige mraba: 7² = 49.",
          ),
        ]),
      },
      {
        heading: "Ongeza kona, kisha uondoe tena",
        paragraphs: [
          "Wakati kigezo kisichobadilika (constant) tayari kipo, ongeza mraba unaokamilisha na utoe thamani ile ile katika msemo huo huo ili thamani isibadilike. Kwa x² + 6x + 5, andika upya kama (x² + 6x + 9) − 9 + 5. Kigezo kisichobadilika (constant) ni namba isiyo na x, hapa 5. 9 iliyoongezwa na 9 iliyotolewa vinaghairiana, vikiacha thamani ile ile kwa kila x.",
          "Mraba uliokamilishwa ni (x + 3)² − 4, kwa sababu −9 + 5 = −4. Alama ya nusu hufuata alama ya muhula wa x: x² − 6x hutumia (x − 3)² na kutoa 9. Unaweza kukagua kwa kupanua tena: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Kila mara panua mabano kukagua alama.",
        ],
        keyTerms: ["kigezo kisichobadilika (constant)", "panua"],
        question: "Andika x² + 6x + 5 katika umbo la mraba uliokamilishwa.",
        choices: [
          c(
            "(x + 3)² − 4",
            true,
            "Ongeza na utoe 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4.",
          ),
          c(
            "(x + 3)² − 9",
            false,
            "Hii inatoa 9 lakini inaacha +5 ya awali. Unganisha pia −9 + 5 = −4.",
          ),
          c(
            "(x + 3)² + 5",
            false,
            "Hii inahifadhi +5 bila kutoa 9 iliyoongezwa. Thamani ingekuwa kubwa mno.",
          ),
          c(
            "(x + 6)² − 31",
            false,
            "Mabano yanatumia kizidishi kizima 6 badala ya nusu yake. Nusu ya 6 ni 3.",
          ),
        ],
        why: "Ongeza 9 ndani ya mraba na utoe 9 nje, kisha unganisha −9 + 5 = −4.",
        rule:
          "Kamilisha mraba kwa kuongeza na kutoa kona; kisha unganisha vigezo visivyobadilika vilivyobaki.",
        formula: {
          notation:
            "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning:
            "Kuongeza na kutoa mraba ule ule huifanya msemo sawa na wa awali. Alama iliyo ndani ya mabano hufuata alama ya muhula wa x.",
          example:
            "Kwa x² − 8x + 11, nusu ya −8 ni −4, ambayo mraba wake ni 16. Umbo ni (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Andika x² + 10x + 7 katika umbo la mraba uliokamilishwa.", [
          c(
            "(x + 5)² − 18",
            true,
            "Nusu ya 10 ni 5 na 5² = 25. Kisha 7 − 25 = −18, kutoa (x + 5)² − 18.",
          ),
          c(
            "(x + 5)² − 25",
            false,
            "Hii inatoa 25 lakini inaacha +7 ya awali. Unganisha 7 − 25 = −18.",
          ),
          c(
            "(x + 5)² + 7",
            false,
            "Hii inahifadhi +7 na kusahau kutoa 25 iliyokamilisha mraba.",
          ),
          c("(x + 5)² − 7", false, "Kigezo kisichobadilika cha nje ni 7 − 25 = −18, si −7."),
        ]),
      },
      {
        heading: "Mraba uliokamilishwa huonyesha kigeuko",
        paragraphs: [
          "Mraba huwa hauna hasi kamwe. Kwa y = (x + 3)² − 4, thamani ndogo zaidi ya (x + 3)² ni sifuri, inayopatikana kwenye x = −3. Hivyo msemo wote una kiwango cha chini cha −4 kwenye x hiyo, ambayo inatoa kigeuko (turning point) au kilele (−3, −4). Mstari wima unaopita kwenye kigeuko ni mhimili wa ulinganifu, hapa x = −3, na mkunjo huakisi kila upande.",
          "Kama mraba unatolewa, kigeuko ni kiwango cha juu. Kwa y = 5 − (x − 2)², mraba ni angalau sifuri na unatolewa, kwa hiyo thamani kubwa zaidi ni 5 wakati x = 2. Alama iliyo mbele ya mabano huamua kama ni kiwango cha chini au cha juu, na alama iliyo ndani ya mabano hutoa ratibu ya x ya kilele ikiwa na alama kinyume.",
        ],
        keyTerms: ["kigeuko (turning point)", "kilele", "mhimili wa ulinganifu"],
        question: "Ni thamani ipi ndogo zaidi ya y = (x + 3)² − 4?",
        choices: [
          c(
            "−4",
            true,
            "Mraba ni mdogo zaidi kwenye x = −3, ambapo ni sifuri, kwa hiyo y hufikia kiwango cha chini −4.",
          ),
          c(
            "3",
            false,
            "Tatu inahusiana na ratibu ya x, si thamani ndogo zaidi. Ratibu ya x ni −3 na y ni −4.",
          ),
          c(
            "−3",
            false,
            "−3 ni ratibu ya x ambapo kiwango cha chini kinatokea, si thamani yenyewe ndogo zaidi.",
          ),
          c("4", false, "Kigezo kisichobadilika ni −4, kwa hiyo kiwango cha chini ni −4, si 4."),
        ],
        why: "Mabano yana thamani sifuri kwenye x = −3, kwa hiyo thamani ndogo zaidi ya y ni −4.",
        rule:
          "Mraba uliokamilishwa (x + p)² + q una kilele (−p, q), ambayo ni kiwango cha chini wakati mraba unaongezwa na kiwango cha juu wakati unatolewa.",
        formula: {
          notation:
            "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nkiwango cha chini −4 kwenye x = −3 → kilele (−3, −4)\nmhimili wa ulinganifu: x = −3\ny = 5 − (x − 2)² ina kiwango cha juu 5 kwenye x = 2",
          meaning:
            "Mabano yanaweza kuwa sifuri lakini hayakuwa hasi kamwe. Kigezo kisichobadilika baada ya mabano huamua thamani ndogo au kubwa zaidi.",
          example:
            "Kwa y = (x − 4)² − 5, mabano yana thamani sifuri kwenye x = 4, kwa hiyo kiwango cha chini ni −5 kwenye kilele (4, −5).",
        },
        quickGo: q("Ni thamani ipi kubwa zaidi ya y = 7 − (x − 1)²?", [
          c(
            "7",
            true,
            "Mraba una thamani sifuri kwenye x = 1, na kutoa sifuri huacha thamani kubwa zaidi iwezekanayo, 7.",
          ),
          c("1", false, "Moja ni ratibu ya x ambapo kiwango cha juu kinatokea, si thamani kubwa zaidi."),
          c("−1", false, "Kutoa mraba hakuwezi kufanya y kuzidi 7. Kiwango cha juu ni 7."),
          c("6", false, "Sita ni thamani kwenye x = 0, si kiwango cha juu. Mraba ni sifuri kwenye x = 1, kutoa 7."),
        ]),
      },
      {
        heading: "Hatua hiyo hiyo hutatua milinganyo",
        paragraphs: [
          "Kukamilisha mraba pia hutatua milinganyo ya mraba ambayo hayatenganishwi kwa vigawo. Kwa x² + 4x + 1 = 0, andika upande wa kushoto kama (x + 2)² − 3 = 0, kwa hiyo (x + 2)² = 3. Kila namba chanya ina mizizi miwili ya mraba, chanya na hasi, kwa hiyo x + 2 = √3 au x + 2 = −√3. Hii hutoa x = −2 + √3 au x = −2 − √3. Kuchukua mzizi chanya tu hupoteza suluhu moja.",
          "Fomula ya mraba ni mchakato huo huo uliofanywa mara moja kwa herufi a, b na c. Inajumuisha ± kwa sababu mlinganyo wa mraba una mizizi miwili ya mlinganyo. Sehemu iliyo chini ya mzizi wa mraba ni kibaguzi (discriminant), kinachoamua kama kuna mizizi miwili halisi tofauti, mzizi mmoja unaorudiwa au hakuna mzizi halisi. Jibu lililoandikwa kwa mzizi ni jibu halisi na linaweza kuachwa katika namna hiyo.",
        ],
        keyTerms: ["kukamilisha mraba", "kibaguzi (discriminant)"],
        question: "Tatua x² + 4x + 1 = 0 kwa kukamilisha mraba.",
        choices: [
          c(
            "x = −2 ± √3",
            true,
            "Kukamilisha mraba hutoa (x + 2)² = 3, kwa hiyo x + 2 = ±√3 na x = −2 ± √3.",
          ),
          c(
            "x = −2 ± 3",
            false,
            "Mraba ni sawa na 3, kwa hiyo chukua mzizi wa mraba wa 3, si 3 yenyewe.",
          ),
          c(
            "x = 2 ± √3",
            false,
            "Ratibu ya x ina alama kinyume na ya mabano: x + 2 = ±√3 hutoa x = −2 ± √3.",
          ),
          c(
            "x = −4 ± √3",
            false,
            "Nusu ya 4 ni 2, kwa hiyo mabano ni (x + 2)², si (x + 4)².",
          ),
        ],
        why:
          "Kamilisha mraba, tenga mraba, na uchukue mizizi yote miwili ya mraba, chanya na hasi.",
        rule:
          "Ili kutatua kwa kukamilisha mraba, tenga mraba, chukua mizizi yote miwili ya mraba, kisha rahisisha kila mzizi.",
        formula: {
          notation:
            "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning:
            "Kuhamisha kigezo kisichobadilika upande mwingine hutenga mraba kamili (perfect square). Kuchukua mizizi yote miwili ya mraba hutoa suluhu mbili, zilizoandikwa kwa alama ±.",
          example:
            "Kwa x² + 6x + 2 = 0, kukamilisha mraba hutoa (x + 3)² = 7, kwa hiyo x = −3 + √7 au x = −3 − √7.",
        },
        quickGo: q("Tatua x² + 2x − 4 = 0 kwa kukamilisha mraba.", [
          c(
            "x = −1 ± √5",
            true,
            "Nusu ya 2 ni 1, kwa hiyo (x + 1)² − 1 − 4 = 0 hutoa (x + 1)² = 5 na x = −1 ± √5.",
          ),
          c(
            "x = 1 ± √5",
            false,
            "Mabano x + 1 = 0 hutoa x = −1, kwa hiyo alama kabla ya 1 ni hasi.",
          ),
          c(
            "x = −1 ± 5",
            false,
            "Mraba ni sawa na 5, kwa hiyo chukua mzizi wa mraba wa 5, si 5 yenyewe.",
          ),
          c(
            "x = −2 ± √5",
            false,
            "Nusu ya 2 ni 1, kwa hiyo mabano ni (x + 1)², si (x + 2)².",
          ),
        ]),
      },
    ],
    summary: [
      "x² + bx ni mraba wenye upande x pamoja na vipande viwili sawa. Nusu ya b ni upana wa kipande, na mraba wake ni kona inayokosekana.",
      "Kukamilisha mraba, ongeza kona ndani ya mabano na utoe namba ile ile nje. Kisha unganisha vigezo visivyobadilika.",
      "Umbo (x + p)² + q lina kigeuko (turning point) kwenye (−p, q). Mraba huwa hauna hasi kamwe.",
      "Kutatua kwa njia hii hutengeneza mraba kamili (perfect square) na kuchukua mizizi yote miwili ya mlinganyo.",
    ],
  },
};
