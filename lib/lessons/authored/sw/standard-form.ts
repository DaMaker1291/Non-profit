import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, namba: fomula sanifu, kugeuza kati ya namba ya kawaida na fomula sanifu, kulinganisha ukubwa, na kufanya hesabu kwa namba zilizo katika fomula sanifu",
    "level": "Key Stage 3 hadi GCSE",
    "note": "Upeo uliotajwa dhidi ya maudhui ya somo la hisabati ya GCSE yaliyochapishwa. Maelezo yote, mifano, vipengele vya mazoezi, tathmini na kazi ya uhamishaji data ni ya asili. Hakuna maandishi ya maelezo, dondoo za vitabu vya kiada au swali la mtihani lililozalishwa tena."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Andika namba kubwa au ndogo katika fomula sanifu na eleza ishara ya kipeo kutokana na mwelekeo ambao namba ya desimali ilihamia.",
      "evidence": "Mwanafunzi anaandika 3,600,000 kama 3.6 × 10⁶ na 0.00042 kama 4.2 × 10⁻⁴, akieleza kwamba nafasi sita kuelekea kushoto hutoa kipeo chanya na nafasi nne kuelekea kulia hutoa kipeo hasi."
    },
    {
      "statement": "Geuza namba kutoka fomula sanifu kurudi kwenye namba ya kawaida bila kupoteza au kubuni sufuri.",
      "evidence": "Mwanafunzi anaandika 5.08 × 10³ kama 5,080 na 2.7 × 10⁻² kama 0.027, akiweka tarakimu kutoka kwenye kizidishi badala ya kukisia idadi ya sufuri."
    },
    {
      "statement": "Zidisha na gawanya namba katika fomula sanifu kwa kuchanganya vizidishi na kutumia sheria za vipeo kwa nguvu za kumi.",
      "evidence": "Mwanafunzi anahesabu (3 × 10⁵) × (4 × 10⁻²) kama 1.2 × 10⁴ na (6 × 10⁷) ÷ (3 × 10³) kama 2 × 10⁴, akirekebisha kizidishi kinapotoka nje ya masafa ya 1 hadi 10."
    },
    {
      "statement": "Linganisha namba mbili katika fomula sanifu kwa kutumia mpangilio wao wa ukubwa, na tumia ulinganisho huo kuhukumu madai kuhusu kipimo.",
      "evidence": "Mwanafunzi anasema kwamba 3.4 × 10⁴ ni mara kumi ya 3.4 × 10³ kwa sababu vipeo vinatofautiana kwa moja, bila kupanua namba yoyote kati ya hizo."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Katika namba 4072, namba 4 inawakilisha nini, na namba 7 inawakilisha nini?",
        "answer": "Namba 4 inawakilisha elfu nne, kwa sababu iko nafasi nne kuelekea kushoto ya mamoja. Namba 7 inawakilisha makumi saba, kwa sababu iko nafasi moja kuelekea kushoto ya mamoja. Kusonga nafasi moja kuelekea kushoto huzidisha thamani ya tarakimu kwa kumi.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "10³ × 10² ni ngapi, na nini hutokea kwa vipeo wakati nguvu zenye msingi sawa zinapozidishwa?",
        "answer": "10³ × 10² = 10⁵. Vipeo huongezeka kwa sababu kizidishi cha kwanza huchangia makumi matatu na cha pili huchangia makumi mengine mawili, na kufanya jumla ya makumi matano kuzidishwa pamoja.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "10⁻² kama sehemu ni ngapi, na kwa nini kipeo hasi huzalisha sehemu badala ya namba hasi?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Kipeo hasi hurekodi mgawanyo kwa idadi hiyo ya vizidishi vya kumi, si thamani hasi; matokeo yake ni chanya na madogo kuliko moja.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Jua liko umbali wa takriban 150,000,000 km kutoka Dunia. Unywele wa binadamu una upana wa takriban 0.00007 m. Unawezaje kuandika yote mawili kwa kizidishi kifupi na nguvu ya kumi?",
    "why": "Sayansi hutumia ukubwa unaotofautiana kwa nguvu nyingi za kumi, ambapo sufuri moja inayokosekana hubadilisha jibu kwa kiasi cha kumi. Fomula sanifu huweka tarakimu kwenye kizidishi na kurekodi ukubwa kama nguvu ya kumi."
  },
  "explanation": [
    {
      "heading": "Kizidishi kinabeba tarakimu; kipeo kinabeba ukubwa",
      "paragraphs": [
        "Namba iko katika hali sanifu wakati inapoonekana kama A × 10ⁿ. A ni angalau 1 na chini ya 10. n ni namba nzima. A inabeba tarakimu na 10ⁿ inabeba ukubwa. Tarakimu za 3,600,000 ni 3 na 6, kwa hivyo A ni 3.6. Katika 3.6 nukta inakaa baada ya 6. Katika 3,600,000 inakaa nafasi sita kuelekea kulia. Ihamishe nafasi sita kuelekea kushoto na utapata 3.6. Kwa hivyo 3,600,000 ni 3.6 × 10⁶. Kipeo ni chanya kwa sababu namba hiyo ni kubwa kuliko 3.6.",
        "Namba ndogo kuliko moja inahamia upande mwingine. Tarakimu ya kwanza isiyo sifuri ya 0.00042 ni 4. Nukta lazima ihamie nafasi nne kulia ili ikae baada yake, ikitoa 4.2. Kizidishi sasa ni kikubwa kuliko namba ya asili. Kipeo cha kumi lazima ikifanye kuwa kidogo tena: 4.2 × 10⁻⁴. Kipeo hasi si thamani hasi. Inarekodi mgawanyo kwa makumi manne. Kwa hivyo 4.2 × 10⁻⁴ ni chanya, wakati −4.2 × 10⁴ ni hasi.",
        "Upeo wa 1 ≤ A < 10 unafanya hali hiyo kuwa ya kipekee. Bila hiyo, 36 × 10⁵ na 0.36 × 10⁷ zote zingefaa. Kiasi kimoja kingekuwa na majibu mawili yanayoonekana tofauti. Kurekebisha A kati ya 1 na 10 kunapa kila namba isiyo sifuri hali moja sanifu. Sifuri ni ubaguzi. Haina tarakimu ya kwanza isiyo sifuri, kwa hivyo inaandikwa kama 0."
      ],
      "taught": {
        "paragraphs": [
          "Namba iko katika mfumo sanifu ikiwa imeandikwa kama A × 10ⁿ, ambapo A ni angalau 1 na chini ya 10 na n ni namba nzima. Kizidishi A hubeba tarakimu na 10ⁿ hubeba ukubwa. Tarakimu za 3,600,000 ni 3 na 6, kwa hivyo A ni 3.6; nukta husogea nafasi sita kushoto, na kutoa 3.6 × 10⁶. Kipeo ni chanya kwa sababu namba hiyo ni kubwa kuliko 3.6.",
          "Namba ndogo kuliko moja husogeza nukta upande mwingine. Katika 0.00042 tarakimu ya kwanza isiyo sifuri ni 4, na nukta husogea nafasi nne kulia na kutoa 4.2, kwa hivyo namba hiyo ni 4.2 × 10⁻⁴. Kipeo hasi hurekodi mgawanyo kwa makumi; hakifanyi thamani kuwa hasi. Upeo wa 1 ≤ A < 10 hufanya mfumo kuwa wa kipekee, na sifuri ndiyo ubaguzi, iliyoandikwa kama 0."
        ],
        "keyTerms": [
          "mfumo sanifu",
          "kizidishi",
          "kipeo"
        ],
        "question": "Namba ipi imeandikwa katika mfumo sanifu?",
        "choices": [
          {
            "text": "3.6 × 10⁶",
            "correct": true,
            "why": "Kizidishi 3.6 kipo kati ya 1 na 10 na kipeo 6 ni namba nzima, kwa hivyo huu ni mfumo sanifu."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 si chini ya 10. Kugawanya kizidishi kwa 10 na kuongeza 1 kwenye kipeo kunatoa 3.6 × 10⁶."
          },
          {
            "text": "0.36 × 10⁷",
            "correct": false,
            "why": "0.36 ni chini ya 1. Kuzidisha kwa 10 na kupunguza kipeo kwa 1 kunatoa 3.6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 si chini ya 10. Kizidishi lazima kitimize 1 ≤ A < 10, kwa hivyo andika 1 × 10⁷."
          }
        ],
        "why": "Mfumo sanifu unahitaji kizidishi kuanzia 1 hadi lakini bila kujumuisha 10, kwa hivyo ni 3.6 × 10⁶ pekee inayokidhi.",
        "rule": "Namba iko katika mfumo sanifu ikiwa imeandikwa kama A × 10ⁿ na 1 ≤ A < 10 na n ni namba nzima.",
        "formula": {
          "notation": "3,600,000 = 3.6 × 10⁶\n0.00042 = 4.2 × 10⁻⁴\nupeo: 1 ≤ A < 10\n−4.2 × 10⁴ ni hasi, wakati 4.2 × 10⁻⁴ ni chanya",
          "meaning": "Kizidishi huweka tarakimu kati ya 1 na 10. Kipeo chanya hufanya namba kuwa kubwa; kipeo hasi huifanya kuwa ndogo kuliko kizidishi.",
          "example": "Kusogeza nukta kushoto kutoka 3,600,000 hadi 3.6 kunahitaji nafasi sita, kwa hivyo kipeo ni +6. Kusogeza nukta kulia kutoka 0.00042 hadi 4.2 kunahitaji nafasi nne, kwa hivyo kipeo ni −4."
        },
        "quickGo": {
          "prompt": "Andika 0.00063 katika mfumo sanifu.",
          "choices": [
            {
              "text": "6.3 × 10⁻⁴",
              "correct": true,
              "why": "Weka nukta baada ya tarakimu ya kwanza isiyo sifuri, 6, na kutoa 6.3. Inasogea nafasi nne kulia, kwa hivyo kipeo ni −4."
            },
            {
              "text": "6.3 × 10⁻³",
              "correct": false,
              "why": "Nukta inasogea nafasi nne kutoka 0.00063 hadi 6.3, siyo tatu. Kipeo ni −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 si chini ya 10, kwa hivyo huu si mfumo sanifu. Inalingana na 6.3 × 10⁻⁴."
            },
            {
              "text": "6.3 × 10⁴",
              "correct": false,
              "why": "Namba ya awali ni ndogo kuliko 1, kwa hivyo kipeo lazima kiwe hasi: 6.3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kubadilisha kurejea ni kuweka tarakimu, si kuhesabu sufuri",
      "paragraphs": [
        "Badilisha 5.08 × 10³ kurejea kuwa namba ya kawaida. Sogeza sehemu ya desimali nafasi tatu kwenda kulia: 5.08, 50.8, 508, kisha 5080. Tarakimu 5, 0 na 8 hudumisha mpangilio wake. Sehemu ya desimali pekee ndiyo husogea. Jibu ni 5,080, si 508,000 na si 5,008. Kuhesabu sufuri kwa macho ndiko kunakoletea makosa. Kizidishi kinaweza kuwa tayari kina sufuri. Weka tarakimu kutoka kwenye kizidishi badala yake.",
        "Kipeo hasi husogeza sehemu ya desimali kushoto. Kwa 2.7 × 10⁻², sogeza nafasi mbili kushoto: 0.27, kisha 0.027. Sufuri iliyo kabla ya sehemu ya desimali si tarakimu yenye maana. Inaashiria mahali ilipo sehemu ya desimali. Kanuni ni ileile kwa kila kizidishi. Kipeo hutoa idadi ya nafasi. Alama yake hutoa mwelekeo. Andika hatua ya katikati mara moja ili kubaini sehemu ya desimali iliyosogezwa mbali mno.",
        "Angalia ukubwa wa jibu dhidi ya kipeo. Kipeo chanya hutoa namba angalau kubwa kama kizidishi. Kipeo hasi hutoa namba ndogo kuliko moja. Kama 2.7 × 10⁻² ingetokea kuwa 270, mwelekeo ulikuwa mbaya. Tarakimu zinaweza bado kuwa sahihi. Ukaguzi huchukua sekunde na kubaini kile ambacho ukurasa wa sufuri huficha."
      ],
      "taught": {
        "paragraphs": [
          "Ili kubadilisha 5.08 × 10³ kuwa namba ya kawaida, hamisha nukta ya desimali nafasi tatu kwenda kulia: 5.08, 50.8, 508, kisha 5,080. Tarakimu 5, 0 na 8 zinabaki katika mpangilio wake; nukta pekee ndiyo inayohamahama. Kizidishi kinaweza kuwa na sifuri, kwa hiyo panga tarakimu badala ya kuhesabu sifuri.",
          "Kipeo hasi kinahamisha nukta kwenda kushoto: 2.7 × 10⁻² inakuwa 0.027 baada ya nafasi mbili kwenda kushoto. Sifuri iliyo kabla ya nukta inaonyesha thamani ya nafasi, si tarakimu muhimu. Angalia ukubwa wa namba ikilinganishwa na kipeo: kipeo chanya kinatoa namba angalau kubwa kama kizidishi, huku kipeo hasi kinatoa namba ndogo kuliko moja."
        ],
        "keyTerms": [
          "nukta ya desimali",
          "namba ya kawaida",
          "thamani ya nafasi"
        ],
        "question": "Andika 5.08 × 10³ kama namba ya kawaida.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Hamisha nukta ya desimali nafasi tatu kwenda kulia: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Hii inachukulia sifuri iliyopo kwenye 5.08 kama nafasi ya kuhama. Kuhama nafasi tatu kunatoa 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Hii inahamisha nukta nafasi mbili tu. Nafasi tatu kwenda kulia kutoka 5.08 kunatoa 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Hii inahamisha nukta nafasi nne. Kipeo ni 3, kwa hiyo jibu ni 5,080."
          }
        ],
        "why": "Kipeo 3 kinahamisha nukta nafasi tatu kwenda kulia, na kuibadilisha 5.08 kuwa 5,080.",
        "rule": "Ili kubadilisha kutoka fomula ya kawaida (standard form), hamisha nukta ya desimali idadi ya nafasi zilizoonyeshwa na kipeo: kwenda kulia kwa namba chanya na kwenda kushoto kwa namba hasi.",
        "formula": {
          "notation": "5.08 × 10³: hamisha 3 kwenda kulia → 5,080\n2.7 × 10⁻²: hamisha 2 kwenda kushoto → 0.027\n4.07 × 10³: hamisha 3 kwenda kulia → 4,070",
          "meaning": "Kipeo kinaeleza ni nafasi ngapi za kuhama nukta, na ishara yake inaeleza mwelekeo. Weka tarakimu za kizidishi katika mpangilio wake unapoihamisha.",
          "example": "Katika 5.08 × 10³ sifuri imekaa katikati ya 5 na 8, kwa hiyo jibu ni 5,080, si 5,008. Uhakiki ni kurudisha nukta nyuma nafasi tatu ili kupata 5.08."
        },
        "quickGo": {
          "prompt": "Andika 3.4 × 10⁻³ kama namba ya kawaida.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Hamisha nukta ya desimali nafasi tatu kwenda kushoto kutoka 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Hii inahamisha nukta nafasi mbili kwenda kushoto. Kipeo ni -3, kwa hiyo hamisha nafasi tatu hadi 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Hii inahamisha nukta kuelekea upande usio sahihi. Kipeo hasi kinafanya namba kuwa ndogo kuliko 1, na kutoa 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Hii inahamisha nukta nafasi nne kwenda kushoto. Kipeo ni -3, na kutoa 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kuzidisha na kugawanya hutenganisha tarakimu kutoka kwenye vipeo",
      "paragraphs": [
        "Kuzidisha kunaweza kupangwa upya. (3 × 10⁵) × (4 × 10⁻²) ni (3 × 4) × (10⁵ × 10⁻²). Vizidishi vinatoa 12. Vipeo vinatoa 10³. Zao ni 12 × 10³, ambayo siyo fomula sanifu. 12 siyo chini ya 10. Andika 12 kama 1.2 × 10¹ na ongeza vipeo: 1.2 × 10⁴. Marekebisho hayo siyo kupanga. Hurejesha upeo mmoja unaoruhusiwa.",
        "Kugawanya hutoa vipeo. Gawanya kazi katika vizidishi na vipeo: (6 ÷ 3) × (10⁷ ÷ 10³). Hiyo ni 2 × 10⁴. Kizidishi kilicho chini ya 1 kinahitaji kigawo kimoja cha kumi kilichohamishwa nyuma. (2 × 10³) ÷ (8 × 10⁵) hutoa 0.25 × 10⁻². Hamisha kumi moja kutoka kwenye kipeo ili kupata 2.5 × 10⁻³. Kipeo hupungua kwa moja kwa sababu kizidishi kilikua kwa kumi.",
        "Kujumlisha na kutoa kunahitaji vipeo vinavyolingana kwanza. 4.2 × 10⁵ + 3.5 × 10⁴ siyo 7.7 × 10⁹. Fanya kipeo kidogo kilingane: 3.5 × 10⁴ = 0.35 × 10⁵. Kisha jumlisha 4.2 + 0.35 = 4.55, kwa hiyo jibu ni 4.55 × 10⁵. Kipeo hubaki kwenye kiwango kikubwa. Kizidishi kinaweza kuhitaji kuandikwa upya baadaye. Weka mbinu hizo tatu tofauti."
      ],
      "taught": {
        "paragraphs": [
          "Kwa kuzidisha namba katika mfumo sanifu, panga upya sehemu zake: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. Kizidishi 12 si chini ya 10, kwa hiyo andika 12 = 1.2 × 10¹ na ongeza kipeo ili kupata 1.2 × 10⁴. Sheria za vipeo huunganisha vipeo vya kumi wakati vizidishi vikizidishana.",
          "Kwa kugawanya, gawanya vizidishi na toa vipeo: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Ikiwa kizidishi kitaleta namba chini ya 1, sogeza kigawo cha kumi: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Kwa kujumlisha au kutoa, andika upya namba zote mbili kwa kutumia kipeo kilekile cha kumi kwanza: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "sheria za vipeo",
          "vipeo vya kumi",
          "mfumo sanifu"
        ],
        "question": "Tafuta jibu la (3 × 10⁵) × (4 × 10⁻²) katika mfumo sanifu.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Zidisha vizidishi: 3 × 4 = 12. Ongeza vipeo: 5 + (−2) = 3, hivyo kupata 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Hii ina thamani sawa lakini si katika mfumo sanifu, kwa sababu 12 si chini ya 10. Inabadilika kuwa 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Kubadilisha 12 kuwa 1.2 huondoa kigawo cha kumi kutoka kwenye kizidishi, kwa hivyo kipeo lazima kiongezeke hadi 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "Kipeo 5 + (−2) ni 3, si 7. Kujumlisha 5 na 2 kupuuza alama hasi kwenye −2."
          }
        ],
        "why": "Zidisha 3 na 4 ili kupata 12, ongeza vipeo ili kupata 10³, kisha andika 12 × 10³ kama 1.2 × 10⁴.",
        "rule": "Ili kuzidisha au kugawanya namba katika mfumo sanifu, unganisha vizidishi na tumia sheria za vipeo kwa vipeo vya kumi, kisha rekebisha kizidishi kirudi katika kiwango cha 1 hadi 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Vizidishi huzidishana au kugawanyana kama namba za kawaida. Vipeo vya kumi hufuata sheria za vipeo, na kizidishi hurekebishwa ikiwa kitaacha kiwango cha 1 hadi 10.",
          "example": "Kugawanya 2 kwa 8 kunaleta 0.25, ambayo ni chini ya 1. Kuandika 0.25 kama 2.5 × 10⁻¹ huongeza moja kwenye kipeo, na kupata 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Tafuta jibu la (8 × 10⁶) ÷ (2 × 10²) katika mfumo sanifu.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Gawanya vizidishi: 8 ÷ 2 = 4. Toa vipeo: 6 − 2 = 4, kwa hivyo jibu ni 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Hii inajumlisha vipeo badala ya kuvitoa. Mgawanyo hutoa: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Kutoa vipeo kunaleta 6 − 2 = 4, si 3. Jibu ni 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Hii inazidisha 8 kwa 2 badala ya kugawanya. Kizidishi ni 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kipeo ni lebo ya kiwango cha ukubwa",
      "paragraphs": [
        "Linganisha vipeo kabla ya vizidishi. 3.4 × 10⁴ na 3.4 × 10³ vina kizidishi sawa. Namba ya kwanza ni mara kumi ya ya pili kwa sababu kipeo chake ni kikubwa kwa moja. 9 × 10³ ni ndogo kuliko 1.1 × 10⁴, ingawa 9 ni kubwa kuliko 1.1. Kipeo ndicho kinachoshinda, kwa sababu kinazidisha kwa kumi nyingine. Vipeo sawa huruhusu vizidishi kuamua.",
        "Hii ndiyo lugha ya viwango vya ukubwa. Hatua moja kwenye kipeo ni kizidishio cha kumi. Hatua tatu ni kizidishio cha elfu moja. Kusema kiasi kimoja ni kikubwa kwa viwango viwili ni madai kuhusu vipeo. Haisemi chochote kuhusu vizidishi kamili. Madai hayo ni ya makadirio kwa makusudi. Hilo linafaa vipimo vyenye tarakimu moja au mbili muhimu tu.",
        "Lebo hiyo pia hufichua usahihi wa uongo. Kuandika 150,000,000 km hudokeza kuwa kila sufuri ilipimwa. Haikuwa hivyo. Kuandika 1.5 × 10⁸ km hutaarifu tarakimu mbili muhimu na kipimo. Idadi ya tarakimu katika kizidishi ni madai kuhusu usahihi. Fomu ya kawaida hufanya madai hayo kuonekana. Mwanafunzi anayesoma kipeo huona ukubwa na uaminifu."
      ],
      "taught": {
        "paragraphs": [
          "Linganisha vipeo kabla ya vizidishi. 3.4 × 10⁴ ni mara kumi ya 3.4 × 10³ kwa sababu kipeo chake ni kikubwa kwa moja. 9 × 10³ ni ndogo kuliko 1.1 × 10⁴ ingawa 9 ni kubwa kuliko 1.1, kwa sababu kipeo huzidisha kwa kumi nyingine. Vipeo vinapolingana, vizidishi ndivyo vinavyoamua.",
          "Hatua moja katika kipeo ni kigawo cha kumi, na hatua tatu ni kigawo cha elfu, kwa hiyo mpangilio wa ukubwa ni ulinganisho wa takriban wa kiwango. Fomu sanifu pia hufanya tarakimu zenye maana zionekane: kuandika 150,000,000 km hudokeza kila sufuri ilipimwa, wakati 1.5 × 10⁸ km husema tarakimu mbili zenye maana na kiwango."
        ],
        "keyTerms": [
          "mpangilio wa ukubwa",
          "kipeo",
          "tarakimu zenye maana"
        ],
        "question": "Ni namba ipi ni kubwa: 9 × 10³ au 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, kwa sababu kipeo chake ni kikubwa zaidi.",
            "correct": true,
            "why": "9 × 10³ = 9,000 na 1.1 × 10⁴ = 11,000. Kipeo kikubwa huzidi kizidishi kidogo."
          },
          {
            "text": "9 × 10³, kwa sababu 9 ni kubwa kuliko 1.1.",
            "correct": false,
            "why": "Vizidishi haviwezi kulinganishwa moja kwa moja wakati vipeo vinatofautiana. 9 × 10³ ni 9,000, wakati 1.1 × 10⁴ ni 11,000."
          },
          {
            "text": "Ni sawa.",
            "correct": false,
            "why": "9 × 10³ ni 9,000 na 1.1 × 10⁴ ni 11,000, kwa hivyo si sawa."
          },
          {
            "text": "9 × 10³, kwa sababu 10³ ina sufuri tatu.",
            "correct": false,
            "why": "1.1 × 10⁴ ina kipeo kikubwa cha kumi, 10,000, kwa hivyo ni namba kubwa zaidi."
          }
        ],
        "why": "Kipeo huamua kwanza: 10⁴ ni mara kumi ya 10³, kwa hivyo 1.1 × 10⁴ = 11,000 ni kubwa kuliko 9 × 10³ = 9,000.",
        "rule": "Linganisha namba katika fomu sanifu kwa vipeo vyake kwanza, kwa sababu hatua moja katika kipeo ni kigawo cha kumi; ni vipeo sawa tu vinavyohitaji vizidishi kulinganishwa.",
        "formula": {
          "notation": "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\nkwahiyo 1.1 × 10⁴ > 9 × 10³\nkipeo kikubwa kwa moja = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          "meaning": "Kipeo kikubwa hufanya namba iwe kubwa kila wakati, bila kujali vizidishi, kwa sababu kila hatua ya kipeo huzidisha kwa kumi. Vipeo sawa hulinganishwa kwa vizidishi vyake.",
          "example": "Kuruka kutoka 10² hadi 10³ ni kigawo cha kumi, kama vile 10⁰ hadi 10¹. Ndiyo sababu hatua moja ya kipeo katika fomu sanifu hufanya mabadiliko madogo ya kizidishi yaonekane madogo sana."
        },
        "quickGo": {
          "prompt": "Ni ipi kubwa: 4.8 × 10⁵ au 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, kwa sababu kipeo chake ni kikubwa zaidi.",
              "correct": true,
              "why": "Linganisha vipeo kwanza: 10⁵ ni mara kumi ya 10⁴, kwa hivyo 4.8 × 10⁵ = 480,000 ni kubwa kuliko 8.1 × 10⁴ = 81,000."
            },
            {
              "text": "8.1 × 10⁴, kwa sababu 8.1 ni kubwa kuliko 4.8.",
              "correct": false,
              "why": "Wakati vipeo vinatofautiana, kipeo huamua kwanza. 8.1 × 10⁴ ni 81,000, wakati 4.8 × 10⁵ ni 480,000."
            },
            {
              "text": "Ni sawa.",
              "correct": false,
              "why": "480,000 na 81,000 si sawa. Kipeo kikubwa hutoa namba kubwa zaidi."
            },
            {
              "text": "8.1 × 10⁴, kwa sababu 10⁴ ni kipeo kikubwa kuliko 10⁵.",
              "correct": false,
              "why": "10⁵ ni kubwa kuliko 10⁴, si ndogo. Kipeo kikubwa ni cha 4.8 × 10⁵."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Fomu ya kawaida huandika namba kama kizidishi kati ya 1 na 10 mara kipeo cha 10. Milinganyo inaonyesha 3,600,000 = 3.6 × 10⁶ na 0.00042 = 4.2 × 10⁻⁴.",
      "notation": "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      "caption": "Kwa 3,600,000 nukta husogea nafasi sita kushoto, kwa hiyo kipeo ni sita chanya. Kwa 0.00042 husogea nafasi nne kulia, kwa hiyo kipeo ni nne hasi. Tarakimu hazibadiliki kamwe. Kiwango pekee ndicho kinachorekodiwa."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Ili kuzidisha fomu ya kawaida, zidisha vizidishi na uongeze vipeo vya 10. Hesabu inaonyesha (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, kisha 12 = 1.2 × 10¹ inatoa 1.2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      "caption": "Vizidishi vinatoa 12 na vipeo vinatoa 10³. Andika 12 kama 1.2 × 10¹, ambayo huongeza moja kwenye kipeo. Jibu ni 1.2 × 10⁴, si 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Ili kugawanya fomu ya kawaida, gawanya vizidishi na utoe vipeo vya 10. Hesabu inaonyesha (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ na (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      "caption": "Mgawanyo wa kwanza unatoa kizidishi ambacho tayari kiko kwenye masafa. Wa pili unatoa 0.25. Kizidishe kwa kumi na upunguze kipeo kwa moja. Thamani haibadiliki."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Kwenye mstari wa logaritmiki, kila kipeo cha kumi hukaa umbali uleule kutoka kinachofuata, kwa sababu umbali sawa unamaanisha vizidishi sawa. Mstari unaonyesha 10⁰ hadi 10¹ ni kizidishi cha kumi, kama vile 10² hadi 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   kila hatua ni ×10",
      "caption": "Kuruka kutoka 10² hadi 10³ ni kizidishi cha kumi. Vilevile kuruka kutoka 10⁰ hadi 10¹. Ndiyo maana kulinganisha vipeo kunalinganisha maagizo ya ukubwa. Pia inaeleza kwa nini hatua moja ya kipeo inafunika mabadiliko madogo ya kizidishi."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Andika 0.000072 katika fomu ya kawaida na eleza alama ya kipeo.",
      "steps": [
        {
          "move": "Tafuta tarakimu ya kwanza isiyo sifuri, ambayo ni 7. Weka nukta baada yake ili kutengeneza 7.2.",
          "why": "Kizidishi lazima kikae kati ya 1 na 10. Kwa hiyo nukta huenda baada ya tarakimu ya kwanza isiyo sifuri, si baada ya sifuri."
        },
        {
          "move": "Hesabu nafasi ambazo nukta imesogea kutoka 0.000072 hadi 7.2. Imesogea nafasi tano kulia.",
          "why": "Kila nafasi ni kizidishi cha kumi. Idadi ya nafasi inakuwa ukubwa wa kipeo."
        },
        {
          "move": "Namba ya awali ni ndogo kuliko moja, kwa hiyo kipeo ni hasi: 7.2 × 10⁻⁵.",
          "why": "Kusogeza nukta kulia kulifanya kizidishi kuwa kikubwa. Kipeo cha kumi lazima kigawanye kwa kumi mara tano ili kurudisha ukubwa uleule."
        },
        {
          "move": "Hakiki kwa kusogeza nukta nafasi tano kushoto kutoka 7.2. Inarudisha 0.000072.",
          "why": "Mwendo wa kurudi lazima utoe namba uliyoanza nayo. Ikiwa haitoi, basi kipeo au alama yake si sahihi."
        }
      ],
      "answer": "7.2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Kokotoa (3 × 10⁵) × (4 × 10⁻²), ukitoa jibu katika fomu ya kawaida.",
      "steps": [
        {
          "move": "Zidisha vizidishi: 3 × 4 = 12.",
          "why": "Vizidishi ni namba za kawaida. Vinazidishana vyenyewe, mbali na vipeo vya kumi."
        },
        {
          "move": "Ongeza vipeo: 10⁵ × 10⁻² = 10³, kwa sababu 5 + (−2) = 3.",
          "why": "Kuzidisha vipeo vya msingi uleule huongeza vipeo. Kipeo hasi huchukua vizidishi vya kumi mbali."
        },
        {
          "move": "Changanya ili kupata 12 × 10³, kisha andika 12 kama 1.2 × 10¹.",
          "why": "12 iko nje ya masafa yanayoruhusiwa. Kizidishi lazima kikae kuanzia 1 hadi 10. Kilichobaki ni kipeo cha kumi."
        },
        {
          "move": "Ongeza kipeo cha ziada: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          "why": "Kumi iliyochukuliwa kutoka kwa kizidishi inarudi kwenye kipeo. Thamani inabaki ileile."
        }
      ],
      "answer": "1.2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Bakteria ana uzito wa karibu 9.5 × 10⁻¹³ kg. Chembe ya mchanga ina uzito wa karibu 2.5 × 10⁻⁵ kg. Chembe ya mchanga ni nzito mara ngapi?",
      "steps": [
        {
          "move": "Gawanya uzito hizo mbili: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          "why": "Uwiano wa uzito mbili unasema mara ngapi moja inashikilia nyingine. Mgawanyo ndiyo operesheni inayolinganisha ukubwa."
        },
        {
          "move": "Gawanya vizidishi: 2.5 ÷ 9.5 ≈ 0.263.",
          "why": "Namba zinashughulikiwa mbali na kiwango. Kila sehemu inaweza kuhakikiwa."
        },
        {
          "move": "Toa vipeo: −5 − (−13) = 8, kwa hiyo kipeo ni 10⁸.",
          "why": "Kugawanya vipeo hutoa vipeo. Kuchukua kipeo hasi huongeza ukubwa wake, ambayo inatoa kipeo kikubwa chanya."
        },
        {
          "move": "Uwiano ni karibu 0.263 × 10⁸, ambao ni 2.63 × 10⁷ baada ya mwendo mmoja.",
          "why": "Kizidishi lazima kiwe angalau 1. Kizidishe kwa kumi na upunguze kipeo kwa moja. Ukubwa unabaki uleule."
        }
      ],
      "answer": "karibu 2.6 × 10⁷ nzito zaidi"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Kipeo hasi hufanya namba nzima kuwa hasi.",
      "whyItFails": "Kipeo hurekodi mgawanyo kwa kipeo cha kumi. Hakisemi chochote kuhusu alama ya kizidishi. 4.2 × 10⁻⁴ inamaanisha 4.2 iliyogawanywa kwa 10,000. Hiyo ni 0.00042 na ni chanya. Alama ya kutoa mbele, kama katika −4.2 × 10⁴, ni taarifa tofauti. Kuchanganya hizi mbili kunageuza kipimo kidogo chanya kuwa hasi.",
      "correction": "Soma kipeo kama maelekezo ya mwendo. Chanya inamaanisha namba ya kawaida ni kubwa kuliko kizidishi. Hasi inamaanisha ni ndogo. Kizidishi hubeba alama ya thamani, si kipeo.",
      "contrast": {
        "wrong": "4.2 × 10⁻⁴ ni namba hasi kwa sababu kipeo ni hasi",
        "right": "4.2 × 10⁻⁴ ni chanya na sawa na 0.00042; kipeo hasi hurekodi mgawanyo kwa elfu kumi"
      }
    },
    {
      "id": "m2",
      "belief": "Ili kurudisha, hesabu idadi ya sifuri zinazoonyeshwa na uandike tarakimu hizo nyingi.",
      "whyItFails": "Kipeo huhesabu nafasi zilizosogea. Hakihesabu sifuri zinazoonyeshwa kwenye kizidishi. 5.08 × 10³ inashikilia sifuri moja ndani ya kizidishi chake. Kipeo ni tatu na fomu ya kawaida ni 5,080. Kuhesabu sifuri kunaweza kutoa 5,008 au 500,800. Weka tarakimu kutoka kwa kizidishi na usogeze nukta.",
      "correction": "Sogeza nukta ya desimali nafasi moja kwa kila kitengo cha kipeo. Andika tarakimu kwa mpangilio. Kipeo huhesabu miondoko, si sifuri.",
      "contrast": {
        "wrong": "5.08 × 10³ ina sifuri moja, kwa hiyo ni 5,008",
        "right": "5.08 × 10³ inasogeza nukta nafasi tatu, ikitoa 5,080"
      }
    },
    {
      "id": "m3",
      "belief": "Kuzidisha katika fomu ya kawaida huzidisha vipeo vya kumi pia.",
      "whyItFails": "Kuzidisha 10⁵ kwa 10⁻² kunatoa 10³, si 10⁻¹⁰. Vipeo huongezeka. Kuzidisha vipeo huchanganya sheria mbili za vipeo. Sheria moja huongeza vipeo na nyingine huzidisha kipeo. Vizidishi huzidishana, lakini vipeo huchanganyika kwa kuongezeka.",
      "correction": "Tumia mistari miwili. Zidisha vizidishi, kisha ongeza vipeo. Hakiki ukubwa. Zao la 10⁵ na 10⁻² linapaswa kukaa karibu na 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Andika 0.00063 katika fomu ya kawaida.",
      "hint": "Tafuta tarakimu ya kwanza isiyo sifuri na uweke nukta baada yake. Hesabu nafasi ambazo nukta imesogea. Namba ni ndogo kuliko moja, kwa hiyo alama inafuata kutokana na hilo.",
      "answer": "6.3 × 10⁻⁴. Nukta inasogea nafasi nne kulia na namba ni ndogo kuliko moja.",
      "feedback": {
        "correct": "Kizidishi kinakaa kati ya 1 na 10. Kipeo kinahesabu nafasi nne. Alama ya kutoa hurekodi kwamba namba ya awali ni ndogo kuliko moja.",
        "incorrect": "Tarakimu ya kwanza isiyo sifuri ni 6, kwa hiyo kizidishi ni 6.3. Nukta inasogea nafasi nne kutoka 0.00063 hadi 6.3. Namba ya awali ni ndogo kuliko moja, kwa hiyo kipeo ni nne hasi."
      }
    },
    {
      "id": "p2",
      "prompt": "Andika 4.07 × 10³ kama namba ya kawaida.",
      "hint": "Sogeza nukta nafasi tatu kulia. Weka tarakimu 4, 0 na 7 katika mpangilio. Usihesabu sifuri katika kizidishi.",
      "answer": "4,070",
      "feedback": {
        "correct": "Ulisogeza nukta nafasi tatu na ukaweka sifuri ndani ya kizidishi. Namba ya kawaida ni 4,070, si 4,007.",
        "incorrect": "Kipeo 3 inamaanisha nafasi tatu kulia: 4.07, kisha 40.7, kisha 407, kisha 4,070. Sifuri inakaa kati ya 4 na 7. Ni sehemu ya kizidishi."
      }
    },
    {
      "id": "p3",
      "prompt": "Kokotoa (5 × 10⁶) ÷ (2 × 10²). Toa jibu katika fomu ya kawaida.",
      "hint": "Gawanya vizidishi na utoe vipeo. Ikiwa kizidishi kipo kati ya 1 na 10, simama hapo.",
      "answer": "2.5 × 10⁴",
      "feedback": {
        "correct": "Mgawanyo wa kizidishi unatoa 2.5 na utoaji wa kipeo unatoa 10⁴. Jibu liko tayari katika fomu ya kawaida.",
        "incorrect": "Gawanya 5 kwa 2 ili kupata 2.5. Kisha toa vipeo: 6 − 2 = 4. Jibu ni 2.5 × 10⁴, si 2.5 × 10³ au 2.5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Andika 0.00000082 katika mwandiko sanifu.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Weka nukta ya desimali baada ya tarakimu ya kwanza isiyo sifuri ili kupata kizidishi kati ya 1 na 10.",
        "Hesabu nafasi saba za kusonga na tumia kipeo hasi kwa sababu namba asilia ni ndogo kuliko moja."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anaandika 0.00036 kama 36 × 10⁻⁵. Eleza kwa nini huu si mwandiko sanifu. Toa jibu sahihi la mwandiko sanifu.",
      "modelAnswer": "Kizidishi 36 si kati ya 1 na 10, kwa hiyo uwakilishaji huu si mwandiko sanifu hata kama thamani yake ni sahihi. Andika upya 36 kama 3.6 × 10¹ na unganisha vipeo: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. Thamani haijabadilika, lakini kizidishi sasa kiko katika kiwango kinachohitajika. Hii pia inaonyesha kwa nini 36 × 10⁻⁵ na 3.6 × 10⁻⁴ ni namba ileile iliyoandikwa kwa njia mbili.",
      "marking": [
        "Eleza kwamba kizidishi lazima kiwe angalau 1 na kidogo kuliko 10, kwa hiyo 36 iko nje ya kiwango kinachoruhusiwa.",
        "Andika upya 36 kama 3.6 × 10¹ na unganisha vipeo kwa usahihi.",
        "Toa 3.6 × 10⁻⁴ na ueleze kwamba thamani haijabadilika."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Kokotoa (2.4 × 10³) × (5 × 10⁴). Toa jibu katika mwandiko sanifu.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Zidisha vizidishi ili kupata 12 na ongeza vipeo ili kupata 10⁷.",
        "Andika upya 12 × 10⁷ kama 1.2 × 10⁸ ili kizidishi kiwe kati ya 1 na 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Kampuni ya kuhifadhi data inatangaza kituo cha data chenye baiti 8.4 × 10¹⁵. Simu janja ina baiti 1.28 × 10¹¹. Kampuni inadai kituo cha data kina kiasi cha data mara 10,000 zaidi ya simu. Pima dai hilo kwa kutumia mwandiko sanifu. Taja uwiano kwa tarakimu mbili muhimu.",
      "whyItTransfers": "Mwanafunzi lazima achague mgawanyo badala ya uzidishaji, atoe jozi ya vipeo visivyo na namba hasi kwa usahihi, na kisha atafsiri matokeo kama dai la ukubwa wa kiasi. Hali hii ni ngeni, lakini muundo wake ni uleule wa kulinganisha uliotumiwa katika somo: gawanya vizidishi, toa vipeo, na usome kigawo cha kumi kilichobaki kama kipimo.",
      "answer": "Uwiano ni (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Vizidishi vinatoa 8.4 ÷ 1.28 = 6.5625, na vipeo vinatoa 10⁴, kwa hiyo uwiano ni 6.5625 × 10⁴, au takriban 6.6 × 10⁴. Hiyo ni takriban mara 66,000, si mara 10,000. Dai la kampuni ni dogo sana kwa kigawo cha takriban 6.6; katika viwango vya ukubwa liko karibu na viwango vitano kuliko vinne.",
      "marking": [
        "Weka mgawanyo wa kiasi hicho viwili katika mwandiko sanifu.",
        "Gawanya vizidishi na utoe vipeo kwa usahihi ili kupata 6.5625 × 10⁴.",
        "Badilisha matokeo kuwa takriban 66,000 na ulinganishe na 10,000 iliyodaiwa, ukibainisha kuwa dai hilo ni dogo.",
        "Taja uwiano kwa tarakimu mbili muhimu kama 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Andika 7,200,000 katika mwandiko sanifu.",
      "answer": "7.2 × 10⁶, kwa sababu nukta ya desimali inasonga nafasi sita kuelekea kushoto kutoka 7,200,000 hadi 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Ipi ni kubwa, 9.1 × 10³ au 1.2 × 10⁴? Eleza bila kupanua namba yoyote.",
      "answer": "1.2 × 10⁴ ni kubwa. Kipeo chake ni kikubwa kwa moja, kwa hiyo inazidishwa kwa kigawo cha ziada cha kumi; 1.2 × 10⁴ = 12,000, wakati 9.1 × 10³ = 9,100. Kipeo kinaamua kabla ya kizidishi.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Kokotoa (8 × 10⁻³) ÷ (4 × 10⁻⁶) na utoe jibu katika mwandiko sanifu.",
      "answer": "Gawanya vizidishi ili kupata 2 na toa vipeo: −3 − (−6) = 3. Jibu ni 2 × 10³, ambalo ni 2,000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kuandika namba kubwa na ndogo katika mwandiko sanifu na kueleza alama ya kipeo?",
    "Je, unaweza kubadilisha namba kutoka mwandiko sanifu kurudi katika mwandiko wa kawaida bila kupoteza sifuri?",
    "Je, unaweza kuzidisha na kugawanya namba katika mwandiko sanifu na kurekebisha kizidishi?",
    "Je, unaweza kujumlisha au kutoa namba katika mwandiko sanifu kwa kulinganisha vipeo vya kumi?",
    "Je, unaweza kulinganisha namba katika mwandiko sanifu kwa kutumia kipeo na kueleza viwango vya ukubwa?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kila kipeo cha kumi kinasomwa kama sentensi, kama vile tatu nukta sita mara kumi kwa kipeo cha sita, na kila msogeo unaelezwa kama nafasi za kushoto au kulia badala ya kama mabadiliko ya kuona ya nukta."
    },
    {
      "need": "low-vision",
      "alternative": "Notesheni imewekwa katika maandishi yaliyokuzwa kama ya mtiririko, na kipeo kinatamkwa katika jina linalofikika na pia kuchorwa kama kipeo juu ili kisitegemee aina ndogo ya maandishi yaliyoinuliwa."
    },
    {
      "need": "dyslexia",
      "alternative": "Njia ya ubadilishaji inawasilishwa kama hatua tatu zilizoorodheshwa — tafuta tarakimu ya kwanza, sogeza nukta, hesabu misogeo — ikiwa na mstari mmoja kwa kila hatua badala ya aya nzito."
    },
    {
      "need": "motor",
      "alternative": "Majibu yote yameandikwa; hakuna kuburuza kwa nukta ya desimali au kionyesha telezi kinachohitajika."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Maelezo yote, mifano, mazoezi, tathmini na uhamishaji wa mchanganyiko halisi ni ya awali ya OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Wigo umetajwa kwa kufuata maudhui yaliyochapishwa ya hisabati ya GCSE kwa fomu sanifu.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Timu ya mtaala ya OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "sw",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Swahili teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const SWAHILI_TITLE = "Fomula sanifu";
