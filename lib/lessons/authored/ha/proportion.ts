import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, rabon kason da rabo da sauye-sauye: kai tsaye da akasin kai tsaye, ma'aunin rabon kason, da zane-zane na alaƙar da ke da rabon kaso",
    "level": "Key Stage 3 zuwa GCSE Foundation da Higher",
    "note": "An tsara girman aikin bisa ga abubuwan da ke cikin darasin da aka buga. Darasin yana nuna alaƙar kai tsaye da akasin hakan daga abubuwan da ba sa sauyawa, yana amfani da teburi da zane, kuma baya ɗaukar duk wani layi madaidaici a matsayin mai rabon kaso. Ba a sake buga wani takamaiman bayani ko na littafin karatu ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Yanke shawara ko adadi biyu suna da rabon kaso na kai tsaye ta hanyar gwada ko rabonsu bai canza ba, kuma a nemo ma'aunin rabon kason.",
      "evidence": "Idan aka ba da teburi wanda kowane y da aka raba kansa da x ya ba da 3.5, mai koyo zai gane rabon kason kai tsaye, ya rubuta y = 3.5x, kuma ya bayyana dalilin da ya sa teburin da banbancinsu yake daidai amma rabonsu ba ɗaya ba ne, ba shi da rabon kaso."
    },
    {
      "statement": "Yi amfani da rabon kaso kai tsaye don ƙara ko rage girman adadi, gami da adadin da ba ya cikin teburin, sannan a bincika sakamakon da ƙimar kowane ɗaya.",
      "evidence": "Mai koyo zai gano cewa kilo 5 yana kashe £12.50, ya lissafta kuɗin kilo ɗaya £2.50, kuma ya yi amfani da shi wajen nemo kuɗin kilo 8 a matsayin £20 maimakon ƙara £12.50 da £7.50 ta hanyar zato."
    },
    {
      "statement": "Gane akasin rabon kaso daga samfurin da bai canza ba, a yi amfani da y = k/x, kuma a bambanta shi da alaƙar da ke kawai raguwa.",
      "evidence": "Mai koyo zai nuna cewa ma'aikata shida suna ɗaukar kwanaki takwas kuma ma'aikata huɗu suna ɗaukar sha biyu saboda duka biyun suna ba da kwanakin ma'aikata 48, kuma zai ƙi y = 10 − x a matsayin akasin rabon kaso saboda samfurinsa ba ɗaya yake ba."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Wani girke-girke yana amfani da kason garin flour 2 da kason madara 3. Wane juzu'i na haɗin ne garin flour?",
        "answer": "2/5. Gaba ɗayan yana da kason 2 + 3 = 5, don haka garin flour sashi ne biyu daga cikin waɗannan sassa biyar; 2/3 zai kwatanta garin flour da madara maimakon gaba ɗaya.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Sauƙaƙa rabon 18 : 24.",
        "answer": "3 : 4, bayan an raba sassan biyu da 6. Kwatancen bai canza ba saboda an raba adadin da lambar da ta dace.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani shago yana sayar da dankali a kan £2.50 a kowane kilogram. Wani kuma yana karɓar £5 na kai kaya haɗi da £2 a kowane kilogram. Farashin biyu yana tashi tare da nauyi, amma ɗaya ne kaɗai ke da rabon kaso. Wanne ne, kuma ta yaya za ku iya gane hakan?",
    "why": "Rabon koso shi ne lissafin da ke da ƙima ɗaya ta dindindin. Rabon koso kai tsaye yana sa rabon ya kasance ɗaya, yayin da akasin rabon koso ke sa samfurin ya kasance ɗaya. Gwada abin da ba ya canzawa kafin rubuta duk wani daidaito."
  },
  "explanation": [
    {
      "heading": "Adadin rabo kai tsaye yana da ma'ana wadda ba ta sauyawa",
      "paragraphs": [
        "Abubuwa biyu suna cikin rabo kai tsaye a lokacin da kowannensu ya kasance ninki ne da aka tsayar na ɗayan. Ana rubuta shi a matsayin daidaito, y = kx, inda k ke nuna lambar da ba ta sauyawa ta rabo. Ka raba y da x ga kowace ma'aurata da ta dace kuma za ka sami k. Wannan rabo ne gwaji kuma amsa ce a mataki ɗaya. Wani rumfa a kasuwa tana karɓar £2.50 ga kowane kilogiram na tufli. Kowane nauyi yana ba da rabo ɗaya, 2.50. Ka ninka nauyin sau biyu kuma farashin zai ninka ma. Muddin ƙimar ta yi ƙarfi, layin zai fi zama mai tsayi. Wuraren suna kan wani layi madaidaici wanda yake wucewa ta (0, 0).",
        "Layin madaidaici shi kaɗai bai isa ya tabbatar da rabo kai tsaye ba. Wani taksi yana karɓar £3 na farawa tare da £2 ga kowane kilomita. Kuɗinsa shi ne 2d + 3, wanda yake madaidaici amma ba mai rabo ba. Ga d = 4 rabon shi ne 2.75. Ga d = 9 rabon shi ne 2.33. Ana biyan kuɗin farawa sau ɗaya ne, don haka bai taɓa girma tare da nisa ba. Wannan shi ne dalilin da ya sa dole ne layin ya wuce ta mafari. Gwajin rabo yana kama ɓoyayyen kuɗin da aka tsayar a take."
      ],
      "taught": {
        "paragraphs": [
          "Adadi biyu suna cikin daidaiton kai tsaye lokacin da ɗayan ya zama ninki na ɗayan da aka kayyade, wanda ake rubutawa y = kx inda k ke zama lambar ci gaba ta daidaito. Raba y da x ga kowace ma'aurata da ta dace domin samun k. A kan £2.50 a kowane kilogram, kowace nauyi na ba da rabon 2.50; ninka nauyin yana ninka kuɗin. Wuraren suna kan layi madaidaici wucewa ta mafari.",
          "Layin madaidaici kaɗai bai isa ya tabbatar da daidaiton kai tsaye ba. Direban taxi yana karɓar £3 na farawa tare da £2 a kowane kilomita, don haka C = 2d + 3; a d = 4 rabon shine 11/4 = 2.75, kuma a d = 9 shine 21/9 ≈ 2.33. Kuɗin farawa na dindindin ba ya ƙaruwa tare da nisa, don haka rabon yana canzawa kuma layin ba ya wuce ta mafari."
        ],
        "keyTerms": [
          "daidaiton kai tsaye",
          "lambar ci gaba ta daidaito",
          "mafari"
        ],
        "question": "Tebur din yana nuna nauyi 2 kg → £5, 4 kg → £10 da 6 kg → £15. Shin farashi yana daidaita kai tsaye da nauyi?",
        "choices": [
          {
            "text": "E, saboda kowace ma'aurata tana ba da 2.5 lokacin da aka raba farashi da nauyi.",
            "correct": true,
            "why": "5 ÷ 2 = 2.5, 10 ÷ 4 = 2.5 da 15 ÷ 6 = 2.5. Rabon yana daidaita, don haka farashin yana daidaita kai tsaye."
          },
          {
            "text": "A'a, saboda farashin yana tashi tare da nauyin.",
            "correct": false,
            "why": "Daidaiton kai tsaye yana tashi yayin da ɗayan adadin ke tashi. Gwajin shine rabon dindindin, kuma anan shine 2.5."
          },
          {
            "text": "E, saboda duk wani layi madaidaici yana daidaita.",
            "correct": false,
            "why": "Layi madaidaici tare da kuɗin dindindin ba ya daidaita. Dole ne layin ya wuce ta mafari, kuma rabon dindindin yana ba da 2.5 anan."
          },
          {
            "text": "A'a, saboda 2, 4 da 6 ba su cikin daidaito.",
            "correct": false,
            "why": "Nauyin yana cikin rabo na 1 : 2 : 3, kuma farashin yana cikin rabon guda ɗaya. Rabon shine 2.5 duk lokacin."
          }
        ],
        "why": "Raba kowane farashi da nauyinsa: 5/2 = 10/4 = 15/6 = 2.5, don haka rabon yana daidaita kuma dangantakar ita ce daidaiton kai tsaye.",
        "rule": "Adadi biyu suna daidaita kai tsaye lokacin da rabonsu yake dindindin, don haka y = kx kuma zane-zane yana wucewa ta mafari.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → £5: k = 5 ÷ 2 = 2.5\n4 kg → £10: k = 10 ÷ 4 = 2.5\n6 kg → £15: k = 15 ÷ 6 = 2.5\ntaxi: £11 ÷ 4 = 2.75, £21 ÷ 9 ≈ 2.33   (ba dindindin ba)",
          "meaning": "Rabon dindindin shine gwajin daidaiton kai tsaye. Kuɗin da aka ƙara a kan ƙimar yana canza rabon, don haka dangantakar layin ce amma ba daidaito ba ce.",
          "example": "A kan £2.50 a kowane kilogram, 5 kg yana cin £12.50 kuma 8 kg yana cin £20. Duk rabon sune 2.50, kuma zane-zane layin madaidaici ne ta hanyar (0, 0)."
        },
        "quickGo": {
          "prompt": "Kilogram biyar na apples suna cin £16 kuma kilogram takwas suna cin £25.60. Shin wannan yana nuna daidaiton kai tsaye, kuma menene k?",
          "choices": [
            {
              "text": "E, k = £3.20 a kowane kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3.20 da 25.60 ÷ 8 = 3.20. Rabon yana dindindin, don haka farashin yana daidaita kai tsaye tare da nauyi inda k = 3.20."
            },
            {
              "text": "A'a, saboda jimlar farashin yana canzawa tare da nauyi.",
              "correct": false,
              "why": "Daidaiton kai tsaye yana ba da damar jimlar ta canza. Gwajin shine ko rabon yana ci gaba da kasancewa dindindin, kuma duka biyu sun raba zuwa 3.20."
            },
            {
              "text": "E, k = £16 a kowane kg.",
              "correct": false,
              "why": "£16 shine jimlar farashin na 5 kg. Lambar ci gaba ita ce farashin 1 kg: 16 ÷ 5 = £3.20."
            },
            {
              "text": "A'a, saboda rabon yana canzawa.",
              "correct": false,
              "why": "16 ÷ 5 = 3.20 da 25.60 ÷ 8 = 3.20, don haka rabon iri ɗaya ne."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Nemi daidaitaccen ƙima (constant), sannan ka yi amfani da ita",
      "paragraphs": [
        "Ƙimar da ba ta sauyawa ita ce adadin abu ɗaya. A ce tawada uku suna kudi £1.20. Raba 1.20 kashi 3 don samun £0.40 ga kowace tawada. Don haka k = 0.4 kuma daidaiton farashi shi ne C = 0.4n. Yanzu kowace lamba ta tawada tana da sauƙin sanin farashinta. Tawada bakwai suna kudi 7 × 0.40 = £2.80. Tawada goma sha biyu suna kudi 12 × 0.40 = £4.80. Girke-girke yana aiki a haka nan ma. Gram ɗari huɗu na fulawa yana isa mutane biyar. Gram tamanin ga kowane mutum yana ba mutane bakwai gram 560. Wannan hanyar tana aiki ne idan sabon adadin ba kawai ninki biyu ba ne mai sauƙi. Ninka biyu da rabawa ba sa aiki a kan lambobi kamar bakwai.",
        "Tebur na ƙima yana nuna wannan ra'ayin a cikin shafi. Nemo rabo ga kowane sahu kusa da lambobi. Lokacin da kowane rabo ya dace, ma'auratan suna cikin daidaitaccen rabo kai tsaye (direct proportion). Wannan ƙimar da aka raba ita ce k. Ajiye rukunin tare da daidaitaccen ƙima don ma'anar ta kasance a bayane. Jimlar da ke ci gaba da tashi ba ta warware tambayar ba. Kuɗin motar ta tashi, amma rabonta bai dace ba. Adadin gudun tafiya kamar mil a kowace awa shi ne ma'auni mai daidaituwa ma. Yana gaya muku saurin kowace awa na tafiya mai daidaito."
      ],
      "taught": {
        "paragraphs": [
          "Maikala ita ce adadin da yake wakiltar bangare ɗaya ko naúra ɗaya. Idan biro 3 suna kudin £1.20, ka raba 1.20 da 3 domin samun £0.40 a kowane biro, don haka k = 0.4 da C = 0.4n. Sannan biro 7 suna kudin 7 × 0.40 = £2.80 kuma biro 12 suna kudin 12 × 0.40 = £4.80. Hakanan girke-girke yake aiki: grams 400 na garin flour da ke isar wa mutane biyar shi ne grams 80 ga kowane mutum, don haka mutane bakwai suna bukatar grams 560.",
          "A cikin tebur, ka raba kowane sakamako da abin da ya dace da shi sannan ka rubuta rabo (quotient) a kusa da saitin. Idan kowane rabo ya yi daidai, to ma'auratan suna daidaita kai tsaye kuma wannan darajar da aka raba ita ce maikala. Ka riƙe raka'a tare da maikala sannan ka duba sabon ma'aurata ta hanyar raba shi kuma. Saurin raka'a mai daidaito, kamar mil a cikin awa ɗaya, shi ma rabo ne mai maikala."
        ],
        "keyTerms": [
          "maikala",
          "saurin raka'a",
          "rabo"
        ],
        "question": "Biro uku suna kudin £1.20. Nawa ne kudin biro bakwai a daidai wannan farashin?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Biro ɗaya yana kudin £1.20 ÷ 3 = £0.40, don haka biro bakwai suna kudin 7 × £0.40 = £2.80."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Wannan shi ne farashin biro uku, ba bakwai ba. Biro ɗaya yana kudin £0.40, don haka bakwai suna kudin £2.80."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Wannan yana ninkawa £1.20 da 7, yana ɗaukar £1.20 a matsayin farashin biro ɗaya. Farashin raka'a shi ne £0.40."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "£1.60 shi ne kudin biro huɗu a kan £0.40 kowanne. Biro bakwai suna kudin £2.80."
          }
        ],
        "why": "Nemi farashin biro ɗaya: £1.20 ÷ 3 = £0.40. Sa'an nan ka ninka da 7 domin samun £2.80.",
        "rule": "Nemi maikala ta hanyar raba adadi ɗaya da adadi mai dace da shi, sannan ka ninka sabon adadin da wannan maikala.",
        "formula": {
          "notation": "biro 3 suna kudin £1.20\nbiro ɗaya = £1.20 ÷ 3 = £0.40\nC = 0.4n\nbiro 7: 7 × 0.40 = £2.80\nbiro 12: 12 × 0.40 = £4.80",
          "meaning": "Raba shi da adadin yana bayar da darajar raka'a ɗaya, wadda ita ce maikala. Ninkawa da sabon adadin yana amfani da daidai wannan farashin.",
          "example": "Idan grams 400 na garin flour yana isar wa mutane 5, mutum ɗaya yana buƙatar grams 80. Mutane bakwai suna buƙatar 7 × 80 = grams 560, wanda yake aiki koda sabon lamba ba ninki mai sauƙi ba ne."
        },
        "quickGo": {
          "prompt": "Biro huɗu suna kudin £6. A daidai wannan farashin, nawa ne kudin biro goma?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Biro ɗaya yana kudin £6 ÷ 4 = £1.50, don haka biro goma suna kudin 10 × £1.50 = £15."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "£12 shi ne kudin biro takwas a kan £1.50 kowanne. Biro goma suna kudin £15."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Wannan yana ɗaukar £1 a matsayin kudin biro ɗaya. Saurin raka'a shi ne £6 ÷ 4 = £1.50, wanda yake ba da £15 ga biro goma."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Wannan yana ninkawa £6 da 4 maimakon ninkawa zuwa biro goma. Biro goma suna kudin £15."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Proportion ta akasi tana da madaidaicin samfur",
      "paragraphs": [
        "Adadi biyu suna da akasin proportion ne idan samfurinsu ya kasance tsayayye. Don haka xy = k, wanda ya juya zuwa y = k/x. Ma'aikata huɗu suna ɗaukar kwanaki 6 don gama aiki. Jimillar aikin ita ce 4 × 6 = 24 ma'aikata-kwanaki. Tare da ma'aikata 3, raba 24 da 3 don samun kwanaki 8. Sauya ma'aikata sau biyu kuma lokacin ya ragu zuwa rabinsa, saboda jimillar aikin a tsaye take. A nan k = 24 kuma daidaiton shi ne d = 24/w. Buga littattafai shi ma na akasi ne. Injinmi shida suna buƙatar mintuna 10, don haka injuna goma sha biyu suna buƙatar mintuna 5.",
        "Wani zane-zane da ke karkata ƙasa bai tabbatar da cewa akwai proportion ta akasi ba. Wani wanka yana ɗaukar litita 100 kuma yana zube da lita 2 a minti ɗaya. Ruwan da ya rage shi ne 100 − 2t litita. A t = 5 samfurin shi ne 5 × 90 = 450. A t = 10 samfurin shi ne 10 × 80 = 800. Samfuran sun bambanta, don haka ma'auratan ba su da akasin proportion. Zana sandunan auna daga sifiri lokacin da kake zana ma'auratan. Jarabawar samfur tana raba jimillar da aka raba daga adadin da ke faɗuwa. Duk wani doka ta wannan nau'in tana ɗauka cewa ƙimar tana tsaye a ko'ina cikin dukan yankin. Tabbatar da wannan zato kafin ka amince da dabara."
      ],
      "taught": {
        "paragraphs": [
          "Adadi biyu suna da rabon rabo na juyawa (inverse proportion) idan samfurinsu ya kasance tabbatacce, don haka xy = k da y = k/x. Ma'aikata huɗu da suka ɗauki kwanaki 6 suna amfani da ma'aikata-kwanaki 4 × 6 = 24; ma'aikata uku suna daukar 24 ÷ 3 = 8 kwanaki. Ninka ma'aikata yana raba lokacin biyu idan an tsayar da aikin gaba ɗaya. Injinai shida da suka ɗauki mintuna 10 suna amfani da inji-mints 60, don haka injinai sha biyu suna ɗaukar mintuna 5.",
          "Wani zane mai sauka ƙasa bai tabbatar da rabon rabo na juyawa ba. Wani wanka yana ɗaukar lita 100 kuma yana zubarwa a daidaiton lita 2 a minti ɗaya, wanda ya bar lita 100 − 2t. A t = 5 samfurin shine 5 × 90 = 450, kuma a t = 10 shine 10 × 80 = 800; samfuran sun bambanta, don haka ba rabon rabo na juyawa bane. Ninka biyu don gwada samfurin da bai canza ba, kuma a duba cewa gudu yana kasancewa daidai a cikin kewayon."
        ],
        "keyTerms": [
          "rabon rabo na juyawa",
          "samfurin da bai canza ba",
          "ma'aikata-kwanaki"
        ],
        "question": "Ma'aikata huɗu suna ɗaukar kwanaki 6 don kammala aiki. Wane lokaci ma'aikata uku suke ɗauka a daidaiton gudu ɗaya?",
        "choices": [
          {
            "text": "kwanaki 8",
            "correct": true,
            "why": "Aikin da aka tsayar shine 4 × 6 = 24 ma'aikata-kwanaki. Ma'aikata uku suna ɗaukar 24 ÷ 3 = 8 kwanaki."
          },
          {
            "text": "kwanaki 4.5",
            "correct": false,
            "why": "Wannan yana rage kwanaki 6 da 3/4 a matsayin rabon rabo kai tsaye. Ƙananan ma'aikata suna ɗaukar lokaci mai tsawo, don haka amsar ita ce kwanaki 8."
          },
          {
            "text": "kwanaki 7",
            "correct": false,
            "why": "Wannan yana ƙara rana ɗaya don ma'aikata ɗaya da ta rage. Aikin da aka tsayar shine 24 ma'aikata-kwanaki, don haka ma'aikata uku suna buƙatar kwanaki 8."
          },
          {
            "text": "kwanaki 24",
            "correct": false,
            "why": "24 shine jimillar ma'aikata-kwanaki, ba lambar kwanaki ga ma'aikata uku ba. Raba da 3 don samun kwanaki 8."
          }
        ],
        "why": "Aikin shine 4 × 6 = 24 ma'aikata-kwanaki, don haka ma'aikata uku suna buƙatar 24 ÷ 3 = 8 kwanaki.",
        "rule": "Ƙwayoyi biyu suna da rabon rabo na juyawa idan samfurinsu yana daidaito, don haka y = k/x kuma ƙara ɗaya yana rage ɗayan idan jimillar ta kasance ta tsaya.",
        "formula": {
          "notation": "xy = k, y = k/x\nma'aikata 4 × kwanaki 6 = ma'aikata-kwanaki 24\nma'aikata 3: 24 ÷ 3 = kwanaki 8\nduba: 3 × 8 = 24\ninjinai 8 × awowi 3 = inji-awowi 24\ninjinai 6: 24 ÷ 6 = awowi 4",
          "meaning": "Jimillar aiki shine samfurin da bai canza ba. Raba shi da sabuwar lambar ma'aikata ko injinai yana ba da sabon lokaci.",
          "example": "Wanka mai zubarwa a daidaiton gudu yana da raguwar ƙara, amma samfurin lokaci × ƙara yana canzawa: 5 × 90 = 450 da 10 × 80 = 800. Ragowa kaɗai ba rabon rabo na juyawa bane."
        },
        "quickGo": {
          "prompt": "Injinai biyar suna ɗaukar awowi 12 don kammala aiki. Wane lokaci injinai shida suke ɗauka a daidaiton gudu ɗaya?",
          "choices": [
            {
              "text": "awowi 10",
              "correct": true,
              "why": "Aikin da aka tsayar shine 5 × 12 = 60 inji-awowi. Injinai shida suna ɗaukar 60 ÷ 6 = awowi 10."
            },
            {
              "text": "awowi 14.4",
              "correct": false,
              "why": "Wannan yana amfani da rabon rabo kai tsaye, 12 × 6/5 = 14.4. Ƙarin injinai suna kammalawa da wuri, don haka samfurin 60 an tsayar da shi kuma lokacin shine awowi 10."
            },
            {
              "text": "awowi 13",
              "correct": false,
              "why": "Ƙarin injinai suna rage lokacin, ba ƙara shi ba. 60 inji-awowi ÷ 6 = awowi 10."
            },
            {
              "text": "awowi 2",
              "correct": false,
              "why": "Wannan yana raba 12 da 6 kai tsaye maimakon amfani da 60 inji-awowi da aka tsayar. 60 ÷ 6 = awowi 10."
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
      "body": "x, y da k sune adadi da kuma gundura ba tare da wani raka'a ba; m shi ne taro a kg; C shi ne kuɗi a £. Dabaru sun nuna y = kx da C = 2.50m: rabon y da x yana bada k = 2.50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, don haka k = 2.50",
      "caption": "Rabon shine gwaji da kuma lamba mai tsayayye. Kilogram biyar akan £2.50 a kowane kilogram yana bada £12.50. Kilogram takwas yana bada £20, domin kowane kilogram yana ƙara adadi guda."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x da y sune adadi biyu a cikin tebur, ba tare da raka'a ba. Tebur da layin suna nuna y = 3.5x, domin rabon y da x yana bada 3.5 a kowane lokaci.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 a kowane lokaci   ·   y = 3.5x",
      "caption": "Rabon shine 3.5 ga kowane nau'i. Wannan ita ce shaida ta kai tsaye ta daidaito. Zane yana tashi sama da kyau kuma yana wucewa ta mafari. Layin da yake da cajin farawa mai tsayayye yana tashi amma yana wuce mafari.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "kilogiram",
          "yLabel": "kuɗi (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Nau'i uku suna kan layi daya madaidaici wanda yake wucewa ta mafari. 2 kg yana biyan £7, 4 kg yana biyan £14 kuma 6 kg yana biyan £21. Gangara ta kasance 3.5, wanda shine rabon da kowane jere na tebur ke bayarwa. Wucewa ta mafari shine abin da ke sanya shi daidai."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y da k sune adadi biyu masu canjawa da kuma samfurinsu mai tsayayye, duk ba tare da raka'a ba. Dabaru suna cewa xy = k da y = k/x: a nan 6 × 8 = 48 kwanakin ma'aikata.",
      "notation": "xy = k   ·   y = k/x   ·   ma'aikata 6 × kwanaki 8 = 48 kwanakin ma'aikata   ·   ma'aikata 4 → 48 ÷ 4 = kwanaki 12",
      "caption": "Ma'aikata shida na kwanaki takwas da ma'aikata huɗu na kwanaki goma sha biyu duk suna bada kwanakin ma'aikata 48. Jimlar aikin tana da tsayayye, don haka ninkawa adadi biyu shine abin da ba ya canzawa. Samfurin ba lambar ma'aikata kaɗai ba ne, ko lambar kwanaki kaɗai ba ce."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Kilogram biyar na dankali sun kudin £12.50 akan farashi mai tsayayye a kowane kilogram. Nemo kuɗin kilogram takwas.",
      "steps": [
        {
          "move": "Tabbatar cewa farashin yana daidai da taro. Nemo kuɗin kilogram ɗaya: 12.50 ÷ 5 = £2.50.",
          "why": "Farashi mai tsayayye a kowane kilogram yana nufin rabon yana da tsayayye. Raba kuɗi da taro don samun shi. Rabawa da biyar yana ba da ƙimar raka'a, wanda shine ci gaba mai daidaito."
        },
        {
          "move": "Rubuta dangantakar kamar C = 2.50m. C shine kuɗin da ke cikin fam kuma m shine taron a cikin kilogram.",
          "why": "Dabarar tana rubuta ci gaba mai daidaito sau ɗaya kuma tana sanya shi sake amfani. Ba sabon salo ba ne. Shi ne ƙimar raka'a da aka rubuta don kowane taro."
        },
        {
          "move": "Sauya m = 8: C = 2.50 × 8 = 20. Kilogram takwas sun kudin £20. Duba: 20 ÷ 8 = 2.50, daidai ƙimar raka'a.",
          "why": "Sauyawa yana amfani da ci gaba mai daidaito ga sabon taro. Dubawa yana nuna sabon nau'i yana da rabon da ya dace da nau'i na farko. Amsar ita ce £20, ba £12.50 tare da zato ba."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Ma'aikata shida za su iya kammala aiki a cikin kwanaki takwas. Da zaton suna aiki a daidai wannan ƙimar, wanne lokaci ma'aikata huɗu za su dauka?",
      "steps": [
        {
          "move": "Nemo adadin aikin da yake tsayayye. Ninka ma'aikata da kwanaki: 6 × 8 = 48 kwanakin ma'aikata.",
          "why": "Aikin yana da jimlar adadin aiki guda. Don haka samfurin ma'aikata da kwanaki yana da tsayayye. Wannan shine abin da ba ya canzawa na kishiyar daidaito."
        },
        {
          "move": "Rubuta 4 × d = 48. Ma'aikata huɗu dole ne su ci gaba da yin aikin kwanakin ma'aikata 48 guda ɗaya.",
          "why": "Ƙananan ma'aikata, amma kowannensu yana aiki da daidai wannan ƙimar. Jimlar aikin ba ta canzawa. Samfurin yana tsayayye a 48, don haka kwanakin dole ne su tashi."
        },
        {
          "move": "Raba ɓangarorin biyu da 4: d = 48 ÷ 4 = 12. Ma'aikata huɗu sun ɗauki kwanaki goma sha biyu. Duba: 4 × 12 = 48.",
          "why": "Rabawa tana keɓe sabon lokaci. Dubawa yana nuna samfurin ya dace da nau'i na farko. Amsar ita ce kwanaki goma sha biyu, ba takwas da biyu ba."
        }
      ],
      "answer": "kwanaki 12"
    },
    {
      "id": "w3",
      "prompt": "Tebur yana nuna x = 2, 5, 8 da y = 7, 17.5, 28. Yanke shawara ko y yana daidai da x, kuma rubuta dangantakar.",
      "steps": [
        {
          "move": "Raba kowane y da x nasa. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "Daidaito kai tsaye yana buƙatar rabon da ya dace don kowane nau'i. Rabon da ya bambanta yana nufin haɗin ba kai tsaye bane, koda kuwa abubuwan da suka fito sun tashi."
        },
        {
          "move": "Rabon koyaushe 3.5 ne. Don haka dangantakar tana daidai da k = 3.5.",
          "why": "Rabo mai tsayayye shine abin da daidaito kai tsaye ke nufi. Ci gaba mai daidaito yana ninka kowane x don bada y nasa. Ba tazarar da ke tsakanin ƙimar y na gaba ba ce."
        },
        {
          "move": "Rubuta y = 3.5x. Duba tare da nau'i na uku: 3.5 × 8 = 28, wanda ya dace da teburin.",
          "why": "Dabarar tana samar da kowane nau'i. Sanya ɗaya daga cikin abubuwan da aka shigar na asali kuma ka dawo da fitarwa ta. Wannan shine binciken cewa ci gaba mai daidaito yana daidai."
        }
      ],
      "answer": "Ee, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Kowace dangantakar layi madaidaici daidaito ce kai tsaye.",
      "whyItFails": "Daidaito kai tsaye yana buƙatar rabon da ya dace da zane ta hanyar mafari. Layin y = 3x + 2 madaidaici ne, amma rabonsa yana canzawa. A x = 1 rabon shine 5. A x = 2 shine 4. +2 shine adadi mai tsayayye wanda baya daidaita da x. Don haka ninkawa x baya ninka y.",
      "correction": "Gwada rabon, kar ka duba siffar. Raba y da x don nau'i biyu aƙalla. Sakamako daban-daban yana nufin dangantakar layi ce amma ba daidaito ba ce. Hakanan zanen dole ne ya wuce ta mafari.",
      "contrast": {
        "wrong": "y = 3x + 2 daidaito ne domin zanensa layi madaidaici ne",
        "right": "y = 3x daidaito ne. y = 3x + 2 yana da cajin da aka tsayar, don haka rabonsa yana canzawa"
      }
    },
    {
      "id": "m2",
      "belief": "Idan adadi ɗaya ya tashi yayin da wani ya sauka, dangantakar ita ce kishiyar daidaito.",
      "whyItFails": "Dangantakar da ke raguwa zata iya bin kowace doka. Adadin y = 100 − 2x yana faduwa yayin da x ke tashi. Samfurinsa da x ba shi da tsayayye. A x = 5 samfurin shine 450. A x = 10 shine 800. Kishiyar daidaito tana buƙatar samfurin ya kasance iri ɗaya. Sannan ana raba jimlar iri ɗaya tsakanin adadi mai canzawa.",
      "correction": "Ninka nau'i. Kar a yanke hukunci ta hanyar jagora kaɗai. xy mai tsayayye yana nufin kishiyar daidaito. Samfurin mai canzawa yana nufin raguwar ta fito ne daga wani abu daban.",
      "contrast": {
        "wrong": "tankin yana wofi, don haka lokaci da ƙarfi suna da kishiyar daidaito",
        "right": "ƙarfin yana faduwa, amma samfurin da ya dace ne kawai zai sa dangantakar ta zama kishiya"
      }
    },
    {
      "id": "m3",
      "belief": "Ci gaba mai daidaito na daidaito shine adadin da aka ƙara a kowane lokaci. Don haka tebur mai matakai daidai daidaito ne.",
      "whyItFails": "Matakai daidai suna nufin banbanci mai tsayayye, ba rabon da ya dace ba. Dauki jerin 3, 6, 9, 12. Matakansa daidai suke. Rabonsa 3 ne a kowane lokaci: 3/1 = 6/2 = 9/3 = 12/4 = 3. Don haka daidaito ne. Yanzu dauki 5, 8, 11, 14. Matakansa ma daidai suke. Amma rabon sune 5, 4, 3.67 da 3.5. Don haka ba daidaito bane. Matsakaicin mataki kaɗai ba zai iya yanke shawara ba. Gwajin rabo ne ke yanke shawara.",
      "correction": "Nemo k ta hanyar raba abin da aka fitar da abin da aka shigar. Sannan gwada daidai wannan rabon akan wani nau'i. Banbanci mai tsayayye ba ratio bane mai tsayayye.",
      "contrast": {
        "wrong": "5, 8, 11, 14 yana da mataki mai tsayayye na 3, don haka daidaito ne",
        "right": "5/1, 8/2, 11/3 da 14/4 ba daidai suke ba, don haka dangantakar ba daidaito ba ce"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Alkali huɗu sun kudin £6. A daidai wannan ƙimar, nawa ne alkalami goma suke kuɗi?",
      "hint": "Nemo kuɗin alkalami guda tukuna. Raba £6 da huɗu. Sannan ninka wannan ƙimar raka'a da goma.",
      "answer": "£15, domin alkalami guda yana kudin £1.50 kuma 10 × 1.50 = 15",
      "feedback": {
        "correct": "Ka nemo ƙimar raka'a kuma ka yi amfani da ita ga alkalami goma. Daidai wannan rabon yana aiki ga nau'i biyu.",
        "incorrect": "Alkali huɗu sun kudin £6, don haka alkalami guda yana kudin £1.50. Alkalami goma suna kudin sau goma na wannan, wanda shine £15. Ƙara £6 da £9 zaiyi aiki ne kawai ta sa'a."
      }
    },
    {
      "id": "p2",
      "prompt": "Na'urori biyar suna ɗaukar awanni goma sha biyu don kammala aiki. Wanne lokaci na'urori shida za su ɗauka a daidai wannan ƙimar?",
      "hint": "Jimlar aikin tana da tsayayye. Ninka na'urori da awanni don samun awannin na'ura. Sannan raba da shida.",
      "answer": "awanni 10, domin 5 × 12 = 60 awannin na'ura kuma 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Ka yi amfani da samfurin da ke da tsayayye, ba bambanci mai tsayayye ba. Don haka ƙarin na'urar ta rage aikin da adadin da ya dace.",
        "incorrect": "Aikin da aka tsayar shine 5 × 12 = 60 awannin na'ura. Na'urori shida suna ɗaukar 60 ÷ 6 = awanni 10, ba sha biyu ba minus ɗaya. Samfurin shine abin da ke tsayayye."
      }
    },
    {
      "id": "p3",
      "prompt": "y yana da kishiyar daidaito da x. Lokacin da x = 5, y = 8. Nemo y lokacin da x = 10.",
      "hint": "Kishiyar daidaito tana da samfurin da ke da tsayayye. Ninka 5 da 8 don nemo ci gaba mai daidaito. Sannan raba da sabon x.",
      "answer": "4, domin 5 × 8 = 40 kuma 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Ka yi amfani da samfurin da ke da tsayayye kuma ka bincika 10 × 4 = 40 ma. Kishiyar dangantakar tana nan.",
        "incorrect": "Ci gaba mai daidaito shine 5 × 8 = 40. Sabon ƙimar shine 40 ÷ 10 = 4, ba 8 ÷ 2 da zato ba. Ninka x yana raba y saboda samfurin yana tsayayye a 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y na da alaƙar kai tsaye da x. Lokacin da x = 6, y = 18. Nemo y lokacin da x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Nemo lambar dindindin daga 18 ÷ 6 = 3.",
        "Ninka lambar dindindin da 10 don samun 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani mai koyo ya ce y = 3x + 2 yana nuna daidaiton kai tsaye saboda ninka x yana ninka sashin 3x. Yi bayanin dalilin da yasa wannan alaƙar ba ta daidaita kai tsaye ba.",
      "modelAnswer": "Daidaiton kai tsaye yana buƙatar rabon y/x ya kasance mai dindindin kuma zane-zane ya wuce ta mafari. Ga y = 3x + 2, lokacin da x = 1, y = 5 kuma y/x = 5; lokacin da x = 2, y = 8 kuma y/x = 4. Rabon ya canza, don haka alaƙar ba ta daidaita ba. Ninka x yana ninka 3x, amma an biya tabbataccen 2 sau ɗaya; 2(3x + 2) = 6x + 4, yayin da sanya 2x cikin dokar yana bayar da 6x + 2, don haka abubuwan da suka fito ba su daidaita ba. Layin madaidaici ne amma yankewarsa shine 2, ba 0 ba.",
      "marking": [
        "Ya bayyana cewa daidaiton kai tsaye yana buƙatar rabon dindindin da zane ta mafari.",
        "Yana lissafin rabo biyu, kamar 5/1 da 8/2, kuma ya nuna cewa sun bambanta.",
        "Yana bayanin cewa tabbataccen 2 baya sauyawa tare da x, don haka ninka x ba ya ninka y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y yana da alaƙar kaba-da-fadi (inverse proportion) da x. Lokacin da x = 3, y = 4. Nemo y lokacin da x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Nemo samfurin dindindin 3 × 4 = 12.",
        "Raba 12 da sabon x don samun 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Lokacin tafiyar mai keke yana da alaƙar kaba-da-fadi da matsakaicin gudu a kan takamaiman hanya. A 15 km/h tafiyar tana daukan minti 40. Wane lokaci ne zai dauka a 20 km/h, kuma wane matsakaicin gudu ne zai sa tafiyar ta dauki minti 30?",
      "whyItTransfers": "Mai koyo yana buƙatar zaɓar kaba-da-fadi daga yanayin gaske, nemo lambar dindindin daga lokaci da gudu maimakon daga adadin ma'aikata, sannan ya yi amfani da lambar dindindin guda ɗaya ta hanyoyi biyu. Naúrar sun bambanta da misalan darasin, don haka dole ne a fahimci abin da ba ya canzawa maimakon kawai bin teburin da aka tuna.",
      "answer": "Lambar dindindin ita ce 15 × 40 = 600 mintunan-gudu. A 20 km/h lokacin shine 600 ÷ 20 = minti 30. Don tafiyar minti 30 gudun shine 600 ÷ 30 = 20 km/h, wanda ya dace da sakamakon farko. Samfurin yana tsayawa a 600 saboda hanyar iri ɗaya ce; ninka gudun yana raba lokacin biyu, amma saboda nisan ya zama tabbatacce.",
      "marking": [
        "Yana ninka 15 da 40 don nemo lambar dindindin 600.",
        "Yana raba 600 da 20 don samun minti 30.",
        "Yana raba 600 da 30 don samun 20 km/h.",
        "Yana bayanin cewa nisan da aka tsayar yana sa samfurin ya zama dindindin, don haka alaƙar kaba-da-fadi ce."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Idan y yana da alaƙar kai tsaye da x kuma y = 12 lokacin da x = 4, nemo y lokacin da x = 7.",
      "answer": "21. Lambar dindindin ita ce 12 ÷ 4 = 3, don haka y = 3 × 7 = 21; rabon shine 3 ga ma'aurata duka biyu.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Idan y yana da alaƙar kaba-da-fadi da x kuma y = 5 lokacin da x = 6, nemo y lokacin da x = 15.",
      "answer": "2. Samfurin shine 30, don haka y = 30 ÷ 15 = 2; samfurin shine 30 ga ma'aurata duka biyu.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Wani tebur ya ba da x = 1, 2, 3 da y = 4, 7, 10. Shin y yana da alaƙar kai tsaye da x? Yi bayani a hukunci ɗaya.",
      "answer": "A'a: rabon sune 4, 3.5 da 3.33, don haka ba su zama dindindin ba. Bambance-bambancen da suka daidaita na 3 suna nuna alaƙar layi, ba daidaito ba.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya gwada daidaiton kai tsaye ta hanyar bincika rabon dindindin da mafari?",
    "Za ka iya nemo lambar dindindin ta daidaito kuma ka yi amfani da ita don auna yawa?",
    "Za ka iya gane alaƙar kaba-da-fadi daga samfurin dindindin kuma ka yi amfani da y = k/x?",
    "Za ka iya bambanta alaƙar daidaito da layukan da kawai suke tashi ko suke sauka?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana karanta kowace alaƙa a matsayin hukunci — y daidai yake da k ninka x, ko x ninka y daidai yake da k — kuma an bayyana kowace tebur ta hanyar ma'auratanta maimakon matsayin shafi kaɗai."
    },
    {
      "need": "dyslexia",
      "alternative": "An rubuta jarabawar a kan nata layin kafin aljebra: raba don daidaiton kai tsaye, ninka don kaba-da-fadi, sannan a rubuta daidaiton."
    },
    {
      "need": "motor",
      "alternative": "Ana buga amsoshi azaman ƙima ko daidaito gajere; ba a buƙatar zana zane-zane ko ja don nuna alaƙar."
    },
    {
      "need": "colour-vision",
      "alternative": "An bayyana zane-zane ta hanyar yankewarsa da rabonsa na dindindin, don haka banbancin launi tsakanin layuka ba shi ne kawai shaidar ba."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta shi don OpenMind.",
      "reproduction": "none",
      "note": "Duk bayanan, teburorin, misalan aiki, abubuwan motsa jiki da canja wurin keke na asali ne na OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakar a kan abubuwan da ke cikin lissafin GCSE da aka buga don rabo, daidaito da ƙimar sauyi.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar tsarin karatun OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const HAUSA_TITLE = "Rabon Koso";
