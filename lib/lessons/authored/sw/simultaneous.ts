import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, aljebra: milinganyo ya mstari ya pande mbili, uondoaji, uingizwaji na tafsiri ya picha",
    "level": "Kiwango cha 3 hadi GCSE",
    "note": "Upeo umetajwa kulingana na maudhui ya somo la hisabati la GCSE yaliyochapishwa. Maelezo yote, mifumo, mazoezi, tathmini na uhamisho wa bei ya tiketi ni ya asili. Hakuna maelezo, kitabu au maandishi ya mtihani yanayozalishwa tena."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Eleza kwa nini mlinganyo mmoja wa mstari wenye vigeu viwili hauwezi kubainisha jozi moja ya thamani.",
      "evidence": "Mwanafunzi anasema kuwa x + y = 10 ina jozi nyingi zisizo na kikomo, anatoa angalau mifano miwili, na anaeleza kuwa mlinganyo wa pili wa kujitegemea unahitajika ili kuweka jozi moja."
    },
    {
      "statement": "Tatua jozi ya milinganyo ya pande mbili kwa uondoaji, pamoja na wakati kizidishi kinapohitajika kwanza.",
      "evidence": "Mwanafunzi anatatua 2x + 3y = 12 na 4x − 3y = 6 kwa kuongeza ili kuondoa y, anapata x = 3 na y = 2, na anakagua milinganyo yote miwili ya asili."
    },
    {
      "statement": "Tatua jozi ya milinganyo ya pande mbili kwa uingizwaji wakati mlinganyo mmoja uko tayari katika mfumo wa y = ... .",
      "evidence": "Mwanafunzi anaingiza y = 2x + 1 kwenye 3x + 2y = 16, anatatua 7x + 2 = 16 ili kupata x = 2, na kuingiza tena ili kupata y = 5."
    },
    {
      "statement": "Tafsiri suluhisho kwa michoro na utofautishe suluhisho moja na kutokuwa na suluhisho au suluhisho nyingi zisizo na kikomo.",
      "evidence": "Mwanafunzi anaeleza kuwa suluhisho ni makutano ya mistari miwili, kwamba mistari inayofanana haitoi suluhisho, na kwamba nakala mbili za mstari ule ule hutoa nyingi zisizo na kikomo."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Tatua 2x + 5 = 17, ukionyesha kila kitendo kinachorudisha nyuma.",
        "answer": "Toa 5 pande zote mbili ili kupata 2x = 12, kisha gawanya kwa 2 ili kupata x = 6. Kitendo kile kile kinatumika pande zote mbili ili mlinganyo ubaki sawa.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Ikiwa y = 3x + 2 na x = 4, y ni nini?",
        "answer": "Weka 4 badala ya x: y = 3 × 4 + 2 = 14. Usemi huu unatoa y moja kwa moja mara x inavyojulikana.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Inamaanisha nini kwa milinganyo miwili kuwa huru?",
        "answer": "Inamaanisha kuwa hakuna mlinganyo unaoweza kupatikana kutoka kwa mwingine kwa kupanga upya au kuzidisha. Milinganyo miwili huru hutoa taarifa tofauti, ndiyo maana pamoja inaweza kuweka vigeu viwili.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sinema inauza tiketi za watu wazima kwa £9 na tiketi za watoto kwa £5. Jioni moja tiketi 40 zinauzwa na jumla ni £260. Ni tiketi ngapi za watu wazima na za watoto zilizouzwa?",
    "why": "Masharti mawili mara nyingi huzuia viwango vile vile viwili. Mlinganyo mmoja wa mstari wenye vigeu viwili una jozi nyingi, lakini milinganyo miwili huru inaweza kuweka jozi moja: michoro yake inavukana kwenye suluhisho, na uondoaji au uingizwaji hupata kwa njia ya aljebra."
  },
  "explanation": [
    {
      "heading": "Mlinganyo ni uhusiano, si thamani",
      "paragraphs": [
        "Mlinganyo kama x + y = 10 hufaa kwa jozi nyingi. (1, 9), (4, 6) na (10, 0) zote hufanya kazi. Huweka uhusiano, si jozi moja. Mlinganyo wa pili huongeza uhusiano mwingine. Kwa x − y = 4, (7, 3) pekee ndiyo inafaa zote mbili. Mlinganyo ni huru wakati mmoja hauwezi kupangwa upya kuwa mwingine. Ikiwa wa pili ungekuwa 2x + 2y = 20, ungekuwa unarudia ule wa kwanza.",
        "Grafu inaonyesha ni suluhisho ngapi zipo. Kila mlinganyo wa mstari ni mstari ulionyooka. Kila nukta kwenye mstari huo ni jozi inayofaa. Suluhisho hukaa kwenye mistari yote miwili, kwa hivyo ndipo vinapokutana. Mistari miwili isiyo sambamba hukutana mara moja. Mistari sambamba haikutani kamwe. Mstari uleule mara mbili hukutana kila mahali. Aljebra na picha lazima zikubaliane. Zisipokubaliana, moja kati yao imekosewa.",
        "Suluhisho ni jozi ya thamani, si majibu mawili tofauti. Jozi hukamilika tu wakati thamani zote mbili zinafaa milinganyo yote miwili. Kukagua mlinganyo mmoja hakutoshi. Jozi inaweza kufaa mstari mmoja na kukosa ule mwingine. Ingiza thamani zote mbili kwenye milinganyo yote miwili ya asili. Zote lazima ziwe kweli."
      ],
      "taught": {
        "paragraphs": [
          "Mlinganyo kama vile x + y = 10 unatimia kwa jozi nyingi: (1, 9), (4, 6) na (10, 0) zote zinafanya kazi. Unabainisha uhusiano, sio jozi moja tu. Mlinganyo wa pili unaongeza uhusiano mwingine: kwa x − y = 4, jozi (7, 3) pekee ndiyo inayoridhisha zote mbili. Milinganyo miwili inayopaswa kushikilia pamoja ni milinganyo ya pande mbili (simultaneous); huwa huru (independent) wakati mmoja hauwezi kupangwa upya kuwa mwingine, ambapo 2x + 2y = 20 ingeweza kurudia wa kwanza tu.",
          "Kwenye grafu kila mlinganyo wa mstari ni mstari ulionyooka, na kila nukta kwenye mstari huo ni jozi inayolingana. Suluhisho lipo kwenye mistari yote miwili, kwa hiyo ndiyo nukta yao ya makutano. Mistari miwili isiyo sambamba hukutana mara moja, mistari sambamba haikutani kamwe, na mstari ule ule mara mbili hukutana kila mahali. Suluhisho ni jozi ya thamani, kwa hiyo thamani zote mbili zinapaswa kukaguliwa katika milinganyo yote miwili ya asili."
        ],
        "keyTerms": [
          "milinganyo ya pande mbili",
          "huru",
          "suluhisho"
        ],
        "question": "Una suluhisho ngapi x + y = 10 linao peke yake?",
        "choices": [
          {
            "text": "Jozi nyingi sana bila kikomo.",
            "correct": true,
            "why": "Jozi yoyote inayoongeza hadi 10 inafanya kazi, kama vile (1, 9), (4, 6) na (10, 0), kwa hiyo kuna jozi nyingi sana bila kikomo."
          },
          {
            "text": "Jozi moja tu kamili.",
            "correct": false,
            "why": "Jozi nyingi zinaongeza hadi 10, kwa mfano (1, 9) na (4, 6). Mlinganyo mmoja pekee haubainishi jozi moja."
          },
          {
            "text": "Hakuna.",
            "correct": false,
            "why": "Jozi kama vile (1, 9) na (4, 6) zinatimiza x + y = 10, kwa hiyo suluhisho zipo."
          },
          {
            "text": "Jozi mbili kamili.",
            "correct": false,
            "why": "Kuna nyingi zaidi ya mbili. Kwa mfano (0, 10), (5, 5) na (10, 0) zote zinafanya kazi."
          }
        ],
        "why": "Jozi nyingi zinaongeza hadi 10, kama vile (1, 9), (4, 6) na (10, 0), kwa hiyo mlinganyo mmoja wa mstari una suluhisho nyingi sana bila kikomo.",
        "rule": "Mlinganyo mmoja wa mstari wenye vigeu viwili una jozi nyingi sana bila kikomo; milinganyo miwili huru ya mstari inaweza kuamua jozi moja.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) zote zinafanya kazi\nongeza x − y = 4:\nongeza: 2x = 14 → x = 7\n7 + y = 10 → y = 3\nchunguza: 7 − 3 = 4 ✓",
          "meaning": "Kila mlinganyo wa mstari ni mstari wa jozi. Kuongeza mlinganyo wa pili huru kunachagua nukta moja ambapo mistari hiyo miwili inakutana.",
          "example": "Milinganyo x + y = 10 na x − y = 4 inatoa (7, 3). Kagua zote mbili: 7 + 3 = 10 na 7 − 3 = 4, kwa hiyo jozi inalingana na mahusiano yote mawili."
        },
        "quickGo": {
          "prompt": "Una suluhisho ngapi 2x + 2y = 20 linao peke yake?",
          "choices": [
            {
              "text": "Jozi nyingi sana bila kikomo.",
              "correct": true,
              "why": "Kugawanya kwa 2 kunatoa x + y = 10, kwa hiyo jozi yoyote inayoongeza hadi 10 inafanya kazi, kama vile (0, 10) au (5, 5)."
            },
            {
              "text": "Jozi moja tu kamili.",
              "correct": false,
              "why": "Jozi nyingi zinaintekeleza, kwa mfano (0, 10) na (5, 5). Mlinganyo mmoja unatoa uhusiano, sio jozi moja."
            },
            {
              "text": "Hakuna.",
              "correct": false,
              "why": "Jozi kama vile (0, 10) zinatimiza 2x + 2y = 20, kwa hiyo suluhisho zipo."
            },
            {
              "text": "Jozi mbili kamili.",
              "correct": false,
              "why": "Kuna jozi nyingi sana bila kikomo, kwa sababu 2x + 2y = 20 ni sawa na x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Uondoaji huondoa kigeu kimoja kwa kuchanganya milinganyo",
      "paragraphs": [
        "Kuongeza kiasi sawa pande zote mbili huifanya milinganyo ibaki kuwa sahihi. Milinganyo miwili iliyo sahihi inaweza kuongezwa kwa pamoja. Matokeo yake ni mlinganyo mwingine ulio sahihi. Wakati kigeu kimoja kina vizidishi sawa na pinzani, huondolewa. Chukua 2x + 3y = 12 na 4x − 3y = 6. Kuongeza kunatoa 6x = 18, kwa hiyo x = 3. Mihula ya y ilipotea kwa sababu +3y na −3y hufanya sufuri.",
        "Mara kigeu kimoja kinapojulikana, kiweke (uingizwaji) ndani ya mlinganyo wowote kati ya hiyo miwili. Weka x = 3 ndani ya 2x + 3y = 12. Unapata 6 + 3y = 12. Kwa hiyo 3y = 6 na y = 2. Hakiki katika mlinganyo mwingine: 12 − 6 = 6, jambo ambalo ni sahihi. Jozi (3, 2) inakidhi milinganyo yote miwili, kwa hiyo ndiyo jawabu.",
        "Ikiwa vizidishi havilingani, zidisha mlinganyo mmoja au yote miwili. Chukua 3x + 2y = 16 na x + y = 6. Kuzidisha ule wa pili kwa 2 kunatoa 2x + 2y = 12. Kutoa huo kutoka kwenye ule wa kwanza kunatoa x = 4. Uingizwaji wa kurudi nyuma kisha unatoa y = 2. Zidisha mlinganyo mzima, siyo muhula mmoja tu."
      ],
      "taught": {
        "paragraphs": [
          "Kuongeza kiasi sawa kwa pande zote mbili hufanya mlinganyo uendelee kuwa kweli, na mlinganyo miwili kweli unaweza kuongezwa kando kando. Wakati kigeu kisichojulikana kina vizidishi sawa na kinyume, hujighairi: 2x + 3y = 12 jumlisha 4x − 3y = 6 hutoa 6x = 18, kwa hiyo x = 3. Weka x = 3 katika mlinganyo wowote: 6 + 3y = 12 hutoa 3y = 6 na y = 2. Hakiki (3, 2) katika mlinganyo wa pili: 12 − 6 = 6.",
          "Vizidishi visipolingana, tumia uondoaji baada ya kuzidisha mlinganyo mmoja au yote mawili. Kwa 3x + 2y = 16 na x + y = 6, kuzidisha mlinganyo wa pili mara mbili hutoa 2x + 2y = 12; kutoa kutoka kwa wa kwanza hutoa x = 4, kisha kurudisha thamani hutoa y = 2. Zidisha mlinganyo mzima, si muhula mmoja tu."
        ],
        "keyTerms": [
          "uondoaji",
          "vizidishi",
          "kurudisha thamani"
        ],
        "question": "Tatua 2x + 3y = 12 na 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Kuongeza hutoa 6x = 18, kwa hiyo x = 3. Kubadilisha hutoa 6 + 3y = 12, kwa hiyo y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Hizi zimebadilishwa nafasi. Kuongeza hutoa 6x = 18, kwa hiyo x = 3, kisha y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Hii inasahau kugawanya 6 kwa 3. Kutoka 6 + 3y = 12, 3y = 6 hutoa y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Kuongeza hutoa 6x = 18, si 12, kwa hiyo x = 3. Kisha y = 2, hivyo kupata (3, 2)."
          }
        ],
        "why": "Kujumlisha mlinganyo huo hufuta 3y: 6x = 18, kwa hiyo x = 3. Kisha 6 + 3y = 12 hutoa y = 2.",
        "rule": "Ili kuondoa kigeu kisichojulikana, ongeza mlinganyo wakati vizidishi vyake ni sawa na vya ishara tofauti, toa wakati ni sawa, na zidisha mlinganyo kwa kiwango kwanza wakati vinapotofautiana.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\nongeza: 6x = 18 → x = 3\nbadilisha: 6 + 3y = 12 → 3y = 6 → y = 2\nhakiki: 4(3) − 3(2) = 6 ✓",
          "meaning": "Kuongeza au kutoa mlinganyo miwili huondoa kigeu kimoja kisichojulikana. Kurudisha thamani katika mlinganyo wa awali kisha hupata thamani nyingine.",
          "example": "Kwa 3x + 2y = 16 na x + y = 6, kuzidisha mlinganyo wa pili mara mbili hutoa 2x + 2y = 12. Kutoa kutoka kwa wa kwanza huacha x = 4, kisha 4 + y = 6 hutoa y = 2."
        },
        "quickGo": {
          "prompt": "Tatua 2x + 3y = 19 na 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Kuongeza hufuta 3y: 6x = 30, kwa hiyo x = 5. Kisha 10 + 3y = 19 hutoa 3y = 9, kwa hiyo y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Hakiki mlinganyo yote mawili: 2(3) + 3(5) = 21, si 19. Kuongeza hutoa x = 5, kisha y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Ukiwa na x = 5, 10 + 3y = 19 hutoa 3y = 9, kwa hiyo y = 3, si 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Kuongeza hutoa 6x = 30, kwa hiyo x = 5, si 6. Kisha y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Uingizwaji hutumia mlinganyo mmoja kutaja kigeu kisichojulikana",
      "paragraphs": [
        "Wakati mlinganyo mmoja unaposoma y = ..., uingizwaji mara nyingi huwa haraka zaidi. Chukua y = 2x + 1 na 3x + 2y = 16. Badilisha y katika mlinganyo wa pili na 2x + 1. Hiyo inatoa 3x + 2(2x + 1) = 16. Panua: 3x + 4x + 2 = 16. Kwa hivyo 7x = 14 na x = 2. Kisha y = 2 × 2 + 1 = 5. Jozi (2, 5) inafaa yote miwili.",
        "Chukulia usemi ulioingizwa kama kiasi kimoja. Kuandika 2(2x + 1) kama 4x + 1 kunapoteza 1 × 2. Hiyo inabadilisha mlinganyo na jibu. Mabano huweka usemi pamoja wakati unaposonga. Panua kwa uangalifu baada ya uingizwaji. Hatua hiyo hulinda suluhisho.",
        "Uingizwaji pia hufanya kazi wakati hakuna mlinganyo unaoanza kama y = .... Panga upya mlinganyo mmoja ili kufanya x au y kuwa mada. Hiyo ni kazi sawa na kutatua mlinganyo wa kigeu kimoja. Chagua kigeu kisichojulikana chenye kizidishi 1 au −1 kama unaweza. Kisha unaepuka sehemu. Njia hiyo ni wazo sawa na uondoaji. Kila moja hupunguza jozi kuwa kigeu kimoja kisichojulikana."
      ],
      "taught": {
        "paragraphs": [
          "Wakati mlinganyo mmoja unasema y = ..., uingizwaji mara nyingi huwa wa haraka zaidi. Kwa y = 2x + 1 na 3x + 2y = 16, badilisha y katika mlinganyo wa pili kwa 2x + 1: 3x + 2(2x + 1) = 16. Kupanua kunatoa 3x + 4x + 2 = 16, kwa hiyo 7x = 14 na x = 2; kisha y = 2 × 2 + 1 = 5, ikitoa jozi (2, 5).",
          "Chukulia usemi ulioingizwa kama kiasi kimoja na weka mabano, kwa sababu kuandika 2(2x + 1) kama 4x + 1 kunapoteza mara mbili ya 1. Uingizwaji pia hufanya kazi wakati hakuna mlinganyo unaoanza kama y = ...: panga upya mlinganyo mmoja ili kufanya x au y kuwa kigeu kikuu, ukichagua kizidishi cha 1 au −1 ili kuepuka sehemu. Kila mbinu inapunguza jozi hiyo kuwa mlinganyo mmoja wenye kigeu kimoja."
        ],
        "keyTerms": [
          "uingizwaji",
          "usemi",
          "kigeu kikuu"
        ],
        "question": "Tatua y = 2x + 1 na 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Ingiza: 3x + 2(2x + 1) = 16 inatoa 7x + 2 = 16, kwa hiyo x = 2 na y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Hizi zimebadilishana. Uingizwaji unatoa x = 2, na kisha y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Hii inatumia tu +1 katika y = 2x + 1 na kusahau 2x. Kwa x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Angalia katika 3x + 2y = 16: 9 + 14 = 23, si 16. Uingizwaji unatoa x = 2 na y = 5."
          }
        ],
        "why": "Kubadilisha y kunatoa 3x + 2(2x + 1) = 16, kwa hiyo 7x = 14, x = 2 na y = 5.",
        "rule": "Uingizwaji unachukua nafasi ya kigeu kimoja kwa usemi kutoka mlinganyo mwingine, na kupunguza jozi hiyo kuwa mlinganyo wa kigeu kimoja.",
        "formula": {
          "notation": "y = 2x + 1 na 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nangalia: 3(2) + 2(5) = 16 ✓",
          "meaning": "Mabano yanashikilia usemi mzima pamoja wakati unachukua nafasi ya y. Kupanua kunatoa mlinganyo wa kigeu kimoja, na usemi wa mstari unatoa y.",
          "example": "Katika 3x + 2(2x + 1) ule 2 unazidisha viambajengo vyote, ikitoa 4x + 2 badala ya 4x + 1. Ukaguzi katika mlinganyo wa pili unathibitisha jozi (2, 5)."
        },
        "quickGo": {
          "prompt": "Tatua 3x + y = 11 na y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Badilisha y: 3x + (x + 3) = 11, kwa hiyo 4x = 8 na x = 2. Kisha y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Hizi zimebadilishana. Uingizwaji unatoa x = 2, kisha y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Hii inanakili +3 lakini inaiacha x katika y = x + 3. Kwa x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Angalia 3x + y = 11: 12 + 7 = 19, si 11. Uingizwaji unatoa x = 2 na y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Hakuna suluhisho na ufumbuzi usio na kikomo ni majibu ya kweli",
      "paragraphs": [
        "Mistari miwili yenye mteremko sawa lakini vipunguzi tofauti haitoki kukutana kamwe. Jozi hiyo basi haina suluhisho. Aljebra inaonyesha hili kwa kauli ya uongo, kama vile 0 = 5. Hiyo si makosa katika hesabu. Milinganyo inasema kwamba hakuna jozi inayofaa zote mbili. Usilazimishe thamani ya x wakati huo.",
        "Milinganyo miwili ya mstari mmoja ina suluhisho zisizo na kikomo. Kuzidisha x + y = 4 kwa 2 kunatoa 2x + 2y = 8. Hiyo ni uhusiano ule ule. Uondoaji basi unatoa 0 = 0, ambayo ni ya kweli kwa kila ncha. Jibu ni mstari mzima, sio jozi moja. Kuona kesi hii humzuia mwanafunzi kubuni jibu.",
        "Katika tatizo la ulimwengu halisi, idadi ya suluhisho ina maana. Kuvuka mara moja kunamaanisha ncha moja ya kutopata hasara wala faida. Kutokuvuka kunamaanisha miundo miwili ya gharama haikutani kamwe. Kutokuwa na kikomo kunamaanisha maelezo mawili ni yale yale. Tafsiri aljebra kurudi kwenye hali halisi. “Hakuna suluhisho” tupu kunaweza kuonekana kama kushindwa wakati ndilo jibu."
      ],
      "taught": {
        "paragraphs": [
          "Mistari miwili sambamba yenye mteremko sawa lakini intanaeti tofauti haikutani kamili, kwa hiyo jozi hii haina suluhisho. Uondoaji unaonyesha hili kama kauli ya uongo kama vile 0 = 5, ambayo si kosa la hesabu: milinganyo inasema hakuna jozi inayofaa yote miwili. Usilazimishe thamani ya x katika hatua hiyo.",
          "Milinganyo miwili inayofanana kwa mstari ule ule ina suluhisho zisizo na kikomo: kuzidisha x + y = 4 kwa 2 kunatoa 2x + 2y = 8, uhusiano ule ule, na uondoaji unatoa 0 = 0, ambayo ni kweli kwa kila ncha kwenye mstari. Katika muktadha, makutano moja ni ncha moja ya kuvunja-sawia, hakuna makutano kunamaanisha mifumo miwili ya gharama haikutani kamili, na zisizo na kikomo kunamaanisha maelezo mawili ni sawa."
        ],
        "keyTerms": [
          "mistari miwili sambamba",
          "suluhisho zisizo na kikomo",
          "inayofanana"
        ],
        "question": "Nini kinatokea unapofungua x + y = 4 na 2x + 2y = 8?",
        "choices": [
          {
            "text": "Suluhisho zisizo na kikomo kwa sababu milinganyo inaelezea mstari ule ule.",
            "correct": true,
            "why": "Kugawanya 2x + 2y = 8 kwa 2 kunatoa x + y = 4, kwa hiyo kila ncha kwenye mstari huo inatosheleza milinganyo yote miwili."
          },
          {
            "text": "Hakuna suluhisho kwa sababu mistari ni sambamba.",
            "correct": false,
            "why": "Milinganyo inalingana, si sambamba. Kuzidisha x + y = 4 kwa 2 kunatoa hasa 2x + 2y = 8."
          },
          {
            "text": "Suluhisho moja (0, 4).",
            "correct": false,
            "why": "(0, 4) inafanya kazi, lakini ndivyo ilivyo kwa kila ncha nyingine kwenye x + y = 4, kwa hiyo kuna suluhisho zisizo na kikomo."
          },
          {
            "text": "Suluhisho moja (1, 3).",
            "correct": false,
            "why": "(1, 3) inafanya kazi, lakini siyo pekee. Milinganyo hii miwili inaelezea mstari ule ule, kwa hiyo kila ncha inafanya kazi."
          }
        ],
        "why": "Mlinganyo wa pili ni ule wa kwanza uliouzidishwa kwa 2, kwa hiyo uondoaji unatoa 0 = 0 na kila ncha kwenye mstari ni suluhisho.",
        "rule": "Mistari sambamba haitoi suluhisho, mstari ule ule mara mbili unatoa suluhisho zisizo na kikomo, na mistari inayokatana mara moja inatoa suluhisho moja kamili.",
        "formula": {
          "notation": "sambamba, intanaeti tofauti → hakuna suluhisho; uondoaji unatoa 0 = 5 (uongo)\nx + y = 4 na 2x + 2y = 8 → uondoaji unatoa 0 = 0 (kila mara ni kweli) → jozi zisizo na kikomo\njozi inayokatana 2x + 3y = 12 na 4x − 3y = 6 → jozi moja (3, 2)",
          "meaning": "Matokeo ya uondoaji yanaeleza ni suluhisho ngapi zipo: mlinganyo wa uongo unamaanisha hakuna, utambulisho unamaanisha zisizo na kikomo, na thamani ya hakika kwa kigeu kimoja isichojulikana inamaanisha jozi moja.",
          "example": "Kwa sababu 2(x + y = 4) ni 2x + 2y = 8, mlinganyo wa pili hauongezi hali mpya. Kila ncha kwenye x + y = 4 ni suluhisho."
        },
        "quickGo": {
          "prompt": "Kuna suluhisho ngapi kwa y = 2x + 1 na y = 2x + 4?",
          "choices": [
            {
              "text": "Hakuna, kwa sababu mistari ni sambamba.",
              "correct": true,
              "why": "Mistari yote miwili ina mteremko 2 lakini intanaeti tofauti, kwa hiyo haikutani kamili na hakuna suluhisho."
            },
            {
              "text": "Moja, kwa sababu zinakatana.",
              "correct": false,
              "why": "Miteremko iliyo sawa hufanya mistari kuwa sambamba, kwa hiyo haikutani kamili. Hakuna suluhisho."
            },
            {
              "text": "Zisizo na kikomo, kwa sababu miteremko inalingana.",
              "correct": false,
              "why": "Kulingana kwa miteremko pekee hufanya mistari kuwa sambamba. Intanaeti zao tofauti zinamaanisha haikutani kamili."
            },
            {
              "text": "Mbili, kwa sababu ni mistari minyoofu.",
              "correct": false,
              "why": "Mistari miwili minyoofu hukutana angalau mara moja; hii ni sambamba na haikutani kamili, kwa hiyo hakuna suluhisho."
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
      "body": "x na y ni namba mbili zisizojulikana, bila vipimo. Kuongeza 2x + 3y = 12 na 4x − 3y = 6 kunafuta y, kunatoa 6x = 18, kwa hiyo x = 3 na y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   ongeza: 6x = 18   ·   x = 3, y = 2",
      "caption": "Muhula wa y ni +3y na −3y, kwa hiyo zinafuta. Mlinganyo mpya unatoa x, na uingizwaji wa nyuma unatoa y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x na y ni ratibu, bila vipimo. Grafu inaonyesha kila mlinganyo kama mstari; x + y = 10 na x − y = 4 zinakatana kwenye (7, 3), ambapo milinganyo yote miwili ni ya kweli.",
      "notation": "x + y = 10 na x − y = 4   ·   makutano (7, 3)",
      "caption": "Nukta (7, 3) ipo kwenye mistari yote miwili. Hakiki: 7 + 3 = 10 na 7 − 3 = 4. Mistari sambamba haishiriki nukta yoyote. Mistari inayofanana inashiriki kila nukta."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x na y ni namba mbili zisizojulikana, bila vipimo. Kubadilisha y = 2x + 1 ndani ya 3x + 2y = 16 kunatoa 7x + 2 = 16, kwa hiyo x = 2 na y = 5.",
      "notation": "y = 2x + 1 ndani ya 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "Mabano yanashikilia 2x + 1 pamoja wakati yanapobadilishwa. Kupanua kabla kunatoa mlinganyo mmoja wa x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C na D ni kiasi, bila vipimo. Kama A = B na C = D, basi A + C = B + D: kuongeza kiasi sawa kwenye kiasi sawa kunafanya mlinganyo kubaki kuwa wa kweli.",
      "notation": "kama A = B na C = D, basi A + C = B + D",
      "caption": "Hii ni mizani ileile inayotumika katika mlinganyo mmoja. Kiasi sawa kinaongezwa kwenye kiasi sawa, kwa hiyo matokeo yanabaki kuwa ya kweli."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tatua mlinganyo wa pande mbili (simultaneous) 2x + 3y = 12 na 4x − 3y = 6.",
      "steps": [
        {
          "move": "Ongeza milinganyo hiyo miwili. 2x + 4x = 6x, na 3y + (−3y) = 0. Pande za kulia zinatoa 12 + 6 = 18. Kwa hiyo 6x = 18.",
          "why": "Kizidishi cha y ni sawa na kinyume. Kuongeza kunafanya muhula wa y kufutika na kuacha mlinganyo mmoja wa x."
        },
        {
          "move": "Gawanya kwa 6: x = 3.",
          "why": "Mlinganyo mpya una x pekee. Kugawanya kwa kizidishi chake kunatoa x."
        },
        {
          "move": "Badilisha x = 3 ndani ya 2x + 3y = 12. 6 + 3y = 12, kwa hiyo 3y = 6 na y = 2.",
          "why": "Kitu kimoja kisichojulikana kikishajulikana, mlinganyo wowote unakuwa mlinganyo wa kigeu kimoja."
        },
        {
          "move": "Hakiki (3, 2) katika yote miwili: 2 × 3 + 3 × 2 = 12 na 4 × 3 − 3 × 2 = 6.",
          "why": "Suluhisho lazima litimize milinganyo yote miwili ya awali, sio ule uliotumika kwa uingizwaji tu."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Tatua y = 2x + 1 na 3x + 2y = 16 kwa uingizwaji.",
      "steps": [
        {
          "move": "Badilisha y katika 3x + 2y = 16 na 2x + 1. Hiyo inatoa 3x + 2(2x + 1) = 16.",
          "why": "Mlinganyo wa kwanza unaelezea y kwa kutumia x. Hiyo inaacha kitu kimoja kisichojulikana katika mlinganyo wa pili."
        },
        {
          "move": "Panua mabano. 3x + 4x + 2 = 16, kwa hiyo 7x + 2 = 16.",
          "why": "Kila muhula ndani ya mabano unazidishwa kwa 2. Kuacha +2 kunabadilisha mlinganyo."
        },
        {
          "move": "Toa 2 na gawanya kwa 7: 7x = 14, kwa hiyo x = 2. Halafu y = 2 × 2 + 1 = 5.",
          "why": "Mlinganyo wa kigeu kimoja unatoa x. Usemi wa y unatoa thamani yake."
        },
        {
          "move": "Hakiki (2, 5) katika 3x + 2y = 16: 6 + 10 = 16.",
          "why": "Mlinganyo wa pili uliotumika kwa uingizwaji. Kuhakiki kunaona kosa la mabano."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Ukumbi wa michezo unauza tiketi 40. Tiketi za watu wazima zinagharimu £9 na tiketi za watoto zinagharimu £5. Jumla iliyopatikana ni £260. Tafuta idadi ya tiketi za watu wazima na watoto.",
      "steps": [
        {
          "move": "Hebu a iwe tiketi za watu wazima na c tiketi za watoto. Andika a + c = 40 na 9a + 5c = 260.",
          "why": "Mlinganyo mmoja unahesabu tiketi. Mwingine unahesabu pesa. Ni ukweli huru kuhusu kiasi kilekile mbili."
        },
        {
          "move": "Zidisha mlinganyo wa kwanza kwa 5: 5a + 5c = 200. Utoe kutoka kwenye mlinganyo wa pesa: 4a = 60.",
          "why": "Kizidishi sawa cha c kinaruhusu utoaji kuondoa c. Kilichobaki ni tofauti ya gharama kwa kila tiketi ya mtu mzima."
        },
        {
          "move": "Gawanya kwa 4: a = 15. Halafu c = 40 − 15 = 25.",
          "why": "Idadi ya watu wazima inapatikana kwanza. Mlinganyo wa kuhesabu tiketi unatoa tiketi za watoto."
        },
        {
          "move": "Hakiki pesa: 15 × 9 + 25 × 5. Hiyo ni 135 + 125 = 260.",
          "why": "Jumla inathibitisha kuwa idadi na bei zote zimetumika kwa usahihi."
        }
      ],
      "answer": "tiketi 15 za watu wazima na tiketi 25 za watoto"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Kuongeza milinganyo daima kunaondoa kitu kimoja kisichojulikana.",
      "whyItFails": "Kuongeza kunaondoa kitu kisichojulikana pale tu vizidishi vyake vinapokuwa sawa na kinyume. Chukua 2x + 3y = 12 na 4x + 3y = 18. Kuongeza kunatoa 6x + 6y = 30, ambapo bado kuna vitu vyote viwili visivyojulikana. Kutoa kungeondoa y, kwa sababu vizidishi ni sawa na vina alama ileile. Chagua operesheni kutokana na vizidishi.",
      "correction": "Linganisha vizidishi vya kitu kimoja kisichojulikana. Alama kinyume inamaanisha ongeza. Alama sawa inamaanisha toa. Kama si hivyo, zidisha kwanza ili zilingane.",
      "contrast": {
        "wrong": "daima ongeza milinganyo ili kuondoa kigeu",
        "right": "ongeza wakati vizidishi ni kinyume, toa wakati ni sawa; vinginevyo linganisha kwanza"
      }
    },
    {
      "id": "m2",
      "belief": "x ikishapatikana, y yoyote itafaa.",
      "whyItFails": "Jibu ni jozi, na thamani zote mbili lazima zitoshe milinganyo yote miwili. Weka x = 3 ndani ya 2x + 3y = 12. Halafu 6 + 3y = 12, kwa hiyo y lazima iwe 2. Kuchagua y = 0 kunatoa 6, sio 12. Jozi ni suluhisho pale tu thamani zote mbili zilipo sawa.",
      "correction": "Weka thamani inayojulikana nyuma katika mlinganyo wa awali. Tatua kwa ajili ya kitu kingine kisichojulikana. Halafu hakiki jozi katika mlinganyo mwingine.",
      "contrast": {
        "wrong": "x = 3, kwa hiyo y yoyote inafanya kazi",
        "right": "x = 3 inalazimisha y = 2 katika 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Milinganyo miwili daima ina suluhisho moja kamili.",
      "whyItFails": "Mistari miwili inaweza kuwa sambamba. Hapo haikutani na hakuna suluhisho. Inaweza pia kuwa mstari uleule. Hapo kila nukta iliyo kwenye mstari ni suluhisho. x + y = 4 na 2x + 2y = 8 ni uhusiano mmoja. Kwa hiyo kuna jozi nyingi sana. Idadi inategemea jozi ya milinganyo.",
      "correction": "Linganisha miteremko na makutano, au soma matokeo ya uondoaji. Kauli ya uongo inamaanisha hakuna. Kauli ya kweli daima inamaanisha nyingi sana.",
      "contrast": {
        "wrong": "kila jozi ya milinganyo ya mstari ina suluhisho moja",
        "right": "mistari sambamba haitoi suluhisho, mistari inayofanana inatoa nyingi sana, na mistari inayokutana inatoa moja"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tatua x + y = 10 na x − y = 4.",
      "hint": "Ongeza milinganyo hiyo. Muhula wa y ni kinyume, kwa hiyo unafuta. Halafu badilisha thamani ya x ndani ya mlinganyo wowote.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Kuongeza kunatoa 2x = 14, kwa hiyo x = 7. Kubadilisha kunatoa y = 3. Jozi inatilia milinganyo yote miwili.",
        "incorrect": "Kuongeza kunaondoa y kwa sababu +y na −y zinafutana. 2x = 14, kwa hiyo x = 7. Halafu 7 + y = 10 kunatoa y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Tatua 3x + y = 11 na y = x + 3.",
      "hint": "Badilisha x + 3 kwa ajili ya y katika mlinganyo wa kwanza. Panua kwa uangalifu, halafu tatua kwa ajili ya x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "Uingizwaji unatoa 3x + x + 3 = 11, kwa hiyo 4x = 8 na x = 2. Halafu y = 2 + 3 = 5. 6 + 5 = 11 kunathibitisha mlinganyo wa kwanza.",
        "incorrect": "Badilisha y na usemi mzima x + 3. 3x + (x + 3) = 11, kwa hiyo 4x + 3 = 11 na x = 2. Halafu y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Tatua 2x + 3y = 16 na x + y = 6.",
      "hint": "Zidisha mlinganyo wa pili kwa 2 ili vizidishi vya x viwe sawa. Halafu toa.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Kuzidisha x + y = 6 kwa 2 kunatoa 2x + 2y = 12. Kutoa kutoka 2x + 3y = 16 kunaacha y = 4. Halafu x + 4 = 6, kwa hiyo x = 2. Hakiki: 4 + 12 = 16.",
        "incorrect": "Linganisha mlinganyo mzima wa pili: 2x + 2y = 12. Kutoa kutoka 2x + 3y = 16 kunatoa y = 4, halafu x = 2. Jozi ni (2, 4), sio (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tatua x + y = 12 na x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Jumlisha milinganyo ili kuondoa y na upate 2x = 14.",
        "Ingiza x = 7 ili kupata y = 5 na uhakiki milinganyo yote miwili."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anayetatua 2x + 3y = 12 na 4x + 3y = 18 anajumlisha milinganyo na kupata 6x + 6y = 30. Eleza kwa nini kujumlisha hakukusaidia. Eleza ni operesheni gani ingeondoa y. Tatua jozi hiyo.",
      "modelAnswer": "Kujumlisha hakukuondoa y kwa sababu milinganyo yote miwili ina +3y, kwa hivyo muhula wa y unajumlishika kuwa +6y badala ya kufutika. Kutoa mlinganyo wa kwanza kutoka wa pili kunaondoa y kwa sababu 3y − 3y = 0. Hiyo inatoa 2x = 6, kwa hivyo x = 3. Kubadilisha kwenye 2x + 3y = 12 kunatoa 6 + 3y = 12, kwa hivyo y = 2. Suluhisho ni x = 3, y = 2, na inatosheleza milinganyo yote miwili. Kujumlisha ni operesheni sahihi tu wakati vizidishi vya kigeu kilichochaguliwa ni kinyume.",
      "marking": [
        "Anaeleza kuwa kujumlisha vizidishi vyenye alama sawa kunazalisha 6y badala ya kuondoa y.",
        "Anachagua kutoa na kupata 2x = 6, kwa hivyo x = 3.",
        "Anaingiza namba ili kupata y = 2 na kuhakiki milinganyo yote miwili."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Tatua y = x + 2 na 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Anaingiza x + 2 badala ya y ili kupata 3x + 2 = 11.",
        "Anatatua x = 3 na kupata y = 5, akihakiki jozi hiyo."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Grafu za y = x + 2 na y = 2x − 1 zinakatiana kwenye nukta (3, 5). Eleza makutano hayo yanawakilisha nini. Hakiki kwamba (3, 5) inatosheleza milinganyo yote miwili. Eleza kwa nini mistari miwili isiyo sambamba ina makutano moja tu.",
      "modelAnswer": "Makutano ni jozi ya thamani zinazotosheleza milinganyo yote miwili kwa wakati mmoja: x = 3 na y = 5 zinatatua jozi ya pande mbili (simultaneous). Kuhakiki: 3 + 2 = 5 katika mlinganyo wa kwanza, na 2 × 3 − 1 = 5 katika wa pili. Mistari ina mteremko tofauti, 1 na 2, kwa hivyo si sambamba na lazima ivuke mara moja tu; baada ya kuvuka huko, umbali kati yao unaongezeka na hawakutani tena.",
      "marking": [
        "Anaeleza makutano kama suluhisho la pande mbili (simultaneous), si nukta tu kwenye mstari mmoja.",
        "Anaingiza (3, 5) katika milinganyo yote miwili na kuonyesha 5 = 5 katika kila moja.",
        "Anaeleza kuwa mteremko tofauti unamaanisha mistari isiyo sambamba, ambayo hukutana mara moja tu."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Kituo cha burudani kinauza tiketi 120 za ziara kwa mwezi. Tiketi ya mtu mzima inagharimu £6 na ya mtoto inagharimu £3.50. Jumla ya mapato ni £570. Tafuta idadi ya ziara za watu wazima na watoto. Kisha eleza suluhisho lingemaanisha nini ikiwa jumla ya mapato ingekuwa £600 badala yake, na tatua kisa hicho ikiwa kina suluhisho.",
      "whyItTransfers": "Mwanafunzi lazima aunde mlinganyo wa idadi na mlinganyo wa pesa, achague kizidishi kinachoondoa kigeu kimoja, na afafanue matokeo. Jumla ya pili inabadilisha upande wa kulia wa mlinganyo wa pesa, kwa hivyo mwanafunzi lazima atatue jozi mpya na kuilinganisha, badala ya kutumia jibu la kwanza. Kazi pia inauliza ikiwa jozi mpya inawezekana kifizikia, ambayo inaunganisha aljebra na muktadha.",
      "answer": "Wacha a iwe ziara za watu wazima na c ziara za watoto. Kwa hivyo a + c = 120 na 6a + 3.5c = 570. Zidisha mlinganyo wa kwanza kwa 3.5: 3.5a + 3.5c = 420. Toa kutoka kwa mlinganyo wa mapato: 2.5a = 150, kwa hivyo a = 60. Kisha c = 60. Kuhakiki: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Kwa £600, 6a + 3.5c = 600 na a + c = 120 inatoa 2.5a = 180, kwa hivyo a = 72 na c = 48. Hesabu zote mbili ni namba kamili na si hasi, kwa hivyo kisa cha £600 kinawezekana; £30 ya ziada inatokana na kubadilisha ziara 12 za watoto na ziara 12 za watu wazima, kila moja ikiwa na thamani ya £2.50 zaidi.",
      "marking": [
        "Anaandika milinganyo yote miwili na kurekebisha mlinganyo wa idadi kwa usahihi.",
        "Anaondoa kigeu kimoja kupata ziara 60 za watu wazima na 60 za watoto kwa £570.",
        "Anarudia njia kwa £600 na kupata ziara 72 za watu wazima na 48 za watoto.",
        "Anahakiki jumla na kueleza mabadiliko kama ubadilishaji wa ziara za watoto kwa ziara za watu wazima."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tatua x + y = 9 na x − y = 3.",
      "answer": "x = 6, y = 3, kwa sababu kujumlisha kunatoa 2x = 12 na kubadilisha kunatoa y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Kwa nini jozi ya mistari sambamba haina suluhisho la pande mbili?",
      "answer": "Suluhisho ni nukta iliyo kwenye mistari yote miwili. Mistari sambamba haikutani kamwe, kwa hivyo hakuna nukta iliyo kwenye yote miwili, na milinganyo haina jozi ya thamani inayofanana.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tatua 2x + y = 10 na y = x + 1.",
      "answer": "Badilisha y kwa x + 1: 2x + x + 1 = 10, kwa hivyo 3x = 9, x = 3 na y = 4. Hakiki: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kueleza kwa nini mlinganyo mmoja wa mstari wenye vigeu viwili haufanyi jozi moja kuwa ya kudumu?",
    "Je, unaweza kutatua milinganyo ya pande mbili (simultaneous) kwa kuondoa, ukirekebisha mlinganyo inapohitajika?",
    "Je, unaweza kutatua milinganyo ya pande mbili (simultaneous) kwa uingizwaji wakati y inapewa kama usemi?",
    "Je, unaweza kufafanua suluhisho kama makutano ya mistari miwili?",
    "Je, unaweza kutofautisha suluhisho moja kutoka kwa kutokuwa na suluhisho au kuwa na suluhisho nyingi na kuhakiki jozi katika milinganyo yote miwili?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Milinganyo miwili inasomwa kama sentensi tofauti na operesheni zake zikitajwa, na suluhisho linasomwa kama jozi ya thamani badala ya kama kamba ya viambatanishi (coordinate string)."
    },
    {
      "need": "dyslexia",
      "alternative": "Uondoaji umepangwa operesheni moja kwa kila mstari, na operesheni ikitajwa kati ya milinganyo, ili ufutikaji uonekane bila kufuatilia kizuizi kikubwa cha alama."
    },
    {
      "need": "colour-vision",
      "alternative": "Mistari miwili katika uwakilishi wa grafu inatofautishwa na milinganyo na lebo zao pamoja na mtindo wa kuona, na makutano yanatajwa kwenye kichwa cha habari."
    },
    {
      "need": "motor",
      "alternative": "Thamani zote mbili zinaandikwa; hakuna kuburuta mistari au kubofya nukta ya makutano inayohitajika."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Prose yote ya kufundishia, mifano, mazoezi, tathmini na uhamishaji wa kituo cha burudani ni asilia kwa OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Upeo uliotajwa dhidi ya maudhui yaliyochapishwa ya somo la hisabati la GCSE kwa milinganyo ya pande mbili (simultaneous equations).",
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

export const SWAHILI_TITLE = "Milinganyo ya pande mbili (simultaneous)";
