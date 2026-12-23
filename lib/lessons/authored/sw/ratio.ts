import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, uwiano, uwiano wa kima na viwango vya mabadiliko: notisi ya uwiano, kurahisisha na uwiano sawa, kugawanya kiasi katika uwiano uliotolewa, na uwiano katika muktadha",
    "level": "Key Stage 3 hadi GCSE Foundation",
    "note": "Upeo uliotajwa dhidi ya maudhui ya somo yaliyochapishwa. Somo linatofautisha sehemu-kwa-sehemu na sehemu-kwa-yote, na linachukulia uwiano kama kulinganisha badala ya sehemu (fractions). Hakuna maandishi ya maelekezo au vitabu vya kiada yanayozalishwa upya."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Fasiri uwiano kama kulinganisha sehemu, na sema ni kiasi gani ni nzima (yote) wakati sehemu hizo zimejumuishwa.",
      "evidence": "Kwa uwiano wa 3 : 2 mwanafunzi anabainisha sehemu tatu za aina moja na mbili za nyingine, anasema kuwa kuna sehemu tano kwa ujumla, na anaandika hisa mbili kama 3/5 na 2/5 ya yote badala ya 3/2 na 2/3."
    },
    {
      "statement": "Rahisisha uwiano na tengeneza uwiano sawa kwa kuzidisha au kugawanya kila sehemu kwa namba ileile isiyo sifuri.",
      "evidence": "Mwanafunzi anarahisisha 18 : 24 kuwa 3 : 4 kwa kugawanya sehemu zote mbili kwa 6, na anaeleza kwa nini kuongeza 1 kwa sehemu zote mbili za 3 : 2 kunaleta 4 : 3, ambayo si sawa."
    },
    {
      "statement": "Gawanya kiasi katika uwiano uliotolewa, ikiwemo uwiano ambao sehemu zake zina vipimo tofauti, na uhakikishe kuwa hisa hizo zinaunda upya kiasi kizima.",
      "evidence": "Mwanafunzi anagawanya £84 katika uwiano wa 5 : 2 kama £60 na £24, na anabadilisha 1.5 m : 50 cm kuwa 150 : 50 kabla ya kuirahisisha kuwa 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Darasa lina wasichana 12 na wavulana 18. Ni sehemu gani ya darasa ni wasichana?",
        "answer": "12/30, ambayo inarahisishwa kuwa 2/5. Kishina (denominator) ni darasa zima, 12 + 18 = 30, si idadi ya wavulana.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Rahisisha 15/20 na useme uligawanya sehemu zote mbili kwa namba gani.",
        "answer": "3/4, baada ya kugawanya namba ya juu (numerator) na namba ya chini (denominator) kwa 5. Thamani haibadiliki kwa sababu sehemu zote mbili zilijumlishwa kwa namba ileile.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "84 ukigawanywa kwa 7 ni nini?",
        "answer": "12. Kugawanya katika uwiano kunagawa kiasi kwa jumla ya namba za sehemu, kwa hivyo mgawanyo huu unadhaniwa. Ikiwa haujaimarika, tumia somo la mgawanyo ili kujenga upya mbinu ya thamani ya mahali kabla ya kuendelea.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "5 ikizidishwa kwa 12 ni nini?",
        "answer": "60. Kila hisa ni thamani ya sehemu moja iliyozidishwa kwa idadi ya sehemu zake. Ikiwa haujaimarika, gawanya 12 katika 10 na 2 kisha uzidishe kila sehemu kwa 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Chupa ya maji ya juisi inasema sehemu moja ya juisi kwa sehemu nne za maji. Ukisoma hivyo kama juisi ya robo moja, je, kinywaji hicho kitakuwa na nguvu zaidi au dhaifu kuliko ilivyokusudiwa?",
    "why": "Uwiano unalinganisha sehemu moja na sehemu nyingine, wakati sehemu (fraction) inalinganisha sehemu moja na nzima (yote). Kujumlisha sehemu hizo kwanza kunaonyesha nzima, na kielelezo hichohicho kinarahisisha, kinagawanya na kubadilisha vipimo."
  },
  "explanation": [
    {
      "heading": "Uwiano hulinganisha sehemu na sehemu",
      "paragraphs": [
        "Uwiano huweka kiasi viwili kando kwa kando, kama vile 3 : 2. Hukuambia kuwa kuna sehemu tatu za aina moja. Kuna sehemu mbili za aina nyingine. Koloni linamaanisha tu kwamba kiasi hicho kinalinganishwa. Halimaanishi kugawanya, na halimaanishi sehemu (fractions). Uwiano huhesabu ni sehemu ngapi za kila aina zilizopo. Haujawahi kueleza ukubwa wa sehemu moja. Kwa hivyo 3 : 2, 6 : 4 na 30 : 20 zote hurejelea mchanganyiko mmoja. Kila toleo lina muundo uleule wa tatu kwa mbili. Chupa ya maji ya matunda inaweza kusema sehemu moja ya juisi kwa sehemu nne za maji. Huo ni uwiano, na si robo ya juisi. Juisi inashiriki kinywaji hicho na sehemu nne za maji.",
        "Unapotaka sehemu ya jumla, jumuisha sehemu hizo kwanza. Mchanganyiko wa 3 : 2 una sehemu tano kwa jumla. Kiasi cha kwanza ni 3/5 ya mchanganyiko huo. Cha pili ni 2/5 yake. Kuandika 3/2 hulinganisha sehemu moja na sehemu nyingine. Hiyo si sehemu ya jumla. Weka kila sehemu juu ya idadi ya jumla ya sehemu. Sehemu hizo mbili (fractions) lazima zijumlishe kuwa moja, kwa sababu zote pamoja hufanya jumla. Hakiki: 3/5 + 2/5 = 5/5 = 1. Jumuisha sehemu za kila uwiano kabla ya kuandika sehemu (fraction). Hatua hii ndipo makosa mengi ya uwiano huanzia. Wanafunzi mara nyingi huweka sehemu moja juu ya sehemu nyingine. Kutumia jumla isiyo sahihi hubadilisha kila sehemu inayofuata."
      ],
      "taught": {
        "paragraphs": [
          "Uwiano huweka kiasi viwili kando kwa kando, kama vile 3 : 2. Hii inamaanisha sehemu tatu za aina moja na sehemu mbili za aina nyingine. Alama ya koloni inalinganisha kiasi hizo; haimaanishi kugawanya wala haimaanishi sehemu ya sehemu (fractions). Hivyo 3 : 2, 6 : 4 na 30 : 20 vyote vinataja mchanganyiko uleule.",
          "Ili kuandika sehemu ya yote, jumlisha sehemu hizo kwanza. Mchanganyiko wa 3 : 2 una sehemu tano kwa jumla, kwa hiyo kiasi cha kwanza ni 3/5 ya yote na cha pili ni 2/5. Kuandika 3/2 kunalinganisha sehemu moja na sehemu nyingine, siyo na yote. Sehemu hizo mbili lazima zijumlishe hadi 1."
        ],
        "keyTerms": [
          "uwiano",
          "sehemu",
          "yote"
        ],
        "question": "Kinywaji kimechanganywa kwa uwiano wa 1 : 4 (juisi : maji). Ni sehemu gani ya kinywaji hicho ni juisi?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "Uwiano una 1 + 4 = 5 sehemu kwa jumla, kwa hivyo juisi ni 1 ya sehemu hizo 5: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Hii inalinganisha juisi na maji pekee. Kinywaji chote kinajumuisha sehemu zote mbili, na kufanya juisi kuwa 1/5."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Hii ni sehemu ya maji. Juisi ni sehemu 1 kati ya 5, kwa hivyo 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Kiasi viwili viko katika uwiano wa 1 : 4, siyo sawa. Juisi ni 1/5 ya kinywaji."
          }
        ],
        "why": "Jumlisha sehemu: 1 + 4 = 5. Juisi ni sehemu moja kati ya tano, kwa hivyo sehemu yake ni 1/5.",
        "rule": "Uwiano unalinganisha sehemu na sehemu, kwa hivyo jumlisha sehemu ili kupata yote kabla ya kuandika sehemu kama sehemu ya sehemu (fraction).",
        "formula": {
          "notation": "1 : 4 juisi : maji\nsehemu = 1 + 4 = 5\nsehemu ya juisi = 1/5\nsehemu ya maji = 4/5\nhakiki: 1/5 + 4/5 = 1",
          "meaning": "Uwiano huhesabu sehemu, kwa hivyo yote ni jumla ya sehemu hizo. Kila sehemu ni idadi ya sehemu zake juu ya jumla ya idadi ya sehemu zote.",
          "example": "Mchanganyiko wa 3 : 2 una sehemu tano, kwa hivyo sehemu zake ni 3/5 na 2/5, siyo 3/2 na 2/3. Sehemu hizo za sehemu (fractions) hujumlisha hadi 1."
        },
        "quickGo": {
          "prompt": "Mchanganyiko wa rangi unatumia nyekundu na nyeupe katika uwiano wa 3 : 5. Ni sehemu gani ya mchanganyiko huo ni nyekundu?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "Mchanganyiko una 3 + 5 = 8 sehemu, na 3 kati yao ni nyekundu, kwa hivyo nyekundu ni 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Hii inalinganisha nyekundu na nyeupe pekee. Mchanganyiko wote una sehemu 8, kwa hivyo nyekundu ni 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Hii ni sehemu ya nyeupe. Nyekundu ni 3 ya sehemu 8, kwa hivyo 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Hii inalinganisha nyeupe na nyekundu na ni zaidi ya yote moja. Nyekundu ni 3/8 ya mchanganyiko."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Uwiano sawa hutengenezwa kwa kuzidisha kila sehemu",
      "paragraphs": [
        "Zidisha kila sehemu kwa namba ile ile na ulinganifu utabaki vilevile. Tukianzia na 3 : 2, kuzidisha sehemu zote mbili kwa nne kunatupa 12 : 8. Kundi hili ni kubwa zaidi, lakini mchanganyiko ni ule ule. Ili kurahisisha uwiano, gawanya kila sehemu kwa kigawanyo cha pamoja. Chukua 18 : 24. Sehemu zote mbili zinaweza kugawanywa kwa 6, kwa hivyo umbo rahisi zaidi ni 3 : 4. Vilevile, 6 : 9 hupungua hadi 2 : 3 baada ya kugawanya kwa 3. Uwiano katika umbo lake rahisi zaidi hauna namba nzima inayoweza kugawanya kila sehemu. Kanuni hii inachukulia kuwa kila sehemu inabadilishwa kwa kigawanyo kile kile. Kubadilisha ukubwa wa sehemu zote mbili hakuubadilishi ulinganifu.",
        "Kuongeza kiasi kile kile kwa kila sehemu siyo kubadilisha uwiano. Kutoka 3 : 2, kuongeza moja kwa sehemu zote mbili kunatupa 4 : 3. Huu ni mchanganyiko tofauti. Sehemu tatu dhidi ya mbili siyo sawa na nne dhidi ya tatu. Mapishi yaliyoongezwa mara mbili kwa kuongeza kikombe kimoja kwa kila kiungo yangekuwa na ladha mbaya. Ni kuzidisha au kugawanya kila sehemu kwa namba moja tu ndiko kunakohifadhi ulinganifu. Kutoa kiasi kile kile pia hakufai, kwa sababu hiyo hiyo. Chukua 6 : 4. Toa 2 kutoka kwa kila sehemu. Hiyo inatoa 4 : 2, ambayo ni 2 : 1. Sehemu imebadilika, kwa hivyo uwiano umebadilika."
      ],
      "taught": {
        "paragraphs": [
          "Kuzidisha kila sehemu ya uwiano kwa namba ileile hudumisha ulinganifu. Tukianza na 3 : 2, tukizidisha sehemu zote mbili kwa 4 tunapata 12 : 8: kiasi ni kikubwa zaidi lakini mchanganyiko ni uleule. Ili kurahisisha uwiano, gawanya kila sehemu kwa kigawanyo cha pamoja, kama vile 18 : 24 ikigawanywa kwa 6 inatoa 3 : 4. Uwiano katika hali yake rahisi zaidi hauna namba nzima kubwa kuliko 1 inayoweza kugawanya kila sehemu.",
          "Kuongeza au kutoa kiasi kile kile kutoka kwa kila sehemu hakudumishi uwiano. Kutoka 3 : 2, kuongeza 1 kwenye sehemu zote mbili kunatoa 4 : 3, mchanganyiko tofauti; kutoka 6 : 4, kutoa 2 kutoka kila moja kunatoa 4 : 2 = 2 : 1, pia ni tofauti. Kuzidisha au kugawanya kila sehemu kwa namba ileile isiyo sifuri pekee ndiko kunakoleta uwiano sawia."
        ],
        "keyTerms": [
          "uwiano sawia",
          "rahisisha",
          "hali rahisi zaidi"
        ],
        "question": "Ni uwiano upi ulio sawia na 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Kuzidisha 3 na 2 kwa 4 kunatoa 12 : 8, ambayo ni ulinganifu uleule wa 3 kwa 2."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Hii inaongeza 1 kwa kila sehemu. Kuongeza kunabadilisha ulinganifu; 3 : 2 ikiongezwa mara 4 ni 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Hii inafanya mraba wa kila sehemu. Kufanya mraba siyo kurekebisha kwa kipimo kilekile: 3 : 2 inakuwa 9 : 6 ikizidishwa kwa 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Hii inaongeza 3 kwa kila sehemu. Kuzidisha au kugawanya kila sehemu pekee ndiko kunakodumisha uwiano kuwa sawia."
          }
        ],
        "why": "Kuzidisha sehemu zote mbili za 3 : 2 kwa 4 kunatoa 12 : 8, kwa hivyo ulinganifu unabaki uleule.",
        "rule": "Kuzidisha au kugawanya kila sehemu ya uwiano kwa namba ileile isiyo sifuri kunaleta uwiano sawia, lakini kuongeza au kutoa kiasi kile kile kunauharibu.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 ongeza 1 kwa kila sehemu = 4 : 3   (mchanganyiko tofauti)\n6 : 4 toa 2 = 4 : 2 = 2 : 1   (mchanganyiko tofauti)",
          "meaning": "Kurekebisha kila sehemu kwa kipimo kilekile hudumisha ulinganifu uleule. Kuongeza au kutoa kunabadilisha ukubwa wa kulinganisha, kwa hivyo mchanganyiko unabadilika.",
          "example": "18 : 24 inarahisika kuwa 3 : 4 kwa kugawanya sehemu zote mbili kwa 6. Hali rahisi zaidi haina kigawanyo cha namba nzima kilichobaki."
        },
        "quickGo": {
          "prompt": "Ni ipi hali rahisi zaidi ya 24 : 36?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Gawanya sehemu zote mbili kwa kigawanyo chao kikubwa zaidi cha pamoja, 12: 24 ÷ 12 = 2 na 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Sehemu zote mbili bado zinagawanyika kwa 2, kwa hivyo hii siyo hali rahisi zaidi. Kugawanya kwa 12 kunatoa 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Hii inabadilisha mpangilio wa ulinganifu. 24 : 36 inarahisika kuwa 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Sehemu zote mbili bado zinagawanyika kwa 6, kwa hivyo hii siyo hali rahisi zaidi. Kugawanya kwa 12 kunatoa 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kugawanya kiasi kunamaanisha kutoa thamani kwa kila sehemu",
      "paragraphs": [
        "Ili kugawanya kiasi, kwanza jumlisha sehemu za uwiano. Kwa 3 : 5, jumla ni sehemu nane. Gawanya kiasi hicho kwa nane ili kupata sehemu moja. Kisha zidisha kwa hesabu ya kila sehemu. Sasa gawanya £80 katika 3 : 5. Sehemu moja ni £80 ÷ 8 = £10. Mgao wa kwanza ni 3 × £10 = £30. Wa pili ni 5 × £10 = £50. Hakiki: £30 + £50 = £80. Uhakiki ni muhimu, kwa sababu unagundua hesabu ya sehemu iliyokuwa si sahihi. Ikiwa migao haijarudisha kiasi cha awali, angalia tena jumla ya sehemu.",
        "Mfano wa pau unaonyesha hoja hiyo hiyo kwa kutumia visanduku. Chora visanduku nane sawa, vitatu kwa mgao wa kwanza na vitano kwa wa pili. Tia alama kwenye kisanduku kimoja na thamani yake. Ikiwa ungegawanya kwa tatu au tano badala ya nane, visanduku vingebaki. Idadi ya visanduku daima ni jumla ya sehemu. Badilisha vipimo kabla ya kugawanya au kulinganisha. Meta moja na nusu ni sentimita 150. Kwa hivyo 1.5 m : 50 cm inakuwa 150 : 50. Hiyo inarahisishwa kuwa 3 : 1. Kuacha meta dhidi ya sentimita kungekuwa kulinganisha vitu visivyofanana. Njia hii inadhani kila sehemu ina thamani sawa."
      ],
      "taught": {
        "paragraphs": [
          "Ili kugawanya kiasi katika uwiano, jumlisha sehemu ili kupata jumla ya sehemu, gawanya kiasi hicho kwa jumla hiyo ili kupata thamani ya sehemu moja, kisha zidisha kwa idadi ya kila sehemu. Kwa uwiano wa 3 : 5, jumla ni sehemu 8; kugawanya £80 kunatoa sehemu moja yenye thamani ya £10, basi £30 na £50. Hakikisha kuwa gawio lako linajumlisha hadi £80.",
          "Mfano wa upau (bar model) unaonyesha mantiki hiyo hiyo kwa kutumia visanduku sawa, visanduku vya jumla vilivyochorwa na kivuli kwa kila gawio. Badilisha vipimo kabla ya kulinganisha au kugawanya: 1.5 m : 50 cm inakuwa 150 cm : 50 cm, na kutoa 150 : 50 = 3 : 1. Kuacha mita dhidi ya sentimita kunalinganisha vipimo visivyooana. Njia hii inadhani kuwa kila sehemu ina thamani sawa ya kipimo."
        ],
        "keyTerms": [
          "gawanya",
          "mfano wa upau",
          "kipimo"
        ],
        "question": "Gawanya £80 katika uwiano wa 3 : 5. Gawio ni nini?",
        "choices": [
          {
            "text": "£30 na £50",
            "correct": true,
            "why": "Kuna sehemu 3 + 5 = 8, kwa hivyo sehemu moja ni £80 ÷ 8 = £10. Gawio ni 3 × £10 = £30 na 5 × £10 = £50."
          },
          {
            "text": "£50 na £30",
            "correct": false,
            "why": "Hii imepindua gawio. Sehemu 3 zinakuja kwanza: £30, kisha sehemu 5: £50."
          },
          {
            "text": "£3 na £5",
            "correct": false,
            "why": "Hizi ni idadi ya sehemu, sio thamani za pesa. Sehemu moja ni £10, ikitoa £30 na £50."
          },
          {
            "text": "£15 na £25",
            "correct": false,
            "why": "Hizi zinatumia thamani ya sehemu ya £5. Sehemu nane zinagawanya £80, kwa hivyo sehemu moja ni £10."
          }
        ],
        "why": "Kuna sehemu 8 kwa jumla, kwa hivyo sehemu moja ni £80 ÷ 8 = £10, ikitoa sehemu 3 = £30 na sehemu 5 = £50.",
        "rule": "Ili kugawanya kiasi, jumlisha sehemu, gawanya kiasi kwa jumla ya sehemu, kisha zidisha kwa kila gawio.",
        "formula": {
          "notation": "£80 katika 3 : 5\nsehemu = 3 + 5 = 8\nsehemu moja = £80 ÷ 8 = £10\ngawio = 3 × £10 = £30 na 5 × £10 = £50\nhakiki: £30 + £50 = £80\n1.5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "Kiasi kinagawanywa kwa usawa kati ya jumla ya sehemu. Kila gawio linajengwa kutokana na idadi ya sehemu zake.",
          "example": "Mfano wa upau wenye visanduku nane vinavyolingana unaonyesha visanduku vitatu kwa £30 na vitano kwa £50. Kila kisanduku kina thamani ya £10."
        },
        "quickGo": {
          "prompt": "Gawanya 45 katika uwiano wa 4 : 5.",
          "choices": [
            {
              "text": "20 na 25",
              "correct": true,
              "why": "Kuna sehemu 4 + 5 = 9, kwa hivyo sehemu moja ni 45 ÷ 9 = 5. Gawio ni 4 × 5 = 20 na 5 × 5 = 25."
            },
            {
              "text": "25 na 20",
              "correct": false,
              "why": "Hii imepindua gawio. Sehemu 4 zinakuja kwanza: 20, kisha sehemu 5: 25."
            },
            {
              "text": "4 na 5",
              "correct": false,
              "why": "Hizi ni idadi ya sehemu, sio gawio. Sehemu moja ina thamani ya 5, ikitoa 20 na 25."
            },
            {
              "text": "22 na 23",
              "correct": false,
              "why": "Hii inagawa 45 karibu kwa usawa na kupuuza uwiano wa 4 : 5. Sehemu moja ni 5, ikitoa 20 na 25."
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
      "body": "Uwiano wa 3 : 2 unalinganisha sehemu tatu na sehemu mbili, na kufanya jumla ya sehemu tano sawa. Vishirika hivyo ni 3/5 na 2/5 ya nzima, si 3/2 au 2/3.",
      "notation": "3 : 2   →   Sehemu 3 kwa sehemu 2   →   3 + 2 = 5 sehemu kwa jumla   →   3/5 na 2/5 ya nzima",
      "caption": "Uwiano wa 3 : 2 una sehemu tano kwa jumla. Shirika la kwanza ni sehemu tatu kati ya zile tano. Shirika la pili ni sehemu mbili. Sehemu ndogo za nzima ni 3/5 na 2/5. Siyo 3/2 na 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Upau umegawanywa katika visanduku vitano sawa: visanduku vitatu vilivyotiwa kivuli kwa ajili ya 3 na visanduku viwili wazi kwa ajili ya 2. Mchoro unaonyesha uwiano wa 3 : 2 kama sehemu tatu na sehemu mbili za nzima moja.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   sehemu tano sawa",
      "caption": "Upau una visanduku vitano kwa sababu 3 + 2 = 5. Visanduku vitatu vilivyotiwa kivuli ni sehemu tatu ya tano ya upau. Visanduku viwili wazi ni sehemu mbili ya tano. Visanduku vitatu pekee vitakuwa makosa, kwa sababu shirika la pili linahitaji viwili.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "Sehemu 3",
              "units": 3,
              "shade": true
            },
            {
              "label": "Sehemu 2",
              "units": 2
            }
          ],
          "totalLabel": "sehemu 5 sawa"
        },
        "caption": "Upau umegawanywa katika visanduku vitano sawa: vitatu vilivyotiwa kivuli na viwili wazi. Nzima ni sehemu tano. Shirika lililotiwa kivuli ni 3/5. Shirika wazi ni 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Hesabu inaonyesha 1.5 m : 50 cm zikibadilishwa kuwa kitengo kimoja: 150 cm : 50 cm, kisha 150 : 50, ambacho kinarahisishwa kuwa 3 : 1.",
      "notation": "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Mita moja na nusu ni sentimita 150. Ulinganisho ni 150 kwa 50. Hilo linarahisishwa kuwa 3 : 1. Kuandika 1.5 : 50 kunalinganisha mita na sentimita. Hiyo inatoa uwiano usio na maana."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rahisisha 18 : 24 na uandike kila shirika kama sehemu ya nzima.",
      "steps": [
        {
          "move": "Tafuta namba inayogawanya sehemu zote mbili. Sita inagawanya 18 na 24, kwa hiyo gawanya zote mbili kwa 6.",
          "why": "Kugawanya kila sehemu kwa namba ileile kunafanya ulinganisho ubaki vilevile. Sehemu hizo zinapangwa katika makundi makubwa zaidi. Mchanganyiko haubadiliki."
        },
        {
          "move": "Uwiano uliorahisishwa ni 3 : 4. Jumlisha sehemu ili kupata nzima: 3 + 4 = 7.",
          "why": "Nzima ni jumla ya sehemu hizo. Uwiano uliorahisishwa una sehemu saba sawa kwa jumla. Kuunganisha vishirika viwili kunafanya viwe nzima moja."
        },
        {
          "move": "Shirika la kwanza ni 3 kati ya sehemu 7. La pili ni 4 kati ya 7. Sehemu ndogo ni 3/7 na 4/7. Hakikisha kuwa 3/7 + 4/7 = 1.",
          "why": "Sehemu ndogo ya nzima hutumia jumla kama denominator yake. Vishirika viwili lazima viongeze ili kufanya moja. Kwa pamoja ndiyo nzima. Kwa hiyo 3 : 4 inamaanisha 3/7 na 4/7, si 3/4 na 4/3."
        }
      ],
      "answer": "3 : 4; vishirika ni 3/7 na 4/7 ya nzima"
    },
    {
      "id": "w2",
      "prompt": "Gawanya £84 kwa uwiano wa 5 : 2.",
      "steps": [
        {
          "move": "Jumlisha sehemu: 5 + 2 = 7 sehemu sawa kwa jumla.",
          "why": "Uwiano unasema kila shirika linapata sehemu ngapi. Husemi sehemu moja ina thamani gani. Kujumlisha sehemu kunatoa idadi ya visanduku sawa."
        },
        {
          "move": "Gawanya £84 kwa 7 ili kupata thamani ya sehemu moja. 84 ÷ 7 = £12.",
          "why": "Sehemu saba sawa hufanya £84. Kwa hiyo sehemu moja ni £84 iliyogawanywa kwa saba. Kila shirika linajengwa kutokana na thamani hii ya kitengo."
        },
        {
          "move": "Zidisha kila sehemu ya uwiano kwa £12. 5 × 12 = £60 na 2 × 12 = £24. Hakikisha £60 + £24 = £84.",
          "why": "Shirika la kwanza linapata tano ya sehemu saba. La pili linapata mbili. Kwa hiyo vishirika ni mara tano na mbili ya thamani ya kitengo. Uhakiki unaonyesha vishirika vinaunda tena £84 bila chochote kupotea."
        }
      ],
      "answer": "£60 na £24"
    },
    {
      "id": "w3",
      "prompt": "Andika uwiano 1.5 m : 50 cm katika umbo lake rahisi zaidi.",
      "steps": [
        {
          "move": "Badilisha kiasi zote mbili kuwa kitengo kimoja. 1.5 m ni 150 cm, kwa hiyo uwiano unakuwa 150 cm : 50 cm.",
          "why": "Uwiano unalinganisha kiasi za aina ileile. Mita na sentimita ni vitengo vya ukubwa tofauti. Kubadilisha kwanza kunaweka namba zote mbili katika kitengo kimoja. Hivyo ndivyo ulinganisho unavyohitaji."
        },
        {
          "move": "Ondoa kitengo cha kawaida. Gawanya sehemu zote mbili kwa 50. 150 ÷ 50 = 3 na 50 ÷ 50 = 1.",
          "why": "Kiasi zote mbili sasa ziko katika sentimita. Kitengo cha kawaida kinaweza kuachwa nje ya uwiano. Kugawanya namba zote mbili kwa kigawanyo kileile kunarahisisha ulinganisho."
        },
        {
          "move": "Umbo rahisi zaidi ni 3 : 1. Urefu wa kwanza ni mara tatu ya wa pili.",
          "why": "Uwiano uliorahisishwa unasema 150 cm ni mara tatu ya 50 cm. 3 na 1 ni ulinganisho. Siyo vipimo asilia. Hakikisha: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Uwiano wa 3 : 2 unamaanisha shirika la kwanza ni 3/2 ya nzima.",
      "whyItFails": "Sehemu ndogo 3/2 inalinganisha sehemu ya kwanza na ya pili. Hailinganishi sehemu na nzima. Nzima inashikilia vishirika vyote viwili, kwa hiyo ina 3 + 2 = 5 sehemu. Shirika la kwanza ni 3/5. La pili ni 2/5. Shirika la 3/2 lingekuwa zaidi ya nzima moja. Kiungo cha pili hakingeona nafasi.",
      "correction": "Jumlisha sehemu kwanza ili kupata nzima. Kisha weka kila sehemu juu ya jumla hiyo. Kwa 3 : 2 vishirika ni 3/5 na 2/5. Sehemu hizo mbili ndogo huongeza hadi 1.",
      "contrast": {
        "wrong": "3 : 2 inamaanisha 3/2 ya mchanganyiko ni kiungo cha kwanza",
        "right": "3 : 2 inagawanya mchanganyiko katika sehemu tano. Ya kwanza ni 3/5 na ya pili ni 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Kujumlisha kiasi kileile kwa sehemu zote mbili kunafanya uwiano uwe sawa.",
      "whyItFails": "Kujumlisha kunabadilisha ukubwa wa sehemu. Hakuzipimi pamoja. Kutoka 3 : 2, kujumlisha moja kunatoa 4 : 3. Nne dhidi ya tatu ni ulinganisho tofauti na tatu dhidi ya mbili. Shirika la kwanza linakua kutoka sehemu tatu ya tano hadi nne ya saba. Kuzidisha au kugawanya kila sehemu pekee ndiko kunakofanya ulinganisho ubaki vilevile.",
      "correction": "Pima kwa kuzidisha au kugawanya, si kwa kujumlisha. Zidisha sehemu zote mbili kwa kigezo kileile kwa ajili ya kundi kubwa zaidi. Gawanya zote mbili kwa kigawanyo cha kawaida ili kurahisisha. Kujumlisha namba kunabadilisha uwiano.",
      "contrast": {
        "wrong": "Kujumlisha 1 kwa sehemu zote mbili kunafanya mchanganyiko uwe vilevile. 3 : 2 inakuwa 4 : 3",
        "right": "Kuzidisha sehemu zote mbili kwa 2 kunatoa 6 : 4, ambayo bado ni tatu kwa mbili"
      }
    },
    {
      "id": "m3",
      "belief": "Uwiano unaweza kurahisishwa bila kubadilisha vitengo tofauti kwanza.",
      "whyItFails": "Uwiano unalinganisha kiasi katika kitengo kileile pekee. Uwiano 1.5 m : 50 cm si 1.5 : 50. Namba ya kwanza inahesabu mita. Ya pili inahesabu sentimita. Kuzigawanya kunalinganisha mita na sentimita. Jibu linatoka mara mia moja dogo sana.",
      "correction": "Badilisha kiasi zote mbili kuwa kitengo cha kawaida kabla ya kurahisisha. 1.5 m inakuwa 150 cm. Kwa hiyo uwiano ni 150 : 50, ambao unarahisishwa kuwa 3 : 1.",
      "contrast": {
        "wrong": "1.5 m : 50 cm inarahisishwa kuwa 1.5 : 50",
        "right": "1.5 m : 50 cm ni 150 cm : 50 cm. Hiyo inarahisishwa kuwa 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rahisisha uwiano 24 : 36.",
      "hint": "Tafuta namba kubwa zaidi inayogawanya sehemu zote mbili. Zote mbili ni vizidisho vya kumi na mbili. Gawanya kila sehemu kwa kumi na mbili.",
      "answer": "2 : 3. Sehemu zote mbili zinagawanyika kwa 12. 24 ÷ 12 = 2 na 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Sehemu zote mbili zilijumlishwa kwa kigezo kileile. Ulinganisho haujabadilika. Uwiano uko katika umbo lake rahisi zaidi.",
        "incorrect": "Kigawanyo kikubwa zaidi cha kawaida ni 12. 24 iliyogawanywa kwa 12 ni 2 na 36 iliyogawanywa kwa 12 ni 3. Kwa hiyo umbo rahisi zaidi ni 2 : 3. Kugawanya sehemu moja pekee kungebadilisha ulinganisho."
      }
    },
    {
      "id": "p2",
      "prompt": "Gawanya 45 kwa uwiano wa 4 : 5.",
      "hint": "Jumlisha sehemu kwanza. Sehemu nne pamoja na sehemu tano hufanya sehemu tisa sawa. Sehemu moja ni 45 iliyogawanywa kwa tisa.",
      "answer": "20 na 25. 4 + 5 = 9, kwa hiyo sehemu moja ni 45 ÷ 9 = 5. Kisha 4 × 5 = 20 na 5 × 5 = 25",
      "feedback": {
        "correct": "Sehemu zili jumlishwa ili kupata nzima. Sehemu moja ilithaminiwa. Vishirika vyote vilikaguliwa dhidi ya 45.",
        "incorrect": "Kuna sehemu tisa sawa, kwa hiyo sehemu moja ni 5. Vishirika ni sehemu nne na sehemu tano: 20 na 25. Kugawanya 45 kwa nne au tano kungetumia shirika kama nzima."
      }
    },
    {
      "id": "p3",
      "prompt": "Unga na sukari vinachanganywa kwa uwiano wa 5 : 2. Kichocheo kinatumia 300 g ya unga. Ni kiasi gani cha sukari kinahitajika? Ni nini jumla ya masi?",
      "hint": "Sehemu tano za unga ni 300 g. Tafuta masi ya sehemu moja kwanza. Kisha tumia sehemu mbili kwa ajili ya sukari.",
      "answer": "120 g ya sukari, na 420 g kwa jumla. Sehemu moja ni 300 ÷ 5 = 60 g. Kwa hiyo sukari ni 2 × 60 = 120 g. Jumla ni 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Ulithamini sehemu moja kutoka kwa unga. Uliitumia kwa ajili ya sukari na jumla. Uwiano uliwekwa vilevile kila wakati.",
        "incorrect": "Sehemu tano za unga ni 300 g, kwa hiyo sehemu moja ni 60 g. Sukari ni sehemu mbili, 120 g. Jumla ni 300 + 120 = 420 g. Kugawanya 300 kwa 2 kungegeuza uwiano."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Rahisisha uwiano wa 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Gawanya sehemu zote mbili kwa kigawanyi kimoja, hapa ni 15.",
        "Toa uwiano katika hali yake rahisi zaidi kama 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anasema kuwa 3 : 2 inamaanisha sehemu ya kwanza ni 3/2 ya kitu chote. Eleza kosa liko wapi. Andika sehemu hizo mbili kama visehemu vya kitu chote.",
      "modelAnswer": "Uwiano wa 3 : 2 unalinganisha sehemu ya kwanza na sehemu ya pili, siyo na kitu chote. Kitu chote kina sehemu zote mbili, kwa hivyo kina sehemu 3 + 2 = 5 zilizo sawa. Sehemu ya kwanza ni 3/5 ya kitu chote na ya pili ni 2/5. Kisehemu cha 3/2 kinalinganisha sehemu ya kwanza na sehemu ya pili, na ni kikubwa kuliko kitu chote kwa sababu sehemu ya kwanza ni kubwa kuliko ya pili; hakiwezi kuwa sehemu ya kitu chote wakati sehemu ya pili pia inatakiwa kutoshea ndani yake. Uhakiki ni kwamba 3/5 + 2/5 = 1, kwa hivyo sehemu hizo mbili zinajumuisha mchanganyiko mzima.",
      "marking": [
        "Anabainisha kuwa uwiano unalinganisha sehemu na sehemu, wakati kisehemu cha kitu chote kinalinganisha sehemu na jumla.",
        "Anajumlisha sehemu ili kupata jumla ya sehemu tano.",
        "Anatoa 3/5 na 2/5 na kuhakikisha kuwa jumla yake ni moja."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Gawa 72 katika uwiano wa 5 : 4.",
      "modelAnswer": "40 na 32",
      "marking": [
        "Anajumlisha sehemu ili kupata sehemu tisa zilizo sawa na kugawanya 72 kwa 9.",
        "Anazidisha 5 na 4 kwa thamani ya sehemu moja, 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds",
          "40 na 32",
          "40 na 32 pauni",
          "40, 32",
          "40 : 32",
          "40: 32"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Rahisisha uwiano wa 1.5 m : 50 cm. Eleza kwa nini vipimo lazima vibadilishwe kabla ya uwiano kurahisishwa.",
      "modelAnswer": "1.5 m ni 150 cm, kwa hivyo uwiano ni 150 cm : 50 cm. Vipimo sasa ni sawa, kwa hivyo sehemu zote mbili zinaweza kugawanywa kwa 50 kupata 3 : 1. Bila kubadilisha, 1.5 : 50 ingekuwa ikilinganisha mita na sentimita, na namba hizo mbili zingekuwa zikihesabu vipimo vya saizi tofauti; uwiano huo haungeelezea ulinganisho uleule.",
      "marking": [
        "Anabadilisha 1.5 m kuwa 150 cm.",
        "Anarahisisha 150 : 50 kuwa 3 : 1.",
        "Anaeleza kuwa uwiano unalinganisha hesabu za kipimo kimoja, kwa hivyo vipimo lazima vilingane kwanza."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Mchanganyiko wa rangi unatumia rangi ya buluu na nyeupe katika uwiano wa 2 : 5. Mpambaji ana lita 1.2 za buluu na lita 4 za nyeupe. Ikiwa rangi yote ya buluu itatumika, ni kiasi gani cha nyeupe kinahitajika na ni kiasi gani kitasalia? Ikiwa rangi yote nyeupe itatumika badala yake, ni kiasi gani cha buluu kinahitajika? Ni rangi ipi inayozuia mchanganyiko?",
      "modelAnswer": "Kwa kila lita 2 za buluu, mchanganyiko unahitaji lita 5 za nyeupe, kwa hivyo lita 1.2 za buluu zinahitaji 1.2 × 5/2 = lita 3 za nyeupe. Hiyo inaacha 4 − 3 = lita 1 ya nyeupe. Kutumia lita zote 4 za nyeupe kungehitaji 4 × 2/5 = lita 1.6 za buluu, ambayo ni lita 0.4 zaidi ya kile ambacho mpambaji anacho. Kwa hivyo, rangi ya buluu ndiyo inayozuia mchanganyiko: akiba ya nyeupe inatosha kabisa kwa rangi yote ya buluu, lakini buluu haitoshi kwa rangi yote nyeupe.",
      "marking": [
        "Anapima uwiano kutoka sehemu 2 za buluu hadi lita 1.2, siyo kwa kuongeza kiasi kilekile pande zote mbili.",
        "Anapata lita 3 za nyeupe zinazohitajika na lita 1 inayobaki.",
        "Anapata lita 1.6 za buluu zinazohitajika kwa rangi yote nyeupe na anaitambua buluu kama inayozuia."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Mchanganyiko wa zege unatumia saruji na mchanga katika uwiano wa 1 : 4 kwa uzito. Mjenzi ana kilo 150 za saruji na kilo 750 za mchanga. Ikiwa mjenzi atatumia kilo zote 150 za saruji, ni kiasi gani cha mchanga kinahitajika, ni kiasi gani cha mchanga kinabaki, na nini kingehitajika ili kutumia kilo zote 750 za mchanga badala yake?",
      "whyItTransfers": "Mwanafunzi lazima achague jumla kutoka kwenye akiba halisi badala ya kugawanya jumla ambayo imeshatolewa. Uwiano haujabadilika, lakini swali linauliza ni kiambato kipi kinachozuia mchanganyiko, kwa hivyo hesabu lazima iambatane na maamuzi. Hilo ni zoezi tofauti na kugawanya kiasi kilichotajwa, ingawa linatumia sehemu zilezile.",
      "answer": "Kwa kilo 150 za saruji, uwiano wa 1 : 4 unahitaji 4 × 150 = kilo 600 za mchanga, kwa hivyo 750 − 600 = kilo 150 za mchanga zinasalia. Ili kutumia kilo zote 750 za mchanga katika uwiano uleule, saruji inayohitajika ni 750 ÷ 4 = kilo 187.5, ambayo ni kilo 37.5 zaidi ya kile ambacho mjenzi anacho. Kwa hivyo, saruji ndiyo kiambato kinachozuia; kutumia mchanga wote kungehitaji saruji zaidi, siyo uwiano tofauti.",
      "marking": [
        "Anatumia uwiano kukokotoa kilo 600 za mchanga kwa kilo 150 za saruji.",
        "Anatoa ili kupata kilo 150 za mchanga zilizobaki.",
        "Anagawanya 750 kwa 4 ili kupata kilo 187.5 za saruji na anasema kuwa mjenzi amepungukiwa na kilo 37.5.",
        "Anaeleza kuwa uwiano unabaki 1 : 4; ni kiasi kinachopatikana pekee ndicho kinachoamua ni kiambato kipi kinachozuia mchanganyiko."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Rahisisha 16 : 24.",
      "answer": "2 : 3, kwa sababu sehemu zote mbili zinagawanyika kwa 8. Ulinganisho haujabadilika; sehemu zimepangwa tu katika vipimo vikubwa zaidi.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Gawa 35 katika uwiano wa 2 : 5.",
      "answer": "10 na 25. Kuna sehemu saba, sehemu moja ni 5, na migawo ni 2 × 5 na 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Uwiano ni 4 : 5 na jumla ni 63. Migawo hiyo miwili ni ipi?",
      "answer": "28 na 35. Kuna sehemu tisa, 63 ÷ 9 = 7, na 4 × 7 = 28 wakati 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kueleza uwiano kama ulinganisho wa sehemu na kupata jumla?",
    "Je, unaweza kuandika kila sehemu kama kisehemu cha kitu chote?",
    "Je, unaweza kurahisisha uwiano na kutengeneza uwiano sawa kwa kuongeza au kupunguza?",
    "Je, unaweza kugawanya kiasi katika uwiano uliotolewa na kuhakiki migawo?",
    "Je, unaweza kubadilisha vipimo kabla ya kurahisisha uwiano kama 1.5 m : 50 cm?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kila uwiano unasomwa kama maneno — tatu kwa mbili — na mfano wa bapa unaelezwa kama visanduku vitatu vilivyotiwa kivuli kati ya visanduku vitano vilivyo sawa, kwa hivyo alama ya koloni siyo kidokezo pekee."
    },
    {
      "need": "dyslexia",
      "alternative": "Sehemu zimeorodheshwa kwenye mistari tofauti kabla ya alama ya uwiano kuonekana, na kila mfano wa ugawaji unarudia hatua zilezile tatu: jumlisha sehemu, thamini sehemu moja, zidisha kila mgawo."
    },
    {
      "need": "motor",
      "alternative": "Majibu yote yanachapwa kama namba au misemo mifupi; hakuna kuburuta au kupaka rangi kunakohitajika ili kuonyesha mbinu ya uwiano."
    },
    {
      "need": "colour-vision",
      "alternative": "Mfano wa bapa unakiandika kila kundi na idadi ya sehemu zake na mgawo wake, kwa hivyo makundi hayo mawili hayategemei tofauti ya rangi."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice, assessments and the concrete-mix transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for ratio, proportion and rates of change.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Timu ya mtaala ya OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const SWAHILI_TITLE = "Uwiano";
