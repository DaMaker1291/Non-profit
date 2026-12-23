import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, namba: kujumlisha na mbinu za maandishi",
    "level": "Hatua muhimu 2 hadi Hatua muhimu 3",
    "note": "Lengo limeandikwa kwa kufuata maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Jumlisha namba mbili nzima kwa kutumia njia ya maandishi inayopanga thamani za nafasi, huku ukibeba kikundi cha kumi kwenye safu inayofuata.",
      "evidence": "Mwanafunzi anajumlisha 47 na 25 na kupata 72, akionyesha kubadilishana kumi moja kwa ones kumi, badala ya kuandika jumla ya namba mbili ndani ya safu moja."
    },
    {
      "statement": "Eleza kwa nini kujumlisha hutoa jumla ile ile kwa mpangilio wowote, na tumia hiyo kuchagua mpangilio rahisi.",
      "evidence": "Mwanafunzi anapanga upya 198 na 203 kama 200 na 201, au anajumlisha 2 kwa namba moja na kutoa 2 kutoka kwa nyingine, na kusema kuwa jumla haijabadilika."
    },
    {
      "statement": "Kagua jumlisho kwa kukadiria kwanza na kwa kujumlisha kinyume.",
      "evidence": "Mwanafunzi anakadiria 47 na 25 kama karibu 75, anakataa jibu la 612 kama lisilowezekana, na anajaribu kutoa kwa kujumlisha sehemu zake."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Katika 47, namba 4 ina thamani gani, na namba 7 ina thamani gani?",
        "answer": "4 ina thamani ya arobaini na 7 ina thamani ya saba, kwa sababu ya safu walimo.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Ni ones ngapi hufanya kumi moja?",
        "answer": "Ones kumi hufanya kumi moja, ndiyo sababu safu inayofikia kumi inaweza kubadilishwa.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "7 na 5 ni ngapi, na 8 na 7 ni ngapi?",
        "answer": "7 na 5 ni 12; 8 na 7 ni 15. Ukweli huu wa namba moja unadhaniwa, haufundishwi hapa. Kama yoyote haijulikani vizuri, ijenge kwa kutumia vizio au fremu ya kumi: jaza kumi, kisha uhesabu iliyobaki. Rudi kwenye jumlisho la safu pindi ukweli unapoweza kukumbukwa bila kuhesabu kila kizio.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Kipokezi cha uwanjani huhesabu watu 47 kupitia lango moja na 25 kupitia lingine. Safu zinahesabiwa kama kiasi: arobaini na saba na ishirini na tano. Kujumlisha namba 4, 7, 2 na 5 katika safu hakungeweza kuelezea safu yoyote. Kiasi hicho kinapaswa kuunganishwaje?",
    "why": "Kujumlisha huunganisha kiasi mbili za aina moja. Njia ya maandishi huweka aina hizo mbali: ones na ones, makumi na makumi. Safu inapofikia kumi, kumi kati yao hubadilishwa kwa moja kwenye safu inayofuata. Kuona kubeba kama kubadilishana hufanya njia kuwa ya kuaminika na rahisi kukagua."
  },
  "explanation": [
    {
      "heading": "Unaweza kujumlisha vitu vya aina moja pekee",
      "paragraphs": [
        "Fikiria kuweka pamoja rundo mbili za sarafu kwenye meza. Rundo moja lina sarafu arobaini na saba, na lingine lina ishirini na tano. Kazi ni kuhesabu mkusanyiko mzima mara moja. Panga sarafu kabla ya kuzisoma. Makumi huenda na makumi, na ones zilizo huru na ones zilizo huru. Jumlisho la maandishi hufanya kazi hii hasa. Kila safu hukusanya kiasi kinachofanana, kwa hiyo jibu huelezea kiasi kimoja cha kweli.",
        "Ndiyo sababu unapanga namba wima kabla ya kujumlisha. Namba za ones lazima zikae moja kwa moja juu ya nyingine. Tuseme 7 na 5 zilitua kwenye safu tofauti. Jumla ingeunganisha vitu visivyofanana. Jibu lingeelezea kiasi kisichokuwepo. Kupanga safu si kwa ajili ya usafi tu. Ni sehemu inayofanya njia kuwa sahihi.",
        "Kusoma safu kutoka kushoto kwenda kulia kunadhani kila namba inabaki na thamani ya nafasi yake. Kichwa cha safu hakibadiliki namba inapohamia. Nafasi yake pekee ndiyo hubadilika. Kwa hiyo safu ya ones haiwi safu ya makumi yenyewe. Mabadiliko yoyote ya ukubwa lazima yatoke kwenye ubadilishano unaofanya kwa kusudi."
      ],
      "taught": {
        "paragraphs": [
          "Kujumlisha huunganisha kiasi cha ukubwa ule ule. Ones lazima zijumlishwe na ones, makumi na makumi, na mamia na mamia. Ndiyo sababu jumlisho la maandishi hupanga kwa thamani ya nafasi, huku namba zikiwa kwenye safu zinazofanana. Namba hubeba thamani yake nayo, kwa hiyo safu haiwezi kubadilisha kile inachokihesabu yenyewe.",
          "Kupanga safu si kwa ajili ya usafi. Ni sheria inayofanya jibu kuelezea kiasi cha kweli. Kama namba ya ones ikijumlishwa na namba ya makumi, jumla huunganisha kiasi kisichofanana. Kujumlisha 52 na 31 inamaanisha makumi matano na makumi matatu na ones mbili na one moja, ikitoa makumi nane na ones tatu."
        ],
        "keyTerms": [
          "thamani ya nafasi",
          "safu",
          "namba"
        ],
        "question": "Kwa nini 47 + 25 lazima iandikwe na namba za ones chini ya nyingine?",
        "choices": [
          {
            "text": "Ili ones zijumlishwe na ones na makumi na makumi",
            "correct": true,
            "why": "Kila safu inashikilia thamani moja ya nafasi, kwa hiyo safu zinazofanana huongeza kiasi cha ukubwa sawa."
          },
          {
            "text": "Kwa ajili ya usafi wa ukurasa pekee",
            "correct": false,
            "why": "Mpangilio si mapambo. Safu zisizopangwa vizuri huongeza namba za thamani tofauti za nafasi pamoja."
          },
          {
            "text": "Kwa sababu namba kubwa lazima iwe juu",
            "correct": false,
            "why": "Mpangilio wowote hutoa jumla ile ile. Jambo muhimu ni kwamba safu za thamani ya nafasi zipangwe."
          },
          {
            "text": "Kwa sababu kubeba kunahitaji safu tupu juu",
            "correct": false,
            "why": "Kubeba huashiria ubadilishano ndani ya safu. Haiaamui jinsi namba zinavyopangwa."
          }
        ],
        "why": "Safu ni kiasi cha ukubwa ule ule, kwa hiyo namba lazima zikae chini ya namba zenye thamani ile ile ya nafasi.",
        "rule": "Kiasi cha thamani ile ile ya nafasi kinaweza kujumlishwa pekee, kwa hiyo panga safu kabla ya kujumlisha.",
        "formula": {
          "notation": "47 + 25\n= (makumi 4 + ones 7) + (makumi 2 + ones 5)\n= makumi 6 + ones 12\n= 72",
          "meaning": "Kupanga makumi na makumi na ones na ones hufanya kila safu kuwa kiasi cha ukubwa mmoja. Ones kumi na mbili kisha hubadilishwa kwa kumi moja na ones mbili.",
          "example": "53 + 24 huongeza 50 + 20 = 70 na 3 + 4 = 7 kupata 77. Hakuna ubadilishano unaohitajika kwa sababu jumla ya ones iko chini ya kumi."
        },
        "quickGo": {
          "prompt": "52 + 31 ni ngapi?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "Makumi 5 na makumi 3 = makumi 8 na ones 2 na one 1 = ones 3, ikitoa 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Hii ina makumi sawa lakini ones tofauti: 2 + 1 = 3, si 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Hii ina kumi moja ya ziada. Makumi matano na makumi matatu ni makumi nane, ikitoa 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Hii inatumia 50 + 20 kwa makumi badala ya 50 + 30. Jumla ya makumi ni 80, ikitoa 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kubeba ni ubadilishano, si ujanja",
      "paragraphs": [
        "Sasa fanya kazi 47 na 25. Kwenye safu ya ones, 7 na 5 hutoa 12. Ones kumi na mbili hazitakaa kwenye safu moja. Kumi kati yao hubadilishwa kwa kumi moja kwenye safu inayofuata. Hiyo huacha ones 2 nyuma kwenye nafasi yake. 1 ndogo iliyoandikwa juu ya safu ya makumi hurekodi biashara. Inaashiria kumi iliyofika kutoka kulia.",
        "Kwa sababu ni biashara, kiasi kinabaki kile kile. Fomu ya maandishi pekee hubadilika. Ones kumi na ones mbili zilizobaki ni sawa na kumi moja na ones mbili. Mwanafunzi anayeona hivyo anaweza kubeba kwenye safu yoyote kwa ujasiri. Anaweza pia kusema kwa nini jumla ya safu chini ya kumi haihitaji kubeba. Hakuna chochote cha kubadilisha bado. Wazo hili hufanya kazi kwenye safu za mamia na maelfu pia.",
        "Kubeba ni rahisi kusahaulika makumi yanapojumlishwa. Mwanafunzi anayeandika 1 ndogo lakini akaipuuza hupoteza kumi moja kamili. Njia bado inaonekana imekamilika, ndiyo sababu kosa hufichika. Jumlisha kumi iliyobebwa kwenye safu ya makumi kila wakati. Kisha kagua jibu dhidi ya makadirio mabaya. Makadirio hayawezi kuthibitisha jumla, lakini yanaweza kukamata kumi iliyokosekana mara moja."
      ],
      "taught": {
        "paragraphs": [
          "Katika safu inayofikia kumi au zaidi, vitengo kumi hubadilishwa kwa kitengo kimoja kwenye safu inayofuata kushoto. Katika 47 + 25 ones hujumlisha kuwa 12. Ones kumi na mbili ni kumi moja na ones mbili, kwa hiyo andika 2 kwenye safu ya ones na ubebe kumi kwenye safu ya makumi. Hii ni kubadilishana vitengo kumi kwa kitengo kimoja cha safu ya kushoto. Kiasi hakijabadilika; umbo lake la maandishi pekee limebadilika.",
          "Kubeba lazima kisha kujumlishwe na makumi mengine. Kukiacha hupoteza kumi moja kamili wakati kazi inaonekana imekamilika. Kadiria kwanza: 47 + 25 ni karibu 50 + 30 = 80; makadirio ya haraka hukamata kosa la aina hiyo, kwa hiyo 72 ina ukubwa sahihi wakati jibu lenye kumi iliyokosekana halina."
        ],
        "keyTerms": [
          "kubeba",
          "kubadilishana",
          "kadiria"
        ],
        "question": "7 na 5 ones zinapofanya 12 kwenye safu ya ones, unafanya nini?",
        "choices": [
          {
            "text": "Andika ones 2 na ubebe kumi 1",
            "correct": true,
            "why": "Kumi kati ya ones kumi na mbili hubadilishwa kwa kumi moja, ikiaacha ones mbili kwenye safu ya ones."
          },
          {
            "text": "Andika 12 kwenye safu ya ones",
            "correct": false,
            "why": "Safu inashikilia namba moja. Kuandika 12 hapo ingedai ones kumi na mbili na hakuna makumi."
          },
          {
            "text": "Andika one 1 na ubebe makumi 2",
            "correct": false,
            "why": "Ubadilishano ni ones kumi kwa kumi moja, si one moja kwa makumi mawili. Ones kumi na mbili ni kumi moja na ones mbili."
          },
          {
            "text": "Beba ones 12 zote kwenye safu ya makumi",
            "correct": false,
            "why": "Kikundi kamili cha kumi pekee ndicho hubadilishwa. Ones mbili hubaki nyuma kwenye safu ya ones."
          }
        ],
        "why": "Ones kumi hufanya kumi moja, kwa hiyo ones kumi na mbili ni ones mbili pamoja na kumi iliyobebwa.",
        "rule": "Safu inapofikia kumi au zaidi, weka namba ya ones hapo na ubebe kila kikundi cha kumi kwenye safu inayofuata kushoto.",
        "formula": {
          "notation": "47 + 25:\nones: 7 + 5 = 12 = kumi 1 + ones 2\nandika 2, beba kumi 1\nmakumi: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "Ubadilishano wa ones kumi kwa kumi moja huweka jumla bila kubadilika. Kumi iliyobebwa hujiunga na safu ya makumi.",
          "example": "Kwa 68 + 27, ones hufanya 15: andika 5 na ubebe kumi 1. Kisha 6 + 2 + 1 = makumi 9, ikitoa 95."
        },
        "quickGo": {
          "prompt": "Fanya kazi 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, kwa hiyo andika 4 na ubebe kumi 1. Kisha 5 + 3 + 1 = makumi 9, ikitoa 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Hii inasahau kumi iliyobebwa. Makumi ni 5 + 3 + 1 = 9, si 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Hii inaandika jumla mbili za safu kando kando bila kubadilishana kumi."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Kagua ones: 8 + 6 = 14, kwa hiyo namba ya ones ni 4, si 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mpangilio haubadilishi jumla, na hiyo ni muhimu",
      "paragraphs": [
        "Kuweka rundo mbili pamoja kwa mpangilio kinyume hutoa mkusanyiko ule ule. Kwa hiyo kujumlisha hakubadiliki. Arobaini na saba na ishirini na tano na ishirini na tano na arobaini na saba zote hufanya sabini na mbili. Kuweka namba tatu pamoja kwa njia tofauti pia huacha jumla peke yake. Sifa hiyo inaitwa shirikishi. Orodha ndefu inaweza kwa hivyo kujumlishwa kwa mpangilio wowote unaoonekana rahisi.",
        "Uhuru huo ni zana, si sheria ya kunukuu tu. Mia mbili na tatu na mia moja tisini na nane ni ngumu kwenye safu. Ikionekana kwa njia nyingine, ni mia mbili na mia mbili na moja. Hiyo inakuja mia nne na moja kwa hatua moja. Kuona namba karibu na ile ya mviringo hulipa. Ibadilishe, kisha jumlisha sehemu za mviringo.",
        "Kadiria hufanya uhuru ule ule kinyume. Kadiria kila namba, jumlisha jozi iliyokadiriwa, kisha hakumu jibu lako la maandishi dhidi yake. Jumla ya safu mbali na makadirio ina utelezi. Njia hii ya mkato inadhani namba zilizokadiriwa zinabaki karibu na asili. Zinapofanya hivyo, jibu lisilo sahihi ni vigumu kukosa. Ni jaribio baya, si uthibitisho. Fanya safu tena kabla ya kuamini kiasi hicho."
      ],
      "taught": {
        "paragraphs": [
          "Kujumlisha hakubadiliki: 47 + 25 na 25 + 47 hutoa jumla ile ile. Pia ni shirikishi, ambayo inamaanisha kuweka namba tatu tofauti huacha jumla peke yake. Sifa hizi hukuruhusu kupanga upya jumlisho katika mpangilio rahisi bila kubadilisha jibu.",
          "Mkakati mmoja muhimu ni kurekebisha namba karibu na thamani ya mviringo. Badilisha 198 na 200 − 2 na 203 na 200 + 3, jumlisha sehemu za mviringo, kisha unganisha marekebisho madogo. Kadiria hufanya kazi kwa njia ile ile: kadiria kwanza, jumlisha, na tumia jibu kuhukumu ukubwa wa jibu kamili."
        ],
        "keyTerms": [
          "hakubadiliki",
          "shirikishi",
          "kadiria"
        ],
        "question": "Ni hesabu gani iliyorekebishwa inayofanya kazi 198 + 203 kwa urahisi zaidi?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Namba zote mbili ziko karibu na 200, kwa hiyo marekebisho yanahitaji −2 + 3 = 1 pekee."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 si karibu na 198 kama 200 ilivyo, kwa hiyo marekebisho ni makubwa na magumu."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 ni 3 zaidi ya 200, si 3 chini, kwa hiyo ishara ya marekebisho ni sahihi."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Hii inaongeza marekebisho bila kuweka −2. Jumla ingekuwa tano kubwa mno."
          }
        ],
        "why": "Kukadiria kila namba hadi 200 huacha marekebisho ambayo ni rahisi kuunganisha kichwani.",
        "rule": "Kujumlisha kunaweza kupangwa upya au kuwekwa upya bila kubadilisha jumla, na namba karibu na thamani ya mviringo zinaweza kurekebishwa kabla ya kujumlisha.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Sifa za kutobadilika na shirikishi huruhusu uwekaji rahisi. Kurekebisha karibu na namba ya mviringo huweka hesabu ndogo.",
          "example": "Kwa 203 + 198, marekebisho +3 na −2 huungana hadi +1, kwa hiyo 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Fanya kazi 297 + 305 kwa kurekebisha hadi 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 na 305 = 300 + 5. Kisha 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Hii inatoa marekebisho yote mawili. Namba ya pili ni 5 juu ya 300, kwa hiyo marekebisho yake ni +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Hii inaongeza marekebisho yote kama chanya. Namba ya kwanza ni 3 chini ya 300, kwa hiyo marekebisho yake ni −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Hii inaweka +5 lakini inaacha −3 marekebisho."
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
      "body": "Jumlisho la maandishi linaonyesha arobaini na saba na ishirini na tano. Ones hujumlisha kuwa kumi na mbili, kwa hiyo ones mbili hubaki na kumi moja hubebwa kwenye safu ya makumi.",
      "notation": "47 + 25 = 72",
      "caption": "Ones saba na ones tano hufanya ones kumi na mbili. Ones mbili hubaki kwenye safu ya ones. Kumi moja hubebwa kwenye safu ya makumi. Safu huweka aina mbali, kwa hiyo makumi hayachanganyiki kamwe na ones."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Makumi manne na ones saba pamoja na makumi mawili na ones tano hufanya makumi saba na ones mbili. Picha inaonyesha ones kumi zikibadilishwa kwa fimbo moja, kwa hiyo jumla inabaki ile ile.",
      "notation": "makumi 4 + ones 7  +  makumi 2 + ones 5  =  makumi 7 + ones 2",
      "caption": "Vizio kumi vya ones huwa fimbo moja, kwa hiyo picha ni ubadilishano. Kumi moja iliyobebwa ni mali ya safu ya makumi. Ni kumi, si one moja, kwa hiyo hujiunga na makumi mengine."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Laini ya namba huongeza ishirini na tano kwa hatua mbili: kwanza arobaini na saba na ishirini hufanya sitini na saba, kisha na tano hufanya sabini na mbili. Hatua inaonyesha kujumlisha kama mwendo kwenye laini.",
      "notation": "47 → 67 → 72",
      "caption": "Arobaini na saba na ishirini ni sitini na saba. Kisha na tano zaidi ni sabini na mbili. Hatua kwenye laini huonyesha kujumlisha kama mwendo na kama njia ya kiakili iliyoandikwa."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Fanya kazi 68 na 27 kwa kutumia njia ya maandishi.",
      "steps": [
        {
          "move": "Andika namba moja juu ya nyingine, na ones chini ya ones.",
          "why": "Njia huongeza kile kinachofanana na kile kinachofanana safu zinapopangwa. Kupanga kwa safu hugeuza namba mbili kuwa makusanyo mawili ya aina ile ile."
        },
        {
          "move": "Jumlisha ones: 8 na 7 hufanya 15, kwa hiyo andika 5 na ubebe kumi moja.",
          "why": "Ones kumi na tano ni kumi moja na ones tano. Ones tano pekee zinaweza kubaki kwenye safu ya ones. Kumi hubadilishwa kwenye safu ambapo makumi huhesabiwa."
        },
        {
          "move": "Jumlisha makumi, pamoja na kumi iliyobebwa: 6 na 2 na 1 hufanya 9.",
          "why": "Kumi iliyobebwa ni kumi, kwa hiyo ni mali ya makumi mengine. Kukiacha ni utelezi wa kawaida. Hupoteza kumi kutoka kwa jibu."
        },
        {
          "move": "Soma jumla kama 95, na uikague dhidi ya makadirio mabaya.",
          "why": "Sabini na thelathini ni karibu mia moja, kwa hiyo tisini na tano ni ukubwa sahihi. Makadirio hayawezi kuthibitisha jibu. Yanaweza kukataa lile ambalo ni baya sana."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Fanya kazi 198 na 203 bila njia ya safu ya maandishi.",
      "steps": [
        {
          "move": "Ona kwamba namba zote mbili ziko karibu na namba ya mviringo.",
          "why": "Namba mbili chini ya mia mbili ni rahisi kurekebisha kichwani. Kazi ya safu ingekuwa polepole. Kuchagua njia ni sehemu ya kufanya jumlisho."
        },
        {
          "move": "Andika 198 kama 200 kutoa 2, na 203 kama 200 na 3.",
          "why": "Fomu zote mbili huelezea kiasi kile kile. Njia hii huweka sehemu za mviringo pamoja. Marekebisho madogo pekee yamebaki."
        },
        {
          "move": "Jumlisha 200 na 200 kupata 400, kisha toa 2 na jumlisha 3, ikitoa 401.",
          "why": "Marekebisho ni kinyume, kwa hiyo yanafutika kwa sehemu. Yafanye baada ya sehemu za mviringo. Hesabu inabaki ndogo kiasi cha kuaminika."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Jumlisha kila safu na uandike jumla nzima ya namba mbili kwenye safu hiyo. Kwa hiyo 47 na 25 huwa 612.",
      "whyItFails": "Kuandika 12 kwenye safu ya ones huweka kumi ambapo ones huhesabiwa. Jibu basi hudai ones kumi na mbili na hakuna makumi. Jumla 612 ni kiasi tofauti, si ya kutokuwa safi tu. Kila safu inashikilia namba moja. Zilizobaki lazima zibadilishwe.",
      "correction": "Safu inapofikia kumi au zaidi, weka namba moja hapo. Badilisha kila kumi kwa moja kwenye safu inayofuata kushoto. Ones kumi na mbili huwa ones mbili na kumi moja. Kumi huongezwa na makumi.",
      "contrast": {
        "wrong": "47 + 25 = 612, na 12 iliyoandikwa kwenye safu ya ones",
        "right": "47 + 25 = 72, na ones 12 zilizobadilishwa kwa kumi moja na ones mbili"
      }
    },
    {
      "id": "m2",
      "belief": "Kumi iliyobebwa ni tofauti na makumi mengine. Inaweza kuandikwa kando ya jibu badala ya kujumlishwa.",
      "whyItFails": "Kubeba ni kumi iliyojiunga na safu ya makumi. Kwa hiyo ni sehemu ya jumla ya safu hiyo. Kuirekodi kando huipoteza kutoka kwa jumlisho. 68 na 27 ingesoma kama 85 badala ya 95. Kumi iliyokosekana ni kundi lililobadilishwa hasa.",
      "correction": "Jumlisha kumi iliyobebwa kwenye hatua ile ile kama makumi mengine. Namba ndogo juu ya safu ni ukumbusho. Si mahali pa kuacha kumi.",
      "contrast": {
        "wrong": "68 + 27 = 85, na moja iliyobebwa iliyoonekana lakini haikuongezwa",
        "right": "68 + 27 = 95, na 6 na 2 na 1 iliyobebwa ikifanya makumi 9"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Fanya kazi 36 na 48.",
      "hint": "Anza na safu ya ones, kisha uamue kama chochote kinahitaji kubadilishwa.",
      "answer": "84, kwa sababu 6 na 8 hufanya 14, ikitoa 4 ones na kumi moja iliyobebwa",
      "feedback": {
        "correct": "Ubadilishano ulifanyika kabla ya makumi kujumlishwa. Huo ndio mpangilio unaofanya kazi.",
        "incorrect": "Kagua ones: 6 na 8 ni 14. Kwa hiyo 4 hubaki na kumi moja hubeba kwenye safu ya makumi."
      }
    },
    {
      "id": "p2",
      "prompt": "Kadiria 397 na 205. Sema kama 6,020 inawezekana.",
      "hint": "Kadiria namba zote mbili hadi mamia ya karibu kabla ya kuamua.",
      "answer": "Karibu 600, kwa hiyo 6,020 ni kubwa mara kumi",
      "feedback": {
        "correct": "Makadirio yanatosha kukataa jibu la ukubwa usio sahihi.",
        "incorrect": "Mia nne na mia mbili ni mia sita. Si elfu sita."
      }
    },
    {
      "id": "p3",
      "prompt": "Fanya kazi 199 na 201 kwa kurekebisha namba ya mviringo.",
      "hint": "Namba moja ni moja chini ya mia mbili na nyingine ni moja juu.",
      "answer": "400, kwa sababu marekebisho mawili yanatoshana",
      "feedback": {
        "correct": "Marekebisho yalitoshana, kwa hiyo jumla ya mviringo ilibaki sahihi.",
        "incorrect": "Jaribu mia mbili na mia mbili, kisha toa moja na jumlisha moja. Jumla haijabadilika."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Fanya kazi 76 na 48.",
      "modelAnswer": "124",
      "marking": [
        "Jumlisha ones (6 + 8 = 14) na kubadilisha kumi kati yao kwa kumi moja.",
        "Jumlisha kumi iliyobebwa na makumi mengine, ikitoa makumi kumi na mbili na kisha mia moja na ishirini na nne."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anafanya kazi 47 na 25 na anaandika 612 kama jibu. Eleza walichofanya na jibu sahihi. Sema kwa nini kubeba kuwepo.",
      "modelAnswer": "Walijumlisha kila safu na kuandika jumla nzima kwenye safu, kwa hiyo ones kumi na mbili ziliandikwa kama 12 kwenye safu inayoweza kushikilia namba moja pekee. Ones kumi na mbili ni kumi moja na ones mbili, kwa hiyo mbili hubaki kwenye safu ya ones na kumi hubadilishwa kwenye safu ya makumi, ambapo huongezwa kwa 4 na 2 kutoa makumi 7. Jibu ni 72, na kubeba ni rekodi ya ubadilishano huo.",
      "marking": [
        "Inatambua kwamba jumla ya safu ya ones iliandikwa kama namba mbili kwenye safu moja.",
        "Inaeleza ubadilishano wa ones kumi kwa kumi moja, badala ya kuelezea sheria ya kukariri.",
        "Inatoa 72 na inaonyesha kumi iliyobebwa ikiongezwa kwenye safu ya makumi."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Fanya kazi 198 na 205 kwa kurekebisha namba ya mviringo. Onyesha marekebisho na sema kwa nini jumla haijabadilika.",
      "modelAnswer": "200 na 205 ni 405. Lakini 198 ni 2 chini ya 200, kwa hiyo jumla ya kweli ni 2 chini: 403. Marekebisho ni ya halali kwa sababu kuhamisha 2 kutoka namba moja kwenda nyingine, au kutoa 2 ya ziada baada ya kukadiria, haibadilishi kiasi kilichounganishwa.",
      "marking": [
        "Inatumia namba ya mviringo kama 200 badala ya jumlisho la safu.",
        "Inahesabia marekebisho kwa mwelekeo sahihi: 405 kutoa 2, si 405 na 2.",
        "Inatoa 403 na inaeleza kwa nini jumla haijabadilika."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anasema 397 na 205 ni 5,092. Tumia makadirio kuonyesha kwa nini 5,092 haiwezekani. Kisha toa jumla sahihi.",
      "modelAnswer": "397 ni karibu 400 na 205 ni karibu 200, kwa hiyo jumla ni karibu 600. 5,092 ni zaidi ya mara nane ya makadirio hayo na haiwezi kutoka kwenye kujumlisha namba mbili za ukubwa huu. Jumla sahihi ni 602.",
      "marking": [
        "Inakadiria namba zote mbili hadi mia ya karibu.",
        "Inalinganisha makadirio ya karibu 600 na 5,092 na kukataa jibu kama ukubwa usio sahihi.",
        "Inatoa 602, inayoendana na makadirio."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Makusanyo matatu ya klabu yana beji 198, 205 na 197. Fanya kazi jumla bila kuandika jumla ya safu. Eleza marekebisho uliyofanya.",
      "whyItTransfers": "Namba zimechaguliwa ili kiasi tatu zikae kila upande wa namba ya mviringo, na mwanafunzi lazima aamue njia kabla ya kufanya kazi. Kutambua wakati wa kutotumia njia ya maandishi ndiyo ujuzi unaojaribiwa.",
      "answer": "Beji 600. Kadiria kiasi zote mbili za mwisho hadi 200: 200 + 205 + 200 = 605. Lakini 198 ni 2 chini ya 200 na 197 ni 3 chini ya 200, kwa hiyo jumla ni 2 + 3 = 5 kubwa mno. Toa 5: 605 - 5 = 600.",
      "marking": [
        "Inatumia namba ya mviringo na kurekebisha, badala ya kujumlisha namba kwa namba.",
        "Inahesabia kila marekebisho yaliyofanywa, kwa mwelekeo sahihi.",
        "Inatoa 600 na hoja ikiwa wazi kiasi cha kukagua."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Fanya kazi 58 na 36.",
      "answer": "94, kwa sababu 8 na 6 hufanya 14 na kumi iliyobebwa hufanya makumi 9.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "199 na 205 ni ngapi?",
      "answer": "404, kwa sababu 200 na 205 ni 405 na kutoa moja huacha 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Fanya kazi 276 na 158, na sema ni safu zipi zilizohitaji ubadilishano.",
      "answer": "434. Ones hufanya kumi na nne, kwa hiyo ones kumi huwa kumi moja; makumi kisha hufanya kumi na tatu, kwa hiyo makumi kumi huwa mia moja. Safu ya mamia inashikilia mia moja mpya.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Unaweza kueleza kwa nini namba lazima zipangwe kwa thamani ya nafasi kabla ya kujumlisha?",
    "Unaweza kubeba kumi kama ubadilishano na kuonyesha inapokwenda?",
    "Unaweza kutumia mpangilio rahisi au kurekebisha namba ya mviringo kujumlisha kichwani?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Jumlisho la maandishi linatangazwa safu kwa safu, na namba iliyobebwa ikitajwa kama sehemu ya safu ya makumi badala ya kama namba tofauti."
    },
    {
      "need": "dyslexia",
      "alternative": "Safu zimepigwa mstari na kuandikwa lebo (mamia, makumi, ones), na namba iliyobebwa imewekwa kwenye sanduku lililowekwa alama juu ya safu yake badala ya kuelea."
    },
    {
      "need": "motor",
      "alternative": "Ubadilishano unaweza kurekodiwa kwa kuchagua kitufe cha kubeba badala ya kuandika namba ndogo juu ya safu."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Maelezo, mifano, mazoezi na tathmini zote katika somo hili ni za asili ya OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Wigo umetajwa dhidi ya maudhui rasmi ya hesabu ya GCSE yaliyochapishwa kuhusu namba.",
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

export const SWAHILI_TITLE = "Kujumlisha";
