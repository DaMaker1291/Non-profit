import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, lamba: kusa-da (rounding), ƙiyasin lissafi da kusan lissafi",
    "level": "Matakin Key Stage 2 zuwa Key Stage 3",
    "note": "Manufa an tsara ta bisa ga abubuwan da aka buga; ba a sake buga bayanin tsarin karatu ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Kewaya lamba gabaɗaya zuwa mafi kusa da goma, ɗari, ko dubu, da kuma adadi na goma zuwa wurin da aka bayar.",
      "evidence": "Mai koyo ya kewaya 47 zuwa 50 da 43 zuwa 40, ya kewaya 396 zuwa 400 a wajen ɗari mafi kusa, kuma ya kewaya 0.649 zuwa 0.65 a wurare biyu na adadi na goma, a kowane lokaci yana ambaton ɓangaren da ya yanke hukunci."
    },
    {
      "statement": "Zaɓi daidaito da yake sa ƙiyasin lissafi ya zama mai amfani ga tambayar da ake yi.",
      "evidence": "An tambaye shi ko 198 idan an ninka shi da 41 zai iya zama 81,180, mai koyo ya yi ƙiyasi da 200 da 40 don samun 8,000 kuma ya ƙi amsar saboda girman ta maimakon sake yin lissafin."
    },
    {
      "statement": "Bayyana dalilin da ya sa kewaya lamba zai iya canza ƙimar lissafi na gaba da kuma lamba ɗaya.",
      "evidence": "Mai koyo ya ce kewaya lambobi biyu kafin a ninka su zai iya matsar da ƙiyasin daga ainihin samfurin, don haka ƙiyasi yana duba girman lissafi kuma ba ya maye gurbin lissafin kansa."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "A cikin 4,782, wane ɓangare 7 yake ciki, kuma me ƙimar sa take?",
        "answer": "ɓangaren ɗari, don haka 7 yana da ƙimar ɗari bakwai.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Wane ɓangare ne yake da ƙima mafi girma, goma ko ɗari?",
        "answer": "ɗari, saboda kowane ɓangare yana ninka wanda yake a dama da shi sau goma.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani filin wasa ya sanar da mutane kusan dubu arba'in da takwas. Na'urar ƙidayar mutane ta nuna 47,832. Babu wanda yake yin ƙarya kuma babu wanda ya ƙara mutane 168. An maye gurbin ainihin lambar da lamba mafi kusa da ita wacce aka zaɓa don sanarwar.",
    "why": "Kewaya lamba yana maye gurbin lamba da lamba mafi kusa da aka zaɓa don daidaito. Daidaito shi ne darajar wuri da kake kewaya zuwa gare ta, don haka yana zuwa kafin a karanta kowane lamba. Lamba ɗaya a dama na wannan wuri tana ba da rahoton nisa, kuma rabi daidai yarjejeniya ce da dole ne a amince da ita."
  },
  "explanation": [
    {
      "heading": "Matsayin da kake zagayawa zuwa shi ne ke tantance wace lamba ce ke nuna nisan",
      "paragraphs": [
        "Zagayawa zuwa lamba goma mafi kusa yana nufin amsar dole ta zama ninkin lamba goma. Saboda haka, lambar da ke wurin rukunin lamba ɗaya za ta tafi. Lambar tana tsakiyar lambobi biyu na goma da ke gefenta. Arbain da uku (43) tana nisan uku daga arbain (40) kuma tana nisan bakwai daga hamsin (50). Arbain ita ce mafi kusa, don haka 43 ta koma 40. Lambar da ke rukunin ɗaya, wato 3, tana ƙasa da tsakiyar da take a 5.",
        "Dalilin yana maimaituwa a kowane matakin daidaito. Zagayawa zuwa ɗari mafi kusa yana kiyaye rukunin ɗari kuma yana kawar da sauran. Yanzu lambar da ke rukunin goma ce take cewa yadda lambar take da nisa daga kowace ɗari da ke makwabtaka da ita. Zagayawa zuwa wurare biyu na adadi na goma yana kiyaye rukunin kashi ɗari kuma yana kawar da rukunan da ke bayansa. Wuri na uku na adadi na goma sai ya auna nisan. Lamba ɗaya tak ce take yanke hukuncin amsar. Dukkan lambobin da ke ƙasanta ana watsar da su ba tare da an duba su ba.",
        "Sanannen dokar 'biyar ko fiye tana zagayawa sama' ta dogara ne akan zato. Tana zato cewa lambar tana tsakiyar ne lokacin da lambar da ke yanke hukunci ita ce 5. Hamsin da biyar (55) tana tsakiyar hamsin da sittin (60). Dokar tana zato cewa muna hawa sama idan an samu daidaito irin wannan. Duba kuma abin da ke bin lambar da take yanke hukunci. Tare da 4,749 lambar da ke yanke hukunci ita ce 4, don haka amsar ita ce 4,700. Tare da 4,751 lambar da ke yanke hukunci ita ce 5, don haka amsar ita ce 4,800.",
        "Zaɓen daidaito yana zuwa kafin a duba kowace lamba. Tambayar ce take yanke hukunci wane daidaito ne ke da amfani. Taro a filin wasa yana da kyau a zagaya zuwa dubu mafi kusa. Bayanin banki yana buƙatar kobo daidai. Da zarar an zaɓi daidaito, lamba ɗaya ce ke ba da rahoton nisan. Haka daidaito ke sarrafa amsar."
      ],
      "taught": {
        "paragraphs": [
          "Daidaito shi ne darajar wuri wanda kake yin rounding zuwa gare shi. Yin rounding na 4,782 zuwa ɗari mafi kusa yana nufin amsar dole ta zama ninkin 100, don haka rukunin ɗari shi ne rukuni na ƙarshe da za a ajiye. Lambar tana tsakanin 4,700 da 4,800. Lambar da ke gefen dama take auna wanne makwabci ne ya fi kusa: a nan lambar goma ita ce 8.",
          "Lambar yanke shawara ta 5 ko sama da haka tana ƙara lambar da aka ajiye zuwa sama; 0 zuwa 4 tana barin ta yadda take. Duk lambobin da ke gefen dama ana watsar da su ba tare da shafar zaɓin ba. Wannan yana aiki a kowane daidaito: don wurare biyu na adadi na goma, karanta wuri na uku na adadi na goma; don goma mafi kusa, karanta lambar ɗaya."
        ],
        "keyTerms": [
          "daidaito",
          "mafi kusa",
          "darajar wuri"
        ],
        "question": "Yi rounding na 4,782 zuwa ɗari mafi kusa.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "Lambar ɗari ita ce 7 kuma lambar goma ita ce 8. Tunda 8 ta kai 5 ko sama da haka, yi rounding zuwa sama zuwa 4,800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Wannan yana karanta lambar da ba ta dace ba. Lambar goma 8 ce ke yanke shawara, ba lambar ɗaya 2 ba."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Wannan yana yin rounding zuwa dubu mafi kusa, ba ɗari mafi kusa ba. Lambar goma 8 tana ƙara ɗari zuwa sama ne kawai."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Wannan yana yin rounding zuwa goma mafi kusa. Zuwa ɗari mafi kusa, amsar tana ƙarewa da sifili biyu."
          }
        ],
        "why": "Lambar goma tana zaune kai tsaye a gefen dama na wurin ɗari, kuma 8 tana ƙara lambar ɗari zuwa sama.",
        "rule": "Saka suna ga rukuni da kake yin rounding zuwa gare shi, karanta lamba guda ɗaya a gefen damansa, kuma yi rounding zuwa sama idan lambar ta kai 5 ko sama da haka.",
        "formula": {
          "notation": "4,782 zuwa 100 mafi kusa:\najiyewa ɗari: 7, karanta lamba ta gaba: 8\n8 ≥ 5 → yi rounding zuwa sama\n4,782 → 4,800\n4,749 zuwa 100 mafi kusa → 4,700",
          "meaning": "Daidaito yana ba da suna ga rukuni na ƙarshe da aka ajiye. Lamba ta gaba tana auna wanne ƙimar makwabta ce ta fi kusa.",
          "example": "4,782 tana da nisan 18 daga 4,800 kuma tana da nisan 82 daga 4,700, don haka 4,800 ita ce mafi kusa. Lambar goma 8 ita ce rahoton wannan nisan."
        },
        "quickGo": {
          "prompt": "Yi rounding na 3,951 zuwa ɗari mafi kusa.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "Lambar goma ita ce 5, don haka lambar ɗari 9 tana haurawa zuwa sama. Ɗari goma suna ba da dubu, wanda ke ba da 4,000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Wannan yana watsi da lambar goma 5 kuma yana rage lambar. Tunda 5 yana haurawa zuwa sama, lambar ɗari tana ƙaruwa."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Wannan yana yin rounding zuwa goma mafi kusa, ba ɗari mafi kusa ba."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Wannan yana yin rounding zuwa ƙasa zuwa dubu mafi kusa maimakon haurawa zuwa sama a rukunin ɗari."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rabi zaɓi ne, don haka dole a yarda da shi",
      "paragraphs": [
        "Wasu lambobi suna tsaka-tsaki daidai tsakanin zaɓuɓɓuka guda biyu. Babu ɗaya daga cikin zaɓuɓɓukan da ya fi kusa, don haka gwajin nisa ba zai iya ba da zaɓi ba. Sai mutane su yarda da wata doka. A lissafin makaranta, ana zagaye lambar da ta tsaya a tsakiya zuwa sama. Hamsin da biyar zuwa lamba goma mafi kusa ya zama hamsin. Wani misalin kuma, 0.65 zuwa matsayi ɗaya na adadi na goma ya zama 0.7. Wannan yarjejeniya ce kawai, ba gaskiya ba ce game da lambobi. Akwai wasu yarjejeniyoyin, kuma na'urorin lissafi za su iya amfani da ɗaya daga cikinsu.",
        "An warware batun tsaka-tsaki ta hanyar yarjejeniya, don haka kowane amsa dole ya nuna wace doka aka yi amfani da ita. Wannan kuma yana bayanin dalilin da ya sa zagaye jerin lambobi kafin a tara su zai iya ba da jimla daban. Kowane yanke shawara a kan tsaka-tsaki yana ɗan canja jimlar da ake tarawa zuwa wani gefe. Canje-canje da yawa a hanya ɗaya suna sa a lura da bambancin. Amsa mai kyau ita ce wacce ta bayyana dokar da aka yi amfani da ita, sannan mai karatu zai iya bin yadda aka samu sakamakon."
      ],
      "taught": {
        "paragraphs": [
          "Lamba da ke daidai tsakiyar lambobi biyu tana da nisa iri ɗaya daga gare su, don haka nisa kawai ba zai ba da amsa ba. 0.65 yana daidai tsakiyar 0.6 da 0.7. A lissafin makaranta, yarjejeniya ita ce lokacin da aka samu daidaito (tie) ana zagayawa zuwa sama, don haka 0.65 zuwa wuri ɗaya na goma ya zama 0.7. Arbain da biyar zuwa goma mafi kusa ya zama 50.",
          "Wannan yarjejeniya ce, ba gaskiyar lamba ba, kuma wasu tsarin sukan yi amfani da wasu dokokin na daban lokacin da aka samu daidaito. Ka bayyana dokar da ka yi amfani da ita. Zagayawa (rounding) kafin tarawa kuma zai iya canza jimla, domin kowane daidaito yana tura jimlar a inda aka amince a tafi."
        ],
        "keyTerms": [
          "tsakiya",
          "yarjejeniya",
          "daidaito (tie)"
        ],
        "question": "Menene 0.65 idan aka zagaye shi zuwa wuri ɗaya na goma bisa ga dokar makaranta ta saba?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0.65 yana daidai tsakiyar 0.6 da 0.7, kuma yarjejeniyar makaranta tana zagayawa zuwa sama idan aka samu daidaito."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Wannan yana zagayawa ne zuwa ƙasa. Yarjejeniyar makaranta tana zagayawa zuwa sama a irin waɗannan lokutan."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "Tambayar tana buƙatar wuri ɗaya na goma, don haka lamba ɗaya kacal za ta rage bayan digo."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Wannan ba shi ne mafi kusa da 0.65 ba. Ya fi nisa fiye da 0.6 ko 0.7."
          }
        ],
        "why": "Lokacin da aka samu daidaito a tsakiya ana buƙatar doka, kuma yarjejeniyar makaranta tana zagayawa zuwa sama.",
        "rule": "Lamba da ke daidai tsakiyar ƙimomi biyu ana zagayawa zuwa sama bisa ga yarjejeniyar makaranta, kuma ya kamata a bayyana dokar da aka yi amfani da ita.",
        "formula": {
          "notation": "0.65 yana daidai tsakiyar 0.6 da 0.7\nyarjejeniyar makaranta: daidaito yana zagayawa zuwa sama\n0.65 → 0.7\n45 zuwa 10 mafi kusa → 50\n2.34 → 2.3; 2.35 → 2.4",
          "meaning": "Idan nisa biyun suke daidai, dokar da aka amince da ita ce za ta yanke hukunci. Yarjejeniya ita ce daidaito yana zagayawa zuwa sama.",
          "example": "2.35 zuwa wuri ɗaya na goma yana daidai tsakiya, don haka yana zagayawa zuwa 2.4. Lamba 2.34 tana ƙasa da tsakiya, don haka tana tsayawa a 2.3."
        },
        "quickGo": {
          "prompt": "Menene 3.45 idan aka zagaye shi zuwa wuri ɗaya na goma ta amfani da dokar daidaito zuwa sama?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3.45 yana daidai tsakiyar 3.4 da 3.5, don haka dokar daidaito tana zagayawa da shi zuwa 3.5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Wannan yana zagayawa ne zuwa ƙasa. Bisa ga yarjejeniyar makaranta, lokacin da aka samu daidaito a tsakiya ana zagayawa zuwa sama."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Wannan yana da wurare biyu na goma, ba ɗaya ba, kuma ba a zagaye shi ba."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Wannan yana zagayawa ne zuwa lamba cikakkiya mafi kusa, ba zuwa wuri ɗaya na goma ba."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Jero-jeron karkatar da lamba, kuma ƙiyasin ba shi ne amsa ba",
      "paragraphs": [
        "Lamba ɗaya da aka karkatar za ta iya sa kowace lamba da ke sama da ita ta canja. A ɗauki 9.96 wanda aka karkatar zuwa wurin daɗa goma ɗaya. Lambar da ke wurin dari-dari, wato 6, za ta tura ginshikin wurin daɗa goma daga tara zuwa goma. Goma a ginshikin wurin daɗa goma za ta kai ga ginshikin wurin ɗaya. Don haka amsar ita ce 10.0, ba 9.10 ba. Yadda ake kai lambar yana kama da yadda ake tarawa a ginshiki. Shi ya sa amsa za ta iya ƙara lamba ɗaya.",
        "Ƙiyasin da aka yi daga lambobin da aka karkatar yana ba da girman lamba kawai. Ba ya taɓa maye gurbin ainihin ƙimar lamba. Dari biyu sau arba'in shi ne dubu takwas. Sakamako kamar 81,180 girman da bai dace ba ne, don haka akwai kuskure a wani wuri. Duk da haka, sakamako kamar 8,118 shi ma yana bin girman da ya dace. Ainihin ninkawa ne kawai zai iya tantance wanne ne daidai. Ƙiyasi zai iya nuna cewa amsa ba ta daidai ba. Ba zai iya tabbatar da cewa amsa ɗaya ita ce daidai ba.",
        "Haka nan ma ana iya amfani da wannan hanyar don bambanci ko rabo. A karkatar da lambobin biyu zuwa girman da yake sauƙi, sa'annan a yi lissafin da yake sauƙi. Shago yana amfani da wannan don gano kuskuren jimlar kuɗi da sauri. Ka tuna cewa ƙiyasi yana bayar da girman lamba kawai. Ka rubuta ainihin sakamako a matsayin amsa."
      ],
      "taught": {
        "paragraphs": [
          "Zagaye lamba ɗaya zuwa sama na iya haifar da ƙari a cikin rukunin da ke gefen hagu. A cikin 9.96 zuwa matsayi ɗaya na adadi na goma, lambar da ke rukunin ɗari 6 tana zagaye lambar da ke rukunin goma 9 zuwa 10. Goma na ɓangaren adadi na goma suna komawa zuwa rukunin lamba ɗaya, don haka amsar ita ce 10.0, ba 9.10 ba. A ajiye matsayin adadi na goma da aka buƙata domin sifili yana nuna daidaiton da aka nema.",
          "Ƙiyasi yana maye gurbin lambobi da waɗanda aka riga aka yi zagaye, don haka yana ba da girman lamba kawai. Yana iya ƙi amsar da ba ta da girman da ya dace, amma ba zai iya tabbatar da ainihin lambobin ba. Don 412 × 19, 400 × 20 = 8,000 yana nuna cewa 81,200 ba daidai ba ne, duk da cewa 7,940 ma tana da girman da ya dace. Ainihin lissafi ne kawai yake tantance amsoshin da za su iya zama daidai."
        ],
        "keyTerms": [
          "ƙari (carry)",
          "ƙiyasi (estimate)"
        ],
        "question": "Menene 9.96 idan an zagaye shi zuwa matsayi ɗaya na adadi na goma?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "Lambar 6 da ke rukunin ɗari tana zagaye 9 na rukunin goma zuwa sama. Wannan yana haifar da ƙari na duka ɗaya, don haka 9.96 ya zama 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Matsayi ɗaya na adadi na goma ba zai iya ɗaukar 10 ba. Goma na ɓangaren adadi na goma suna komawa zuwa rukunin lamba ɗaya don yin 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Wannan zagaye zuwa ƙasa ne. Lambar rukunin ɗari ita ce 6, wadda ta kai 5 ko fiye, don haka lambar rukunin goma ta zagaye zuwa sama."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Wannan zagaye zuwa lamba ɗaya ne amma ya bar tsofaffin lambobin adadi na goma. Matsayi ɗaya na adadi na goma yana barin rukunin goma kawai."
          }
        ],
        "why": "Goma na ɓangaren adadi na goma suna komawa zuwa rukunin lamba ɗaya, kuma ana nuna matsayin adadi na goma da 0 don ajiye matsayi ɗaya na adadi na goma.",
        "rule": "Lokacin da zagayawa zuwa sama ya sa lamba ta zama 10, sai a ƙara 1 zuwa rukunin da ke gefen hagu kuma a ajiye sifili a wurin da aka yi zagaye.",
        "formula": {
          "notation": "9.96 zuwa matsayi 1 na adadi na goma\nlambar rukunin ɗari 6 tana zagaye 9 zuwa sama\n9.9 + 0.1 = 10.0\nƙiyasi: 412 × 19 ≈ 400 × 20 = 8,000",
          "meaning": "Lambar da aka zagaye ta kai goma kuma ta koma zuwa hagu. Ƙiyasi yana ba da girman lamba amma ba ainihin lambobin ba.",
          "example": "Ainihin amsar 412 × 19 ita ce 7,828, wadda ta yi daidai da ƙiyasi na 8,000. Amsa irin su 78,280 ta fi girma sau goma kuma ana ƙin amincewa da ita."
        },
        "quickGo": {
          "prompt": "Ƙiyasi ya ba da 298 × 41 ≈ 300 × 40 = 12,000. Wanne sakamako ne ba zai yiwu ba?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Wannan ya ninka 12,000 sau goma, don haka girmansa ya wuce abin da ƙiyasi ya ba da damar."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Wannan ya kusa da 12,000, don haka yana da girman da zai iya zama daidai. Ƙiyasi ba zai iya ƙin amincewa da shi ba."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Wannan kusa da 12,000 yake kuma yana da girman da ya dace. Ƙiyasi ba zai iya tabbatarwa ko ƙin amincewa da girman lamba kawai ba."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Wannan ya ɗan fi 12,000 girma, wanda shi ne girman da ya dace don amsar."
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
      "body": "Jerin yana nuna 47 an karkata zuwa 50, 396 an karkata zuwa 400, kuma 0.649 an karkata zuwa 0.65 zuwa wurare biyu na adadi na goma, kowanne zuwa wurin da aka ambata mafi kusa.",
      "notation": "47 → 50 (matsayin 10 mafi kusa) · 396 → 400 (matsayin 100 mafi kusa) · 0.649 → 0.65 (wurare 2 na adadi na goma)",
      "caption": "Ana fara zabar daidaito. Shi ne ke yanke shawarar wane lamba ce za ta auna nisa zuwa ga lambobi biyu mafi kusa. Karkata 47 zuwa goma mafi kusa sannan lambar daya ce za ta yanke shawara. Karkata 0.649 zuwa wurare biyu na adadi na goma sannan wuri na uku ne zai yanke shawara."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Layin lambobi yana nuna 47 a tsakanin 40 da 50. Ya fi kusa da 50, don haka karkatar da shi zuwa goma mafi kusa ya ba da 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Arba'in da bakwai yana da nisan matakai uku daga hamsin kuma bakwai daga arba'in. Goma mafi kusa shi ne hamsin, don haka yana karuwa zuwa sama. Alamar tsakiya a arba'in da biyar ita ce iyakar da dokar lamba ta 5 ta bayyana. Lamba a hagu na waccan alama tana komawa zuwa kasa.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 tsakiya"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 yana zaune matakai uku daga 50 da bakwai daga 40, kuma alama a 45 tana nuna iyakar tsakiya da dokar ta bayyana. Saboda 47 yana hannun dama na waccan iyaka, yana karuwa zuwa 50, ba komawa zuwa 40 ba; nisan zuwa kowanne gefe shi ne abin da ke sa zabin."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Hoton yana nuna guda goma guda 4 da kuma guda 7 da ba su cikin jerin goma. Bakwai ya fi kusa da cika jerin goma, don haka karkatar da shi zuwa goma mafi kusa ya ba da guda goma guda 5.",
      "notation": "4 na goma + 7 na daban → 5 na goma",
      "caption": "Guda 7 da ba su cikin jerin suna kusa da cika jerin guda goma. Suna nesa da jerin fanko. Wannan shi ne gwajin nisa da aka zana a matsayin hoto. Guda 5 ko fiye suna cika jerin gaba, kuma 4 ko kasa da haka suna zama a baya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Karkata 4,782 zuwa ɗari mafi kusa.",
      "steps": [
        {
          "move": "Suna ɗin shafi (column) da ake karkatarwa zuwa gare shi. Wannan shi ne shafin ɗari, inda 7 yake.",
          "why": "Daidaito yana nuna shafi na ƙarshe da zai rage. Kowanne shafi zuwa damansa ana jefar da shi. Don haka sanya suna ga shafukan kafin ka yanke shawara."
        },
        {
          "move": "Karanta lambar da ke damansa kai tsaye. Wannan ita ce lambar goma, wacce take 8.",
          "why": "Waccan lamba tana ba da rahoton nisa zuwa ga ɗari biyu da ke maƙwabtaka. Ita ce kaɗai lamba da za ta iya canza amsar."
        },
        {
          "move": "8 ɗin biyar ne ko fiye, don haka ɗari yana ƙaruwa kuma sauran suna zama sifiri. Amsar ita ce 4,800.",
          "why": "4,782 yana da nisan goma sha takwas daga 4,800 kuma tamanin da biyu daga 4,700. 8 ne yake gaya maka cewa 4,800 ya fi kusa."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Karkata 0.649 zuwa wurare biyu na adadi na goma, kuma faɗi dalilin da ya sa amsar tana buƙatar wuri na uku.",
      "steps": [
        {
          "move": "Rike shafuka biyu bayan digo. Lambar ɗari (hundredths) ita ce ta ƙarshe da aka riƙe.",
          "why": "Wuraren adadi na goma biyu yana nufin kashi goma da kashi ɗari. Sanya suna ga shafin da ya rage yana hana karkatarwa sauka a lambar da ba ta dace ba."
        },
        {
          "move": "Karanta wuri na uku na adadi na goma, wanda yake 9. Wannan biyar ne ko fiye, don haka kashi ɗari yana ƙaruwa da ɗaya.",
          "why": "9 yana auna nisa zuwa ga kashi ɗari da ke maƙwabtaka. Lambar ta fi kusa da 0.65 fiye da 0.64."
        },
        {
          "move": "Rubuta 0.65, tare da wurare biyu na adadi na goma kuma babu ƙarin lambobi.",
          "why": "Wuri na uku zai yi iƙirarin daidaiton da karkatarwa ta riga ta cire. Amsar tana bayar da daidaiton da aka tambaya kawai."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Lambar ƙarshe ta lambar ita ce ke yanke shawarar ko za a karkatar zuwa sama.",
      "whyItFails": "Lambar ƙarshe tana auna nisa ne kawai don shafin da ke hagunta. Karkata 4,782 zuwa ɗari mafi kusa ta hanyar karanta 2 kuma za ka sami 4,700. Wancan yana da nisan tamanin da biyu. 4,800 yana da nisan goma sha takwas kawai. Lambar da take da muhimmanci tana zaune ne dama na daidaito. Lambar ƙarshe ba ta taɓa zama haka ba.",
      "correction": "Sanya suna ga shafin da kake karkatarwa zuwa gare shi da farko. Sannan karanta lamba guda ɗaya a damansa. Kowace lamba da ke ƙara nisa zuwa dama ana jefar da ita ba tare da dubawa ba. Babu ɗaya daga cikinsu da zai iya canza wanne maƙwabci ne ya fi kusa.",
      "contrast": {
        "wrong": "4,782 zuwa ɗari mafi kusa shi ne 4,700, wanda 2 na ƙarshe ya yanke",
        "right": "4,782 zuwa ɗari mafi kusa shi ne 4,800, wanda 8 a shafin goma ya yanke"
      }
    },
    {
      "id": "m2",
      "belief": "Kiyasin da yake kusa da amsarka yana tabbatar da cewa amsar daidai take.",
      "whyItFails": "Karkatarwa tana canza lambobi kafin a yi lissafi. Don haka kiyasin yana nuna girma ne, ba gwajin lamba ba. Ɗari biyu sau arba'in shi ne dubu takwas. Duka 8,118 da 7,940 sun dace da wancan girman, kuma akalla ɗaya ne samfurin. Kiyasi zai iya ƙin girman da ba daidai ba. Ba zai iya tabbatar da wanda yake daidai ba.",
      "correction": "Yi amfani da kiyasin don ƙin amsoshin da suke da girman da ba daidai ba. Sannan yi lissafin daidai. Duba shi ta wata hanyar, ta hanyar wata hanya ta biyu ko ta hanyar aiki baya-baya. Yarjejeniya a girma ana buƙatar ta, kuma ba ta isa ba.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8,000, don haka 8,118 dole ne ya zama daidai",
        "right": "198 × 41 ≈ 8,000, wanda yake kawar da 81,180 amma ya bar lambobin don lissafin daidai"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Karkata 3,951 zuwa ɗari mafi kusa.",
      "hint": "Nemo lambar ɗari da farko. Sannan karanta lambar da ke damansa kawai.",
      "answer": "4,000, saboda lambar goma 5 tana karkatar da ɗari zuwa sama kuma ƙarin ɗayan yana kaiwa ga dubu",
      "feedback": {
        "correct": "Ka bi ƙarin ɗayan. Wannan shi ne inda irin wannan nau'in tambayar yake ɓacewa.",
        "incorrect": "Lambar ɗari ita ce 9. Karkatar da ita zuwa sama yana ba da ɗari goma, kuma hakan yana ƙaruwa zuwa dubu."
      }
    },
    {
      "id": "p2",
      "prompt": "Karkata 6.487 zuwa wurare biyu na adadi na goma.",
      "hint": "Sanya suna ga shafin da ya rage. Sannan karanta lambar kai tsaye bayansa.",
      "answer": "6.49, saboda wuri na uku na adadi na goma shi ne 7",
      "feedback": {
        "correct": "An ajiye wurare biyu, kuma na uku ne ya yanke shawarar amsar.",
        "incorrect": "Lambar kashi ɗari ita ce 8 kuma lambar da ke biye da ita ita ce 7. Don haka kashi ɗari yana ƙaruwa zuwa 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Yi kiyasin 397 × 21. Faɗi ko 8,337 yana yiwuwa.",
      "hint": "Karkata 397 zuwa 400 kuma 21 zuwa 20. Ninka waɗannan a maimakon haka.",
      "answer": "Kimanin 8,000, don haka 8,337 yana yiwuwa amma kiyasin ba zai iya tabbatar da shi ba",
      "feedback": {
        "correct": "Ka yi amfani da kiyasin don abin da zai iya yi, ba ƙari ba.",
        "incorrect": "Hudu ɗari sau ashirin shi ne dubu takwas. Amsa kusa da dubu takwas tana yiwuwa, kuma ba a tabbatar da ita ba."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Kafa 0.649 zuwa matsayin adadi na goma biyu.",
      "modelAnswer": "0.65",
      "marking": [
        "Ya kiyaye adadi na goma biyu daidai a cikin amsar.",
        "Ya kafa lambar darajar goma zuwa sama saboda lamba ta uku bayan digo ita ce 9.",
        "Ya ƙi karɓar 0.650 a matsayin amsar adadi na goma uku, koda yake tana da daraja ɗaya da 0.65, saboda ba ta nuna daidaiton da aka nema ba."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi ya kafa 4,782 zuwa ɗari mafi kusa ya kuma rubuta 4,700, yana mai cewa lamba ta ƙarshe 2 ce don haka lambar ta koma ƙasa. Yi bayanin abin da ya yi kuskure.",
      "modelAnswer": "Sun kalli lamba ta ƙarshe ne maimakon su kalli lambar da ke nan take a gefen dama na gidan ɗari. Kafa lamba zuwa ɗari mafi kusa yana barin ɗari sannan ya share goma da ɗaya, don haka lambar goma, wadda take 8, ita ce take yanke hukunci: 4,782 tana da tazarar goma sha takwas daga 4,800 kuma tazarar tamanin da biyu daga 4,700, don haka 4,800 ce mafi kusa. An watsar da 2 kuma ba a taɓa shawarce ta ba.",
      "marking": [
        "Ya gano cewa an yi amfani da lambar da ba ta dace ba wajen yanke hukunci.",
        "Ya ambaci lambar goma a matsayin wadda take ba da rahoton tazarar.",
        "Ya ba da 4,800 kuma ya goyi bayanta da tazara zuwa ga kowace ɗari da ke maƙwabtaka da ita."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi yana son kiyasin 48 × 21 cikin gaggawa. Shin ɗalibin ya kamata ya kafa lambobin biyu zuwa goma mafi kusa ko zuwa ɗari mafi kusa? Yi bayanin wanne zaɓi ne yake ba da kiyasin da ya fi amfani kuma me ya sa.",
      "modelAnswer": "Kafa su biyun zuwa goma mafi kusa: 48 ya zama 50 kuma 21 ya zama 20, wanda yake ba da 50 × 20 = 1,000. Wannan kusa yake da ainihin 1,008 kuma yana kiyaye girman dukkan abubuwan da ake ninkawa. Kafa su zuwa ɗari mafi kusa zai ba da 0 × 0 = 0 ga 48 da 21, wanda yake lalata kiyasin. Dole ne daidaito ya dace da girman lambobin da kuma manufar kiyasin.",
      "marking": [
        "Ya zaɓi goma mafi kusa maimakon ɗari mafi kusa.",
        "Ya ba da kiyasin 50 × 20 = 1,000 (ko daidaitaccen ƙimar da ta dace).",
        "Ya yi bayanin cewa kafa waɗannan lambobin zuwa ɗari yana sa su rasa girmansu kuma ya sa kiyasin ya zama mara amfani."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi ya kafa 2.49 zuwa 2.5 sannan ya ninka da 4, ya samu 10. Ainihin samfurin shi ne 9.96. Yi bayanin me ya sa kiyasin da aka kafa ya fi girma. Faɗa ko kiyasin har yanzu yana da amfani.",
      "modelAnswer": "An kafa 2.49 zuwa sama zuwa 2.5, don haka abin da aka kafa ya fi girman ainihin abin da ake ninkawa. Ninka da 4 yana kiyaye wannan ƙarin, wanda yake ba da 10 maimakon 9.96. Tazarar ita ce 0.04, wadda take ƙarama ce, don haka kiyasin yana da amfani don duba girman amsar, amma kada a bayar da shi a matsayin ainihin samfurin. Kafa lamba yana canza darajar lissafin da ke biyo baya, ba kawai kamannin lambar ba.",
      "marking": [
        "Ya gano cewa an kafa 2.49 zuwa sama, don haka abin da aka kafa ya fi girma.",
        "Ya yi bayanin cewa ana ɗaukar ƙarin zuwa cikin samfurin, wanda yake ba da 10 maimakon 9.96.",
        "Ya bayyana cewa kiyasin yana da amfani don duba girma amma ba ainihin amsar ba ce."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Wata ƙungiyar agaji ta ba da rahoton cewa mutum 12,847 ne suka halarci wani taro, kuma wata jarida ta buga 'kimanin 13,000'. Wata jaridar kuma ta buga 'kimanin 12,800'. Dukkansu an kafa su ne daga adadi ɗaya. Yi bayanin wane daidaito kowace jarida ta zaɓa. Faɗa wacce ce ta fi amfani ga mai karatu da yake duba filin wasa mai kujeru 13,000.",
      "whyItTransfers": "Dole ne ɗalibi ya zaɓi daidaito don manufa maimakon don lamba, kuma ya ba da hujjar cewa kafa lamba ɗaya ya fi wani amfani. Wannan hukunci shi ne ƙwarewar, kuma ba a iya gani a cikin atisayen kafa lamba.",
      "answer": "Jarida ta farko ta kafa zuwa dubu mafi kusa kuma ta biyun zuwa ɗari mafi kusa. Don tambayar filin wasa, dubu mafi kusa ta fi amfani, saboda kwatancen yana kan ƙarfin ɗaukar mutum kimanin dubu goma sha uku kuma 13,000 tana ba da amsar kai tsaye.",
      "marking": [
        "Ya ambaci daidaiton da kowace jarida ta yi amfani da shi.",
        "Ya haɗa zaɓin daidaito da tambayar da mai karatu yake yi.",
        "Ya ba da hujjar zaɓi ɗaya maimakon ayyana cewa duka biyun daidai suke."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kafa 47 zuwa goma mafi kusa.",
      "answer": "50, saboda tana da tazarar uku daga hamsin da bakwai daga arba'in.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Kafa 9.96 zuwa matsayin adadi na goma ɗaya.",
      "answer": "10.0, saboda kafa adadi na goma zuwa sama yana kaiwa ga ɗaya.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Kafa 3,847 zuwa ɗari mafi kusa da zuwa goma mafi kusa. Yi bayanin me ya sa amsoshin suka bambanta.",
      "answer": "Zuwa ɗari mafi kusa ita ce 3,800, saboda lambar goma ita ce 4. Zuwa goma mafi kusa ita ce 3,850, saboda lambar ɗaya ita ce 7. Daidaito yana canza wace lamba ce take yanke hukunci.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Za ka iya zaɓin daidaito kuma ka karanta lambar da ke yanke hukunci kawai?",
    "Za ka iya yin bayanin me ya sa ƙimar da ke tsakiya take buƙatar yarjejeniyar da aka amince da ita?",
    "Za ka iya sarrafa kafa lamba zuwa sama kuma ka yi amfani da kiyasi don ƙin girman da ba daidai ba?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana sanar da shafi da aka kafa da lambar da ke yanke hukunci da suna, don haka shawarar tana nan ba tare da ganin wace lamba ce ke gefe ba."
    },
    {
      "need": "dyslexia",
      "alternative": "Ana nuna lambobi da shugabannin shafi kuma lambar da ke yanke hukunci tana cikin akwati, don haka matsayin da ake karantawa a bayyane yake maimakon a yi tsammani."
    },
    {
      "need": "colour-vision",
      "alternative": "Ana yi wa lambar da ke yanke hukunci alama da akwati da lakabi, ba a taɓa yin hakan da launi kawai ba."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Dukkan bayanan, misalan, atisaye da kimantawa a cikin wannan darasi na asali ne ga OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakokin a kan abubuwan da aka buga na GCSE lissafi don lamba.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tawagar manhajojin OpenMind",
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

export const HAUSA_TITLE = "Kewaya lamba da ƙiyasin lissafi";
