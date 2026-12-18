import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    hook:
      "Resipu inahitaji mbili kwa tatu za kikombe. Jagi limewekwa alama za moja kwa kumi na mbili. Mbili kwa tatu si kiasi tofauti kikiwa kwa kumi na mbili; ni kiasi kile kile kikiwa na ukubwa tofauti wa sehemu. Makosa mengi ya sehemu yanatokana na kuchanganya ukubwa wa vipande, si na hesabu yenyewe.",
    why:
      "Asili huitaja ukubwa wa sehemu moja na kiasi huhesabu vipande. Unaweza kujumlisha viwango tu wakati ukubwa unafanana. Kuzidisha hupata sehemu ya sehemu, kugawanya huhesabu ni ngapi zinaingia, na namba mchanganyiko lazima ibadilishwe kuwa sehemu yenye kiasi kikubwa kuliko asili kabla ya kufanya operesheni.",
    sections: [
      {
        heading: "Asili ni ukubwa wa sehemu",
        paragraphs: [
          "Sehemu hubeba taarifa mbili. Namba ya chini, iitwayo asili, husema ukubwa wa sehemu moja. Robo ni kubwa kuliko kumi na mbili kwa sababu kitu kile kizima kinagawanywa katika vipande vichache. Namba ya juu, iitwayo kiasi, huhesabu vipande ngapi unavyo. Tatu kwa nne pamoja na moja kwa nne ni rahisi kwa sababu vyote viwili vinahesabu robo, na robo nne hutengeneza kizima kimoja.",
          "Moja kwa tatu pamoja na moja kwa nne haiwezi kujumlishwa kwa kujumlisha namba za juu na za chini. Vipande vinavyohesabiwa vina ukubwa tofauti: moja ni tatu na nyingine ni nne. Ni sawa na kujumlisha mita tatu na sentimita nne; lazima kwanza ubadilishe kimoja ili vilingane. Asili sawa ni ukubwa wa pamoja unaofanya viwango vilinganishwe.",
        ],
        keyTerms: ["asili", "kiasi", "asili sawa"],
        question: "Kwa nini huwezi kujumlisha 1/3 + 1/4 kwa kujumlisha namba za juu na za chini?",
        choices: [
          c("Tatu na nne ni ukubwa tofauti wa sehemu", true, "Viwango vinataja vipande vya ukubwa tofauti, kwa hiyo lazima viandikwe upya kwa asili sawa kabla ya kujumlisha."),
          c("Kwa sababu asili zote mbili ni zisizo shufwa", false, "Asili za shufwa au zisizo shufwa haziaamui njia. Tatizo ni kwamba ukubwa wa vipande unatofautiana."),
          c("Kwa sababu jibu lazima liwe kubwa kuliko 1", false, "1/3 + 1/4 ni ndogo kuliko moja. Tatizo ni ukubwa tofauti wa vipande, si ukubwa wa jibu."),
          c("Unaweza kujumlisha namba za juu na za chini", false, "Kujumlisha namba za juu na za chini kunatoa 2/7, ambayo ni ndogo kuliko 1/3. Jumla ya sehemu chanya lazima iwe kubwa kuliko kila sehemu."),
        ],
        why: "Viwango vya vipande vya ukubwa sawa tu vinaweza kujumlishwa, kwa hiyo sehemu zinahitaji asili sawa kwanza.",
        rule: "Asili huitaja ukubwa wa sehemu, kwa hiyo sehemu zinaweza kujumlishwa au kutolewa tu wakati asili zake zinafanana.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning: "Wakati asili zinafanana, jumlisha kiasi na uache asili ile ile. Wakati zinapotofautiana, andika upya kwanza.",
          example: "Tatu kwa nne na moja kwa nne ni nne kwa nne, yaani kizima kimoja. Mbili kwa tano na moja kwa tano ni tatu kwa tano.",
        },
        quickGo: q("Ni jumla ipi inayoweza kujumlishwa moja kwa moja bila kubadilisha sehemu kwanza?", [
          c("2/7 + 3/7", true, "Sehemu zote mbili vinahesabu saba, kwa hiyo kiasi vinaweza kujumlishwa moja kwa moja: 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Nusu na tatu ni ukubwa tofauti. Ziandike upya kama kumi na mbili kabla ya kujumlisha."),
          c("3/4 + 2/5", false, "Robo na tano ni ukubwa tofauti. Unahitaji asili sawa wa 20."),
          c("1/6 + 1/8", false, "Sita na nane ni ukubwa tofauti. Andika upya zote mbili kwa asili sawa kwanza."),
        ]),
      },
      {
        heading: "Asili sawa hubadilisha majina, si viwango",
        paragraphs: [
          "Kuzidisha kiasi na asili kwa namba ile ile hutengeneza sehemu sawa. Moja kwa tatu inakuwa nne kwa kumi na mbili unapozidisha namba zote mbili kwa nne. Moja kwa nne inakuwa tatu kwa kumi na mbili unapozidisha namba zote mbili kwa tatu. Vipande vinakuwa vidogo na vingi zaidi, kwa hiyo kila sehemu inabaki na thamani yake.",
          "Asili inayoshirikiwa ni asili sawa. Kizidishio kidogo zaidi cha pamoja cha asili huweka namba ndogo, lakini kizidishio chochote cha pamoja kinafanya kazi na kinaweza kuhitaji kurahisisha mwishoni. Kutoa kunahitaji kubadilisha vivyo hivyo. Kamwe usijumlishe asili: ukubwa mbili uliojumlishwa hutengeneza ukubwa mpya wa kipande ambao hauhusiani na sehemu yoyote ya awali.",
        ],
        keyTerms: ["sehemu sawa", "asili sawa", "kizidishio kidogo zaidi cha pamoja"],
        question: "Je, 1/3 inaandikwaje kama kumi na mbili?",
        choices: [
          c("4/12", true, "Zidisha kiasi na asili ya 1/3 kwa 4 kupata 4/12, thamani ile ile katika vipande vidogo."),
          c("3/12", false, "Hii inazidisha asili tu kwa 4. Kiasi pia lazima kizidishwe kwa kizidishi kile kile."),
          c("1/12", false, "Hii hubadilisha asili bila kuzidisha kiasi, kwa hiyo sehemu inakuwa ndogo sana."),
          c("4/9", false, "Hii inajumlisha 3 kwa namba zote mbili badala ya kuzidisha kwa kizidishi kile kile."),
        ],
        why: "Tatu zinakuwa kumi na mbili kwa kuzidisha juu na chini kwa 4, ikitoa 4/12.",
        rule: "Kuzidisha kiasi na asili kwa namba ile ile hutengeneza sehemu sawa yenye vipande vya ukubwa sawa.",
        formula: {
          notation: "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning: "Kila sehemu inapewa jina jipya kwa asili sawa wa 12. Kisha kiasi tu vinajumlishwa au vinatolewa.",
          example: "Kwa 1/3 + 1/4, kizidishio kidogo zaidi cha pamoja cha 3 na 4 ni 12. Nne kwa kumi na mbili pamoja na tatu kwa kumi na mbili ni saba kwa kumi na mbili.",
        },
        quickGo: q("Fanya 1/2 + 1/5.", [
          c("7/10", true, "Andika 1/2 kama 5/10 na 1/5 kama 2/10. Kisha 5/10 + 2/10 = 7/10."),
          c("2/7", false, "Hii inajumlisha kiasi na asili. Asili lazima zifananishwe kwanza."),
          c("3/10", false, "Hii inabadilisha 1/5 kuwa 2/10 lakini inaacha 1/2 kama moja ya kumi. Nusu ni tano ya kumi."),
          c("1/7", false, "Hii si jumla ya sehemu mbili. Tumia kumi: 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Kuzidisha ni sehemu ya. Kugawanya ni ngapi zinaingia.",
        paragraphs: [
          "Kuzidisha sehemu hupata sehemu ya sehemu. Mbili kwa tatu za tatu kwa tano hupatikana kwa kuzidisha kiasi na kuzidisha asili: (2 × 3)/(3 × 5) = 6/15 = 2/5. Wakati sehemu zote mbili ni sehemu sahihi chini ya 1, zao huwa dogo kuliko kila kizidishi. Kizidishi kinachozidi 1 kinaweza kufanya zao liwe kubwa, kama 3/2 × 8/3 = 4.",
          "Kugawanya huuliza ni ngapi za kizidishi zinaingia ndani ya sehemu unayoigawanya. Mbili kwa tatu zikigawanywa na moja kwa sita huuliza ni sita ngapi zinaingia katika mbili kwa tatu. Kwa kuwa mbili kwa tatu ni nne kwa sita, jibu ni 4. Kugawanya kwa sehemu ni sawa na kuzidisha kwa sehemu iliyopinduliwa: pindua sehemu ya pili na uzidisha. Kizidishi kiko chini ya 1, kwa hiyo jibu ni kubwa kuliko sehemu unayoigawanya, kama usomaji wa \"ngapi zinaingia\" unavyoonyesha.",
        ],
        keyTerms: ["sehemu sahihi", "sehemu iliyopinduliwa", "kizidishi"],
        question: "Ni nini 2/3 × 3/5 katika hali rahisi zaidi?",
        choices: [
          c("2/5", true, "Zidisha kiasi na asili: (2 × 3)/(3 × 5) = 6/15, ambayo hurahisika kuwa 2/5."),
          c("5/8", false, "Hii inajumlisha kiasi na asili badala ya kuzidisha."),
          c("6/8", false, "Kiasi 6 ni sahihi, lakini asili lazima iwe 3 × 5 = 15, si 3 + 5 = 8."),
          c("2/15", false, "Hii inazidisha kiasi vibaya. Mbili mara tatu ni sita, kwa hiyo zao ni 6/15 = 2/5."),
        ],
        why: "Zidisha moja kwa moja kupata 6/15, kisha gawanya juu na chini kwa 3 kupata 2/5.",
        rule: "Zidisha sehemu moja kwa moja kupata sehemu ya sehemu, na gawanya kwa sehemu kwa kuzidisha kwa sehemu iliyopinduliwa.",
        formula: {
          notation: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning: "Kuzidisha huzidisha viwango na ukubwa. Kugawanya huzidisha kwa sehemu iliyopinduliwa ya kizidishi kwa sababu huhesabu ni ngapi za kizidishi zinaingia.",
          example: "Tatu kwa mbili mara nane kwa tatu ni nne, ambayo ni kubwa kuliko nane kwa tatu. Kizidishi kinachozidi moja huchukua zaidi ya nakala moja.",
        },
        quickGo: q("Fanya 3/4 ÷ 1/8.", [
          c("6", true, "Tatu kwa nne ni sita kwa nane, kwa hiyo sita kwa nane zinaingia katika tatu kwa nne. Pia 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "Hii inazidisha 3/4 kwa 1/8 badala ya kugawanya. Kugawanya kwa 1/8 hutumia sehemu iliyopinduliwa 8/1."),
          c("1/6", false, "Hii inapindua sehemu unayoigawanya badala ya kizidishi. Acha 3/4 na uzidisha kwa 8/1."),
          c("2", false, "Kagua ni ngapi zinaingia: tatu kwa nne ni sita kwa nane, si mbili kwa nane."),
        ]),
      },
      {
        heading: "Namba mchanganyiko na sehemu yenye kiasi kikubwa hutaja kiasi kile kile",
        paragraphs: [
          "Namba mchanganyiko kama 2 3/4 ni mbili kamili pamoja na robo tatu. Kila kizima ni robo nne, kwa hiyo mbili kamili ni robo nane. Kuongeza robo tatu kunatoa sehemu yenye kiasi kikubwa kuliko asili, yaani 11/4. Kubadilisha namba mchanganyiko yoyote, zidisha namba kamili kwa asili kisha jumlisha kiasi, na uweke asili ile ile.",
          "Jumlisha, toa, zidisha au gawanya tu baada ya kubadilisha namba mchanganyiko kuwa sehemu yenye kiasi kikubwa kuliko asili. Kuzidisha hakupaswi kuzidisha sehemu kamili na sehemu za sehemu kando: 1 1/2 × 2 2/3 ni 3/2 × 8/3 = 24/6 = 4, si 2 1/3. Baada ya kukokotoa, rudi kwenye namba mchanganyiko tu ikiwa swali linaomba hivyo.",
        ],
        keyTerms: ["namba mchanganyiko", "sehemu yenye kiasi kikubwa kuliko asili"],
        question: "Ni nini 2 3/4 kama sehemu yenye kiasi kikubwa kuliko asili?",
        choices: [
          c("11/4", true, "Mbili kamili ni 8/4, na kuongeza 3/4 kunatoa 11/4."),
          c("23/4", false, "Hii inaandika tarakimu 2 na 3 kando. Namba kamili 2 lazima izidishwe kwa 4 kwanza."),
          c("5/4", false, "Hii inajumlisha 2 + 3 kwa kiasi lakini inaacha asili 4. Kila kizima ni 4/4, kwa hiyo mbili kamili zinatoa 8/4."),
          c("9/4", false, "Hii ni 2 1/4. Mbili kamili zinatoa 8/4, na kuna robo tatu zaidi, ikitoa 11/4."),
        ],
        why: "Mbili kamili hutengeneza robo nane, na kuongeza robo tatu zaidi hutengeneza robo kumi na moja.",
        rule: "Namba mchanganyiko ni kizima pamoja na sehemu; ibadilishe kuwa sehemu yenye kiasi kikubwa kuliko asili kabla ya kukokotoa.",
        formula: {
          notation: "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning: "Zidisha namba kamili kwa asili na ujumlishe kiasi. Kisha tumia sehemu zenye kiasi kikubwa kuliko asili kwa hesabu.",
          example: "Kwa 3 1/3 + 2 1/2, badilisha kuwa 10/3 na 5/2, kisha 20/6 na 15/6. Jumla ni 35/6, ambayo ni 5 5/6.",
        },
        quickGo: q("Fanya 2 1/4 × 1 1/3.", [
          c("3", true, "Badilisha kuwa sehemu zenye kiasi kikubwa kuliko asili: 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "Hii inazidisha sehemu kamili na sehemu za sehemu kando. Namba mchanganyiko ni namba moja na lazima ibadilishwe kwanza."),
          c("9/4", false, "Hii ni sehemu ya kwanza tu. Vigawo vyote viwili lazima vizidishwe."),
          c("4", false, "Kagua hesabu: 9/4 × 4/3 = 36/12 = 3, si 4."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza kwa nini sehemu zinahitaji vipande vya ukubwa sawa kabla ya kujumlisha au kutoa?",
      "Unaweza kuandika upya sehemu kwa asili sawa?",
      "Unaweza kuzidisha sehemu na kueleza kwa nini jibu ni dogo kuliko kila kizidishi?",
      "Unaweza kugawanya sehemu kwa kuzidisha kwa sehemu iliyopinduliwa?",
      "Unaweza kubadilisha namba mchanganyiko kuwa sehemu yenye kiasi kikubwa kuliko asili kabla ya kukokotoa?",
    ],
  },

  "factors-primes": {
    hook:
      "Mtu wa kuweka tiles ana tiles 36 za mraba na anataka kutengeneza mstatili usio na pengo. Anaweza kufanya safu moja ya 36, safu mbili za 18, safu tatu za 12, safu nne za 9, au safu sita za 6. Tiles zile zile 36 hutengeneza mistatili tofauti, na kila mmoja ni jozi ya vigawo.",
    why:
      "Vigawo na vizidishio ni mielekeo miwili ya ukweli mmoja wa kuzidisha: 6 × 6 = 36 hufanya 6 kuwa kigawo cha 36 na 36 kuwa kizidishio cha 6. Uandikaji wa namba kama zao la namba za kwanza huvunja namba katika vipande vyake vya msingi. Kigawo kikubwa zaidi cha pamoja na kizidishio kidogo zaidi cha pamoja vinatoka kwa namba za kwanza zinazoshirikiwa na vipeo vya juu, na maneno ya swali yanasema ni kipi kinachohitajika.",
    sections: [
      {
        heading: "Kigawo hugawanya, kizidishio hutengenezwa kwa kuzidisha",
        paragraphs: [
          "Kigawo cha namba kamili huiigawanya kikamilifu, hakuna baki. Vigawo vya 36 ni 1, 2, 3, 4, 6, 9, 12, 18 na 36. Vinakuja kwa jozi kama 4 × 9 = 36. Kizidishio cha 6 ni 6 mara namba kamili: 6, 12, 18, 24, 30 na kuendelea. Kwa hiyo 9 ni kigawo cha 36, na 36 ni kizidishio cha 9.",
          "Namba ya kwanza ina vigawo viwili tu tofauti, 1 na yenyewe. Namba za kwanza zinaanza 2, 3, 5, 7, 11 na 13. Namba 1 ina kigawo kimoja tu, kwa hiyo si namba ya kwanza. Namba iliyounganika ina vigawo zaidi ya viwili, kama 4 = 2 × 2 au 9 = 3 × 3. Namba 2 ni namba ya kwanza peke yake inayoshirikisha, kwa sababu kila namba nyingine inayoshirikisha inagawanyika kwa 2.",
        ],
        keyTerms: ["kigawo", "kizidishio", "namba ya kwanza", "namba iliyounganika"],
        question: "Ni kauli ipi iliyo kweli?",
        choices: [
          c("9 ni kigawo cha 36 na 36 ni kizidishio cha 9", true, "9 × 4 = 36, kwa hiyo 9 inagawanya 36 kikamilifu na 36 ni 9 mara namba kamili."),
          c("9 ni kizidishio cha 36", false, "Kizidishio cha 36 ni angalau 36. Tisa ni ndogo, kwa hiyo haiwezi kuwa kizidishio chanya cha 36."),
          c("36 ni kigawo cha 9", false, "36 ni kubwa kuliko 9 na haiigawanyi 9 kikamilifu. Uhusiano unaenda upande mwingine."),
          c("9 ni kigawo na kizidishio cha 36 kwa wakati mmoja", false, "9 ni kigawo cha 36, lakini si kizidishio. Namba ni kizidishio cha 36 tu ikiwa ni 36 mara namba kamili."),
        ],
        why: "9 inagawanya 36 kikamilifu, ikifanya 9 kuwa kigawo cha 36 na 36 kuwa kizidishio cha 9.",
        rule: "Kigawo hugawanya namba kikamilifu, kizidishio ni namba mara namba kamili, na namba ya kwanza ina vigawo viwili tu tofauti.",
        formula: {
          notation: "9 × 4 = 36\n9 ni kigawo cha 36\n36 ni kizidishio cha 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nnamba za kwanza: 2, 3, 5, 7, 11, 13, ...",
          meaning: "Kila ukweli wa kuzidisha huunganisha jozi ya vigawo na kizidishio. Namba ya kwanza haina jozi nyingine ya vigawo isipokuwa 1 na yenyewe.",
          example: "Jozi za vigawo vya 36 zinaishia 6 × 6 kwa sababu kigawo kinachofuata kingelia jozi. Namba 1 si namba ya kwanza, wakati 2 ni namba ya kwanza peke yake inayoshirikisha.",
        },
        quickGo: q("Ni namba ipi iliyo namba ya kwanza?", [
          c("7", true, "Vigawo chanya vya 7 ni 1 na 7 tu, kwa hiyo ina vigawo viwili tu na ni namba ya kwanza."),
          c("9", false, "9 = 3 × 3 ina kigawo cha tatu, 3, kwa hiyo ni namba iliyounganika."),
          c("1", false, "1 ina kigawo kimoja tu, yenyewe. Namba ya kwanza inahitaji vigawo viwili tofauti."),
          c("15", false, "15 = 3 × 5 ina vigawo 3 na 5 pamoja na 1 na 15, kwa hiyo ni namba iliyounganika."),
        ]),
      },
      {
        heading: "Uandikaji kama zao la namba za kwanza huvunja namba",
        paragraphs: [
          "Mti wa vigawo hugeuza namba kuwa jozi za vigawo hadi kila tawi liishie kwenye namba ya kwanza. Kwa 36, igawanye kuwa 4 × 9, kisha 4 kuwa 2 × 2 na 9 kuwa 3 × 3. Majani ya namba za kwanza ni 2, 2, 3 na 3, kwa hiyo uandikaji wa namba kama zao la namba za kwanza ni 2 × 2 × 3 × 3. Mgawanyo mwingine wa kwanza hutoa namba zile zile za kwanza kwa mpangilio tofauti.",
          "Nukuu ya vipeo huhesabu vigawo vinavyorudiwa. Kwa hiyo 2 × 2 × 3 × 3 = 2² × 3². Uandikaji unakamilika tu wakati kila kigawo ni namba ya kwanza; 2 × 2 × 9 haujakamilika kwa sababu 9 ni namba iliyounganika. Uandikaji wa kipekee wa namba za kwanza unamaanisha kila namba kamili kubwa kuliko 1 ina zao moja tu la namba za kwanza, bila kuhesabu mpangilio, ndiyo inayofanya mti wa vigawo kuwa chombo cha kuaminika.",
        ],
        keyTerms: ["mti wa vigawo", "uandikaji wa namba kama zao la namba za kwanza", "nukuu ya vipeo"],
        question: "Ni nini 36 kama zao la namba za kwanza?",
        choices: [
          c("2² × 3²", true, "Majani ya namba za kwanza ni 2, 2, 3 na 3, kwa hiyo 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "Hii ni jozi ya vigawo vya 36, lakini 4 na 9 zote ni namba zilizounganika. Endelea kugawanya hadi kila kigawo kiwe namba ya kwanza."),
          c("2 × 18", false, "Hii ina 18 kama kigawo lililounganika. Igawanye zaidi kuwa 2 × 3 × 3."),
          c("2 × 3 × 6", false, "Hii bado ina 6 = 2 × 3, ambayo ni namba iliyounganika. Zao lililokamilika lina vigawo vinne vya namba za kwanza."),
        ],
        why: "Kugawanya 36 hadi mwisho kunatoa mbili 2 na mbili 3, zilizoandikwa kwa nukuu ya vipeo kama 2² × 3².",
        rule: "Uandikaji kama zao la namba za kwanza huvunja namba kuwa namba za kwanza, na nukuu ya vipeo hurekodi namba za kwanza zinazorudiwa.",
        formula: {
          notation: "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning: "Endelea kugawanya matawi yaliyounganika hadi kila jani liwe namba ya kwanza. Namba za kwanza zinazofanana zinakusanywa kwa kipeo.",
          example: "Kwa 60, gawanya kuwa 6 × 10, kisha 6 = 2 × 3 na 10 = 2 × 5. Namba za kwanza ni 2, 2, 3 na 5, ikitoa 2² × 3 × 5.",
        },
        quickGo: q("Andika 72 kama zao la namba za kwanza katika umbo la vipeo.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "8 na 9 zote ni namba zilizounganika. Uandikaji wa namba za kwanza unaweza kuwa na namba za kwanza tu."),
          c("2² × 3³", false, "Hii ni sawa na 4 × 27 = 108. Vipeo lazima viwe 2³ na 3² kupata 72."),
          c("2 × 36", false, "36 ni namba iliyounganika na lazima igawanywe kuwa 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "HCF huchukua namba za kwanza zinazoshirikiwa, LCM huchukua vipeo vya juu",
        paragraphs: [
          "Andika namba zote mbili kama zao la namba za kwanza. Kwa 24 = 2³ × 3 na 36 = 2² × 3², kigawo kikubwa zaidi cha pamoja (HCF) ni namba kubwa zaidi inayogawanya zote mbili. Kigawo cha pamoja kinaweza kutumia namba za kwanza zilizopo kwenye orodha zote mbili tu na hakizidi nakala za kipeo kidogo, kwa hiyo HCF = 2² × 3 = 12.",
          "Kizidishio kidogo zaidi cha pamoja (LCM) ni namba ndogo zaidi ambayo 24 na 36 zinaigawanya. Kinahitaji namba za kwanza za kutosha kujenga kila namba, kwa hiyo chukua kila namba ya kwanza kwa kipeo cha juu zaidi: LCM = 2³ × 3² = 72. Kwa namba mbili, HCF × LCM ni sawa na zao la namba hizo, ambayo inatoa ukaguzi muhimu: 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["kigawo kikubwa zaidi cha pamoja", "kizidishio kidogo zaidi cha pamoja", "namba za kwanza"],
        question: "Ni nini kigawo kikubwa zaidi cha pamoja cha 24 na 36?",
        choices: [
          c("12", true, "24 = 2³ × 3 na 36 = 2² × 3². Namba za kwanza zinazoshirikiwa kwa vipeo vidogo hutoa 2² × 3 = 12."),
          c("6", false, "Sita ni kigawo cha pamoja, lakini si kikubwa zaidi. Kumi na mbili pia inagawanya namba zote mbili."),
          c("72", false, "72 ni kizidishio kidogo zaidi cha pamoja, si kigawo cha pamoja. Ni kubwa kuliko namba zote mbili."),
          c("864", false, "Hii ni zao 24 × 36. Kigawo cha pamoja lazima kigawanye namba zote mbili kikamilifu na kisiwe kikubwa kuliko ndogo kati yao."),
        ],
        why: "Namba za kwanza zinazoshirikiwa ni 2² na 3, na zao lao ni 12.",
        rule: "Kigawo kikubwa zaidi cha pamoja hutumia namba za kwanza zinazoshirikiwa kwa vipeo vidogo, na kizidishio kidogo zaidi cha pamoja hutumia kila namba ya kwanza kwa kipeo cha juu zaidi.",
        formula: {
          notation: "24 = 2³ × 3\n36 = 2² × 3²\nHCF = 2² × 3 = 12\nLCM = 2³ × 3² = 72\nukaguzi: 12 × 72 = 864 = 24 × 36",
          meaning: "Vigawo vinavyoshirikiwa huchukua kipeo kidogo cha kila namba ya kwanza inayoshirikiwa. Vizidishio vya pamoja huchukua kipeo kikubwa cha kila namba ya kwanza iliyopo.",
          example: "Kwa 18 = 2 × 3² na 30 = 2 × 3 × 5, HCF ni 2 × 3 = 6 na LCM ni 2 × 3² × 5 = 90.",
        },
        quickGo: q("Tafuta kizidishio kidogo zaidi cha pamoja cha 12 na 18.", [
          c("36", true, "12 = 2² × 3 na 18 = 2 × 3². Kuchukua vipeo vya juu kunatoa 2² × 3² = 36."),
          c("6", false, "Sita ni kigawo kikubwa zaidi cha pamoja, si kizidishio kidogo zaidi cha pamoja."),
          c("216", false, "Hii ni zao 12 × 18. Ni kizidishio cha pamoja, lakini si kidogo zaidi."),
          c("54", false, "54 ni kizidishio cha 18 lakini si cha 12, kwa hiyo si kizidishio cha pamoja."),
        ]),
      },
      {
        heading: "Muktadha husema swali la kigawo au swali la kizidishio",
        paragraphs: [
          "Maneno ya swali lako yanakuambia ikiwa utumie HCF au LCM. Kugawanya kiasi mbili katika vifurushi au makundi yanayofanana bila baki huuliza kigawo cha pamoja; kubwa zaidi au kikubwa phenye huonyesha kigawo kikubwa zaidi cha pamoja, HCF. Matukio yanayorudia kwa vipindi tofauti na kukutana tena kwa mara ya kwanza huuliza kizidishio cha pamoja; linalofuata au kidogo zaidi huonyesha kizidishio kidogo zaidi cha pamoja, LCM.",
          "Kagua jibu dhidi ya maana kila mara. HCF lazima igawanye namba zote mbili na isiwe kubwa kuliko yoyote. LCM lazima iwe kizidishio cha zote mbili na isiwe ndogo kuliko yoyote. Kigawo cha pamoja ambacho si kikubwa zaidi, au kizidishio cha pamoja ambacho si kidogo zaidi, hujibu swali dhaifu zaidi na hakijakamilika.",
        ],
        keyTerms: ["HCF", "LCM", "kigawo", "kizidishio"],
        question: "Kengele mbili zinalia pamoja saa 09:00. Moja inalia kila baada ya dakika 18 na nyingine kila baada ya dakika 24. Zinalia pamoja tena saa ngapi?",
        choices: [
          c("10:12", true, "Kukutana tena kunatokea baada ya LCM(18, 24) = dakika 72 kutoka 09:00, ambayo ni 10:12."),
          c("10:00", false, "Hii ni dakika 60 baada ya 09:00, ambayo si kizidishio cha dakika 18 wala 24."),
          c("09:42", false, "Hii ni dakika 42 baada ya 09:00, ambayo si kizidishio cha pamoja cha 18 na 24."),
          c("10:24", false, "Hii ni dakika 84 baada ya 09:00. Kizidishio kidogo zaidi cha pamoja ni dakika 72, kwa hiyo zinakutana mapema kuliko hii."),
        ],
        why: "Kengele zinakutana tena baada ya kizidishio kidogo zaidi cha pamoja cha 18 na 24, ambayo ni dakika 72.",
        rule: "Vifurushi vinavyofanana huuliza HCF, wakati matukio yanayorudia na kukutana tena huuliza LCM, na jibu lazima likidhi sharti kali zaidi.",
        formula: {
          notation: "18 = 2 × 3²\n24 = 2³ × 3\nLCM = 2³ × 3² = dakika 72\n09:00 + dakika 72 = 10:12",
          meaning: "Muda wa kukutana lazima uwe kizidishio cha vipindi vyote viwili. Kizidishio kidogo zaidi cha pamoja hutoa mkutano wa kwanza baada ya kuanza.",
          example: "Kwa watawala 24 na kalamu 36 zilizowekwa katika vifurushi vinavyofanana, namba kubwa zaidi kwa kila kifurushi ni HCF(24, 36) = 12, ikitoa vifurushi 2 vya watawala na 3 vya kalamu.",
        },
        quickGo: q("Mwalimu ana kadi 40 za rangi nyekundu na 60 za rangi ya bluu na hufanya vifurushi vinavyofanana akitumia rangi moja kwa kila kifurushi. Ni namba gani kubwa zaidi ya kadi katika kila kifurushi?", [
          c("20", true, "Ukubwa mkubwa zaidi wa kifurushi lazima ugawanye 40 na 60. HCF(40, 60) = 20."),
          c("10", false, "Kumi ni kigawo cha pamoja, lakini si kikubwa zaidi. Ishirini pia inagawanya namba zote mbili."),
          c("120", false, "120 ni kizidishio kidogo zaidi cha pamoja. Ukubwa wa kifurushi lazima ugawanye kiasi zote mbili, kwa hiyo hauwezi kuzidi 40."),
          c("2,400", false, "Hii ni zao 40 × 60. Kigawo cha pamoja lazima kigawanye hesabu zote mbili kikamilifu na kiwe kidogo cha kutosha kwa kila kifurushi."),
        ]),
      },
    ],
    summary: [
      "Unaweza kutofautisha kigawo na kizidishio?",
      "Unaweza kusema kama namba ni namba ya kwanza au namba iliyounganika?",
      "Unaweza kujenga mti wa vigawo na kuandika matokeo kwa nukuu ya vipeo?",
      "Unaweza kupata HCF na LCM kutoka kwa uandikaji wa namba za kwanza?",
      "Unaweza kutumia maneno ya swali kuchagua kati ya HCF na LCM?",
    ],
  },
};
