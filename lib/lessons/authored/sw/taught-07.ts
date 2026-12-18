import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    hook:
      "Maya ananunua daftari tatu na kalamu moja kwa £5 na analipa £20 kwa jumla. Kama daftari moja linagharimu x pauni, jumla hutoa mlinganyo 3x + 5 = 20. Kutatua mlinganyo ni kupata thamani ya x inayoweka pande zote mbili sawa. Ni utendaji upi unaorejesha hatua mbili zilizojenga upande wa kushoto?",
    why:
      "Mlinganyo unasema kwamba pande mbili zina thamani sawa, kama mizani iliyosawazishwa. Kubadilisha upande mmoja peke yake huvunja kauli hiyo. Ili kutatua, acha kisichojulikana peke yake kwa kutumia utendaji kinyume (inverse) ule ule pande zote mbili, ukirejesha hatua kwa mpangilio wa kinyume. Kuingiza namba jibu katika mlinganyo wa awali hukagua suluhisho.",
    sections: [
      {
        heading: "Mlinganyo ni mizani, na kila hatua lazima iuweke sawa",
        paragraphs: [
          "Usemi kama 3x + 5 hauna alama ya sawa. Usemi huo umejengwa kutoka x kwa kuzidisha kwa 3 kisha kuongeza 5. Mlinganyo kama 3x + 5 = 20 unasema kwamba jibu ni 20. Ili kutatua, rejesha hatua kwa mpangilio wa kinyume kwa kutumia utendaji kinyume (inverse). Toa 5 pande zote mbili, kisha gawanya pande zote mbili kwa 3.",
          "Kila utendaji lazima ufanye kazi kwenye upande mzima wa pande zote mbili ili mizani ibaki sawa. Kuongeza 7 pande zote mbili za 4x − 7 = 17 hutoa 4x = 24, na kugawanya pande zote mbili kwa 4 hutoa x = 6. Kugawanya kwa sifuri hakuruhusiwi kamwe. Kuandika utendaji pande zote mbili hufanya kila hatua kuwa sababu, si alama inayoruka juu ya alama ya sawa.",
        ],
        keyTerms: ["mlinganyo", "usemi", "utendaji kinyume", "mizani"],
        question: "Hatua ya kwanza ya kutatua 3x + 5 = 20 ni ipi?",
        choices: [
          c("Toa 5 pande zote mbili", true, "5 iliongezwa mwisho, kwa hiyo toa 5 pande zote mbili ili kupata 3x = 15."),
          c("Gawanya upande wa kushoto peke yake kwa 3", false, "Kugawanya upande mmoja peke yake huvunja mizani. Kinyume cha kuongeza 5 ni kutoa 5, na hutumika pande zote mbili."),
          c("Toa 3x pande zote mbili", false, "Hii huondoa muhula wa x unaokusudia kuubaki nao. Badala yake rejesha ule wa kuongeza 5 na kuzidisha kwa 3."),
          c("Ongeza 5 pande zote mbili", false, "Kuongeza 5 huongeza upande wa kushoto badala ya kurejesha ule 5 uliokuwepo."),
        ],
        why: "Kujumlisha kulifanyika mwisho, kwa hiyo toa 5 pande zote mbili kabla ya kugawanya kwa 3.",
        rule: "Mlinganyo ni mizani: tumia utendaji kinyume ule ule pande zote mbili ili pande zibaki sawa.",
        formula: {
          notation:
            "3x + 5 = 20\ntoa 5: 3x = 15\ngawanya kwa 3: x = 5\nkagua: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning:
            "Kila hatua hutumia utendaji kinyume mmoja pande zote mbili. Alama ya sawa hukaa kweli kwenye kila mstari.",
          example:
            "Kwa 4x − 7 = 17, ongeza 7 pande zote mbili ili kupata 4x = 24, kisha gawanya pande zote mbili kwa 4 ili kupata x = 6.",
        },
        quickGo: q("Tatua 4x + 3 = 31.", [
          c("x = 7", true, "Toa 3 pande zote mbili ili kupata 4x = 28, kisha gawanya kwa 4 ili kupata x = 7."),
          c("x = 28", false, "Hii inaishia kwenye 4x = 28. x bado ina kizidishi 4 na lazima igawanywe kwa 4."),
          c("x = 8", false, "Kagua: 4 × 8 + 3 = 35, si 31. Kutoa 3 hutoa 28, na 28 ÷ 4 = 7."),
          c("x = 6", false, "Kagua: 4 × 6 + 3 = 27, si 31. Suluhisho sahihi ni 7."),
        ]),
      },
      {
        heading: "Rejesha utendaji kwa mpangilio wa kinyume",
        paragraphs: [
          "Mpangilio ni muhimu unaporejesha utendaji. Katika 2x + 9 = 21, x ilizidishwa kwa 2 kisha 9 ikaongezwa. Kurejesha kwa mpangilio wa kinyume, toa 9 kwanza kwa sababu kujumlisha kulifanyika mwisho: 2x = 12. Kisha gawanya kwa 2 ili kupata x = 6. Kugawanya kwa 2 kwanza pia huweka mizani sawa, lakini huacha x + 4.5 = 10.5 na kunahitaji hatua nyingine.",
          "Kila hatua hutumia utendaji kinyume. Kizidishi ni namba iliyo mbele ya x. Katika 5 − 2x = 11, muhula wa x unatolewa, kwa hiyo kuongeza 2x pande zote mbili ni hatua safi ya kwanza: 5 = 11 + 2x. Toa 11 ili kupata −6 = 2x, kisha gawanya kwa 2 ili kupata x = −3. Njia zaidi ya moja inaweza kufanya kazi, lakini kila njia lazima iweke mizani sawa na kuishia na kisichojulikana peke yake.",
        ],
        keyTerms: ["kizidishi", "utendaji kinyume", "mpangilio wa kinyume"],
        question: "Tatua 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Ongeza 2x pande zote mbili: 5 = 11 + 2x. Toa 11: −6 = 2x. Gawanya kwa 2: x = −3."),
          c("x = 3", false, "Kagua: 5 − 2 × 3 = −1, si 11. Suluhisho ni hasi."),
          c("x = −8", false, "Kagua: 5 − 2 × (−8) = 21, si 11. −8 ilitokana na kosa la ishara."),
          c("x = 8", false, "Kagua: 5 − 2 × 8 = −11. Ishara na thamani zote mbili si sahihi."),
        ],
        why: "Kuongeza 2x hutenganisha muhula chanya wa x, kisha kutoa 11 na kugawanya kwa 2 hutoa x = −3.",
        rule: "Rejesha utendaji kwa mpangilio wa kinyume ukitumia utendaji kinyume pande zote mbili.",
        formula: {
          notation:
            "5 − 2x = 11\nongeza 2x: 5 = 11 + 2x\ntoa 11: −6 = 2x\ngawanya kwa 2: x = −3\nkagua: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning:
            "Kuongeza 2x pande zote mbili hufanya muhula wa x kuwa chanya. Kisha utendaji hurejeshwa kwa mpangilio wa kinyume.",
          example:
            "Kwa 2x + 9 = 21, toa 9 kwanza ili kupata 2x = 12, kisha gawanya kwa 2 ili kupata x = 6.",
        },
        quickGo: q("Tatua 7 − 3x = 4.", [
          c("x = 1", true, "Ongeza 3x pande zote mbili: 7 = 4 + 3x. Toa 4: 3 = 3x. Gawanya kwa 3: x = 1."),
          c("x = 3", false, "Hii inaishia kwenye 3 = 3x na kusoma x kama 3. Gawanya pande zote mbili kwa 3 ili kupata x = 1."),
          c("x = −1", false, "Kagua: 7 − 3(−1) = 10, si 4. Suluhisho ni chanya."),
          c("x = 11/3", false, "Hii inajumlisha 7 + 4 badala ya kutoa. Hatua ni 7 − 4 = 3, ambayo hutoa 3 = 3x na x = 1."),
        ]),
      },
      {
        heading: "Visichojulikana pande zote mbili: kusanya mihula ya x kwanza",
        paragraphs: [
          "Wakati x inaonekana pande zote mbili, kusanya mihula ya x upande mmoja na namba upande mwingine. Katika 5x + 3 = 2x + 18, toa 2x pande zote mbili ili kupata 3x + 3 = 18. Kisha toa 3 ili kupata 3x = 15, na gawanya kwa 3 ili kupata x = 5. Kutoa muhula mdogo wa x kawaida huacha kizidishi chanya, ambacho ni rahisi kutumia.",
          "Mabano huongeza hatua, si kanuni mpya. Katika 3(x + 2) = 15, unaweza kupanua mabano ili kupata 3x + 6 = 15 na kutatua, au gawanya pande zote mbili kwa 3 kwanza ili kupata x + 2 = 5. Njia zote mbili ni sahihi. Kila njia lazima iishie na kisichojulikana peke yake. Chagua njia inayofanya namba kuwa rahisi, kisha kuingiza jibu tena kukagua.",
        ],
        keyTerms: ["kisichojulikana", "muhula", "mabano"],
        question: "Tatua 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Toa 2x: 3x + 3 = 18. Toa 3: 3x = 15. Gawanya kwa 3: x = 5."),
          c("x = 15", false, "Hii inaishia kwenye 3x = 15. x bado ina kizidishi 3, kwa hiyo gawanya kwa 3 ili kupata 5."),
          c("x = 3", false, "Kagua: 5 × 3 + 3 = 18 na 2 × 3 + 18 = 24. Pande hazilingani."),
          c("x = 7", false, "Kagua: 5 × 7 + 3 = 38 na 2 × 7 + 18 = 32. Pande hazilingani."),
        ],
        why: "Kutoa 2x hukusanya mihula ya x; kisha kutoa 3 na kugawanya kwa 3 huacha x = 5.",
        rule: "Kusanya mihula ya x upande mmoja na namba upande mwingine, kisha rejesha utendaji unaobaki.",
        formula: {
          notation:
            "5x + 3 = 2x + 18\ntoa 2x: 3x + 3 = 18\ntoa 3: 3x = 15\ngawanya kwa 3: x = 5\nkagua: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning:
            "Utendaji hufanya kazi kwenye upande mzima, kwa hiyo kutoa 2x huuondoa upande wa kulia na kuacha mihula ya x imekusanywa upande wa kushoto.",
          example:
            "Kwa 7x − 4 = 3x + 12, toa 3x ili kupata 4x − 4 = 12, ongeza 4 ili kupata 4x = 16, kisha gawanya kwa 4 ili kupata x = 4.",
        },
        quickGo: q("Tatua 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Toa 3x: 5x + 1 = 31. Toa 1: 5x = 30. Gawanya kwa 5: x = 6."),
          c("x = 30", false, "Hii inaishia kwenye 5x = 30. Gawanya pande zote mbili kwa 5 ili kupata x = 6."),
          c("x = 5", false, "Kagua: 8 × 5 + 1 = 41 na 3 × 5 + 31 = 46. Pande hazilingani."),
          c("x = 7", false, "Kagua: 8 × 7 + 1 = 57 na 3 × 7 + 31 = 52. Pande hazilingani."),
        ]),
      },
      {
        heading: "Kuingiza namba: ukaguzi ni sehemu ya suluhisho",
        paragraphs: [
          "Suluhisho ni thamani inayofanya mlinganyo wa awali kuwa kweli. Kuingiza namba (substitution) ni kuweka thamani hiyo kwenye mlinganyo wa awali mahali pa herufi. Kwa x = 5 katika 3x + 5 = 20, upande wa kushoto unakuwa 3 × 5 + 5 = 20, unaolingana na upande wa kulia. Ukaguzi hukamata makosa ya ishara, makosa ya hesabu na makosa ya kukusanya mihula.",
          "Ukaguzi pia huonyesha kwa nini usemi wa 'sogeza upande na ubadili ishara' haukamiliki. Njia hiyo fupi hufanya kazi kwa muhula ulioongezwa au kutolewa, lakini hauelezi kuzidisha, kugawanya au mabano. Taja utendaji kinyume na uutumie pande zote mbili. Kwa njia hiyo hoja hiyo hiyo hufanya kazi kwa kila mlinganyo, na kuingiza namba mwishoni huthibitisha kwamba jibu linatosheleza mlinganyo wa awali.",
        ],
        keyTerms: ["kuingiza namba", "utendaji kinyume"],
        question: "Thamani ipi ni suluhisho la 3x + 5 = 20?",
        choices: [
          c("x = 5", true, "Kuingiza 5: 3 × 5 + 5 = 20, inayolingana na upande wa kulia."),
          c("x = 3", false, "Kuingiza 3: 3 × 3 + 5 = 14, si 20."),
          c("x = 15", false, "Kumi na tano ni 3x baada ya kutoa 5, si x yenyewe. Gawanya kwa 3 ili kupata 5."),
          c("x = 20", false, "Kuingiza 20: 3 × 20 + 5 = 65, si 20."),
        ],
        why: "Kuingiza x = 5 hufanya upande wa kushoto kuwa 20, sawa na upande wa kulia wa mlinganyo.",
        rule: "Suluhisho hufanya mlinganyo wa awali kuwa kweli, kwa hiyo liingize tena kwenye mlinganyo wa awali ili kukagua.",
        formula: {
          notation:
            "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nx = 3 si sahihi → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 kagua: 7(3) − 2 = 19",
          meaning:
            "Kuingiza thamani inayowezekana kwenye mlinganyo wa awali hukagua pande zote mbili. Kutolingana kunamaanisha kwamba thamani hiyo si suluhisho.",
          example:
            "Kwa 7x − 2 = 19, kutatua hutoa x = 3, na kuingiza namba hutoa 7 × 3 − 2 = 19, inayolingana.",
        },
        quickGo: q("Uingizaji upi unaonyesha kwamba x = 6 inakidhi 4x − 7 = 17?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Kubadilisha x na 6 hutoa 24 − 7 = 17, inayolingana na upande wa kulia."),
          c("4(6) − 7 = 24", false, "Hii inaishia baada ya kuzidisha na haitoi 7. Upande wa kushoto ni 17."),
          c("6(4) + 7 = 31", false, "Hii inaongeza 7 badala ya kutoa, kwa hiyo haikokotoi mlinganyo kama ulivyoandikwa."),
          c("4 + 6 − 7 = 3", false, "Hii inajumlisha 4 na 6 badala ya kuzidisha. 4x inamaanisha 4 × x."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza kwa nini utendaji ule ule hufanywa pande zote mbili za mlinganyo?",
      "Unaweza kurejesha utendaji kwa mpangilio wa kinyume ili kutatua mlinganyo?",
      "Unaweza kukusanya visichojulikana pande zote mbili na kushughulikia mabano?",
      "Unaweza kuingiza jibu tena kwenye mlinganyo ili kulikagua?",
    ],
  },
  coordinates: {
    hook:
      "Mji umeundwa kwa mpangilio wa gridi. Kituo cha reli kiko katikati. Rafiki mmoja anatuma ujumbe 'tukutane (3, 2)' na mwingine anatuma (2, 3). Ni mahali pamoja?",
    why:
      "Gridi hubadilisha jozi ya namba kuwa mahali na hubadilisha mlinganyo kuwa seti ya maeneo. Ratibu hukuruhusu kupanga pointi, kujaribu kama pointi iko kwenye mstari, na kusoma mahali mistari miwili inakutana.",
    sections: [
      {
        heading: "Jozi ni safari: mlalo kwanza, kisha wima",
        paragraphs: [
          "Jozi ya ratibu (x, y) ni safari kuanzia kipenyo cha shoka (origin) (0, 0). Namba ya kwanza, x, husogea kwa mlalo; namba ya pili, y, husogea kwa wima. Kwa hiyo (3, −2) inamaanisha sehemu tatu kulia na mbili chini, wakati (−3, 2) inamaanisha tatu kushoto na mbili juu.",
          "Shoka mbili hugawanya ubapa kuwa robo nne (quadrants). Ishara hutoa mwelekeo: x chanya ni kulia, x hasi ni kushoto, y chanya ni juu na y hasi ni chini. Ratibu ya sifuri inamaanisha hakuna mwendo kwenye shoka hilo, kwa hiyo (0, 3) iko kwenye shoka la wima na (4, 0) iko kwenye shoka la mlalo. Kubadilishana namba mbili huakisi pointi kwenye mstari y = x.",
        ],
        keyTerms: ["ratibu", "kipenyo cha shoka", "robo", "shoka la wima"],
        question: "Pointi ipi iko sehemu 3 kushoto na sehemu 2 chini kutoka kipenyo cha shoka?",
        choices: [
          c("(−3, −2)", true, "Kushoto hufanya x kuwa hasi, −3. Chini hufanya y kuwa hasi, −2. Mwendo wa mlalo huja kwanza."),
          c("(−2, −3)", false, "Hii inabadilishana mwendo: 2 kushoto na 3 chini. Ratibu ya mlalo lazima ije kwanza."),
          c("(3, −2)", false, "Hii husogea kulia, si kushoto. Kushoto hufanya ratibu ya x kuwa hasi."),
          c("(−3, 2)", false, "Hii husogea juu, si chini. Chini hufanya ratibu ya y kuwa hasi."),
        ],
        why: "Kushoto inamaanisha x hasi na chini inamaanisha y hasi, huku ratibu ya mlalo ikiandikwa kwanza.",
        rule: "Jozi iliyopangwa (x, y) husogea mlalo kwanza kisha wima kuanzia kipenyo cha shoka, kwa hiyo mpangilio ni anwani.",
        formula: {
          notation:
            "(3, −2) = 3 kulia, 2 chini\n(−3, 2) = 3 kushoto, 2 juu\n(0, −4) = 0 mlalo, 4 chini",
          meaning:
            "Ishara ya kila ratibu hutoa mwelekeo wake kutoka kipenyo cha shoka. Ratibu ya sifuri inamaanisha pointi hubaki kwenye shoka lingine.",
          example:
            "(3, −2) iko kwenye robo ya chini-kulia kwa sababu x ni chanya na y ni hasi. (0, −4) iko kwenye shoka la wima kwa sababu hakuna mwendo wa mlalo.",
        },
        quickGo: q("Pointi ipi iko kwenye shoka la y?", [
          c("(0, 5)", true, "Kwa x = 0 hakuna mwendo wa mlalo, kwa hiyo pointi hukaa kwenye shoka la wima la y, sehemu tano juu."),
          c("(5, 0)", false, "Kwa y = 0 hakuna mwendo wa wima, kwa hiyo pointi hii iko kwenye shoka la mlalo la x."),
          c("(2, 5)", false, "Ratibu zote mbili si sifuri, kwa hiyo pointi hii iko kwenye robo ya juu-kulia."),
          c("(−3, −5)", false, "Ratibu zote mbili si sifuri, kwa hiyo pointi hii iko kwenye robo ya chini-kushoto."),
        ]),
      },
      {
        heading: "Mlinganyo ni kanuni ya pointi zinazomhusu",
        paragraphs: [
          "Mlinganyo kama y = 2x + 1 ni kanuni. Chagua x, izidishishe mara mbili na uongeze moja ili kupata y inayolingana. Orodha ya thamani hurekodi jozi hizo; kuzipanga na kuziunganisha hutoa mstari ulionyooka kwa sababu kila hatua ya 1 katika x huongeza kiasi kile kile katika y.",
          "Pointi iko kwenye mstari hasa wakati ratibu zake zinakidhi mlinganyo. Kubadilisha namba ya x kwenye mlinganyo na ulinganishe jibu na y ya pointi. Kikato ambapo mstari huvuka shoka la wima hupatikana kwa kuweka x = 0; kuvuka kwa shoka la mlalo hupatikana kwa kutatua y = 0.",
        ],
        keyTerms: ["mlinganyo", "kikato", "kubadilisha namba"],
        question: "Kwa y = 2x + 1, thamani ya y ni ipi wakati x = 2?",
        choices: [
          c("5", true, "Badilisha x = 2: 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "Hii huzidisha 2 mara mbili na kusahau kuongeza 1. Kanuni ni 2x + 1, inayotoa 5."),
          c("3", false, "Hii inajumlisha 2 na 1 bila kuzidisha 2 mara mbili. Kanuni inasema 2 × 2 + 1 = 5."),
          c("6", false, "Hii inaongeza 2 badala ya 1 baada ya kuzidisha mara mbili. 2 × 2 + 1 = 5."),
        ],
        why: "Badilisha x = 2 kwenye y = 2x + 1 ili kupata y = 4 + 1 = 5.",
        rule: "Mlinganyo ni kanuni ya pointi zilizo kwenye mstari wake, na pointi inamhusu tu wakati ratibu zake zinakidhi mlinganyo.",
        formula: {
          notation:
            "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\njaribu (2, 4): 2(2) + 1 = 5 ≠ 4",
          meaning:
            "Kubadilisha kila x hutoa y yake inayolingana na hutengeneza orodha ya thamani. Kubadilisha huko huko hujaribu kama pointi iko kwenye mstari.",
          example:
            "(2, 5) iko kwenye y = 2x + 1 kwa sababu 2(2) + 1 = 5. Pointi (2, 4) iko sehemu moja chini ya mstari, na kikato ni (0, 1).",
        },
        quickGo: q("Je, (3, 4) iko kwenye mstari y = 2x − 1?", [
          c("Hapana, kwa sababu 2(3) − 1 = 5, si 4.", true, "Kubadilisha x = 3 hutoa y = 5, kwa hiyo pointi (3, 4) iko sehemu moja chini ya mstari."),
          c("Ndiyo, kwa sababu 2(3) − 1 = 4.", false, "2 × 3 = 6 na 6 − 1 = 5, si 4. Pointi haikidhi mlinganyo."),
          c("Ndiyo, kwa sababu x na y vinatofautiana kwa 1.", false, "Kanuni y = 2x − 1 si kanuni y = x + 1. Kubadilisha hutoa 5, si 4."),
          c("Hapana, kwa sababu kanuni hutoa y = 3 wakati x = 3.", false, "Kanuni hutoa 2(3) − 1 = 5. Ni kweli kwamba (3, 4) haiko kwenye mstari, lakini kwa sababu isiyo sahihi."),
        ]),
      },
      {
        heading: "Mistari ya mlalo na wima huweka ratibu moja",
        paragraphs: [
          "Mstari ambao mlinganyo wake una y tu huweka urefu. Kila pointi kwenye y = 3 ina y = 3 bila kujali x yake, kwa hiyo mstari ni mstari wa mlalo. Mstari ambao mlinganyo wake una x tu huweka mahali pa mlalo, kwa hiyo x = −2 ni mstari wa wima.",
          "Shoka ni wazo lile lile: shoka la mlalo la x ni y = 0 na shoka la wima la y ni x = 0, kwa hiyo kila shoka ni mahali ambapo ratibu moja daima ni sifuri. Mstari kama y = 2x hupitia kipenyo cha shoka kwa sababu x = 0 hutoa y = 0; y = 2x + 1 haupiti, na kikato chake ni 1.",
        ],
        keyTerms: ["shoka la mlalo", "shoka la wima", "ratibu", "kikato"],
        question: "Mstari upi ni wa wima?",
        choices: [
          c("x = 4", true, "Kila pointi kwenye x = 4 ina mahali pa mlalo 4, kwa hiyo mstari huenda juu na chini moja kwa moja."),
          c("y = 4", false, "Kila pointi kwenye y = 4 ina urefu 4, kwa hiyo mstari huu huenda kushoto kwenda kulia na ni wa mlalo."),
          c("y = 2x", false, "Kanuni hii huunganisha kila x na thamani yake mara mbili, kwa hiyo huchora mstari unaoinama kupitia kipenyo cha shoka."),
          c("x + y = 0", false, "Hii inaweza kupangwa upya kuwa y = −x, ambao ni mstari unaoinama kupitia kipenyo cha shoka, si wa wima."),
        ],
        why: "Mstari wenye x isiyobadilika na y huru huenda kwa wima, kwa hiyo x = 4 ni wa wima.",
        rule: "Mlinganyo unaoweka y hutoa mstari wa mlalo, na mlinganyo unaoweka x hutoa mstari wa wima.",
        formula: {
          notation:
            "y = 3: (0, 3), (2, 3), (−1, 3)   mlalo\nx = −2: (−2, 0), (−2, 3), (−2, −1)   wima\nmakutano: (−2, 3)",
          meaning:
            "Ratibu iliyotajwa kwenye mlinganyo imekamatwa na nyingine iko huru. y iliyokamatwa hutoa mstari wa mlalo; x iliyokamatwa hutoa mstari wa wima.",
          example:
            "Mstari wa mlalo y = 3 na mstari wa wima x = −2 hukutana kwenye (−2, 3), pointi moja yenye thamani zote mbili zilizokamatwa.",
        },
        quickGo: q("Mistari y = −1 na x = 4 hukutana wapi?", [
          c("(4, −1)", true, "Kila pointi kwenye makutano ina x = 4 na y = −1, kwa hiyo pointi ni (4, −1)."),
          c("(−1, 4)", false, "Hii inabadilishana ratibu. x ni 4 na y ni −1, zilizoandikwa (4, −1)."),
          c("(4, 1)", false, "Hii inatumia +1 badala ya −1 kwa y. Mstari ni y = −1."),
          c("(−4, 1)", false, "Hii inabadilisha ishara za ratibu zote mbili. Milinganyo huweka x = 4 na y = −1."),
        ]),
      },
      {
        heading: "Makutano ni jozi inayokidhi kanuni zote mbili",
        paragraphs: [
          "Mahali mistari miwili inakutana, pointi ile ile iko kwenye yote miwili, kwa hiyo ratibu zake zinakidhi milinganyo yote miwili kwa wakati mmoja. Sawazisha kanuni mbili ili kupata makutano. Kwa y = x + 3 na y = 2x + 1, x + 3 = 2x + 1 hutoa x = 2 na kisha y = 5. Kubadilisha namba tena huthibitisha kwamba kanuni zote mbili hutoa y ile ile.",
          "Makutano hayo ni suluhisho la mlinganyo wa pande mbili (simultaneous equations), na grafu ni picha ya jibu hilo. Grafu huwa ya kuaminika kama shoka zake zilivyo: kama vipimo vya mlalo na wima vinatofautiana, mteremko unaonekana unaweza kupotosha. Taja shoka, kagua vipimo, na tumia kubadilisha namba kutatua dai lolote.",
        ],
        keyTerms: ["mlinganyo wa pande mbili", "ratibu", "kubadilisha namba"],
        question: "Mistari y = x + 3 na y = 2x + 1 hukutana wapi?",
        choices: [
          c("(2, 5)", true, "Kwenye makutano, x + 3 = 2x + 1, kwa hiyo x = 2. Kanuni zote mbili hutoa y = 5."),
          c("(5, 2)", false, "Hii inabadilishana ratibu. Makutano yana x = 2 na y = 5."),
          c("(1, 4)", false, "Kwa x = 1 kanuni ya kwanza hutoa 4 lakini ya pili hutoa 3, kwa hiyo mistari bado haijakutana."),
          c("(2, 4)", false, "Kwa x = 2 kanuni ya kwanza hutoa 5 na ya pili hutoa 5, kwa hiyo makutano ni (2, 5), si (2, 4)."),
        ],
        why: "Sawazisha kanuni mbili ili kupata x + 3 = 2x + 1, inayotoa x = 2 na kisha y = 5.",
        rule: "Kwenye makutano ya mistari miwili, ratibu zinakidhi milinganyo yote miwili kwa wakati mmoja.",
        formula: {
          notation:
            "y = x + 3 na y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\nkagua: 5 = 2 + 3 na 5 = 2(2) + 1",
          meaning:
            "Kusawazisha semi hupata x ambapo mistari yote miwili ina y ile ile. Kubadilisha kwenye milinganyo yote miwili hukagua makutano.",
          example:
            "Mistari y = x + 3 na y = 2x + 1 hukutana kwenye (2, 5). Vipimo tofauti kwenye shoka vinaweza kufanya mstari mmoja uonekane mkali zaidi, lakini ratibu bado hutii milinganyo.",
        },
        quickGo: q("Mistari y = x + 1 na y = 3x − 3 hukutana wapi?", [
          c("(2, 3)", true, "Sawazisha x + 1 = 3x − 3, inayotoa 4 = 2x na x = 2. Kisha y = 2 + 1 = 3."),
          c("(3, 2)", false, "Hii inabadilishana ratibu. Kwa x = 2 kanuni zote mbili hutoa y = 3, kwa hiyo makutano ni (2, 3)."),
          c("(1, 2)", false, "Kwa x = 1 kanuni ya kwanza hutoa 2 lakini ya pili hutoa 0, kwa hiyo mistari haikukutana hapo."),
          c("(2, 1)", false, "Kwa x = 2 kanuni zote mbili hutoa 3, si 1. Makutano ni (2, 3)."),
        ]),
      },
    ],
    summary: [
      "Unaweza kupanga jozi iliyopangwa, kutaja robo yake na kueleza kwa nini mpangilio ni muhimu?",
      "Unaweza kutengeneza orodha ya thamani kutoka mlinganyo na kujaribu kama pointi iko kwenye mstari wake?",
      "Unaweza kutofautisha mstari wa mlalo na mstari wa wima kwa mlinganyo wake?",
      "Unaweza kupata mahali mistari miwili inakutana na kukagua pointi kwenye milinganyo yote miwili?",
      "Unaweza kueleza kwa nini vipimo tofauti vya shoka vinaweza kupotosha na jinsi kubadilisha namba kunavyokagua dai?",
    ],
  },
};
