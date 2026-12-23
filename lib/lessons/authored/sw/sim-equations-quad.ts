import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, aljebra: mlinganyo wa pande mbili (simultaneous) wenye mlinganyo mmoja wa mstari na mmoja wa mraba; makutano ya mstari na mkondo",
    "level": "Kiwango cha 4 hadi GCSE ya Juu",
    "note": "Upeo umelinganishwa na maudhui yaliyochapishwa ya somo la hisabati la GCSE. Maelezo yote, mifano, mazoezi, tathmini na uhamisho wa kuvunja usawa ni asili. Hakuna mtaala, kitabu cha kiada au maandishi ya mtihani yanayonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tatua jozi ya mlinganyo wa mstari na wa mraba kwa kuingiza usemi wa mstari ndani ya ule wa mraba na kuunda mlinganyo wa mraba wenye kigeu kimoja kisichojulikana.",
      "evidence": "Mwanafunzi anageuza y = x + 3 na y = x² + 1 kuwa x + 3 = x² + 1, anapanga upya kuwa x² − x − 2 = 0, anaitenganisha kwa vigawo na kupata thamani zote mbili za x."
    },
    {
      "statement": "Geuza kila thamani ya x kuwa jozi ya ratibu kwa kuiingiza kwenye mstari, na uhakiki jozi zote mbili katika milinganyo yote miwili ya asili.",
      "evidence": "Mwanafunzi anatoa ripoti ya (2, 5) na (−1, 2) kwa jozi hiyo, anaingiza kila ncha katika milinganyo yote miwili, wala haachi kwenye x = 2 na x = −1."
    },
    {
      "statement": "Tumia kibaguzi au grafu kutofautisha makutano mawili, makutano moja ya mguso na kutokuwepo kwa makutano halisi.",
      "evidence": "Mwanafunzi anaeleza kuwa kibaguzi chanya kinatoa ncha mbili, sifuri inatoa ncha moja inayojirudia, na kibaguzi hasi hakitoi ncha halisi."
    },
    {
      "statement": "Epuka kupoteza mzizi wakati mlinganyo uliowekwa una kigawo cha pamoja, na epuka kuoanisha thamani ya x na thamani isiyo sahihi ya y.",
      "evidence": "Mwanafunzi anaitenganisha x² − x = 0 kuwa x(x − 1) = 0 badala ya kugawanya kwa x, na anaoanisha kila x na y kutoka kwenye mstari ule ule."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Tatua x² − 5x + 6 = 0 kwa kutenganisha kwa vigawo.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), kwa hiyo x = 2 au x = 3. Zao ni sifuri wakati kigawo chochote kikiwa sifuri.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Tatua milinganyo ya pande mbili (simultaneous) y = x + 3 na y = 2x − 1.",
        "answer": "Miseo yote miwili inalingana na y, kwa hiyo x + 3 = 2x − 1. Kisha 4 = x, na y = 7. Suluhisho ni (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "Kibaguzi b² − 4ac kinakuambia nini kuhusu mlinganyo wa mraba?",
        "answer": "Kinakuambia kuna mizizi mingapi halisi: chanya inatoa miwili, sifuri inatoa mzizi mmoja unaojirudia, na hasi haitoi mizizi halisi.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Mteremko ulionyooka ni y = x + 3 na ukingo uliopinda ni y = x² + 1. Grafu hizi mbili zinakutania wapi?",
    "why": "Mstari na mlinganyo wa mraba hukutana mara mbili pekee. Kuweka mstari kwenye mlinganyo wa mraba kunatoa mlinganyo wa mraba wa x ambao kibaguzi na mizizi yake huamua kama kuna ncha mbili, ncha moja ya mguso au hakuna kabisa."
  },
  "explanation": [
    {
      "heading": "Uingizwaji Hugeuza Milinganyo Miwili Kuwa Mlinganyo Mmoja wa Mraba",
      "paragraphs": [
        "Panga upya mstari, kwa sababu hauna muhula wenye kipeo cha pili. Kama mstari ni y = x + 3, weka x + 3 badala ya y. Kisha x + 3 = x² + 1. Y imetoweka. Kilichobaki ni mlinganyo wa mraba wenye x.",
        "Kusanya kila muhula upande mmoja kabla ya kutatua. x + 3 = x² + 1 inakuwa x² − x − 2 = 0. Mlinganyo wa mraba lazima uwe sawa na sifuri kabla ya kuutenganisha kwa vigawo (factorise). Toa x na 3 kutoka pande zote mbili. Kila muhula unabadilika, sio tu wa kwanza.",
        "Kutenganisha kwa vigawo kunatoa (x − 2)(x + 1) = 0. Kwa hiyo x = 2 au x = −1. Hizi ndizo ratibu za x za maeneo yanayokatana. Sio jibu la mwisho. Pointi kwenye grafu ina ratibu mbili."
      ],
      "taught": {
        "paragraphs": [
          "Panga upya mlinganyo wa mstari, kwa sababu hauna muhula wa mraba, na uuingize badala ya y katika mlinganyo wa mraba. Kwa y = x + 3 na y = x² + 1, kubadilisha y kunatoa x + 3 = x² + 1, hivyo y imeondoka na mlinganyo mmoja wa x umesalia.",
          "Kutenganisha kwa vigawo (factorising) kunatoa (x − 2)(x + 1) = 0, hivyo mizizi ni x = 2 au x = −1. Mizizi hii ni ratibu za x za sehemu za makutano, si jibu la mwisho, kwa sababu nukta kwenye grafu ina ratibu mbili."
        ],
        "keyTerms": [
          "uuingize",
          "mlinganyo wa mraba",
          "mizizi"
        ],
        "question": "Ratibu za x za sehemu za makutano ya y = x + 3 na y = x² + 1 ni zipi?",
        "choices": [
          {
            "text": "x = 2 au x = −1",
            "correct": true,
            "why": "Kuingiza kunatoa x² − x − 2 = 0, ambayo inatenganishwa kwa vigawo kama (x − 2)(x + 1) = 0, hivyo x = 2 au x = −1."
          },
          {
            "text": "x = −2 au x = 1",
            "correct": false,
            "why": "Hizi zina alama zisizo sahihi: (x − 2)(x + 1) inatoa x = 2 na x = −1, si −2 na 1."
          },
          {
            "text": "x = 2 au x = 1",
            "correct": false,
            "why": "Hakiki x = 1 katika x² − x − 2: 1 − 1 − 2 = −2, si 0. Mzizi wa pili ni x = −1."
          },
          {
            "text": "x = 3 au x = 1",
            "correct": false,
            "why": "3 na 1 ni vizidishi kutoka katika milinganyo, si mizizi. Kutatua x² − x − 2 = 0 kunatoa x = 2 au x = −1."
          }
        ],
        "why": "Kuingiza x + 3 badala ya y kunatoa x² − x − 2 = 0, ambayo inatenganishwa kwa vigawo na kuwa (x − 2)(x + 1) = 0.",
        "rule": "Ingiza usemi wa mstari kwenye mlinganyo wa mraba, kusanya kila muhula upande mmoja, na utatue mlinganyo wa mraba unaotokea ili kupata x.",
        "formula": {
          "notation": "y = x + 3 na y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 au x = −1",
          "meaning": "Usemi wote unalingana na y, hivyo unalingana wenyewe kwa wenyewe. Mlinganyo wa mraba lazima ulingane na sifuri kabla ya kutenganisha kwa vigawo, hivyo hamisha kila muhula upande mmoja.",
          "example": "Katika x² − x − 2 = 0, kutoa x na 3 kutoka pande zote mbili kunabadilisha kila muhula. Mizizi miwili ni ratibu za x za sehemu za makutano pekee, siyo nukta."
        },
        "quickGo": {
          "prompt": "Ni mlinganyo wa mraba upi unatokana na y = x + 6 na y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Kulinganisha x + 6 = x² na kukusanya upande mmoja kunatoa x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Hii inahamisha x upande usio sahihi. x + 6 = x² inakuwa x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Kutoa 6 kutoka pande zote mbili kunatoa −6, si +6. Mlinganyo ni x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Hii inaondoa muhula wa −x. Kulinganisha x + 6 = x² kunatoa x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kila x inakuwa nukta kwenye mstari",
      "paragraphs": [
        "Weka kila x katika mlinganyo rahisi zaidi, ambao ni mstari. Kwa x = 2, y = 2 + 3 = 5. Hiyo inatupa (2, 5). Kwa x = −1, y = −1 + 3 = 2. Hiyo inatupa (−1, 2).",
        "Oanisha kila thamani na x yake yenyewe. (2, 5) inatumia mzizi x = 2. Si (2, 2) au (−1, 5). Andika x = 2 → y = 5 na x = −1 → y = 2. Hiyo huweka kila jozi pamoja.",
        "Hakiki kila nukta katika milinganyo yote miwili ya awali. Kwa (2, 5): 5 = 2 + 3 na 5 = 2² + 1 = 5. Kwa (−1, 2): 2 = −1 + 3 na 2 = (−1)² + 1 = 2. Uhakiki huu hubaini kosa la alama au mzizi uliopotea. Nukta iliyo kwenye mstari pekee si makutano."
      ],
      "taught": {
        "paragraphs": [
          "Ingiza kila thamani ya x katika mlinganyo rahisi zaidi, ambao ni ule wa mstari, ili kupata ratibu za kila sehemu ya makutano. Kwa x = 2, y = 2 + 3 = 5 inatoa (2, 5); kwa x = −1, y = −1 + 3 = 2 inatoa (−1, 2). Weka kila x na y yake yenyewe: (2, 5) inatumia mzizi x = 2, na si (2, 2) au (−1, 5).",
          "Kagua kila nukta katika milinganyo yote miwili ya awali. Kwa (2, 5): 5 = 2 + 3 na 5 = 2² + 1; kwa (−1, 2): 2 = −1 + 3 na 2 = (−1)² + 1. Ukaguzi huu hubaini kosa la alama au mzizi uliopotea, kwa sababu nukta kwenye mstari pekee si sehemu ya makutano."
        ],
        "keyTerms": [
          "ratibu",
          "makutano",
          "ingiza"
        ],
        "question": "Tafuta nukta mbili za makutano za y = x + 3 na y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) na (−1, 2)",
            "correct": true,
            "why": "Mizizi x = 2 na x = −1 inatoa y = 5 na y = 2 kupitia y = x + 3, hivyo nukta hizo ni (2, 5) na (−1, 2)."
          },
          {
            "text": "(2, 2) na (−1, 5)",
            "correct": false,
            "why": "Thamani za y zimeunganishwa na x isiyo sahihi. y = x + 3 inatoa 5 kwa x = 2 na 2 kwa x = −1."
          },
          {
            "text": "(2, 5) na (1, 2)",
            "correct": false,
            "why": "Mzizi wa pili ni x = −1, si 1. Kuingiza x = −1 katika y = x + 3 kunatoa y = 2."
          },
          {
            "text": "(5, 2) na (2, −1)",
            "correct": false,
            "why": "Hizi zimebadilishana x na y. Mizizi ni x = 2 na x = −1, inayotoa nukta (2, 5) na (−1, 2)."
          }
        ],
        "why": "Ingiza x = 2 na x = −1 katika y = x + 3 ili kupata y = 5 na y = 2, inayotoa (2, 5) na (−1, 2).",
        "rule": "Ili kubadilisha kila mzizi wa x kuwa nukta ya makutano, ingiza mzizi huo katika mstari ili kupata ratibu-y inayolingana nayo.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\nkagua (2, 5): 2 + 3 = 5 na 2² + 1 = 5 ✓\nkagua (−1, 2): −1 + 3 = 2 na (−1)² + 1 = 2 ✓",
          "meaning": "Kila mzizi unatoa ratibu-x, na mstari unatoa y inayolingana nayo. Jozi hiyo ni jawabu tu ikiwa inakidhi milinganyo yote miwili ya awali.",
          "example": "Kutumia mstari ni rahisi kuliko kuweka mzizi wowote kwenye mraba tena. Kuandika x = −1 → y = 2 kunafanya uunganishaji kuwa wazi na kuepuka kuchanganya thamani za y."
        },
        "quickGo": {
          "prompt": "Nukta za makutano za y = x + 2 na y = x² ni zipi?",
          "choices": [
            {
              "text": "(2, 4) na (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² inatoa x² − x − 2 = 0, hivyo x = 2 au x = −1. Mstari unatoa y = 4 na y = 1."
            },
            {
              "text": "(2, 1) na (−1, 4)",
              "correct": false,
              "why": "Thamani za y zimeunganishwa na x isiyo sahihi. x = 2 inatoa y = 4 na x = −1 inatoa y = 1."
            },
            {
              "text": "(2, 4) na (1, 1)",
              "correct": false,
              "why": "Mzizi wa pili ni x = −1, si 1. Nukta hizo ni (2, 4) na (−1, 1)."
            },
            {
              "text": "(−2, 0) na (1, 3)",
              "correct": false,
              "why": "Kagua katika y = x²: (−2)² = 4, si 0, na 1² = 1, si 3. Hakuna nukta inayolala kwenye paraboli."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kibaguzi huhesabu makutano",
      "paragraphs": [
        "Mstari na mraba hukatana mara mbili, hugusana mara moja, au haukutani. Baada ya uingizwaji, kibaguzi b² − 4ac hueleza hali ipi ni halisi. Katika x² − x − 2 = 0, ni (−1)² − 4(1)(−2) = 9. Thamani chanya humaanisha mizizi miwili tofauti, hivyo nukta mbili za makutano.",
        "Kama kibaguzi ni sifuri, mraba una mzizi mmoja unaojirudia. Mstari basi hugusa mzingo katika nukta moja. Mstari huo ni tanjiti. Kwa y = 2x − 3 na y = x² − 4x + 6, unapata x² − 6x + 9 = 0. Kibaguzi ni 36 − 36 = 0. Mzizi ni x = 3, hivyo nukta pekee ni (3, 3).",
        "Kama kibaguzi ni hasi, hakuna mizizi halisi. Mstari haukutani na mzingo kamwe. Kwa y = x + 1 na y = x² + 2, unapata x² − x + 1 = 0. Kibaguzi ni 1 − 4 = −3. Mstari upo chini ya parabola ukiwa na pengo. Aljebra na picha zinakubaliana."
      ],
      "taught": {
        "paragraphs": [
          "Mstari na mchepuo wa mraba hukutana mara mbili, hugusa mara moja, au hukosa kabisa. Baada ya uingizwaji, kibaguzi b² − 4ac huonyesha hali halisi iliyopo. Kwa x² − x − 2 = 0 ni (−1)² − 4(1)(−2) = 9, chanya, kwa hiyo kuna makutano mawili tofauti.",
          "Wakati kibaguzi ni sifuri, mlinganyo wa mraba una mzizi mmoja unaojirudia na mstari ni tangenti: y = 2x − 3 na y = x² − 4x + 6 hutoa x² − 6x + 9 = 0 na kibaguzi 36 − 36 = 0 na mzizi x = 3, na kutoa ncha moja pekee (3, 3). Wakati kibaguzi ni hasi hakuna mizizi halisi: y = x + 1 na y = x² + 2 hutoa x² − x + 1 = 0 na kibaguzi 1 − 4 = −3, kwa hiyo mstari unakosa mkondo huo."
        ],
        "keyTerms": [
          "kibaguzi",
          "tangenti",
          "mzizi mmoja unaojirudia"
        ],
        "question": "Unafika katika ncha ngapi halisi za makutano kwa y = 2x − 3 na y = x² − 4x + 6?",
        "choices": [
          {
            "text": "Ncha moja ya tangenti.",
            "correct": true,
            "why": "Uingizwaji unatoa x² − 6x + 9 = 0 yenye kibaguzi 36 − 36 = 0, kwa hiyo kuna mzizi mmoja unaojirudia na ncha moja ya tangenti."
          },
          {
            "text": "Ncha mbili tofauti.",
            "correct": false,
            "why": "Kibaguzi ni 36 − 36 = 0, sio chanya. Hiyo inatoa mzizi mmoja unaojirudia na ncha moja pekee ya tangenti."
          },
          {
            "text": "Hakuna ncha halisi.",
            "correct": false,
            "why": "Kibaguzi ni 0, ambacho hutoa ncha moja ya tangenti. Hakuna ncha halisi kungehitaji kibaguzi hasi."
          },
          {
            "text": "Nyingi sana kiasi cha kutokuwa na mwisho.",
            "correct": false,
            "why": "Mstari na mchepuo haviwezi kukutana katika ncha nyingi zisizo na kikomo; hapa kibaguzi ni 0, ikitoa ncha moja."
          }
        ],
        "why": "Uingizwaji unatoa x² − 6x + 9 = 0, ambapo kibaguzi chake ni 36 − 36 = 0, kwa hiyo mstari unagusa mkondo huo katika ncha moja.",
        "rule": "Kwa mlinganyo wa mraba ulioundwa baada ya uingizwaji, kibaguzi chanya hutoa ncha mbili za makutano, sifuri hutoa ncha moja ya tangenti, na kibaguzi hasi hakitoi chochote.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → ncha mbili\nx² − 6x + 9 = 0: 36 − 36 = 0 → ncha moja ya tangenti\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → hakuna ncha halisi",
          "meaning": "Kibaguzi b² − 4ac kinakuambia ni mizizi mingapi halisi ambayo mlinganyo wa mraba ulioingizwa unao, na kwa hiyo ni makutano mangapi halisi ambayo michoro inayo, kabla hujasuluhisha.",
          "example": "Hali ya tangenti x² − 6x + 9 = (x − 3)² ina x = 3 kama mzizi unaojirudia. Mstari unatoa y = 2(3) − 3 = 3, kwa hiyo ncha hiyo pekee ni (3, 3)."
        },
        "quickGo": {
          "prompt": "Unafika katika ncha ngapi halisi za makutano kwa y = x na y = x² + 4?",
          "choices": [
            {
              "text": "Hakuna ncha halisi za makutano.",
              "correct": true,
              "why": "Uingizwaji unatoa x² − x + 4 = 0 yenye kibaguzi 1 − 16 = −15, ambacho ni hasi, kwa hiyo hakuna mizizi halisi."
            },
            {
              "text": "Ncha moja ya tangenti.",
              "correct": false,
              "why": "Ncha ya tangenti inahitaji kibaguzi 0. Hapa kibaguzi ni −15, kwa hiyo mstari unakosa mkondo huo."
            },
            {
              "text": "Ncha mbili tofauti za makutano.",
              "correct": false,
              "why": "Kibaguzi ni hasi, sio chanya, kwa hiyo hakuna makutano halisi."
            },
            {
              "text": "Ncha nyingi sana za makutano zisizo na kikomo.",
              "correct": false,
              "why": "Mstari na mchepuo ni mikondo tofauti na kibaguzi ni hasi, kwa hiyo hakuna makutano halisi."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Usipoteze mzizi kwa kugawanya",
      "paragraphs": [
        "Baadhi ya uingizwaji hutoa mlinganyo wa mraba bila namba ya kawaida. Kwa y = x na y = x², unapata x = x², kwa hiyo x² − x = 0. Tenganisha kwa vigawo (factorise): x(x − 1) = 0. Kwa hiyo x = 0 au x = 1. Nukta hizo ni (0, 0) na (1, 1).",
        "Kugawanya pande zote mbili kwa x kunaacha x = 1 pekee. Hiyo inafuta makutano katika (0, 0). Kugawanya kwa kigeu ni salama tu wakati hakiwezi kuwa sifuri. Hapa x = 0 ni moja ya majawabu. Peleka kila muhula upande mmoja na utenganishe kwa vigawo (factorise).",
        "Mzizi unaojirudia sio mzizi uliopotea. (x − 3)² = 0 ina mizizi miwili sawa, x = 3 na x = 3. Hiyo inaelezea nukta moja. Kuhesabu mizizi miwili na kutazamia nukta mbili kunachanganya hesabu na picha."
      ],
      "taught": {
        "paragraphs": [
          "Baadhi ya uingizwaji hutoa mraba usiokuwa na namba thabiti. Kwa y = x na y = x², uingizwaji unatoa x = x², kwa hiyo x² − x = 0. Kutenganisha kwa vigawo (factorise) kunatoa x(x − 1) = 0, kwa hiyo x = 0 au x = 1, ikitoa ncha (0, 0) na (1, 1).",
          "Kugawanya pande zote mbili za x = x² kwa x kunaacha x = 1 pekee na kufuta makutano katika (0, 0). Kugawanya kwa kigeu ni salama tu ikiwa hakiwezi kuwa sifuri, kwa hiyo hamishia kila muhula upande mmoja na utenganishe kwa vigawo (factorise). Mizizi inayojirudia si mzizi uliopotea: (x − 3)² = 0 ina mizizi miwili sawa, x = 3 na x = 3, ikieleza ncha moja."
        ],
        "keyTerms": [
          "tenganisha kwa vigawo (factorise)",
          "mzizi",
          "mizizi inayojirudia"
        ],
        "question": "Ni ncha ngapi zinazotatua y = x na y = x²?",
        "choices": [
          {
            "text": "Mbili: (0, 0) na (1, 1).",
            "correct": true,
            "why": "x = x² inakuwa x² − x = x(x − 1) = 0, ikitoa x = 0 au x = 1 na ncha (0, 0) na (1, 1)."
          },
          {
            "text": "Moja: (1, 1).",
            "correct": false,
            "why": "Hii inapoteza asili kwa kugawanya kwa x. Kutenganisha kwa vigawo (factorise) x² − x = x(x − 1) kunaweka x = 0 pia."
          },
          {
            "text": "Moja: (0, 0).",
            "correct": false,
            "why": "(1, 1) pia inatimiza milinganyo yote miwili. Ncha hizo mbili ni (0, 0) na (1, 1)."
          },
          {
            "text": "Hakuna.",
            "correct": false,
            "why": "Zote (0, 0) na (1, 1) zinatimiza y = x na y = x², kwa hiyo kuna masuluhisho mawili."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 inatoa x = 0 na x = 1, kwa hiyo zote (0, 0) na (1, 1) ni masuluhisho.",
        "rule": "Kamwe usigawanye pande zote mbili za mlinganyo kwa kigeu ambacho kinaweza kuwa sifuri; hamishia mihtasari yote upande mmoja na utenganishe kwa vigawo (factorise) ili kuweka kila mzizi.",
        "formula": {
          "notation": "y = x na y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → mzizi unaojirudia x = 3 → ncha moja",
          "meaning": "Kutenganisha kwa vigawo kunahifadhi kila mzizi, ikijumuisha x = 0. Kugawanya kwa x kunadhani x si sifuri na kunaweza kufuta ncha halali ya makutano.",
          "example": "Kugawanya x = x² kwa x kunatoa x = 1 pekee, ikipoteza (0, 0). Kuhamisha mihtasari ili kupata x(x − 1) = 0 kunahifadhi mizizi yote miwili."
        },
        "quickGo": {
          "prompt": "Ni ncha ngapi za makutano ambazo y = 2x na y = x² zinazo?",
          "choices": [
            {
              "text": "Mbili: (0, 0) na (2, 4).",
              "correct": true,
              "why": "2x = x² inatoa x² − 2x = x(x − 2) = 0, kwa hiyo x = 0 au x = 2 na ncha ni (0, 0) na (2, 4)."
            },
            {
              "text": "Moja: (2, 4).",
              "correct": false,
              "why": "Hii inapoteza (0, 0) kwa kugawanya kwa x. Kutenganisha kwa vigawo (factorise) x(x − 2) = 0 kunahifadhi mizizi yote miwili."
            },
            {
              "text": "Moja: (0, 0).",
              "correct": false,
              "why": "(2, 4) pia inatimiza y = 2x na y = x². Kuna ncha mbili za makutano."
            },
            {
              "text": "Hakuna.",
              "correct": false,
              "why": "(0, 0) na (2, 4) zote zinatimiza 2x = x², kwa hiyo kuna makutano mawili."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Soma jibu kama taarifa kuhusu grafu",
      "paragraphs": [
        "Kila suluhisho ni ntuo kwenye grafu zote mbili. Nukta mbili zinamaanisha mstari unakata parabola mara mbili. Nukta moja inamaanisha unagusana nayo. Hakuna nukta halisi inamaanisha mstari haugusi. Kibaguzi kinakuambia idadi kabla hujatatua.",
        "Mstari hauwezi kukata parabola mara tatu. Uingizwaji unatoa mlinganyo wa mraba, na mlinganyo wa mraba una mizizi miwili halisi kwa wingi. Huu ni hoja kutoka kwa mlinganyo, si kutoka kwa picha. Pia inaeleza kwa nini mkondo wa juu zaidi unaweza kutoa makutano zaidi.",
        "Katika swali la kimfano, ratibu zinahitaji maana. Tuseme x ni wakati na y ni urefu. X hasi inaweza kuwa nje ya hali halisi. Kataa mzizi huo na sababu. Kukataa mzizi si sawa na kupoteza mmoja. Aljebra iliupata, na muktadha uliutupa."
      ],
      "taught": {
        "paragraphs": [
          "Kila makutano ni suluhisho ambalo linakaa kwenye michoro yote miwili. Pointi mbili zinamaanisha mstari unakata parabola mara mbili, pointi moja inamaanisha ni tangenti, na hakuna pointi halisi inamaanisha mstari unakosa. Kibaguzi kinakuambia idadi kabla hujasuluhisha. Mstari hauwezi kukata parabola mara tatu: uingizwaji unatoa mlinganyo wa mraba, na mlinganyo wa mraba una mizizi miwili halisi kwa wingi.",
          "Katika swali la modeli viambatanishi (ratibu) vinahitaji maana. Ikiwa x ni wakati na y ni urefu, x hasi inaweza kuwa nje ya hali halisi; kataa mzizi huo na sababu. Kukataa mzizi sio sawa na kupoteza moja: aljebra iliupta, na muktadha uliutupa."
        ],
        "keyTerms": [
          "tangenti",
          "kibaguzi",
          "makutano"
        ],
        "question": "Mara ngapi mstari mnyoofu unaweza kukutana na parabola?",
        "choices": [
          {
            "text": "Mara mbili kwa wingi.",
            "correct": true,
            "why": "Uingizwaji unatoa mlinganyo wa mraba katika x, ambao una mizizi miwili halisi kwa wingi, kwa hiyo michoro hukutana mara mbili kwa wingi."
          },
          {
            "text": "Mara mbili hasa.",
            "correct": false,
            "why": "Mstari unaweza pia kugusa kwenye pointi moja ya tangenti au kukosa kabisa. Mbili ni upeo, sio ahadi."
          },
          {
            "text": "Mara tatu kwa wingi.",
            "correct": false,
            "why": "Uingizwaji unatoa mlinganyo wa mraba, sio mchemraba. Mlinganyo wa mraba una mizizi miwili halisi kwa wingi, kwa hiyo makutano mawili kwa wingi."
          },
          {
            "text": "Mara moja hasa.",
            "correct": false,
            "why": "Mstari unaweza kukata parabola katika pointi mbili, kugusa katika moja, au kukosa. Sio mara moja kila wakati."
          }
        ],
        "why": "Kuingiza mstari kwenye parabola kunatoa mlinganyo wa mraba na mizizi miwili halisi kwa wingi, kwa hiyo pointi mbili za makutano kwa wingi.",
        "rule": "Mstari na parabola hukutana mara mbili kwa wingi, kwa sababu uingizwaji unatoa mlinganyo wa mraba na mizizi miwili halisi kwa wingi; kibaguzi kinasema ni hali ipi inayotumika.",
        "formula": {
          "notation": "kibaguzi > 0 → mizizi 2 tofauti → mstari unakata mkondo mara mbili\nkibaguzi = 0 → mzizi 1 unaojirudia → tangenti, pointi moja\nkibaguzi < 0 → hakuna mizizi halisi → hakuna makutano halisi\nmlinganyo wa mraba una mizizi 2 halisi kwa wingi → mstari unakutana na parabola mara mbili kwa wingi",
          "meaning": "Idadi ya mizizi halisi ya mlinganyo wa mraba uliowekwa inalingana na idadi ya pointi halisi za makutano. Mzizi unaojirudia unahesabu pointi moja, sio mbili.",
          "example": "Mfano wa tangenti x² − 6x + 9 = 0 una mzizi unaojirudia x = 3 na pointi moja tu (3, 3). Katika modeli, mzizi ulioko nje ya hali unakataliwa kwa sababu, hausahauliki."
        },
        "quickGo": {
          "prompt": "Mstari y = 5 unakutana na y = x² + 1 katika pointi mbili. Mlinganyo wa mraba uliowekwa una mizizi mingapi halisi?",
          "choices": [
            {
              "text": "Mizizi miwili tofauti halisi.",
              "correct": true,
              "why": "5 = x² + 1 inatoa x² − 4 = 0, kwa hiyo x = 2 au x = −2: mizizi miwili tofauti halisi na pointi mbili."
            },
            {
              "text": "Mzizi mmoja halisi unaojirudia.",
              "correct": false,
              "why": "x² − 4 = 0 ina mizizi miwili tofauti, 2 na −2, sio mzizi unaojirudia. Mzizi mmoja unaojirudia ungekuwa tangenti."
            },
            {
              "text": "Hakuna mizizi halisi.",
              "correct": false,
              "why": "x² − 4 = 0 inasuluhishwa kuwa x = 2 au x = −2, kwa hiyo kuna mizizi miwili halisi."
            },
            {
              "text": "Mizizi mitatu halisi.",
              "correct": false,
              "why": "Mlinganyo uliowekwa x² − 4 = 0 ni wa mraba, kwa hiyo una mizizi miwili halisi kwa wingi."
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
      "body": "x, y ni ratibu (bila kipimo). Milinganyo inasema y = x + 3 na y = x² + 1 zinakutana, kwa hiyo x = 2 au x = −1; mraba unamaanisha kuzidishwa na yenyewe.",
      "notation": "y = x + 3 na y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 au x = −1",
      "caption": "Mstari ni y = x + 3 na mkunjo ni y = x² + 1. Kwa pamoja zinatoa x² − x − 2 = 0. Hizi ni (2, 5) na (−1, 2), na kila jozi inatosheleza milinganyo yote miwili."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b, c ni vizidishi (bila kipimo); kibaguzi ni b² − 4ac, ambapo b² ni mraba wa b. Kanuni inasema kibaguzi chanya kinatoa sehemu mbili, sufuri sehemu moja ya mguso, na hasi haitoi hata moja.",
      "notation": "b² − 4ac > 0: sehemu mbili   ·   b² − 4ac = 0: sehemu moja ya mguso   ·   b² − 4ac < 0: hakuna sehemu halisi",
      "caption": "Kwa y = x + 3 na y = x² + 1 mlinganyo wa mraba uliopangwa upya una kibaguzi cha 9. Thamani chanya inatoa sehemu mbili. Sufuri inatoa sehemu moja ya mguso, na thamani hasi haitoi sehemu yoyote halisi."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x ni ratibu isiyojulikana, isiyo na kitengo. Milinganyo inasema y = x na y = x² zinakutana ambapo x² − x = 0, kwa hiyo x = 0 au x = 1; mraba unamaanisha kuzidishwa na yenyewe.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 au x = 1  →  (0, 0) na (1, 1)",
      "caption": "Kwa y = x na y = x² uingizwaji unatoa x² − x = 0. Kutenganisha kwa vigawo kunatoa x(x − 1) = 0, kwa hiyo x = 0 au x = 1. Hizi ni (0, 0) na (1, 1), na kugawanya kwa x kunaondoa asili."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x ni ratibu isiyojulikana, isiyo na kitengo. Mchoro unaonyesha kwamba kuingiza mstari kwenye mlinganyo wa mraba kunatoa mlinganyo wa mraba kwa x wenye mizizi miwili halisi kwa wingi, kwa hiyo mstari na parabola vinakutana mara mbili kwa wingi.",
      "notation": "mstari kwenye mlinganyo wa mraba  →  mlinganyo wa mraba kwa x  →  mizizi miwili halisi kwa wingi  →  sehemu za makutano mbili kwa wingi",
      "caption": "Mstari kwenye mlinganyo wa mraba unatoa mlinganyo wa mraba kwa x. Una mizizi miwili halisi kwa wingi. Kwa hiyo mstari na parabola haviwezi kukutana mara tatu. Mlinganyo unaeleza mpaka, na picha inaonyesha tu."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tatua y = x + 3 na y = x² + 1.",
      "steps": [
        {
          "move": "Weka x + 3 badala ya y kwenye mkunjo: x + 3 = x² + 1.",
          "why": "Maneno yote mawili ni sawa na y, kwa hiyo ni sawa kwa kila moja. Hii inaondoa y na kuacha kisichojulikana kimoja."
        },
        {
          "move": "Kusanya kila muhula upande mmoja: x² − x − 2 = 0.",
          "why": "Mlinganyo wa mraba lazima uwe sawa na sufuri kabla ya kutenganisha kwa vigawo. Toa x na 3 pande zote mbili."
        },
        {
          "move": "Tenganisha kwa vigawo: (x − 2)(x + 1) = 0, kwa hiyo x = 2 au x = −1.",
          "why": "Zao ni sufuri tu wakati kigawo kimoja ni sufuri. Kila kigawo kinatoa x inayowezekana."
        },
        {
          "move": "Weka kila x kwenye mstari. x = 2 inatoa y = 5. x = −1 inatoa y = 2.",
          "why": "Sehemu ya makutano ni nukta, si thamani ya x. Mstari unatoa y yake kwa kazi ndogo."
        },
        {
          "move": "Angalia nukta zote mbili katika milinganyo yote miwili: (2, 5) na (−1, 2) zote zinatosheleza.",
          "why": "Uhakiki unakamata kosa la kuoanisha au kosa la alama. Milinganyo yote miwili lazima ishikilie kwa kila nukta."
        }
      ],
      "answer": "(2, 5) na (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Tatua y = 2x − 3 na y = x² − 4x + 6. Eleza kwanini kuna makutano moja tu.",
      "steps": [
        {
          "move": "Weka 2x − 3 badala ya y: 2x − 3 = x² − 4x + 6.",
          "why": "Mstari tayari upo katika umbo la y = ... Unaweza kuchukua nafasi ya y kwenye mkunjo moja kwa moja."
        },
        {
          "move": "Panga upya: x² − 6x + 9 = 0.",
          "why": "Toa 2x na ongeza 3 pande zote mbili. Kisha changanya mihula inayofanana."
        },
        {
          "move": "Tenganisha kwa vigawo: (x − 3)² = 0, kwa hiyo x = 3 ni mzizi uliorudiwa.",
          "why": "Mzizi uliorudiwa unahesabu thamani ya x mara mbili. Hauatoi sehemu mbili tofauti."
        },
        {
          "move": "Mstari unatoa y = 2(3) − 3 = 3, kwa hiyo sehemu pekee ni (3, 3).",
          "why": "Kibaguzi ni sufuri, kwa hiyo mstari unagusa mkunjo. Uhakiki ni 3 = 2(3) − 3 na 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), sehemu ya mguso yenye mzizi uliorudiwa"
    },
    {
      "id": "w3",
      "prompt": "Tatua y = x + 1 na y = x² + 2. Matokeo yanakuambia nini kuhusu michoro?",
      "steps": [
        {
          "move": "Weka: x + 1 = x² + 2.",
          "why": "Usemi wa mstari unachukua nafasi ya y kwenye mkunjo. Kisichojulikana kimoja kimebaki."
        },
        {
          "move": "Panga upya: x² − x + 1 = 0.",
          "why": "Toa x na 1 pande zote mbili, ili mlinganyo wa mraba uwe sawa na sufuri."
        },
        {
          "move": "Tafuta kibaguzi: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Kibaguzi hasi kinamaanisha hakuna mizizi halisi. Hakuna x halisi ya kuoanisha na y."
        },
        {
          "move": "Hakuna makutano halisi: kibaguzi ni −3, kwa hiyo michoro haikutani kamwe.",
          "why": "Hakuna mzizi halisi ni jibu la kijiometri. Sio kushindwa kumaliza."
        }
      ],
      "answer": "Hakuna makutano halisi; kibaguzi ni −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Thamani za x ndio jibu la mwisho, na thamani za ni za hiari.",
      "whyItFails": "Sehemu ya makutano ni nukta, na nukta ina ratibu mbili. x = 2 na x = −1 pekee zinaeleza mistari ya wima. Sio makutano ya y = x + 3 na y = x² + 1. Nukta ni (2, 5) na (−1, 2).",
      "correction": "Baada ya kila x, iweke kwenye mstari ili kupata y yake. Andika jozi pamoja. Kisha angalia jozi katika milinganyo yote miwili.",
      "contrast": {
        "wrong": "x = 2 au x = −1",
        "right": "(2, 5) na (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Mlinganyo wa mraba daima una makutano mawili na mstari.",
      "whyItFails": "Mlinganyo wa mraba unaweza kuwa na mizizi miwili, mzizi mmoja uliorudiwa, au hakuna. Chukua y = 2x − 3 na y = x² − 4x + 6. Zinatoa (x − 3)² = 0, kwa hiyo kuna sehemu moja ya mguso. Chukua y = x + 1 na y = x² + 2. Zinatoa kibaguzi hasi, kwa hiyo hakuna nukta halisi. Mbili ni upeo, sio ahadi.",
      "correction": "Tumia kibaguzi au mchoro kuhesabu makutano. Chanya inatoa mawili, sufuri inatoa moja, na hasi haitoi yoyote.",
      "contrast": {
        "wrong": "kila jozi ya mstari na mlinganyo wa mraba ina suluhu mbili",
        "right": "mbili, sehemu moja ya mguso, au hakuna, kulingana na kibaguzi"
      }
    },
    {
      "id": "m3",
      "belief": "Kugawanya pande zote mbili kwa x ni kurahisisha kusiko na madhara.",
      "whyItFails": "Kwa y = x na y = x², uingizwaji unatoa x = x². Kugawanya kwa x kunadhani x sio sufuri. Lakini x = 0 inatoa makutano (0, 0). Ugawanyaji unaondoa mzizi huo na kuacha (1, 1) tu.",
      "correction": "Hamisha kila muhula upande mmoja na utenganishe kwa vigawo: x² − x = x(x − 1) = 0. Kisha x = 0 au x = 1. Usiwahi kugawanya kwa kigeu ambacho kinaweza kuwa sufuri.",
      "contrast": {
        "wrong": "x = x², gawanya kwa x, kwa hiyo x = 1",
        "right": "x² − x = x(x − 1) = 0, kwa hiyo x = 0 au x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Thamani mbili za x zinaweza kuoanishwa na thamani mbili za y kwa utaratibu wowote.",
      "whyItFails": "Kila y ni ya x moja kupitia mstari. Kwa y = x + 3, x = 2 inatoa y = 5 na x = −1 inatoa y = 2. Kwa hiyo (2, 2) haipo kwenye mchoro wowote. Thamani za y haziwezi kubadilishana nafasi.",
      "correction": "Weka kila x kando yake. Andika mshale kutoka kwa x hiyo hadi y yake. Kisha angalia kila jozi iliyokamilika katika milinganyo yote miwili.",
      "contrast": {
        "wrong": "x = 2 au −1. Kwa hiyo nukta ni (2, 2) na (−1, 5)",
        "right": "(2, 5) na (−1, 2), kila y imetolewa na x yake yenyewe"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tatua y = x + 2 na y = x².",
      "hint": "Weka x + 2 badala ya y. Panga upya kuwa x² − x − 2 = 0, tenganisha kwa vigawo, kisha tumia mstari kwa kila y.",
      "answer": "(2, 4) na (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² inatoa x² − x − 2 = 0. Vigawo vyake ni (x − 2)(x + 1), kwa hiyo x = 2 au x = −1. Mstari unatoa y = 4 na y = 1. Nukta zote mbili zinatosheleza y = x².",
        "incorrect": "Hamisha kila muhula upande mmoja: x² − x − 2 = 0. Vigawo ni (x − 2)(x + 1). Kisha weka kila x kwenye mstari ili kupata y yake."
      }
    },
    {
      "id": "p2",
      "prompt": "Tatua y = 2x na y = x² + 1. Kuna makutano mangapi?",
      "hint": "Weka 2x badala ya y. Panga upya kuwa x² − 2x + 1 = 0 na utambue mraba kamili.",
      "answer": "Makutano moja katika (1, 2), kwa sababu (x − 1)² = 0 ina mzizi uliorudiwa.",
      "feedback": {
        "correct": "2x = x² + 1 inatoa x² − 2x + 1 = 0. Huo ni (x − 1)², kwa hiyo x = 1 na y = 2. Kibaguzi ni sufuri, kwa hiyo mstari unagusa katika nukta moja.",
        "incorrect": "Mlinganyo wa mraba ni x² − 2x + 1 = 0, ambayo ni (x − 1)². Mzizi uliorudiwa unatoa nukta moja, sio mbili: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Tatua y = x + 4 na y = x² + 2.",
      "hint": "Weka x + 4 badala ya y. Panga upya, kisha tenganisha kwa vigawo mlinganyo wa mraba unaopata.",
      "answer": "(2, 6) na (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 inatoa x² − x − 2 = 0, kwa hiyo x = 2 au x = −1. Mstari unatoa y = 6 na y = 3. Jozi zote mbili zinatosheleza mkunjo.",
        "incorrect": "Kusanya upande mmoja: x² − x − 2 = 0. Vigawo ni (x − 2)(x + 1). Weka kila x kwenye y = x + 4 ili kupata y yake."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tatua y = x + 6 na y = x².",
      "modelAnswer": "(3, 9) na (−2, 4)",
      "marking": [
        "Inachukua x + 6 badala ya y na kupanga upya kuwa x² − x − 6 = 0.",
        "Inatenganisha kwa vigawo kuwa (x − 3)(x + 2) = 0 na kupata x = 3 au x = −2.",
        "Inatumia mstari kupata y = 9 na y = 4, na kuhakiki pointi zote mbili kwenye mchirizo."
      ],
      "check": {
        "accepted": [
          "(3, 9) na (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anatatua y = 2x − 1 na y = x² − 2x + 3 na kupata (x − 2)² = 0. Eleza hii inamwambia nini kuhusu grafu hizo. Taja pointi ya makutano. Sema kwa nini “mzizi mmoja tu” haimaanishi jibu limepotea.",
      "modelAnswer": "Mlinganyo (x − 2)² = 0 una mzizi unaojirudia katika x = 2, kwa hiyo kibaguzi wake ni sifuri na mstari unagusa paraboli. Mstari unatoa y = 2(2) − 1 = 3, kwa hiyo makutano ni (2, 3). Mlinganyo wa mraba una mizizi miwili sawa, x = 2 na x = 2, ambayo inaelezea pointi hiyo hiyo; hakuna pointi ya pili tofauti, kwa hiyo hakuna kilichopotea. Kibaguzi chanya kingetoa thamani mbili tofauti za x na pointi mbili, wakati kibaguzi hasi kingetoa hakuna pointi halisi.",
      "marking": [
        "Inatafsiri mzizi unaojirudia kama hali ya kugusa au kibaguzi-sifuri.",
        "Inapata pointi (2, 3) kwa kuingiza x = 2 kwenye mstari.",
        "Inaeleza kuwa mizizi miwili sawa inaambatana, kwa hiyo pointi moja ndiyo jibu kamili.",
        "Inalinganisha hii na hali za kibaguzi chanya na hasi."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Mwanafunzi anapata x = 1 na x = 4 kwa y = x + 1 na y = x² − 4x + 5, kisha anaandika majibu kama (1, 1) na (4, 4). Sahihisha jozi hizo na ueleze kosa hilo.",
      "modelAnswer": "(1, 2) na (4, 5). Thamani za y lazima zitokane na kuingiza kila x katika mstari ule ule: 1 + 1 = 2 na 4 + 1 = 5. Mwanafunzi alitumia kila x kama y yake mwenyewe, ambayo si kanuni ya mstari huo.",
      "marking": [
        "Inasahihisha pointi zote mbili kuwa (1, 2) na (4, 5).",
        "Inaeleza kuwa ratibu ya y hupatikana kutoka kwa mstari kwa x hiyo, si kunakiliwa kutoka kwa x."
      ],
      "check": {
        "accepted": [
          "(1, 2) na (4, 5). Thamani za y lazima zitokane na kuingiza kila x katika mstari ule ule: 1 + 1 = 2 na 4 + 1 = 5. Mwanafunzi alitumia kila x kama y yake mwenyewe, ambayo si kanuni ya mstari huo.",
          "(1, 2) na (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Mapato ya karakana ndogo kutokana na kuuza vitu n ni R = 12n − n² kwa pauni, na gharama zake ni C = 2n + 9 kwa pauni. Tafuta thamani za n za kutoleta hasara wala faida (break-even) kwa kutatua R = C. Eleza maana ya majibu hayo mawili. Taja mahali ambapo karakana hiyo inapata faida.",
      "whyItTransfers": "Mwanafunzi lazima atambue kuwa kutoleta hasara wala faida kunamaanisha usemi wa aljebra mbili ni sawa, kuingiza mmoja katika mwingine, kutatua mlinganyo wa mraba katika muktadha, na kisha kutafsiri mizizi yote miwili badala ya kuikubali kiotomatiki. Muda wa faida unahitaji kusoma alama ya mlinganyo wa mraba kati ya mizizi yake, ambayo ni swali tofauti na kutafuta mizizi. Muktadha pia unafanya hali ya makutano mawili kuwa na maana: pointi moja ya kutoleta hasara wala faida ingekuwa ya kugusa (tangent), na kutokuwepo kwa pointi halisi kungeashiria kuwa karakana haijawahi kufidia gharama zake.",
      "answer": "Weka 12n − n² = 2n + 9. Kupanga upya kunatoa n² − 10n + 9 = 0, kwa hiyo (n − 1)(n − 9) = 0 na n = 1 au n = 9. Katika n = 1, R = 11 na C = 11; katika n = 9, R = 27 na C = 27. Karakana haileti hasara wala faida katika kitu 1 na katika vitu 9. Kati yao, kwa 1 < n < 9, mapato ni makubwa kuliko gharama, kwa hiyo inapata faida; nje ya muda huo inapata hasara. Mizizi yote miwili inakubalika kwa sababu idadi kamili ya vitu inaweza kuwa 1 au 9.",
      "marking": [
        "Inaweka semio za mapato na gharama kuwa sawa na kupanga upya kuwa n² − 10n + 9 = 0.",
        "Inatenganisha kwa vigawo au kutatua mlinganyo wa mraba ili kupata n = 1 na n = 9.",
        "Inahakiki thamani zote mbili za kutoleta hasara wala faida katika R na C.",
        "Inaeleza kuwa faida hutokea kati ya mizizi, siyo juu yake, na inataja 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tatua y = x na y = x².",
      "answer": "x = x² inatoa x² − x = x(x − 1) = 0, kwa hiyo x = 0 au x = 1. Pointi hizo ni (0, 0) na (1, 1). Kugawanya kwa x kungepoteza asili (origin).",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Bila kutatua, kuna makutano mangapi halisi ya y = x + 5 na y = x² + 1? Eleza kwa kutumia kibaguzi.",
      "answer": "Uingizwaji unatoa x² − x − 4 = 0. Kibaguzi wake ni 1 + 16 = 17, ambayo ni chanya, kwa hiyo kuna makutano mawili halisi tofauti.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Eleza kwa nini mstari na mlinganyo wa mraba haviwezi kuwa na pointi tatu za makutano.",
      "answer": "Kuingiza mstari ndani ya mlinganyo wa mraba kunazalisha mlinganyo wa mraba wenye kigeu kimoja kisichojulikana. Mlinganyo wa mraba una mizizi halisi isiyozidi miwili, na kila makutano hutoa mmoja wa mizizi hiyo, kwa hiyo kunaweza kuwa na pointi za makutano zisizozidi mbili.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kuingiza mstari kwenye mlinganyo wa mraba na kupanga upya kuwa mlinganyo wa mraba katika x?",
    "Je, unaweza kupata mizizi yote miwili ya mlinganyo wa mraba unaotokana na hilo bila kupoteza mmoja?",
    "Je, unaweza kugeuza kila thamani ya x kuwa jozi yake ya ratibu kwa kutumia mstari?",
    "Je, unaweza kuhakiki kila pointi ya makutano katika milinganyo yote miwili ya asili?",
    "Je, unaweza kutumia kibaguzi kuamua kama kuna makutano mawili, moja, au hakuna?",
    "Je, unaweza kutafsiri makutano na mizizi iliyokataliwa katika muktadha wa grafu au mfano?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kila mlinganyo unasomwa kama sentensi tofauti, uingizwaji unatangazwa kama “badilisha y na x jumlisha tatu”, na kila makutano unasomwa kama jozi ya ratibu yenye thamani zake mbili zilizotajwa."
    },
    {
      "need": "dyslexia",
      "alternative": "Upangaji upya umewekwa operesheni moja kwa kila mstari, huku operesheni ikitajwa kati ya mistari, kwa hiyo kukusanya vipengele na kutenganisha kwa vigawo hakujafichwa ndani ya kizuizi kikubwa cha alama."
    },
    {
      "need": "colour-vision",
      "alternative": "Mstari na mchirizo katika grafu vinatofautishwa na milinganyo yao na lebo pamoja na rangi, na idadi ya makutano imetajwa kwenye maandishi kando ya mchoro."
    },
    {
      "need": "motor",
      "alternative": "Majibu yote yanachapwa. Hakuna kuburuza mstari, kubofya makutano au kuendesha grafu kunakohitajika."
    },
    {
      "need": "cognitive",
      "alternative": "Hali tatu zinawasilishwa kama muundo unaojirudia: ingiza, panga upya, bainisha, tatua, oanisha, hakiki. Hatua sita zile zile zinatumika katika kila mfano uliotatuliwa."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessment and the workshop break-even transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations with one linear and one quadratic equation.",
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

export const SWAHILI_TITLE = "Mlinganyo wa pande mbili (simultaneous) wenye mraba";
