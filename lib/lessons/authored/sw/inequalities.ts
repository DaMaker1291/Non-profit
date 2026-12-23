import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, aljebra: ukosefu wa usawa wa mstari, seti za suluhisho kwenye mstari wa namba, ukosefu wa usawa wa mchanganyiko na suluhisho za namba kamili",
    "level": "Hatua Muhimu 3 hadi GCSE",
    "note": "Upeo umetajwa dhidi ya maudhui yaliyochapishwa ya somo la hisabati la GCSE. Maelezo yote, mifano, mazoezi, tathmini na uhamisho wa gari la usafirishaji ni ya asili. Hakuna vipimo, kitabu cha kiada au maandishi ya mtihani yanayozalishwa tena."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tatua ukosefu wa usawa wa mstari na uwasilishe seti yake ya suluhisho kwenye mstari wa namba.",
      "evidence": "Mwanafunzi anatafuta suluhisho la 4x − 3 ≤ 17 kama x ≤ 5, anachora duara lililojazwa kwenye 5 na mshale kwenda kushoto, na anakagua kuwa 5 inaridhisha ukosefu wa usawa wakati 6 haifanyi hivyo."
    },
    {
      "statement": "Eleza kwa nini kuzidisha au kugawanya kwa namba hasi kunageuza ukosefu wa usawa, na utumie kanuni hiyo kwa usahihi.",
      "evidence": "Mwanafunzi anatafuta suluhisho la −3x + 2 > 11 kama x < −3, anasema kuwa kugawanya kwa −3 kunageuza mpangilio, na anakagua thamani kwa kila upande wa −3."
    },
    {
      "statement": "Tatua ukosefu wa usawa wa mchanganyiko na uorodheshe suluhisho zake za namba kamili.",
      "evidence": "Mwanafunzi anatafuta suluhisho la −2 ≤ 2x + 4 < 10 kama −3 ≤ x < 3 na anaorodhesha −3, −2, −1, 0, 1 na 2, akiondoa 3 kwa sababu kikomo cha juu ni kigumu."
    },
    {
      "statement": "Geuza kizuizi katika maneno kuwa ukosefu wa usawa na utafsiri matokeo katika muktadha.",
      "evidence": "Mwanafunzi anaiga bajeti ya Pauni 20 na ada ya kuingia ya Pauni 5 na tiketi za Pauni 3 kama 3n + 5 ≤ 20, anatafuta suluhisho la n ≤ 5, na anasema kuwa angalau tiketi tano zinaweza kununuliwa."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Tatua 5x + 4 = 19, ukionyesha kila operesheni ya kinyume.",
        "answer": "Toa 4 kutoka pande zote mbili ili kupata 5x = 15, kisha gawanya pande zote mbili kwa 5 ili kupata x = 3. Operesheni ile ile inatumika kwa pande zote mbili ili kuweka mlinganyo sawa.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Kwenye mstari wa namba, ipi ni kubwa zaidi, −2 au −5?",
        "answer": "−2 ni kubwa zaidi kwa sababu iko upande wa kulia wa −5. Kubwa zaidi inamaanisha mbali zaidi kulia, kwa hivyo namba hasi iliyo karibu na sifuri ni kubwa kuliko ile iliyo mbali zaidi na sifuri.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "≤ inamaanisha nini, na ni tofauti gani na <?",
        "answer": "≤ inamaanisha chini ya au sawa na, kwa hivyo kikomo kimejumuishwa. < inamaanisha chini ya kabisa, kwa hivyo kikomo hakijajumuishwa. Tofauti hiyo inaamua kama duara limejazwa au wazi.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Lifti inaweza kubeba uzito wa juu wa kilo 400. Kila kreti ina uzito wa kilo 25 na mbeba mizigo ana uzito wa kilo 80. Ikiwa mbeba mizigo naye atapanda, ni kreti ngapi kamili ambazo lifti inaweza kubeba?",
    "why": "Mlinganyo unauliza thamani moja, wakati ukosefu wa usawa unauliza safu ya thamani ambazo zinaridhisha kikomo. Utatuzi unafanya kazi kama mlinganyo isipokuwa wakati wa kuzidisha au kugawanya kwa namba hasi, jambo ambalo linageuza mpangilio na kuakisi mstari wa namba."
  },
  "explanation": [
    {
      "heading": "Jibu ni safu ya namba, si namba moja",
      "paragraphs": [
        "Ulinganifu unalinganisha usemi wa aljebra mbili badala ya kusema kuwa ni sawa. x > 3 ni kweli kwa kila namba iliyo juu ya 3. Kwa hiyo, jibu ni seti nzima ya namba. Kwenye mstari wa namba, chora duara wazi kwenye 3. Duara hilo linaashiria kuwa 3 haijaingizwa. Mshale kuelekea kulia unaonyesha ni thamani zipi zinazofaa. Kwa x ≥ 3, jaza duara hilo, kwa sababu 3 imejumuishwa. Mpaka na mwelekeo ni mambo mawili tofauti. Yaonyeshe yote mawili.",
        "Tatua ulinganifu kwa kutumia hatua zilezile kama za mlinganyo. Chukua 4x − 3 ≤ 17. Ongeza 3 pande zote mbili: 4x ≤ 20. Gawanya kwa 4: x ≤ 5. Kuongeza au kutoa kiasi kilekile kunasogeza pande zote mbili kwa usawa. Mpangilio haubadiliki. Kuzidisha au kugawanya kwa namba chanya kunapima pande zote mbili kwa kigawo kilekile. Hilo pia linahifadhi mpangilio. Hatua hizi ni salama kwa sababu ileile inayozifanya kuwa salama katika mlinganyo.",
        "Hakiki jibu kwa kuingiza thamani. Usisome tu kazi yako tena. Kwa x ≤ 5, jaribu 5 na 6. Katika x = 5 upande wa kushoto ni 17, ambayo ni ≤ 17. Katika x = 6 ni 21, ambayo si kweli. Thamani moja iliyo ndani na nyingine iliyo nje inajaribu mpaka na mshale. Jibu linalopita jaribio la mpaka pekee linaweza kuelekeza upande usio sahihi."
      ],
      "taught": {
        "paragraphs": [
          "Ukosefu wa usawa hulinganisha misemo miwili badala ya kusema kwamba ni sawa. Kauli x > 3 ni kweli kwa kila namba zaidi ya 3, hivyo seti yake ya suluhisho ni safu nzima. Kwenye mstari wa namba, duara wazi kwenye 3 linaonyesha kwamba mpaka haujumuishwi, wakati mshale kuelekea kulia unaonyesha thamani zinazofaa. Kwa x ≥ 3 duara limejaa kwa sababu 3 imejumuishwa.",
          "Tatua ukosefu wa usawa kwa hatua sawa na mlinganyo: 4x − 3 ≤ 17 inakuwa 4x ≤ 20 na kisha x ≤ 5. Kuongeza au kutoa kiasi kile kile kunasogeza pande zote mbili kwa usawa, na kuzidisha au kugawanya kwa namba chanya kunabadilisha pande zote mbili kwa kiwango sawa, hivyo mpangilio unabaki. Hakiki kwa thamani badala ya kusoma tena: x = 5 kunatoa 17 ≤ 17, ambayo ni kweli, wakati x = 6 kunatoa 21, ambayo si kweli."
        ],
        "keyTerms": [
          "ukosefu wa usawa",
          "seti yake ya suluhisho",
          "mpaka"
        ],
        "question": "Tatua 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Ongeza 3 kupata 4x ≤ 20, kisha gawanya kwa 4 kupata x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "Ukosefu wa usawa unaelekea upande mwingine. Kugawanya kwa 4 chanya kunabakiza x ≤ 5; jaribu x = 0: −3 ≤ 17 ni kweli."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Hii inasimama kabla ya kugawanya kwa 4. Kutoka 4x ≤ 20, gawanya pande zote mbili kwa 4 kupata x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "20 lazima igawanywe kwa 4 na mwelekeo unabaki. Suluhisho ni x ≤ 5."
          }
        ],
        "why": "Ongeza 3 pande zote mbili: 4x ≤ 20. Gawanya kwa 4: x ≤ 5.",
        "rule": "Kuongeza au kutoa kiasi kile kile, au kuzidisha au kugawanya kwa namba chanya, kunabakiza mwelekeo wa ukosefu wa usawa, hivyo tatua kama mlinganyo.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\nhakiki x = 5: 4(5) − 3 = 17 ✓\nhakiki x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "Suluhisho ni kila thamani upande mmoja wa mpaka. Duara lililojaa kwenye 5 na mshale kuelekea kushoto linaonyesha x ≤ 5, wakati duara wazi linaonyesha kwamba mpaka haujumuishwi.",
          "example": "Katika x = 5 upande wa kushoto ni sawa na 17, hivyo mpaka unafaa. Katika x = 6 ni 21, ambayo ni kubwa kuliko 17, hivyo thamani zaidi ya 5 hazifai."
        },
        "quickGo": {
          "prompt": "Tatua 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Toa 2 kupata 7x < 28, kisha gawanya kwa 7 kupata x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Kugawanya kwa 7 chanya kunabakiza mwelekeo. Jaribu x = 0: 2 < 30 ni kweli, hivyo mshale unaelekea kushoto: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Hii inasimama kabla ya kugawanya kwa 7. Kutoka 7x < 28, gawanya pande zote mbili kwa 7 kupata x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "Alama ni kali, hivyo 4 haijumuishwi. Suluhisho ni x < 4 na duara wazi kwenye 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kuzidisha kwa namba hasi kunapindua mstari wa namba",
      "paragraphs": [
        "Mpangilio wa namba mbili hupinduka unapozidisha zote kwa namba hasi. Kwenye mstari wa namba, 2 iko upande wa kulia wa 1. Lakini −2 iko upande wa kushoto wa −1. Kila nukta inapinduka kuvuka sufuri, kwa hiyo mstari mzima unageuka. Ndiyo maana −3x > 9 inakuwa x < −3. Kugawanya kwa −3 kunageuza mpangilio. Kuzidisha kwa −1 kunafanya jambo lilelile.",
        "Kanuni hii inahusu kuzidisha na kugawanya kwa namba hasi. Haihusu kujumlisha au kutoa. Kujumlisha −5 kwa pande zote mbili kunatelezesha mstari. Hakubadilishi mwelekeo wake. Chukua −3x + 2 > 11. Toa 2 ili kupata −3x > 9. Gawanya kwa −3 na ugeuze alama: x < −3. Hatua ya kwanza inadumisha mpangilio. Hatua ya pili inaugeuza. Hatua zote mbili lazima ziwe sahihi ili alama ya ukubwa iwe sahihi.",
        "Ni rahisi kufanya makosa ya alama na ni vigumu kuyaona. Kwa hiyo jaribu namba kwenye pande zote mbili. Jaribu x = −4, ambayo inapaswa kufaa kwa x < −3. Upande wa kushoto ni 12 + 2 = 14, na 14 > 11 ni kweli. Jaribu x = 0, ambayo inapaswa kufeli. Upande wa kushoto ni 2, na 2 > 11 ni uongo. Jibu lisilo sahihi la x > −3 linafeli jaribio kwa −4 mara moja."
      ],
      "taught": {
        "paragraphs": [
          "Kuzidisha pande zote mbili za ukosefu wa usawa kwa namba hasi husababisha mgeuko: mpangilio hubadilika kwa sababu kila nukta huakisiwa kupitia sifuri. Kwenye mstari wa namba 2 iko kulia kwa 1, lakini −2 iko kushoto kwa −1, hivyo mstari wote hugeuka na lazima ubadilishe ishara ya ukosefu wa usawa. Ndiyo maana −3x > 9 huwa x < −3 baada ya kugawanya kwa −3.",
          "Mgeuko huo hutumika tu kwa kuzidisha au kugawanya kwa namba hasi, kamwe si kwa kuongeza au kutoa. Kwa −3x + 2 > 11, kutoa 2 kunabakiza mpangilio na kutoa −3x > 9; kugawanya kwa −3 basi hubadilisha kuwa x < −3. Jaribu x = −4: −3(−4) + 2 = 14 > 11 ni kweli, ilhali x = 0 hutoa 2 > 11, jambo ambalo si kweli."
        ],
        "keyTerms": [
          "ubadilishe ishara ya ukosefu wa usawa",
          "mgeuko",
          "namba hasi"
        ],
        "question": "Tatua −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Toa 2: −3x > 9. Gawanya kwa −3 na ubadilishe ishara: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Kugawanya kwa −3 lazima kubadilishe ishara. Suluhisho ni x < −3; jaribu x = −4 kunatoa 14 > 11, ambayo inafanya kazi."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, si 3. Mpaka ni −3, na ishara hubadilika kuwa x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "Mgawanyo unatoa −3 na ishara hubadilika. Suluhisho ni x < −3."
          }
        ],
        "why": "Toa 2 kupata −3x > 9, kisha gawanya kwa −3 na ubadilishe ishara kupata x < −3.",
        "rule": "Zidisha au gawanya pande zote mbili za ukosefu wa usawa kwa namba hasi tu baada ya kubadilisha ishara ya ukosefu wa usawa; kuongeza au kutoa hakubadilishi ishara hiyo kamwe.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (mpangilio unabaki)\n÷ (−3): x < −3   (mpangilio hubadilika)\njaribu x = −4: −3(−4) + 2 = 14 > 11 ✓\nmgeuko: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Kugawanya au kuzidisha kwa namba hasi huakisi thamani zote kupitia sifuri, hivyo upande mkubwa na mdogo hubadilishana. Kuongeza au kutoa husogeza tu mstari wa namba.",
          "example": "Katika −3x + 2 > 11, hatua ya kwanza hutoa 2 na kubakiza ishara; ya pili hugawanya kwa −3 na kuibadilisha. Kujaribu x = −4 kunathibitisha kuwa upande wa kweli uko chini ya −3."
        },
        "quickGo": {
          "prompt": "Tatua −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Gawanya kwa −2 na ubadilishe ishara: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Kugawanya kwa −2 hubadilisha ishara. Jaribu x = −6: −2(−6) = 12 ≥ 10 ni kweli, hivyo x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, si 5. Suluhisho ni x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "Mgawanyo unatoa −5 na ishara hubadilika. Suluhisho ni x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Ulinganifu wa ngazi mbili una mpaka miwili",
      "paragraphs": [
        "Chukua −2 ≤ 2x + 4 < 10. Hii inamaanisha sehemu ya katikati ni angalau −2 na ni ndogo kuliko 10. Huu ni wigo mmoja, si matatizo mawili. Tumia kila hatua kwa sehemu zote tatu. Toa 4: −6 ≤ 2x < 6. Gawanya kwa 2: −3 ≤ x < 3. Kikomo cha chini kimejumuishwa na cha juu hakijajumuishwa. Kwa hiyo, namba kamili huishia kwenye 2, si 3.",
        "Ncha hizo mbili zinaweza kufuata kanuni tofauti. Tofauti hiyo ni sehemu ya jibu. Jaza duara kwenye −3 na uliache wazi kwenye 3. Hiyo inalingana na alama. Tuseme swali lilikuwa −2 < 2x + 4 ≤ 10. Hapo −3 itakuwa nje na 3 itakuwa ndani. Soma alama kwa uangalifu. Zinabadilisha thamani zinazohesabika.",
        "Wakati kigeu kipo katikati, badilisha sehemu zote tatu. Ukigawanya kwa namba hasi, alama zote mbili hubadilika. Hivyo −6 ≤ −2x < 4 huwa 3 ≥ x > −2. Iandike kama −2 < x ≤ 3. Wigo ni uleule. Kila mpaka na kila mshale umegeuka."
      ],
      "taught": {
        "paragraphs": [
          "Ukosefu wa usawa wa viwango viwili kama −2 ≤ 2x + 4 < 10 unaeleza kipindi kimoja chenye mipaka miwili. Tumia kila kitendo kwa sehemu zote tatu: toa 4 ili kupata −6 ≤ 2x < 6, kisha gawanya kwa 2 kupata −3 ≤ x < 3. Mwisho wa chini umejumuishwa na mwisho wa juu haujajumuishwa, kwa hiyo masuluhisho ya namba kamili yanaishia kwenye 2.",
          "Miisho hii miwili inaweza kufuata sheria tofauti: −2 < 2x + 4 ≤ 10 inatoa −3 < x ≤ 3, ikiacha −3 nje na 3 ndani. Ukigawanya kwa namba hasi, geuza alama zote mbili; kwa mfano −6 ≤ −2x < 4 inakuwa 3 ≥ x > −2, ambayo ni −2 < x ≤ 3. Kila mpaka unageuka pamoja."
        ],
        "keyTerms": [
          "ukosefu wa usawa wa viwango viwili",
          "kipindi",
          "masuluhisho ya namba kamili"
        ],
        "question": "Tatua −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Toa 4 kutoka sehemu zote tatu: −6 ≤ 2x < 6. Gawanya kwa 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Hii inabadilisha mwisho upi umejumuishwa. Alama za asili zinatoa ≤ kwenye −3 na < kwenye 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "Alama ya juu ni kali <, kwa hiyo 3 haijajumuishwa. Suluhisho ni −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Hii inagawanya sehemu ya kati na ya kulia tu kwa 2. Gawanya zote tatu: −3 ≤ x < 3."
          }
        ],
        "why": "Toa 4 kutoka sehemu zote tatu, kisha gawanya zote tatu kwa 2: −3 ≤ x < 3.",
        "rule": "Tumia kila kitendo kwa sehemu zote tatu za ukosefu wa usawa wa viwango viwili, na ugeuze alama zote mbili za ukosefu wa usawa ukizidisha au ukigawanya kwa namba hasi.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\nnamba kamili: −3, −2, −1, 0, 1, 2\nwazi kwenye 3, imejazwa kwenye −3",
          "meaning": "Sehemu zote tatu zinabadilika pamoja, zikitunza usemi wa kati kati ya miisho yote miwili. Kila ncha imejumuishwa tu ikiwa alama yake inaruhusu usawa.",
          "example": "Kwa −3 ≤ x < 3, namba kamili −3 inafanya kazi kwa sababu ya ≤, na 3 haifanyi kazi kwa sababu ya <. Namba kamili ni −3, −2, −1, 0, 1 na 2."
        },
        "quickGo": {
          "prompt": "Tatua 1 < 3x − 5 ≤ 13 na orodhesha masuluhisho ya namba kamili.",
          "choices": [
            {
              "text": "2 < x ≤ 6, kwa hiyo 3, 4, 5, 6",
              "correct": true,
              "why": "Ongeza 5 kwa zote tatu: 6 < 3x ≤ 18. Gawanya kwa 3: 2 < x ≤ 6, kwa hiyo namba kamili ni 3, 4, 5 na 6."
            },
            {
              "text": "2 ≤ x < 6, kwa hiyo 2, 3, 4, 5",
              "correct": false,
              "why": "Alama za mwisho zimebadilishwa. Asili inatoa < kwenye 2 na ≤ kwenye 6, kwa hiyo 2 iko nje na 6 iko ndani."
            },
            {
              "text": "2 < x ≤ 6, kwa hiyo 3, 4, 5",
              "correct": false,
              "why": "6 imejumuishwa kwa sababu ya ≤, kwa hiyo orodha ya namba kamili ni 3, 4, 5 na 6."
            },
            {
              "text": "6 < x ≤ 18, kwa hiyo 7 hadi 18",
              "correct": false,
              "why": "Hii inaacha kabla ya kugawanya kwa 3. Kugawanya sehemu zote tatu kwa 3 kunatoa 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Hali halisi ndiyo huamua thamani zinazofaa",
      "paragraphs": [
        "Ulinganifu wa kiasi hutoa anuwai ya hisabati. Tatizo la kweli linaweza kuruhusu sehemu fulani tu ya anuwai hiyo. Tiketi lazima ziwe namba nzima. Urefu lazima uwe chanya. Muda hauwezi kuwa hasi. Lifti inatoa c ≤ 12.8. Makreti ni mazima, kwa hiyo mengi zaidi ni 12. Aljebra inatafuta mpaka. Hali halisi ndiyo inasema jinsi ya kusoma matokeo.",
        "Jibu zuri hufanya kazi tatu. Huandika ulinganifu wa kiasi. Hulisuluhisha. Husema maana ya jibu hilo. 'c ≤ 12.8' pekee inamuacha msomaji aamue kuhusu 0.8 ya kreti. 'Si zaidi ya makreti 12' inajibu swali. Malizia kwa kutaja idadi na mwelekeo wa kikomo.",
        "Angalia mpaka wenyewe. Kufika kikomo hasa kunaweza kuhesabika au kutokuhesabika. 'Si zaidi ya kilo 400' inajumuisha 400. 'Chini ya kilo 400' haijumuishi. Linganisha alama na maneno kabla ya kusuluhisha. Hesabu sahihi kutoka kwa ulinganifu wa kiasi usio sahihi bado ni jibu lisilo sahihi."
      ],
      "taught": {
        "paragraphs": [
          "Ulinganifu unatoa masafa ya kihisabati, lakini hali halisi inaweza kuruhusu sehemu yake tu: kizuizi kama vile tiketi kuwa namba nzima, urefu kuwa namba chanya au muda kutokuwa hasi hupunguza masafa hayo. Kwa lifti, 25c + 80 ≤ 400 inatoa c ≤ 12.8; kreti ni namba nzima, kwa hiyo idadi kubwa zaidi ni 12 na 13 itakuwa nzito sana. Aljebra hutafuta mpaka, na hali hiyo husema jinsi ya kuusoma.",
          "Jibu kamili huandika ulinganifu, huutatua na kusema maana yake, kama vile 'kiwango cha juu kreti 12' badala ya 'c ≤ 12.8'. Zingatia maneno ya mpaka: 'si zaidi ya 400 kg' inajumuisha 400, wakati 'chini ya 400 kg' haijumuishi. Linganisha alama na maneno kabla ya kutatua, kwa sababu hesabu sahihi kutoka kwa ulinganifu usio sahihi bado ni kosa."
        ],
        "keyTerms": [
          "kizuizi",
          "namba nzima",
          "mpaka"
        ],
        "question": "Lifti inaweza kubeba uzito wa juu wa 400 kg. Kreti zina uzito wa 25 kg na mbeba mizigo ana uzito wa 80 kg. Je, ni namba nzima ya juu zaidi ya kreti?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 inatoa c ≤ 12.8, na kreti ni namba nzima, kwa hiyo idadi kubwa zaidi ni 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "Kreti 13 zina uzito wa 325 + 80 = 405 kg, zaidi ya kikomo cha 400 kg. Idadi kubwa zaidi ni 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 ni mpaka wa aljebra, si namba nzima ya kreti. Idadi kubwa zaidi ya kreti nzima ni 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 inatokana na 400 ÷ 25 na hupuuza uzito wa mbeba mizigo wa 80 kg. Kujumuisha mbeba mizigo kunatoa c ≤ 12.8, kwa hiyo kreti 12."
          }
        ],
        "why": "Tatua 25c + 80 ≤ 400 ili kupata c ≤ 12.8, kisha chukua namba nzima kubwa zaidi, 12.",
        "rule": "Ulinganifu hutoa masafa ya kihisabati, kisha hali halisi huamua ni thamani zipi zinazoleta maana, kama vile namba nzima au kiasi kisicho hasi.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\nkreti nzima: c ≤ 12\nchunguza c = 12: 25(12) + 80 = 380 ≤ 400\nchunguza c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "Ulinganifu uliotatuliwa hutoa masafa, na muktadha unaweza kuipunguza zaidi, kwa mfano kwa kuhitaji namba nzima. Chunguza thamani ya mpaka katika hali ya awali.",
          "example": "Si zaidi ya 400 kg inajumuisha 400 kg, kwa hiyo ≤ ni sawa. Jibu c ≤ 12.8 hupunguzwa hadi 12 kwa sababu kreti 13 zitazidi kikomo."
        },
        "quickGo": {
          "prompt": "Safari ya shule inagharimu £5 kwa kila mwanafunzi na basi linagharimu £40. Bajeti ni £160. Je, ni namba kubwa zaidi ya wanafunzi?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Tatua 5n + 40 ≤ 160: kisha 5n ≤ 120 na n ≤ 24, kwa hiyo wanafunzi 24 kwa kiwango cha juu."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 inatokana na 160 ÷ 5 na hupuuza basi la £40. Kutoa gharama ya basi kunatoa 5n ≤ 120, kwa hiyo n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Wanafunzi 25 watagharimu 125 + 40 = 165, zaidi ya bajeti ya £160. Namba kubwa zaidi ni 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 ni pesa iliyobaki kwa ajili ya tiketi baada ya basi. Gawanya 120 kwa 5 ili kupata wanafunzi 24."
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
      "kind": "maths.number-line",
      "body": "x ni namba isiyojulikana, haina kipimo. Duara lililojazwa kwenye 5 lenye mshale unaoelekea kushoto linaonyesha x ≤ 5; duara lililo wazi kwenye 3 lenye mshale unaoelekea kulia linaonyesha x > 3.",
      "notation": "x ≤ 5: duara lililojazwa kwenye 5, mshale kushoto   ·   x > 3: duara lililo wazi kwenye 3, mshale kulia",
      "caption": "Duara na mshale ni madai mawili tofauti. Duara lililojazwa lenye mshale unaoelekea upande usio sahihi linaeleza seti tofauti. Soma yote mawili kutoka kwenye alama."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x ni namba isiyojulikana, haina kipimo. Kutatua −3x + 2 > 11 kunatoa x < −3: kutoa 2 kunatunza alama, na kugawanya kwa −3 kunainyume.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Kutoa 2 kunatunza mwelekeo. Kugawanya kwa −3 kunaupindua, kwa sababu kila namba inavuka kwenda upande mwingine wa nunge."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x ni namba isiyojulikana, haina kipimo. Ukosefu wa usawa wa pande mbili −2 ≤ 2x + 4 < 10 unatoa −3 ≤ x < 3: toa 4 kutoka sehemu zote tatu, kisha gawanya kwa 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Namba kamili ni −3, −2, −1, 0, 1 na 2. Tatu imeachwa nje kwa sababu alama ya juu ni kali. −3 imejumuishwa kwa sababu alama ya chini inaruhusu usawa."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Mstari wa namba unaonyesha sheria ya kupindua: kuzidisha 1 < 2 kwa −1 kunaakisi namba zote mbili kuvuka nunge na kunatoa −1 > −2.",
      "notation": "1 < 2   ·   zidisha kwa −1   ·   −1 > −2",
      "caption": "Namba ndogo inakuwa kubwa baada ya uakisi. Kila jozi ya thamani inaakisi kwa njia ile ile. Ndiyo maana alama inapinduka unapozidisha au kugawanya kwa namba hasi."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tatua 4x − 3 ≤ 17 na ueleze suluhisho kwenye mstari wa namba.",
      "steps": [
        {
          "move": "Ongeza 3 pande zote mbili: 4x ≤ 20.",
          "why": "Kuongeza kiasi kile kile pande zote mbili kunazisogeza kwa usawa. Mpangilio haubadiliki."
        },
        {
          "move": "Gawanya pande zote mbili kwa 4: x ≤ 5.",
          "why": "Kugawanya kwa namba chanya kunatunza mwelekeo. Pande zote mbili zinapungua kwa kiasi kile kile."
        },
        {
          "move": "Chora duara lililojazwa kwenye 5 lenye mshale unaoelekea kushoto.",
          "why": "Duara lililojazwa linasema 5 inafanya kazi. Mshale unaonyesha kuwa thamani ndogo zaidi zinafanya kazi pia."
        },
        {
          "move": "Kagua 5 na 6. 4 × 5 − 3 = 17 inafanya kazi. 4 × 6 − 3 = 21 haifanyi kazi.",
          "why": "Thamani moja iliyo ndani na moja iliyo nje zinajaribu mpaka na mshale."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Tatua −3x + 2 > 11.",
      "steps": [
        {
          "move": "Toa 2 kutoka pande zote mbili: −3x > 9.",
          "why": "Kutoa ni kuongeza namba hasi. Haipindui mpangilio, kwa hiyo alama inakaa."
        },
        {
          "move": "Gawanya pande zote mbili kwa −3 na upindue alama: x < −3.",
          "why": "Kugawanya kwa namba hasi kunaakisi kila namba. Kwa hiyo ulinganisho lazima upinduke pia."
        },
        {
          "move": "Kagua x = −4: 12 + 2 = 14. Na 14 > 11 ni kweli. Kagua x = 0: 2 > 11 ni uongo. Mpaka ni x = −3, na upande wa kweli uko chini yake.",
          "why": "Thamani kwenye kila upande wa mpaka inathibitisha mwelekeo na nafasi."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Safari ya shule inagharimu £5 kwa kila mwanafunzi kwa ajili ya kuingia. Basi linagharimu £40. Bajeti yote ni £160. Andika ukosefu wa usawa kwa idadi ya wanafunzi n. Itatue. Eleza idadi kubwa zaidi inayowezekana ya wanafunzi.",
      "steps": [
        {
          "move": "Andika gharama yote kama 5n + 40 na utake iwe angalau 160: 5n + 40 ≤ 160.",
          "why": "Gharama ya kuingia inaongezeka pamoja na wanafunzi. Gharama ya basi imewekwa maalum. Bajeti inaweka kikomo cha juu."
        },
        {
          "move": "Toa 40 kutoka pande zote mbili: 5n ≤ 120.",
          "why": "Hii inaondoa gharama maalum. Kilichobaki kinalipia tiketi za wanafunzi. Kutoa kunatunza alama."
        },
        {
          "move": "Gawanya kwa 5: n ≤ 24.",
          "why": "Kugawanya kwa namba chanya kunatunza mwelekeo. Jibu ndilo tiketi nyingi zaidi za wanafunzi."
        },
        {
          "move": "Namba kamili kubwa zaidi ya wanafunzi ni 24, ikiwa na gharama yote ya 5 × 24 + 40 = 160.",
          "why": "Wanafunzi wanakuja kwa namba kamili. Ukaguzi kwenye mpaka unaonyesha bajeti imetumika kikamilifu."
        }
      ],
      "answer": "5n + 40 ≤ 160, kwa hiyo n ≤ 24; angalau wanafunzi 24."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Alama inapinduka tu wakati kigeu ni hasi.",
      "whyItFails": "Alama inapinduka unapozidisha au kugawanya kwa namba hasi. Haijalishi kama kigeu ni hasi. Kugawanya 4x ≤ 20 kwa 4 chanya kunatunza mwelekeo. Kugawanya −4x ≤ 20 kwa −4 kunakuipindua kuwa x ≥ −5. Angalia namba unayogawanya nayo. Sio jibu.",
      "correction": "Angalia namba unayozidisha au kugawanya nayo. Namba hasi inapindua alama. Namba chanya inaiacha. Kuongeza na kutoa haziipindui kamwe.",
      "contrast": {
        "wrong": "−4x ≤ 20 inakuwa x ≤ −5 kwa sababu jibu ni hasi",
        "right": "−4x ≤ 20 inakuwa x ≥ −5 kwa sababu pande zote mbili zinagawanywa kwa −4"
      }
    },
    {
      "id": "m2",
      "belief": "Duara liko wazi daima, kwa sababu kauli ni ukosefu wa usawa.",
      "whyItFails": "Duara linaonyesha kama mpaka wenyewe unahesabika. Halionyeshi kuwa kauli ni ukosefu wa usawa. Kwa x ≤ 5, mpaka 5 unatimiza ukosefu wa usawa, kwa hiyo duara limejazwa. Kwa x < 5 haitimizei, kwa hiyo duara liko wazi. Duara lililo wazi lingeacha 5 wakati 5 inahusika.",
      "correction": "Linganisha duara na alama. Lijaze kwa ajili ya ≤ au ≥. Liache wazi kwa ajili ya < au >. Kisha jaribu thamani ya mpaka kwenye asili.",
      "contrast": {
        "wrong": "x ≤ 5 imechorwa na duara lililo wazi kwenye 5",
        "right": "x ≤ 5 imechorwa na duara lililojazwa kwenye 5 na mshale kwenda kushoto"
      }
    },
    {
      "id": "m3",
      "belief": "Ukosefu wa usawa wa pande mbili unaweza kutatuliwa kwa kubadilisha katikati tu.",
      "whyItFails": "Ulinganisho huo miwili inafunga sehemu ya katikati na sehemu zote mbili za nje. Kubadilisha katikati tu kunavunja kiunganisho hicho. Ukosefu wa usawa kisha unaelezea safu tofauti. Kutoa 4 kutoka 2x pekee katika −2 ≤ 2x + 4 < 10 kunalinganisha mambo yasiyo sahihi.",
      "correction": "Tumia kila hatua kwa sehemu zote tatu. Ukigawanya kwa hasi, pindua alama zote mbili. Ulinganisho wote umealisiwa.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 inatatuliwa kwa kutoa 4 kutoka kwa 2x tu",
        "right": "−2 ≤ 2x + 4 < 10 inakuwa −6 ≤ 2x < 6, kisha −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tatua 7x + 2 < 30.",
      "hint": "Toa 2 kutoka pande zote mbili. Kisha gawanya kwa 7 chanya. Mwelekeo haupaswi kubadilika.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Toa 2: 7x < 28. Gawanya kwa 7: x < 4. Mpaka 4 uko wazi kwa sababu alama ni kali.",
        "incorrect": "Hatua zinatoa 7x < 28, kisha x < 4. Kugawanya kwa 7 chanya hakupindui alama. Duara kwenye 4 liko wazi kwa sababu alama ni <, sio ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Tatua −2x ≥ 10.",
      "hint": "Gawanya pande zote mbili kwa −2. Amua mwelekeo kabla hujaandika jibu.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Kugawanya kwa hasi kunapindua mpangilio. Kwa hiyo −2x ≥ 10 inakuwa x ≤ −5. Kagua x = −6. −2 × −6 = 12, na 12 ≥ 10 ni kweli.",
        "incorrect": "Kugawanya kwa −2 kunapindua alama. Jibu ni x ≤ −5, sio x ≥ −5. Ukaguzi kwenye x = −6 unafanya kazi. Ukaguzi kwenye x = 0 unashindwa."
      }
    },
    {
      "id": "p3",
      "prompt": "Tatua 1 < 3x − 5 ≤ 13. Orodhesha suluhisho za namba kamili.",
      "hint": "Ongeza 5 kwa sehemu zote tatu. Kisha gawanya zote tatu kwa 3. Angalia ni ncha gani zimejumuishwa.",
      "answer": "2 < x ≤ 6, kwa hiyo suluhisho za namba kamili ni 3, 4, 5 na 6.",
      "feedback": {
        "correct": "Kuongeza 5 kunatoa 6 < 3x ≤ 18. Kugawanya kwa 3 kunatoa 2 < x ≤ 6. Ncha ya chini iko nje na ncha ya juu iko ndani.",
        "incorrect": "Kila sehemu lazima ibadilike. 1 + 5 < 3x ≤ 13 + 5 inatoa 6 < 3x ≤ 18. Kisha 2 < x ≤ 6. Namba kamili zinaanza saa 3, kwa sababu 2 iko nje. Zinajumuisha 6, kwa sababu ≤ inaijumuisha."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tatua −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Anagawanya pande zote mbili kwa −5 na kugeuza alama ya kutokuwa sawa.",
        "Anaandika jawabu kama x ≤ −4 na kuhifadhi mpaka hasi."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anatatua −4x + 3 < 19 na kuandika x < −4. Eleza nini kimekosekana. Toa jawabu sahihi. Tumia thamani ya majaribio kuhalalisha mwelekeo.",
      "modelAnswer": "Mwanafunzi alitoa 3 kwa usahihi ili kupata −4x < 16, lakini kisha akagawa kwa −4 bila kugeuza alama ya kutokuwa sawa. Jawabu sahihi ni x > −4. Kujaribu x = 0 kunatoa 3 < 19, ambayo ni kweli, na 0 ni kubwa kuliko −4. Kujaribu x = −5 kunatoa 23 < 19, ambayo si kweli, na −5 ni ndogo kuliko −4. Kwa hiyo mwelekeo lazima uwe mkubwa kuliko, si mdogo kuliko.",
      "marking": [
        "Anatambua kukosekana kwa ugeuzaji wakati wa kugawanya kwa −4.",
        "Anatoa jawabu sahihi x > −4.",
        "Anatumia thamani ya majaribio ndani na nje ya masafa kuhalalisha mwelekeo."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Kuna thamani ngapi za namba nzima zinazokidhi −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Anatatua mlinganyo wa pamoja wa kutokuwa sawa ili kupata −2 ≤ x < 3.",
        "Anahesabu namba nzima −2, −1, 0, 1 na 2, akitoa thamani 5 baada ya kuondoa 3."
      ],
      "check": {
        "accepted": [
          "5",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Gari la kubebea mizigo linaweza kubeba uzito wa juu wa kg 900. Tayari limebeba dereva wa kg 150 na vifaa. Kila sanduku lina uzito wa kg 32. Andika na utatue mlinganyo wa kutokuwa sawa kwa b. Taja idadi kubwa zaidi inayoweza kupakiwa. Kisha eleza jinsi jawabu linavyobadilika kwa masanduku ya kg 35.",
      "whyItTransfers": "Mwanafunzi anapaswa kujenga mlinganyo wa kutokuwa sawa kutoka kwa kikwazo cha uwezo, kuutatua kwa kizidishi chanya, na kutoa makadirio ya chini kwa sababu masanduku ni mazima. Sehemu ya pili inabadilisha kigezo kimoja na kuuliza kulinganisha, kupima kama mwanafunzi anaelewa mpaka badala ya kukumbuka jawabu la kwanza.",
      "answer": "Mzigo ni 150 + 32b, kwa hivyo 150 + 32b ≤ 900. Toa 150: 32b ≤ 750. Gawanya kwa 32: b ≤ 23.4375, kwa hivyo angalau masanduku 23. Kwa masanduku ya kg 35, 150 + 35b ≤ 900 inatoa 35b ≤ 750 na b ≤ 21.428..., kwa hivyo angalau masanduku 21. Masanduku mazito yanapunguza upeo kwa mbili kwa sababu kila moja linatumia nafasi zaidi ya ile ile iliyobaki.",
      "marking": [
        "Anaandika 150 + 32b ≤ 900 na kuitatua kwa usahihi.",
        "Anakadiria chini hadi masanduku 23 mazima na kueleza kwa nini sehemu ya sanduku hairuhusiwi.",
        "Anarudia hesabu kwa kg 35 na kupata masanduku 21.",
        "Analinganisha majawabu mawili na kueleza mabadiliko kwa kuzingatia uwezo kwa kila sanduku."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tatua 2x + 7 > 15.",
      "answer": "x > 4, kwa sababu kutoa 7 kunatoa 2x > 8 na kugawanya kwa 2 kunahifadhi mwelekeo.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Mwelekeo wa kutokuwa sawa hugeuka lini?",
      "answer": "Wakati pande zote mbili zinapozidishwa au kugawanywa kwa namba hasi. Kuongeza au kutoa namba hasi hakugeuzi, na kuzidisha au kugawanya kwa namba chanya hakugeuzi pia.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tatua −3 ≤ x + 2 < 5 na orodhesha majawabu ya namba nzima.",
      "answer": "Toa 2 kutoka pande zote ili kupata −5 ≤ x < 3. Namba nzima ni −5, −4, −3, −2, −1, 0, 1 na 2; 3 imetengwa.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kutatua mlinganyo wa mstari wa kutokuwa sawa na kuonyesha seti ya jawabu lake kwenye mstari wa namba?",
    "Je, unaweza kueleza kwa nini kuzidisha au kugawanya kwa namba hasi kunageuza mwelekeo wa kutokuwa sawa?",
    "Je, unaweza kutatua mlinganyo wa pamoja wa kutokuwa sawa na kuorodhesha majawabu yake ya namba nzima?",
    "Je, unaweza kukagua jawabu la kutokuwa sawa kwa kutumia thamani zilizo ndani na nje ya masafa?",
    "Je, unaweza kubadilisha kikwazo cha kweli kuwa mlinganyo wa kutokuwa sawa na kutafsiri jawabu katika muktadha?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kila jawabu la mstari wa namba pia linaelezwa kwa maneno, kama vile thamani zote ndogo kuliko au sawa na tano, na kila alama ya kutokuwa sawa inasomwa kwa jina badala ya herufi."
    },
    {
      "need": "colour-vision",
      "alternative": "Mipaka iliyojumuishwa na ile iliyotengwa inatofautishwa na miduara iliyojazwa dhidi ya ile iliyo wazi na kwa maneno katika maelezo, si kwa rangi pekee."
    },
    {
      "need": "dyslexia",
      "alternative": "Kanuni ya kugeuza alama inaonyeshwa kama mstari wa kabla na baada ya kazi iliyotajwa katikati yao, kwa hivyo ugeuzaji haujafichwa ndani ya aya."
    },
    {
      "need": "motor",
      "alternative": "Majawabu yanaandikwa; hakuna kuburuta kwa nukta kwenye mstari wa namba kunakohitajika."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Prosa zote za kufundishia, mifano, mazoezi, tathmini na uhamishaji wa gari la mizigo ni asili kwa OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Upeo uliotajwa dhidi ya maudhui ya somo la hisabati la GCSE yaliyochapishwa kwa ajili ya kutokuwa sawa.",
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

export const SWAHILI_TITLE = "Ukosefu wa Usawa";
