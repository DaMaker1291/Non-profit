import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: addition and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Kara lambobi biyu na lissafi ta hanyar rubutu wanda yake jerawa darajar matsayi, tare da kai gungun goma zuwa ginshiƙi na gaba.",
      "evidence": "Mai koyo ya ƙara 47 da 25 ya samu 72 kuma ya nuna yadda aka canza guda goma don samun goma ɗaya, maimakon rubuta jimillar lambobi biyu a cikin ginshiƙi guda."
    },
    {
      "statement": "Faɗin dalilin da ya sa ƙara yana ba da jimla ɗaya ko ta wane tsari ne, kuma a yi amfani da hakan don zaɓin tsari mafi sauƙi.",
      "evidence": "Mai koyo ya sake jera 198 ƙara 203 a matsayin 200 ƙara 201, ko kuma ya ƙara 2 ga lamba ɗaya ya cire 2 daga ɗayan, sannan ya faɗi cewa jimillar ba ta canza ba."
    },
    {
      "statement": "Bincika ƙari ta hanyar yin ƙiyasi da farko da kuma ta hanyar ƙara komawa baya.",
      "evidence": "Mai koyo ya yi ƙiyasin 47 ƙara 25 a matsayin kusan 75, ya ƙi amincewa da amsar 612 a matsayin abin da ba zai yiwu ba, kuma ya bincika ragi ta hanyar ƙara sassan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "A cikin 47, meye darajar 4, kuma meye darajar 7?",
        "answer": "4 yana da darajar arba'in kuma 7 yana da darajar bakwai, saboda ginshiƙan da suke ciki.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Guda nawa ne suke yin goma ɗaya?",
        "answer": "Guda goma ne suke yin goma ɗaya, wanda shi ya sa ginshiƙin da ya kai goma za a iya musayar sa.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Meye 7 ƙara 5, kuma meye 8 ƙara 7?",
        "answer": "7 ƙara 5 shine 12; 8 ƙara 7 shine 15. Waɗannan bayanan guda ɗaya an ɗauka cewa an san su, ba a koyar da su a nan ba. Idan ɗayansu bai tabbata ba, gina shi da ƙididdiga ko kuma amfani da tsarin goma: cika goma, sannan a ƙidaya ragowar. Komawa ga jimillar ginshiƙi da zarar ana iya tuna bayanin ba tare da ƙidaya kowane ɗaya ba.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Wani ƙofar filin wasa yana ƙidaya mutane 47 ta ƙofa ɗaya da 25 ta wata. Ana ƙidaya layukan a matsayin adadi: arba'in da bakwai da ashirin da biyar. Ƙara lambobi 4, 7, 2 da 5 a jere ba zai bayyana kowane layin ba. Ta yaya ya kamata a haɗa adadin biyun?",
    "why": "Ƙari yana haɗa adadi biyu na iri ɗaya. Hanyar rubutu tana kiyaye nau'ikan daban: guda tare da guda, goma tare da goma. Lokacin da ginshiƙi ya kai goma, goma daga cikinsu ana musayar su don ɗaya a ginshiƙi na gaba. Ganin ɗaukar kaya a matsayin musaya yana sa hanyar zama amintacciya kuma mai sauƙin bincikawa."
  },
  "explanation": [
    {
      "heading": "Kuna iya ƙara abubuwan iri ɗaya kawai",
      "paragraphs": [
        "Ka yi tunanin haɗa tudu biyu na tsabar kuɗi a kan tebur. Tudun ɗaya yana ɗauke da tsabar kuɗi arba'in da bakwai, ɗayan kuma yana ɗauke da ashirin da biyar. Aikin shine ƙidaya gabaɗayan tarin sau ɗaya. Rarraba tsabar kuɗin kafin ka ƙidaya su. Goma tare da goma, kuma guda masu sassauƙa tare da guda masu sassauƙa. Ƙarin rubutu yana yin wannan aikin daidai. Kowane ginshiƙi yana tattara abubuwan da suka yi kama, don haka amsar tana bayyana adadi ɗaya na gaske.",
        "Wannan shine dalilin da ya sa kake tara lambobin a tsaye kafin ka ƙara. Lambobin guda dole ne su zauna kai tsaye sama da juna. A ce 7 da 5 sun sauka a ginshiƙai daban-daban. Jimillar za ta haɗa abubuwan da ba iri ɗaya ba. Sakamakon zai bayyana adadin da babu shi. Jerawa ginshiƙan ba kawai don tsafta ba ne. Itace ɓangaren da ke sa hanyar zama daidai.",
        "Karanta ginshiƙan daga hagu zuwa dama yana ɗauka cewa kowane lamba yana kiyaye darajar matsayinsa a duk tsawon lokacin. Taken ginshiƙi ba ya canzawa lokacin da lamba ya motsa. Matsayinsa ne kawai yake canzawa. Don haka ginshiƙin guda ba ya zama ginshiƙin goma shi kaɗai. Duk wani canji na girma dole ne ya fito daga musayar da kake yi da gangan."
      ],
      "taught": {
        "paragraphs": [
          "Ƙari yana haɗa ƙidayar iri ɗaya. Guda dole ne a ƙara su ga guda, goma ga goma, da ɗari ga ɗari. Wannan shine dalilin da ya sa jimillar rubutu suke jerawa ta hanyar darajar matsayi, tare da lambobi a cikin ginshiƙai masu dacewa. Lambar tana ɗauke da darajarta tare da ita, don haka ginshiƙi ba ya taɓa canza abin da yake ƙidayawa shi kaɗai.",
          "Jerawa ginshiƙan ba don tsafta ba ne. Itace dokar da ke sa amsar ta bayyana adadi na gaske. Idan an ƙara lambar guda ga lambar goma, jimillar tana haɗa abubuwan da ba iri ɗaya ba. Ƙara 52 da 31 yana nufin goma biyar ƙara goma uku da guda biyu ƙara guda ɗaya, wanda yake ba da goma takwas da guda uku."
        ],
        "keyTerms": [
          "darajar matsayi",
          "ginshiƙi",
          "lamba"
        ],
        "question": "Me ya sa dole ne a rubuta 47 + 25 tare da lambobin guda a ƙarƙashin juna?",
        "choices": [
          {
            "text": "Domin a ƙara guda ga guda kuma goma ga goma",
            "correct": true,
            "why": "Kowane ginshiƙi yana riƙe da darajar matsayi ɗaya, don haka ginshiƙan da suka dace suna ƙara ƙidayar iri ɗaya."
          },
          {
            "text": "Don kawai a sa shafin ya zama mai tsafta",
            "correct": false,
            "why": "Jerawa ba don ado ba ne. Ginshiƙan da ba su dace ba suna ƙara lambobi na darajar matsayi daban-daban tare."
          },
          {
            "text": "Domin lambar da ta fi girma dole ne ta tafi a sama",
            "correct": false,
            "why": "Duk tsari yana ba da jimla ɗaya. Abu mai mahimmanci shine cewa ginshiƙan darajar matsayi sun dace."
          },
          {
            "text": "Domin ɗaukar kaya yana buƙatar layin da babu kowa a sama",
            "correct": false,
            "why": "Ɗaukar kaya yana nuna musaya a cikin ginshiƙan. Ba ya yanke shawara kan yadda aka jera lambobin."
          }
        ],
        "why": "Ginshiƙai sune ƙidayar iri ɗaya, don haka lambobi dole ne su zauna ƙarƙashin lambobi masu darajar matsayi iri ɗaya.",
        "rule": "Adadin darajar matsayi iri ɗaya kawai za a iya ƙara, don haka jera ginshiƙan kafin a ƙara.",
        "formula": {
          "notation": "47 + 25\n= (4 goma + 7 guda) + (2 goma + 5 guda)\n= 6 goma + 12 guda\n= 72",
          "meaning": "Jerawa goma da goma da guda da guda yana kiyaye kowane ginshiƙi a matsayin ƙidayar girma ɗaya. Guda goma sha biyu ana canza su zuwa goma ɗaya da guda biyu.",
          "example": "53 + 24 yana ƙara 50 + 20 = 70 da 3 + 4 = 7 don samun 77. Ba a buƙatar musaya saboda jimillar guda tana ƙasa da goma."
        },
        "quickGo": {
          "prompt": "Meye 52 + 31?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 goma + 3 goma = 8 goma da 2 guda + 1 guda = 3 guda, wanda yake ba da 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Wannan yana da goma daidai amma guda ba daidai ba: 2 + 1 = 3, ba 2 ba."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Wannan yana da ƙarin goma ɗaya. Goma biyar ƙara goma uku shine goma takwas, wanda yake ba da 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Wannan yana amfani da 50 + 20 don goma maimakon 50 + 30. Goma gaba ɗaya 80, wanda yake ba da 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Ɗaukar kaya musaya ne, ba dabarar yaudara ba",
      "paragraphs": [
        "Yanzu yi aikin 47 ƙara 25. A ginshiƙin guda, 7 da 5 suna ba da 12. Guda goma sha biyu ba za su zauna a ginshiƙi guda ba. Goma daga cikinsu ana canza su don goma ɗaya a ginshiƙi na gaba. Wannan yana barin 2 guda a cikin matsayinsu. 1 ƙarami da aka rubuta sama da ginshiƙin goma yana riƙe da cinikin. Yana nuna goma da ya zo daga dama.",
        "Domin musaya ne, adadin yana kasancewa iri ɗaya. Rubutun ne kawai yake canzawa. Guda goma ƙara biyu da suka rage yayi daidai da goma ɗaya da guda biyu. Mai koyo wanda ya ga hakan zai iya ɗauka a kowane ginshiƙi da ƙarfin gwiwa. Suna kuma iya faɗin dalilin da ya sa jimillar ginshiƙi ƙasa da goma ba ta buƙatar ɗauka. Babu komai da za a yi musaya tukuna. Fikiran tana aiki a ginshiƙan ɗari da dubu ma.",
        "Ɗaukar kaya yana da sauƙin mantawa da zarar an ƙara goma. Mai koyo wanda ya rubuta 1 ƙarami amma ya yi watsi da shi ya rasa goma daidai. Hanyar har yanzu tana kama da cewa ta gama, wanda shine dalilin da ya sa kuskuren yake ɓuya. Koyaushe ƙara goma da aka ɗauka a cikin ginshiƙin goma. Sannan bincika amsar da ƙiyasin gaba ɗaya. Ƙiyasi ba zai iya tabbatar da jimla ba, amma yana iya kama goma da ya ɓace nan take."
      ],
      "taught": {
        "paragraphs": [
          "A ginshiƙin da ya kai goma ko fiye, ana canza guda goma don ɗaya a ginshiƙi na gaba a hagu. A 47 + 25 guda suna ƙara zuwa 12. Guda goma sha biyu shine goma ɗaya da guda biyu, don haka rubuta 2 a ginshiƙin guda kuma ɗauka goma zuwa ginshiƙin goma. Adadin bai canza ba; rubutunsa ne kawai ya canza.",
          "Dole ne a ƙara ɗaukar kaya tare da sauran goma. Barinsa yana rasa goma daidai yayin da aikin har yanzu yake kama da gama. Ƙiyasi yana kama wannan nau'in kuskuren: 47 + 25 kusan 50 + 30 = 80 ne, don haka 72 yana da girman daidai yayin da amsar da goma ya ɓace ba ta da shi."
        ],
        "keyTerms": [
          "ɗauka",
          "musaya",
          "ƙiyasi"
        ],
        "question": "Lokacin da 7 + 5 guda suka zama 12 a ginshiƙin guda, me kake yi?",
        "choices": [
          {
            "text": "Rubuta 2 guda kuma ɗauka 1 goma",
            "correct": true,
            "why": "Goma daga cikin guda goma sha biyu ana canza su don goma ɗaya, wanda ya bar guda biyu a ginshiƙin guda."
          },
          {
            "text": "Rubuta 12 a ginshiƙin guda",
            "correct": false,
            "why": "Ginshiƙi yana riƙe da lamba ɗaya. Rubuta 12 a can zai yi iƙirarin guda goma sha biyu kuma babu goma."
          },
          {
            "text": "Rubuta 1 guda kuma ɗauka 2 goma",
            "correct": false,
            "why": "Musayar guda goma ne don goma ɗaya, ba guda ɗaya don goma biyu ba. Guda goma sha biyu shine goma ɗaya da guda biyu."
          },
          {
            "text": "Ɗauka duk guda 12 zuwa ginshiƙin goma",
            "correct": false,
            "why": "Gungun goma kawai ake canzawa. Guda biyu suna zama a cikin ginshiƙin guda."
          }
        ],
        "why": "Guda goma suna yin goma ɗaya, don haka guda goma sha biyu shine guda biyu ƙara goma da aka ɗauka.",
        "rule": "Lokacin da ginshiƙi ya kai goma ko fiye, ajiye lambar guda a can kuma ɗauka kowane gungun goma zuwa ginshiƙi na gaba a hagu.",
        "formula": {
          "notation": "47 + 25:\nguda: 7 + 5 = 12 = 1 goma + 2 guda\nrubuta 2, ɗauka 1 goma\ngoma: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "Musayar guda goma don goma ɗaya yana kiyaye jimillar ba ta canza ba. Goma da aka ɗauka yana shiga ginshiƙin goma.",
          "example": "Don 68 + 27, guda suna yin 15: rubuta 5 kuma ɗauka 1 goma. Sannan 6 + 2 + 1 = 9 goma, yana ba da 95."
        },
        "quickGo": {
          "prompt": "Yi aikin 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, don haka rubuta 4 kuma ɗauka 1 goma. Sannan 5 + 3 + 1 = 9 goma, yana ba da 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Wannan yana mantawa da goma da aka ɗauka. Goma shine 5 + 3 + 1 = 9, ba 8 ba."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Wannan yana rubuta jimillar ginshiƙi biyu gefe da gefe ba tare da musayar goma ba."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Bincika guda: 8 + 6 = 14, don haka lambar guda shine 4, ba 6 ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tsari ba ya canza jimla, kuma hakan yana da amfani",
      "paragraphs": [
        "Haɗa tudu biyun tare a tsari na akasin haka yana ba da jimla ɗaya. Don haka ƙari yana da ma'ana ta canza wuri. Arba'in da bakwai ƙara ashirin da biyar da ashirin da biyar ƙara arba'in da bakwai duk suna yin saba'in da biyu. Haɗa lambobi uku a wata hanya kuma yana barin jimillar ita kaɗai. Wannan siffar ana kiranta associative. Don haka jerin dogon lokaci za a iya ƙara shi a kowane tsari da yake jin sauƙi.",
        "Wancan 'yanci kayan aiki ne, ba kawai doka da za a faɗa ba. Dari biyu da uku ƙara ɗari ɗaya da casa'in da takwas yana da wahala a ginshiƙai. Ganin sa a wata hanya, shine ɗari biyu ƙara ɗari biyu da ɗaya. Wannan yana zuwa huɗu ɗari da ɗaya a mataki ɗaya. Hango lamba kusa da wani wanda yake zagaye yana biya. Daidaita shi, sannan ƙara sassan zagaye.",
        "Ƙiyasi yana aiki da irin wannan 'yanci a baya. Zagaye kowane lamba, ƙara ma'auratan da aka zagaye, sannan a yi hukunci kan amsar rubutunku akansa. Jimillar ginshiƙi nesa da ƙiyasin yana ɗauke da zamewa. Wannan takaitaccen bayanin yana ɗauka cewa lambobin da aka zagaye suna kusa da na asali. Lokacin da suka yi, amsar da ba ta dace ba yana da wahalar ɓacewa. Gwaji ne mara kyau, ba tabbaci ba. Yi aikin ginshiƙan sake kafin ka amince da adadin."
      ],
      "taught": {
        "paragraphs": [
          "Ƙari yana da ma'ana ta canza wuri: 47 + 25 da 25 + 47 suna ba da jimla ɗaya. Hakanan yana da associative, wanda ke nufin haɗa lambobi uku daban yana barin jimillar ita kaɗai. Waɗannan siffofi suna ba ka damar sake jera jimla cikin tsari mai sauƙi ba tare da canza amsar ba.",
          "Dabarar da ke da amfani guda ɗaya ita ce daidaita lambobi kusa da ƙimar zagaye. Sauya 198 da 200 − 2 da 203 da 200 + 3, ƙara sassan zagaye, sannan haɗa ƙananan gyare-gyare. Ƙiyasi yana aiki ta hanya ɗaya: zagaye da farko, ƙara, kuma yi amfani da sakamakon don yin hukunci kan girman amsar daidai."
        ],
        "keyTerms": [
          "commutative",
          "associative",
          "ƙiyasi"
        ],
        "question": "Wane lissafin da aka daidaita yake aiki da 198 + 203 mafi sauƙi?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Duk lambobin biyu suna kusa da 200, don haka gyaran kawai yana buƙatar −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 ba kusa da 198 kamar 200 ba, don haka gyaran ya fi girma kuma yana da wahala."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 yana da 3 fiye da 200, ba 3 ƙasa ba, don haka alamar gyaran ba daidai ba ce."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Wannan yana ƙara gyare-gyare ba tare da kiyaye −2 ba. Jimillar za ta zama biyar babba."
          }
        ],
        "why": "Zagaye kowane lamba zuwa 200 yana barin gyare-gyare waɗanda suke da sauƙin haɗawa a kai.",
        "rule": "Ana iya sake jera ƙari ko sake haɗawa ba tare da canza jimla ba, kuma lambobi kusa da ƙimar zagaye ana iya daidaita su kafin a ƙara.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Siffofin commutative da associative suna ba da damar haɗa kai mai sauƙi. Daidaitawa kusa da lamba zagaye yana kiyaye lissafin ƙanana.",
          "example": "Don 203 + 198, gyare-gyare +3 da −2 suna haɗuwa zuwa +1, don haka 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Yi aikin 297 + 305 ta hanyar daidaitawa zuwa 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 da 305 = 300 + 5. Sannan 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Wannan yana cire gyare-gyare duka biyun. Lamba na biyu yana 5 sama da 300, don haka gyaransa shine +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Wannan yana ƙara gyare-gyare duka biyun a matsayin tabbatacce. Lamba na farko yana 3 ƙasa da 300, don haka gyaransa shine −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Wannan yana kiyaye +5 amma yana barin gyaran −3."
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
      "body": "Jimillar rubutu tana nuna arba'in da bakwai ƙara ashirin da biyar. Guda suna ƙara zuwa goma sha biyu, don haka guda biyu suna zama kuma goma ɗaya ana ɗauka zuwa ginshiƙin goma.",
      "notation": "47 + 25 = 72",
      "caption": "Guda bakwai da guda biyar suna yin guda goma sha biyu. Guda biyu suna zama a ginshiƙin guda. Goma ɗaya ana ɗauka zuwa ginshiƙin goma. Ginshiƙan suna kiyaye nau'ikan daban, don haka goma ba ya taɓa haɗuwa da guda."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Goma huɗu da guda bakwai ƙara goma biyu da guda biyar suna yin goma bakwai da guda biyu. Hoton yana nuna guda goma suna ciniki don sandar ɗaya, don haka jimillar tana kasancewa iri ɗaya.",
      "notation": "4 goma + 7 guda  +  2 goma + 5 guda  =  7 goma + 2 guda",
      "caption": "Guda goma cubes suna zama sandar ɗaya, don haka hoton musaya ne. Guda ɗaya da aka ɗauka yana cikin ginshiƙin goma. Goma ne, ba guda ɗaya ba, don haka yana shiga sauran goma."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Layin lamba yana ƙara ashirin da biyar a tsalle biyu: da farko arba'in da bakwai ƙara ashirin yana yin sittin da bakwai, sannan ƙara biyar yana yin saba'in da biyu. Tsalle-tsalle suna nuna ƙari a matsayin motsi a kan layin.",
      "notation": "47 → 67 → 72",
      "caption": "Arba'in da bakwai ƙara ashirin shine sittin da bakwai. Sannan ƙara biyar ƙari shine saba'in da biyu. Tsalle-tsalle a kan layi suna nuna ƙari a matsayin motsi kuma a matsayin hanyar tunani da aka rubuta."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Yi aikin 68 ƙara 27 ta amfani da hanyar rubutu.",
      "steps": [
        {
          "move": "Rubuta lambobi ɗaya sama da ɗayan, tare da guda a ƙarƙashin guda.",
          "why": "Hanyar kawai tana ƙara iri da iri idan ginshiƙan sun dace. Jerawa ta ginshiƙi yana canza lambobi biyu zuwa tarin iri ɗaya biyu."
        },
        {
          "move": "Ƙara guda: 8 da 7 suna yin 15, don haka rubuta 5 kuma ɗauka goma ɗaya.",
          "why": "Guda goma sha biyar shine goma ɗaya da guda biyar. Guda biyar ne kawai zasu iya zama a ginshiƙin guda. Goma ana canza shi zuwa ginshiƙin inda ake ƙidaya goma."
        },
        {
          "move": "Ƙara goma, gami da goma da aka ɗauka: 6 da 2 da 1 suna yin 9.",
          "why": "Goma da aka ɗauka shine goma, don haka yana cikin sauran goma. Barinsa shine zamewa mafi yawa. Yana rasa goma daga amsar."
        },
        {
          "move": "Karanta jimillar a matsayin 95, kuma bincika shi da ƙiyasin gaba ɗaya.",
          "why": "Saba'in ƙara talatin shine kusan ɗari, don haka casa'in da biyar shine girman daidai. Ƙiyasi ba zai iya tabbatar da amsar ba. Zai iya ƙi wanda ba daidai ba."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Yi aikin 198 ƙara 203 ba tare da hanyar ginshiƙi na rubutu ba.",
      "steps": [
        {
          "move": "Lura cewa duka lambobin suna zama kusa da lamba zagaye.",
          "why": "Lamba biyu nesa da ɗari biyu yana da sauƙin daidaitawa a kai. Aikin ginshiƙi zai zama a hankali. Zaɓin hanyar wani ɓangare ne na yin jimlar."
        },
        {
          "move": "Rubuta 198 a matsayin 200 cire 2, da 203 a matsayin 200 ƙara 3.",
          "why": "Duk hanyoyin suna bayyana adadi iri ɗaya. Wannan hanyar tana haɗa sassan zagaye tare. Gyarawa ƙarami ne kawai ya rage."
        },
        {
          "move": "Ƙara 200 da 200 don samun 400, sannan cire 2 da ƙara 3, yana ba da 401.",
          "why": "Gyare-gyare suna da akasin haka, don haka suna soke ɓangaren. Yi su bayan sassan zagaye. Lissafin yana tsayawa ƙarami don amincewa."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Ƙara kowane ginshiƙi kuma rubuta jimillar lambobi biyu gaba ɗaya a wancan ginshiƙin. Don haka 47 ƙara 25 yana zama 612.",
      "whyItFails": "Rubuta 12 a ginshiƙin guda yana sanya goma inda ake ƙidaya guda. Amsar to tana iƙirarin guda goma sha biyu kuma babu goma. Jimillar 612 adadi ne daban, ba kawai rashin tsafta ba. Kowane ginshiƙi yana riƙe da lamba ɗaya. Sauran dole ne a musayar.",
      "correction": "Lokacin da ginshiƙi ya kai goma ko fiye, ajiye lamba ɗaya a can. Musayar kowane goma don ɗaya a ginshiƙi na gaba a hagu. Guda goma sha biyu yana zama guda biyu da goma ɗaya. Goma ana ƙara shi tare da goma.",
      "contrast": {
        "wrong": "47 + 25 = 612, tare da 12 da aka rubuta a ginshiƙin guda",
        "right": "47 + 25 = 72, tare da guda goma sha biyu da aka musayar don goma ɗaya da guda biyu"
      }
    },
    {
      "id": "m2",
      "belief": "Goma da aka ɗauka daban ne daga sauran goma. Ana iya rubuta shi gefen amsar maimakon ƙarawa.",
      "whyItFails": "Ɗaukar kaya shine goma da ya shiga ginshiƙin goma. Don haka yana cikin jimillar wancan ginshiƙin. Rubuta shi daban yana rasa shi daga jimlar. 68 ƙara 27 zai karanta kamar 85 maimakon 95. Goma da ya ɓace shine ainihin gungun da aka musayar.",
      "correction": "Ƙara goma da aka ɗauka a mataki ɗaya da sauran goma. Adadi ƙarami sama da ginshiƙin tunatarwa ne. Ba wuri ba ne don barin goma.",
      "contrast": {
        "wrong": "68 + 27 = 85, tare da ɗaya da aka ɗauka a lura amma ba a ƙara ba",
        "right": "68 + 27 = 95, tare da 6 da 2 da 1 da aka ɗauka suna yin 9 goma"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Yi aikin 36 ƙara 48.",
      "hint": "Fara da ginshiƙin guda, sannan yanke shawara ko akwai abin da yake buƙatar musaya.",
      "answer": "84, saboda 6 da 8 suna yin 14, yana ba da 4 guda da goma ɗaya da aka ɗauka",
      "feedback": {
        "correct": "An yi musayar kafin a ƙara goma. Wannan shine tsarin da yake aiki.",
        "incorrect": "Bincika guda: 6 ƙara 8 shine 14. Don haka 4 yana zama kuma goma ɗaya yana ɗauka zuwa ginshiƙin goma."
      }
    },
    {
      "id": "p2",
      "prompt": "Ƙiyasin 397 ƙara 205. Faɗin ko 6,020 yana da ma'ana.",
      "hint": "Zagaye lambobi duka biyu zuwa ɗari mafi kusa kafin yanke shawara.",
      "answer": "Kusan 600, don haka 6,020 ya fi girma sau goma",
      "feedback": {
        "correct": "Ƙiyasi ya isa don ƙi amsar girman da ba daidai ba.",
        "incorrect": "Huɗu ɗari ƙara biyu ɗari shine shida ɗari. Ba shida dubu ba."
      }
    },
    {
      "id": "p3",
      "prompt": "Yi aikin 199 ƙara 201 ta hanyar daidaita lamba zagaye.",
      "hint": "Lamba ɗaya yana ƙasa da ɗari biyu ɗaya kuma ɗayan yana sama da ɗaya.",
      "answer": "400, saboda gyare-gyare biyun suna soke juna",
      "feedback": {
        "correct": "Gyare-gyaren sun soke juna, don haka jimillar zagaye ta kasance daidai.",
        "incorrect": "Gwada 200 ƙara 200, sannan cire ɗaya kuma ƙara ɗaya. Jimillar ba ta canza ba."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Yi aikin 76 ƙara 48.",
      "modelAnswer": "124",
      "marking": [
        "Ƙara guda (6 + 8 = 14) kuma yana musayar goma daga cikinsu don goma ɗaya.",
        "Ƙara goma da aka ɗauka tare da sauran goma, yana ba da goma sha biyu sannan ɗari ɗaya da ashirin da huɗu."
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
      "prompt": "Wani mai koyo yana yin aikin 47 ƙara 25 kuma yana rubuta 612 a matsayin amsar. Bayyana abin da suka yi da amsar daidai. Faɗin dalilin da ya sa ɗaukar kaya yake wanzuwa.",
      "modelAnswer": "Sun ƙara kowane ginshiƙi kuma sun rubuta jimillar gaba ɗaya a ginshiƙin, don haka guda goma sha biyu an rubuta su kamar 12 a ginshiƙin da zai iya riƙe lamba ɗaya kawai. Guda goma sha biyu shine goma ɗaya da guda biyu, don haka biyun yana zama a ginshiƙin guda kuma goma yana musayar zuwa ginshiƙin goma, inda ake ƙara shi ga 4 da 2 don ba da 7 goma. Amsar shine 72, kuma ɗaukar kaya shine rikodin wancan musayar.",
      "marking": [
        "Yana gano cewa jimillar ginshiƙin guda an rubuta shi kamar lambobi biyu a ginshiƙi ɗaya.",
        "Yana bayyana musayar guda goma don goma ɗaya, maimakon kwatanta doka da za a haddace.",
        "Yana ba da 72 kuma yana nuna goma da aka ɗauka an ƙara shi ga ginshiƙin goma."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Yi aikin 198 ƙara 205 ta hanyar daidaita lamba zagaye. Nuna gyaran kuma faɗin dalilin da ya sa jimillar ba ta canza ba.",
      "modelAnswer": "200 ƙara 205 shine 405. Amma 198 shine 2 ƙasa da 200, don haka jimillar gaskiya shine 2 ƙasa: 403. Gyaran ya halatta saboda motsa 2 daga lamba ɗaya zuwa ɗaya, ko cire ƙarin 2 bayan zagaye, ba ya canza adadin da aka haɗa.",
      "marking": [
        "Yana amfani da lamba zagaye kamar 200 maimakon jimillar ginshiƙi.",
        "Yana lissafin gyaran a cikin madaidaiciyar hanya: 405 cire 2, ba 405 ƙara 2 ba.",
        "Yana ba da 403 kuma yana bayyana dalilin da ya sa jimillar ba ta canza ba."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Wani mai koyo yana cewa 397 ƙara 205 shine 5,092. Yi amfani da ƙiyasi don nuna dalilin da ya sa 5,092 ba zai yiwu ba. Sannan ba da jimlar daidai.",
      "modelAnswer": "397 kusan 400 ne kuma 205 kusan 200 ne, don haka jimillar kusan 600 ne. 5,092 ya fi wancan ƙiyasin sau takwas kuma ba zai iya zuwa daga ƙara lambobi biyu na wannan girman ba. Jimlar daidai shine 602.",
      "marking": [
        "Yana ƙiyasin lambobi duka biyu zuwa ɗari mafi kusa.",
        "Yana kwatanta ƙiyasin kusan 600 da 5,092 kuma yana ƙi amsar a matsayin girman da ba daidai ba.",
        "Yana ba da 602, wanda ya dace da ƙiyasin."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Tarin kulob guda uku suna riƙe da 198, 205 da 197 badges. Yi aikin jimillar ba tare da rubuta jimillar ginshiƙi ba. Bayyana gyaran da kuka yi.",
      "whyItTransfers": "Lambobin an zaɓa ne don lambobi uku su zauna kowane gefe na lamba zagaye, kuma mai koyo dole ne ya yanke shawara kan hanya kafin yin lissafi. Gane lokacin da ba za a yi amfani da hanyar rubutu ba shine ƙwarewar da ake gwadawa.",
      "answer": "600 badges. Zagaye lambobi biyu na ƙarshe zuwa 200: 200 + 205 + 200 = 605. Amma 198 shine 2 ƙasa da 200 kuma 197 shine 3 ƙasa da 200, don haka jimillar shine 2 + 3 = 5 babba sosai. Cire 5: 605 - 5 = 600.",
      "marking": [
        "Yana amfani da lamba zagaye kuma yana daidaitawa, maimakon ƙara lamba da lamba.",
        "Yana lissafin kowane gyara da aka yi, a madaidaiciyar hanya.",
        "Yana ba da 600 tare da dalilin da yake bayyane don bincika."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Yi aikin 58 ƙara 36.",
      "answer": "94, saboda 8 da 6 suna yin 14 kuma goma da aka ɗauka yana yin 9 goma.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Meye 199 ƙara 205?",
      "answer": "404, saboda 200 ƙara 205 shine 405 kuma ɗauka ɗaya yana barin 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Yi aikin 276 ƙara 158, kuma faɗin wane ginshiƙai suka buƙaci musaya.",
      "answer": "434. Guda suna yin goma sha huɗu, don haka guda goma suna zama goma ɗaya; goma kuma suna yin goma sha uku, don haka goma goma suna zama ɗari ɗaya. Ginshiƙin ɗari yana riƙe da ɗari sabo.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya bayyana dalilin da ya sa dole ne a jera lambobi ta hanyar darajar matsayi kafin a ƙara?",
    "Za ka iya ɗaukar goma a matsayin musaya kuma nuna inda yake zuwa?",
    "Za ka iya amfani da tsari mai sauƙi ko gyaran lamba zagaye don ƙara a kai?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana sanar da jimillar rubutu ginshiƙi bayan ginshiƙi, tare da adadi da aka ɗauka da aka kira a matsayin ɓangare na ginshiƙin goma maimakon a matsayin lamba daban."
    },
    {
      "need": "dyslexia",
      "alternative": "Ginshiƙai an yi musu layin da kuma lakabin (ɗari, goma, guda), kuma adadi da aka ɗauka an sanya shi a cikin akwatin da aka yi alama sama da ginshiƙin sa maimakon yawo."
    },
    {
      "need": "motor",
      "alternative": "Ana iya yin musayar ta hanyar zaɓin maɓallin ɗauka maimakon rubuta adadi ƙarami sama da ginshiƙin."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Duk bayani, misalai, aiki da kimantawa a cikin wannan darasi asali ne ga OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope da aka ambata a kan buga GCSE mathematics subject content don lamba.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar manhajar OpenMind",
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

export const HAUSA_TITLE = "Addition";
