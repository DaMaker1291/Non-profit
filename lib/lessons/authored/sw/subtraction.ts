import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, namba: kutoa na mbinu za maandishi",
    "level": "Hatua muhimu 2 hadi Hatua muhimu 3",
    "note": "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Toa namba nzima moja kutoka nyingine kwa kutumia njia ya maandishi, ukibadilisha kumi wakati safu haiwezi kupunguzwa.",
      "evidence": "Mwanafunzi anapata jibu la 63 kutoa 28 kama 35 na anaonyesha kumi iliyobadilishwa katika safu ya mamoja, badala ya kugeuza tarakimu ili kuepuka badilisho."
    },
    {
      "statement": "Sema kile ambacho toa hutoa, na chagua kati ya kuondoa na kutafuta tofauti.",
      "evidence": "Mwanafunzi anajibu swali la 'ngapi zimebaki' na swali la 'kuna tofauti gani' kwa hesabu ileile, na anasema ni kusoma gani swali lililouliza."
    },
    {
      "statement": "Kagua toa kwa kujumlisha jibu nyuma, na kwa kukadiria kwanza.",
      "evidence": "Mwanafunzi anakagua 300 kutoa 47 kama 253 kwa kujumlisha 253 na 47, na anakataa jibu kubwa kuliko namba ya kuanzia."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Katika 63, 6 ina thamani gani na 3 ina thamani gani?",
        "answer": "6 ina thamani ya sitini na 3 ina thamani ya tatu, kwa sababu ya safu zao.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Ukivunja kumi moja kuwa mamoja, umetengeneza mamoja mangapi?",
        "answer": "Mamoja kumi, kwa sababu kumi moja ni mamoja kumi yaliyoandikwa katika alama moja.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "35 jumlisha 28 ni ngapi?",
        "answer": "63. Ukaguzi mwishoni mwa toa hujumlisha jibu nyuma, kwa hivyo ukweli huu lazima upatikane. Ikiwa haupatikani, jumlisha makumi na mamoja kando na vitu vya kuhesabia au jumla ya maandishi, kisha rudi kwenye toa.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Kopo lina marumaru 63: 40 nyekundu na 23 buluu. Swali moja linauliza ni marumaru ngapi si za buluu. Lingine linauliza ni marumaru ngapi nyekundu zaidi kuliko za buluu. Maswali yote yanatumia toa, lakini kile unachokianzia na maana ya jibu ni tofauti.",
    "why": "Toa hupindua jumlisha, kwa hivyo kujumlisha jibu nyuma hukagua kazi. Njia ya maandishi ni njia ya safu na hatua moja mpya: wakati safu haiwezi kupoteza tarakimu yake, badilisha moja kutoka safu inayofuata kwa mamoja kumi. Kutaja kiasi mbili kwanza hukuambia ni kusoma gani kwa hesabu unayohitaji."
  },
  "explanation": [
    {
      "heading": "Maswali mawili, hesabu moja",
      "paragraphs": [
        "Toa hujibu aina mbili za maswali, na zote hutumia alama ileile ya kutoa. La kwanza linauliza nini kinabaki baada ya sehemu kuondolewa. Kutoka kwenye mfuko wa vibao 63, ukichukua 23 nje zinabaki 40. La pili linauliza pengo kati ya kiasi mbili. Alama nyekundu 40 na buluu 23. Pengo ni alama 17. Katika swali la kwanza namba ya kuanzia ni 63, nzima. Katika la pili namba ya kuanzia ni 40, sehemu kubwa. Amua swali lipi linaulizwa kabla ya kuchagua namba. Maneno karibu na namba kwa kawaida husema ni lipi.",
        "Mifano mingine miwili inaonyesha kusoma huko kuko kuko. Basi linabeba watu 52 na 19 wanashuka kituoni. Hiyo ni 52 − 19 = 33 watu bado ndani. Sam ameokoa paundi 52 na Tom ameokoa paundi 19. Hiyo ni 52 − 19 = 33 paundi zaidi. Namba na jibu vinafanana, lakini swali linatofautiana. Swali la wangapi-wamebaki huondoa sehemu kutoka nzima. Swali la wangapi-zaidi hupima umbali kando ya mstari. Kutaja kiasi mbili kwanza huizuia kusoma kwa pili isikosekane."
      ],
      "taught": {
        "paragraphs": [
          "Toa hujibu maswali mawili kwa alama ileile ya kutoa. Swali la kuondoa huanza na nzima na kuondoa sehemu: watu 52 kwenye basi, 19 wanashuka, na 52 − 19 = 33 wanabaki. Swali la tofauti hulinganisha kiasi mbili na kupata pengo: paundi 52 zilizookolewa dhidi ya paundi 19 zilizookolewa ni 52 − 19 = 33 paundi zaidi.",
          "Namba zinaweza kuwa sawa wakati maana inabadilika. Katika swali la kuondoa namba ya kuanzia ni nzima. Katika swali la tofauti namba ya kuanzia ni sehemu kubwa. Soma maneno karibu na namba na taja kile kinachoondolewa au kulinganishwa kabla ya kuhesabu."
        ],
        "keyTerms": [
          "toa",
          "tofauti",
          "nzima"
        ],
        "question": "Basi linabeba watu 52 na 19 wanashuka. Hesabu ipi inapata wangapi wamebaki?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Kuanza na nzima 52 na kuondoa 19 kunaacha watu 33 kwenye basi."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Kujumlisha kungeongeza idadi ya watu. 19 walishuka, kwa hivyo lazima waondolewe."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Hii hutoa nzima kutoka sehemu na hutoa namba hasi. Nzima 52 huja kwanza."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "Kugawanya hushiriki au kupanga kiasi. Swali hili huondoa sehemu kutoka nzima."
          }
        ],
        "why": "Swali la kuondoa hutoa sehemu kutoka nzima; swali la pengo hutoa kiasi kidogo kutoka kubwa.",
        "rule": "Toa hupata kinachobaki baada ya sehemu kuondolewa au tofauti kati ya kiasi mbili, na maneno hukuambia lipi linahitajika.",
        "formula": {
          "notation": "toa: 52 − 19 = 33 zimebaki\ntofauti: 52 − 19 = 33 zaidi\n52 watu kwenye basi, 19 wanashuka\nSam ana £19, Tom ana £52: £33 pengo",
          "meaning": "Toa moja hutumika kwa kusoma zote mbili. Katika kusoma kwa kuondoa nzima huja kwanza; katika kusoma kwa tofauti kiasi kubwa huja kwanza.",
          "example": "Tom ameokoa £52 na Sam £19. Pengo ni £52 − £19 = £33, kwa hivyo Tom ana £33 zaidi."
        },
        "quickGo": {
          "prompt": "Kopo lina marumaru 63, 23 kati yake ni buluu. Hesabu ipi inatoa ni ngapi si za buluu?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "Nzima ni 63 na sehemu ya buluu ni 23, kwa hivyo sehemu ambayo si ya buluu ni 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Hii hutoa nzima kutoka sehemu. Nzima 63 lazima ije kwanza."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Kujumlisha kunatoa jumla kubwa kuliko kopo. Marumaru zisizo za buluu ni sehemu iliyobaki, kwa hivyo toa."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Hii inauliza ni vikundi vingapi vya 23 vinafaa katika 63, si ni marumaru ngapi zimebaki."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kubadilisha ni kinyume cha kubeba",
      "paragraphs": [
        "Kwa namba kubwa, panga tarakimu kwenye safu kwa thamani ya mahali. Anza na safu ya mamoja upande wa kulia. Katika 63 − 28, tarakimu ya mamoja ni 3 na lazima ipoteze 8. Huwezi kuchukua mamoja 8 kutoka mamoja 3. Badilisha kumi moja kutoka safu ya makumi kwa mamoja kumi. Safu ya makumi inashuka kutoka 6 hadi 5. Safu ya mamoja inapanda kutoka 3 hadi 13. Sasa toa: 13 − 8 = 5. Kisha 5 − 2 = 3 makumi. Kwa hivyo 63 − 28 = 35. Kagua kwa kujumlisha nyuma: 35 + 28 = 63.",
        "Badilisho hubadilisha fomu ya namba, si saizi yake. Kumi moja na mamoja kumi yana thamani ya kiasi kimoja. Kwa hivyo makumi 6 na mamoja 3 yanafanana na makumi 5 na mamoja 13. 1 ndogo iliyoandikwa kando ya safu ya mamoja huashiria badilisho. Inaonyesha msomaji anayefuata mamoja ya ziada yalitoka wapi. Njia ya safu hudhani kila tarakimu inakaa kwenye safu yake ya thamani ya mahali. Pia hudhani kila safu hubeba baada tu ya kupita tisa. Wakati safu ya makumi ni sifuri, angalia mahali pengine kushoto. Katika 300 − 47 hakuna makumi ya kubadilishana. Badili mia moja kuwa makumi kumi, kisha kumi moja kuwa mamoja kumi. Safu ya mia inashikilia 2 na makumi yanashikilia 9. Kisha 10 − 7 = 3 katika mamoja. Makumi hutoa 9 − 4 = 5. Kwa hivyo 300 − 47 = 253.",
        "Desimali hutumia safu zileile, na sehemu kumi na sehemu mia zimeongezwa kulia. Ipe namba zote idadi ileile ya maeneo kwanza. Andika 4.2 kama 4.20 kabla ya kutoa 1.65. Safu ya sehemu mia inashikilia 0 na lazima ipoteze 5. Badilisha sehemu kumi moja kwa sehemu mia kumi. Safu ya sehemu kumi inashuka kutoka 2 hadi 1. Sehemu mia zinakuwa 10. Kisha safu ya sehemu kumi inashikilia 1 na lazima ipoteze 6. Badilisha kitengo kimoja kwa sehemu kumi kumi. Mamoja yanashuka kutoka 4 hadi 3. Sehemu kumi zinakuwa 11. Kwa hivyo 10 − 5 = 5. Kisha 11 − 6 = 5. Na 3 − 1 = 2. Kwa hivyo 4.20 − 1.65 = 2.55. Panga alama za desimali na jibu linahifadhi mahali pake."
      ],
      "taught": {
        "paragraphs": [
          "Andika namba kubwa kwenye safu kwa thamani ya mahali na anza na mamoja. Katika 63 − 28 safu ya mamoja haiwezi kuchukua 8 kutoka 3. Badilisha kumi moja kutoka safu ya makumi kwa mamoja kumi. Safu ya makumi inashuka kutoka 6 hadi 5 na safu ya mamoja inapanda kutoka 3 hadi 13. Sasa 13 − 8 = 5 mamoja na 5 − 2 = 3 makumi, ikitoa 35.",
          "Badilisho huweka thamani sawa kwa sababu kumi moja ni mamoja kumi. Ni kinyume cha hatua ya kubeba inayotumika katika jumlisha. Wakati safu ni sifuri, angalia mahali pengine kushoto: katika 300 − 47, badili mia moja kuwa makumi kumi, kisha kumi moja kuwa mamoja kumi, ikitoa 253. Desimali hutumia safu zileile baada ya kupanga alama za desimali, kwa hivyo 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "badilisha",
          "kinyume",
          "safu"
        ],
        "question": "Katika 63 − 28, kwa nini lazima ubadilishe kabla ya kutoa?",
        "choices": [
          {
            "text": "Safu ya mamoja haiwezi kuchukua 8 kutoka 3",
            "correct": true,
            "why": "Kumi moja inabadilishwa kwa mamoja kumi, kwa hivyo mamoja yanakuwa 13 na 13 − 8 inaweza kufanywa."
          },
          {
            "text": "Kwa sababu tarakimu ya makumi ni kubwa",
            "correct": false,
            "why": "Makumi yako sawa. Tatizo liko kwenye safu ya mamoja, ambapo 3 ni chini ya 8."
          },
          {
            "text": "Kufanya jibu kuwa kubwa",
            "correct": false,
            "why": "Badilisho halibadilishi thamani ya 63. Inabadilisha tu fomu ya maandishi kuwa makumi 5 na mamoja 13."
          },
          {
            "text": "Kwa sababu toa daima huanza na tarakimu kubwa",
            "correct": false,
            "why": "Kuchukua tarakimu ndogo kutoka kubwa hutoa jibu lisilo sahihi. Badilisha kutoka safu inayofuata badala yake."
          }
        ],
        "why": "Wakati tarakimu ya juu ni ndogo, badilisha kitengo kimoja kutoka safu iliyo kushoto kwa kumi katika safu ya sasa.",
        "rule": "Wakati safu haiwezi kutolewa, badilisha moja kutoka safu inayofuata kushoto kwa kumi ya safu ya sasa.",
        "formula": {
          "notation": "63 − 28:\nmakumi 6 mamoja 3 = makumi 5 mamoja 13\n13 − 8 = 5 mamoja\n5 − 2 = 3 makumi\n63 − 28 = 35\nkagua: 35 + 28 = 63",
          "meaning": "Kumi moja inakuwa mamoja kumi, kwa hivyo kiasi kinakaa 63 wakati safu ya mamoja ina kutosha kutoa kutoka.",
          "example": "Kwa 300 − 47, badilisha mia moja kwa makumi kumi, kisha kumi moja kwa mamoja kumi: 10 − 7 = 3 mamoja na 9 − 4 = 5 makumi, ikitoa 253."
        },
        "quickGo": {
          "prompt": "Hesabu 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Badilisha kumi moja: makumi 4 na mamoja 12. Kisha 12 − 7 = 5 mamoja na 4 − 3 = 1 kumi, ikitoa 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Hii ilichukua tarakimu ndogo kutoka kubwa katika kila safu: 7 − 2 = 5 na 5 − 3 = 2. Toa katika mpangilio mwingine baada ya kubadilisha."
            },
            {
              "text": "115",
              "correct": false,
              "why": "Badilisho hubadilisha 52 kuwa makumi 4 na mamoja 12, si kuwa 115. Kisha 12 − 7 = 5 na 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Kagua mamoja: 12 − 7 = 5, si 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Jibu linaweza kukaguliwa, kwa sababu operesheni ina kinyume",
      "paragraphs": [
        "Mstari wa namba hugeuza toa kuwa kuruka. Kwa 40 − 23, anza saa 23 na ruka hadi 40. Ruka 7 kufika 30, kisha 10 zaidi kufika 40. Rukio mbili hufanya 17, pengo. Kuhesabu juu hudhani namba zote mbili zinakaa kwenye mstari uleile wa namba. Hufanya kazi kwa mapengo na kwa chenji kutoka kwa ununuzi. Duka huchukua paundi 23 kutoka noti ya paundi 40. Hesabu juu kutoka 23 hadi 40 na urudishe paundi 17.",
        "Toa ni kinyume cha jumlisha. Kujumlisha jibu nyuma lazima kutue kwenye mwanzo. Ikiwa 300 − 47 = 253, basi 253 + 47 = 300. Ukaguzi unaokosa mwanzo unaonyesha kuteleza katika safu moja. Kadirio hutoa wavu wa pili wa usalama. Kadiria kwanza: 300 − 50 = 250. Jibu karibu na 250 lina saizi sahihi. Jibu kubwa kuliko mwanzo haliwezi kuwa sahihi. Hiyo ni kweli wakati kiasi chanya kinapoondolewa. Kuchukua zaidi ya unachoanza nacho hutoa jibu hasi. Kwa mfano, 12 − 20 = −8. Hiyo inaruhusiwa, na inamaanisha nzima ilikuwa ndogo mno. Soma swali tena kabla ya kulikubali. Kagua alama kwa uangalifu kama tarakimu."
      ],
      "taught": {
        "paragraphs": [
          "Toa ni kinyume cha jumlisha. Jumlisha jibu nyuma kwa namba iliyoondolewa na lazima urudi kwenye mwanzo. Ikiwa 300 − 47 = 253, basi 253 + 47 = 300, kwa hivyo hesabu inakaguliwa. Mstari wa namba unaonyesha kitu kileile kama kuhesabu juu kutoka kiasi kidogo hadi kikubwa.",
          "Kadirio hutoa ukaguzi wa pili wa saizi. Kwa 300 − 47, kadiria hadi 300 − 50 = 250, kwa hivyo jibu karibu na 250 linawezekana. Wakati kiasi chanya kinatolewa kutoka mwanzo chanya, jibu lazima liwe dogo kuliko mwanzo. Kuchukua zaidi ya unavyo hutoa matokeo hasi, kama 12 − 20 = −8, ambayo inaruhusiwa na inamaanisha nzima ilikuwa ndogo mno."
        ],
        "keyTerms": [
          "kinyume",
          "kadiria",
          "hasi"
        ],
        "question": "Jumlisha ipi inakagua 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Kujumlisha kiasi kilichoondolewa nyuma kwa jibu kunarudisha mwanzo, kwa hivyo toa ni sahihi."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Hii hujumlisha 47 kwa mwanzo badala ya kwa jibu. Haikagui toa."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Hii hutoa 47 tena badala ya kuijumlisha nyuma. 253 − 47 ni 206, si 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Wala operesheni wala namba hazijapangwa kurudisha mwanzo."
          }
        ],
        "why": "Kujumlisha kiasi kilichoondolewa kwa jibu lazima kurudishe namba ya kuanzia.",
        "rule": "Jumlisha jibu nyuma kwa kiasi kilichoondolewa ili kukagua toa, na tumia kadirio kukataa jibu la saizi mbaya.",
        "formula": {
          "notation": "300 − 47 = 253\nkagua: 253 + 47 = 300\nkadiria: 300 − 50 = 250\n4.20 − 1.65 = 2.55\nkagua: 2.55 + 1.65 = 4.20",
          "meaning": "Operesheni kinyume inarudisha mwanzo. Kukadiria kwa namba karibu hukagua kuwa jibu ni saizi sahihi.",
          "example": "Jibu juu ya 300 kwa 300 − 47 haliwezi kuwa sahihi, kwa sababu kiasi chanya kiliondolewa. Kadirio 250 linaelekeza kwa jibu karibu na 253."
        },
        "quickGo": {
          "prompt": "Jumlisha ipi inathibitisha kuwa 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Kujumlisha kiasi kilichoondolewa 46 kwa jibu 35 kunarudisha mwanzo 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Hii hujumlisha jibu kwa mwanzo. Ukaguzi lazima ujumlishe jibu kwa kiasi kilichoondolewa."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Kutoa jibu hakutengui toa. Jumlisha jibu nyuma badala yake."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Hii hujumlisha namba mbili za asili. Haitumii jibu kukagua toa."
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
      "body": "Toa ya maandishi hubadilisha kumi moja kwa mamoja kumi, kwa hivyo 63 inakuwa makumi tano na mamoja kumi na tatu. Equation inaonyesha mamoja kumi na tatu kutoa nane inabaki tano, na makumi tano kutoa mbili inabaki tatu: thelathini na tano.",
      "notation": "63 − 28 = 35",
      "caption": "Mamoja kumi na tatu kutoa nane inabaki tano. Makumi tano kutoa mbili inabaki tatu. Jibu ni 35. Badilisho la kumi moja kwa mamoja kumi ni hatua mpya pekee."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Vizuizi vya msingi-kumi vinaonyesha 63 kama makumi tano na mamoja kumi na tatu baada ya fimbo moja kuvunjwa kuwa mchemraba kumi. Picha inaonyesha mchemraba nane zimeondolewa, zikiacha makumi tatu na mamoja tano, ambayo ni thelathini na tano.",
      "notation": "makumi 5 + mamoja 13  −  makumi 2 + mamoja 8  =  makumi 3 + mamoja 5",
      "caption": "Picha inaonyesha badilisho. Fimbo moja inakuwa mchemraba kumi. Hesabu ya makumi inashuka kwa moja na hesabu ya mamoja inapanda kwa kumi. Jumla inakaa 63, na mchemraba nane sasa inaweza kuchukuliwa."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Mstari wa namba huhesabu kutoka 28 hadi 63 katika rukio mbili: kwanza hadi 35, kisha hadi 63. Rukio zinaonyesha pengo ni 35, kwa hivyo toa hupima pengo kati ya namba mbili.",
      "notation": "28 → 35 → 63",
      "caption": "Hesabu kutoka 28 hadi 63 na pengo ni 35. Toa 28 kutoka 63 na jibu pia ni 35. Toa hupima pengo kati ya namba mbili. Kusoma zote mbili kunakubaliana, kwa hivyo ukaguzi ni rahisi."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hesabu 300 kutoa 47.",
      "steps": [
        {
          "move": "Andika namba kwenye safu: 3 mamia, 0 makumi, 0 mamoja, kutoa 4 makumi na 7 mamoja.",
          "why": "Safu lazima zionekane kwanza. Hapo ndipo unaweza kuona kuwa jumla hii inahitaji mabadilisho mawili."
        },
        {
          "move": "Safu ya mamoja haiwezi kupoteza 7 na safu ya makumi haina kitu. Badilisha mia moja kwa makumi kumi kwanza.",
          "why": "Badilisho linahitaji safu yenye kitu ndani yake. Kurekebisha safu ya makumi tupu kwanza hufanya badilisho linalofuata liwezekane."
        },
        {
          "move": "Badilisha moja ya makumi hayo kwa mamoja kumi. Kisha 10 − 7 = 3.",
          "why": "Safu ya makumi sasa inashikilia 10. Kuchukua moja kunaacha makumi 9 na mamoja 10, na kiasi ni bado 300."
        },
        {
          "move": "Toa makumi: 9 − 4 = 5. Jibu ni 253.",
          "why": "Makumi tisa kutoa nne inabaki tano. Jibu ni chini ya 300, ambayo ni mwelekeo ambao kadirio lilitoa."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Hesabu 63 kutoa 28, kisha kagua jibu.",
      "steps": [
        {
          "move": "Badilisha kumi moja kwa mamoja kumi. Safu ya mamoja inashikilia 13 na safu ya makumi inashikilia 5.",
          "why": "Mamoja matatu hayawezi kupoteza nane. Badilisho linakaa jumla saa 63 na hupa safu ya mamoja kutosha."
        },
        {
          "move": "Toa: 13 − 8 = 5, na 5 − 2 = 3.",
          "why": "Safu zote mbili sasa zinaweza kupunguzwa moja kwa moja, kwa hivyo hakuna badilisho zaidi linalohitajika."
        },
        {
          "move": "Kagua kwa kujumlisha: 35 + 28 = 63, namba uliyoanzia nayo.",
          "why": "Ukaguzi unarudisha mwanzo, kama kinyume kinavyoahidi. Jibu lisilo sahihi kwa kawaida hushindwa hatua hii."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Katika kila safu, chukua tarakimu ndogo kutoka kubwa.",
      "whyItFails": "Sheria hiyo inatoa jibu lileile njia yoyote. Kisha 63 − 28 na 28 − 63 zingefanana. Toa hakubadiliki: mpangilio hutaja kile kinachoondolewa. Kuigeuza hubadilisha jibu na maana yake.",
      "correction": "Wakati safu haiwezi kupunguzwa, badilisha moja kutoka safu iliyo kushoto. Usibadilishe tarakimu. 13 − 8 = 5, na makumi tano yanabaki.",
      "contrast": {
        "wrong": "63 − 28 = 45, kwa kuchukua 3 kutoka 8 katika safu ya mamoja",
        "right": "63 − 28 = 35, kwa kubadilisha kumi kwa mamoja kumi"
      }
    },
    {
      "id": "m2",
      "belief": "Kuhesabu juu kunaweza kufanya jibu kuwa kubwa kuliko mwanzo.",
      "whyItFails": "Kuhesabu juu hupata pengo. Haikujumlisha kiasi cha pili. Pengo haliwezi kuwa kubwa kuliko namba kubwa. Kwa hivyo jibu juu ya mwanzo haliwezekani, si kukosa kwa karibu.",
      "correction": "Kadiria kwanza. 300 kutoa kama 50 ni kama 250. Jibu lazima likae chini ya 300. Jibu juu ya mwanzo inamaanisha safu zilijumlishwa.",
      "contrast": {
        "wrong": "300 − 47 = 347, kwa sababu 300 na 47 ziliunganishwa",
        "right": "300 − 47 = 253, ambayo iko chini ya 300 kama kutoa lazima iwe"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hesabu 52 kutoa 37.",
      "hint": "Safu ya mamoja haiwezi kupoteza 7. Amua cha kubadilisha kabla ya kutoa.",
      "answer": "15, kwa sababu kumi moja inabadilishwa ili kufanya mamoja kumi na mbili",
      "feedback": {
        "correct": "Ulibadilisha kwanza, kwa hivyo safu zote mbili zinaweza kutolewa.",
        "incorrect": "12 − 7 = 5 na 4 − 3 = 1. Jibu ni 15, kwa hivyo kagua badilisho lilielekea wapi."
      }
    },
    {
      "id": "p2",
      "prompt": "Duka lina masanduku 250 na linauza 76. Takriban ni ngapi zimebaki, na ni 326 jibu linalowezekana?",
      "hint": "Kadiria namba zote mbili kwanza. Kisha sema jibu lazima lielekee wapi.",
      "answer": "Kama 170, kwa hivyo 326 haiwezekani: kuuza masanduku hakuwezi kuacha zaidi ya uliyokuwa nayo",
      "feedback": {
        "correct": "Kadirio lilikataa jibu ambalo toa haiwezi kutoa.",
        "incorrect": "250 kutoa kama 80 inacha kama 170. Haliwezi kuwa 326, kwa sababu kuuza hakuwezi kuacha zaidi ya uliyokuwa nayo."
      }
    },
    {
      "id": "p3",
      "prompt": "Kagua ikiwa 81 kutoa 46 ni sawa na 35 kwa kujumlisha nyuma.",
      "hint": "Jumlisha jibu kwa namba inayotolewa.",
      "answer": "Ndiyo: 35 jumlisha 46 ni 81, kwa hivyo toa ni sahihi",
      "feedback": {
        "correct": "Kujumlisha nyuma kulirudisha mwanzo, ambayo ni kazi ya ukaguzi.",
        "incorrect": "35 + 46 = 81, kwa hivyo toa ni sahihi. Kagua safu yako ya makumi tena."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hesabu 400 kutoa 86.",
      "modelAnswer": "314",
      "marking": [
        "Inabadilisha mia kwa makumi kumi, kisha kumi moja kwa mamoja kumi, kabla ya kupunguza safu ya mamoja.",
        "Inatoa jibu chini ya mia nne, kama kutoa lazima iwe."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anahesabu 63 kutoa 28 na anaandika 45, akielezea kuwa alichukua 3 kutoka 8 katika safu ya mamoja. Elezea kilichoenda vibaya na jibu sahihi. Rejelea kiasi, si kwa sheria.",
      "modelAnswer": "Kuchukua 3 kutoka 8 kumegeuza toa katika safu hiyo, ambayo hufanya jibu kuwa sawa upande wowote namba iliyo juu, kwa hivyo haliwezi kuwa sahihi. Mamoja matatu hayawezi kupoteza nane, kwa hivyo moja ya makumi sita inabadilishwa kwa mamoja kumi: safu ya makumi inashuka hadi tano na safu ya mamoja inakuwa kumi na tatu. Kumi na tatu kutoa nane ni tano, makumi tano kutoa makumi mbili ni makumi tatu, na jibu ni 35. Kujumlisha 35 na 28 kunarudisha 63, ambayo inaikagua.",
      "marking": [
        "Inatambua kuwa kugeuza tarakimu katika safu hubadilisha kiasi kinachotolewa.",
        "Inaelezea badilisho la kumi moja kwa mamoja kumi, na hesabu ya makumi ikishuka kwa moja.",
        "Inatoa 35 na inaiunga mkono kwa ukaguzi wa jumlisha."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Kopo lina vibao 74 vyekundu na 58 buluu. (a) Andika toa inayojibu 'ni ngapi nyekundu zaidi kuliko buluu?' (b) Ihesabu.",
      "modelAnswer": "(a) 74 kutoa 58. Ulinganisho unaanza kutoka kundi jekundu, si kutoka nzima. (b) 16 vibao vyekundu zaidi. Badilisha kumi moja kwa mamoja kumi: 14 kutoa 8 ni 6, na makumi 6 kutoa makumi 5 ni kumi 1, ikitoa 16.",
      "marking": [
        "Inachagua 74 kutoa 58, si 74 kutoa 16 au 132 kutoa 74.",
        "Inaelezea kuwa ulinganisho hutumia makundi mawili, si nzima na kundi moja.",
        "Inatoa 16 na inaikagua kwa kujumlisha 16 na 58 kupata 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anasema 402 kutoa 158 ni 444. Elezea kwa nini jibu haliwezekani, kisha toa jibu sahihi.",
      "modelAnswer": "Kuchukua 158 mbali na 402 lazima kuacha chini ya 402, kwa sababu kiasi kinaondolewa. 444 ni kubwa kuliko namba ya kuanzia, kwa hivyo haliwezi kuwa matokeo ya toa hapa. Jibu sahihi ni 244: badilisha mia kwa makumi kumi na kumi moja kwa mamoja kumi, kisha toa.",
      "marking": [
        "Inasema kuwa toa lazima ipunguze kiasi cha kuanzia wakati kiasi chanya kinaondolewa.",
        "Inakataa 444 kwa sababu ni kubwa kuliko 402.",
        "Inatoa 244 na inaiunga mkono kwa kujumlisha 244 na 158 kupata 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Miji miwili iko 147 km mbali. Dereva amefunika 89 km. Hesabu umbali uliobaki. Elezea kwa nini kuhesabu kutoka 89 kunafanana na 147 kutoa 89.",
      "whyItTransfers": "Swali limeandikwa kama umbali uliobaki badala ya kama toa, na linauliza mwanafunzi kuhalalisha njia badala ya kutoa namba pekee. Kuchagua kusoma kwa operesheni ni kitendo kinachoweza kuhamishwa.",
      "answer": "58 km zimebaki. Kuhesabu juu kutoka 89 hadi 147 hupita 100 na kisha 47 zaidi, kwa hivyo pengo ni 58; kuchukua 89 kutoka 147 huondoa umbali uleile, kwa hivyo njia zote mbili hupima pengo lileile.",
      "marking": [
        "Inatoa 58 km.",
        "Inaelezea kuwa njia zote mbili hupima pengo kati ya kiasi mbili.",
        "Inaonyesha hatua za kuhesabu juu au toa ya maandishi kwa mfululizo."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hesabu 74 kutoa 38.",
      "answer": "36, kwa sababu kubadilisha kumi hufanya mamoja kumi na nne na kumi na nne kutoa nane ni sita.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Ni nini lazima kijumlishwe kwa 47 ili kutengeneza 100?",
      "answer": "53, kwa sababu 47 jumlisha 53 ni 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hesabu 500 kutoa 268, na uelezee badilisho ulilohitaji.",
      "answer": "232. Badilisha mia moja kwa makumi kumi, kisha kumi moja kwa mamoja kumi, kwa hivyo safu ya mamoja inaweza kutoa nane; jibu linakaguliwa kwa sababu 232 jumlisha 268 ni 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kutofautisha swali la kuondoa na swali la tofauti?",
    "Je, unaweza kubadilisha kumi moja kwa mamoja kumi wakati safu haiwezi kutolewa?",
    "Je, unaweza kukagua toa kwa kujumlisha nyuma na kwa kukadiria?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Safu iliyobadilishwa inatangazwa na thamani zote mbili za kabla na baada, kwa hivyo mabadiliko ya fomu yanasikika badala ya kuhitimishwa kutoka kwa takwimu inayoelea."
    },
    {
      "need": "dyslexia",
      "alternative": "Safu zimewekwa alama na kupewa majina, na badilisho linaonyeshwa kama kumi iliyopigwa mstari na mamoja kumi yaliyoandikwa kwenye safu kando yake."
    },
    {
      "need": "colour-vision",
      "alternative": "Kiasi kilichobadilishwa kimewekwa alama kwa umbo na jina, kamwe si kwa mabadiliko ya rangi pekee."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya awali ya OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Wigo umetajwa kwa kufuata maudhui yaliyochapishwa ya hisabati ya GCSE kwa namba.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Timu ya mtaala ya OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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

export const SWAHILI_TITLE = "Kutoa";
