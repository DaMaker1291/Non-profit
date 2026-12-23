import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, aljebra: daidaiton layi mai sauƙi guda biyu, kawar da wani ɓangare, sauyawa da kuma fassarar hoto",
    "level": "Mataki na 3 zuwa GCSE",
    "note": "An tsara iyakar wannan bayani bisa abubuwan da ake buƙata a lissafin GCSE. Duk bayani, misalai, atisaye, gwaji da kuma misalin farashin tikiti na asali ne. Babu wani littafi ko takardar jarrabawa da aka kwafi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Bayyana dalilin da ya sa daidaiton layi ɗaya mai masu canji guda biyu ba ya bada ma'auratan lambobi guda ɗaya ƙwaƙƙwara.",
      "evidence": "Mai koyo ya bayyana cewa x + y = 10 yana da ma'auratan lambobi marasa adadi, ya ba da misalai aƙalla guda biyu, kuma ya bayyana cewa ana buƙatar daidaito na biyu mai zaman kansa domin tsayar da ma'aurata guda ɗaya."
    },
    {
      "statement": "Warware daidaiton layi guda biyu masu alaƙa ta hanyar kawar da wani ɓangare, gami da lokacin da ake buƙatar mai ninkawa tukuna.",
      "evidence": "Mai koyo ya warware 2x + 3y = 12 da 4x − 3y = 6 ta wajen tarawa domin kawar da y, ya sami x = 3 da y = 2, kuma ya duba dukkan asalin daidaiton."
    },
    {
      "statement": "Warware daidaiton layi guda biyu masu alaƙa ta hanyar sauyawa a lokacin da wani daidaito ya riga ya kasance a cikin surar y = ... .",
      "evidence": "Mai koyo ya sauya y = 2x + 1 a cikin 3x + 2y = 16, ya warware 7x + 2 = 16 domin samun x = 2, sannan ya mayar da shi baya domin samun y = 5."
    },
    {
      "statement": "Fassara mafita ta hoto tare da bambanta mafita guda ɗaya da rashin mafita ko samun mafita marasa adadi.",
      "evidence": "Mai koyo ya bayyana cewa mafita ita ce wurin da layuka biyu suka haɗu, cewa layuka masu tafiya tare ba sa haɗuwa don haka ba su da mafita, kuma kwafi biyu na layi guda suna ba da mafita marasa adadi."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Ka warware 2x + 5 = 17, tare da nuna kowane mataki na musanya.",
        "answer": "Debe 5 daga ɓangarorin biyu domin samun 2x = 12, sannan raba da 2 domin samun x = 6. Ana amfani da aiki guda ɗaya a ɓangarorin biyu don daidaiton ya ci gaba da zama daidai gwargwado.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Idan y = 3x + 2 kuma x = 4, menene y?",
        "answer": "Maye gurbin x da 4: y = 3 × 4 + 2 = 14. Maganar tana ba da y kai tsaye da zaran an san x.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Menene ma'anar cewa daidaito biyu masu zaman kansu ne?",
        "answer": "Wannan yana nufin babu daidaiton da za a iya samu daga ɗayan ta wajen canza masa wuri ko ninkawa. Daidaito biyu masu zaman kansu suna ba da bayani daban-daban, wanda shi ya sa tare za su iya tsayar da masu canji guda biyu.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani gidan sinima yana sayar da tikitin manya kan £9 da tikitin yara kan £5. Wani yamma an sayar da tikiti 40 kuma jimillar kuɗin ita ce £260. Tikitin manya da na yara nawa aka sayar?",
    "why": "Sau da yawa yanayi biyu suna taƙaita adadi biyu iri ɗaya. Daidaiton layi ɗaya mai masu canji guda biyu yana da ma'aurata masu yawa, amma daidaito biyu masu zaman kansu za su iya tsayar da ma'aurata guda ɗaya: zane-zanensu suna ketarewa a wurin mafita, kuma kawar da wani ɓangare ko sauyawa yana gano hakan ta fuskar aljebra."
  },
  "explanation": [
    {
      "heading": "Daidaito guda ɗaya dangantaka ce, ba lamba ba ce",
      "paragraphs": [
        "Daidaito kamar x + y = 10 yana aiki ga ma'aurata da yawa. (1, 9), da (4, 6), da (10, 0) duka suna aiki. Yana sanya dangantaka ne, ba ma'aurata guda ɗaya ba. Daidaito na biyu yana ƙara wata dangantakas. Tare da x − y = 4, ma'aurata (7, 3) kaɗai ke cika su duka biyun. Daidaiton suna da ‘yanci lokacin da ba a iya jujjuya ɗaya zuwa wata ba. Idan na biyu ya kasance 2x + 2y = 20, zai maimaita na farko ne.",
        "Zane-zane yana nuna adadin mafita da ke akwai. Kowane daidaiton layi layi ne madaidaici. Kowane batu a kan wannan layin ma'aurata ne da suka dace da shi. Mafita tana zaune a kan layuka biyu, don haka ita ce wurinsu na tsallake. Layuka biyu da ba su da daidaito suna tsallake sau ɗaya. Layukan da ke tafiya tare ba sa tsallake ko kaɗan. Layin guda ɗaya sau biyu yana tsallake ko'ina. Aljebra da hoton dole ne su yarda. Lokacin da ba su yarda ba, ɗayansu ba daidai bane.",
        "Mafita ita ce ma'auratan ƙima, ba amsoshi biyu daban-daban ba. Ma'aurata sun cika ne kawai lokacin da ƙima biyu suka dace da daidaito biyu. Duba daidaito ɗaya bai isa ba. Ma'aurata za su iya dace da layi ɗaya su rasa wancan. Sauya ƙima biyu zuwa cikin daidaiton asali guda biyu. Dole ne duka biyun su zama gaskiya."
      ],
      "taught": {
        "paragraphs": [
          "Daidaiton da ke da x + y = 10 yana aiki ga nau'i-nau'i masu yawa: (1, 9), da (4, 6), da kuma (10, 0) duka suna aiki. Yana saita alaƙa ɗaya, ba nau'i ɗaya ba kawai. Daidaito na biyu yana ƙara wata alaƙa: tare da x − y = 4, nau'i na (7, 3) kaɗai ne ke biyan buƙatar duka biyun. Daidaito biyu da dole ne su tsaya tare su ne daidaitoci masu tafiya tare (simultaneous equations); suna da 'yanci ne idan ba a iya juya ɗaya zuwa wata ba, yayin da 2x + 2y = 20 zai kawai maimaita na farkon ne.",
          "A kan zane, kowane daidaiton layi layi ne madaidaici, kuma kowane maki da ke a kai nau'i ne da ya dace. Maganin yana zaune ne a kan layuka duka biyun, don haka shi ne wurin da suka haɗu. Layuka biyu da ba su daidaita ba suna haɗuwa sau ɗaya, layukan da ke tafiya tare ba sa haɗuwa sam, kuma layin da ya zo sau biyu yana haɗuwa a ko'ina. Magani nau'i ne na lambobi biyu, don haka dole a bincika duka lambobin a cikin asalin daidaitocin biyu."
        ],
        "keyTerms": [
          "daidaitoci masu tafiya tare (simultaneous equations)",
          "masu 'yanci (independent)",
          "magani (solution)"
        ],
        "question": "Sau nawa maganganun x + y = 10 suke da shi a kansa kaɗai?",
        "choices": [
          {
            "text": "Nau'i-nau'i marasa iyaka.",
            "correct": true,
            "why": "Kowane nau'i da ya ƙara zuwa 10 yana aiki, kamar (1, 9), da (4, 6), da kuma (10, 0), don haka akwai nau'i-nau'i marasa iyaka."
          },
          {
            "text": "Nau'i ɗaya tak.",
            "correct": false,
            "why": "Nau'i-nau'i da yawa suna ƙara zuwa 10, alal misali (1, 9) da (4, 6). Daidaito ɗaya kansa baya saita nau'i ɗaya tak."
          },
          {
            "text": "Babu ko ɗaya.",
            "correct": false,
            "why": "Nau'i-nau'i kamar (1, 9) da (4, 6) sun biya buƙatar x + y = 10, don haka akwai maganganu."
          },
          {
            "text": "Nau'i biyu tak.",
            "correct": false,
            "why": "Akwai fiye da biyu sosai. Misali (0, 10), da (5, 5), da kuma (10, 0) duka suna aiki."
          }
        ],
        "why": "Nau'i-nau'i da yawa suna ƙara zuwa 10, kamar (1, 9), da (4, 6), da kuma (10, 0), don haka daidaiton layi ɗaya yana da maganganu marasa iyaka.",
        "rule": "Daidaiton layi ɗaya mai marasa sani biyu yana da nau'i-nau'i marasa iyaka; daidaitoci biyu masu 'yanci na layi na iya ƙayyade nau'i ɗaya tak.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) duka suna aiki\nƙara x − y = 4:\nhaɗa: 2x = 14 → x = 7\n7 + y = 10 → y = 3\nbincika: 7 − 3 = 4 ✓",
          "meaning": "Kowane daidaiton layi layi ne na nau'i-nau'i. Ƙara daidaito na biyu mai 'yanci yana zaɓar maki ɗaya inda layukan biyu suka haɗu.",
          "example": "Daidaitocin x + y = 10 da x − y = 4 sun ba da (7, 3). Bincika duka biyun: 7 + 3 = 10 da 7 − 3 = 4, don haka nau'in ya dace da alaƙoƙin biyu."
        },
        "quickGo": {
          "prompt": "Sau nawa maganganun 2x + 2y = 20 suke da shi a kansa kaɗai?",
          "choices": [
            {
              "text": "Nau'i-nau'i marasa iyaka.",
              "correct": true,
              "why": "Raba da 2 yana ba da x + y = 10, don haka kowane nau'i da ya ƙara zuwa 10 yana aiki, kamar (0, 10) ko (5, 5)."
            },
            {
              "text": "Nau'i ɗaya tak.",
              "correct": false,
              "why": "Nau'i-nau'i da yawa suna aiki, alal misali (0, 10) da (5, 5). Daidaito ɗaya yana ba da alaƙa, ba nau'i ɗaya tak ba."
            },
            {
              "text": "Babu ko ɗaya.",
              "correct": false,
              "why": "Nau'i-nau'i kamar (0, 10) sun biya buƙatar 2x + 2y = 20, don haka akwai maganganu."
            },
            {
              "text": "Nau'i biyu tak.",
              "correct": false,
              "why": "Akwai nau'i-nau'i marasa iyaka, saboda 2x + 2y = 20 daidai yake da x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kawar da abin da ba a sani ba ɗaya ta hanyar haɗa daidaitoci",
      "paragraphs": [
        "Ƙara adadi daidai a kowane ɓangare yana sa daidaito ya kasance gaskiya. Ana iya ƙara daidaitoci biyu masu gaskiya a jere. Sakamakon wani daidaito ne mai gaskiya. Idan abin da ba a sani ba ɗaya yana da lambobin da ke ninka shi daidai amma masu saɓani, sai ya kau. Ka ɗauki 2x + 3y = 12 da 4x − 3y = 6. Ƙarawa yana ba da 6x = 18, don haka x = 3. ɓangarorin y sun ɓace saboda +3y da −3y suna yin sifili.",
        "Da zarar an san abin da ba a sani ba ɗaya, sai a saka shi a ɗaya daga cikin daidaitocin. Saka x = 3 a cikin 2x + 3y = 12. Za ka samu 6 + 3y = 12. Don haka 3y = 6 kuma y = 2. A duba a ɗayan daidaiton: 12 − 6 = 6, wanda gaskiya ne. Ma'auratan (3, 2) sun cika duka biyun, don haka shi ne mafita.",
        "Idan lambobin da ke ninka masu canji ba su yi daidai ba, ninka ɗaya ko duka daidaitocin. Ka ɗauki 3x + 2y = 16 da x + y = 6. Ninka na biyu da 2 yana ba da 2x + 2y = 12. Debe wannan daga na farko yana ba da x = 4. Sai sake sakawa ya ba da y = 2. Ninka dukkan daidaiton, ba ɓangare ɗaya kaɗai ba."
      ],
      "taught": {
        "paragraphs": [
          "Ƙara adadi mai daidai a ɓangarorin biyu yana sa daidaito ya kasance da gaskiya, kuma ana iya ƙara daidaito biyu na gaskiya gefe da gefe. Idan wani wanda ba a sani ba yana da lambobin da ke ninka mai canji masu daidai amma akasin haka, yana ɓacewa: 2x + 3y = 12 da 4x − 3y = 6 suna bada 6x = 18, don haka x = 3. Maye gurbin x = 3 a kowanne daidaito: 6 + 3y = 12 yana bada 3y = 6 da y = 2. Duba (3, 2) a daidaito na biyu: 12 − 6 = 6.",
          "Idan lambobin da ke ninka mai canji ba su yi daidai ba, yi amfani da cirewa bayan ninkawa ɗaya ko duka daidaiton. Don 3x + 2y = 16 da x + y = 6, ninka na biyu yana bada 2x + 2y = 12; cirewa daga na farko yana bada x = 4, sa'an nan mayar da shi baya yana bada y = 2. Ninka duka daidaiton, ba kawai ɓangare ɗaya ba."
        ],
        "keyTerms": [
          "cirewa (elimination)",
          "lambar da ke ninka mai canji (coefficient)",
          "maye gurbin (substitute)"
        ],
        "question": "Magance 2x + 3y = 12 da 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Ƙara yana bada 6x = 18, don haka x = 3. Maye gurbin yana bada 6 + 3y = 12, don haka y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Waɗannan sun juya. Ƙara yana bada 6x = 18, don haka x = 3, sa'an nan y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Wannan ya manta da raba 6 da 3. Daga 6 + 3y = 12, 3y = 6 yana bada y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Ƙara yana bada 6x = 18, ba 12 ba, don haka x = 3. Sa'an nan y = 2, yana bada (3, 2)."
          }
        ],
        "why": "Ƙara daidaiton yana ɓatar da 3y: 6x = 18, don haka x = 3. Sa'an nan 6 + 3y = 12 yana bada y = 2.",
        "rule": "Don kawar da wanda ba a sani ba, ƙara daidaiton lokacin da lambobin da ke ninka mai canji suka yi daidai kuma suke da akasin haka, cire lokacin da suka yi daidai, kuma a ninka daidaito tukuna lokacin da suka bambanta.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\nƙara: 6x = 18 → x = 3\nmaye gurbin: 6 + 3y = 12 → 3y = 6 → y = 2\nduba: 4(3) − 3(2) = 6 ✓",
          "meaning": "Ƙara ko cire daidaiton biyu yana cire wanda ba a sani ba ɗaya. Mayar da shi baya cikin daidaiton asali yana samun ɗayan ƙimar.",
          "example": "Don 3x + 2y = 16 da x + y = 6, ninka na biyu yana bada 2x + 2y = 12. Cirewa daga na farko yana barin x = 4, sa'an nan 4 + y = 6 yana bada y = 2."
        },
        "quickGo": {
          "prompt": "Magance 2x + 3y = 19 da 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Ƙara yana ɓatar da 3y: 6x = 30, don haka x = 5. Sa'an nan 10 + 3y = 19 yana bada 3y = 9, don haka y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Duba daidaiton biyu: 2(3) + 3(5) = 21, ba 19 ba. Ƙara yana bada x = 5, sa'an nan y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Tare da x = 5, 10 + 3y = 19 yana bada 3y = 9, don haka y = 3, ba 2 ba."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Ƙara yana bada 6x = 30, don haka x = 5, ba 6 ba. Sa'an nan y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Sauyawa tana amfani da daidaito ɗaya don bayyana wani mai canji da ba a sani ba",
      "paragraphs": [
        "Idan daidaito ɗaya ya ce y = ..., sauyawa kan fi sauri. A ɗauki y = 2x + 1 da 3x + 2y = 16. A maye gurbin y a cikin daidaito na biyu da 2x + 1. Wannan zai ba da 3x + 2(2x + 1) = 16. Faɗaɗa: 3x + 4x + 2 = 16. Don haka 7x = 14 kuma x = 2. Sa'an nan y = 2 × 2 + 1 = 5. Ma'auratan (2, 5) sun dace da duka biyun.",
        "Ka ɗauki maganar da aka sauya a matsayin adadi ɗaya. Rubuta 2(2x + 1) a matsayin 4x + 1 yana sa a manta da 1 × 2. Wannan yana canza daidaito da amsa. Bakunan suna kiyaye maganar tare yayin da take motsi. Faɗaɗa a hankali bayan sauyawa. Wannan mataki yana kare mafita.",
        "Sauyawa kuma tana aiki lokacin da babu daidaiton da ya fara da y = .... Sake tsara daidaito ɗaya don sanya x ko y a matsayin jigon. Wannan aiki ne daidai da magance daidaito mai mai canji ɗaya. Zaɓi mai canji mai lamba da ke ninka shi 1 ko −1 idan za ka iya. Sa'an nan za ka guji juzu'i. Hanyar tana da ra'ayi ɗaya da na kawar da wani ɓangare. Kowanne yana rage ma'auratan zuwa mai canji ɗaya."
      ],
      "taught": {
        "paragraphs": [
          "Idan ɗaya daga cikin daidaito ya ce y = ..., maye gurbin yakan fi sauri. Don y = 2x + 1 da 3x + 2y = 16, maye gurbin y a daidaito na biyu da 2x + 1: 3x + 2(2x + 1) = 16. Faɗaɗawa yana ba da 3x + 4x + 2 = 16, don haka 7x = 14 da x = 2; sannan y = 2 × 2 + 1 = 5, wanda ke ba da ma'auratan (2, 5).",
          "Yi wa maganar da aka maye gurbinta kallon adadi ɗaya kuma ka kiyaye baka, domin rubuta 2(2x + 1) a matsayin 4x + 1 yana ɓoye ninka 1 ɗin. Maye gurbin yana kuma aiki lokacin da babu daidaiton da ya fara da y = ...: sake tsara daidaito ɗaya don sanya x ko y ya zama abin magana, tare da zaɓar lambar da ke ninka mai canji ta 1 ko −1 don guje wa juzu'i. Kowace hanyar tana rage ma'auratan zuwa daidaito guda ɗaya tare da mai canji guda ɗaya."
        ],
        "keyTerms": [
          "maye gurbi",
          "maganar aljebra",
          "abin magana"
        ],
        "question": "Magance y = 2x + 1 da 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Maye gurbin: 3x + 2(2x + 1) = 16 yana ba da 7x + 2 = 16, don haka x = 2 da y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Waɗannan sun juya. Maye gurbin yana ba da x = 2, sannan y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Wannan yana amfani da +1 kawai a cikin y = 2x + 1 kuma yana manta da 2x. Tare da x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Duba a cikin 3x + 2y = 16: 9 + 14 = 23, ba 16 ba. Maye gurbin yana ba da x = 2 da y = 5."
          }
        ],
        "why": "Maye gurbin y yana ba da 3x + 2(2x + 1) = 16, don haka 7x = 14, x = 2 da y = 5.",
        "rule": "Maye gurbin yana maye gurbin mai canji ɗaya da maganar aljebra daga daidaito na biyu, yana rage ma'auratan zuwa daidaiton mai canji guda ɗaya.",
        "formula": {
          "notation": "y = 2x + 1 da 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nduba: 3(2) + 2(5) = 16 ✓",
          "meaning": "Baka yana riƙe da dukkan maganar tare yayin da yake maye gurbin y. Faɗaɗawa sannan yana ba da daidaiton mai canji guda ɗaya, kuma maganar aljebra tana ba da y.",
          "example": "A cikin 3x + 2(2x + 1) lamba 2 tana ninka ɓangarorin biyu, wanda ke ba da 4x + 2 maimakon 4x + 1. Binciken a daidaito na biyu yana tabbatar da ma'auratan (2, 5)."
        },
        "quickGo": {
          "prompt": "Magance 3x + y = 11 da y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Maye gurbin y: 3x + (x + 3) = 11, don haka 4x = 8 da x = 2. Sannan y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Waɗannan sun juya. Maye gurbin yana ba da x = 2, sannan y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Wannan yana kwafe +3 amma yana cire x a cikin y = x + 3. Tare da x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Duba 3x + y = 11: 12 + 7 = 19, ba 11 ba. Maye gurbin yana ba da x = 2 da y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rashin amsa da amsoshi marasa iyaka su ne amsoshin da suka dace",
      "paragraphs": [
        "Layuka biyu masu gangara iri ɗaya amma masu yankewa daban-daban ba sa haɗuwa ko kaɗan. Saboda haka, biyun ba su da amsa. Aljebra tana nuna wannan da magana ta ƙarya, kamar 0 = 5. Wannan ba kuskure ba ne a lissafi. Daidaiton yana nuna cewa babu lamba guda ɗaya da za ta dace da su duka biyun. Kada ka tilasta samun ƙimar x a wajen.",
        "Daidaito biyu na layi ɗaya suna da amsoshi marasa iyaka. Idan ka ninka x + y = 4 da 2, za ka sami 2x + 2y = 8. Wannan alaka ɗaya ce. Kawar da lamba a nan zai ba da 0 = 0, wanda gaskiya ne ga kowane wuri. Amsar ita ce layin gaba ɗaya, ba lamba guda ba. Gano wannan halin yana hana ɗalibi ƙirƙiro amsar da ba ta dace ba.",
        "A matsalar da ta shafi rayuwa, yawan amsoshi yana da ma'ana. Haɗuwa ɗaya yana nufin wurin da aka daidaita kuɗin shiga da na kashe. Rashin haɗuwa yana nufin samfurin kuɗin kashewa guda biyu ba za su taɓa haɗuwa ba. Amsoshi marasa iyaka suna nufin kwatancin biyu iri ɗaya ne. Ka koma ka fassara aljebran zuwa ga yanayin da kake ciki. Amsar \"babu amsa\" tana iya zama kamar gazawa alhali ita ce amsar da ta dace."
      ],
      "taught": {
        "paragraphs": [
          "Layi biyu masu daidaiton gangara guda amma masu yankewa daban-daban ba sa haɗuwa ko kaɗan, don haka ma'auratan ba su da amsa. Kawar da wani abu (elimination) yana nuna wannan a matsayin ƙarya ta gaskiya kamar 0 = 5, wanda ba kuskuren lissafi ba ne: daidaiton yana cewa babu ma'auratan da suka dace da su biyun. Kada ku tilasta wani ƙima ga x a wannan lokacin.",
          "Daidaito biyu masu daidaituwa don layi guda suna da amsoshi marasa iyaka: ninka x + y = 4 da 2 yana ba da 2x + 2y = 8, dangantaka guda, kuma kawar da ita tana ba da 0 = 0, gaskiya ne ga kowane wuri a kan layin. A cikin mahallin, ketare guda ɗaya shine maki ɗaya na samun daidaito, babu wani ketare yana nufin samfuran farashi guda biyu ba sa haɗuwa, kuma marasa iyaka suna nufin bayanin biyu iri ɗaya ne."
        ],
        "keyTerms": [
          "layi masu tafiya tare da rashin haɗuwa",
          "amsoshi marasa iyaka",
          "masu haɗuwa guda"
        ],
        "question": "Me ke faruwa lokacin da kuka magance x + y = 4 da 2x + 2y = 8?",
        "choices": [
          {
            "text": "Amsoshi marasa iyaka domin daidaiton suna bayyana layin guda ɗaya.",
            "correct": true,
            "why": "Raba 2x + 2y = 8 da 2 yana ba da x + y = 4, don haka kowane wuri a kan wannan layin yana cika daidaito biyun."
          },
          {
            "text": "Babu amsa domin layin suna tafiya tare ne ba tare da haɗuwa ba.",
            "correct": false,
            "why": "Daidaiton suna daidaita suke, ba masu tafiya tare ba. Ninka x + y = 4 da 2 yana ba da daidai 2x + 2y = 8."
          },
          {
            "text": "Amsa guda ɗaya (0, 4).",
            "correct": false,
            "why": "(0, 4) yana aiki, amma kowane wuri a kan x + y = 4 yana aiki ma, don haka akwai amsoshi marasa iyaka."
          },
          {
            "text": "Amsa guda ɗaya (1, 3).",
            "correct": false,
            "why": "(1, 3) yana aiki, amma ba shi kadai bane. Daidaito biyun suna bayyana layin guda ɗaya, don haka kowane wuri yana aiki."
          }
        ],
        "why": "Lambar da ke biyu kawai ita ce ta farko da aka ninka da 2, don haka kawar da ita tana ba da 0 = 0 kuma kowane wuri a kan layin amsa ce.",
        "rule": "Layi masu tafiya tare ba sa ba da amsa, layi guda sau biyu yana ba da amsoshi marasa iyaka, kuma layin da suka ketare sau ɗaya suna ba da amsa guda ɗaya daidai.",
        "formula": {
          "notation": "layi masu tafiya tare, yankewa daban-daban → babu amsa; kawarwa tana ba da 0 = 5 (ƙarya)\nx + y = 4 da 2x + 2y = 8 → kawarwa tana ba da 0 = 0 (gaskiya koyaushe) → ma'aurata marasa iyaka\nma'auratan da ke ketare 2x + 3y = 12 da 4x − 3y = 6 → ma'aurata guda ɗaya (3, 2)",
          "meaning": "Sakamakon kawarwa yana gaya wa yadda amsoshi suka kai: daidaiton ƙarya yana nufin babu, asali yana nufin marasa iyaka, kuma ƙimar da aka tsayar don wanda ba a sani ba yana nufin ma'aurata guda ɗaya.",
          "example": "Saboda 2(x + y = 4) shine 2x + 2y = 8, daidaito na biyu baya ƙara wani sabon sharadi. Kowane wuri a kan x + y = 4 amsa ce."
        },
        "quickGo": {
          "prompt": "Menene adadin amsoshi da y = 2x + 1 da y = 2x + 4 suke da su?",
          "choices": [
            {
              "text": "Babu, domin layin suna tafiya tare ne.",
              "correct": true,
              "why": "Layin biyun suna da gangara 2 amma yankewa daban-daban, don haka ba sa haɗuwa ko kaɗan kuma babu amsa."
            },
            {
              "text": "Guda ɗaya, domin sun ketare.",
              "correct": false,
              "why": "Gangara daidai tana sa layin su tafi tare, don haka ba sa ketarewa ko kaɗan. Babu amsa."
            },
            {
              "text": "Marasa iyaka, domin gangaren sun yi daidai.",
              "correct": false,
              "why": "Da'irar da ke daidaita kawai tana sa layin su tafi tare. Yankewarsu daban-daban yana nufin ba sa haɗuwa."
            },
            {
              "text": "Biyu, domin su ne layuka madaidaita.",
              "correct": false,
              "why": "Layuka madaidaita guda biyu suna haɗuwa sau ɗaya a mafi yawa; waɗannan suna tafiya tare kuma ba sa haɗuwa, don haka babu amsa."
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
      "body": "x, y lambobi ne da ba a sani ba, babu nauni. Ƙara 2x + 3y = 12 da 4x − 3y = 6 ya kawar da y, ya ba 6x = 18, don haka x = 3, y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   tarawa: 6x = 18   ·   x = 3, y = 2",
      "caption": "ɓangarorin y su ne +3y da −3y, don haka sun soke juna. Sabon daidaiton ya ba da x, kuma maye gurbin y ya ba da y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x da y su ne wuraren daidaitawa, babu nauni. Jadawalin ya nuna kowane daidaito a matsayin layi; x + y = 10 da x − y = 4 sun haɗu a (7, 3), inda duk daidaiton biyu suke gaskiya.",
      "notation": "x + y = 10 da x − y = 4   ·   mahadar (7, 3)",
      "caption": "Wurin (7, 3) yana kan layukan biyu. Dubawa: 7 + 3 = 10 da 7 − 3 = 4. Layuka masu tafiya tare ba sa haɗuwa. Layuka iri ɗaya suna haɗuwa a kowane wurin da suke ciki."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y lambobi ne da ba a sani ba, babu nauni. Maye gurbin y = 2x + 1 cikin 3x + 2y = 16 ya ba da 7x + 2 = 16, don haka x = 2, y = 5.",
      "notation": "y = 2x + 1 a cikin 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "Baka tana haɗa 2x + 1 tare yayin da aka maye gurbinsa. Faɗaɗa shi da farko yana ba da daidaito ɗaya cikin x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C da D su ne adadi, babu nauni. Idan A = B da C = D, to A + C = B + D: ƙara adadi daidai ga adadi daidai yana sa daidaiton ya ci gaba da zama gaskiya.",
      "notation": "idan A = B da C = D, to A + C = B + D",
      "caption": "Wannan shi ne ma'aunin da ake amfani da shi a daidaito ɗaya. Ana ƙara adadi daidai ga adadi daidai, don haka sakamakon yana nan gaskiya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Warware daidaiton layi na lokaci guda 2x + 3y = 12 da 4x − 3y = 6.",
      "steps": [
        {
          "move": "Haɗa daidaiton biyun. 2x + 4x = 6x, kuma 3y + (−3y) = 0. ɓangarorin dama sun ba da 12 + 6 = 18. Don haka 6x = 18.",
          "why": "Adadin y daidai suke kuma suna gaba da juna. Tarawa yana sa ɓangarorin y su soke juna kuma ya bar daidaito ɗaya cikin x."
        },
        {
          "move": "Raba da 6: x = 3.",
          "why": "Sabon daidaiton x kawai yake ɗauke da shi. Rabawa da lambar da ke ninka shi yana ba da x."
        },
        {
          "move": "Maye gurbin x = 3 a cikin 2x + 3y = 12. 6 + 3y = 12, don haka 3y = 6 kuma y = 2.",
          "why": "Da zarar an san lamba ɗaya da ba a sani ba, kowane daidaito yana zama daidaito mai mai canji ɗaya."
        },
        {
          "move": "Duba (3, 2) a cikin duka biyun: 2 × 3 + 3 × 2 = 12 da 4 × 3 − 3 × 2 = 6.",
          "why": "Wajibi ne bayani ya gamsar da daidaito na asali guda biyu, ba wanda aka yi amfani da shi wajen maye gurbi ba kaɗai."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Warware y = 2x + 1 da 3x + 2y = 16 ta hanyar maye gurbin.",
      "steps": [
        {
          "move": "Sauya y a cikin 3x + 2y = 16 da 2x + 1. Wannan yana ba da 3x + 2(2x + 1) = 16.",
          "why": "Daidaiton farko yana nuna y dangane da x. Wannan yana barin lamba ɗaya da ba a sani ba a na biyu."
        },
        {
          "move": "Faɗaɗa baka. 3x + 4x + 2 = 16, don haka 7x + 2 = 16.",
          "why": "Kowane ɓangare a cikin baka ana ninka shi da 2. Cire +2 yana canza daidaiton."
        },
        {
          "move": "Debe 2 kuma raba da 7: 7x = 14, don haka x = 2. Sannan y = 2 × 2 + 1 = 5.",
          "why": "Daidaito mai mai canji ɗaya yana ba da x. Bayanin y sannan yana ba da darajarsa."
        },
        {
          "move": "Duba (2, 5) a cikin 3x + 2y = 16: 6 + 10 = 16.",
          "why": "An yi amfani da daidaito na biyu don maye gurbin. Duba shi yana gano kuskuren baka."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Wani gidan wasan kwaikwayo yana sayar da tikiti 40. Tikitin manya kudin su £9 kuma tikitin yara kudin su £5. Jimlar kudin da aka samu shine £260. Nemo adadin tikitin manya da yara.",
      "steps": [
        {
          "move": "Bari a ya zama tikitin manya kuma c tikitin yara. Rubuta a + c = 40 da 9a + 5c = 260.",
          "why": "Daidaito ɗaya yana ƙidayar tikiti. Ɗayan kuma yana ƙidayar kudi. Su gaskiya ne masu zaman kansu game da adadi biyu iri ɗaya."
        },
        {
          "move": "Ninka daidaiton farko da 5: 5a + 5c = 200. Debe shi daga daidaiton kudi: 4a = 60.",
          "why": "Adadin c daidai suke kuma yana ba da damar debewa ya kawar da c. Abin da ya rage shi ne bambancin kudin kowane tikitin babba."
        },
        {
          "move": "Raba da 4: a = 15. Sannan c = 40 − 15 = 25.",
          "why": "An fara gano adadin manya. Daidaiton ƙidayar tikiti sannan yana ba da tikitin yara."
        },
        {
          "move": "Duba kudin: 15 × 9 + 25 × 5. Wannan shine 135 + 125 = 260.",
          "why": "Jimlar tana tabbatar da cewa an yi amfani da ƙidayar da farashin daidai."
        }
      ],
      "answer": "15 tikitin manya da 25 tikitin yara"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tarawa da daidaiton koyaushe yana kawar da lamba ɗaya da ba a sani ba.",
      "whyItFails": "Tarawa yana kawar da lamba da ba a sani ba ne kawai idan lambobin da ke ninka su daidai suke kuma suna gaba da juna. Ɗauki 2x + 3y = 12 da 4x + 3y = 18. Tarawa yana ba da 6x + 6y = 30, wanda har yanzu yake ɗauke da lambobi biyu da ba a sani ba. Debewa zai kawar da y, domin lambobin da ke ninka su daidai suke kuma suna da alama iri ɗaya. Zaɓi aikin daga lambobin da ke ninka su.",
      "correction": "Kwatanta lambobin da ke ninka lamba ɗaya da ba a sani ba. Alamomi mabanbanta suna nufin tarawa. Alamomi iri ɗaya suna nufin debe. Idan babu ɗaya, ninka su da farko don su zama daidai.",
      "contrast": {
        "wrong": "koyaushe a haɗa daidaiton don kawar da mai canji",
        "right": "haɗa lokacin da lambobin da ke ninka su suka bambanta, debe lokacin da suke daidai; in ba haka ba a daidaita su da farko"
      }
    },
    {
      "id": "m2",
      "belief": "Da zarar an gano x, kowane y zai yi.",
      "whyItFails": "Amsar biyu suke, kuma wajibi ne darajoji biyun su dace da daidaiton biyun. Sa x = 3 a cikin 2x + 3y = 12. Sannan 6 + 3y = 12, don haka wajibi ne y ya zama 2. Zaɓar y = 0 yana ba da 6, ba 12 ba. Biyu bayani ne kawai idan darajoji biyun daidai suke.",
      "correction": "Sa darajar da aka sani a daidaito na asali. Nemo ɗayan lamba da ba a sani ba. Sannan duba biyun a ɗayan daidaiton.",
      "contrast": {
        "wrong": "x = 3, don haka kowane y yana yi",
        "right": "x = 3 yana sa y = 2 a 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Daidaito biyu koyaushe suna da bayani ɗaya tak.",
      "whyItFails": "Layuka biyu za su iya tafiya tare. Sannan ba sa haɗuwa kuma babu bayani. Haka kuma za su iya zama layi iri ɗaya. Sannan kowane wurin da suke ciki bayani ne. x + y = 4 da 2x + 2y = 8 alaƙa ce ɗaya. Don haka akwai bayani da yawa marasa adadi. Ƙidayar tana kan daidaiton biyun.",
      "correction": "Kwatanta gangara da yankewa, ko karanta sakamakon kawarwa. Magana ta ƙarya tana nufin babu. Magana ta gaskiya koyaushe tana nufin akwai da yawa marasa adadi.",
      "contrast": {
        "wrong": "kowane biyun daidaiton layi yana da bayani ɗaya",
        "right": "layuka masu tafiya tare ba sa ba da bayani, layuka iri ɗaya suna ba da da yawa marasa adadi, kuma layuka masu ketare juna suna ba da ɗaya"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Warware x + y = 10 da x − y = 4.",
      "hint": "Tarawa daidaiton. ɓangarorin y suna gaba da juna, don haka sun soke juna. Sannan maye gurbin darajar x a kowane daidaito.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Tarawa yana ba da 2x = 14, don haka x = 7. Maye gurbi yana ba da y = 3. Biyu ɗin sun gamsar da daidaiton biyun.",
        "incorrect": "Tarawa yana kawar da y domin +y da −y suna soke juna. 2x = 14, don haka x = 7. Sannan 7 + y = 10 yana ba da y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Warware 3x + y = 11 da y = x + 3.",
      "hint": "Maye gurbin y da x + 3 a daidaiton farko. Faɗaɗa da hankali, sannan nemo x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "Maye gurbin yana ba da 3x + x + 3 = 11, don haka 4x = 8 kuma x = 2. Sannan y = 2 + 3 = 5. 6 + 5 = 11 yana tabbatar da daidaiton farko.",
        "incorrect": "Sauya y da duk maganar x + 3. 3x + (x + 3) = 11, don haka 4x + 3 = 11 kuma x = 2. Sannan y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Warware 2x + 3y = 16 da x + y = 6.",
      "hint": "Ninka daidaiton na biyu da 2 don lambobin da ke ninka x su zama daidai. Sannan debe.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Ninka x + y = 6 da 2 yana ba da 2x + 2y = 12. Debe shi daga 2x + 3y = 16 yana barin y = 4. Sannan x + 4 = 6, don haka x = 2. Dubawa: 4 + 12 = 16.",
        "incorrect": "Daidaita duk daidaiton na biyu: 2x + 2y = 12. Debe shi daga 2x + 3y = 16 yana ba da y = 4, sannan x = 2. Biyu ɗin shi ne (2, 4), ba (4, 2) ba."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Magance x + y = 12 da x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Ƙara daidaiton don cire y kuma a samu 2x = 14.",
        "A maye gurbin x = 7 don a samu y = 5 a kuma gwada duka daidaiton biyun."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi da yake magance 2x + 3y = 12 da 4x + 3y = 18 ya ƙara daidaiton ya samu 6x + 6y = 30. Yi bayani dalilin da ya sa ƙara bai taimaka ba. Faɗi wane aiki ne zai cire y. Magance daidaiton biyun.",
      "modelAnswer": "Ƙara bai cire y ba saboda duka daidaiton suna da +3y, don haka ɓangarorin y sun zama +6y maimakon su soke juna. Debe daidaito na farko daga na biyu zai cire y saboda 3y − 3y = 0. Wannan yana ba da 2x = 6, don haka x = 3. Maye gurbin cikin 2x + 3y = 12 yana ba da 6 + 3y = 12, don haka y = 2. Maganin shi ne x = 3, y = 2, kuma yana daidaita duka biyun. Ƙara shi ne aikin da ya dace ne kawai idan ɓangarorin mai canji da aka zaɓa su ne akasi ga juna.",
      "marking": [
        "Yayi bayanin cewa ƙara ɓangarori masu alama ɗaya yana samar da 6y maimakon cire y.",
        "Ya zaɓi debe kuma ya samu 2x = 6, don haka x = 3.",
        "Ya maye gurbin don samun y = 2 kuma ya gwada duka daidaiton biyun."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Magance y = x + 2 da 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Ya maye gurbin y da x + 2 don samun 3x + 2 = 11.",
        "Ya warware x = 3 kuma ya sami y = 5, yana gwada biyun."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Layin y = x + 2 da y = 2x − 1 suna haɗuwa a wurin (3, 5). Yi bayani me haɗuwar take wakilta. Gwada cewa (3, 5) yana gamsar da duka daidaiton biyun. Yi bayani dalilin da ya sa layin da ba su daidaita ba suke da haɗuwa guda ɗaya kacal.",
      "modelAnswer": "Haɗuwar ita ce lambobi biyu da suke gamsar da duka daidaiton biyun a lokaci guda: x = 3 da y = 5 su ne maganin daidaiton biyun. Gwaji: 3 + 2 = 5 a daidaito na farko, kuma 2 × 3 − 1 = 5 a na biyu. Layin suna da gangara daban-daban, 1 da 2, don haka ba sa tafiya tare (parallel) kuma dole su haɗu sau ɗaya kacal; bayan sun haɗu nisan da ke tsakaninsu yana ƙaruwa kuma ba za su ƙara haɗuwa ba.",
      "marking": [
        "Yayi bayanin cewa haɗuwar ita ce maganin daidaiton biyun, ba wuri ɗaya kawai a kan layi ba.",
        "Ya maye gurbin (3, 5) cikin duka daidaiton biyun kuma ya nuna 5 = 5 a kowane.",
        "Yayi bayanin cewa gangara daban-daban tana nufin layin ba sa tafiya tare, kuma za su haɗu sau ɗaya kacal."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Wani wurin shakatawa yana sayar da ziyara 120 a wata. Ziyara ta babba tana kudin £6 kuma ta yaro £3.50. Jimlar kudin shiga ita ce £570. Nemo adadin ziyarar manya da na yara. Sannan yi bayani me maganin zai nuna idan jimlar kudin shiga ta kasance £600 maimakon haka, kuma magance wannan idan yana da mafita.",
      "whyItTransfers": "Ɗalibi dole ya kafa daidaiton adadi da daidaiton kuɗi, ya zaɓi wanda zai ninka don cire mai canji guda ɗaya, kuma ya fassara sakamakon. Jimla ta biyu tana canza ɓangaren dama na daidaiton kuɗi, don haka ɗalibi dole ya magance sabon biyu kuma ya gwada shi, maimakon amfani da amsar farko. Aikin kuma yana tambaya ko sabon biyun zai yiwu a zahiri, wanda yake haɗa aljebra da mahallin.",
      "answer": "Bari a ya zama ziyarar manya kuma c ta yara. To a + c = 120 da 6a + 3.5c = 570. Ninka daidaito na farko da 3.5: 3.5a + 3.5c = 420. Debe daga daidaiton kuɗi: 2.5a = 150, don haka a = 60. To c = 60. Gwaji: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Domin £600, 6a + 3.5c = 600 tare da a + c = 120 yana ba da 2.5a = 180, don haka a = 72 da c = 48. Duka adadin lambobi ne cikakku kuma ba ƙasa da sifili ba, don haka yanayin £600 yana yiwuwa; ƙarin £30 yana zuwa ne daga maye gurbin ziyarar yara 12 da ziyarar manya 12, kowannensu ya fi daraja da £2.50.",
      "marking": [
        "Ya rubuta duka daidaiton biyun kuma ya daidaita adadin daidai.",
        "Ya cire mai canji guda ɗaya don samun ziyara 60 na manya da 60 na yara don £570.",
        "Ya maimaita hanyar don £600 kuma ya samu 72 na manya da 48 na yara.",
        "Ya gwada jimlar kuma ya yi bayanin canjin a matsayin maye gurbin ziyarar yara da ta manya."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Magance x + y = 9 da x − y = 3.",
      "answer": "x = 6, y = 3, saboda ƙara su yana ba da 2x = 12 kuma maye gurbin yana ba da y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Me ya sa layin da suke tafiya tare (parallel) ba su da mafita ta haɗin kai?",
      "answer": "Mafita ita ce wuri guda da ke kan duka layin biyun. Layin da suke tafiya tare ba sa taɓa haɗuwa, don haka babu wani wuri da ke kan duka biyun, kuma daidaiton ba su da lambobi da suke gamsar da su tare.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Magance 2x + y = 10 da y = x + 1.",
      "answer": "Maye gurbin y da x + 1: 2x + x + 1 = 10, don haka 3x = 9, x = 3 da y = 4. Gwaji: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya yin bayani me ya sa daidaiton layi guda tare da masu canji guda biyu ba ya bayar da mafita guda ɗaya kacal?",
    "Za ka iya magance daidaiton haɗin kai ta hanyar cirewa, da ninka daidaito idan ana bukata?",
    "Za ka iya magance daidaiton haɗin kai ta hanyar maye gurbin y da maganar aljebra?",
    "Za ka iya fassara mafita a matsayin haɗuwar layi biyu?",
    "Za ka iya bambance mafita guda daga rashin mafita ko mafita marar iyaka kuma ka gwada lambobin a duka daidaiton biyun?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Daidaiton biyun ana karanta su a matsayin jimla daban-daban tare da ambaton ayyukansu, kuma mafitar ana karanta ta a matsayin lambobi biyu maimakon jerin wurare."
    },
    {
      "need": "dyslexia",
      "alternative": "Cirewa an tsara shi layi ɗaya a kowane aiki, tare da sunan aikin a tsakanin daidaiton, don haka ana ganin soke-soken ba tare da rikicewa da jerin lambobi masu yawa ba."
    },
    {
      "need": "colour-vision",
      "alternative": "Layin biyun a cikin zane ana bambance su da daidaitonsu da alamominsu har ma da salo na gani, kuma wurin haɗuwar yana da suna a cikin bayanin da ke ƙarƙashin hoton."
    },
    {
      "need": "motor",
      "alternative": "Duka lambobin ana buga su da hannu; babu buƙatar ja da bera ko danna wurin haɗuwa."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta don OpenMind.",
      "reproduction": "none",
      "note": "Duk bayanan koyarwa, misalai, aikace-aikace, ƙima da aikin sauya wuri na wurin shakatawa asali ne na OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakokin bisa ga abubuwan da aka buga na lissafin GCSE.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tawagar tsarin karatu na OpenMind",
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

export const HAUSA_TITLE = "Daidaiton layi masu alaƙa";
