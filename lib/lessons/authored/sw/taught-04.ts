import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_04: Record<string, TaughtLesson> = {
  decimals: {
    hook:
      "Muda wa wanakimbiaji wawili umechapishwa kama sekunde 10.9 na sekunde 10.45. Ni muda upi wa haraka zaidi? Namba yenye tarakimu nyingi zaidi si kubwa zaidi wala ndogo zaidi kwa njia ya moja kwa moja.",
    why:
      "Desimali ni safu zile zile za nafasi unazoijua tayari, zikiendelea kupita sehemu za mamoja. Nukta ya desimali inaonyesha mahali safu ya mamoja inapoishia. Ukiona hilo, kulinganisha desimali ni kulinganisha safu, kuzidisha desimali ni kuhesabu nafasi za desimali, na desimali inayojirudia inaweza kurudishwa kuwa sehemu.",
    sections: [
      {
        heading: "Nukta inaonyesha mahali mamoja yanaishia",
        paragraphs: [
          "Kushoto ya nukta ya desimali safu huhesabu mamoja, makumi na mamia. Kulia kwake safu huhesabu kumi ya desimali, mia ya desimali na elfu ya desimali. Kila safu ni moja ya kumi ya safu iliyo kushoto kwake. Nukta ya desimali inatenganisha safu ya mamoja na safu ya kumi ya desimali.",
          "Ndiyo sababu 0.27 ni mbili ya kumi pamoja na saba ya mia, yaani 27/100. Desimali ni safu moja ya nafasi, si namba mbili zilizounganishwa kwa nukta. Ili kulinganisha desimali, ipe zote idadi sawa ya nafasi za desimali kisha linganisha kutoka kushoto. Kwa 0.1 na 0.09, andika 0.10 na 0.09: safu ya kumi ya desimali inasoma 1 dhidi ya 0, kwa hiyo 0.1 ni kubwa zaidi.",
        ],
        keyTerms: ["nukta ya desimali", "desimali"],
        question: "Tarakimu 7 inamaanisha nini katika 0.27?",
        choices: [
          c("Saba ya mia", true, "7 iko katika safu ya pili baada ya nukta ya desimali, ambayo huhesabu mia ya desimali."),
          c("Saba ya kumi", false, "Safu ya kumi ya desimali ni nafasi ya kwanza baada ya nukta na ina 2."),
          c("Saba za mamoja", false, "Safu ya mamoja iko kushoto ya nukta ya desimali na ina 0."),
          c("Saba za makumi", false, "Safu ya makumi iko nafasi mbili kushoto ya nukta. Hakuna tarakimu iliyo hapo."),
        ],
        why: "Nafasi ya tarakimu baada ya nukta ya desimali hutoa thamani yake: kwanza kumi ya desimali, kisha mia ya desimali.",
        rule: "Safu zilizo kulia ya nukta ya desimali huhesabu kumi ya desimali, mia ya desimali na kuendelea, kila moja ikiwa moja ya kumi ya safu iliyotangulia.",
        formula: {
          notation: "0.27 = 2 kumi ya desimali + 7 mia ya desimali = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          meaning: "Safu ya tarakimu ya mwisho huamua asili. Kuwapa namba zote mbili idadi sawa ya nafasi za desimali huweka safu zao sawa kwa kulinganisha.",
          example: "Kulinganisha 0.1 na 0.09 kama 0.10 na 0.09, safu ya kumi ya desimali ina 1 dhidi ya 0, kwa hiyo 0.1 ni kubwa zaidi.",
        },
        quickGo: q("Ni ipi kubwa zaidi, 0.4 au 0.38?", [
          c("0.4", true, "Andika 0.4 kama 0.40. Safu ya kumi ya desimali ina 4 dhidi ya 3, kwa hiyo 0.4 ni kubwa zaidi."),
          c("0.38", false, "Thelathini na nane inaonekana kubwa kuliko nne, lakini tarakimu ziko katika safu tofauti. Safu ya kumi ya desimali ndiyo inayoamua."),
          c("Ni sawa", false, "0.4 = 0.40, ambayo ni mbili ya mia kubwa kuliko 0.38."),
          c("Haziwezi kulinganishwa", false, "Fanya nafasi za desimali ziwe sawa kisha linganisha kutoka kushoto."),
        ]),
      },
      {
        heading: "Sifuri mwishoni haibadilishi kitu",
        paragraphs: [
          "Sifuri mwishoni wa desimali huhesabu sifuri ya safu fulani na haibadilishi kitu. Kwa hiyo 2.7, 2.70 na 2.700 ni namba ile ile. Sifuri za ziada zinafaa unapohitaji namba mbili kuonyesha idadi sawa ya nafasi za desimali, kama kabla ya kujumlisha au kutoa.",
          "Sifuri mara moja baada ya nukta ya desimali ni tofauti. Ni kishika nafasi kinachoiacha safu wazi. Katika 0.05 sifuri inajaza safu ya kumi ya desimali na 5 inahesabu mia ya desimali, kwa hiyo 0.05 ni tano ya mia. Katika 0.5, 5 inahesabu kumi ya desimali, ambayo ni kubwa mara kumi.",
        ],
        keyTerms: ["nukta ya desimali", "desimali"],
        question: "Ni namba ipi yenye thamani sawa na 2.7?",
        choices: [
          c("2.70", true, "Sifuri ya ziada iko katika safu ya mia ya desimali na huhesabu sifuri ya mia, kwa hiyo thamani haibadiliki."),
          c("2.07", false, "Hapa sifuri iko katika safu ya kumi ya desimali. Ni kishika nafasi, kwa hiyo 7 inahesabu mia ya desimali na thamani inakuwa ndogo sana."),
          c("27.0", false, "Hii inasogeza nukta ya desimali nafasi moja kulia, ikifanya namba kuwa kubwa mara kumi."),
          c("0.27", false, "Hii ni ishirini na saba ya mia, ndogo sana kuliko 2.7."),
        ],
        why: "Sifuri mwishoni wa desimali haiongezi thamani; sifuri mara moja baada ya nukta inaiacha safu tupu wazi.",
        rule: "Sifuri mwishoni wa desimali haibadilishi thamani yake, wakati sifuri mara moja baada ya nukta ya desimali inaiacha safu wazi.",
        formula: {
          notation: "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          meaning: "Sifuri za mwisho zinaonyesha nafasi tupu na zinaweza kuongezwa au kuondolewa bila shida. Sifuri ya ndani haiwezi kuondolewa kwa sababu huamua thamani ya tarakimu inayofuata.",
          example: "Kuandika 4.2 kama 4.20 huweka safu ya mia ya desimali sawa kabla ya kutoa 1.65, ili safu zilingane.",
        },
        quickGo: q("Ni ipi kubwa zaidi, 0.08 au 0.8?", [
          c("0.8", true, "Ziandike kama 0.80 na 0.08. Safu ya kumi ya desimali ina 8 dhidi ya 0, kwa hiyo 0.8 ni kubwa zaidi."),
          c("0.08", false, "Nane ya mia ni ndogo kuliko nane ya kumi. Sifuri ya ziada haifanyi 0.08 kuwa kubwa zaidi."),
          c("Ni sawa", false, "0.8 = 0.80 = 80/100, wakati 0.08 = 8/100. Zinatofautiana kwa kizidishi cha kumi."),
          c("Haziwezi kulinganishwa", false, "Ipe zote nafasi mbili za desimali kisha linganisha safu ya kumi ya desimali kwanza."),
        ]),
      },
      {
        heading: "Zidisha tarakimu, kisha hesabu safu",
        paragraphs: [
          "Ili kuzidisha desimali mbili, zidisha tarakimu kwanza kana kwamba nukta hazipo. Kisha hesabu jumla ya nafasi za desimali katika vigawo vyote viwili. Zao lina idadi hiyo ya nafasi za desimali. Moja ya kumi mara moja ya kumi hutoa moja ya mia, kwa hiyo mbili ya kumi mara tatu ya kumi ni sita ya mia, 0.06.",
          "Kagua ukubwa wa zao pamoja na tarakimu. Kuzidisha kwa namba chini ya 1 huchukua sehemu ya kiasi, kwa hiyo zao ni dogo kuliko kizidishi kingine. Kuzidisha kwa namba zaidi ya 1 hufanya zao liwe kubwa. Ukaguzi huu wa ukubwa hunasa nukta ya desimali iliyowekwa katika safu isiyo sahihi.",
        ],
        keyTerms: ["desimali", "zao", "kizidishi"],
        question: "Ni nini 0.3 × 0.2?",
        choices: [
          c("0.06", true, "3 × 2 = 6. Vigawo vyote viwili vina nafasi moja ya desimali, kwa hiyo jibu lina mbili: 0.06."),
          c("0.6", false, "Hii ina nafasi moja tu ya desimali. Kumi ya desimali mara kumi ya desimali hutoa mia ya desimali, kwa hiyo nafasi mbili zinahitajika."),
          c("6", false, "Hii inapuuza nafasi za desimali kabisa. Vigawo vyote viwili viko chini ya moja, kwa hiyo zao liko chini ya moja."),
          c("0.006", false, "Hii ina nafasi tatu za desimali. Kuna nafasi mbili tu za desimali kwa jumla katika vigawo."),
        ],
        why: "Zidisha tarakimu, kisha jumlisha nafasi za desimali za vigawo vyote viwili.",
        rule: "Ili kuzidisha desimali, zidisha tarakimu na uweke nukta ya desimali ili zao liwe na jumla ya nafasi za desimali za vigawo vyote viwili.",
        formula: {
          notation: "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = 2 nafasi za desimali\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          meaning: "Tarakimu huzidishwa kama namba kamili. Nafasi za desimali za vigawo zinajumlishwa kutoa nafasi za desimali za zao.",
          example: "Nne ya kumi mara tatu ya kumi ni 0.12. Ni ndogo kuliko 0.4, kama inavyopaswa kuwa kuchukua tatu ya kumi ya kiasi.",
        },
        quickGo: q("Ni nini 0.2 × 0.4?", [
          c("0.08", true, "2 × 4 = 8, na kuna nafasi mbili za desimali kwa jumla, kwa hiyo jibu ni 0.08."),
          c("0.8", false, "Hii ina nafasi moja tu ya desimali. Vigawo viwili vyenye nafasi moja kila kimoja hutoa nafasi mbili kwenye zao."),
          c("0.008", false, "Hii ina nafasi tatu za desimali, moja ya ziada."),
          c("8", false, "Vigawo vyote viwili viko chini ya moja, kwa hiyo zao lao lazima liwe dogo kuliko kila kimoja."),
        ]),
      },
      {
        heading: "Sehemu nyingine hazikomi",
        paragraphs: [
          "Desimali inayokoma ni ile inayoishia. Kwa mfano, 3/8 = 0.375 inakoma. Gawanya 1 kwa 3 na baki ni 1 kila hatua, kwa hiyo tarakimu 3 inajirudia milele: 1/3 = 0.333... Desimali inayojirudia inarudia kundi fulani milele. Moja kwa sita ni 0.1666... na moja kwa saba ni 0.142857142857..., ambapo kundi 142857 linajirudia.",
          "Kama sehemu inakoma hutegemea asili yake baada ya kurahisisha. Desimali inayokoma inaweza kuandikwa juu ya 10, 100 au 1000, na namba hizo zimejengwa kwa vigawo vya namba za kwanza 2 na 5 tu. Kwa hiyo sehemu iliyo katika hali rahisi zaidi inakoma tu wakati asili yake haina kigawo cha namba ya kwanza isipokuwa 2 au 5. Asili 12 ina kigawo 3, kwa hiyo 5/12 inajirudia.",
        ],
        keyTerms: ["desimali inayokoma", "desimali inayojirudia", "vigawo vya namba za kwanza", "asili"],
        question: "Ni sehemu ipi yenye desimali inayokoma?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2 ina kigawo cha namba ya kwanza 2 tu, kwa hiyo 3/8 inakoma: ni 0.375."),
          c("1/3", false, "Asili 3 haijengwi kwa 2 na 5. Moja kwa tatu ni 0.333... na inajirudia."),
          c("5/12", false, "12 = 2 × 2 × 3 ina kigawo 3, kwa hiyo mgawanyo haufikii baki ya sifuri."),
          c("2/7", false, "Asili 7 si 2 wala 5, kwa hiyo desimali yake inarudia kundi 285714."),
        ],
        why: "Sehemu iliyo katika hali rahisi zaidi inakoma tu ikiwa asili yake haina vigawo vya namba za kwanza isipokuwa 2 na 5.",
        rule: "Sehemu inakoma kama desimali tu wakati asili yake iliyorahisishwa haina kigawo cha namba ya kwanza isipokuwa 2 na 5; vinginevyo inajirudia.",
        formula: {
          notation: "3/8 = 0.375  (8 = 2^3)\n5/12 = 0.41666...  (12 = 2^2 × 3)\n1/7 = 0.142857142857...",
          meaning: "Vigawo vya namba za kwanza vya asili huamua kama desimali inakoma. Kigawo kingine isipokuwa 2 au 5 hulazimisha tarakimu kuzunguka.",
          example: "Nane imejengwa kwa 2 tu, kwa hiyo 3/8 inakoma baada ya nafasi tatu za desimali. Kumi na mbili ina kigawo 3, kwa hiyo 5/12 inarudia tarakimu 6.",
        },
        quickGo: q("Ni sehemu ipi inayojirudia kama desimali?", [
          c("2/9", true, "9 = 3 × 3 ina kigawo cha namba ya kwanza kisichokuwa 2 au 5, kwa hiyo desimali inajirudia: 0.222..."),
          c("1/4", false, "4 = 2 × 2, kwa hiyo 1/4 inakoma kwa 0.25."),
          c("7/20", false, "20 = 2 × 2 × 5, kwa hiyo 7/20 inakoma kwa 0.35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, kwa hiyo 3/16 inakoma kwa 0.1875."),
        ]),
      },
      {
        heading: "Desimali inayojirudia inaweza kuwa sehemu",
        paragraphs: [
          "Desimali inayojirudia bado ni namba ya uwiano, yaani inaweza kuandikwa kama namba moja kamili iliyogawanywa na nyingine. Acha x = 0.272727... Kundi linalojirudia lina tarakimu mbili, kwa hiyo zidisha kwa 100 kusogeza nukta kupita kundi moja: 100x = 27.272727... Kutoa x kunaondoa mkia unaojirudia: 99x = 27, kwa hiyo x = 27/99 = 3/11.",
          "Kizidishi ni 10 kwa urefu wa kundi linalojirudia. Wakati sehemu ya desimali tu inajirudia, sogeza kwa urefu wa kundi na kwa sehemu isiyojirudia, kisha toa. Kwa 0.41666..., 100x − 10x = 90x = 37.5, kwa hiyo sehemu ina kiasi 375 na asili 900, ambayo hurahisika kuwa 5/12. Hoja hiyo hiyo inaonyesha kwamba 0.999... ni sawa na 1 kikamilifu.",
        ],
        keyTerms: ["desimali inayojirudia", "namba ya uwiano", "kiasi"],
        question: "Ni nini 0.444... kama sehemu katika hali rahisi zaidi?",
        choices: [
          c("4/9", true, "Acha x = 0.444... Kisha 10x − x = 9x = 4, kwa hiyo x = 4/9."),
          c("4/10", false, "4/10 = 0.4 inakoma baada ya tarakimu moja. Haihusishi 4 zisizo na mwisho."),
          c("44/100", false, "44/100 = 0.44 pia inakoma. Desimali inayojirudia haikomi kamwe."),
          c("4/99", false, "Hii inatoka kwa 99x = 4, ambayo inatumia 100x. Kundi la tarakimu moja huondolewa kwa kuzidisha kwa 10, kwa hiyo asili ni 9."),
        ],
        why: "Kuzidisha kwa 10 huweka mkia unaojirudia sawa, kwa hiyo kutoa kunaondoa na kuacha 9x = 4.",
        rule: "Zidisha desimali inayojirudia kwa 10 kwa urefu wa kundi linalojirudia, toa namba ya awali, na tatua sehemu.",
        formula: {
          notation: "x = 0.272727...\n100x = 27.272727...\n99x = 27\nx = 27/99 = 3/11\n0.999...: 10x − x = 9x = 9, kwa hiyo x = 1",
          meaning: "Nakala mbili zina mkia sawa unaojirudia baada ya nukta ya desimali, kwa hiyo kutoa kunaondoa. Urefu wa kundi huamua kipeo cha kumi.",
          example: "Kwa 0.41666..., 100x − 10x = 90x = 37.5, kwa hiyo x = 375/900 = 5/12. Ni ndogo kuliko moja na karibu na 0.4.",
        },
        quickGo: q("Andika 0.181818... kama sehemu katika hali rahisi zaidi.", [
          c("2/11", true, "Kundi 18 lina tarakimu mbili, kwa hiyo 100x − x = 99x = 18. Hivyo x = 18/99 = 2/11."),
          c("18/100", false, "Hii ni 0.18 na inakoma. Desimali inayojirudia inahitaji asili 99."),
          c("9/50", false, "Hii ni sawa na 18/100 = 0.18, ambayo inakoma na si thamani inayojirudia."),
          c("18/999", false, "Hii ina 9 tatu, ambazo zingefaa kundi la tarakimu tatu. Hapa kundi lina tarakimu mbili, kwa hiyo asili ni 99."),
        ]),
      },
    ],
    summary: [
      "Unaweza kusoma na kulinganisha safu za desimali pande zote za nukta?",
      "Unaweza kueleza kwa nini sifuri mwishoni haibadilishi kitu lakini sifuri ya ndani inabadilisha?",
      "Unaweza kuzidisha desimali na kukagua ukubwa wa jibu?",
      "Unaweza kusema kama sehemu inakoma kwa kutumia asili yake?",
      "Unaweza kueleza nini hufanya desimali ijirudie?",
      "Unaweza kubadilisha desimali inayojirudia kuwa sehemu?",
    ],
  },

  percentages: {
    hook:
      "Maduka mawili yanatangaza punguzo la 15%. Moja linatoa punguzo kwa bidhaa ya £40 na lingine kwa bidhaa ya £400. Asilimia ni sawa, lakini faida si sawa. Kwa nini asilimia ile ile inaweza kutoa kiasi mbili tofauti?",
    why:
      "Asilimia ni kipimo kisichobadilika: moja ya mia ya kizima. Kipimo hicho cha pamoja hufanya asilimia zilinganishwe hata vizima vikiwa tofauti. Kubadilisha kati ya sehemu, desimali na asilimia hutumia thamani ile ile kwa maandishi tofauti. Kupata asilimia ya kiasi na kugeuza mabadiliko ya asilimia zote hutumia kizidishi.",
    sections: [
      {
        heading: "Asilimia ni sehemu inayohesabiwa kwa mia",
        paragraphs: [
          "Maneno asilimia yanamaanisha kati ya mia moja. Asilimia huandika sehemu kwa asili iliyofungwa ya 100, kwa hiyo 15% inamaanisha kumi na tano ya mia. Ni sawa na sehemu 15/100 na desimali 0.15. Kizima ni kitu ambacho asilimia inafanya kazi juu yake: darasa, bei au jumla ya mtihani. Asilimia ile ile ya vizima tofauti hutoa kiasi tofauti.",
          "Sehemu hubadilika kuwa asilimia kwa kupanua hadi asili ya 100 au kuzidisha kwa 100. Tatu kwa nne ni sabini na tano ya mia, kwa hiyo 75%. Sehemu ya kundi haiwezi kupita 100%, lakini kiasi kinaweza kukua zaidi ya 100%: bei inayopanda hadi 120% ya thamani yake ya awali ni mara 1.2 ya bei ya awali. Asilimia chini ya 1 ni ndogo, si sifuri; 0.5% ya 400 ni 2, kwa sababu 0.005 × 400 = 2.",
        ],
        keyTerms: ["asilimia", "sehemu", "asili", "desimali"],
        question: "Ni nini 15% kama desimali?",
        choices: [
          c("0.15", true, "Kumi na tano kwa asilimia ni kumi na tano ya mia, na kugawanya 15 kwa 100 kunatoa 0.15."),
          c("0.015", false, "Hii inagawanya kwa 1000. Kwa asilimia kunamaanisha mia, kwa hiyo gawanya kwa 100."),
          c("1.5", false, "Hii inagawanya kwa 10. Kumi na tano ya mia ni ndogo kuliko moja."),
          c("150", false, "Hii inazidisha 15 kwa 10 badala ya kugawanya kwa 100. Kumi na tano kwa asilimia ni 0.15."),
        ],
        why: "Kwa asilimia kunamaanisha kati ya mia moja, kwa hiyo 15% ni 15/100 = 0.15.",
        rule: "Asilimia ni sehemu kati ya 100, kwa hiyo inabadilika kuwa sehemu yenye asili 100 au desimali iliyogawanywa kwa 100.",
        formula: {
          notation: "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          meaning: "Asili 100 imefungwa kwa asilimia. Kurahisisha 85/100 kwa kugawanya kwa 5 kunatoa 17/20 bila kubadilisha sehemu.",
          example: "Themanini na tano kwa asilimia ni themanini na tano ya mia, ambayo hurahisika kuwa kumi na saba kwa ishirini na ni sawa na 0.85 kama desimali.",
        },
        quickGo: q("Andika 0.32 kama asilimia.", [
          c("32%", true, "Zidisha 0.32 kwa 100 kupata 32%. Thelathini na mbili ya mia ni thelathini na mbili kwa asilimia."),
          c("3.2%", false, "Hii ilizidisha kwa 10 badala ya 100. Tatu nukta mbili kwa asilimia ni 0.032."),
          c("320%", false, "Hii ilizidisha kwa 1000. Mia tatu na ishirini kwa asilimia ni 3.2, si 0.32."),
          c("0.32%", false, "Hii inaacha desimali bila mabadiliko. Desimali inakuwa asilimia baada ya kuzidishwa kwa 100."),
        ]),
      },
      {
        heading: "Asilimia ya kiasi ni kuzidisha",
        paragraphs: [
          "Ili kupata asilimia ya kiasi, geuza asilimia kuwa desimali na zidisha. Kumi na tano kwa asilimia ya arobaini ni 0.15 × 40 = 6. Kizidishi 0.15 ni kumi na tano ya mia, kwa hiyo hesabu inachukua sehemu hiyo ya kiasi. Sehemu ya kumi kwa asilimia ni moja ya kumi, ambayo hutoa makadirio ya haraka kabla au baada ya hesabu.",
          "Asilimia pia zinaweza kugawanywa katika sehemu rahisi. Kwa 15% ya 40, pata 10% = 4 na 5% = 2, kisha jumlisha 4 + 2 = 6. Kugawanya kunafanya kazi kwa sababu 15% ni 10% pamoja na 5%. Wakati wa kulinganisha asilimia za vizima tofauti, geuza kila moja kuwa kiasi kwa kutumia msingi wake; asilimia ndogo ya kizima kikubwa inaweza kuwa kubwa zaidi.",
        ],
        keyTerms: ["asilimia", "desimali", "kizidishi"],
        question: "Ni nini 15% ya 40?",
        choices: [
          c("6", true, "0.15 × 40 = 6. Pia 10% ya 40 ni 4 na 5% ni 2, ikitoa 4 + 2 = 6."),
          c("60", false, "Hii ni kubwa mara kumi, kana kwamba 15% ni 1.5. Kumi na tano ya mia ya 40 ni 6."),
          c("0.6", false, "Hii iligawanya kwa 100 badala ya kuzidisha kwa 0.15. Kagua kwa njia ya kugawanya: 4 + 2 = 6."),
          c("4", false, "Hii ni 10% tu ya 40. 5% iliyobaki inaongeza 2 zaidi, ikitoa 6."),
        ],
        why: "Kumi na tano ya mia ya 40 ni 0.15 × 40 = 6, na ukaguzi wa kugawanya 4 + 2 pia hutoa 6.",
        rule: "Asilimia ya kiasi hupatikana kwa kuzidisha kiasi kwa asilimia iliyoandikwa kama desimali.",
        formula: {
          notation: "15% ya 40 = 0.15 × 40 = 6\n10% ya 40 = 4; 5% ya 40 = 2\n4 + 2 = 6\n30% ya 80 = 3 × 8 = 24",
          meaning: "Kizidishi cha desimali hufanya sehemu hiyo kwa hatua moja. Kugawanya asilimia kuwa 10% na 5% hutoa ukaguzi bila kikokotoo.",
          example: "Kwa 30% ya 80, kumi kwa asilimia ni 8 na tatu za sehemu hizo hufanya 24. Kizidishi cha desimali 0.3 × 80 kinatoa 24 ile ile.",
        },
        quickGo: q("Ni nini 35% ya 60?", [
          c("21", true, "10% ya 60 ni 6, 30% ni 18 na 5% ni 3, kwa hiyo 18 + 3 = 21. Pia 0.35 × 60 = 21."),
          c("24", false, "Hii ni 40% ya 60. Thelathini na tano kwa asilimia inahitaji 18 + 3 = 21."),
          c("19", false, "Kagua kugawanya: 30% ni 18 na 5% ni 3, kwa hiyo jumla ni 21, si 19."),
          c("3.5", false, "Hii inasogeza nukta ya desimali vibaya. Sitini mara 0.35 ni 21."),
        ]),
      },
      {
        heading: "Mabadiliko ni kizidishi, kwa hiyo kigeuze kwa kugawanya",
        paragraphs: [
          "Kupanda kwa 20% huzidisha kwa 1.2. Kushuka kwa 20% huzidisha kwa 0.8. Kila mabadiliko ni kizidishi, na mabadiliko mfululizo huzidisha vizidishi vyao, kwa hiyo kupanda kwa 20% kisha kushuka kwa 20% kunatoa 1.2 × 0.8 = 0.96. Kiasi cha mwisho ni 96% ya mwanzo, si sawa na mwanzo, kwa sababu asilimia ya pili inafanya kazi kwa kiasi kipya.",
          "Swali la asilimia ya kurudi nyuma hufanya kazi kinyume. Kama kanzu inagharimu £48 baada ya punguzo la 20%, £48 ni 80% ya bei ya awali, kwa hiyo bei ya awali × 0.8 = 48 na bei ya awali = 48 ÷ 0.8 = 60. Kuongeza 20% kwa £48 kunatoa £57.60, ambayo si sahihi kwa sababu punguzo lilitolewa kutoka bei ya awali, si kutoka bei ya mauzo.",
        ],
        keyTerms: ["kizidishi", "asilimia ya kurudi nyuma", "punguzo"],
        question: "Bei inapanda kwa 20% kisha kushuka kwa 20%. Ni nini bei ya mwisho ikilinganishwa na mwanzo?",
        choices: [
          c("96% ya mwanzo", true, "Vizidishi ni 1.2 na 0.8, na 1.2 × 0.8 = 0.96, kwa hiyo bei ya mwisho ni 96% ya mwanzo."),
          c("Sawa na mwanzo", false, "Mabadiliko hayafutani kwa sababu kushuka kunachukuliwa kutoka bei iliyopandishwa. Vizidishi vinatoa 0.96, si 1."),
          c("104% ya mwanzo", false, "Hii inajumlisha mabadiliko ya 20% na 20%. Mabadiliko mfululizo huzidisha: 1.2 × 0.8 = 0.96."),
          c("40% ya mwanzo", false, "Hii inatoa 80% kutoka 100% kana kwamba mabadiliko yanajumlishwa. Zidisha vizidishi badala yake."),
        ],
        why: "Vizidishi viwili mfululizo ni 1.2 na 0.8, na zao lao ni 0.96.",
        rule: "Mabadiliko ya asilimia ni kizidishi, mabadiliko mfululizo huzidisha, na kugeuza mabadiliko ni kugawanya kwa kizidishi chake.",
        formula: {
          notation: "kupanda 20%: × 1.20\nkushuka 20%: × 0.80\n1.20 × 0.80 = 0.96 → 96% ya mwanzo\n40 → 48 → 38.40\nkurudi nyuma: awali = 48 ÷ 0.8 = 60",
          meaning: "Kila mabadiliko ya asilimia hutumika kwa kiasi cha wakati huo, kwa hiyo vizidishi huzidishwa. Kugawanya kwa kizidishi hugeuza mabadiliko moja.",
          example: "£40 inapanda kwa 20% hadi £48, kisha inashuka kwa 20% hadi £38.40. Ili kugeuza punguzo la 20% kutoka £48, gawanya kwa 0.8 kupata £60.",
        },
        quickGo: q("Baada ya punguzo la 20%, kanzu inagharimu £64. Bei yake ya awali ilikuwa nini?", [
          c("£80", true, "£64 ni 80% ya awali. Gawanya 64 kwa 0.8 kupata 80, na kagua 80 × 0.8 = 64."),
          c("£76.80", false, "Hii inajumlisha 20% ya £64 kwa £64. Punguzo lilitolewa kutoka awali, kwa hiyo gawanya kwa 0.8 badala yake."),
          c("£84", false, "Hii inajumlisha £20 badala ya kugeuza asilimia. Kizidishi lazima kigawanywe."),
          c("£51.20", false, "Hii inazidisha £64 kwa 0.8 badala ya kugawanya. Bei ya mauzo tayari ni 80% ya awali."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza asilimia ni sehemu ya nini?",
      "Unaweza kubadilisha asilimia kuwa desimali au kizidishi?",
      "Unaweza kupata asilimia ya kiasi kwa kutumia kizidishi na ukaguzi wa kugawanya?",
      "Unaweza kuchanganya mabadiliko ya asilimia na kugeuza mabadiliko ya asilimia?",
    ],
  },
};
