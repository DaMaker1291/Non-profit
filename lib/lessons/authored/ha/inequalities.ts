import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, aljebra: rashin daidaiton layi, saitin mafita a kan layin lambobi, haɗaɗɗiyar rashin daidaito da mafita na lambobi cikakku",
    "level": "Daga Key Stage 3 zuwa GCSE",
    "note": "An yi nuni da iyakar karatun bisa ga abin da GCSE ta wallafa game da abubuwan da ke cikin ilimin lissafi. Dukkan bayanai, misalai, horo, kimantawa da kuma canja wurin jigilar kaya na asali ne. Ba a sake buga wani bayani na ƙayyadaddun tsari, littafin karatu ko rubutun jarrabawa ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Warware rashin daidaiton layi kuma wakilci saitin mafitansa a kan layin lambobi.",
      "evidence": "Ɗalibin yana warware 4x − 3 ≤ 17 a matsayin x ≤ 5, yana zana da'irar da aka cika a 5 tare da kibiyar da ke nuni zuwa hagu, kuma yana duba cewa 5 ya cika rashin daidaito yayin da 6 bai cika ba."
    },
    {
      "statement": "Bayyana dalilin da ya sa ninkawa ko rabawa da lamba mara kyau ke juya rashin daidaito, sannan a yi amfani da ƙa'idar daidai.",
      "evidence": "Ɗalibin yana warware −3x + 2 > 11 a matsayin x < −3, yana bayyana cewa rabawa da −3 yana juya tsari, kuma yana duba wata ƙima a kowane gefe na −3."
    },
    {
      "statement": "Warware haɗaɗɗiyar rashin daidaito kuma lissafa mafitansa na lambobi cikakku.",
      "evidence": "Ɗalibin yana warware −2 ≤ 2x + 4 < 10 a matsayin −3 ≤ x < 3 kuma yana lissafa −3, −2, −1, 0, 1 da 2, yana cire 3 saboda iyakar sama ba a haɗa ta ba."
    },
    {
      "statement": "Juya wani ƙa'ida da aka bayyana a kalmomi zuwa rashin daidaito sannan a fassara sakamakon a cikin mahallin da ya dace.",
      "evidence": "Ɗalibin yana tsara kasafin £20 tare da kuɗin shiga £5 da tikitin £3 a matsayin 3n + 5 ≤ 20, yana warware n ≤ 5, kuma yana bayyana cewa a mafi yawa za a iya sayan tikiti biyar."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Warware 5x + 4 = 19, yana nuna kowane akasin aiki.",
        "answer": "Debe 4 daga ɓangarorin biyu don samun 5x = 15, sannan raba ɓangarorin biyu da 5 don samun x = 3. Ana yin aiki ɗaya a ɓangarorin biyu don daidaiton ya kasance daidai.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "A kan layin lambobi, wanne ne ya fi girma, −2 ko −5?",
        "answer": "−2 ya fi girma saboda yana gefen dama na −5. Ya fi girma yana nufin ya fi nisa zuwa dama, don haka lamba mara kyau da ta fi kusa da sifili ta fi girma fiye da wadda ta fi nisa da sifili.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Menene ma'anar ≤, kuma ta yaya yake bambanta da <?",
        "answer": "≤ yana nufin ƙasa da ko daidai da shi, don haka ana haɗa iyakar. < yana nufin ƙasa da shi kawai, don haka ba a haɗa iyakar ba. Wannan bambanci ne ke ƙayyade ko za a cika da'irar ko a bar ta a buɗe.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani lif zai iya ɗaukar nauyi har zuwa 400 kg. Kowane akwati yana da nauyin 25 kg, kuma mai ɗaukar kaya yana da nauyin 80 kg. Idan mai ɗaukar kayan ma ya shiga, lif ɗin zai iya ɗaukar akwatuna cikakku nawa?",
    "why": "Daidaito yana neman ƙima ɗaya, yayin da rashin daidaito yake neman jerin ƙimomi da suka cika wani iyaka. Warwarewa yana aiki kamar daidaito, sai dai lokacin ninkawa ko rabawa da lamba mara kyau, wanda ke juya tsari kuma yana nuna juyawar layin lambobi."
  },
  "explanation": [
    {
      "heading": "Amsar tana cikin wani zangon lambobi, ba lamba ɗaya ba ce",
      "paragraphs": [
        "Daidaiton rashin daidaito (inequality) yana kwatanta maganganun aljebra guda biyu ne a maimakon ya ce sun yi daidai. x > 3 gaskiya ne ga kowace lamba da ta fi 3. Don haka amsar tarin lambobi ne da yawa. A kan layin lambobi, zana da'ira a bude a kan 3. Da'irar tana nuna cewa 3 ba a ciki yake ba. Kibiya zuwa dama tana nuna lambobin da suka dace. Don x ≥ 3, cika da'irar, saboda 3 yana ciki. Iyaka da kuma alkibla abubuwa ne guda biyu daban-daban. Nuna duka biyun.",
        "Warware rashin daidaito da matakai iri ɗaya da ake amfani da su wajen warware daidaiton layi (equation). A ɗauki 4x − 3 ≤ 17. Ƙara 3 a ɓangarorin biyu: 4x ≤ 20. Raba da 4: x ≤ 5. Ƙarawa ko ɗebe adadi iri ɗaya yana sa ɓangarorin biyu su motsa daidai. Tsarin bai canza ba. Ninka ko rabawa da lamba mai kyau (positive number) yana sa ɓangarorin biyu su ƙaru ko su ragu da adadi iri ɗaya. Wannan ma yana kiyaye tsarin. Waɗannan matakai suna da kyau saboda dalilin da yake sa su zama da kyau a cikin daidaiton layi.",
        "Bincika amsar ta hanyar sanya wasu lambobi a matsayin mai canji (substituting values). Kada kawai ka sake karanta aikinka. Ga x ≤ 5, gwada 5 da 6. A x = 5, ɓangaren hagu 17 ne, wanda yake ≤ 17. A x = 6, sakamakon 21 ne, wanda bai yi daidai ba. Lamba ɗaya da ke ciki da ɗaya da ke waje suna gwada iyaka da kuma kibiya. Amsar da ta wuce gwajin iyaka kawai za ta iya nuna alkibla ta ba daidai ba."
      ],
      "taught": {
        "paragraphs": [
          "Daidaiton rashin daidaito yana kwatanta maganganun aljebra biyu maimakon cewa su daidai suke. Maganar x > 3 gaskiya ce ga kowace lamba da ta fi 3, don haka amsoshinta jerin lambobi ne da yawa. A kan layin lambobi, da'ira a bude a kan 3 tana nuna cewa 3 ɗin ba ya ciki, yayin da kibiya zuwa dama take nuna waɗanne lambobi ne suke aiki. Don x ≥ 3, da'irar a rufe take domin 3 yana ciki.",
          "A magance rashin daidaito da matakai iri ɗaya kamar daidaiton layi: 4x − 3 ≤ 17 ya zama 4x ≤ 20 sannan x ≤ 5. Tarawa ko ɗebewa adadi ɗaya yana motsa ɓangarorin biyu daidai, kuma ninkawa ko rabawa da lamba mai kyau yana rage girman ɓangarorin biyu daidai, don haka tsarin ya rage yadda yake. A bincika da lambobi maimakon sake karantawa: x = 5 yana ba da 17 ≤ 17, wanda gaskiya ne, yayin da x = 6 yana ba da 21, wanda ba gaskiya ba ne."
        ],
        "keyTerms": [
          "rashin daidaito",
          "amsoshinta jerin lambobi",
          "da'irar a rufe"
        ],
        "question": "A magance 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "A ƙara 3 don samun 4x ≤ 20, sannan a raba da 4 don samun x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "Rashin daidaiton yana nuna saɓanin haka. Rabawa da 4 mai kyau yana barin x ≤ 5; a gwada x = 0: −3 ≤ 17 gaskiya ne."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Wannan ya tsaya kafin rabawa da 4. Daga 4x ≤ 20, a raba ɓangarorin biyu da 4 don samun x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "Dole ne a raba 20 da 4 kuma alkiblar ta zauna yadda take. Amsar ita ce x ≤ 5."
          }
        ],
        "why": "A ƙara 3 a ɓangarorin biyu: 4x ≤ 20. A raba da 4: x ≤ 5.",
        "rule": "Tarawa ko ɗebewa adadi ɗaya, ko ninkawa ko rabawa da lamba mai kyau, yana kiyaye alkiblar rashin daidaito, don haka a magance shi kamar daidaiton layi.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\na bincika x = 5: 4(5) − 3 = 17 ✓\na bincika x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "Amsar ita ce kowane adadi a ɓangare ɗaya na iyakar. Da'ira a rufe a kan 5 tare da kibiya zuwa hagu tana nuna x ≤ 5, yayin da da'ira a buɗe take nuna cewa iyakar ba ya ciki.",
          "example": "A x = 5 ɓangaren hagu daidai yake da 17, don haka iyakar yana aiki. A x = 6 yana ba da 21, wanda ya fi 17, don haka lambobin da suka fi 5 ba sa aiki."
        },
        "quickGo": {
          "prompt": "A magance 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "A debe 2 don samun 7x < 28, sannan a raba da 7 don samun x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Rabawa da 7 mai kyau yana kiyaye alkiblar. A gwada x = 0: 2 < 30 gaskiya ne, don haka kibiyar tana nuna hagu: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Wannan ya tsaya kafin rabawa da 7. Daga 7x < 28, a raba ɓangarorin biyu da 7 don samun x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "Alamar tana da tsauri, don haka 4 ba ya ciki. Amsar ita ce x < 4 tare da da'ira a buɗe a kan 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Ninka da lamba mara kyau yana juyar da layin lambobi",
      "paragraphs": [
        "Tsarin lambobi biyu yana juye idan ka ninka su duka da lamba mara kyau. A kan layin lambobi, 2 yana nan a dama ga 1. Amma −2 yana nan a hagu ga −1. Kowane maki yana juye ne ta wurin sifili, don haka layin gaba ɗaya yana juye. Wannan ne dalilin da ya sa −3x > 9 yake zama x < −3. Raba da −3 yana juyar da tsarin. Ninka da −1 yana yin abu iri ɗaya.",
        "Dokar ta shafi ninkawa da rabawa da lamba mara kyau. Ba ta shafi tarawa ko ɗebewa ba. Ƙara −5 ga ɓangarorin biyu yana zamar da layin ne kawai. Ba ya juyar da shi. Ɗauki −3x + 2 > 11. Ɗebe 2 don ka sami −3x > 9. Raba da −3 kuma ka juye: x < −3. Matakin farko yana kiyaye tsarin. Matakin na biyu yana juyar da shi. Dole matakan biyu su zama daidai don kibiyar ta nuna daidai.",
        "Sauki ne a yi kuskuren alama kuma yana da wuyan gani. Don haka gwada lambobi a ɓangarorin biyu. Gwada x = −4, wanda ya kamata ya yi aiki don x < −3. Ɓangaren hagu shi ne 12 + 2 = 14, kuma 14 > 11 gaskiya ne. Gwada x = 0, wanda ya kamata ya gaza. Ɓangaren hagu shi ne 2, kuma 2 > 11 ƙarya ne. Amsar da ba ta dace ba ta x > −3 tana gaza gwajin a −4 nan take."
      ],
      "taught": {
        "paragraphs": [
          "Ninka ɓangarorin biyu na rashin daidaito da lamba mara kyau yana kawo juyawa: oda ta juye saboda duk wani batu yana nuna a kan sifili. A kan layin lamba 2 yana zaune a dama na 1, amma −2 yana zaune a hagu na −1, don haka duk layin ya juya kuma dole ne ka juya alamar rashin daidaito. Wannan shine dalilin da ya sa −3x > 9 ya zama x < −3 bayan raba da −3.",
          "Juyawar tana shafa ne kawai ga ninkawa ko rabawa da mara kyau, ba ta taɓa shafar tarawa ko ɗebewa ba. Don −3x + 2 > 11, cire 2 yana kiyaye oda kuma yana ba da −3x > 9; raba da −3 sannan yana juya shi zuwa x < −3. Gwada x = −4: −3(−4) + 2 = 14 > 11 gaskiya ne, yayin da x = 0 yana ba da 2 > 11, wanda ba daidai bane."
        ],
        "keyTerms": [
          "juya alamar rashin daidaito",
          "juyawa",
          "lamba mara kyau"
        ],
        "question": "Magance −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Cire 2: −3x > 9. Raba da −3 kuma a juya: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Raba da −3 dole ne ya juya alamar. Maganin shine x < −3; gwada x = −4 yana ba da 14 > 11, wanda yake aiki."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, ba 3 ba. Iyakar ita ce −3, kuma alamar ta juya zuwa x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "Rabawa yana ba da −3 kuma alamar ta juya. Maganin shine x < −3."
          }
        ],
        "why": "Cire 2 don samun −3x > 9, sannan raba da −3 kuma a juya alamar don samun x < −3.",
        "rule": "Ninka ko raba ɓangarorin biyu na rashin daidaito da lamba mara kyau bayan an juya alamar rashin daidaito kawai; tarawa ko ɗebewa ba sa taɓa juya ta.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (oda ta tsaya)\n÷ (−3): x < −3   (oda ta juya)\nkafa x = −4: −3(−4) + 2 = 14 > 11 ✓\njuyawa: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Rabawa ko ninkawa da mara kyau yana nuna duk ƙima a kan sifili, don haka babban da ƙaramin ɓangare suna canza wuri. Tarawa ko ɗebewa suna zamewar layin lamba ne kawai.",
          "example": "A cikin −3x + 2 > 11, mataki na farko yana cire 2 kuma yana kiyaye alamar; na biyu yana raba da −3 kuma yana juya ta. Gwada x = −4 yana tabbatar da cewa gaskiya tana ƙasa da −3."
        },
        "quickGo": {
          "prompt": "Magance −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Raba da −2 kuma a juya alamar: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Raba da −2 yana juya alamar. Gwada x = −6: −2(−6) = 12 ≥ 10 gaskiya ne, don haka x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, ba 5 ba. Maganin shine x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "Rabawa yana ba da −5 kuma alamar ta juya. Maganin shine x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Daidaiton rashin daidaito na gauraye wani tazara ne mai iyaka guda biyu",
      "paragraphs": [
        "Ka ɗauki −2 ≤ 2x + 4 < 10. Wannan yana nufin ɓangaren tsakiya ya fi ko ya yi daidai da −2 kuma ya gaza 10. Wannan kewayon lamba ɗaya ne, ba matsaloli biyu ba. Ka bi kowane mataki ga dukkan ɓangarorin uku. Ka debe 4: −6 ≤ 2x < 6. Ka raba da 2: −3 ≤ x < 3. An haɗa iyakar ƙasa kuma ba a haɗa iyakar sama ba. Don haka lambobi marasa juzu'i (integers) sun tsaya a 2, ba 3 ba.",
        "Iyakokin guda biyu za su iya bin ƙa'idodi mabanbanta. Wannan bambancin wani ɓangare ne na amsar. Ka cika da'irar a −3 kuma ka bar ta a buɗe a 3. Hakan ya yi daidai da alamomin. A ce tambayar ta ce −2 < 2x + 4 ≤ 10. To, −3 zai fita waje kuma 3 zai shiga ciki. Ka karanta alamomin da kyau. Suna canza lambobin da ake ƙididdigewa.",
        "Lokacin da mai canji (variable) ya zauna a tsakiya, ka canza dukkan ɓangarorin uku. Idan ka raba da lamba mara kyau (negative), dukkan alamomin suna juyawa. Don haka −6 ≤ −2x < 4 ya zama 3 ≥ x > −2. Ka rubuta hakan a matsayin −2 < x ≤ 3. Kewayon ɗaya ne. Kowane iyaka da kowane kibiya sun juya."
      ],
      "taught": {
        "paragraphs": [
          "Rashin daidaito mai haɗuwa kamar −2 ≤ 2x + 4 < 10 yana bayyana tazara ɗaya mai iyakoki biyu. A yi amfani da kowane abu ga sassa uku gaba ɗaya: a cire 4 domin samun −6 ≤ 2x < 6, sannan a raba da 2 domin samun −3 ≤ x < 3. Ƙarshen ƙasa yana ciki kuma ƙarshen sama ba ya ciki, saboda haka lambobin da ke magance matsalar suna tsayawa a kan 2.",
          "Iyakokin biyu na iya bin dokoki daban-daban: −2 < 2x + 4 ≤ 10 yana ba da −3 < x ≤ 3, inda aka bar −3 a waje kuma aka saka 3 a ciki. Idan ka raba da lambar da ba ta da tabbatacciyar alama (mara kyau), ka juya alamomin biyu; alal misali −6 ≤ −2x < 4 yana zama 3 ≥ x > −2, wanda yake zama −2 < x ≤ 3. Kowane iyaka yana juya tare."
        ],
        "keyTerms": [
          "rashin daidaito mai haɗuwa",
          "tazara",
          "lambobin da ke magance matsalar"
        ],
        "question": "Magance −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Cire 4 daga sassa uku gaba ɗaya: −6 ≤ 2x < 6. Raba da 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Wannan yana musanya wane iyaka ne yake ciki. Alamomin asali suna ba da ≤ a −3 da kuma < a 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "Alamar da ke sama mai tsauri ce <, saboda haka 3 ba ya ciki. Maganin shine −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Wannan yana raba sassan tsakiya da na dama kawai da 2. Raba gaba ɗaya sassa uku: −3 ≤ x < 3."
          }
        ],
        "why": "Cire 4 daga sassa uku gaba ɗaya, sannan a raba sassa uku duka da 2: −3 ≤ x < 3.",
        "rule": "Yi amfani da kowane aiki a kan sassa uku gaba ɗaya na rashin daidaito mai haɗuwa, kuma ka juya alamomin rashin daidaito biyu idan ka ninka ko ka raba da lambar mara kyau.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\nintegers: −3, −2, −1, 0, 1, 2\nopen at 3, filled at −3",
          "meaning": "Sassa uku gaba ɗaya suna canzawa tare, suna kiyaye maganar tsakiya a tsakanin iyakoki biyu. Kowane iyaka yana shiga ne kawai idan alamar ta ba da damar daidaito.",
          "example": "Don −3 ≤ x < 3, lamba −3 tana aiki saboda ≤, kuma 3 ba ya aiki saboda <. Lambobin sune −3, −2, −1, 0, 1 da 2."
        },
        "quickGo": {
          "prompt": "Magance 1 < 3x − 5 ≤ 13 kuma ka lissafa lambobin da ke magance matsalar.",
          "choices": [
            {
              "text": "2 < x ≤ 6, saboda haka 3, 4, 5, 6",
              "correct": true,
              "why": "Ƙara 5 zuwa sassa uku: 6 < 3x ≤ 18. Raba da 3: 2 < x ≤ 6, saboda haka lambobin sune 3, 4, 5 da 6."
            },
            {
              "text": "2 ≤ x < 6, saboda haka 2, 3, 4, 5",
              "correct": false,
              "why": "An musanya alamomin ƙarshe. Alamar asali tana ba da < a 2 da ≤ a 6, saboda haka 2 yana waje kuma 6 yana ciki."
            },
            {
              "text": "2 < x ≤ 6, saboda haka 3, 4, 5",
              "correct": false,
              "why": "An saka 6 saboda ≤, saboda haka jerin lambobin shine 3, 4, 5 da 6."
            },
            {
              "text": "6 < x ≤ 18, saboda haka 7 zuwa 18",
              "correct": false,
              "why": "Wannan yana tsayawa kafin a raba da 3. Raba sassa uku duka da 3 yana ba da 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Yanayin ne yake yanke shawarar wace lamba ce ta dace",
      "paragraphs": [
        "Rashin daidaito yana ba da adadin lissafi. Matsalar a aikace za ta iya ba da damar wasu daga ciki kawai. Tikiti dole ne su zama cikakkun lambobi. Tsayi dole ne ya zama mai kyau. Lokaci ba zai iya zama maras kyau ba. Dago yana ba da c ≤ 12.8. Akwatunan ajiya cikakkun lambobi ne, don haka iyakar abin da za a iya samu ita ce 12. Aljebra tana nemo iyaka. Yanayin ne yake nuna yadda za a karanta shi.",
        "Kyakkyawan amsa tana yin abubuwa uku. Tana rubuta rashin daidaito. Tana magance shi. Tana fadin abin da amsar ke nufi. 'c ≤ 12.8' shi kadai yana barin mai karatu ya yanke shawarar rabin akwati na 0.8. 'Akwatuna aƙalla 12' yana amsa tambayar. A ƙare ta hanyar sanya sunan adadin da kuma alkiblar iyakar.",
        "Kula da iyakar da kanta. Kai ga iyaka daidai zai iya zama daidai ko a'a. 'Ba fiye da 400 kg ba' ya haɗa da 400. 'Kasa da 400 kg' bai haɗa da shi ba. Daidaita alamar da kalmomin kafin ka magance matsalar. Lissafin da ya dace daga rashin daidaito mara daidai har yanzu amsa ce mara daidai."
      ],
      "taught": {
        "paragraphs": [
          "Rashin daidaito yana ba da adadin lissafi, amma wani lamari na zahiri zai iya ba da izinin wasu daga ciki kawai: sharadi kamar tikiti su zama lambobi gaba ɗaya, tsayi su zama tabbatacce ko lokaci ya zama mara ƙarancin sifiri yana taƙaita adadin. Ga na'urar ɗaukar kaya ta sama (lift), 25c + 80 ≤ 400 yana ba da c ≤ 12.8; akwatuna lambobi ne gaba ɗaya, don haka mafi yawa shine 12 kuma 13 zai yi nauyi sosai. Aljebra tana nemo iyaka, kuma lamari yana cewa yadda ake karanta shi.",
          "Cikakken amsa tana rubuta rashin daidaito, tana magance shi kuma tana nuna abin da yake nufi, kamar 'mafi yawa akwatuna 12' maimakon 'c ≤ 12.8'. Kula da kalmomin iyaka: 'ba fiye da kg 400 ba' yana ƙunshe da 400, yayin da 'kasa da kg 400 ba ya ciki. Daidaita alamar da kalmomin kafin magancewa, saboda ingantaccen lissafi daga rashin daidaiton da bai dace ba har yanzu ba daidai bane."
        ],
        "keyTerms": [
          "sharadi",
          "lambobi gaba ɗaya",
          "iyaka"
        ],
        "question": "Na'urar ɗaukar kaya ta sama za ta iya ɗaukar aƙalla kg 400. Akwatuna suna da nauyin kg 25 kuma mai ɗaukar kaya yana da nauyin kg 80. Menene mafi yawan lambar akwatuna gaba ɗaya?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 yana ba da c ≤ 12.8, kuma akwatuna lambobi ne gaba ɗaya, don haka mafi yawa shine 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "Akwatuna 13 suna da nauyin 325 + 80 = 405 kg, fiye da iyakar kg 400. Mafi yawa shine 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 shine iyakacin aljebra, ba lamba ce ta akwatuna gaba ɗaya ba. Mafi yawan akwatuna gaba ɗaya shine 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 yana zuwa ne daga 400 ÷ 25 kuma ya yi watsi da nauyin mai ɗaukar kaya na kg 80. Haɗa mai ɗaukar kaya yana ba da c ≤ 12.8, don haka akwatuna 12."
          }
        ],
        "why": "Magance 25c + 80 ≤ 400 don samun c ≤ 12.8, sannan ɗauki mafi girman lamba gaba ɗaya, 12.",
        "rule": "Rashin daidaito yana ba da adadin lissafi, sannan lamarin zahiri yana yanke shawarar wace lamba ce ta fi dacewa, kamar lambobi gaba ɗaya ko adadi mara ƙarancin sifiri.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\nakwatuna gaba ɗaya: c ≤ 12\nbincika c = 12: 25(12) + 80 = 380 ≤ 400\nbincika c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "Rashin daidaiton da aka magance yana ba da adadi, kuma mahallin na iya rage shi gaba, alal misali ta hanyar buƙatar lamba gaba ɗaya. Bincika ƙimar iyaka a cikin lamarin asali.",
          "example": "Aƙalla kg 400 yana da kg 400 a ciki, don haka ≤ yana da daidai. Amsar c ≤ 12.8 tana raguwa zuwa 12 saboda akwatuna 13 za su wuce iyaka."
        },
        "quickGo": {
          "prompt": "Shiga tafiyar makaranta yana kashe £5 a kowane mai koyo kuma bas yana kashe £40. Kasafin kuɗi shine £160. Menene mafi yawan lambar masu koyo?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Magance 5n + 40 ≤ 160: sannan 5n ≤ 120 da n ≤ 24, don haka mafi yawan masu koyo 24 ne."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 yana zuwa ne daga 160 ÷ 5 kuma yana watsi da bas ɗin £40. Cire bas ɗin yana ba da 5n ≤ 120, don haka n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Masu koyo 25 suna kashe 125 + 40 = 165, fiye da kasafin kuɗi na £160. Mafi yawan lamba shine 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 shine kuɗin da suka rage don tikiti bayan bas. Raba 120 da 5 don samun masu koyo 24."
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
      "kind": "maths.number-line",
      "body": "x lamba ce da ba a sani ba; ba a amfani da nauni. Da'ira cike a 5 da kibiya zuwa hagu tana nuna x ≤ 5; da'ira buɗe a 3 da kibiya zuwa dama tana nuna x > 3.",
      "notation": "x ≤ 5: da'ira cike a 5, kibiya zuwa hagu   ·   x > 3: da'ira buɗe a 3, kibiya zuwa dama",
      "caption": "Da'irar da kibiyar maganganu biyu ne daban-daban. Da'ira cike da kibiyar da ke nufin inda bai dace ba tana bayyana wani saiti dabam. Karanta duka biyun daga alamomin."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x lamba ce da ba a sani ba; ba a amfani da nauni. Warware −3x + 2 > 11 yana ba da x < −3: debe 2 yana riƙe alama, raba da −3 yana juya ta.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Debe 2 yana riƙe da alkibla. Raba da −3 yana juya ta, saboda kowane aya yana wucewa zuwa wancan gefen sifili."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x lamba ce da ba a sani ba; ba a amfani da nauni. Warware haɗaɗɗiyar rashin daidaito −2 ≤ 2x + 4 < 10, ana samun −3 ≤ x < 3: debe 4 daga sassa uku, raba da 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Lambobin cikakku su ne −3, −2, −1, 0, 1 da 2. Ba a haɗa 3 ba saboda alamar sama ba ta yarda da daidaito. An haɗa −3 saboda alamar ƙasa tana yarda da daidaito."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Layin lambobi yana nuna ka'idar juya alama: ninka 1 < 2 da −1 yana mayar da lambobin biyu zuwa wancan gefen sifili kuma yana ba da −1 > −2.",
      "notation": "1 < 2   ·   ninka da −1   ·   −1 > −2",
      "caption": "Ƙaramin lamba yana zama babba bayan juyawa. Kowane nau'i biyu na ƙima yana juyawa iri ɗaya. Shi ya sa alamar take juyawa idan ka ninka ko ka raba da lamba mara kyau."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Warware 4x − 3 ≤ 17 sannan ka bayyana mafita a kan layin lambobi.",
      "steps": [
        {
          "move": "Ƙara 3 a ɓangarorin biyu: 4x ≤ 20.",
          "why": "Ƙara adadi ɗaya a ɓangarorin biyu yana motsa su daidai. Tsari ba ya canzawa."
        },
        {
          "move": "Raba ɓangarorin biyu da 4: x ≤ 5.",
          "why": "Raba da lamba mai kyau yana riƙe da alkibla. Ƙarshen biyu suna raguwa daidai."
        },
        {
          "move": "Zana da'ira cike a 5 tare da kibiya zuwa hagu.",
          "why": "Da'ira cike tana nufin 5 na aiki. Kibiyar tana nuna cewa ƙananan ƙimomi ma suna aiki."
        },
        {
          "move": "Gwada 5 da 6. 4 × 5 − 3 = 17 yana aiki. 4 × 6 − 3 = 21 ba ya aiki.",
          "why": "Ƙima ɗaya a ciki da ɗaya a waje suna gwada iyaka da kibiyar."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Warware −3x + 2 > 11.",
      "steps": [
        {
          "move": "Debe 2 daga ɓangarorin biyu: −3x > 9.",
          "why": "Debewa yana nufin ƙara lamba mara kyau. Ba ya juya tsari, don haka alamar tana nan."
        },
        {
          "move": "Raba ɓangarorin biyu da −3 kuma ka juya alamar: x < −3.",
          "why": "Raba da lamba mara kyau yana juya kowane aya. Don haka kwatancen ma dole ne ya juya."
        },
        {
          "move": "Gwada x = −4: 12 + 2 = 14. Kuma 14 > 11 gaskiya ne. Gwada x = 0: 2 > 11 ƙarya ce. Iyaka shi ne x = −3, kuma gefen gaskiya yana ƙasa da shi.",
          "why": "Ƙima a kowane gefen iyaka tana tabbatar da alkibla da matsayi."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Tafiyar makaranta tana kashe £5 ga kowane ɗalibi don shiga. Kuɗin babbar motar bas £40 ne. Jimillar kasafin kuɗi £160 ne. Rubuta rashin daidaito don yawan ɗalibai n. Warware ta. Bayyana mafi yawan ɗalibai da za a iya samu.",
      "steps": [
        {
          "move": "Rubuta jimillar kuɗin a matsayin 5n + 40 kuma ka buƙaci ta bai wuce 160 ba: 5n + 40 ≤ 160.",
          "why": "Kuɗin shiga yana ƙaruwa da yawan ɗalibai. Kuɗin babbar motar bas ɗin yana tsayawa. Kasafin kuɗin yana sa iyakar sama."
        },
        {
          "move": "Debe 40 daga ɓangarorin biyu: 5n ≤ 120.",
          "why": "Wannan yana cire kuɗin da yake tsayawa. Abin da ya rage zai biya tikitin ɗalibai. Debewa tana riƙe da alamar."
        },
        {
          "move": "Raba da 5: n ≤ 24.",
          "why": "Raba da lamba mai kyau yana riƙe da alkibla. Amsar ita ce adadin tikitin ɗalibai mafi yawa."
        },
        {
          "move": "Mafi yawan ɗalibai a cikakkiyar lamba 24 ne, kuma jimillar kuɗin 5 × 24 + 40 = 160 ne.",
          "why": "Yawan ɗalibai lambobi cikakku ne. Gwaji a iyaka yana nuna an yi amfani da kasafin kuɗin daidai."
        }
      ],
      "answer": "5n + 40 ≤ 160, don haka n ≤ 24; mafi yawan ɗalibai 24."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Alamar tana juyawa ne kawai idan mai canji yana da ƙima mara kyau.",
      "whyItFails": "Alamar tana juyawa idan ka ninka ko ka raba da lamba mara kyau. Ba shi da mahimmanci ko mai canjin yana da ƙima mara kyau. Raba 4x ≤ 20 da 4 mai kyau yana riƙe da alkibla. Raba −4x ≤ 20 da −4 yana juya shi zuwa x ≥ −5. Ka dubi lambar da kake rabawa, ba amsar ba.",
      "correction": "Ka dubi lambar da kake ninkawa ko rabawa. Lamba mara kyau tana juya alamar. Lamba mai kyau tana barinta. Tarawa da debewa ba sa taɓa juya ta.",
      "contrast": {
        "wrong": "−4x ≤ 20 yana zama x ≤ −5 saboda amsar lamba ce mara kyau",
        "right": "−4x ≤ 20 yana zama x ≥ −5 saboda an raba ɓangarorin biyu da −4"
      }
    },
    {
      "id": "m2",
      "belief": "Da'ira tana buɗe koyaushe, saboda maganar rashin daidaito ce.",
      "whyItFails": "Da'ira tana nuna ko iyakar da kanta tana da amfani. Ba ta nuna cewa maganar rashin daidaito ba ce. A yanayin x ≤ 5, iyakar 5 tana biyan rashin daidaiton, don haka da'irar tana cike. A x < 5 ba ta biyan ba, don haka da'irar tana buɗe. Da'ira buɗe za ta bar 5 a waje alhali 5 ya kamata ya kasance a ciki.",
      "correction": "Ka daidaita da'irar da alamar. Cika ta don ≤ ko ≥. Bar ta a buɗe don < ko >. Sannan gwada ƙimar iyaka a ainihin rashin daidaiton.",
      "contrast": {
        "wrong": "Ana zana x ≤ 5 da da'ira buɗe a 5",
        "right": "Ana zana x ≤ 5 da da'ira cike a 5 da kuma kibiya zuwa hagu"
      }
    },
    {
      "id": "m3",
      "belief": "Ana iya warware haɗaɗɗiyar rashin daidaito ta canza tsakiya kawai.",
      "whyItFails": "Kwatancen biyu suna ɗaure sashen tsakiya da ɓangarorin waje biyu. Canza tsakiya kawai yana karya wannan haɗin. Sa'an nan rashin daidaiton yana bayyana wani kewayon ƙima dabam. Debe 4 daga 2x kawai a cikin −2 ≤ 2x + 4 < 10 yana kwatanta abubuwan da ba daidai ba.",
      "correction": "Yi kowane mataki a sassa uku ɗin duka. Idan ka raba da lamba mara kyau, juya alamomin biyu. An juya kwatancen biyu duka.",
      "contrast": {
        "wrong": "Ana warware −2 ≤ 2x + 4 < 10 ta debe 4 daga 2x kawai",
        "right": "−2 ≤ 2x + 4 < 10 yana zama −6 ≤ 2x < 6, sannan −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Warware 7x + 2 < 30.",
      "hint": "Debe 2 daga ɓangarorin biyu. Sannan raba da 7 mai kyau. Alkibla ba ta kamata ta canza ba.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Debe 2: 7x < 28. Raba da 7: x < 4. Iyakar 4 a buɗe take saboda alamar ba ta yarda da daidaito ba.",
        "incorrect": "Matakan suna ba da 7x < 28, sannan x < 4. Raba da 7 mai kyau ba ya juya alamar. Da'irar a 4 a buɗe take saboda alamar < ce, ba ≤ ba."
      }
    },
    {
      "id": "p2",
      "prompt": "Warware −2x ≥ 10.",
      "hint": "Raba ɓangarorin biyu da −2. Yanke shawara kan alkibla kafin ka rubuta amsar.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Raba da lamba mara kyau yana juya tsari. Don haka −2x ≥ 10 yana zama x ≤ −5. Gwada x = −6. −2 × −6 = 12, kuma 12 ≥ 10 gaskiya ne.",
        "incorrect": "Raba da −2 yana juya alamar. Amsar ita ce x ≤ −5, ba x ≥ −5 ba. Gwaji a x = −6 yana aiki. Gwaji a x = 0 ba ya aiki."
      }
    },
    {
      "id": "p3",
      "prompt": "Warware 1 < 3x − 5 ≤ 13. Lissafa mafitocin da suka zama lambobi cikakku.",
      "hint": "Ƙara 5 a sassa uku ɗin duka. Sannan raba duka uku da 3. Ka lura da wanne ƙarshe aka haɗa.",
      "answer": "2 < x ≤ 6, don haka mafitocin lambobi cikakku su ne 3, 4, 5 da 6.",
      "feedback": {
        "correct": "Ƙara 5 yana ba da 6 < 3x ≤ 18. Raba da 3 yana ba da 2 < x ≤ 6. Ƙarshen ƙasa yana waje, ƙarshen sama yana ciki.",
        "incorrect": "Kowane sashi dole ne ya canza. 1 + 5 < 3x ≤ 13 + 5 yana ba da 6 < 3x ≤ 18. Sannan 2 < x ≤ 6. Lambobin cikakku suna farawa daga 3, saboda 2 yana waje. Sun haɗa da 6, saboda ≤ yana haɗa shi."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Maganta −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Ya raba ɓangarorin biyu da −5 sannan ya juya alamar rashin daidaito.",
        "Ya bayyana mafita a matsayin x ≤ −4 tare da kiyaye iyaka mai mara kyau (negative)."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani mai koyo ya maganta −4x + 3 < 19 sannan ya rubuta x < −4. Yi bayanin abin da ba daidai ba ne. Ka ba da madaidaiciyar mafita. Yi amfani da lambar gwaji domin tabbatar da shugabancin alamar.",
      "modelAnswer": "Mai koyon ya cire 3 daidai domin samun −4x < 16, amma sai ya raba da −4 ba tare da ya juya alamar rashin daidaito ba. Madaidaiciyar mafita ita ce x > −4. Gwada x = 0 yana ba da 3 < 19, wanda gaskiya ne, kuma 0 ya fi −4 girma. Gwada x = −5 yana ba da 23 < 19, wanda ba gaskiya ba ne, kuma −5 ya ƙanƙanta da −4. Don haka dole ne shugabancin ya zama ya fi girma, ba ya ƙanƙanta ba.",
      "marking": [
        "Ya gano rashin juya alamar lokacin da ake raba da −4.",
        "Ya ba da madaidaiciyar mafita x > −4.",
        "Ya yi amfani da lambar gwaji a ciki da wajen kewayon domin tabbatar da shugabancin."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Nawa ne lambobin cikakkun adadi (integers) da suka gamsar da −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Ya maganta rashin daidaiton da ke haɗe domin samun −2 ≤ x < 3.",
        "Ya lissafa cikakkun lambobi −2, −1, 0, 1 da 2, wanda ke ba da lambobi 5 bayan an cire 3."
      ],
      "check": {
        "accepted": [
          "5",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Wata motar ɗaukar kaya za ta iya ɗaukar aƙalla kilogiram 900. Tuni ta riga ta ɗauki direba mai nauyin kilogiram 150 da kayan aiki. Kowace akwatin tana da nauyin kilogiram 32. Rubuta kuma ka maganta rashin daidaito na b. Bayyana mafi girman lambar da za a iya ɗorawa. Sannan ka yi bayanin yadda amsar ke canzawa tare da akwatunan kilogiram 35.",
      "whyItTransfers": "Dole ne mai koyo ya gina rashin daidaito daga ƙuntatawar ƙarfin ɗaukar kaya, ya maganta shi da lambar da ke ninka mai canji mai kyau (positive), sannan ya zagaya ƙasa saboda akwatunan cikakkun abubuwa ne. Sashe na biyu yana canza wani sharadi guda ɗaya kuma yana neman kwatanta, wanda ke gwada ko mai koyo ya fahimci iyakar maimakon tuna amsar farko.",
      "answer": "Nauyin kaya shine 150 + 32b, don haka 150 + 32b ≤ 900. Cire 150: 32b ≤ 750. Raba da 32: b ≤ 23.4375, don haka a mafi yawan lokuta akwatuna 23 ne. Tare da akwatunan kilogiram 35, 150 + 35b ≤ 900 yana ba da 35b ≤ 750 da b ≤ 21.428..., don haka a mafi yawan lokuta akwatuna 21 ne. Akwatunan da suka fi nauyi suna rage iyakar adadi da biyu saboda kowannensu yana amfani da ɓangare mai yawa na sauran ƙarfin ɗaukar kaya guda ɗaya.",
      "marking": [
        "Ya rubuta 150 + 32b ≤ 900 kuma ya maganta shi daidai.",
        "Ya zagaya zuwa ga cikakkun akwatuna 23 kuma ya yi bayanin dalilin da ya sa ba a yarda da wani ɓangare na akwati ba.",
        "Ya maimaita lissafin don kilogiram 35 kuma ya sami akwatuna 21.",
        "Ya kwatanta amsoshin biyu kuma ya yi bayanin canjin dangane da ƙarfin ɗauka ga kowace akwati."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Maganta 2x + 7 > 15.",
      "answer": "x > 4, saboda cire 7 yana ba da 2x > 8 kuma raba da 2 yana kiyaye shugabancin alamar.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "A wane lokaci shugabancin alamar rashin daidaito yake juya wa?",
      "answer": "Lokacin da aka ninka ko aka raba ɓangarorin biyu da wata lamba mara kyau (negative). Tarawa ko cire lamba mara kyau ba ya juya ta, kuma ninkawa ko rabawa da lamba mai kyau (positive) ba ya juya ta ita ma.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Maganta −3 ≤ x + 2 < 5 kuma ka lissafa mafitar cikakkun lambobi.",
      "answer": "Cire 2 daga dukkan sassan domin samun −5 ≤ x < 3. Cikakkun lambobin sune −5, −4, −3, −2, −1, 0, 1 da 2; an cire 3.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya maganta rashin daidaiton layi kuma ka nuna saitin mafitarsa a kan layin lamba?",
    "Za ka iya bayanin dalilin da ya sa ninkawa ko rabawa da lamba mara kyau ke juya rashin daidaito?",
    "Za ka iya maganta rashin daidaito mai haɗe kuma ka lissafa mafitar cikakkun lambobinsa?",
    "Za ka iya bincika mafitar rashin daidaito da lambobin da ke ciki da kuma wajen kewayon?",
    "Za ka iya juya ƙuntatawar gaske ta zama rashin daidaito kuma ka fassara amsar a cikin mahallinta?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana kuma bayyana kowace mafitar layin lamba a cikin kalmomi, kamar duk lambobin da suka ƙasa da ko daidai da biyar, kuma ana karanta kowace alamar rashin daidaito da sunanta maimakon a matsayin harafi."
    },
    {
      "need": "colour-vision",
      "alternative": "Ana bambanta iyakokin da aka haɗa da waɗanda ba a haɗa ba ta hanyar da'irori masu cika da waɗanda a buɗe suke da kuma ta kalmomin da ke cikin bayanin hoto, ba kawai ta launi kaɗai ba."
    },
    {
      "need": "dyslexia",
      "alternative": "Ana nuna dokar juya alamar a matsayin layin kafin-da-bayan tare da ambaton aikin da aka yi a tsakaninsu, ta yadda ba a ɓoye juyawar a cikin sakin layi ba."
    },
    {
      "need": "motor",
      "alternative": "Ana buga amsoshin ta madannai; ba a buƙatar jawo wani wuri tare da layin lamba."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta shi don OpenMind.",
      "reproduction": "none",
      "note": "Duk hirar koyarwa, misalai, atisaye, kimantawa da wajen tura motar kaya asali ne na OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakokin bisa ga abubuwan da ke cikin darasin lissafi na GCSE da aka buga na rashin daidaito.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar tsarin karatu ta OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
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

export const HAUSA_TITLE = "Rashin daidaito";
