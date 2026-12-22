import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Lissafi, rabo, proportion da rates na canji: bayanin rabo, sauƙaƙawa da rabon da suke daidai, raba adadi a cikin wani takamaiman rabo, da rabon da ke cikin mahallin",
    "level": "Key Stage 3 zuwa GCSE Foundation",
    "note": "An ambaci iyakoki bisa ga abubuwan da aka buga. Darasin yana kiyaye bangare-da-bangare da bangare-da-duka daban, kuma yana ɗaukar rabo a matsayin kwatar-kwata maimakon a matsayin juzu'i. Ba a sake buga wani takamaiman bayani ko littafin karatu ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Fassara rabo a matsayin kwatankwacin sassa, kuma faɗi abin da dukan ya ƙunshi lokacin da aka haɗa sassan.",
      "evidence": "Don rabon 3 : 2 mai koyo yana gano sassa uku na wani nau'i da biyu na wani, yana nuna cewa akwai sassa biyar gaba ɗaya, kuma yana rubuta rabon biyu azaman 3/5 da 2/5 na dukan maimakon azaman 3/2 da 2/3."
    },
    {
      "statement": "Sauƙaƙe rabo kuma kafa rabon da ke daidai ta hanyar ninka ko raba kowane sassa da lambar da ba ta sifili ba.",
      "evidence": "Mai koyo yana sauƙaƙe 18 : 24 zuwa 3 : 4 ta hanyar raba sassan biyu da 6, kuma yana bayanin dalilin da ya sa ƙara 1 ga sassan biyu na 3 : 2 yana ba da 4 : 3, wanda bai yi daidai ba."
    },
    {
      "statement": "Raba adadi a cikin wani takamaiman rabo, gami da rabo wanda sassansa ke da raka'a daban-daban, kuma bincika cewa rabon sun sake gina dukan.",
      "evidence": "Mai koyo yana raba £84 a cikin rabon 5 : 2 azaman £60 da £24, kuma yana sauya 1.5 m : 50 cm zuwa 150 : 50 kafin ya sauƙaƙe shi zuwa 3 : 1."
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
        "question": "Aji yana da ƴan mata 12 da samari 18. Wane juzu'i na ajin ne ƴan mata?",
        "answer": "12/30, wanda yake sauƙaƙawa zuwa 2/5. Maiton shi ne dukan ajin, 12 + 18 = 30, ba adadin samari ba.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Sauƙaƙe 15/20 kuma faɗi abin da kuka raba sassan biyu da shi.",
        "answer": "3/4, bayan an raba numerator da denominator da 5. Darajar bata canza ba saboda an raba sassan biyu da lambar guda ɗaya.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "Menene 84 raba da 7?",
        "answer": "12. Raba a cikin rabo yana raba adadin da jimlar adadin sassan, don haka ana ɗauka wannan rabon. Idan ba a tabbatar ba, yi amfani the darasin rabawa don sake gina hanyar matsayin lamba kafin a ci gaba.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "Menene 5 ninka da 12?",
        "answer": "60. Kowane rabo shine darajar sashi ɗaya wanda aka ninka da adadin sassan. Idan wannan bai tabbata ba, raba 12 zuwa 10 da 2 kuma ninka kowane sashi da 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Gora ta squash tana cewa sashi ɗaya ruwan 'ya'yan itace zuwa sassa huɗu na ruwa. Idan kun karanta hakan azaman kwata ɗaya na ruwan 'ya'yan itace, shan zai yi ƙarfi ko rauni fiye da yadda aka nufa?",
    "why": "Rabo yana kwatanta sashi tare da wani sashi, yayin da juzu'i yana kwatanta sashi tare da duka. Ƙara sassan da farko yana nuna dukan, kuma tsari guda yana sauƙaƙawa, rabawa da canza raka'a."
  },
  "explanation": [
    {
      "heading": "Rabo yana kwatanta sassa da sassa",
      "paragraphs": [
        "Rabo yana sanya adadi biyu gefe da gefe, kamar 3 : 2. Yana nuna cewa akwai sassa uku na wani abu, kuma akwai sassa biyu na wani abu daban. Alamar raba biyu (colon) tana nuna kawai cewa ana kwatanta adadin ne. Hakan bay a nufin rabo (division), kuma bay a nufin sikelin ko raguwa (fraction). Rabo yana kirga adadin sassan kowane bangare. Bai taba bayyana girman kowane sashi ba. Don haka 3 : 2, da 6 : 4, da 30 : 20 duka sun nuna nauyi ko hadawa daya ce. Kowane iri yana da irin wannan tsari na uku zuwa biyu. Wani kwalbar ruwan 'ya'yan itace na iya cewa sashi daya na ruwan 'ya'yan itace zuwa sassa hudu na ruwa. Wannan rabo ne, kuma ba kashi daya bisa hudu (quarter) na ruwan 'ya'yan itace bane. Ruwan 'ya'yan itace yana tare da sassa hudu na ruwa a cikin abin sha.",
        "Da zaran kana son kaso daga cikakken abin, ka fara hada sassan tare. Hadin 3 : 2 yana da sassa biyar gaba daya. Adadin farko shine 3/5 na hadin. Na biyu kuma shine 2/5 na shi. Rubuta 3/2 yana kwatanta sashi daya da wani sashin. Wannan ba kaso bane daga cikakken abin. Madadin haka, ka sanya kowane sashi a kan jimillar adadin sassan. Sassan biyu dole ne su haɗu su zama daya, saboda tare suna yin cikakken abu. Dubawa: 3/5 + 2/5 = 5/5 = 1. Ka hada sassan kowane rabo kafin ka rubuta sikelin (fraction). Wannan mataki shine inda mafi yawan kuskuren rabo ke faruwa. Masu koyo kan sanya sashi daya a kan wani sashin. Amfani da cikakken bayani mara daidai yana canza kowane kaso da ke biyo baya."
      ],
      "taught": {
        "paragraphs": [
          "Rabo yana sanya adadi biyu gefe da gefe, kamar 3 : 2. Yana nufin sassa uku na wani nau'i da sassa biyu na wani nau'in. Alamar colon tana kwatanta adadin; ba ta nufin rabo ko ma'anar wani yanki (fraction) ba. Saboda haka 3 : 2, 6 : 4 da 30 : 20 duk suna nufin gauraya daya ce.",
          "Don rubuta kaso daga cikakken abu, a hada sassan farko. Gaurayar 3 : 2 tana da sassa biyar gaba daya, don haka adadin farko shine 3/5 na duka kuma na biyu shine 2/5. Rubuta 3/2 yana kwatanta wani sashi da dayan sashin ne, ba tare da duka ba. Dole ne kaso biyu su hadu su zama 1."
        ],
        "keyTerms": [
          "rabo",
          "sashi",
          "cikakke"
        ],
        "question": "Ana gauraya wani abin sha a cikin rabo na 1 : 4 (ruwan 'ya'yan itace : ruwa). Wane kaso ne na abin shan yake zama ruwan 'ya'yan itace?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "Rabonsa yana da sassa 1 + 4 = 5 gaba daya, don haka ruwan 'ya'yan itace sashi 1 ne daga cikin sassa 5: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Wannan yana kwatanta ruwan 'ya'yan itace da ruwa kawai ne. Cikakken abin shan ya haɗa da sassa biyu, wanda ya sa ya zama 1/5 na ruwan 'ya'yan itace."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Wannan shi ne kaso na ruwa. Ruwan 'ya'yan itace sashi 1 ne daga cikin 5, don haka shine 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Adadin biyu suna cikin rabo na 1 : 4, ba daidai suke ba. Ruwan 'ya'yan itace shine 1/5 na abin shan."
          }
        ],
        "why": "A hada sassan: 1 + 4 = 5. Ruwan 'ya'yan itace sashi 1 ne daga cikin biyar, don haka kasonsa shine 1/5.",
        "rule": "Rabo yana kwatanta sassa da sassa, don haka a hada sassan don samun cikakke kafin rubuta kaso a matsayin wani yanki (fraction).",
        "formula": {
          "notation": "1 : 4 ruwan 'ya'yan itace : ruwa\nsassa = 1 + 4 = 5\nkason ruwan 'ya'yan itace = 1/5\nkason ruwa = 4/5\niddan an duba: 1/5 + 4/5 = 1",
          "meaning": "Rabo yana kirga sassa, don haka cikakke shine jimlar sassan. Kowane kaso shine adadin sashinsa a kan jimlar sassan.",
          "example": "Gaurayar 3 : 2 tana da sassa biyar, don haka kasonta sune 3/5 da 2/5, ba 3/2 da 2/3 ba. Wadannan yankunan suna haduwa su zama 1."
        },
        "quickGo": {
          "prompt": "Wani gaurayar fenti yana amfani da ja da farare a cikin rabo na 3 : 5. Wane kaso ne na gaurayar yake ja?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "Gaurayar tana da sassa 3 + 5 = 8, kuma sassa 3 daga cikinsu ja ne, don haka ja shine 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Wannan yana kwatanta ja da farar hula kawai. Cikakken gaurayar tana da sassa 8, don haka ja shine 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Wannan shine kaso na fari. Ja shine sassa 3 daga cikin sassa 8, don haka shine 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Wannan yana kwatanta fari da ja kuma ya fi cikakke daya. Ja shine 3/8 na gaurayar."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rabon da ya yi daidai ana yin su ne ta hanyar ninka kowane bangare",
      "paragraphs": [
        "Ka ninka kowane bangare da lambar da ta dace kuma kwatancen ya ci gaba da zama daidai. Idan muka fara daga 3 : 2, idan muka ninka bangarorin biyu da hudu zai ba da 12 : 8. Yawan ya karu, amma hadin bai canza ba. Don saukaka rabo, ka raba kowane bangare da wani babban adadi da duka bangarorin ke raba. Misali 18 : 24. Bangarorin biyu suna ranyuwa da 6, don haka mafi saukin sigar ita ce 3 : 4. Haka ma, 6 : 9 yana raguwa zuwa 2 : 3 bayan an raba da 3. Rabo a mafi saukin sigarsa ba shi da wata lambar da za ta iya raba kowane bangare. Wannan dokar tana nuna cewa ana ninka kowane bangare ne da lambar da ta dace. Ninka bangarorin biyu baya canza kwatancen.",
        "Kara adadi daya a kowane bangare ba shi ne ninkawa ba. Daga 3 : 2, idan muka kara daya a bangarorin biyu zai ba da 4 : 3. Wannan wani nau'in hadin daban ne. Sassa uku a kan biyu ba shi daidai yake da hudu a kan uku ba. Abincin da aka ninka ta hanyar kara kofi daya a kowane sinadari ba zai yi dadi ba. Ninkawa ko raba kowane bangare da lambar daya tilo ne kawai yake kare kwatancen. Cire adadi guda shima baya aiki, saboda dalili daya. Dauki 6 : 4. Ka cire 2 daga kowane bangare. Wannan zai ba da 4 : 2, wanda shine 2 : 1. Rabon ya canza, don haka rabon ya canza."
      ],
      "taught": {
        "paragraphs": [
          "Ninka kowane sashe na rabo da lamba ɗaya yana kiyaye kwatancen. Idan aka fara daga 3 : 2, ninka sassan biyu da 4 yana ba da 12 : 8: adadin ya fi girma amma haɗin ɗaya ne. Don sauƙaƙa rabo, rarraba kowane sashe da lamba ɗaya da ke rarraba duka sassan, kamar 18 : 24, rarraba da 6 yana ba da 3 : 4. Rabon da yake cikin siffarsa mafi sauƙi ba shi da wata lamba cikakkiya da ta fi 1 da ke rarraba kowane sashe.",
          "Ƙara ko cire adadi ɗaya daga kowane sashe ba ya kiyaye rabon. Daga 3 : 2, ƙara 1 ga sassan biyu yana ba da 4 : 3, wanda haɗinsa ya bambanta; daga 6 : 4, cire 2 daga kowane yana ba da 4 : 2 = 2 : 1, shi ma ya bambanta. Ninka ko rarraba kowane sashe da lamba ɗaya wadda ba sifili ba ne kawai ke ba da rabon da ya yi daidai."
        ],
        "keyTerms": [
          "rabon da ya yi daidai",
          "sauƙaƙa",
          "siffa mafi sauƙi"
        ],
        "question": "Wanne rabo ne ya yi daidai da 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Ninka 3 da 2 duka da 4 yana ba da 12 : 8, wanda yake kwatancen 3 zuwa 2 ɗaya ne."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Wannan yana ƙara 1 ga kowane sashe. Ƙara yana canza kwatancen; idan aka ninka 3 : 2 da 4 yana ba da 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Wannan yana ɗaukar murabba'in kowane sashe. Ɗaukar murabba'i ba ninka da lamba ɗaya ba ne: 3 : 2 zai zama 9 : 6 idan aka ninka da 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Wannan yana ƙara 3 ga kowane sashe. Ninka ko rarraba kowane sashe da lamba ɗaya ne kawai ke sa rabon ya kasance daidai."
          }
        ],
        "why": "Ninka sassan 3 : 2 duka biyu da 4 yana ba da 12 : 8, don haka kwatancen ya kasance ɗaya.",
        "rule": "Ninka ko rarraba kowane sashe na rabo da lamba ɗaya wadda ba sifili ba yana ba da rabon da ya yi daidai, amma ƙara ko cire adadi ɗaya yana canza shi.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 ƙara 1 ga kowane sashe = 4 : 3   (haɗin ya bambanta)\n6 : 4 cire 2 = 4 : 2 = 2 : 1   (haɗin ya bambanta)",
          "meaning": "Ninka kowane sashe da lamba ɗaya yana kiyaye kwatancen ɗaya. Ƙara ko cirewa yana canza girman dangi, don haka haɗin yana canzawa.",
          "example": "18 : 24 yana sauƙaƙawa zuwa 3 : 4 ta hanyar rarraba sassan biyu da 6. Siffar mafi sauƙi ba ta da wata lamba cikakkiya gama-gari da ta rage da ke rarraba duka sassan."
        },
        "quickGo": {
          "prompt": "Wace ce siffar mafi sauƙi na 24 : 36?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Rarraba sassan biyu da lambar da ta fi girma da ke rarraba su duka, wato 12: 24 ÷ 12 = 2 da 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Har yanzu ana iya rarraba sassan biyu da 2, don haka wannan ba ya cikin siffar mafi sauƙi. Rarraba da 12 yana ba da 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Wannan yana juya tsarin kwatancen. 24 : 36 yana sauƙaƙawa zuwa 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Har yanzu ana iya rarraba sassan biyu da 6, don haka wannan ba ya cikin siffar mafi sauƙi. Rarraba da 12 yana ba da 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rarraba yawa yana nufin ba kowane sashe darajarsa",
      "paragraphs": [
        "Domin rarraba wani adadi, da farko ka hada sassan rabo. Don 3 : 5, jimlar sassan takwas ne. Ka raba adadin da takwas don samun sashe daya. Sannan ka ninka da yawan kowane sashe. Yanzu ka raba £80 a cikin 3 : 5. Sashe daya shi ne £80 ÷ 8 = £10. Sashen farko shi ne 3 × £10 = £30. Na biyu kuma shi ne 5 × £10 = £50. Dubawa: £30 + £50 = £80. Dubawa yana da mahimmanci, domin yana gano kuskuren adadin sashe. Idan rabon bai dawo da adadin asali ba, sake duba jimlar sassan.",
        "Hoton sanda yana nuna wannan hujja da akwatuna. Zana akwatuna takwas daidai gwargwado, uku don sashen farko biyar kuma don na biyu. Sa alama a akwati daya da darajarsa. Idan ka raba da uku ko biyar maimakon takwas, za a sami sauran akwatuna. Yawan akwatunan koyaushe shi ne jimlar sassan. Sauya raka'a kafin ka raba ko ka kwatanta. Mita daya da rabi shi ne santimita 150. Don haka 1.5 m : 50 cm ya zama 150 : 50. Wannan yana sauki zuwa 3 : 1. Barin mita tare da santimita zai kwatanta abubuwa marasa kama. Wannan hanya tana dauka cewa kowane sashe yana da daraja daya."
      ],
      "taught": {
        "paragraphs": [
          "Don raba adadi a cikin wani rabo (ratio), ƙara ɓangarorin don samun jimlar ɓangarorin, raba adadin da wannan jimlar don sanin darajar ɓangare ɗaya, sannan ka ninka da kowace ɓangare. Don 3 : 5, jimlar ita ce ɓangarori 8; rabon £80 yana ba da ɓangare ɗaya £10, sannan £30 da £50. Tabbatar cewa rabon da aka samu idan aka haɗa su sun dawo £80.",
          "Wani tsarin kwatance da aka kira 'bar model' yana nuna wannan hanyar da akwatuna daidai, inda ake zana jimlar akwatuna kuma a inuwa (shade) don kowane rabo. Sauya raka'a kafin kwatantawa ko rabawa: 1.5 m : 50 cm yana zama 150 cm : 50 cm, wanda yake ba da 150 : 50 = 3 : 1. Barin mita tare da santimita yana kwatanta raka'a ne daban-daban. Hanyar tana ɗauka cewa kowane ɓangare yana da darajar raka'a iri ɗaya."
        ],
        "keyTerms": [
          "raba (share)",
          "tsarin kwatance (bar model)",
          "raka'a (unit)"
        ],
        "question": "Raba £80 a cikin rabon 3 : 5. Menene rabon?",
        "choices": [
          {
            "text": "£30 da £50",
            "correct": true,
            "why": "Akwai ɓangarori 3 + 5 = 8, don haka ɓangare ɗaya shi ne £80 ÷ 8 = £10. Rabon su ne 3 × £10 = £30 da 5 × £10 = £50."
          },
          {
            "text": "£50 da £30",
            "correct": false,
            "why": "Wannan ya juye rabon ne. ɓangarori 3 su ne na farko: £30, sannan ɓangarori 5: £50."
          },
          {
            "text": "£3 da £5",
            "correct": false,
            "why": "Waɗannan su ne adadin ɓangarorin, ba darajar kuɗin ba. ɓangare ɗaya shi ne £10, wanda yake ba da £30 da £50."
          },
          {
            "text": "£15 da £25",
            "correct": false,
            "why": "Waɗannan sun yi amfani da darajar ɓangare ta £5. ɓangarori takwas ɗin suna raba £80 ne, don haka ɓangare ɗaya shi ne £10."
          }
        ],
        "why": "Akwai ɓangarori 8 gaba ɗaya, don haka ɓangare ɗaya shi ne £80 ÷ 8 = £10, wanda yake ba da ɓangarori 3 = £30 da ɓangarori 5 = £50.",
        "rule": "Don raba adadi, ƙara ɓangarorin, raba adadin da jimlar ɓangarorin, sannan ka ninka da kowace ɓangare.",
        "formula": {
          "notation": "£80 a cikin 3 : 5\nɓangarori = 3 + 5 = 8\nɓangare ɗaya = £80 ÷ 8 = £10\nrabon = 3 × £10 = £30 da 5 × £10 = £50\ntabbatarwa: £30 + £50 = £80\n1.5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "Ana raba adadin daidai gwargwado tsakanin jimlar ɓangarorin. Ana samar da kowane rabo ne daga adadin ɓangarorinsa.",
          "example": "Wani 'bar model' da akwatuna takwas daidai yana nuna akwatuna uku don £30 da akwatuna biyar don £50. Kowane akwati darajarsa £10 ce."
        },
        "quickGo": {
          "prompt": "Raba 45 a cikin rabon 4 : 5.",
          "choices": [
            {
              "text": "20 da 25",
              "correct": true,
              "why": "Akwai ɓangarori 4 + 5 = 9, don haka ɓangare ɗaya shi ne 45 ÷ 9 = 5. Rabon su ne 4 × 5 = 20 da 5 × 5 = 25."
            },
            {
              "text": "25 da 20",
              "correct": false,
              "why": "Wannan ya juye rabon ne. ɓangarori 4 su ne na farko: 20, sannan ɓangarori 5: 25."
            },
            {
              "text": "4 da 5",
              "correct": false,
              "why": "Waɗannan su ne adadin ɓangarorin, ba rabon ba. ɓangare ɗaya darajarsa 5 ce, wanda yake ba da 20 da 25."
            },
            {
              "text": "22 da 23",
              "correct": false,
              "why": "Wannan ya raba 45 kusan daidai kuma ya yi watsi da rabon 4 : 5. ɓangare ɗaya 5 ne, wanda yake ba da 20 da 25."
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
      "body": "Rabonsa na 3 : 2 yana kwatanta sassa uku da sassa biyu, wanda ke bada sassa biyar daidai a jimla. Rabon shine 3/5 da 2/5 na daukacin abu, ba 3/2 ko 2/3 ba.",
      "notation": "3 : 2   →   sassa 3 zuwa sassa 2   →   3 + 2 = sassa 5 a jimla   →   3/5 da 2/5 na daukacin abu",
      "caption": "Rabonsa na 3 : 2 yana da sassa biyar baki daya. Rabo na farko shine sassa uku daga cikin sassa biyar din. Rabo na biyu shine sassa biyu. Juzu'in daukacin shine 3/5 da 2/5. Ba 3/2 da 2/3 bane."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "An raba sandar zuwa akwatuna biyar daidai: akwatuna uku masu duhu don 3 da akwatuna biyu fari don 2. Zanen yana nuna rabon 3 : 2 a matsayin sassa uku da sassa biyu na daukacin abu guda.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   sassa biyar daidai",
      "caption": "Sandar tana da akwatuna biyar domin 3 + 2 = 5. Akwatuna uku masu duhu sune kashi uku cikin biyar na sandar. Akwatuna biyu fari sune kashi biyu cikin biyar. Kasancewar akwatuna uku kadai zai zama kuskure, domin rabon na biyu yana bukatar biyu.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "sassa 3",
              "units": 3,
              "shade": true
            },
            {
              "label": "sassa 2",
              "units": 2
            }
          ],
          "totalLabel": "sassa 5 daidai"
        },
        "caption": "An raba sandar zuwa akwatuna biyar daidai: uku masu duhu da biyu fari. Daukacin abu sassa biyar ne. Rabon mai duhu shine 3/5. Rabon fari shine 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Lissafin yana nuna 1.5 m : 50 cm an sauya su zuwa rukunin daidai: 150 cm : 50 cm, sannan 150 : 50, wanda ya ragu zuwa 3 : 1.",
      "notation": "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Mita daya da rabi shine santimita 150. Kwatankwacin shine 150 zuwa 50. Wannan ya ragu zuwa 3 : 1. Rubuta 1.5 : 50 yana kwatanta mita da santimita. Yana ba da rabon da babu ma'ana."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sauƙaƙe 18 : 24 kuma ka rubuta kowane rabo a matsayin juzu'i na daukacin abu.",
      "steps": [
        {
          "move": "Nemo lamba da za ta raba sassa biyu. Shida na raba 18 da 24, don haka raba duka biyu da 6.",
          "why": "Raba kowane sassa da lambar da ta dace tana kiyaye kwatankwacin daidai. An tattara sassan zuwa kungiyoyi masu girma. Haɗin baya canzawa."
        },
        {
          "move": "Rabon da aka sauƙaƙe shine 3 : 4. Kara sassan don samun daukacin abu: 3 + 4 = 7.",
          "why": "Daukacin abu shine jimlar sassan. Rabon da aka sauƙaƙe yana da sassa bakwai daidai a jimla. Haɗin sassan biyu yana sanya su zama daukacin abu guda."
        },
        {
          "move": "Rabo na farko shine 3 daga cikin sassa 7. Na biyu shine 4 daga cikin 7. Juzu'in sune 3/7 da 4/7. Duba cewa 3/7 + 4/7 = 1.",
          "why": "Juzu'i na daukacin abu yana amfani da jimla a matsayin lambar kasa. Sassan biyu dole ne su kara zuwa daya. Tare su ne daukacin abu. Don haka 3 : 4 yana nufin 3/7 da 4/7, ba 3/4 da 4/3 ba."
        }
      ],
      "answer": "3 : 4; rabo sune 3/7 da 4/7 na daukacin abu"
    },
    {
      "id": "w2",
      "prompt": "Raba £84 a cikin rabon 5 : 2.",
      "steps": [
        {
          "move": "Kara sassan: 5 + 2 = sassa 7 daidai baki daya.",
          "why": "Rabon yana cewa sassa nawa kowane rabo ke samu. Ba ya cewa nawa sassa daya ke da shi. Kara sassan yana bayar da adadin akwatuna daidai."
        },
        {
          "move": "Raba £84 da 7 don nemo darajar sassa daya. 84 ÷ 7 = £12.",
          "why": "Sassa bakwai daidai suna yin £84. Don haka sassa daya shine £84 a raba da bakwai. An gina kowane rabo daga wannan darajar rukunin."
        },
        {
          "move": "Ninka kowane sassa na rabon da £12. 5 × 12 = £60 da 2 × 12 = £24. Duba £60 + £24 = £84.",
          "why": "Rabon farko yana samun biyar daga cikin sassa bakwai. Na biyu yana samun biyu. Don haka rabo sune biyar da biyu sau darajar rukunin. Dubawa yana nuna rabon yana sake gina £84 ba tare da an rasa komai ba."
        }
      ],
      "answer": "£60 da £24"
    },
    {
      "id": "w3",
      "prompt": "Rubuta rabon 1.5 m : 50 cm a cikin mafi sauƙin siffa.",
      "steps": [
        {
          "move": "Sauya duka ma'auni zuwa rukunin daidai. 1.5 m shine 150 cm, don haka rabon ya zama 150 cm : 50 cm.",
          "why": "Rabo yana kwatanta ma'auni na iri daya. Mita da santimita sune rukunai masu girma daban-daban. Sauya farko yana sanya lambobi biyu a cikin rukunin guda daya. Abin da kwatankwacin ke bukata kenan."
        },
        {
          "move": "Cire rukunin da aka saba. Raba sassa biyu da 50. 150 ÷ 50 = 3 da 50 ÷ 50 = 1.",
          "why": "Duka ma'auni suna cikin santimita yanzu. Ana iya barin rukunin da aka saba daga rabon. Raba lambobi biyu da wannan bangaren yana sauƙaƙe kwatankwacin."
        },
        {
          "move": "Mafi sauƙin siffa shine 3 : 1. Tsawon farko sau uku ne na na biyu.",
          "why": "Rabon da aka sauƙaƙe yana cewa 150 cm sau uku ne na 50 cm. 3 da 1 sune kwatankwacin. Ba su ne ainihin ma'auni ba. Duba: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Rabo na 3 : 2 yana nufin rabon farko shine 3/2 na daukacin abu.",
      "whyItFails": "Juzu'in 3/2 yana kwatanta sassa na farko da sassa na biyu. Ba ya kwatanta sassa tare da daukacin abu. Daukacin abu yana rike da rabon biyu, don haka yana da sassa 3 + 2 = 5. Rabon farko shine 3/5. Na biyu shine 2/5. Rabon 3/2 zai zama fiye da daukacin abu guda. Sinadarin na biyu ba zai da wurin zama.",
      "correction": "Kara sassan farko don nemo daukacin abu. Sannan sanya kowane sassa a kan jimlar. Don 3 : 2 rabon sune 3/5 da 2/5. Wadannan juzu'i biyu suna kara zuwa 1.",
      "contrast": {
        "wrong": "3 : 2 yana nufin 3/2 na haɗin shine sinadarin farko",
        "right": "3 : 2 yana raba haɗin zuwa sassa biyar. Na farko shine 3/5 kuma na biyu shine 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Kara daidaitaccen adadi zuwa sassa biyu yana kiyaye rabon daidai.",
      "whyItFails": "Kara yana canza girman sassan. Ba ya auna su tare. Daga 3 : 2, kara daya yana ba da 4 : 3. Hudu da uku kwatankwacin daban ne daga uku da biyu. Rabon farko yana girma daga kashi uku cikin biyar zuwa kashi hudu cikin bakwai. Ninkawa ko rabawa kowane sassa ne kawai ke kiyaye kwatankwacin.",
      "correction": "Auna ta hanyar ninkawa ko rabawa, ba ta hanyar kara ba. Ninka sassa biyu da wannan bangaren don babban rukuni. Raba duka biyu da bangaren da aka saba don sauƙaƙe. Kara lamba yana canza rabon.",
      "contrast": {
        "wrong": "Kara 1 zuwa sassa biyu yana kiyaye haɗin iri daya. 3 : 2 yana zama 4 : 3",
        "right": "Ninka sassa biyu da 2 yana bada 6 : 4, wanda har yanzu uku ne zuwa biyu"
      }
    },
    {
      "id": "m3",
      "belief": "Ana iya sauƙaƙe rabo ba tare da sauya rukunai daban-daban farko ba.",
      "whyItFails": "Rabo yana kwatanta ma'auni a cikin rukunin guda daya kawai. Rabon 1.5 m : 50 cm ba 1.5 : 50 bane. Lambar farko tana kirga mita. Na biyu tana kirga santimita. Raba su yana kwatanta mita da santimita. Amsar tana fito da sau ɗari karami sosai.",
      "correction": "Sauya duka ma'auni zuwa rukunin da aka saba kafin ka sauƙaƙe. 1.5 m yana zama 150 cm. Don haka rabon shine 150 : 50, wanda ya ragu zuwa 3 : 1.",
      "contrast": {
        "wrong": "1.5 m : 50 cm yana raguwa zuwa 1.5 : 50",
        "right": "1.5 m : 50 cm shine 150 cm : 50 cm. Wannan yana raguwa zuwa 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sauƙaƙe rabon 24 : 36.",
      "hint": "Nemo mafi girman lamba da ke raba sassa biyu. Duka biyu ninki ne na sha biyu. Raba kowane sassa da sha biyu.",
      "answer": "2 : 3. Sassa biyu sun raba da 12. 24 ÷ 12 = 2 da 36 ÷ 12 = 3",
      "feedback": {
        "correct": "An raba sassa biyu da bangaren da aka saba. Kwatankwacin ba shi da canji. Rabon yana cikin mafi sauƙin siffa.",
        "incorrect": "Mafi girman bangaren da aka saba shine 12. 24 a raba da 12 shine 2 kuma 36 a raba da 12 shine 3. Don haka mafi sauƙin siffa shine 2 : 3. Raba sassa daya kawai zai canza kwatankwacin."
      }
    },
    {
      "id": "p2",
      "prompt": "Raba 45 a cikin rabon 4 : 5.",
      "hint": "Kara sassan farko. Sassa hudu da sassa biyar sun zama sassa tara daidai. Sassa daya shine 45 a raba da tara.",
      "answer": "20 da 25. 4 + 5 = 9, don haka sassa daya shine 45 ÷ 9 = 5. Sannan 4 × 5 = 20 da 5 × 5 = 25",
      "feedback": {
        "correct": "An kara sassan don nemo daukacin abu. An ba da darajar sassa daya. An binciki rabo biyu akan 45.",
        "incorrect": "Akwai sassa tara daidai, don haka sassa daya shine 5. Rabon sune sassa hudu da sassa biyar: 20 da 25. Raba 45 da hudu ko biyar zai yi amfani da rabo a matsayin daukacin abu."
      }
    },
    {
      "id": "p3",
      "prompt": "An gauraya fulawa da sukari a cikin rabon 5 : 2. Girke-girken yana amfani da g 300 na fulawa. Sukari nawa ake bukata? Menene jimlar nauyin?",
      "hint": "Sassa biyar na fulawa shine g 300. Nemo nauyin sassa daya farko. Sannan yi amfani da sassa biyu don sukari.",
      "answer": "g 120 na sukari, da g 420 a jimla. Sassa daya shine 300 ÷ 5 = g 60. Don haka sukari shine 2 × 60 = g 120. Jimlar shine 300 + 120 = g 420.",
      "feedback": {
        "correct": "Ka ba da darajar sassa daya daga fulawa. Ka yi amfani da shi don sukari da jimla. An yi amfani da rabon daidai a kowane lokaci.",
        "incorrect": "Sassa biyar na fulawa sune g 300, don haka sassa daya shine g 60. Sukari sassa biyu ne, g 120. Jimlar shine 300 + 120 = g 420. Raba 300 da 2 zai juya rabon."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Sauƙaƙe rabon 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Raba ɓangarorin biyu da babban jigo guda, watau 15.",
        "Ya ba da rabon a mafi sauƙaƙan sifa kamar 3 : 4."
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
      "prompt": "Wani mai koyo ya ce 3 : 2 yana nufin rabon farko shine 3/2 na daukacin abu. Yi bayanin abin da ba daidai ba. Rubuta rabo biyu a matsayin juzu'i na daukacin abu.",
      "modelAnswer": "Rabon 3 : 2 yana kwatanta ɓangare na farko da ɓangare na biyu, ba da daukacin abu ba. Daukacin abin ya ƙunshi rabon biyu, don haka yana da daidaitattun sassa 3 + 2 = 5. Saboda haka, rabon farko shine 3/5 na daukacin abu kuma na biyu shine 2/5. Juzu'in 3/2 yana kwatanta ɓangare na farko da na biyu, kuma ya fi daukacin abu guda ɗaya girma domin ɓangaren farko ya fi na biyu girma; ba zai iya zama rabo na daukacin abu ba lokacin da ɓangaren biyu ma ya zama dole ya shiga ciki. Tabbacin shi ne 3/5 + 2/5 = 1, don haka rabon biyu sun cika daukacin gaurayewar.",
      "marking": [
        "Ya nuna cewa rabon yana kwatanta ɓangare da ɓangare, yayin da juzu'i na daukacin abu ke kwatanta ɓangare da jimilla.",
        "Ya haɗa sassan don samun daukacin sassa biyar.",
        "Ya ba da 3/5 da 2/5 sannan ya tabbatar cewa jimillarsu ta zama ɗaya."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Raba 72 bisa rabon 5 : 4.",
      "modelAnswer": "40 da 32",
      "marking": [
        "Ya haɗa sassan don samun daidaitattun sassa tara sannan ya raba 72 da 9.",
        "Ya ninka 5 da 4 da darajar sassa guda ɗaya, watau 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sauƙaƙe rabon mita 1.5 : santimita 50. Yi bayanin dalilin da ya sa dole ne a mayar da raka'o'i guda kafin a sauƙaƙe rabon.",
      "modelAnswer": "Mita 1.5 daidai yake da santimita 150, don haka rabon shine santimita 150 : santimita 50. Yanzu raka'o'in sun zama iri ɗaya, don haka za a iya raba ɓangarorin biyu da 50 domin a samu 3 : 1. Ba tare da mayarwa ba, 1.5 : 50 zai kwatanta mita da santimita, kuma lambobin biyu za su kasance suna kirga raka'o'i masu girman daban; rabon ba zai bayyana kwatankwacin da ya dace ba.",
      "marking": [
        "Ya mayar da mita 1.5 zuwa santimita 150.",
        "Ya sauƙaƙe 150 : 50 zuwa 3 : 1.",
        "Ya yi bayanin cewa rabo yana kwatanta ƙididdigar raka'a guda ɗaya, don haka dole ne raka'o'in su dace tun farko."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Gaurayewar fenti tana amfani da shuɗi da fari a rabon 2 : 5. Mai fenti yana da lita 1.2 na shuɗi da lita 4 na fari. Idan an yi amfani da duk fentin shuɗi, nawa ne fentin fari da ake bukata kuma nawa ne ya rage? Idan an yi amfani da duk fentin fari maimakon haka, nawa ne fentin shuɗi da ake bukata? Wanne launi ne ke takaita adadin gaurayewar?",
      "modelAnswer": "Ga kowane lita 2 na shuɗi, gaurayewar tana buƙatar lita 5 na fari, don haka lita 1.2 na shuɗi yana buƙatar lita 1.2 × 5/2 = 3 na fari. Wannan zai bar lita 4 − 3 = 1 na fari. Amfani da dukan lita 4 na fari zai buƙaci lita 4 × 2/5 = 1.6 na shuɗi, wanda ya fi fentin shuɗi da mai fentin yake da shi da lita 0.4. Saboda haka, launi mai shuɗi shine launi mai takaitawa: adadin fari ya fi yawa sosai don dukan shuɗi, amma shuɗin bai isa ga dukan farin ba.",
      "marking": [
        "Ya daidaita rabon daga sassa 2 na shuɗi zuwa lita 1.2, ba ta wajen ƙara adadin iri ɗaya a bangarorin biyu ba.",
        "Ya nemo lita 3 na fari da ake buƙata da lita 1 da ta rage.",
        "Ya nemo lita 1.6 na shuɗi da ake buƙata don duk fentin fari sannan ya nuna shuɗi a matsayin mai takaitawa."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Gaurayewar siminti da yashi a cikin kankire tana amfani da siminti da yashi a rabon 1 : 4 ta fuskar nauyi. Wani mai ginin gini yana da kg 150 na siminti da kg 750 na yashi. Idan mai ginin ya yi amfani da dukan kg 150 na siminti, nawa ne yashi ake bukata, nawa ne yashi ya rage, kuma me ake bukata don amfani da dukan kg 750 na yashi maimakon haka?",
      "whyItTransfers": "Dole ne mai koyo ya zaɓi daukacin abu daga wani tanadin gaske maimakon raba jimillar da aka riga aka bayar. Rabon bai canza ba, amma tambayar tana neman wane sinadari ne ke takaita gaurayewar, don haka lissafin dole ne ya danganta da shawara. Wannan wani aiki ne daban da rabon adadin da aka bayar, duk da cewa yana amfani da sassa iri ɗaya.",
      "answer": "Tare da kg 150 na siminti, rabon 1 : 4 yana buƙatar kg 4 × 150 = 600 na yashi, don haka kg 750 − 600 = 150 na yashi ne ya rage. Don amfani da dukan kg 750 na yashi a daidai wannan rabon, simintin da ake buƙata shine kg 750 ÷ 4 = 187.5, wanda ya fi abin da mai ginin yake da shi da kg 37.5. Saboda haka siminti shine sinadarin mai takaitawa; amfani da dukan yashin zai buƙaci ƙarin siminti, ba wani rabon daban ba.",
      "marking": [
        "Ya yi amfani da rabon don lissafa kg 600 na yashi don kg 150 na siminti.",
        "Ya cire don nemo kg 150 na yashi da ya rage.",
        "Ya raba 750 da 4 don nemo kg 187.5 na siminti kuma ya bayyana cewa mai ginin yana da ragi na kg 37.5.",
        "Ya yi bayanin cewa rabon ya kasance 1 : 4; adadin da ke akwai ne kawai ke yanke shawarar wane sinadari ke takaita gaurayewar."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sauƙaƙe 16 : 24.",
      "answer": "2 : 3, domin ɓangarorin biyu sun rarrabu da 8. Kwatankwacin bai canza ba; kawai an haɗa sassan ne zuwa manyan raka'o'i.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Raba 35 bisa rabon 2 : 5.",
      "answer": "10 da 25. Akwai sassa bakwai, sashi ɗaya shine 5, kuma rabon shine 2 × 5 da 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Rabo shine 4 : 5 kuma daukacin abu shine 63. Menene rabon biyu?",
      "answer": "28 da 35. Akwai sassa tara, 63 ÷ 9 = 7, kuma 4 × 7 = 28 yayin da 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya bayyana rabo a matsayin kwatankwacin sassa kuma ka nemo daukacin abu?",
    "Za ka iya rubuta kowane ɓangare a matsayin juzu'i na daukacin abu?",
    "Za ka iya sauƙaƙe rabo kuma ka yi rabon da ya dace ta hanyar daidaitawa?",
    "Za ka iya raba adadin da aka bayar a cikin takamaiman rabo kuma ka bincika rabon?",
    "Za ka iya sauya raka'o'i kafin ka sauƙaƙe rabo kamar mita 1.5 : santimita 50?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana karanta kowane rabo a matsayin kalmomi — uku zuwa biyu — kuma an bayyana samfurin tubali a matsayin akwatuna uku masu duhu daga cikin daidaitattun akwatuna biyar, ta yadda alamar raba colon ba ta zama ita ce kaɗai alama ba."
    },
    {
      "need": "dyslexia",
      "alternative": "An jera sassan a kan layuka daban-daban kafin alamar rabo ta bayyana, kuma kowane misali na rabawa yana maimaita matakai uku iri ɗaya: haɗa sassan, ƙimar sashi ɗaya, ninka kowane rabo."
    },
    {
      "need": "motor",
      "alternative": "Dukan amsoshi an rubuta su ne azaman lambobi ko gajerun jumla; ba a buƙatar ja ko sanya launi don nuna hanyar rabo."
    },
    {
      "need": "colour-vision",
      "alternative": "Alamomin samfurin tubali sun sanya wa kowane rukuni lakabi da adadin sashinsa da rabonsa, don haka rukunin biyu ba su dogara ga bambancin launi ba."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Dukan bayani, misalai, atisaye, kimantawa da canja wuri na gaurayewar kankire na asali ne na OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakar a kan abubuwan da aka buga na lissafin GCSE don rabo, daidaito da ƙimar canji.",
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

export const HAUSA_TITLE = "Rabo";
