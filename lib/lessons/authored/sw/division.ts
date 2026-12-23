import type { AuthoredLesson } from "../../../lesson-contract";

export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, namba: kugawanya, mabaki na mbinu za maandishi",
    "level": "Hatua muhimu 2 hadi Hatua muhimu 3",
    "note": "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Gawanya namba nzima kwa namba ya tarakimu moja kwa mbinu ya maandishi, ukibeba baki kati ya safu wima.",
      "evidence": "Mwanafunzi anapata 156 ukigawanya kwa 4 ni 39 na anabeba baki kutoka mamia kwenda kwenye makumi badala ya kuliacha."
    },
    {
      "statement": "Tofautisha ugawaji kutoka uwekaji katika makundi, na sema ni kipi swali la maneno linauliza.",
      "evidence": "Mwanafunzi anajibu 'makundi mangapi ya 4 yanatoshea katika 156' na 'kila sehemu ina ukubwa gani wakati 156 imegawanywa katika sehemu 4' kwa mgawanyiko uleule, na anaelezea kwa nini usomaji unabadilisha maana ya baki."
    },
    {
      "statement": "Sema lini kigawi ni kikubwa kuliko namba inayogawanywa, na kagua mgawanyiko kwa kuzidisha.",
      "evidence": "Mwanafunzi anasema kuwa kugawanya kwa nusu mara mbili namba, hivyo 47 ukigawanya kwa 0.5 ni 94, na anakagua mgawanyiko kwa kuzidisha jibu kwa kigawaji."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Katika 156, 5 ina thamani gani?",
        "answer": "hamsini, kwa sababu iko kwenye safu ya makumi.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Inamaanisha nini kubadilishana kumi moja kwa kumi moja moja?",
        "answer": "Kiasi kinabaki sawa wakati umbo lake linabadilika, kwa hivyo kumi inakuwa kumi moja moja.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "4 mara 39 ni ngapi?",
        "answer": "156. Ukaguzi wa mgawanyiko unazidisha kigawi kwa kigawaji, kwa hivyo zao hili linachukuliwa kuwa sahihi. Kama si imara, gawanya 39 katika 30 na 9: hamsini na nne ni 120 na nne tisa ni 36, ikitoa 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "15 ukitoa 12 ni ngapi?",
        "answer": "3. Mbinu ya maandishi inatoa sehemu iliyogawanywa kutoka kila safu ili kupata baki. Kama hii si imara, chukua vibanio kumi na mbili kutoka kumi na tano na uhesabu kilichobaki kabla ya kurudi.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Kocha ana wachezaji 156 na mabasi madogo manne ya ukubwa sawa. Swali moja linauliza ni wachezaji wangapi wanatoshea kwenye kila basi. Lingine linauliza ni makundi mangapi ya wachezaji wanne yanaweza kutengenezwa. Yote yanatumia 156 ÷ 4, lakini jibu linaelezea nini?",
    "why": "Mgawanyiko unabatilisha kuzidisha, kwa hivyo kuzidisha jibu kwa kigawaji kunakagua kazi. Ugawaji na uwekaji makundi ni usomaji mbili wa hesabu ileile, na vinapa baki maana tofauti. Mbinu ya maandishi inagawa kutoka kushoto na kubeba kila baki kwenda kwenye safu inayofuata kama kumi."
  },
  "explanation": [
    {
      "heading": "Usomaji mbili, hesabu moja",
      "paragraphs": [
        "Ugawaji unamaanisha kugawanya kiasi katika idadi ya sehemu sawa. Unajua kuna sehemu ngapi na unataka ukubwa wa kila moja. Uwekaji makundi unafanya kazi kinyume chake. Unajua ukubwa wa kila kundi na unataka idadi ya makundi. Vyote ni mgawanyiko na vyote vinatumia hesabu ileile. Usomaji wote unafundishwa pamoja kwa sababu hii. Kwa wachezaji 156 na mabasi madogo 4, ugawaji unajibu wachezaji 39 kwa basi ndogo. Uwekaji makundi unauliza swali tofauti: ni makundi mangapi ya wachezaji 4 wachezaji wale wangetengeneza? Jumla ni 156 ÷ 4 vyovyote vile. Jibu linachoelezea si sawa.",
        "Baki inafanya tofauti kuwa wazi zaidi. Tuseme vitumbua 13 vinaenda kwa watoto 4. Kila mtoto anapata vitumbua 3 na kitumbua 1 kimebaki. Ugawaji unaacha kitumbua kisichoweza kugawanywa kwa haki bila kukikata. Sasa pakia vitumbua vilevile kwenye mifuko ya 4. Unajaza mifuko 3 na kitumbua 1 kinabaki. Hapa kilichobaki ni mfuko ambao haujajaa bado. Usomaji pekee unakuambia kilichobaki kinamaanisha nini. Hesabu haibadiliki kamwe kati ya visa hivi viwili. Swali linaamua ikiwa kilichobaki ni kiasi kinachoweza kutumika au kundi lisilokamilika."
      ],
      "taught": {
        "paragraphs": [
          "Ugawaji unagawanya kiasi katika idadi inayojulikana ya sehemu sawa na unauliza ukubwa wa kila sehemu. Uwekaji makundi unajua ukubwa wa kila kundi na unauliza ni makundi mangapi yanaweza kutengenezwa. Vyote vinatumia hesabu ileile. Vitumbua kumi na tatu vilivyogawanywa kati ya watoto wanne vinatumia 13 ÷ 4, na kuvipakia katika makundi ya manne pia vinatumia 13 ÷ 4.",
          "Baki inamaanisha kitu tofauti katika kila usomaji. Katika ugawaji, 13 ÷ 4 = 3 baki 1 inamaanisha kila mtoto anapata vitumbua 3 na kitumbua 1 hakiwezi kugawanywa bila kukikata. Katika uwekaji makundi inamaanisha makundi 3 kamili ya manne yanaweza kutengenezwa na kitumbua 1 kimebaki. Mgawo ni jibu la hesabu; maneno yaliyo karibu nayo yanakuambia mgawo unahesabu nini."
        ],
        "keyTerms": [
          "ugawaji",
          "uwekaji makundi",
          "baki",
          "mgawo"
        ],
        "question": "Vitumbua 13 vinagawanywa kwa usawa kati ya watoto 4. Baki 1 inamaanisha nini?",
        "choices": [
          {
            "text": "Kitumbua kimoja kimebaki ambacho hakiwezi kugawanywa kwa haki",
            "correct": true,
            "why": "Ugawaji unampa kila mtoto vitumbua 3 na 1 kimebaki, na kitumbua hicho hakiwezi kugawanywa bila kukikata."
          },
          {
            "text": "Kila mtoto anapata kitumbua 1",
            "correct": false,
            "why": "Mgawo 3 unasema kila mtoto anapata vitumbua 3. Baki ni kile kilichobaki."
          },
          {
            "text": "Kuna mtoto 1 zaidi",
            "correct": false,
            "why": "Idadi ya watoto imewekwa kuwa 4. Baki inahesabu vitumbua, si watoto."
          },
          {
            "text": "Jibu ni 1",
            "correct": false,
            "why": "Mgawo ni 3 na baki 1. Moja ni kiasi kilichobaki, si mgawo kila mtoto anapata."
          }
        ],
        "why": "Katika ugawaji, baki ni sehemu iliyobaki ambayo haiwezi kutengeneza mgao mwingine sawa.",
        "rule": "Ugawaji unauliza ukubwa wa kila sehemu na uwekaji makundi unauliza idadi ya makundi; baki ina maana tofauti katika kila usomaji.",
        "formula": {
          "notation": "13 ÷ 4 = 3 baki 1\nugawaji: 3 kila mmoja, kitumbua 1 kimebaki\nkundi katika 4s: makundi 3 kamili, 1 kimebaki\n156 ÷ 4 = 39",
          "meaning": "Mgawanyiko uleule unatoa mgawo na baki ileile. Usomaji unaamua ikiwa mgawo unahesabu ukubwa wa mgao au idadi ya makundi.",
          "example": "Wachezaji 156 katika mabasi madogo 4 inatoa wachezaji 39 kwa basi ndogo. Kuweka wachezaji 156 katika makundi ya 4 kunatoa makundi 39 ya 4."
        },
        "quickGo": {
          "prompt": "Kocha ana wachezaji 96 na anajaza mabasi yanayobeba wachezaji 24 kila moja. Huu ni usomaji upi?",
          "choices": [
            {
              "text": "Uwekaji katika makundi, kwa sababu ukubwa wa kundi unajulikana",
              "correct": true,
              "why": "Ukubwa wa kila kundi umewekwa kuwa 24, na swali linauliza ni makundi au mabasi mangapi yanahitajika."
            },
            {
              "text": "Ugawaji, kwa sababu kiasi kinagawanywa",
              "correct": false,
              "why": "Ugawaji una idadi inayojulikana ya sehemu na unauliza ukubwa wa kila sehemu. Hapa ukubwa wa sehemu unajulikana."
            },
            {
              "text": "Utoaji, kwa sababu wachezaji wanaondoka",
              "correct": false,
              "why": "Utoaji wa mara kwa mara unaweza kuiga uwekaji makundi, lakini usomaji wa moja kwa moja hapa ni mgawanyiko kwa ukubwa wa kundi unaojulikana."
            },
            {
              "text": "Kuzidisha, kwa sababu makundi ni sawa",
              "correct": false,
              "why": "Kuzidisha kungehesabu jumla kutoka idadi inayojulikana ya makundi. Hapa idadi ya makundi haijulikani."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mbinu ya maandishi inagawa kwa safu na kubeba kilichobaki",
      "paragraphs": [
        "Fanya kazi kupitia 156 ÷ 4 kwa mbinu ya maandishi. Anza kwenye safu ya mamia. Mia moja haiwezi kutengeneza mamia manne kamili, kwa hivyo ibadilishe kuwa makumi kumi. Sasa una makumi kumi na tano ya kugawanya. Makumi kumi na tano yaliyogawanywa kati ya manne yanatoa makumi matatu kila moja. Makumi matatu yanabaki, kwa hivyo yabebe kwenda kwenye safu ya mamoja kama thelathini mamoja. Kumi iliyoachwa ingefanya jibu kuwa dogo sana. Ongeza mamoja sita yaliyopo tayari, na una thelathini na sita mamoja. Thelathini na sita mamoja yaliyogawanywa kati ya manne yanatoa mamoja tisa kila moja. Kila mgao ni thelathini na tisa.",
        "Kila hatua inatunza thamani kuwa sawa wakati inabadilisha umbo lake. Kujumlisha na kutoa kunatumia ubadilishaji uleule. Baki kutoka safu moja haitupwi kamwe. Inakuwa kumi ya safu inayofuata chini, kama thamani ya mahali inavyosema. Kuacha tarakimu hiyo ni kuteleza kwa kawaida katika mbinu hii. Mbinu ya maandishi inachukulia kila tarakimu inabaki katika safu yake ya thamani ya mahali. Pia inachukulia baki inahesabiwa tena katika safu iliyo chini. Kagua jibu kwa kulizidisha kwa kigawaji. Ikiwa zao linarejesha namba yako ya kuanzia, kazi iko sahihi."
      ],
      "taught": {
        "paragraphs": [
          "Katika mbinu ya maandishi, anza kwenye safu ya kushoto zaidi. Kwa 156 ÷ 4, mia moja haiwezi kutengeneza mamia manne kamili, kwa hivyo ibadilishe kwa makumi kumi. Sasa makumi 15 yanagawanywa katika makundi manne. Kila kundi linapata makumi 3, na makumi 3 yamebaki. Unabeba baki kwenda kwenye safu ya mamoja kama 30 mamoja; ongeza mamoja 6 yaliyopo tayari kupata 36 mamoja. Kugawanya 36 mamoja katika manne kunatoa 9 kila moja, kwa hivyo mgawo ni 39.",
          "Kila hatua inabadilisha umbo la namba bila kubadilisha thamani yake. Kigawaji ni 4, idadi ya mgao sawa. Kuacha baki kungefanya jibu kuwa dogo sana, kwa sababu sehemu iliyoachwa bado ina thamani. Kagua kwa kuzidisha: 39 × 4 = 156. Ikiwa zao linarejesha gawio 156, mgawanyiko uko sahihi."
        ],
        "keyTerms": [
          "mbinu ya maandishi",
          "baki",
          "beba",
          "kigawaji"
        ],
        "question": "Katika 156 ÷ 4, baada ya kugawanya makumi 15 na kupata makumi 3 na makumi 3 yamebaki, nini kinatokea kwa makumi 3?",
        "choices": [
          {
            "text": "Yanakuwa 30 mamoja na kujiunga na mamoja 6",
            "correct": true,
            "why": "Makumi matatu ni 30 mamoja. Kuongeza mamoja 6 kunatoa 36 mamoja, ambayo yanagawanywa katika manne kama 9 kila moja."
          },
          {
            "text": "Yanatupwa kama baki",
            "correct": false,
            "why": "Kuyaacha kunapoteza 30 kutoka thamani na kufanya mgawo kuwa mdogo sana."
          },
          {
            "text": "Yameandikwa kando ya jibu",
            "correct": false,
            "why": "Baki kutoka safu moja lazima ibebwe kwenda kwenye safu inayofuata, si kuegeshwa kando ya jibu."
          },
          {
            "text": "Yanakuwa 3 mamoja",
            "correct": false,
            "why": "Makumi matatu ni sawa na 30 mamoja, si 3 mamoja. Thamani ya mahali inafanya kila kumi kuwa kumi mamoja."
          }
        ],
        "why": "Baki ya makumi 3 ni 30 mamoja, kwa hivyo inaungana na safu ya mamoja kabla ya mgawanyo unaofuata.",
        "rule": "Katika mgawanyiko wa maandishi, beba baki yoyote kwenda kwenye safu inayofuata kulia kama mara kumi ya thamani yake na kagua kwa kuzidisha mgawo kwa kigawaji.",
        "formula": {
          "notation": "156 ÷ 4:\n1 mia = 10 makumi; 10 + 5 = 15 makumi\n15 makumi ÷ 4 = 3 makumi, baki 3 makumi\n3 makumi = 30 mamoja; + 6 = 36 mamoja\n36 ÷ 4 = 9\nmgawo: 39\nkaguo: 39 × 4 = 156",
          "meaning": "Kila safu inagawanywa kutoka kushoto, na kila baki inabadilishwa kuwa kumi ya safu inayofuata chini kabla ya kuendelea.",
          "example": "Kwa 96 ÷ 8, makumi 9 ÷ 8 yanatoa makumi 1 na makumi 1 yamebaki. Hiyo inakuwa 10 mamoja, pamoja na 6 inatoa 16 mamoja, na 16 ÷ 8 = 2. Mgawo ni 12."
        },
        "quickGo": {
          "prompt": "Fanya kazi 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "Makumi 8 ÷ 5 = makumi 1 na makumi 3 yamebaki. Kisha 30 mamoja + 5 mamoja = 35 mamoja, na 35 ÷ 5 = 7, ikitoa 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Hii inagawa kila tarakimu kando: 8 ÷ 5 na 5 ÷ 5. Inapuuza makumi 3 yaliyobebwa."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Kagua mamoja: 35 ÷ 5 = 7, si 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Kagua kuzidisha: 15 × 5 = 75, si 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mgawanyiko haufanyi kila wakati kuwa mdogo",
      "paragraphs": [
        "Kugawanya kwa namba kubwa kuliko moja kunapunguza kiasi. Kugawanya kwa namba chini ya moja kunakifanya kuwa kikubwa. Uliza ni nusu ngapi zinatoshea ndani ya 47. Kila nzima inashikilia nusu mbili, kwa hivyo nzima 47 zinashikilia nusu 94. Mgawo 94 ni mkubwa kuliko 47 uliyoanza nayo, na hiyo ni sahihi. Kutoa namba chanya, kwa upande mwingine, kunapunguza namba chanya kila wakati. Mgawanyiko unategemea ukubwa wa kigawaji. Linganisha kigawaji na moja kabla ya kuamua ukubwa wa kutarajia. Tabia hiyo inageuza kubahatisha kuwa utabiri unaoweza kuujaribu.",
        "Pesa inaonyesha jinsi kubeba kunavyoendelea kwenye desimali. Gawanya pauni tatu kati ya watu wanne. Kila mtu anapata senti sabini na tano, si pauni tatu. Pauni zinakuwa sehemu za mia, na mbinu ya maandishi inaendelea kupita nukta ya desimali. Kumbuka kuwa kugawanya kwa 0.5 si sawa na kupata nusu. Kupata nusu ya 47 inatoa 23.5, wakati 47 ÷ 0.5 inatoa 94. Mgawo wenye baki si desimali bado. Ili kukagua mgawanyiko wowote, zidisha mgawo kwa kigawaji. Ongeza baki ikiwa ipo. Zao linapaswa kurejesha namba uliyoanza nayo."
      ],
      "taught": {
        "paragraphs": [
          "Kugawanya kwa namba kubwa kuliko 1 kunafanya kiasi kuwa kidogo. Kugawanya kwa namba chini ya 1 kunakifanya kuwa kikubwa, kwa sababu zaidi ya kigawaji kimoja kinatoshea katika kila nzima. Katika 47 ÷ 0.5, kila nzima inashikilia nusu mbili, kwa hivyo 47 inashikilia nusu 94. Mgawo ni mkubwa kuliko gawio 47, na hiyo ni sahihi.",
          "Linganisha kigawaji na 1 kabla ya kutabiri ukubwa. Baki si desimali bado: 13 ÷ 4 = 3 baki 1 ni sawa na 3.25 kwa sababu 1 iliyobaki inakuwa 10 sehemu za kumi, ikigawanywa katika nne inatoa 2 sehemu za kumi, na 2 sehemu za kumi zilizobaki zinakuwa 20 sehemu za mia, ikigawanywa katika nne inatoa 5 sehemu za mia. Kagua mgawanyiko kwa kuzidisha mgawo kwa kigawaji (na kuongeza baki ikiwa ipo)."
        ],
        "keyTerms": [
          "mgawo",
          "kigawaji",
          "gawio",
          "baki"
        ],
        "question": "47 ÷ 0.5 ni ngapi?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Kila nzima ina nusu mbili, kwa hivyo nzima 47 zina 47 × 2 = nusu 94."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Hii inapata nusu ya 47. Kugawanya kwa 0.5 kunauliza nusu ngapi zinatoshea, ambayo ni kinyume cha kupata nusu."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Hii inaongeza 0.5 kwa 47. Mgawanyiko kwa 0.5 unahesabu nusu, haiongezi nusu."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Hii inagawa kwa 5 badala ya 0.5. Kugawanya kwa 0.5 ni kuzidisha kwa 2, ikitoa 94."
          }
        ],
        "why": "Kugawanya kwa 0.5 ni sawa na kuzidisha kwa 2, kwa sababu kila nzima inashikilia nusu mbili.",
        "rule": "Kugawanya kwa namba chini ya 1 kunatoa mgawo mkubwa kuliko gawio; linganisha kigawaji na 1 kabla ya kutabiri.",
        "formula": {
          "notation": "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\nkaguo: 94 × 0.5 = 47\n13 ÷ 4 = 3 baki 1 = 3.25\n3 ÷ 4 = 0.75",
          "meaning": "Kugawanya kwa nusu ni kuzidisha kwa usawa wake 2. Baki inaendelea kwenye safu za desimali kwa kubeba kumi ya safu inayofuata.",
          "example": "Pauni tatu zilizogawanywa kati ya watu wanne zinatoa senti sabini na tano, 0.75, si pauni tatu. Baki ilibebwa kwenye sehemu za kumi na sehemu za mia."
        },
        "quickGo": {
          "prompt": "Bila kuhesabu, je 80 ÷ 0.4 ni kubwa au ndogo kuliko 80?",
          "choices": [
            {
              "text": "Kubwa",
              "correct": true,
              "why": "Kigawaji 0.4 kiko chini ya 1, kwa hivyo zaidi ya kigawaji kimoja kinatoshea katika kila nzima. Mgawo ni mkubwa kuliko 80."
            },
            {
              "text": "Ndogo",
              "correct": false,
              "why": "Kugawanya kunapunguza kiasi tu wakati kigawaji kiko juu ya 1. Hapa 0.4 iko chini ya 1."
            },
            {
              "text": "Sawa",
              "correct": false,
              "why": "Kugawanya kwa 0.4 kunabadilisha kiasi. Kugawanya kwa 1 pekee ndiko kunakuacha sawa."
            },
            {
              "text": "Haiwezi kuamuliwa bila kuhesabu",
              "correct": false,
              "why": "Linganisha kigawaji 0.4 na 1: chini ya 1 inamaanisha mgawo mkubwa."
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
      "body": "Hesabu inaonyesha 156 iliyogawanywa katika makundi manne sawa, ikitoa 39 katika kila kundi bila baki; mbinu ya safu inahamisha baki kutoka mamia kwenda makumi.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Mia moja inakuwa makumi kumi, ambayo inatoa makumi kumi na tano ya kugawanya. Kugawanya makumi kumi na tano kunaacha makumi matatu. Yanakuwa thelathini mamoja na kujiunga na sita, ikitoa thelathini na sita mamoja ya kugawanya katika manne."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Mstatili wa mraba 156, uliokatwa katika safu nne sawa. Picha inaonyesha kila safu ina mraba thelathini na tisa.",
      "notation": "4 × 39 = 156",
      "caption": "Picha inaonyesha kiungo cha kinyume. Safu nne za thelathini na tisa zinatengeneza 156 ambayo mgawanyiko ulianza nayo. Mgawanyiko na kuzidisha vinaelezea mstatili uleule kutoka maelekezo mawili."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Namba mstari inaonyesha miruko minne sawa ya 39 kutoka 0 hadi 156; kigawaji ni 4 na kila miruko ni 39, kwa hivyo mgawo ni 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Kila miruko ni kundi moja la thelathini na tisa, na miruko minne sawa inafikia 156. Idadi ya miruko ni kigawaji 4, na ukubwa wa kila miruko ni mgawo 39. Kaguo 4 × 39 = 156 inatumia vyote viwili."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Fanya kazi 156 iliyogawanywa kwa 4.",
      "steps": [
        {
          "move": "Anza kwenye mamia. Mia moja haitatengeneza mamia manne kamili. Ibadilishe kuwa makumi kumi.",
          "why": "Ugawaji unaenda safu moja kwa wakati, kutoka kushoto. Safu ambayo haitagawanyika inabadilishana, haikuachwa. Kuiruka kungepoteza mia moja kimyakimya."
        },
        {
          "move": "Gawanya makumi kumi na tano katika manne. Kila mgao unapata makumi matatu. Makumi matatu yamebaki.",
          "why": "Makumi matatu mara nne ni makumi kumi na mawili. Matatu yamebaki. Baki hiyo ni makumi, kwa hivyo ibadilishe kabla ya safu ya mamoja."
        },
        {
          "move": "Badilisha makumi matatu kuwa thelathini mamoja. Ongeza mamoja sita. Gawanya thelathini na sita katika manne, ambayo inatoa tisa.",
          "why": "Thelathini na sita mamoja katika sehemu nne sawa inatoa tisa katika kila sehemu. Kubadilisha baki kunatunza tarakimu ya mwisho kuwa sahihi, si pungufu ya tatu."
        },
        {
          "move": "Jibu ni 39. Likague kwa kuzidisha 39 kwa 4, ambayo inatoa 156.",
          "why": "Kaguo inarejesha kuanzia. Hiyo ndiyo ahadi ya kiungo cha kinyume wakati kazi iko sahihi."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Fanya kazi 47 iliyogawanywa kwa 0.5, na elezea kwa nini jibu ni kubwa kuliko 47.",
      "steps": [
        {
          "move": "Soma mgawanyiko kama uwekaji makundi. Nusu ngapi zinatoshea ndani ya 47?",
          "why": "Usomaji wa uwekaji makundi unaonyesha ukubwa wa jibu kabla ya jumla yoyote. Kugawanya kwa nusu si kukata 47 katikati."
        },
        {
          "move": "Kila nzima inashikilia nusu mbili. Kwa hivyo nzima 47 zinashikilia 47 kiasi cha nusu mbili.",
          "why": "Kiungo kati ya nzima na nusu zake ni sahihi. Hakuna kukopa kunahitajika. Kuzidisha kwa mbili ni jumla ileile iliyoandikwa kwa njia nyingine."
        },
        {
          "move": "Jibu ni 94. Likague kwa kuzidisha 94 kwa 0.5, ambayo inatoa 47.",
          "why": "Kaguo inarejesha kuanzia. Pia inathibitisha mwelekeo: kigawaji chini ya moja kinatoa jibu kubwa."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Mgawanyiko unafanya namba kuwa ndogo kila wakati. Kwa hivyo jibu kubwa kuliko kuanzia lazima liwe makosa.",
      "whyItFails": "Mgawanyiko unauliza ni kigawaji kipi kinatoshea katika kiasi. Wakati kigawaji kiko chini ya moja, zaidi ya kimoja kinatoshea katika kila nzima. Kwa hivyo jibu ni kubwa kuliko kiasi. 47 iliyogawanywa kwa 0.5 ni 94, kwa sababu kila nzima inashikilia nusu mbili. Kukataa jibu hilo kunatupa matokeo sahihi.",
      "correction": "Linganisha kigawaji na moja kabla ya kutabiri. Juu ya moja, jibu ni dogo. Chini ya moja, ni kubwa. Sawa na moja, haibadiliki. Utabiri kisha unakagua jumla badala ya kupigana nayo.",
      "contrast": {
        "wrong": "47 ÷ 0.5 lazima iwe chini ya 47, kwa hivyo jibu ni 23.5",
        "right": "47 ÷ 0.5 = 94, kwa sababu kila nzima ina nusu mbili"
      }
    },
    {
      "id": "m2",
      "belief": "Baki inaweza kutupwa. Au inaweza kwenda baada ya nukta, kwa hivyo 13 iliyogawanywa kwa 4 ni 3.1.",
      "whyItFails": "Baki inahesabu mamoja, si sehemu za kumi. Moja iliyobaki kutoka kumi na tatu iliyogawanywa katika sehemu nne ni robo. Ni robo moja ya nzima inayofuata. Kwa hivyo jibu sahihi ni 3.25, si 3.1. Kuiacha kunapoteza robo ya kiasi.",
      "correction": "Badilisha baki kuwa safu inayofuata chini. Nzima moja inakuwa sehemu kumi za kumi. Zilizogawanywa katika nne, hiyo inatoa sehemu mbili za kumi na sehemu mbili za kumi zimebaki. Endelea, na jibu ni 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, kuandika baki ya 1 kama sehemu ya kumi",
        "right": "13 ÷ 4 = 3 baki 1 = 3.25, kwa sababu baki ni nzima moja"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Fanya kazi 96 iliyogawanywa kwa 8.",
      "hint": "Anza kwenye makumi. Je makumi 9 yanaweza kugawanywa katika sehemu 8 sawa?",
      "answer": "12, kwa sababu makumi 8 yanatoa makumi 1 kila moja na makumi 1 yamebaki, ambayo yanakuwa 16 mamoja",
      "feedback": {
        "correct": "Baki kutoka safu ya makumi ilibadilishwa, haikuachwa.",
        "incorrect": "Makumi tisa yaliyogawanywa katika nane yanatoa makumi moja kila moja. Kumi moja imebaki, ambayo ni 16 mamoja."
      }
    },
    {
      "id": "p2",
      "prompt": "Vitumbua kumi na tatu vinagawanywa kati ya watoto wanne. Kila mmoja anapata ngapi, na nini kinatokea kwa kilichobaki?",
      "hint": "Amua ikiwa swali ni ugawaji au uwekaji makundi. Kisha shughulika na baki.",
      "answer": "Vitatu kila mmoja na kimoja kimebaki; kilichobaki hakiwezi kugawanywa bila kukikata",
      "feedback": {
        "correct": "Baki ilisomwa, haikufanyiwa kazi tu.",
        "incorrect": "Nne mara tatu ni kumi na mbili. Kitumbua kimoja kimebaki, na swali ni nini kinamaanisha hapa."
      }
    },
    {
      "id": "p3",
      "prompt": "Bila kuhesabu, je 250 iliyogawanywa kwa 5 ni kubwa au ndogo kuliko 250?",
      "hint": "Linganisha kigawaji na moja kabla ya kutabiri.",
      "answer": "Ndogo, kwa sababu kigawaji ni kikubwa kuliko moja na kiasi kimekatwa katika sehemu tano",
      "feedback": {
        "correct": "Utabiri unatoa ukubwa wa kukagua jibu dhidi yake.",
        "incorrect": "Kugawanya kwa tano kunakata 250 katika sehemu tano. Jibu lazima liwe dogo."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Fanya kazi 252 iliyogawanywa kwa 7.",
      "modelAnswer": "36",
      "marking": [
        "Inabadilishana mamia mawili kwa makumi ishirini, ikitengeneza makumi ishirini na tano ya kugawanya.",
        "Inabadilisha baki kutoka safu ya makumi kuwa mamoja badala ya kuiacha."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anasema 36 iliyogawanywa kwa 0.5 lazima iwe ndogo kuliko 36, kwa sababu mgawanyiko unafanya namba kuwa ndogo, na anaandika 18. Elezea nini kibaya na toa jibu sahihi.",
      "modelAnswer": "Mgawanyiko unauliza ni kigawaji kipi kinatoshea katika kiasi, kwa hivyo mgawo ni mdogo tu wakati kigawaji ni kikubwa kuliko moja. Nusu inatoshea katika kila nzima mara mbili, kwa hivyo nzima 36 zina nusu 72 na jibu ni 72. Mwanafunzi amepata nusu ya 36 badala ya kuhesabu nusu, na kuzidisha 72 kwa 0.5 kunarejesha 36, ambayo inakagua jibu sahihi.",
      "marking": [
        "Inasema kuwa mgawanyiko kwa namba chini ya moja unatoa mgawo mkubwa.",
        "Inaelezea usomaji wa uwekaji makundi: nusu mbili zinashea katika kila nzima.",
        "Inatoa 72 na kuikagua kwa kuzidisha kwa 0.5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Darasa lina penseli 96. Mwanafunzi mmoja anasema 'zigawanye katika vyungu 8 sawa' na mwingine anasema 'tengeneza vifurushi vya 8'. Wote wanapata 12. Elezea nini kila swali linamaanisha. Sema jinsi baki inavyosomwa katika kila kisa.",
      "modelAnswer": "Kugawanya katika vyungu 8 kunajibu penseli ngapi zinakaa kila chungu: 12 kwa chungu. Kutengeneza vifurushi vya 8 kunajibu vifurushi vingapi vinaweza kujazwa: 12 vifurushi. Ikiwa kulikuwa na penseli 100, kugawanya katika vyungu 8 kungetoa 12 kila moja na 4 zimebaki kugawa, wakati vifurushi vya 8 vingetoa 12 vifurushi kamili na penseli 4 ambazo hazitoshi kwa kifurushi kingine. Hesabu ni ileile; maana ya baki si ileile.",
      "marking": [
        "Inatofautisha ugawaji (idadi inayojulikana ya sehemu) kutoka uwekaji makundi (ukubwa wa sehemu unaojulikana).",
        "Inatoa 12 katika usomaji wote.",
        "Inatafsiri baki tofauti: kiasi kilichobaki dhidi ya kundi lisilojazwa."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Fanya kazi 263 iliyogawanywa kwa 6, ikitoa mgawo na baki.",
      "modelAnswer": "43 baki 5",
      "marking": [
        "Inashiriki makumi na inabadilisha baki kuwa mamoja.",
        "Inatoa 43 na 5 zimebaki, na inakagua 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 baki 5",
          "43 b 5",
          "43b5",
          "43 remainder 5",
          "43 r 5",
          "43r5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Shule ina karatasi 1,250 na mashine za kunakili zinazotumia karatasi 25 kwa kijitabu. Wafanyakazi pia wanataka kugawanya karatasi sawa kati ya makundi matano ya mwaka. Ni swali lipi karatasi haiwezi kujibu mara mbili, na baki inamaanisha nini katika kila kisa?",
      "whyItTransfers": "Mwanafunzi anapaswa kuchagua kati ya usomaji mbili wa mgawanyiko kwa kiasi kilekile, na kutafsiri baki tofauti katika kila moja. Uamuzi huo ni dhana, na hauonekani katika hesabu tupu.",
      "answer": "Karatasi inagawa sawa njia zote mbili: 1,250 iliyogawanywa kwa 25 ni 50 vijitabu, na 1,250 iliyogawanywa kwa 5 ni 250 karatasi kwa kundi la mwaka. Ikiwa namba hazingegawanyika sawa, karatasi iliyobaki ingekuwa sehemu isiyoweza kutumika ya kijitabu katika usomaji wa kwanza na karatasi ambayo bado ingeweza kugawanywa katika usomaji wa pili.",
      "marking": [
        "Inatoa mgawo yote miwili, 50 na 250.",
        "Inataja usomaji uliotumiwa katika kila kisa, uwekaji makundi na ugawaji.",
        "Inaelezea baki ingemaanisha nini katika kila usomaji."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Fanya kazi 84 iliyogawanywa kwa 7.",
      "answer": "12, kwa sababu saba kumi na mbili ni themanini na nne.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "13 iliyogawanywa kwa 4 ni ngapi, kama desimali?",
      "answer": "3.25, kwa sababu baki ya moja ni robo ya nzima inayofuata.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Vitabu 257 vinapakiwa katika masanduku ya 6. Fanya kazi idadi ya masanduku kamili na elezea baki inamaanisha nini hapa.",
      "answer": "42 masanduku kamili na vitabu 5 vimebaki: 42 mara 6 ni 252. Baki haiwezi kutengeneza sanduku jingine kamili, lakini bado ni vitabu vitano halisi vinavyohitaji mahali pa kwenda.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kuelezea ugawaji na uwekaji makundi na kutafsiri baki katika kila moja?",
    "Je, unaweza kutumia mgawanyiko wa maandishi na kubeba kila baki kwenda kwenye safu inayofuata?",
    "Je, unaweza kutabiri ikiwa mgawo ni mkubwa au mdogo kutoka kigawaji?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mgawo na baki ya kila safu vinatangazwa pamoja, kwa hivyo kiasi kilichobebwa kinasikika kama sehemu ya safu inayofuata badala ya tarakimu iliyopotea."
    },
    {
      "need": "dyslexia",
      "alternative": "Mbinu ya maandishi imewekwa katika safu zilizowekwa alama na baki iliyobadilishwa iliyoandikwa katika safu inayofuata, ikilingana na mfano wa eneo kando yake."
    },
    {
      "need": "motor",
      "alternative": "Mgawanyiko unaweza kujibiwa kwa kuingiza mgawo na baki ya kila safu kando, kwa hivyo mpangilio mmoja mrefu wa mgawanyiko hauhitajiki."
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

export const SWAHILI_TITLE = "Mgawanyiko";
