import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, lamba: rarrabawa, saura da hanyoyin rubutu",
    "level": "Mataki na 2 zuwa Mataki na 3",
    "note": "An tsara manufar bisa ga abubuwan da aka buga; ba a sake buga bayanin tsarin ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Raba lamba ɗaya da lambar lamba ɗaya tare da hanyar rubutu, tare da ɗaukar saura tsakanin ginshiƙai.",
      "evidence": "Mai koyo yana lissafin 156 da aka raba da 4 ya ba da 39 kuma yana ɗaukar saura daga ɗari zuwa cikin goma maimakon jefar da ita."
    },
    {
      "statement": "Banbanta rabawa da haɗawa, kuma a ce wane karatu ne matsalar kalma ke nema.",
      "evidence": "Mai koyo yana amsa 'nawa ne rukunin 4 ke shiga cikin 156' da 'yaya girman kowane rabuwa lokacin da aka raba 156 zuwa kashi 4' tare da rarrabawa iri ɗaya, kuma yana bayyana dalilin da ya sa karatun ke canza ma'anar saura."
    },
    {
      "statement": "Faɗi lokacin da sakamako ya fi lambar da ake rabawa, kuma bincika rarrabawa ta hanyar ninkawa.",
      "evidence": "Mai koyo yana cewa rarrabawa da rabi yana ninka lambar, don haka 47 da aka raba da 0.5 shine 94, kuma yana bincika rarrabawa ta hanyar ninka amsar da mai rabawa."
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
        "question": "A cikin 156, menene darajar 5?",
        "answer": "Saba'in, saboda tana zaune a ginshiƙin goma.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Menene ma'anar musanya ɗaya goma da ɗaya goma?",
        "answer": "Adadin yana kasancewa ɗaya yayin da surarsa ke canzawa, don haka goman ya zama goma sha ɗaya.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Menene 4 wanda aka ninka da 39?",
        "answer": "156. Binciken rarrabawa yana ninka abin da aka samu ta hanyar mai rabawa, don haka ana ɗauka wannan samfurin. Idan ba a aminta da shi ba, raba 39 zuwa 30 da 9: talatin huɗu sune 120 kuma tara huɗu sune 36, suna ba da 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "Menene 15 rabe 12?",
        "answer": "3. Hanyar rubutacciyar tana cire sashin da aka raba daga kowane ginshiƙi don nemo saura. Idan wannan ba a aminta da shi ba, ɗauki lissafi sha biyu daga goma sha biyar kuma ku ƙidaya abin da ya rage kafin ku dawo.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Kocin yana da 'yan wasa 156 da bas ɗin mini huɗu masu girma iri ɗaya. Tambaya ta biyu tana tambayar 'yan wasa nawa ne suka dace a kowane bas. Wata kuma tana tambayar nawa rukunin 'yan wasa huɗu za a iya yi. Duka biyun suna amfani da 156 ÷ 4, amma menene amsar ke bayyanawa?",
    "why": "Rarrabawa tana ɓata ninkawa, don haka ninka amsar da mai rabawa yana bincika aikin. Rabawa da haɗawa su biyu ne karatu na lissafi guda, kuma suna ba da saura ma'anoni daban-daban. Hanyar rubutacciyar tana rabawa daga hagu kuma tana ɗaukar kowane saura zuwa ginshiƙi na gaba azaman goma."
  },
  "explanation": [
    {
      "heading": "Karatu biyu, lissafi ɗaya",
      "paragraphs": [
        "Raba yana nufin karkasa adadi zuwa wani adadi da aka ƙayyade na sassa daidai. Ka san adadin sassan, kana son sanin girman kowane ɗaya. Haɗawa cikin rukuni yana tafiya akasin haka. Ka san girman kowane rukuni, kana son sanin adadin rukunin. Dukansu rabo ne kuma dukansu suna amfani da lissafi ɗaya. Shi ya sa ake koyar da karatun biyu tare. Da ’yan wasa 156 da ƙananan motoci 4, raba yana ba da amsar ’yan wasa 39 a kowace ƙaramar mota. Haɗawa cikin rukuni yana tambayar wata tambaya dabam: ’yan wasan nan za su samar da rukunai nawa na ’yan wasa 4? Lissafin 156 ÷ 4 ne ko ta yaya. Abin da amsar ke bayyanawa ba ɗaya ba ne.",
        "Saura yana ƙara bayyana bambancin. A ce alewa 13 za a raba wa yara 4. Kowanne yaro zai sami alewa 3, saura alewa 1. Raba yana barin alewar da ba za a iya rabawa cikin adalci ba tare da yanke ta ba. Yanzu sai a sa alewar guda ɗaya a cikin buhuna na 4. Za a cika buhu 3, saura alewa 1. A nan sauran buhu ne da bai cika ba tukuna. Karatun ne kaɗai ke gaya maka ma’anar saura. Lissafin ba ya canzawa tsakanin waɗannan yanayi biyu. Tambayar ce ke yanke shawarar ko saura adadi ne da za a iya amfani da shi ko rukuni ne da bai kammala ba."
      ],
      "taught": {
        "paragraphs": [
          "Raba yana karkasa adadi zuwa sanannen adadin sassa daidai kuma yana neman girman kowane sashe. Haɗawa cikin rukuni ya san girman kowane rukuni kuma yana tambayar rukunai nawa za a iya yi. Dukansu suna amfani da lissafi ɗaya. Raba alewa 13 tsakanin yara 4 yana amfani da 13 ÷ 4, haɗa su cikin rukunai na 4 ma yana amfani da 13 ÷ 4.",
          "Saura yana da ma’ana dabam a kowane karatu. A raba, 13 ÷ 4 = 3 saura 1 yana nufin kowanne yaro zai sami alewa 3, alewa 1 kuma ba za a iya raba shi ba tare da yanke shi ba. A haɗawa cikin rukuni, yana nufin za a iya yin cikakkun rukunai 3 na 4, saura alewa 1. Adadin da aka samu shine amsar lissafin; kalmomin da ke kewaye da shi suna gaya maka abin da adadin yake ƙirgawa."
        ],
        "keyTerms": [
          "raba",
          "haɗawa cikin rukuni",
          "saura",
          "adadin da aka samu"
        ],
        "question": "An raba alewa 13 daidai tsakanin yara 4. Menene ma’anar saura 1?",
        "choices": [
          {
            "text": "An bar alewa ɗaya da ba za a iya rabawa cikin adalci ba",
            "correct": true,
            "why": "Raba yana ba kowanne yaro alewa 3, saura 1, kuma wannan alewar ba za a iya raba shi ba tare da yanke shi ba."
          },
          {
            "text": "Kowanne yaro zai sami alewa 1",
            "correct": false,
            "why": "Adadin da aka samu 3 yana nufin kowanne yaro zai sami alewa 3. Saura shine abin da ya rage."
          },
          {
            "text": "Akwai ƙarin yaro 1",
            "correct": false,
            "why": "Adadin yara an ƙayyade shi ne 4. Saura yana ƙirga alewa, ba yara ba."
          },
          {
            "text": "Amsar ita ce 1",
            "correct": false,
            "why": "Adadin da aka samu shine 3 da saura 1. Ɗaya shine adadin da ya rage, ba rabon da kowanne yaro zai samu ba."
          }
        ],
        "why": "A raba, saura shine ɓangaren da ya rage wanda ba zai iya samar da wata rabo daidai ba.",
        "rule": "Raba yana neman girman kowane sashe, haɗawa cikin rukuni kuma yana neman adadin rukunai; saura yana da ma’ana dabam a kowane karatu.",
        "formula": {
          "notation": "13 ÷ 4 = 3 saura 1\nraba: kowa 3, saura alewa 1\nhaɗa cikin 4: cikakkun rukunai 3, saura 1\n156 ÷ 4 = 39",
          "meaning": "Rabo ɗaya yana ba da adadin da aka samu da saura ɗaya. Karatun ne ke yanke shawarar ko adadin da aka samu yana ƙirga girman rabo ko adadin rukunai.",
          "example": "’Yan wasa 156 a cikin ƙananan motoci 4 suna ba da ’yan wasa 39 a kowace ƙaramar mota. Haɗa ’yan wasa 156 cikin rukunai na 4 yana ba da rukunai 39 na 4."
        },
        "quickGo": {
          "prompt": "Wani koci yana da ’yan wasa 96 kuma yana cika motoci masu ɗaukar ’yan wasa 24 kowanne. Wane karatu ne wannan?",
          "choices": [
            {
              "text": "Haɗawa cikin rukuni, domin an san girman rukuni",
              "correct": true,
              "why": "Girman kowane rukuni an ƙayyade shi ne 24, kuma tambayar tana neman rukunai ko motoci nawa ake buƙata."
            },
            {
              "text": "Raba, domin an raba adadin",
              "correct": false,
              "why": "Raba yana da sanannen adadin sassa kuma yana neman girman kowane sashe. A nan an san girman sashe."
            },
            {
              "text": "Debewa, domin ’yan wasa suna fita",
              "correct": false,
              "why": "Maimaita debewa na iya wakiltar haɗawa cikin rukuni, amma karatun kai tsaye a nan rabo ne da sanannen girman rukuni."
            },
            {
              "text": "Ninkawa, domin rukunai daidai suke",
              "correct": false,
              "why": "Ninkawa za ta ƙirga jimillar daga sanannen adadin rukunai. A nan ba a san adadin rukunai ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Hanyar rubutu tana raba ta hanyar shafi kuma tana ɗaukar abin da ya rage",
      "paragraphs": [
        "Yi aiki da 156 ÷ 4 ta amfani da hanyar rubutu. Fara daga shafin ɗari. Ba a iya raba ɗari ɗaya zuwa gungun ɗari huɗu ba, don haka a mai da ita goma-goma goma. Yanzu kana da goma goma sha biyar da za a raba. Raba goma sha biyar tsakanin huɗu yana ba da goma goma uku kowanne. Goma goma uku sun rage, don haka a ɗauka zuwa shafin kaɗaici a matsayin kaɗaici talatin. Goma da aka bari zai sa amsar ta yi ƙanƙanta sosai. Ƙara kaɗaici shida da ke wurin tun da farko, kuma kana da kaɗaici talatin da shida. Raba kaɗaici talatin da shida tsakanin huɗu yana ba da kaɗaici tara kowanne. Rabon kowanne shi ne talatin da tara.",
        "Kowane mataki yana kiyaye ƙimar daidai yayin da yake canza fasalinsa. Ƙari da cirewa suna amfani da irin wannan musayar. Abin da ya rage daga wani shafi ba a taɓa yarwa ba. Ya zama goma na shafin da ke biyo baya a ƙasa, kamar yadda ƙimar wuri ke faɗi. Yar da wannan lambar ita ce kuskuren da ya fi kowa yawa a wannan hanyar. Hanyar rubutu tana ɗauka cewa kowane lamba yana zaune a nasa shafin ƙimar wuri. Haka kuma tana ɗauka cewa an sake lissafin abin da ya rage a shafin da ke ƙasa. Bincika amsar ta hanyar ninka ta da mai raba. Idan sakamakon ya dawo da lambar da ka fara da ita, to aikin da aka yi daidai ne."
      ],
      "taught": {
        "paragraphs": [
          "A hanyar rubuce, fara daga shafi na hagu ma fi nisa. Don 156 ÷ 4, ɗari ɗaya ba za ta iya zama cikakkun ɗari huɗu ba, saboda haka a musanya ta da goma-goma goma. Yanzu an raba goma-goma 15 zuwa kungiyoyi huɗu. Kowane rukunin yana samun goma-goma 3, kuma goma-goma 3 sun rage. Ka kai ragowar zuwa shafin raka'a a matsayin raka'a 30; ƙara raka'a 6 da ke wurin tuni don samun raka'a 36. Raba raka'a 36 zuwa huɗu yana ba da 9 kowanne, don haka sakamakon shine 39.",
          "Kowane mataki yana canza fasalin lamba ba tare da canza ƙimar ta ba. Mai raba shine 4, adadin rabon daidai. Watsar da ragowar zai sa amsar ta yi karami sosai, domin ragowar sashin tana da daraja har yanzu. Bincika ta hanyar ninka: 39 × 4 = 156. Idan samfurin ya dawo da adadin raba 156, rarrabuwar ta yi daidai."
        ],
        "keyTerms": [
          "hanyar rubuce",
          "ragowa",
          "kai",
          "mai raba"
        ],
        "question": "A cikin 156 ÷ 4, bayan raba goma-goma 15 da samun goma-goma 3 tare da goma-goma 3 da suka rage, me ke faruwa da goma-goma 3?",
        "choices": [
          {
            "text": "Sun zama raka'a 30 kuma suka haɗu da raka'a 6",
            "correct": true,
            "why": "Goma uku sune raka'a 30. Ƙara raka'a 6 yana ba da raka'a 36, ​​wanda ke raba zuwa huɗu kamar 9 kowanne."
          },
          {
            "text": "Ana watsar da su azaman ragowa",
            "correct": false,
            "why": "Watsar da su yana rasa 30 daga ƙimar kuma yana sanya sakamakon ya yi ƙanƙanta sosai."
          },
          {
            "text": "An rubuta su kusa da amsar",
            "correct": false,
            "why": "Dole ne a ɗauki ragowar daga shafi ɗaya zuwa shafi na gaba, ba a ajiye shi kusa da amsar ba."
          },
          {
            "text": "Sun zama raka'a 3",
            "correct": false,
            "why": "Goma uku yayi daidai da raka'a 30, ba raka'a 3 ba. Darajar wuri yana sanya kowane goma ya zama raka'a goma."
          }
        ],
        "why": "Ragowar goma-goma 3 shine raka'a 30, don haka ya shiga shafin raka'a kafin rabon na gaba.",
        "rule": "A cikin rarrabuwar rubuce, ɗauki kowace ragowa zuwa shafin gaba dama azaman sau goma ƙimar ta kuma bincika ta hanyar ninka adadin raba da mai raba.",
        "formula": {
          "notation": "156 ÷ 4:\n1 ɗari = 10 goma-goma; 10 + 5 = goma-goma 15\ngoma-goma 15 ÷ 4 = goma-goma 3, ragowa goma-goma 3\ngoma-goma 3 = raka'a 30; + 6 = raka'a 36\n36 ÷ 4 = 9\nsakamako: 39\nbincika: 39 × 4 = 156",
          "meaning": "Ana raba kowane shafi daga hagu, kuma ana sauya kowace ragowa zuwa goma na shafin na gaba kafin a ci gaba.",
          "example": "Don 96 ÷ 8, goma-goma 9 ÷ 8 yana ba da goma 1 tare da goma 1 da ya rage. Wannan ya zama raka'a 10, tare da 6 yana yin raka'a 16, kuma 16 ÷ 8 = 2. Sakamakon shine 12."
        },
        "quickGo": {
          "prompt": "Yi aikin 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "goma-goma 8 ÷ 5 = goma 1 tare da goma-goma 3 da suka rage. Sa'an nan raka'a 30 + raka'a 5 = raka'a 35, ​​kuma 35 ÷ 5 = 7, yana ba da 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Wannan yana raba kowane lambobi daban: 8 ÷ 5 da 5 ÷ 5. Yana watsi da goma-goma 3 da aka kawo."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Bincika raka'a: 35 ÷ 5 = 7, ba 6 ba."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Bincika ninkawa: 15 × 5 = 75, ba 85 ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rarraba ba kullum yake rage adadi ba",
      "paragraphs": [
        "Rarraba da wani lamba da ta fi daya yana rage adadin. Rarraba da lamba da ke kasa da daya yana sa ta zama babba. Ka tambayi kanka sau nawa rabin ya shiga cikin 47. Kowace cikakkiyar lamba tana dauke da rabi biyu, don haka cikakkun lamba 47 na dauke da rabi 94. Sakamakon 94 ya fi 47 da ka fara da shi girma, kuma hakan daidai ne. Akasin haka, cire tabbatacciyar lamba kullum yana rage tabbatacciyar lamba. Rarraba ya dogara ne da girman mai raba. Ka kwatanta mai raba da daya kafin ka yanke shawarar wane girman za ka sa ran gani. Wannan dabi'ar tana maidani hasashenka zuwa wani hasashen da za ka iya gwadawa.",
        "Kudi suna nuna yadda ci gaban ke zuwa cikin lamba ta dubu ko goma. Ka raba fam uku tsakanin mutane hudu. Kowane mutum yana samun pence saba'in da biyar, ba fam uku ba. Fam din suna komawa wuri na dari, kuma hanyar rubutu tana ci gaba bayan maki na decimal. Ka tuna cewa rarraba da 0.5 ba daya bane da rabawa biyu. Rabawa 47 zuwa biyu yana ba da 23.5, yayin da 47 ÷ 0.5 ke ba da 94. Sakamako mai saura ba lamba ce ta decimal ba tukuna. Don bincika kowane rarraba, ninka sakamakon da mai raba. Sanya saura idan akwai daya. Sakamakon ya kamata ya dawo da lambar da ka fara da ita."
      ],
      "taught": {
        "paragraphs": [
          "Rarraba da lamba da ta fi 1 yana sa adadin ya ragu. Rarraba da lamba ƙasa da 1 yana sa ya ƙaru, domin fiye da ɗaya daga mai rabawa yana shiga kowane cikakken abu. A cikin 47 ÷ 0.5, kowane cikakken abu yana ɗauke da rabi biyu, don haka 47 yana ɗauke da rabi 94. Adadin rabo ya fi abin da ake rabawa 47 girma, kuma wannan daidai ne.",
          "Kwatanta mai rabawa da 1 kafin ka yi hasashen girman sakamakon. Saura bai zama gidan goma ba tukuna: 13 ÷ 4 = 3 saura 1 yana daidai da 3.25 domin saura 1 ya zama goma 10, raba shi cikin huɗu yana ba da goma 2, kuma sauran goma 2 sun zama ɗari 20, raba shi cikin huɗu yana ba da ɗari 5. Duba rarrabawa ta hanyar ninka adadin rabo da mai rabawa (kuma ƙara saura idan akwai)."
        ],
        "keyTerms": [
          "adadin rabo",
          "mai rabawa",
          "abin da ake rabawa",
          "saura"
        ],
        "question": "Menene 47 ÷ 0.5?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Kowane cikakken abu yana ɗauke da rabi biyu, don haka cikakkun abubuwa 47 suna ɗauke da rabi 47 × 2 = 94."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Wannan yana raba 47 cikin rabi. Rarraba da 0.5 yana tambayar rabi nawa ne suka shiga, wanda ya saba da raba cikin rabi."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Wannan yana ƙara 0.5 a 47. Rarraba da 0.5 yana ƙidaya rabi, ba ƙara rabin ba."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Wannan yana rarrabawa da 5 maimakon 0.5. Rarraba da 0.5 ninkawa da 2 ne, wanda ke ba da 94."
          }
        ],
        "why": "Rarraba da 0.5 daidai yake da ninkawa da 2, domin kowane cikakken abu yana ɗauke da rabi biyu.",
        "rule": "Rarraba da lamba ƙasa da 1 yana ba da adadin rabo da ya fi abin da ake rabawa girma; kwatanta mai rabawa da 1 kafin ka yi hasashe.",
        "formula": {
          "notation": "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\nduba: 94 × 0.5 = 47\n13 ÷ 4 = 3 saura 1 = 3.25\n3 ÷ 4 = 0.75",
          "meaning": "Rarraba da rabi ɗaya ninkawa da jujutarsa 2 ne. Saura yana ci gaba cikin ginshiƙan goma ta hanyar ɗaukar goma na ginshiƙi na gaba.",
          "example": "Fam uku da aka raba tsakanin mutum huɗu yana ba da pence saba'in da biyar ga kowanne, 0.75, ba fam uku ba. Saura ya wuce cikin goma da ɗari."
        },
        "quickGo": {
          "prompt": "Ba tare da lissafi ba, shin 80 ÷ 0.4 ya fi 80 girma ko ya fi ƙanƙanta?",
          "choices": [
            {
              "text": "Ya fi girma",
              "correct": true,
              "why": "Mai rabawa 0.4 yana ƙasa da 1, don haka fiye da ɗaya daga mai rabawa yana shiga kowane cikakken abu. Adadin rabo ya fi 80 girma."
            },
            {
              "text": "Ya fi ƙanƙanta",
              "correct": false,
              "why": "Rarraba yana rage adadi ne kawai idan mai rabawa ya fi 1 girma. A nan 0.4 yana ƙasa da 1."
            },
            {
              "text": "Daidai",
              "correct": false,
              "why": "Rarraba da 0.4 yana canza adadin. Rarraba da 1 ne kawai ke barin shi daidai."
            },
            {
              "text": "Ba za a iya tantancewa ba tare da lissafi ba",
              "correct": false,
              "why": "Kwatanta mai rabawa 0.4 da 1: ƙasa da 1 na nufin adadin rabo mafi girma."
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
      "body": "Lissafin yana nuna yadda aka raba 156 zuwa ƙungiyoyi huɗu daidai, inda kowane rukuni ya sami 39 ba tare da saura ba; hanyar ginshiƙi tana ɗaukar saura daga ɗari zuwa goma.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Ɗari ɗaya ya koma goma guda goma, wato goma sha biyar goma. Raba goma sha biyar goma ya bar goma uku. Waɗannan sun koma talatin ɗaya, su haɗu da shida, su ba da talatin da shida ɗaya don rabawa cikin huɗu."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Wani murabba'i mai ɗauke da murabba'ai 156, an yanke shi zuwa ginshiƙai huɗu daidai. Hoton yana nuna kowane ginshiƙi yana ɗauke da murabba'ai talatin da tara.",
      "notation": "4 × 39 = 156",
      "caption": "Hoton yana nuna alaƙar jujuyar aiki. Ginshiƙai huɗu na talatin da tara suna yin 156 da rabawa ta fara da shi. Rabawa da ninkawa suna bayyana wannan murabba'i ɗaya daga kwatance biyu."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Layin lambobi yana nuna tsalle huɗu daidai na 39 daga 0 zuwa 156; mai rabawa shi ne 4 kuma kowane tsalle 39 ne, don haka adadin rabo shi ne 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Kowane tsalle rukuni ɗaya ne na talatin da tara, kuma tsalle huɗu daidai sun kai 156. Yawan tsalle shi ne mai rabawa 4, kuma girman kowane tsalle shi ne adadin rabo 39. Gwajin 4 × 39 = 156 yana amfani da su duka."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "A yi lissafin 156 raba 4.",
      "steps": [
        {
          "move": "Fara daga ginshiƙin ɗari. Ɗari ɗaya ba zai iya yin cikakkun ɗari huɗu ba. Mayar da shi goma guda goma.",
          "why": "Raba yana tafiya ginshiƙi ɗaya bayan ɗaya, daga hagu. Ginshiƙin da ba zai rabu ba ana musanya shi, ba a tsallake shi ba. Tsallake shi zai ɓatar da ɗari ɗaya a hankali."
        },
        {
          "move": "Raba goma sha biyar goma cikin huɗu. Kowane rabo yana samun goma uku. Goma uku sun rage.",
          "why": "Goma uku sau huɗu goma sha biyu ne. Uku sun rage. Wannan saura na goma ne, don haka a canza shi kafin ginshiƙin ɗaya."
        },
        {
          "move": "Canza goma uku zuwa talatin ɗaya. Ƙara shida ɗayan. Raba talatin da shida cikin huɗu, wanda ke ba da tara.",
          "why": "Talatin da shida ɗaya cikin sassa huɗu daidai suna ba da tara a kowane sashe. Canza saura yana kiyaye lambar ƙarshe daidai, ba ta rasa uku ba."
        },
        {
          "move": "Amsar ita ce 39. Gwada ta hanyar ninka 39 da 4, wanda ke ba da 156.",
          "why": "Gwajin yana komar da farkon. Wannan shi ne abin da alaƙar jujuyar aiki ke alkawari idan aikin daidai ne."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "A yi lissafin 47 raba 0.5, sannan a bayyana dalilin da ya sa amsar ta fi 47 girma.",
      "steps": [
        {
          "move": "Karanta rabawa a matsayin rukuni. Nawa ne rabin-rabi ke shiga cikin 47?",
          "why": "Karanta a matsayin rukuni yana nuna girman amsar kafin kowane lissafi. Raba da rabi ba yanki 47 zuwa rabi ba ne."
        },
        {
          "move": "Kowane cikakke yana ɗauke da rabi biyu. Don haka cikakku 47 suna ɗauke da ƙungiyoyi 47 na rabi biyu.",
          "why": "Alaƙar da ke tsakanin cikakke da rabinsa daidai ce. Ba a buƙatar rance. Ninka da biyu shi ne wannan lissafin da aka rubuta wani hanya."
        },
        {
          "move": "Amsar ita ce 94. Gwada ta hanyar ninka 94 da 0.5, wanda ke ba da 47.",
          "why": "Gwajin yana komar da farkon. Yana kuma tabbatar da kwatance: mai rabawa ƙasa da ɗaya yana ba da amsa mafi girma."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Rarrabawa koyaushe tana rage lamba. Don haka amsar da ta fi farkon girma dole ta zama ba daidai ba ce.",
      "whyItFails": "Rabawa tana tambaya nawa ne na mai rabawa zai shiga cikin adadin. Idan mai rabawa ƙasa da ɗaya ne, fiye da ɗaya yana shiga cikin kowane cikakke. Don haka amsar ta fi adadin girma. 47 raba 0.5 = 94, domin kowane cikakke yana ɗauke da rabi biyu. Ƙin wannan amsar yana watsar da sakamako daidai.",
      "correction": "Kwatanta mai rabawa da ɗaya kafin ka yi hasashe. Idan ya fi ɗaya, amsar tana ƙarami. Idan ƙasa da ɗaya, tana girma. Idan daidai da ɗaya, ba ta canzawa. Sa'an nan hasashen yana gwada lissafin maimakon yaƙi da shi.",
      "contrast": {
        "wrong": "47 ÷ 0.5 dole ne ya zama ƙasa da 47, don haka amsar ita ce 23.5",
        "right": "47 ÷ 0.5 = 94, domin kowane cikakke yana ɗauke da rabi biyu"
      }
    },
    {
      "id": "m2",
      "belief": "Ana iya watsar da saura. Ko kuma ana iya sa shi bayan aya, don haka 13 raba 4 shi ne 3.1.",
      "whyItFails": "Sauran yana ƙidaya ɗaya, ba goma ba. Ɗaya da ya rage daga goma sha uku da aka raba cikin sassa huɗu kwata ne. Kwata ɗaya ne na cikakken na gaba. Don haka cikakkiyar amsar ita ce 3.25, ba 3.1 ba. Watsar da shi yana rasa kwata na adadin.",
      "correction": "Canza saura zuwa ginshiƙi na ƙasa. Cikakke ɗaya yana zama goma-goma guda goma. Idan aka raba cikin huɗu, hakan yana ba da goma biyu kuma goma biyu sun rage. Ci gaba, amsar ita ce 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, rubuta sauran 1 a matsayin goma",
        "right": "13 ÷ 4 = 3 saura 1 = 3.25, domin sauran cikakke ɗaya ne"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "A yi lissafin 96 raba 8.",
      "hint": "Fara daga goma. Shin goma 9 za a iya raba su cikin sassa 8 daidai?",
      "answer": "12, domin goma 8 suna ba da goma ɗaya kowanne da goma ɗaya ya rage, wanda ya koma 16 ɗaya",
      "feedback": {
        "correct": "An canza sauran daga ginshiƙin goma, ba a watsar da shi ba.",
        "incorrect": "Goma tara da aka raba cikin takwas suna ba da goma ɗaya kowanne. Goma ɗaya ya rage, wanda shi ne ɗaya goma sha shida."
      }
    },
    {
      "id": "p2",
      "prompt": "Ana raba alewa goma sha uku tsakanin yara huɗu. Nawa kowane zai samu, kuma me zai faru da abin da ya rage?",
      "hint": "Yi shawara ko tambaya rabawa ce ko tara ƙungiyoyi. Sannan ka yi maganin saura.",
      "answer": "Uku kowanne da ɗaya ya rage; ba a iya raba abin da ya rage ba tare da yanka shi ba",
      "feedback": {
        "correct": "An karanta sauran, ba a yi lissafinsa kawai ba.",
        "incorrect": "Uku uku huɗu suna yin goma sha biyu. Alewa ɗaya ya rage, kuma tambayar ita ce me yake nufi a nan."
      }
    },
    {
      "id": "p3",
      "prompt": "Ba tare da lissafi ba, 250 raba 5 ya fi 250 girma ko ya ƙarami?",
      "hint": "Kwatanta mai rabawa da ɗaya kafin ka yi hasashe.",
      "answer": "Ya ƙarami, domin mai rabawa ya fi ɗaya girma kuma an yanke adadin cikin sassa biyar",
      "feedback": {
        "correct": "Hasashen yana ba da girman da za a gwada amsar da shi.",
        "incorrect": "Raba da biyar yana yanka 250 cikin sassa biyar. Amsar dole ta zama ƙarami."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "A yi lissafin 252 a raba da 7.",
      "modelAnswer": "36",
      "marking": [
        "Ya mai da ɗaruruwan biyu zuwa goma-goma ashirin, wanda ya zama goma-goma ashirin da biyar da za a raba.",
        "Ya mai da saura daga ginshiƙin goma zuwa ɗaya maimakon ya bar shi."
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
      "prompt": "Wani ɗalibi ya ce 36 a raba da 0.5 dole ne ya zama ƙasa da 36, domin rabawa yana rage lambobi, sannan ya rubuta 18. Ka bayyana abin da ba daidai ba kuma ka ba da amsar daidai.",
      "modelAnswer": "Rabawa yana tambayar sau nawa abin da ake rabawa da shi ya shiga cikin adadin, don haka sakamakon rabawa yana ƙasa ne kawai idan abin da ake rabawa da shi ya fi ɗaya. Rabin yana shiga kowane cikakke sau biyu, don haka cikakke 36 suna ɗauke da rabi 72, amsar kuma ita ce 72. Ɗalibin ya raba 36 da rabi maimakon ya ƙidaya rabi, kuma idan aka ninka 72 da 0.5 ana samun 36, wanda ke tabbatar da amsar daidai.",
      "marking": [
        "Ya bayyana cewa rabawa da lamba ƙasa da ɗaya yana ba da sakamako mafi girma.",
        "Ya bayyana fassarar haɗawa: rabi biyu suna shiga cikin kowane cikakke.",
        "Ya ba da 72 kuma ya tabbatar da shi ta ninka shi da 0.5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Akwai fensila 96 a aji. Wani ɗalibi ya ce 'a raba su cikin kasko 8 daidai' wani kuma ya ce 'a yi fakiti na 8'. Dukansu sun samu 12. Ka bayyana ma'anar kowace tambaya. Ka faɗi yadda ake fassarar saura a kowane yanayi.",
      "modelAnswer": "Raba cikin kasko 8 yana tambayar fensila nawa za su shiga kowane kasko: 12 a kowane kasko. Yin fakiti na 8 yana tambayar fakiti nawa za a iya cikawa: fakiti 12. Idan da fensila 100, raba cikin kasko 8 zai ba da 12 kowanne da saura 4 da za a raba, yayin da fakiti na 8 zai ba da fakiti 12 cikakke da fensila 4 da ba za su isa wani fakiti ba. Lissafin ɗaya ne; amma ma'anar saura ba ɗaya ba ce.",
      "marking": [
        "Ya bambance rabawa (adadin sassa da aka sani) da haɗawa (girman sashe da aka sani).",
        "Ya ba da 12 a dukkan fassarar biyu.",
        "Ya fassara saura daban: ragowar adadi a wani yanayi da rukunin da ba a cika ba a wani."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "A yi lissafin 263 a raba da 6, a ba da sakamakon rabawa da saura.",
      "modelAnswer": "43 da saura 5",
      "marking": [
        "Ya raba goma-goma kuma ya mai da saura zuwa ɗaya.",
        "Ya ba da 43 da saura 5, sannan ya tabbatar da 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 remainder 5",
          "43 r 5",
          "43r5",
          "43 da saura 5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Wata makaranta tana da takardu 1,250 da injin kwafi da ke amfani da takardu 25 a kowane ɗan littafi. Ma'aikata kuma suna son raba takardun daidai tsakanin ƙungiyoyin shekara biyar. Wace tambaya takardun ba za su iya amsawa sau biyu ba, kuma menene ma'anar saura a kowane yanayi?",
      "whyItTransfers": "Ɗalibin dole ne ya zaɓi tsakanin fassarar rabawa biyu na adadi ɗaya, kuma ya fassara saura daban a kowane. Wannan zaɓi shi ne babban manufar darasin, kuma ba a ganinsa a cikin lissafi kawai.",
      "answer": "Takardun suna rarrabuwa daidai ta hanyoyi biyu: 1,250 a raba da 25 shine ɗan littafi 50, 1,250 kuma a raba da 5 shine takardu 250 ga kowane rukunin shekara. Idan lambobin ba su rabu daidai ba, takarda da ta saura za ta zama sashe na ɗan littafi da ba a iya amfani da shi a fassarar farko, amma a fassarar biyu takarda ce da har yanzu za a iya rabawa.",
      "marking": [
        "Ya ba da sakamakon rabawa biyu, 50 da 250.",
        "Ya ambaci fassarar da aka yi amfani da ita a kowane yanayi: haɗawa da rabawa.",
        "Ya bayyana ma'anar saura a kowane fassarar."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "A yi lissafin 84 a raba da 7.",
      "answer": "12, domin bakwai sau goma sha biyu tamanin da huɗu ne.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Menene 13 a raba da 4, a sigar desimal?",
      "answer": "3.25, domin saura ɗaya shine kashi ɗaya cikin huɗu na cikakke na gaba.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "An tattara littattafai 257 cikin akwatuna na 6. A yi lissafin adadin akwatunan da suka cika, kuma a bayyana ma'anar saura a nan.",
      "answer": "Akwatuna 42 cikakke da littattafai 5 a saura: 42 sau 6 shine 252. Sauran ba zai iya yin wani akwati cikakke ba, amma har yanzu littattafai biyar ne na gaske da suke buƙatar wurin ajiya.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya bayyana rabawa da haɗawa kuma ka fassara saura a kowace?",
    "Za ka iya amfani da rubutaccen rabawa kuma ka kai kowane saura zuwa ginshiƙi na gaba?",
    "Za ka iya hasashen ko sakamakon rabawa zai fi girma ko ƙasa daga abin da ake rabawa da shi?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana sanar da rabon kowane ginshiƙi da sauransa tare, don haka adadin da aka kai ana jin sa a matsayin sashe na ginshiƙi na gaba maimakon lamba da ta ɓace."
    },
    {
      "need": "dyslexia",
      "alternative": "An shimfiɗa hanyar rubutu cikin ginshiƙai masu suna, tare da rubuta sauran da aka mai da shi a ginshiƙi na gaba, wanda ya yi daidai da samfurin yanki da ke gefensa."
    },
    {
      "need": "motor",
      "alternative": "Ana iya amsa rabawar ta hanyar shigar da sakamakon rabawa da saura na kowane ginshiƙi daban, don haka ba a buƙatar tsarin dogon rabawa guda ɗaya."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Duk bayani, misalai, ayyukan horo da kuma gwaje-gwajen da ke cikin wannan darasi na OpenMind ne."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakar abin da aka haɗa bisa ga abin cikin darasin lissafi na GCSE da aka buga game da lambobi.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar Manhajar OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "ha",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Hausa teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const HAUSA_TITLE = "Rarrabawa";
