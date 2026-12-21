import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: subtraction and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "An fassara abin da ya kamata a koya bisa ga abubuwan da aka buga; ba a sake buga rubutun shirin ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cire lamba ɗaya daga wata ta amfani da hanyar rubutu, tare da musayar guda goma idan ba za a iya rage lamba a shafi ɗaya ba.",
      "evidence": "Dalibi ya warware 63 minus 28 a matsayin 35 kuma ya nuna musayar goma a shafin raka'a, maimakon juyar da lambobin don guje wa musayar."
    },
    {
      "statement": "Faɗin abin da amsar ragewa ke nufi, da zaɓar tsakanin cirewa da nemo bambanci.",
      "evidence": "Dalibi ya amsa tambayar 'nawa ne ya rage' da tambayar 'nawa ne bambancin' tare da lissafi iri ɗaya, kuma ya faɗi wane karatu tambayar ta nema."
    },
    {
      "statement": "Duba ragewa ta hanyar ƙara amsar, da kuma yin kiyasin farko.",
      "evidence": "Dalibi ya duba 300 minus 47 a matsayin 253 ta hanyar ƙara 253 da 47, kuma ya ƙi amsar da ta fi yawan farko."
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
        "question": "A cikin 63, menene darajar 6 kuma menene darajar 3?",
        "answer": "6 darajarta sittin ne kuma 3 darajarta uku ne, saboda matsayin da suke ciki.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Idan ka raba goma ɗaya zuwa raka'a, raka'a nawa ka yi?",
        "answer": "Raka'a goma, saboda goma ɗaya ita ce raka'a goma da aka rubuta a cikin alama ɗaya.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Menene 35 da 28?",
        "answer": "63. Dubawa a ƙarshen ragewa yana ƙara amsar baya, don haka dole ne wannan gaskiyar ta kasance. Idan ba haka ba, ƙara goma da raka'a daban da ƙidaya ko da lissafin rubutu, sannan koma ga ragewa.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani tulu yana ɗauke da 63 na ƙwallo: 40 ja da 23 shuɗi. Tambaya ɗaya tana tambayar nawa ne na ƙwallon ba shuɗi ba. Wata kuma tana tambayar nawa ne ƙwallon ja suka fi na shuɗi. Dukansu tambayoyin suna amfani da ragewa, amma abin da kake farawa da shi da ma'anar amsar sun bambanta.",
    "why": "Ragewa tana juya ƙarawa, don haka ƙara amsar baya yana duba aikin. Hanyar rubutu ita ce hanyar shafi tare da sabon motsi ɗaya: lokacin da shafi ba zai iya rasa lambarsa ba, musanya ɗaya daga shafi na gaba don raka'a goma. Ba wa adadin biyu suna da farko yana gaya maka wane karatu na lissafi kake bukata."
  },
  "explanation": [
    {
      "heading": "Tambayoyi biyu, lissafi ɗaya",
      "paragraphs": [
        "Ragewa tana amsa nau'ikan tambayoyi biyu, kuma dukansu suna amfani da alamar minus ɗaya. Na farko yana tambayar abin da ya rage bayan an cire wani sashi. Daga jakar 63 na ƙidaya, ɗaukar 23 yana barin 40. Na biyu yana tambayar tazarar da ke tsakanin adadi biyu. Ja ya sami maki 40 kuma shuɗi ya sami maki 23. Tazarar maki 17 ne. A tambaya ta farko lamba ta farko ita ce 63, duka. A ta biyu lamba ta farko ita ce 40, sashi mafi girma. Yanke shawarar wace tambaya ake tambayar kafin zaɓar lambobin. Kalmomin da ke kusa da lambobin yawanci suna faɗin wanne ne.",
        "Wasu misalai biyu suna nuna karatu guda biyu. Bas ɗaya yana ɗauke da mutane 52 kuma 19 suka sauka a tasha. Wannan shi ne 52 − 19 = 33 mutane har yanzu suna cikin bas. Sam ya tara fam 52 kuma Tom ya tara fam 19. Wannan shi ne 52 − 19 = 33 fam fiye da haka. Lambobin da amsar sun dace, amma tambayar ta bambanta. Tambayar 'nawa ya rage' tana cire sashi daga duka. Tambayar 'nawa ne ya fi' tana auna nisa a kan layi. Ba wa adadin biyu suna da farko yana sa karatu na biyu kada a rasa shi."
      ],
      "taught": {
        "paragraphs": [
          "Ragewa tana amsa tambayoyi biyu tare da alamar minus ɗaya. Tambayar 'cirewa' tana farawa da duka kuma tana cire sashi: mutane 52 a cikin bas, 19 suka sauka, kuma 52 − 19 = 33 suka rage. Tambayar 'bambanci' tana kwatanta adadi biyu kuma tana nemo tazara: fam 52 da aka tara a kan fam 19 da aka tara shi ne 52 − 19 = 33 fam fiye da haka.",
          "Lambobin na iya zama iri ɗaya yayin da ma'anar ta canza. A tambayar cirewa lamba ta farko ita ce duka. A tambayar bambanci lamba ta farko ita ce sashi mafi girma. Karanta kalmomin da ke kusa da lambobin kuma ka ambaci abin da ake cirewa ko kwatantawa kafin lissafi."
        ],
        "keyTerms": [
          "ragewa",
          "bambanci",
          "duka"
        ],
        "question": "Bas yana ɗauke da mutane 52 kuma 19 suka sauka. Wane lissafi ne ke nemo nawa ne suka rage?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Farawa da duka 52 da cire 19 yana barin mutane 33 a cikin bas."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Ƙarawa zai ƙara yawan mutanen. 19 suka sauka, don haka dole a cire su."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Wannan yana cire duka daga sashi kuma yana ba da lamba marar kyau. Duka 52 ne ya fara zuwa."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "Rarrabawa yana raba ko rukunin adadi. Wannan tambayar tana cire sashi daga duka."
          }
        ],
        "why": "Tambayar cirewa tana cire sashi daga duka; tambayar tazara tana cire ƙaramin adadi daga mafi girma.",
        "rule": "Ragewa tana nemo abin da ya rage bayan an cire sashi ko bambanci tsakanin adadi biyu, kuma kalmomin suna gaya maka wanne ne ake so.",
        "formula": {
          "notation": "cirewa: 52 − 19 = 33 ya rage\nbambanci: 52 − 19 = 33 ya fi\nmutane 52 a cikin bas, 19 suka sauka\nSam yana da £19, Tom yana da £52: £33 tazara",
          "meaning": "Ragewa ɗaya tana ba da karatu biyu. A karatun cirewa duka yana fara zuwa; a karatun bambanci adadi mafi girma yana fara zuwa.",
          "example": "Tom ya tara £52 kuma Sam £19. Tazarar ita ce £52 − £19 = £33, don haka Tom yana da £33 fiye da haka."
        },
        "quickGo": {
          "prompt": "Tulu yana da 63 na ƙwallo, 23 daga cikinsu shuɗi. Wane lissafi ne ke ba da nawa ne ba shuɗi ba?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "Duka shi ne 63 kuma sashin shuɗi shi ne 23, don haka sashin da ba shuɗi ba shi ne 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Wannan yana cire duka daga sashi. Duka 63 ne dole ya fara zuwa."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Ƙarawa yana ba da jimla mafi girma fiye da tulu. Ƙwallon da ba shuɗi ba su ne sashin da ya rage, don haka cire."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Wannan yana tambayar nawa ne rukuni na 23 suka dace a cikin 63, ba nawa ne na ƙwallo suka rage ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Musayar ita ce kishiyar ɗauka",
      "paragraphs": [
        "Don lambobi mafi girma, jera lambobin a shafuka bisa ga darajar matsayi. Fara da shafin raka'a a dama. A 63 − 28, lambar raka'a ita ce 3 kuma dole ta rasa 8. Ba za ka iya ɗaukar 8 raka'a daga 3 raka'a ba. Musanya goma ɗaya daga shafin goma don raka'a goma. Shafin goma yana faɗuwa daga 6 zuwa 5. Shafin raka'a yana tashi daga 3 zuwa 13. Yanzu cire: 13 − 8 = 5. Sannan 5 − 2 = 3 goma. Don haka 63 − 28 = 35. Duba ta hanyar ƙara baya: 35 + 28 = 63.",
        "Musaya tana canza fom ɗin lamba, ba girmanta ba. Goma ɗaya da raka'a goma darajarsu ɗaya. Don haka goma 6 da raka'a 3 sun dace da goma 5 da raka'a 13. Ƙaramin 1 da aka rubuta kusa da shafin raka'a yana alamar musayar. Yana nuna wa mai karatu na gaba inda ƙarin raka'a suka fito. Hanyar shafi tana ɗauka cewa kowane lamba yana zaune a cikin shafinsa na darajar matsayi. Hakanan tana ɗauka cewa kowane shafi yana ɗauka ne kawai bayan ya wuce tara. Lokacin da shafin goma ya zama sifiri, duba wuri ɗaya ƙarin hagu. A 300 − 47 babu goma da za a musanya. Juya ɗari ɗaya zuwa goma goma, sannan goma ɗaya zuwa raka'a goma. Shafin ɗari yana riƙe 2 kuma goma suna riƙe 9. Sannan 10 − 7 = 3 a cikin raka'a. Goma suna ba da 9 − 4 = 5. Don haka 300 − 47 = 253.",
        "Adadin goma suna amfani da shafuka iri ɗaya, tare da goma-ɓangare da ɗari-ɓangare da aka ƙara a dama. Ba lambobin biyu adadin wurare iri ɗaya da farko. Rubuta 4.2 a matsayin 4.20 kafin ka cire 1.65. Shafin ɗari-ɓangare yana riƙe 0 kuma dole ya rasa 5. Musanya goma-ɓangare ɗaya don ɗari-ɓangare goma. Shafin goma-ɓangare yana faɗuwa daga 2 zuwa 1. Ɗari-ɓangare suna zama 10. Na gaba shafin goma-ɓangare yana riƙe 1 kuma dole ya rasa 6. Musanya raka'a ɗaya don goma-ɓangare goma. Raka'a suna faɗuwa daga 4 zuwa 3. Goma-ɓangare suna zama 11. Don haka 10 − 5 = 5. Sannan 11 − 6 = 5. Kuma 3 − 1 = 2. Don haka 4.20 − 1.65 = 2.55. Jera alamomin goma-ɓangare kuma amsar tana kiyaye matsayinta."
      ],
      "taught": {
        "paragraphs": [
          "Rubuta lambobi mafi girma a shafuka bisa ga darajar matsayi kuma fara da raka'a. A 63 − 28 shafin raka'a ba zai iya ɗaukar 8 daga 3 ba. Musanya goma ɗaya daga shafin goma don raka'a goma. Shafin goma yana faɗuwa daga 6 zuwa 5 kuma shafin raka'a yana tashi daga 3 zuwa 13. Yanzu 13 − 8 = 5 raka'a kuma 5 − 2 = 3 goma, yana ba da 35.",
          "Musaya tana kiyaye darajar iri ɗaya saboda goma ɗaya tana daidaita raka'a goma. Ita ce kishiyar motsin ɗauka da aka yi amfani da shi a ƙarawa. Lokacin da shafi ya zama sifiri, duba wuri ɗaya ƙarin hagu: a 300 − 47, juya ɗari ɗaya zuwa goma goma, sannan goma ɗaya zuwa raka'a goma, yana ba da 253. Adadin goma suna amfani da shafuka iri ɗaya bayan jera alamomin goma-ɓangare, don haka 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "musaya",
          "kishiya",
          "shafi"
        ],
        "question": "A 63 − 28, me ya sa dole ka musanya kafin ka rage?",
        "choices": [
          {
            "text": "Shafin raka'a ba zai iya ɗaukar 8 daga 3 ba",
            "correct": true,
            "why": "Goma ɗaya ana musanya don raka'a goma, don haka raka'a suna zama 13 kuma 13 − 8 ana iya yin shi."
          },
          {
            "text": "Saboda lambar goma ta fi girma",
            "correct": false,
            "why": "Goma suna lafiya. Matsalar tana cikin shafin raka'a, inda 3 ya kasa 8."
          },
          {
            "text": "Don sanya amsar ta fi girma",
            "correct": false,
            "why": "Musayar ba ta canza darajar 63 ba. Tana canza fom ɗin rubutu zuwa goma 5 da raka'a 13."
          },
          {
            "text": "Saboda ragewa koyaushe tana farawa da lambar mafi girma",
            "correct": false,
            "why": "Ɗaukar ƙaramin lamba daga mafi girma yana ba da amsar da ba ta dace ba. Musanya daga shafi na gaba maimakon haka."
          }
        ],
        "why": "Lokacin da lambar sama ta fi ƙanƙanta, musanya raka'a ɗaya daga shafin hagu don goma a shafin yanzu.",
        "rule": "Lokacin da ba za a iya rage shafi ba, musanya ɗaya daga shafi na gaba hagu don goma na shafin yanzu.",
        "formula": {
          "notation": "63 − 28:\n6 goma 3 raka'a = 5 goma 13 raka'a\n13 − 8 = 5 raka'a\n5 − 2 = 3 goma\n63 − 28 = 35\nduba: 35 + 28 = 63",
          "meaning": "Goma ɗaya yana zama raka'a goma, don haka adadin yana zama 63 yayin da shafin raka'a yana da isasshen abin da za a rage daga ciki.",
          "example": "Don 300 − 47, musanya ɗari ɗaya don goma goma, sannan goma ɗaya don raka'a goma: 10 − 7 = 3 raka'a da 9 − 4 = 5 goma, yana ba da 253."
        },
        "quickGo": {
          "prompt": "Warware 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Musanya goma ɗaya: 4 goma da 12 raka'a. Sannan 12 − 7 = 5 raka'a da 4 − 3 = 1 goma, yana ba da 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Wannan ya ɗauki ƙaramin lamba daga mafi girma a kowane shafi: 7 − 2 = 5 da 5 − 3 = 2. Rage a sauran tsari bayan musaya."
            },
            {
              "text": "115",
              "correct": false,
              "why": "Musayar tana canza 52 zuwa 4 goma da 12 raka'a, ba zuwa 115 ba. Sannan 12 − 7 = 5 da 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Duba raka'a: 12 − 7 = 5, ba 6 ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Amsar tana dubuwa, saboda aikin yana da kishiya",
      "paragraphs": [
        "Layin lamba yana juya ragewa zuwa tsalle. Don 40 − 23, fara a 23 kuma yi tsalle har zuwa 40. Yi tsalle 7 don isa 30, sannan 10 ƙarin don isa 40. Tsalle biyu suna yin 17, tazarar. Ƙidaya sama tana ɗauka cewa lambobi biyu suna zaune a kan layi ɗaya. Tana aiki don tazara da don canji daga sayayya. Shago yana ɗaukar 23 fam daga bayanin fam 40. Ƙidaya sama daga 23 zuwa 40 kuma ba da 17 fam baya.",
        "Ragewa ita ce kishiyar ƙarawa. Ƙara amsar baya dole ya sauka a farawa. Idan 300 − 47 = 253, to 253 + 47 = 300. Dubawa da ya rasa farawa yana nuna zamewa a shafi ɗaya. Kiyasin yana ba da hanyar tsira ta biyu. Zagaya farko: 300 − 50 = 250. Amsa kusa da 250 tana da girman da ya dace. Amsa mafi girma fiye da farawa ba za ta iya zama daidai ba. Wannan gaskiya ne lokacin da aka cire adadi mai kyau. Ɗaukar fiye da abin da ka fara da shi yana ba da amsa marar kyau. Misali, 12 − 20 = −8. Wannan an ba da izini, kuma yana nufin duka ya yi ƙanƙanta. Karanta tambayar sake kafin karɓar ta. Duba alamar da hankali kamar lambobin."
      ],
      "taught": {
        "paragraphs": [
          "Ragewa ita ce kishiyar ƙarawa. Ƙara amsar baya zuwa lambar da aka cire kuma dole ne ka koma farawa. Idan 300 − 47 = 253, to 253 + 47 = 300, don haka lissafin yana dubawa. Layin lamba yana nuna abu ɗaya kamar ƙidaya sama daga ƙaramin adadi zuwa mafi girma.",
          "Kiyasin yana ba da duba na biyu a kan girma. Don 300 − 47, zagaya zuwa 300 − 50 = 250, don haka amsa kusa da 250 ita ce abin dogara. Lokacin da aka cire adadi mai kyau daga farawa mai kyau, amsar dole ta fi ƙanƙanta fiye da farawa. Ɗaukar fiye da abin da kake da shi yana ba da sakamako marar kyau, kamar 12 − 20 = −8, wanda aka ba da izini kuma yana nufin duka ya yi ƙanƙanta."
        ],
        "keyTerms": [
          "kishiya",
          "kiyasin",
          "marar kyau"
        ],
        "question": "Wace ƙarawa ce ke duba 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Ƙara adadin da aka cire baya zuwa amsar yana mayar da farawa, don haka ragewa daidai take."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Wannan yana ƙara 47 zuwa farawa maimakon zuwa amsar. Ba ya duba ragewa."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Wannan yana cire 47 sake maimakon ƙara shi baya. 253 − 47 ne 206, ba 300 ba."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Babu aikin ko lambobin da aka jera don mayar da farawa."
          }
        ],
        "why": "Ƙara adadin da aka cire zuwa amsar dole ya mayar da lambar farawa.",
        "rule": "Ƙara amsar baya zuwa adadin da aka cire don duba ragewa, kuma yi amfani da kiyasi don ƙin amsa mai girman da ba ta dace ba.",
        "formula": {
          "notation": "300 − 47 = 253\nduba: 253 + 47 = 300\nkiyasin: 300 − 50 = 250\n4.20 − 1.65 = 2.55\nduba: 2.55 + 1.65 = 4.20",
          "meaning": "Aikin kishiyar yana mayar da farawa. Zagaya zuwa lambobi kusa yana duba cewa amsar ita ce girman da ya dace.",
          "example": "Amsa sama da 300 don 300 − 47 ba za ta iya zama daidai ba, saboda an cire adadi mai kyau. Kiyasin 250 yana nuna amsa kusa da 253."
        },
        "quickGo": {
          "prompt": "Wace ƙarawa ce ke tabbatar da cewa 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Ƙara adadin da aka cire 46 zuwa amsar 35 yana mayar da farawa 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Wannan yana ƙara amsar zuwa farawa. Dubawa dole ya ƙara amsar zuwa adadin da aka cire."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Cire amsar ba ya ɓata ragewa. Ƙara amsar baya maimakon haka."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Wannan yana ƙara lambobi biyu na farko. Ba ya amfani da amsar don duba ragewa."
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
      "body": "Ragewar rubutu tana musanya goma ɗaya don raka'a goma, don haka 63 yana zama goma biyar da raka'a goma sha uku. Lissafin yana nuna raka'a goma sha uku cire takwas yana barin biyar, kuma goma biyar cire biyu yana barin uku: talatin da biyar.",
      "notation": "63 − 28 = 35",
      "caption": "Raka'a goma sha uku cire takwas yana barin biyar. Goma biyar cire biyu yana barin uku. Amsar ita ce 35. Musayar goma ɗaya don raka'a goma ita ce sabon motsi ɗaya."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Tubalin tushe-goma suna nuna 63 a matsayin goma biyar da raka'a goma sha uku bayan an karya sanda ɗaya zuwa ƙwallo goma. Hoton yana nuna ƙwallo takwas da aka cire, yana barin goma uku da raka'a biyar, wanda shi ne talatin da biyar.",
      "notation": "5 goma + 13 raka'a  −  2 goma + 8 raka'a  =  3 goma + 5 raka'a",
      "caption": "Hoton yana nuna musayar. Sanda ɗaya tana zama ƙwallo goma. Ƙidaya goma tana faɗuwa da ɗaya kuma ƙidaya raka'a tana tashi da goma. Jimlar tana tsayawa 63, kuma ƙwallo takwas yanzu ana iya cire su."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Layin lamba yana ƙidaya daga 28 zuwa 63 a tsalle biyu: farko zuwa 35, sannan zuwa 63. Tsallen yana nuna tazarar ita ce 35, don haka ragewa tana auna tazarar tsakanin lambobi biyu.",
      "notation": "28 → 35 → 63",
      "caption": "Ƙidaya daga 28 zuwa 63 kuma tazarar ita ce 35. Cire 28 daga 63 kuma amsar ita ce 35. Ragewa tana auna tazarar tsakanin lambobi biyu. Duk karatun biyu sun yarda, don haka dubawa mai sauƙi ne."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Warware 300 minus 47.",
      "steps": [
        {
          "move": "Rubuta lambobin a shafuka: ɗari 3, goma 0, raka'a 0, minus goma 4 da raka'a 7.",
          "why": "Shafuka dole su kasance a bayyane da farko. Sannan ne kawai za ka iya ganin cewa wannan jimlar tana buƙatar musaya biyu."
        },
        {
          "move": "Shafin raka'a ba zai iya rasa 7 ba kuma shafin goma fanko ne. Musanya ɗari don goma goma farko.",
          "why": "Musaya tana buƙatar shafi da wani abu a ciki. Gyara shafin goma fanko farko yana sa musaya ta gaba ta yiwu."
        },
        {
          "move": "Musanya ɗaya daga waɗancan goma don raka'a goma. Sannan 10 − 7 = 3.",
          "why": "Shafin goma yanzu yana riƙe 10. Ɗaukar ɗaya yana barin goma 9 da raka'a 10, kuma adadin har yanzu 300 ne."
        },
        {
          "move": "Rage goma: 9 − 4 = 5. Amsar ita ce 253.",
          "why": "Goma tara cire huɗu yana barin biyar. Amsar tana ƙasa da 300, wanda ita ce hanyar da kiyasin ya ba da."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Warware 63 minus 28, sannan duba amsar.",
      "steps": [
        {
          "move": "Musanya goma ɗaya don raka'a goma. Shafin raka'a yana riƙe 13 kuma shafin goma yana riƙe 5.",
          "why": "Raka'a uku ba za su iya rasa takwas ba. Musayar tana kiyaye jimlar a 63 kuma tana ba da isasshen shafin raka'a."
        },
        {
          "move": "Rage: 13 − 8 = 5, kuma 5 − 2 = 3.",
          "why": "Duk shafuka yanzu ana iya rage su kai tsaye, don haka babu ƙarin musaya da ake buƙata."
        },
        {
          "move": "Duba ta hanyar ƙara: 35 + 28 = 63, lambar da ka fara da ita.",
          "why": "Dubawa yana mayar da farawa, kamar yadda kishiyar ta yi alkawari. Amsar da ba ta dace ba yawanci tana gaza wannan mataki."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "A kowane shafi, ɗauki ƙaramin lamba daga mafi girma.",
      "whyItFails": "Wannan dokar tana ba da amsa iri ɗaya kowane yadda aka yi. Sannan 63 − 28 da 28 − 63 za su dace. Ragewa ba ta dace ba: tsarin yana ba da sunan abin da aka cire. Juyar da ita yana canza amsar da ma'anarta.",
      "correction": "Lokacin da ba za a iya rage shafi ba, musanya ɗaya daga shafi a hagu. Kada a musanya lambobin. 13 − 8 = 5, kuma goma biyar sun rage.",
      "contrast": {
        "wrong": "63 − 28 = 45, ta hanyar ɗaukar 3 daga 8 a shafin raka'a",
        "right": "63 − 28 = 35, ta hanyar musayar goma don raka'a goma"
      }
    },
    {
      "id": "m2",
      "belief": "Ƙidaya sama zai iya sa amsar ta fi farawa girma.",
      "whyItFails": "Ƙidaya sama yana nemo tazarar. Ba ya ƙara adadi na biyu. Tazara ba za ta iya zama mafi girma fiye da lambar mafi girma ba. Don haka amsa sama da farawa ba ta yiwuwa, ba kusa da kusa ba.",
      "correction": "Kiyasi farko. 300 cire kimanin 50 ne kimanin 250. Amsar dole ta zauna ƙasa da 300. Amsa sama da farawa yana nufin shafuka an ƙara su.",
      "contrast": {
        "wrong": "300 − 47 = 347, saboda an haɗa 300 da 47",
        "right": "300 − 47 = 253, wanda yake ƙasa da 300 kamar yadda cirewa dole ta yi"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Warware 52 minus 37.",
      "hint": "Shafin raka'a ba zai iya rasa 7 ba. Yanke shawarar abin da za a musanya kafin ka rage.",
      "answer": "15, saboda goma ɗaya ana musanya don yin raka'a goma sha biyu",
      "feedback": {
        "correct": "Ka musanya farko, don haka duk shafuka za a iya rage su.",
        "incorrect": "12 − 7 = 5 da 4 − 3 = 1. Amsar ita ce 15, don haka duba inda musayar ta tafi."
      }
    },
    {
      "id": "p2",
      "prompt": "Shago yana da 250 na akwati kuma yana sayar da 76. Kimanin nawa ne suka rage, kuma 326 amsa ce da za ta yiwu?",
      "hint": "Zagaya lambobi biyu farko. Sannan faɗi wace hanya amsar dole ta motsa.",
      "answer": "Kimanin 170, don haka 326 ba ta yiwuwa: sayar da akwatuna ba zai iya barin fiye da abin da kake da shi ba",
      "feedback": {
        "correct": "Kiyasin ya fitar da amsar da ragewa ba za ta iya samarwa ba.",
        "incorrect": "250 cire kimanin 80 yana barin kimanin 170. Ba zai iya zama 326 ba, saboda sayarwa ba zai iya barin fiye da abin da kake da shi ba."
      }
    },
    {
      "id": "p3",
      "prompt": "Duba ko 81 minus 46 daidai yake da 35 ta hanyar ƙara baya.",
      "hint": "Ƙara amsar zuwa lambar da ake cirewa.",
      "answer": "Ee: 35 ƙari 46 shi ne 81, don haka ragewa daidai take",
      "feedback": {
        "correct": "Ƙara baya ya mayar da farawa, wanda shi ne abin da dubawa ke nan.",
        "incorrect": "35 + 46 = 81, don haka ragewa daidai take. Duba shafin goma sake."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Warware 400 minus 86.",
      "modelAnswer": "314",
      "marking": [
        "Musanya ɗari don goma goma, sannan goma ɗaya don raka'a goma, kafin rage shafin raka'a.",
        "Yana ba da amsa ƙasa da huɗu ɗari, kamar yadda cirewa dole ta yi."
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
      "prompt": "Dalibi yana warware 63 minus 28 kuma yana rubuta 45, yana bayyana cewa ya ɗauki 3 daga 8 a shafin raka'a. Bayyana abin da ya ɓace da amsar daidai. Ambaci adadin, ba doka ba.",
      "modelAnswer": "Ɗaukar 3 daga 8 ya juya ragewa a wannan shafin, wanda yana sa amsar iri ɗaya kowane yadda lambar ta kasance a sama, don haka ba za ta iya zama daidai ba. Raka'a uku ba za su iya rasa takwas ba, don haka ɗaya daga cikin goma shida ana musanya don raka'a goma: shafin goma yana faɗuwa zuwa biyar kuma shafin raka'a yana zama goma sha uku. Goma sha uku cire takwas shi ne biyar, goma biyar cire goma biyu shi ne goma uku, kuma amsar ita ce 35. Ƙara 35 da 28 yana mayar da 63, wanda yake duba shi.",
      "marking": [
        "Yana gano cewa juyar da lambobi a shafi yana canza wane adadi ne ake cirewa.",
        "Yana bayyana musayar goma ɗaya don raka'a goma, tare da ƙidaya goma yana faɗuwa da ɗaya.",
        "Yana ba da 35 kuma yana goyi bayan shi da dubawar ƙarawa."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Tulu yana da 74 na ja na ƙidaya da 58 na shuɗi na ƙidaya. (a) Rubuta ragewar da ke amsa 'nawa ja suka fi shuɗi?' (b) Warware shi.",
      "modelAnswer": "(a) 74 minus 58. Kwatantawa tana farawa daga ƙungiyar ja, ba daga duka ba. (b) 16 ƙarin ja na ƙidaya. Musanya goma ɗaya don raka'a goma: 14 cire 8 shi ne 6, kuma 6 goma cire 5 goma shi ne 1 goma, yana ba da 16.",
      "marking": [
        "Yana zaɓar 74 minus 58, ba 74 minus 16 ko 132 minus 74 ba.",
        "Yana bayyana cewa kwatantawa tana amfani da ƙungiyoyi biyu, ba duka da ƙungiya ɗaya ba.",
        "Yana ba da 16 kuma yana duba shi ta hanyar ƙara 16 da 58 don samun 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Dalibi yana faɗin 402 minus 158 shi ne 444. Bayyana me ya sa amsar ba ta yiwuwa, sannan ba amsar daidai.",
      "modelAnswer": "Ɗaukar 158 nesa da 402 dole ya bar ƙasa da 402, saboda ana cire adadi. 444 ya fi girma fiye da lambar farawa, don haka ba za ta iya zama sakamakon ragewa a nan ba. Amsar daidai ita ce 244: musanya ɗari don goma goma da goma ɗaya don raka'a goma, sannan rage.",
      "marking": [
        "Yana faɗin cewa ragewa dole ta rage adadin farawa lokacin da aka cire adadi mai kyau.",
        "Yana ƙin 444 saboda ya fi 402 girma.",
        "Yana ba da 244 kuma yana goyi bayan shi ta hanyar ƙara 244 da 158 don samun 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Gari biyu suna 147 km nesa. Direba ya rufe 89 km. Warware nisan da ya rage. Bayyana me ya sa ƙidaya sama daga 89 ya dace da 147 minus 89.",
      "whyItTransfers": "Tambayar an tsara ta azaman nisan da ya rage maimakon azaman ragewa, kuma tana tambayar dalibi ya tabbatar da hanyar maimakon kawai samar da lambar. Zaɓar karatun aikin ita ce aikin da za a iya canjawa.",
      "answer": "58 km ya rage. Ƙidaya sama daga 89 zuwa 147 yana wucewa ta 100 sannan 47 ƙarin, don haka tazarar 58 ce; ɗaukar 89 daga 147 yana cire nisa ɗaya, don haka duka hanyoyin suna auna tazarar iri ɗaya.",
      "marking": [
        "Yana ba da 58 km.",
        "Yana bayyana cewa duka hanyoyin suna auna tazarar tsakanin adadi biyu.",
        "Yana nuna matakan ƙidaya sama ko ragewar rubutu daidai."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Warware 74 minus 38.",
      "answer": "36, saboda musayar goma tana yin raka'a goma sha huɗu kuma goma sha huɗu cire takwas shi ne shida.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Me dole a ƙara zuwa 47 don yin 100?",
      "answer": "53, saboda 47 ƙari 53 shi ne 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Warware 500 minus 268, kuma bayyana musayar da kake bukata.",
      "answer": "232. Musanya ɗari ɗaya don goma goma, sannan goma ɗaya don raka'a goma, don haka shafin raka'a zai iya rage takwas; amsar tana dubawa saboda 232 ƙari 268 shi ne 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya faɗin tambayar cirewa daga tambayar bambanci?",
    "Za ka iya musanya goma ɗaya don raka'a goma lokacin da ba za a iya rage shafi ba?",
    "Za ka iya duba ragewa ta hanyar ƙara baya da ta hanyar kiyasi?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Shafin da aka musanya ana sanar da shi tare da duka ƙimarsa na kafin da bayan, don haka canjin fom ɗin ana jin shi maimakon a kiyasta shi daga adadi mai iyo."
    },
    {
      "need": "dyslexia",
      "alternative": "Shafuka an yi musu layi kuma an ba su suna, kuma musayar ana nuna ta azaman goma da aka buga ta tare da raka'a goma da aka rubuta a shafi kusa da shi."
    },
    {
      "need": "colour-vision",
      "alternative": "Adadin da aka musanya ana nuna su da siffa da suna, ba ta canjin launi kawai ba."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Duk bayani, misalai, aiki da kimantawa a cikin wannan darasi asali ne ga OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Iyaka da aka ambata a kan abubuwan da aka buga na GCSE mathematics subject content don lamba.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar tsarin karatun OpenMind",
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

export const HAUSA_TITLE = "Ragewa";
