import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_02: Record<string, TaughtLesson> = {
  negatives: {
    hook:
      "Maegesho ya chini ya ardhi yanaonyesha ghorofa hasi moja, hasi mbili na hasi tatu. Hasi mbili haimaanishi unachukua magari mawili. Ni ghorofa, ngazi mbili chini ya barabara. Namba hasi ni nafasi, si maelekezo ya kutoa.",
    why:
      "Joto chini ya sifuri, madeni, kina na nukta chini ya shoka zote hutumia namba hasi. Ishara inaonyesha thamani iko upande upi wa sifuri. Tarakimu zinaonyesha umbali kutoka sifuri. Kupanga, kujumlisha, kutoa na kuzidisha namba hasi kunafuata picha hiyo ya mstari wa namba, na sehemu zinafuata sheria zile zile.",
    sections: [
      {
        heading: "Chini ya sifuri bado ni nafasi",
        paragraphs: [
          "Namba hasi ni nafasi kwenye mstari wa namba, kushoto ya sifuri. Ishara inasema namba iko upande upi wa sifuri, na tarakimu zinasema iko umbali gani kutoka sifuri. Hasi saba na saba chanya zote ziko hatua saba kutoka sifuri, kwa pande zinazopingana. Hasi mbili ziko hatua mbili kushoto ya sifuri.",
          "Kupanga namba hasi huwashangaza watu wanaolinganisha tarakimu. Saba ni kubwa kuliko mbili, lakini hasi saba iko mbali zaidi kushoto kuliko hasi mbili, kwa hiyo hasi saba ni ndogo zaidi. Soma mstari wa namba kutoka kushoto kwenda kulia ili kwenda kutoka ndogo hadi kubwa. Joto la hasi saba ni baridi zaidi kuliko hasi mbili, na hilo linathibitisha kulinganisha.",
        ],
        keyTerms: ["namba hasi", "mstari wa namba", "nafasi"],
        question: "Namba ipi ni ndogo zaidi, −7 au −2?",
        choices: [
          c("−7", true, "−7 iko mbali zaidi kushoto kwenye mstari wa namba, kwa hiyo ni namba ndogo zaidi."),
          c("−2", false, "−2 iko karibu zaidi na sifuri na kulia ya −7, kwa hiyo ni kubwa zaidi kuliko hizo mbili."),
          c("Ni sawa", false, "Zote ni hasi lakini ziko katika nafasi tofauti. −7 iko hatua tano mbali zaidi kushoto."),
          c("Haiwezi kuamuliwa", false, "Weka zote mbili kwenye mstari wa namba: mbali zaidi kushoto ni ndogo zaidi, kwa hiyo −7 ni ndogo zaidi."),
        ],
        why: "Kwenye mstari wa namba, thamani zilizo mbali zaidi kushoto ni ndogo zaidi, na −7 iko kushoto ya −2.",
        rule: "Namba hasi ni nafasi kushoto ya sifuri, na thamani iliyo mbali zaidi kushoto kwenye mstari wa namba ni ndogo zaidi.",
        formula: {
          notation: "−7 < −2 < 0 < 2\n−7 iko hatua 7 kushoto ya 0\n−2 iko hatua 2 kushoto ya 0\nghorofa: −3 < −2 < −1 < 0",
          meaning:
            "Ishara hutoa upande wa sifuri na tarakimu hutoa umbali kutoka sifuri. Kusoma kutoka kushoto kwenda kulia hupanga thamani kutoka ndogo hadi kubwa.",
          example:
            "Ghorofa yenye lebo −3 iko chini ya ghorofa yenye lebo −1. Joto la −5 °C ni baridi zaidi kuliko −2 °C kwa sababu −5 iko mbali zaidi kushoto.",
        },
        quickGo: q("Panga −4, 3, −9 na 0 kutoka ndogo hadi kubwa.", [
          c("−9, −4, 0, 3", true, "Soma kutoka kushoto kwenda kulia kwenye mstari: −9 iko mbali zaidi kushoto, kisha −4, kisha 0, kisha 3."),
          c("−4, −9, 0, 3", false, "−9 iko mbali zaidi kushoto kuliko −4, kwa hiyo −9 lazima ije kwanza."),
          c("0, 3, −4, −9", false, "Hii inaanza na thamani zisizo hasi. Thamani hasi ziko kushoto ya sifuri na ni ndogo zaidi."),
          c("3, 0, −4, −9", false, "Hii ni kutoka kubwa hadi ndogo, kinyume cha kile kilichoombwa."),
        ]),
      },
      {
        heading: "Kujumlisha husogea kulia, kutoa husogea kushoto",
        paragraphs: [
          "Kujumlisha namba chanya husogea kulia kwenye mstari wa namba, na kujumlisha namba hasi husogea kushoto. Kutoa namba chanya husogea kushoto. Kutoa namba hasi hufuta mwendo wa kushoto, kwa hiyo husogea kulia. Operesheni hutaja mwendo na ishara hutaja mwelekeo.",
          "Ndiyo sababu 5 − (−3) = 8. Anza 5 na uondoe mwendo wa hatua tatu kushoto, ambao unakupeleka hatua tatu kulia. Andika kutoa namba hasi kama kujumlisha ukubwa wake chanya: 5 + 3 = 8. Hakiki kwa kurudi nyuma na 8 + (−3) = 5.",
        ],
        keyTerms: ["mstari wa namba", "kutoa", "namba hasi"],
        question: "5 − (−3) ni nini?",
        choices: [
          c("8", true, "Kutoa −3 husogea hatua tatu kulia kutoka 5, kwa hiyo jibu ni 8."),
          c("2", false, "Hii inatoa ukubwa 3 badala ya kubadilisha mwelekeo wake. Kutoa namba hasi husogea kulia."),
          c("−8", false, "Hii husogea kushoto kutoka 5 na kutoa ishara isiyo sahihi. Kuondoa mwendo wa kushoto hukupeleka kulia."),
          c("−2", false, "Hii inatoa ukubwa na kubadilisha upande usio sahihi. Anza 5 na usogee hatua 3 kulia."),
        ],
        why: "Kutoa namba hasi ni kujumlisha ukubwa wake chanya, kwa hiyo 5 − (−3) = 5 + 3 = 8.",
        rule: "Kwenye mstari wa namba kujumlisha husogea kulia, kutoa husogea kushoto, na kutoa namba hasi husogea kulia.",
        formula: {
          notation: "5 − (−3) = 5 + 3 = 8\nhakiki: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning:
            "Kuondoa mwendo wa kushoto huupeleka mwendo huo kulia. Kuandika ishara mbili kama kujumlisha hufanya mwelekeo uwe wazi.",
          example:
            "Kuanza 5 na kufuta mwendo wa hatua 3 kushoto kunatua 8. Kujumlisha namba hasi tena kunatoa 8 + (−3) = 5, kurudi mwanzo.",
        },
        quickGo: q("Fanya 3 − 8.", [
          c("−5", true, "Anza 3 na usogee nafasi 8 kushoto. Mwendo unapita sifuri na unatua −5."),
          c("5", false, "Hii inatoa namba ndogo kutoka kubwa. Anza 3 na usogee kushoto, kwa hiyo jibu ni hasi."),
          c("−11", false, "Hii inajumlisha ukubwa na kuweka ishara hasi. Kutoa husogea kushoto kutoka 3, nafasi tano hadi −5."),
          c("11", false, "Hii inajumlisha 3 na 8. Kutoa husogea kushoto kutoka 3 na kunatoa −5."),
        ]),
      },
      {
        heading: "Hasi mbili hutoa chanya",
        paragraphs: [
          "Kuzidisha kwa namba hasi hubadilisha ishara ya zao; kila kigawo hasi hubadilisha ishara ya zao. Kubadilika mara moja hufanya zao kuwa hasi, na kubadilika mara mbili kunafutana na kulifanya liwe chanya. Kwa hiyo (−2) × (−3) = 6. Mgawanyo unafuata sheria ile ile kwa sababu mgawanyo huuliza namba ipi ikizidishwa kwa kigawanyo inatoa jibu. Chanya gawanywa kwa hasi ni hasi, na hasi gawanywa kwa hasi ni chanya.",
          "Mfululizo unaonyesha kwa nini sheria ya ishara haiepukiki. Shikilia kigawo cha pili kwenye −3 na punguza kigawo cha kwanza kwa moja kila mara: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Zao huongezeka kwa 3 kila hatua. Kuendelea kunatoa (−1) × (−3) = 3 na (−2) × (−3) = 6.",
        ],
        keyTerms: ["kigawo", "zao", "namba hasi"],
        question: "(−2) × (−3) ni nini?",
        choices: [
          c("6", true, "Vigawo vyote viwili ni hasi. Kubadilika mara mbili hutoa zao chanya, na 2 × 3 = 6."),
          c("−6", false, "Kigawo kimoja hasi kingetoa −6. Kwa vigawo viwili hasi ishara hufutana."),
          c("−5", false, "Hii inatoa ukubwa. Kuzidisha hutumia ukubwa 2 na 3, ambao huzidisha kupata 6, na hasi mbili hutoa chanya."),
          c("1", false, "Hii inajumlisha namba badala ya kuzidisha. Zao ni 2 × 3 lenye ishara chanya."),
        ],
        why: "Vigawo viwili hasi hubadilisha ishara mara mbili, hurudi chanya, na ukubwa huzidisha kupata sita.",
        rule: "Kila kigawo hasi hubadilisha ishara, kwa hiyo vigawo viwili hasi hutoa zao au jibu la mgawanyo chanya.",
        formula: {
          notation: "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          meaning:
            "Kushikilia kigawo kimoja na kupunguza kingine kwa moja hufanya zao liongezeke kwa ukubwa wa kigawo kilichoshikiliwa. Mfululizo unalazimisha hasi mara hasi kuwa chanya.",
          example:
            "Vigawo viwili hasi hutoa zao chanya: (−2) × (−3) = 6. Kwa kigawo kimoja hasi, (−5) × 3 = −15.",
        },
        quickGo: q("Fanya (−4) × 5.", [
          c("−20", true, "Kuna kigawo kimoja hasi, kwa hiyo zao ni hasi. Nne mara tano ni 20, ambayo inatoa −20."),
          c("20", false, "Hii inapuuza ishara hasi. Kigawo kimoja hasi hufanya zao kuwa hasi."),
          c("−9", false, "Hii inajumlisha ukubwa na ishara hasi. Kuzidisha huzidisha 4 kwa 5, si kujumlisha 4 na 5."),
          c("9", false, "Hii inajumlisha 4 na 5. Operesheni ni kuzidisha, na kigawo kimoja ni hasi."),
        ]),
      },
      {
        heading: "Sehemu inaweza kuwa chini ya sifuri pia",
        paragraphs: [
          "Sehemu hasi inakaa kushoto ya sifuri kwenye mstari ule ule wa namba. Hasi tatu juu ya nne na hasi mbili juu ya tatu zote ni hasi, kwa hiyo ziandike upya kwa asili ya pamoja ili kuzilinganisha: −3/4 = −9/12 na −2/3 = −8/12. Kwa kuwa −9/12 iko mbali zaidi kushoto, −3/4 ni ndogo zaidi.",
          "Operesheni nne zinatumia sheria zile zile za ishara kama namba kamili. Jumlisha au toa sehemu tu baada ya kupata asili ya pamoja. Amua ishara ya kuzidisha au kugawanya kabla ya kufanya kazi na ukubwa, na kugawanya kwa sehemu ni kuzidisha kwa sehemu iliyopinduliwa. Katika (−2/3) × (−1/2), hasi mbili hutoa zao chanya, na kiasi cha juu na asili huzidishwa kupata 1/3.",
        ],
        keyTerms: ["asili ya pamoja", "sehemu iliyopinduliwa", "kiasi"],
        question: "Ni ipi iliyo ndogo zaidi, −3/4 au −2/3?",
        choices: [
          c("−3/4", true, "Katika kumi na mbili, −3/4 = −9/12 na −2/3 = −8/12. −9/12 iko mbali zaidi kushoto, kwa hiyo −3/4 ni ndogo zaidi."),
          c("−2/3", false, "−2/3 iko karibu zaidi na sifuri kuliko −3/4. Upande wa hasi, kuwa karibu na sifuri ni kuwa kubwa zaidi."),
          c("Ni sawa", false, "Ukubwa wake unatofautiana: 3/4 = 9/12 ni kubwa kuliko 8/12 = 2/3, na zote zote ni hasi."),
          c("Haiwezi kuamuliwa", false, "Tumia asili ya pamoja ya 12: −9/12 ni ndogo kuliko −8/12."),
        ],
        why: "Kwa asili ya pamoja, −9/12 iko mbali zaidi kushoto kuliko −8/12, kwa hiyo −3/4 ni ndogo zaidi.",
        rule: "Sehemu hasi hufuata mpangilio ule ule kwenye mstari wa namba na sheria zile zile za ishara kama namba kamili; pata asili ya pamoja kabla ya kulinganisha au kujumlisha.",
        formula: {
          notation: "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, kwa hiyo −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          meaning:
            "Asili ya pamoja hufanya ukubwa wa vipande uwe sawa. Kwa kuzidisha na kugawanya, amua ishara kwanza kisha fanya kazi na ukubwa na sehemu iliyopinduliwa.",
          example:
            "−3/4 gawanywa kwa 2/5 ina thamani hasi, kwa hiyo jibu ni hasi. Kuzidisha kwa sehemu iliyopinduliwa 5/2 kunatoa 15/8, kwa hiyo jibu ni −15/8.",
        },
        quickGo: q("Fanya −1/2 + 3/4.", [
          c("1/4", true, "Andika −1/2 kama −2/4. Kisha −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Angalia ishara: −2 + 3 = 1, kwa hiyo jumla ni chanya, si hasi."),
          c("1/2", false, "Hii inabadilisha −1/2 kuwa −1/4 kabla ya kujumlisha, ambayo hubadilisha thamani yake. Tumia −2/4."),
          c("5/4", false, "Hii inajumlisha ukubwa badala ya kiasi cha juu chenye ishara. Kiasi cha juu ni −2 na 3, ambavyo vinajumlisha kupata 1."),
        ]),
      },
    ],
    summary: [
      "Unaweza kupanga namba hasi kwenye mstari wa namba?",
      "Unaweza kujumlisha namba chanya na hasi ukivuka sifuri?",
      "Unaweza kutoa namba hasi na kueleza kwa nini hilo husogea kulia?",
      "Unaweza kutumia sheria za ishara kwa zao?",
      "Unaweza kutumia sheria za ishara kwa majibu ya mgawanyo?",
      "Unaweza kulinganisha na kukokotoa sehemu hasi?",
    ],
  },

  fractions: {
    hook:
      "Marafiki wawili wanaagiza pizza ya ukubwa sawa. Mmoja anaikata katika vipande vinne sawa na anakula kimoja. Mwingine anaikata katika vipande vinane sawa na anakula kimoja. Wote walikula kipande kimoja. Je, walikula kiasi kile kile cha pizza?",
    why:
      "Sehemu ina kazi mbili tofauti katika namba mbili. Namba ya chini huweka ukubwa wa kila kipande. Namba ya juu huhesabu vipande ulivyonavyo. Kubadilisha kazi hizo huleta makosa mengi ya sehemu. Kuona sehemu kama nukta kwenye mstari wa namba pia huziunganisha na desimali na asilimia.",
    sections: [
      {
        heading: "Sehemu huhesabu vipande vya ukubwa mmoja",
        paragraphs: [
          "Sehemu huandikwa kama namba mbili kamili zenye mstari kati yao. Asili ni namba ya chini. Inasema nzima ilikatwa katika vipande vingapi sawa. Kiasi ni namba ya juu. Huhesabu ni vipande vingapi kati ya hivyo unavyochukua. Katika 3/8, nzima ilikatwa katika vipande vinane sawa na unachukua vitatu kati ya hivyo.",
          "Sehemu ya kitengo ina kiasi cha 1, kama 1/5 au 1/8. Asili huweka ukubwa wa kipande kimoja, kwa hiyo asili kubwa zaidi hufanya kila kipande kuwa kidogo zaidi. Kukata keki moja katika sehemu tano kunatoa vipande vikubwa kuliko kuikata katika sehemu nane. Kila kipande huwa kidogo zaidi wakati nzima ile ile inagawanywa kwa njia nyingi zaidi.",
        ],
        keyTerms: ["kiasi", "asili", "sehemu ya kitengo"],
        question: "Pizza imekatwa katika vipande 8 sawa na unakula 3. Ulikula sehemu ipi ya pizza?",
        choices: [
          c("3/8", true, "Asili 8 huhesabu vipande sawa vya nzima, na kiasi 3 huhesabu vipande ulivyokula."),
          c("8/3", false, "Hii inabadilisha kazi. Nane ni idadi ya vipande sawa vya nzima, si idadi uliyokula."),
          c("3/5", false, "Namba ya chini lazima ihesabu vipande vyote 8 sawa, si vipande 5 vilivyobaki."),
          c("5/8", false, "Hii inahesabu vipande 5 ambavyo hukula. Kiasi lazima kihesabu vipande 3 ulivyokula."),
        ],
        why: "Asili huhesabu vipande vyote sawa vya nzima na kiasi huhesabu vipande vilivyochukuliwa.",
        rule: "Sehemu hutaja hesabu ya vipande sawa: asili huweka ukubwa wa kipande na kiasi huhesabu vipande.",
        formula: {
          notation: "3/8: kiasi 3, asili 8\n1/8 ni sehemu ya kitengo\n1/5 > 1/8",
          meaning:
            "Nzima imekatwa katika nane sawa na vitatu vimechukuliwa. Moja ya tano ni kubwa kuliko moja ya nane kwa sababu tano ni vipande vikubwa zaidi.",
          example:
            "1/5 ni kipande kimoja kutoka nzima iliyokatwa vipande 5. 1/8 ni kipande kimoja kutoka nzima ile ile iliyokatwa vipande 8, kwa hiyo 1/5 ni kubwa zaidi.",
        },
        quickGo: q("Ni ipi iliyo kubwa zaidi: robo moja au moja ya sita?", [
          c("Robo moja", true, "Robo ni vipande vikubwa kuliko moja ya sita kwa sababu nzima ile ile imekatwa vipande vichache zaidi."),
          c("Moja ya sita", false, "Asili 6 ni kubwa zaidi, kwa hiyo kila moja ya sita ni ndogo kuliko robo. Asili kubwa hufanya vipande vidogo."),
          c("Ni sawa", false, "Robo moja ni 3/12 na moja ya sita ni 2/12, kwa hiyo si sawa."),
          c("Haiwezi kuamuliwa", false, "Zote mbili ni sehemu za kitengo, kwa hiyo kulinganisha asili huamua: 4 < 6 inamaanisha robo ni kubwa zaidi."),
        ]),
      },
      {
        heading: "Kiasi kimoja, majina mengi",
        paragraphs: [
          "Kuzidisha kiasi na asili kwa namba ile ile isiyo sifuri hutengeneza sehemu sawa. Vipande huwa vidogo zaidi na vingi zaidi, kwa hiyo kiasi cha jumla kinabaki sawa. Kuzidisha 2/3 juu na chini kwa 5 kunatoa 10/15. Ulibadilisha jina la vipande bila kubadilisha thamani.",
          "Ili kulinganisha sehemu zenye asili tofauti, ziandike upya kwa asili ya pamoja. Tatu juu ya tatu na robo zote zinakuwa kumi na mbili: 2/3 = 8/12 na 3/4 = 9/12, kwa hiyo 3/4 ni kubwa zaidi. Kurahisisha sehemu ni kugawanya juu na chini kwa kigawo cha pamoja hadi hakuna kigawo cha zaidi ya 1 kilichobaki. Kugawanya 12/18 kwa 6 kunatoa 2/3.",
        ],
        keyTerms: ["sehemu sawa", "asili ya pamoja", "kigawo"],
        question: "Sehemu ipi ni sawa na 2/3?",
        choices: [
          c("4/6", true, "Kuzidisha kiasi 2 na asili 3 kwa 2 kunatoa 4/6, ambayo ni kiasi kile kile."),
          c("4/5", false, "Kiasi kilizidishwa mara mbili lakini asili iliongezwa kwa 2 badala ya kuzidishwa mara mbili."),
          c("2/6", false, "Asili peke yake ilizidishwa kwa 2, kwa hiyo sehemu hii ni nusu ya ukubwa wa 2/3."),
          c("3/4", false, "3/4 ni kubwa kuliko 2/3. Si sawa: 2/3 = 8/12 na 3/4 = 9/12."),
        ],
        why: "Kuzidisha juu na chini kwa namba ile ile huweka sehemu hiyo sawa.",
        rule: "Kuzidisha au kugawanya kiasi na asili kwa namba ile ile isiyo sifuri hubadilisha jina la sehemu bila kubadilisha thamani yake.",
        formula: {
          notation: "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 na 2/3 = 8/12\nkwa hiyo 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning:
            "Mstari wa kwanza hutengeneza sehemu sawa. Mistari ya kati hutumia asili ya pamoja ya 12 kulinganisha. Mstari wa mwisho hurahisisha kwa kigawo cha pamoja cha 6.",
          example:
            "Vipande sawa hufanya hesabu zilinganishwe. Tisa juu ya kumi na mbili ni moja juu ya kumi na mbili zaidi ya nane juu ya kumi na mbili, kwa hiyo tatu juu ya nne ni kubwa kuliko mbili juu ya tatu.",
        },
        quickGo: q("Ni ipi iliyo kubwa zaidi, 3/5 au 5/8?", [
          c("5/8", true, "Katika arobaini, 3/5 = 24/40 na 5/8 = 25/40. Ishirini na tano juu ya arobaini ni kubwa zaidi."),
          c("3/5", false, "Hii inaonekana kubwa kwa sababu asili yake 5 ni ndogo zaidi. Katika arobaini ni 24/40 dhidi ya 25/40."),
          c("Ni sawa", false, "Sehemu zinatofautiana kwa 1/40: 5/8 = 25/40 na 3/5 = 24/40."),
          c("Hakuna inayoweza kulinganishwa", false, "Sehemu yoyote mbili zinaweza kulinganishwa baada ya kuziandika upya kwa asili ya pamoja."),
        ]),
      },
      {
        heading: "Sehemu ni namba moja kwenye mstari",
        paragraphs: [
          "Kila sehemu inakaa katika nukta moja kwenye mstari wa namba. Nukta 3/4 iko kati ya 0 na 1, karibu zaidi na 1. Sehemu yenye kiasi kikubwa kuliko asili ni sehemu isiyo ya kawaida. Saba juu ya nne ni sehemu isiyo ya kawaida na inakaa zaidi ya 1. Kuiandika kama nzima moja na tatu juu ya nne kunatoa namba mchanganyiko.",
          "Ili kujaribu sehemu dhidi ya nusu, zidisha kiasi mara mbili na ulinganishe matokeo na asili. Kwa 3/8, kuzidisha 3 mara mbili kunatoa 6, ambayo ni ndogo kuliko 8, kwa hiyo 3/8 iko chini ya nusu. Hii inafanya kazi wakati asili ni chanya, na inatoa ukaguzi wa haraka kabla ya kubadilisha sehemu ili kuzilinganisha.",
        ],
        keyTerms: ["sehemu isiyo ya kawaida", "namba mchanganyiko", "mstari wa namba"],
        question: "Namba mchanganyiko ipi ni sawa na 7/4?",
        choices: [
          c("1 3/4", true, "7/4 ni 4/4 na 3/4, kwa hiyo ni nzima moja na robo tatu."),
          c("3 1/4", false, "Hii ingekuwa 13/4. Inabadilisha nzima na sehemu iliyobaki."),
          c("7 1/4", false, "Hii ingekuwa 29/4. Saba ni kiasi cha sehemu isiyo ya kawaida, si idadi ya nzima."),
          c("4 3/4", false, "Hii ingekuwa 19/4. Nne ni asili, inayosema kila kipande ni robo."),
        ],
        why: "Saba juu ya nne hupangwa katika kundi moja la robo nne na robo tatu zilizobaki.",
        rule: "Sehemu isiyo ya kawaida na namba mchanganyiko hutaja nukta moja kwenye mstari wa namba, na sehemu iko chini ya nusu wakati kiasi chake mara mbili ni chini ya asili.",
        formula: {
          notation: "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, kwa hiyo 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, kwa hiyo 5/8 > 1/2",
          meaning:
            "Kupanga robo hubadilisha sehemu isiyo ya kawaida kuwa namba mchanganyiko. Kuzidisha kiasi mara mbili kunatoa kulinganisha kwa haraka na nusu.",
          example:
            "Saba juu ya nne ni nzima moja kamili ya robo nne pamoja na robo tatu zaidi, moja na robo tatu kwenye mstari wa namba.",
        },
        quickGo: q("5/12 ni kubwa au ndogo kuliko nusu?", [
          c("Ndogo kuliko nusu", true, "Zidisha kiasi mara mbili: 2 × 5 = 10, ambayo ni ndogo kuliko 12, kwa hiyo 5/12 iko chini ya nusu."),
          c("Kubwa kuliko nusu", false, "Hii ingehitaji mara mbili ya 5 kuwa zaidi ya 12. Kumi ni ndogo kuliko kumi na mbili."),
          c("Sawa na nusu", false, "Nusu ya 12 ni 6, na 5/12 ni moja juu ya kumi na mbili ndogo kuliko 6/12."),
          c("Haiwezi kulinganishwa na nusu", false, "Kuzidisha kiasi mara mbili hulinganisha sehemu yoyote chanya na nusu moja kwa moja."),
        ]),
      },
      {
        heading: "Desimali na asilimia hutaja namba ile ile",
        paragraphs: [
          "Sehemu, desimali na asilimia ni njia tatu za kuandika thamani moja. Tatu juu ya nne, 0.75 na 75% zote zinakaa katika nukta moja. Nukta ya desimali hutenganisha safu ya mamoja na safu ya kumi za kumi. Kubadilisha sehemu kuwa desimali ni kugawanya kiasi kwa asili.",
          "Asilimia ni sehemu kati ya 100, kwa hiyo kubadilisha desimali kuwa asilimia ni kuzidisha kwa 100. Kubadilisha njia ya kuandika hakubadilishi kiasi. Kuona thamani ile ile katika njia zote tatu hufanya maswali ya asilimia kuwa rahisi kwa sababu desimali mara nyingi ni njia ya haraka zaidi ya kukokotoa.",
        ],
        keyTerms: ["desimali", "asilimia", "nukta ya desimali"],
        question: "Jozi ipi inaonyesha thamani ile ile na 3/4?",
        choices: [
          c("0.75 na 75%", true, "Tatu gawanywa kwa nne ni 0.75, na kuzidisha 0.75 kwa 100 kunatoa 75%."),
          c("0.34 na 34%", false, "Hii inachukulia tarakimu za 3 na 4 kama desimali. Gawanya 3 kwa 4 kupata 0.75."),
          c("0.75 na 34%", false, "0.75 ni sahihi, lakini 0.75 kama asilimia ni 75%, si 34%."),
          c("7.5 na 75%", false, "Nukta ya desimali iko nafasi moja mbali zaidi kulia. Tatu juu ya nne ni chini ya moja."),
        ],
        why: "Gawanya kiasi kwa asili kupata desimali, kisha zidisha kwa 100 kupata asilimia.",
        rule: "Sehemu, desimali na asilimia zinaweza kutaja namba ile ile: gawanya kupata desimali na zidisha kwa 100 kupata asilimia.",
        formula: {
          notation: "3/4 = 3 ÷ 4 = 0.75\n0.75 × 100 = 75%\n1/5 = 0.20 = 20%",
          meaning:
            "Kugawanya kiasi kwa asili kunatoa desimali. Asilimia ni desimali hiyo ikizidishwa kwa 100.",
          example:
            "Tatu juu ya nne ni sifuri nukta saba tano. Zidisha kwa 100 na unapata asilimia sabini na tano. Thamani haikubadilika.",
        },
        quickGo: q("Andika 0.6 kama asilimia.", [
          c("60%", true, "Zidisha 0.6 kwa 100 kupata 60%. Asilimia huhesabu mia za kumi, kwa hiyo 0.6 ni sitini za mia."),
          c("6%", false, "Hii ilizidisha kwa 10 badala ya 100. Asilimia sita ni 0.06, ndogo mara kumi."),
          c("0.6%", false, "Hii ni 0.006 kama desimali. Kubadilisha desimali kuwa asilimia huzidisha kwa 100."),
          c("600%", false, "Hii ilizidisha kwa 1000. Asilimia mia sita ni 6, si 0.6."),
        ]),
      },
    ],
    summary: [
      "Unaweza kutaja kiasi na asili na kusema kila kimoja huhesabu nini?",
      "Unaweza kutengeneza sehemu sawa na kulinganisha sehemu mbili kwa asili ya pamoja?",
      "Unaweza kubadilisha kati ya sehemu isiyo ya kawaida, namba mchanganyiko na nukta kwenye mstari wa namba?",
      "Unaweza kuandika thamani moja kama sehemu, desimali na asilimia?",
    ],
  },
};
