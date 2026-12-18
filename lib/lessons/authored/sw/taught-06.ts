import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    hook:
      "Shule huhifadhi kalamu zake za ubao mweupe katika masanduku yanayofanana. Kila sanduku lina idadi sawa isiyojulikana ya kalamu. Rafu yenye masanduku matatu na kalamu nne zilizo nje ina kalamu 3x + 4. Usemi ni maelezo mafupi ya kiasi, si msimbo wa kujifunza.",
    why:
      "Aljebra huanza wakati namba bado haijulikani lakini bado inapaswa kuhesabiwa na kuunganishwa. Herufi huitaja namba hiyo, na kizidishi huhesabu nakala ngapi za herufi hiyo unazo. Kutoka wazo hilo hufuata kukusanya mihula inayofanana, kupanua mabano na kuingiza thamani kukagua kwamba usemi bado unamaanisha kile kile.",
    sections: [
      {
        heading: "Herufi ni namba yenye jina",
        paragraphs: [
          "Katika 5x, 5 ni kizidishi na x ni kisichojulikana. Usemi unamaanisha nakala tano za x zilizojumlishwa pamoja. Ikiwa x ni 4, thamani ni 5 × 4 = 20. Haimaanishi tano zikifuatiwa na nne wala tano pamoja na nne. Kizidishi hukuambia una nakala ngapi za herufi hiyo.",
          "Herufi inaweza kuwa kigeu, ambayo ni namba inayobadilika kutoka hali hadi hali. Pia inaweza kuwa kisichojulikana, yaani thamani moja inayosubiri kupatikana. Ikiwa daftari linagharimu £3, gharama ya daftari n ni 3n, ambapo n ni kigeu. Ukiwa na masanduku matatu na kalamu nne zilizo nje na kalamu 22 kwa jumla, x ni kisichojulikana. Weka thamani katika usemi na unakuwa namba.",
        ],
        keyTerms: ["kizidishi", "kisichojulikana", "kigeu", "usemi"],
        question: "Ikiwa x = 4, thamani ya 5x ni ipi?",
        choices: [
          c("20", true, "5x inamaanisha 5 × x, kwa hiyo kubadilisha x kwa 4 kunatoa 5 × 4 = 20."),
          c("9", false, "Tisa inatoka kujumlisha 5 + 4. Kizidishi 5 kinamaanisha nakala tano zilizozidishwa, si zilizojumlishwa."),
          c("54", false, "Hii inaandika tarakimu 5 kando ya 4. Katika 5x, 5 inazidisha x."),
          c("1", false, "Hii inatoa 4 kutoka 5. Kuzidisha kunatoa 20."),
        ],
        why: "Kizidishi 5 huhesabu nakala tano za x, kwa hiyo 5x ni 5 × 4 wakati x = 4.",
        rule: "Kizidishi huhesabu nakala za kisichojulikana, kwa hiyo 5x inamaanisha 5 ikizidishwa kwa x.",
        formula: {
          notation: "5x inamaanisha 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: masanduku matatu na kalamu nne zilizo nje\ndaftari n kwa £3 kila moja: 3n",
          meaning:
            "Kizidishi hueleza ni nakala ngapi za herufi zilizopo. Muhula usiobadilika huhesabu kiasi tofauti kisicho na herufi.",
          example:
            "Ikiwa daftari linagharimu £3 na unanunua daftari n, gharama ni 3n. Wakati n = 5, gharama ni 3 × 5 = £15.",
        },
        quickGo: q("Ikiwa y = 6, thamani ya 3y + 5 ni ipi?", [
          c("23", true, "3y inamaanisha 3 × 6 = 18, kisha jumlisha 5 kupata 23."),
          c("18", false, "Hii inafanya 3y lakini inasahau kujumlisha 5."),
          c("14", false, "Hii inajumlisha 3 + 6 + 5. 3 inazidisha y badala ya kujumlishwa."),
          c("9", false, "Hii inajumlisha 3 + 6 na inasahau kuzidisha na 5."),
        ]),
      },
      {
        heading: "Mihula inayofanana peke yake inaweza kuhesabiwa pamoja",
        paragraphs: [
          "Mihula ni sehemu za usemi zinazotenganishwa na kujumlisha na kutoa. Katika 7x + 4 − 3x + 9 kuna mihula minne: miwili yenye x na mbili ambazo ni namba zisizo na herufi. Mihula inayofanana ina sehemu ya herufi ile ile hasa, kwa hiyo 7x na −3x ni mihula inayofanana na 4 na 9 ni mihula inayofanana. Zikusanye kurahisisha: 7x − 3x = 4x na 4 + 9 = 13, ikitoa 4x + 13.",
          "Mihula yenye herufi tofauti haiwezi kuunganishwa. Usemi 3x + 2y huhesabu tatu za kitu kimoja na mbili za kingine, kwa hiyo unabaki kama ulivyo; kuandika 5xy hubuni zao ambalo halikuwepo kamwe. Vilevile, 3x na 2x² zinabaki kando kwa sababu x na x² ni kiasi tofauti. Kuingiza namba katika usemi wa awali na katika urahisishaji unaopendekezwa huonyesha kosa mara moja.",
        ],
        keyTerms: ["mihula inayofanana", "kurahisisha", "namba zisizo na herufi"],
        question: "Rahisisha 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "Kusanya mihula ya x: 7x − 3x = 4x. Kusanya namba zisizo na herufi: 4 + 9 = 13."),
          c("4x + 9", false, "Hii inatoa mihula ya x lakini inaacha namba isiyo na herufi 4."),
          c("10x + 13", false, "Hii inajumlisha 7x + 3x badala ya kutoa 3x. Ishara ni sehemu ya muhula, kwa hiyo 7x − 3x = 4x."),
          c("13x", false, "Hii inaunganisha namba zisizo na herufi na mihula ya x. Namba zisizo na herufi zinabaki kando na nakala za x."),
        ],
        why: "Mihula ya x huungana kuwa 4x na namba zisizo na herufi huungana kuwa 13, na zinabaki kando.",
        rule:
          "Ni mihula inayofanana yenye sehemu ile ile ya herufi peke yake inayoweza kukusanywa, na namba zisizo na herufi ni kundi lao.",
        formula: {
          notation:
            "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning:
            "Panga mihula yenye sehemu ile ile ya herufi pamoja na upange namba zisizo na herufi pamoja. Jumlisha au toa vizidishi vyao, ukiacha sehemu ya herufi ilivyo.",
          example:
            "Kwa 5x + 8 − 2x + 3, mihula ya x hutoa 5x − 2x = 3x na namba zisizo na herufi hutoa 8 + 3 = 11, kwa hiyo jibu ni 3x + 11.",
        },
        quickGo: q("Rahisisha 9a + 5 − 4a + 2.", [
          c("5a + 7", true, "9a − 4a = 5a, na 5 + 2 = 7, kwa hiyo usemi uliorahisishwa ni 5a + 7."),
          c("5a + 5", false, "Hii inakusanya mihula ya a lakini inasahau kujumlisha namba isiyo na herufi 2."),
          c("13a + 7", false, "Hii inajumlisha 9a + 4a badala ya kutoa 4a."),
          c("9a + 7", false, "Hii inaunganisha namba zisizo na herufi lakini inaacha mihula ya a bila kukusanywa."),
        ]),
      },
      {
        heading: "Kupanua huzidisha mabano yote",
        paragraphs: [
          "Mabano huweka mihula pamoja kama kiasi kimoja. Katika 3(x + 4), kiasi kizima x + 4 kinazidishwa na 3, kwa hiyo mihula yote miwili iliyo ndani inazidishwa na 3. Ili kupanua, andika 3 × x + 3 × 4 = 3x + 12. Mfano wa eneo unaonyesha mstatili wenye urefu wa vitengo 3 na upana x + 4, uliofanywa na kipande cha 3x na kipande cha 12.",
          "Kanuni hiyo hiyo inafanya kazi kwa kutoa na kwa vizidishi hasi: 4(2x − 3) = 8x − 12, na −2(x + 5) = −2x − 10 kwa sababu kizidishi −2 kinazidisha mihula yote miwili. Kagua kwa kuingiza thamani kwenye mabano na kwenye upanuzi. Kwa 4(2x − 3) katika x = 1, mabano yanatoa 4 × (−1) = −4 na 8x − 12 inatoa −4, kwa hiyo zinalingana.",
        ],
        keyTerms: ["mabano", "panua", "kizidishi", "mfano wa eneo"],
        question: "Panua 3(x + 4).",
        choices: [
          c("3x + 12", true, "Zidisha mihula yote miwili iliyo ndani ya mabano kwa 3: 3 × x = 3x na 3 × 4 = 12."),
          c("3x + 4", false, "Hii inazidisha x peke yake. Kizidishi 3 lazima pia kizidishe 4."),
          c("x + 12", false, "Hii inazidisha 4 kwa 3 lakini inaacha kizidishi kwenye x."),
          c("3x + 7", false, "Hii inajumlisha 3 + 4 badala ya kuzidisha. Kizidishi 3 kinazidisha mabano yote."),
        ],
        why: "Kizidishi 3 kinazidisha x na 4 kando, ikitoa 3x + 12.",
        rule: "Kupanua mabano huzidisha kila muhula ulio ndani kwa kizidishi kilicho nje.",
        formula: {
          notation:
            "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning:
            "Kila muhula ulio ndani ya mabano unazidishwa na kizidishi kilicho nje. Kizidishi hasi hubadilisha ishara ya kila muhula ulio ndani.",
          example:
            "Kwa 2(3x + 4), zidisha mihula yote miwili mara mbili kupata 6x + 8. Katika x = 1, mabano yanatoa 2 × 7 = 14 na 6 + 8 = 14.",
        },
        quickGo: q("Panua 5(2x − 3).", [
          c("10x − 15", true, "Zidisha 2x kwa 5 kupata 10x na −3 kwa 5 kupata −15."),
          c("10x − 3", false, "Hii inazidisha 2x peke yake na kuacha −3 kwenye ukubwa wake wa awali."),
          c("2x − 15", false, "Hii inazidisha −3 kwa 5 lakini inasahau kuzidisha 2x kwa 5."),
          c("10x + 15", false, "Ishara ya −3 inabaki hasi ikizidishwa kwa 5 chanya, kwa hiyo namba isiyo na herufi ni −15."),
        ]),
      },
      {
        heading: "Kuingiza namba huonyesha usemi bado unamaanisha kile kile",
        paragraphs: [
          "Kuingiza namba ni kubadilisha kila nakala ya herufi kwa namba, kisha kutafuta thamani ya jibu. Usemi wa awali na umbo lake lililorahisishwa lazima utoe thamani ile ile kwa kila namba inayoruhusiwa. Kwa 7x + 4 − 3x + 9 katika x = 2, wa awali unatoa 14 + 4 − 6 + 9 = 21 na urahisishaji 4x + 13 unatoa 8 + 13 = 21.",
          "Kuingiza namba pia hugeuza usemi kuwa kiasi kinachoelezwa. Mstatili wenye upana wa x sentimita na urefu wa 2x + 5 una mzingo 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Wakati x = 8, mzingo ni 6 × 8 + 10 = 58 cm. Ikiwa tofauti inaonekana, urahisishaji umepoteza muhula au ishara.",
        ],
        keyTerms: ["kuingiza namba", "kutafuta thamani", "muhula"],
        question: "Kagua 7x + 4 − 3x + 9 = 4x + 13 katika x = 2. Pande zote mbili hutoa thamani gani?",
        choices: [
          c("21 pande zote", true, "Wa awali ni 14 + 4 − 6 + 9 = 21, na 4x + 13 ni 8 + 13 = 21."),
          c("17 pande zote", false, "Kumi na saba ni thamani ya 4x + 9 katika x = 2, ambayo inaacha namba isiyo na herufi 4."),
          c("21 na 17", false, "Urahisishaji sahihi hutoa thamani ile ile kwa namna zote mbili. Kumi na saba inatoka kwenye urahisishaji usio sahihi."),
          c("8 na 21", false, "Nane ni 4x peke yake, si 4x + 13. Usemi uliorahisishwa hutoa 21."),
        ],
        why: "Kuingiza x = 2 katika kila namna kunatoa thamani ile ile, 21.",
        rule:
          "Kuingiza namba hubadilisha herufi kwa namba na kukagua kwamba usemi wa awali na uliorahisishwa hutoa thamani ile ile.",
        formula: {
          notation:
            "7x + 4 − 3x + 9 katika x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; katika x = 2 zote hutoa 5",
          meaning:
            "Kila nakala ya x hubadilishwa kwa namba ile ile. Thamani zinazolingana huthibitisha kwamba usemi hizi mbili ni sawa.",
          example:
            "Kwa 3(2x − 5) + 4x, urahisishaji ni 10x − 15. Katika x = 2 wa awali unatoa 3(−1) + 8 = 5 na jibu linatoa 20 − 15 = 5.",
        },
        quickGo: q("Tafuta thamani ya 4x − 3 wakati x = −2.", [
          c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
          c("−5", false, "Hii inajumlisha −2 na −3 bila kuzidisha kwa 4. Muhula wa kwanza ni 4 × (−2) = −8."),
          c("5", false, "Hii inatumia x = 2 badala ya x = −2: 4 × 2 − 3 = 5."),
          c("11", false, "Kagua ishara: 4 × (−2) ni −8, na kutoa 3 kunatoa −11, si chanya."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza maana ya kizidishi na kigeu?",
      "Unaweza kukusanya mihula inayofanana na kusema mihula ipi haiwezi kuunganishwa?",
      "Unaweza kupanua mabano yenye kizidishi chanya au hasi?",
      "Unaweza kuingiza thamani kukagua usemi?",
    ],
  },

  "algebra-expand": {
    hook:
      "Bustani ina urefu wa x + 3 mita na upana wa x + 2 mita. Alama hugawanya bustani kuwa mistatili minne. Ni maeneo gani manne yanayofanya eneo lote?",
    why:
      "Kupanua mabano hufuata kutoka kwa kielelezo cha eneo: kila sehemu ya mabano moja huzidisha kila sehemu ya mengine. Kutenganisha kwa vigawo hufanya njia kinyume na inakuwa utafutaji wa namba mbili zenye zao na jumla vilivyowekwa.",
    sections: [
      {
        heading: "Mabano ni kiasi kimoja. Kila sehemu inazidishwa.",
        paragraphs: [
          "Usemi kama 4(2x − 5) unamaanisha nakala nne za mabano yote. Mabano yana mihula miwili, kwa hiyo ili kupanua unazidisha kila sehemu kwa 4: 4 × 2x = 8x na 4 × (−5) = −20, ikitoa 8x − 20. Kuandika 8x − 5 kunafanya 4 ifikie muhula wa kwanza tu na kubadilisha thamani.",
          "Kanuni ya usambazaji ni jina rasmi la kanuni hii, na kielelezo cha eneo ni sababu inayofanya iwe kweli. Alama ya kutoa ni sehemu ya muhula wake: −5 inazidishwa pamoja na ishara yake. Kuingiza namba kukagua upanuzi: kwa x = 3, 4(2x − 5) = 4 × 1 = 4, na 8x − 20 = 24 − 20 = 4, ilhali 8x − 5 inatoa 19.",
        ],
        keyTerms: ["kanuni ya usambazaji", "panua", "muhula"],
        question: "Panua 4(2x − 5).",
        choices: [
          c("8x − 20", true, "Zidisha mihula yote miwili kwa 4: 4 × 2x = 8x na 4 × (−5) = −20."),
          c("8x − 5", false, "4 ilizidisha 2x peke yake. Lazima pia izidishe −5, ikitoa −20 na upanuzi 8x − 20."),
          c("8x + 20", false, "Ishara ya −5 inabaki hasi ikizidishwa kwa 4. Namba isiyo na herufi ni −20."),
          c("2x − 20", false, "4 lazima izidishe 2x na pia −5. Nakala nne za 2x hutoa 8x."),
        ],
        why: "Zidisha kila muhula ulio ndani kwa 4: 4 × 2x = 8x na 4 × (−5) = −20.",
        rule: "Kizidishi kilicho nje ya mabano huzidisha kila muhula ulio ndani yake.",
        formula: {
          notation:
            "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\nkagua x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning:
            "Kizidishi kilicho nje hufikia kila muhula ulio ndani, pamoja na ishara yake. Kuingiza namba kunapaswa kutoa thamani ile ile kwa namna ya awali na namna iliyopanuliwa.",
          example:
            "Katika x = 3, mabano ni 4(6 − 5) = 4, na upanuzi ni 24 − 20 = 4. Upanuzi usio sahihi 8x − 5 hutoa 19, kwa hiyo kuingiza namba huonyesha kosa.",
        },
        quickGo: q("Panua 3(2x + 7).", [
          c("6x + 21", true, "Zidisha mihula yote miwili kwa 3: 3 × 2x = 6x na 3 × 7 = 21."),
          c("6x + 7", false, "3 ilizidisha 2x peke yake. Lazima pia izidishe 7, ikitoa 21 na upanuzi 6x + 21."),
          c("6x + 10", false, "3 × 7 = 21, si 10. Upanuzi ni 6x + 21."),
          c("2x + 21", false, "3 lazima izidishe 2x na pia 7. Nakala tatu za 2x hutoa 6x."),
        ]),
      },
      {
        heading: "Mabano mawili hutoa zao nne. Mbili ni mihula ya kuvuka.",
        paragraphs: [
          "(x + 3)(x + 2) ni eneo la mstatili ambao kila upande wake umegawanywa sehemu mbili. Mistatili minne midogo ina maeneo x², 2x, 3x na 6: la kwanza linatoka x × x, mawili yanayofuata ni mihula ya kuvuka, na la mwisho ni 3 × 2. Kukusanya mihula inayofanana kunatoa 2x + 3x = 5x, kwa hiyo upanuzi ni x² + 5x + 6. Kizidishi cha kati 5 ni jumla ya 3 na 2, ilhali namba isiyobadilika 6 ni zao lao.",
          "Ishara ni sehemu ya muhula unaoifuata. Kwa (x − 3)(x + 2), zao nne ni x², +2x, −3x na −6. Mihula ya kuvuka inajumlisha kuwa −x, ikitoa x² − x − 6; ileya kutoa kabla ya 3 haipotei muhula unapokutana na x.",
        ],
        keyTerms: ["mihula ya kuvuka", "kizidishi", "namba isiyobadilika", "mihula inayofanana"],
        question: "Panua (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "Zao nne ni x², 2x, 3x na 6. Kukusanya mihula inayofanana kunatoa x² + 5x + 6."),
          c("x² + 6", false, "Hii inabakiza x² na 3 × 2 peke yake na inaacha mihula ya kuvuka 2x na 3x. Sehemu inayokosekana ni 5x."),
          c("x² + 6x + 6", false, "Mihula ya kuvuka ni 2x na 3x, ambayo inajumlisha kuwa 5x, si 6x."),
          c("x² + 5x + 5", false, "Namba isiyobadilika ni zao 3 × 2 = 6, si 5. Kizidishi cha kati ni jumla, 5."),
        ],
        why: "Andika zao nne x², 2x, 3x na 6, kisha kusanya 2x + 3x kupata x² + 5x + 6.",
        rule:
          "Kupanua mabano mawili hutoa zao nne: kizidishi cha kati ni jumla ya mihula miwili isiyobadilika, na muhula usiobadilika ni zao lao.",
        formula: {
          notation:
            "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\nkagua x = 10: (13)(12) = 156 = 100 + 50 + 6",
          meaning:
            "Kila muhula wa mabano ya kwanza huzidisha kila muhula wa mabano ya pili, ikitoa zao nne. Kisha mihula inayofanana hukusanywa.",
          example:
            "Katika x = 10, mabano hutoa 13 × 12 = 156, na x² + 5x + 6 hutoa 100 + 50 + 6 = 156. Mihula miwili ya kuvuka hutoa 50 iliyokosekana.",
        },
        quickGo: q("Panua (x + 6)(x − 2).", [
          c("x² + 4x − 12", true, "Zao nne ni x², −2x, 6x na −12. Mihula ya kuvuka hutoa 4x, kwa hiyo upanuzi ni x² + 4x − 12."),
          c("x² + 8x − 12", false, "Mihula ya kuvuka ni −2x na +6x, ambayo inajumlisha kuwa +4x, si +8x."),
          c("x² + 4x + 12", false, "Namba isiyobadilika ni +6 × (−2) = −12, si +12."),
          c("x² − 4x − 12", false, "−2x + 6x = +4x, si −4x. Muhula wa kati ni chanya."),
        ]),
      },
      {
        heading: "Kutenganisha kwa vigawo husoma mstatili ule ule kutoka eneo lake",
        paragraphs: [
          "Ili kutenganisha x² + 5x + 6 kwa vigawo, uliza ni namba zipi mbili zilizofanya namba isiyobadilika na kizidishi cha kati. Namba isiyobadilika 6 ni zao lao na kizidishi cha kati 5 ni jumla yao. Jozi 2 na 3 inakidhi masharti yote mawili, kwa hiyo x² + 5x + 6 = (x + 2)(x + 3). Mpangilio wa mabano haujalishi, lakini masharti yote mawili lazima yakidhiwe.",
          "Jozi inayokidhi sharti moja tu si kutenganisha kwa vigawo: 1 na 6 zina zao 6 lakini jumla 7, kwa hiyo (x + 1)(x + 6) hupanuka kuwa x² + 7x + 6. Ishara hupunguza utafutaji. Namba isiyobadilika chanya inamaanisha namba zina ishara moja; hasi inamaanisha ishara tofauti, na kizidishi cha kati hueleza ipi ina ukubwa mkubwa. Kwa x² − x − 6, namba hasi ina ukubwa mkubwa, kwa hiyo jozi ni −3 na +2, ikitoa (x − 3)(x + 2).",
        ],
        keyTerms: ["kutenganisha kwa vigawo", "namba isiyobadilika", "kizidishi", "zao"],
        question: "Tenganisha x² + 9x + 20 kwa vigawo.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 na 4 + 5 = 9, kwa hiyo vigawo ni (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, lakini 2 + 10 = 12, si 9. Kizidishi cha kati si sahihi."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, lakini 1 + 20 = 21, si 9. Hii hupanuka kuwa x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "Zao la 4 na −5 ni −20, si +20. Ishara zote mbili lazima ziwe chanya."),
        ],
        why: "Tafuta namba mbili zenye zao 20 na jumla 9: 4 na 5. Kwa hiyo vigawo ni (x + 4)(x + 5).",
        rule: "Ili kutenganisha x² + bx + c kwa vigawo, tafuta namba mbili zinazozidisha kupata c na kujumlisha kupata b.",
        formula: {
          notation:
            "x² + 9x + 20\njaribu 4 na 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\nkagua: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning:
            "Namba isiyobadilika hutoa zao na kizidishi cha kati hutoa jumla ya namba mbili za mabano. Kupanua jibu linalowezekana hukagua masharti yote mawili kwa wakati mmoja.",
          example:
            "Kwa x² + 7x + 12, jozi 3 na 4 inazidisha kupata 12 na inajumlisha kupata 7, ikitoa (x + 3)(x + 4). Jozi 2 na 6 inashindikana kwa jumla kwa sababu 2 + 6 = 8.",
        },
        quickGo: q("Tenganisha x² − 2x − 15 kwa vigawo.", [
          c("(x − 5)(x + 3)", true, "−5 × 3 = −15 na −5 + 3 = −2, kwa hiyo zao na jumla vinalingana."),
          c("(x + 5)(x − 3)", false, "5 × (−3) = −15, lakini 5 + (−3) = +2, si −2. Badilisha ishara."),
          c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, si −15. Namba isiyobadilika inahitaji ishara tofauti."),
          c("(x − 15)(x + 1)", false, "−15 × 1 = −15, lakini −15 + 1 = −14, si −2. Namba lazima ziwe 5 na 3."),
        ]),
      },
      {
        heading: "Mihula ya kuvuka inapofutana, muhula wa kati huondoka",
        paragraphs: [
          "Kutenganisha tofauti ya miraba miwili kama (x + 5)(x − 5) kwa vigawo, angalia kwamba mihula ya kuvuka +5x na −5x hufutana, ikiacha x² − 25. Kiasi kimoja cha mraba kinatolewa kutoka kiasi kingine cha mraba. Mfumo huu si isipokuwa kwa kupanua; ni kile kinachotokea wakati mabano mawili yanatofautiana kwa ishara moja tu.",
          "Mfumo huu bado hufanya kazi wakati mihula ya mraba ni mraba kamili: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). Mzizi wa mraba wa muhula wa kwanza hutoa sehemu ya x ya kila mabano na mzizi wa mraba wa wa pili hutoa namba. Kuandika (3x + 4)(3x + 4) hupiga mabano mraba na kuacha muhula wa kati, kwa hiyo kupanua tena ni ukaguzi.",
        ],
        keyTerms: ["mihula ya kuvuka", "mraba kamili", "muhula", "mabano"],
        question: "Tenganisha x² − 25 kwa vigawo.",
        choices: [
          c("(x + 5)(x − 5)", true, "Mihula ya kuvuka +5x na −5x hufutana, ikiacha x² − 25."),
          c("(x − 5)(x − 5)", false, "Hii hupanuka kuwa x² − 10x + 25, ikiacha muhula wa kati na namba isiyobadilika chanya."),
          c("(x + 5)(x + 5)", false, "Hii hupanuka kuwa x² + 10x + 25, si x² − 25."),
          c("(x − 25)(x + 1)", false, "Hii hupanuka kuwa x² − 24x − 25. Mizizi ya mraba ya x² na 25 ni x na 5."),
        ],
        why: "Vigawo lazima viwe na ishara tofauti ili mihula ya kuvuka ifutane: (x + 5)(x − 5) = x² − 25.",
        rule:
          "Tofauti ya miraba miwili a² − b² hutenganishwa kwa vigawo kama (a + b)(a − b) kwa sababu mihula ya kuvuka hufutana.",
        formula: {
          notation:
            "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\nkagua: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning:
            "Mabano mawili yanafanana isipokuwa ishara moja, kwa hiyo mihula ya kuvuka ni sawa na yenye ishara tofauti na hufutana. Kinachobaki ni tofauti ya miraba tu.",
          example:
            "Ili kutenganisha 16x² − 25 kwa vigawo, chukua mizizi ya mraba 4x na 5 na utumie ishara tofauti: (4x + 5)(4x − 5). Kupanua kunathibitisha kwamba mihula ya kati hufutana.",
        },
        quickGo: q("Tenganisha 16x² − 25 kwa vigawo.", [
          c("(4x + 5)(4x − 5)", true, "16x² = (4x)² na 25 = 5², kwa hiyo tofauti ya miraba miwili ni (4x + 5)(4x − 5)."),
          c("(4x − 5)(4x − 5)", false, "Hii hupanuka kuwa 16x² − 40x + 25, ikiacha muhula wa kati. Ishara lazima ziwe tofauti."),
          c("(4x + 5)(4x + 5)", false, "Hii hupanuka kuwa 16x² + 40x + 25, si 16x² − 25."),
          c("(16x + 5)(x − 5)", false, "Hii hupanuka kuwa 16x² − 75x − 25. Mzizi wa mraba wa 16x² ni 4x, si 16x."),
        ]),
      },
    ],
    summary: [
      "Unaweza kupanua mabano moja kwa kuzidisha kila muhula?",
      "Unaweza kupanua mabano mawili na kukusanya mihula ya kuvuka?",
      "Unaweza kutenganisha x² + bx + c kwa vigawo kwa kukagua zao na jumla?",
      "Unaweza kushughulikia ishara kwa usahihi unapopanua na kutenganisha kwa vigawo?",
      "Unaweza kutambua na kutenganisha tofauti ya miraba miwili kwa vigawo kisha kukagua kwa kupanua?",
    ],
  },
};
