import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, aljebra: daidaiton lokaci ɗaya mai daidaiton layi ɗaya da daidaiton murabba'i ɗaya; haɗuwar layi da lanƙwasa",
    "level": "Matakin Maɓalli na 4 zuwa GCSE Higher",
    "note": "An ambaci iyakar abin da aka yi nazari dangane da abin da aka buga na GCSE a fannin lissafi. Duk bayani, misalai, atisaye, tantancewa da kuma canjin ilimi na daidaita kuɗi (break-even) na asali ne. Ba a sake buga wani bayani na ƙayyadaddun ka'idoji, littafin karatu ko rubutun jarrabawa ba."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Warware daidaiton layi da na murabba'i guda biyu ta hanyar saka maganganun layi a cikin na murabba'i, sannan a samar da daidaiton murabba'i mai canji ɗaya.",
      "evidence": "Ɗalibin ya juya y = x + 3 da y = x² + 1 zuwa x + 3 = x² + 1, ya sake tsara su zuwa x² − x − 2 = 0, ya saka shi a cikin baka sannan ya sami dukkan ƙimar x biyun."
    },
    {
      "statement": "Juya kowace ƙimar x zuwa maki (x, y) ta hanyar saka ta a cikin layin, sannan a duba dukkan maki biyun a cikin daidaiton asali biyu.",
      "evidence": "Ɗalibin ya ba da (2, 5) da (−1, 2) don wannan haɗin, ya saka kowane maki a cikin daidaiton biyu, kuma ba ya tsayawa a x = 2 da x = −1."
    },
    {
      "statement": "Yi amfani da mai rarrabewa ko jadawali don bambance haɗuwa biyu, haɗuwa ɗaya ta taɓawa, da kuma rashin haɗuwa na gaske.",
      "evidence": "Ɗalibin ya bayyana cewa mai rarrabewa mai kyau yana ba da maki biyu, sifili yana ba da maki ɗaya da aka maimaita, kuma mai rarrabewa mara kyau ba ya ba da wani maki na gaske."
    },
    {
      "statement": "Guje wa rasa tushen lissafi lokacin da daidaiton da aka saka yana da abin ninkawa gama gari, kuma guje wa haɗa ƙimar x da kuskuren ƙimar y.",
      "evidence": "Ɗalibin ya saka x² − x = 0 a cikin baka a matsayin x(x − 1) = 0 maimakon ya raba da x, kuma yana haɗa kowace x da y da ke cikin wannan layin."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Warware x² − 5x + 6 = 0 ta hanyar saka a cikin baka.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), don haka x = 2 ko x = 3. Samfurin yana zama sifili idan ɗaya daga cikin abubuwan da aka ninka ya zama sifili.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Warware daidaiton lokaci ɗaya y = x + 3 da y = 2x − 1.",
        "answer": "Dukkan maganganun biyu daidai suke da y, don haka x + 3 = 2x − 1. Sa'an nan 4 = x, kuma y = 7. Amsar ita ce (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "Menene mai rarrabewa b² − 4ac yake gaya maka game da daidaiton murabba'i?",
        "answer": "Yana gaya maka adadin tushen gaske da suke akwai: mai kyau yana ba da biyu, sifili yana ba da tushe ɗaya da aka maimaita, kuma mara kyau ba ya ba da tushen gaske.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Wani gangare madaidaici shi ne y = x + 3, wani gangare mai lanƙwasa kuma shi ne y = x² + 1. A ina jadawalin biyu suka haɗu?",
    "why": "Layi da jadawalin murabba'i suna haɗuwa a mafi yawan sau biyu. Saka layin a cikin daidaiton murabba'i yana ba da daidaiton murabba'i a cikin x wanda mai rarrabewarsa da tushensa ke yanke hukunci ko akwai maki biyu, maki ɗaya na taɓawa, ko babu ɗaya."
  },
  "explanation": [
    {
      "heading": "Sauyawa tana mayar da daidaiton murabba'i guda biyu su zama ɗaya",
      "paragraphs": [
        "A sake tsara layin, domin ba shi da ɓangaren da yake murabba'i. Idan layin shi ne y = x + 3, a saka x + 3 a madadin y. Sannan x + 3 = x² + 1. y ya tafi. Abin da ya rage shi ne daidaiton murabba'i cikin x.",
        "A tattara kowane ɓangare a gefe guda kafin ka warware. x + 3 = x² + 1 zai zama x² − x − 2 = 0. Dole daidaiton murabba'i ya kasance daidai da sifili kafin ka saka shi a cikin baka. A debe x da 3 daga ɓangarorin biyu. Kowane ɓangare yana canzawa, ba na farko kawai ba.",
        "Saka shi a cikin baka yana ba da (x − 2)(x + 1) = 0. Don haka x = 2 ko x = −1. Waɗannan su ne wuraren daidaitawa (x, y) na wuraren da layukan suka haɗu. Ba su ne amsar ƙarshe ba. Wuri a kan zane yana da wuraren daidaitawa (x, y) guda biyu."
      ],
      "taught": {
        "paragraphs": [
          "Yi gyara a kan layin, domin ba shi da wani ɓangare mai murabba'i, sannan ka maye gurbin y a cikin daidaiton murabba'i. Misali, don y = x + 3 da y = x² + 1, maye gurbin y yana ba da x + 3 = x² + 1, ta yadda y ta tafi kuma wani daidaito guda ɗaya a cikin x ya rage. Tarawa kowane ɓangare a gefe guda kafin a warware: cire x da 3 daga bangarorin biyu yana ba da x² − x − 2 = 0.",
          "Saka a cikin baka yana ba da (x − 2)(x + 1) = 0, don haka tushen sun kasance x = 2 ko x = −1. Wadannan tushen sune lambobin wuraren daidaitawa na x (x-coordinates) na mahadar, ba amsa ta ƙarshe ba, domin wani wuri a kan zane yana da lambobin wuraren daidaitawa guda biyu."
        ],
        "keyTerms": [
          "maye gurbin",
          "murabba'i",
          "tushen"
        ],
        "question": "Menene lambobin wuraren daidaitawa na x (x-coordinates) na mahadar y = x + 3 da y = x² + 1?",
        "choices": [
          {
            "text": "x = 2 ko x = −1",
            "correct": true,
            "why": "Maye gurbin yana ba da x² − x − 2 = 0, wanda yake zama (x − 2)(x + 1) = 0, don haka x = 2 ko x = −1."
          },
          {
            "text": "x = −2 ko x = 1",
            "correct": false,
            "why": "Waɗannan suna da alamun da ba daidai ba ne: (x − 2)(x + 1) yana ba da x = 2 da x = −1, ba −2 da 1 ba."
          },
          {
            "text": "x = 2 ko x = 1",
            "correct": false,
            "why": "Bincika x = 1 a cikin x² − x − 2: 1 − 1 − 2 = −2, ba 0 ba. Tushen na biyu shine x = −1."
          },
          {
            "text": "x = 3 ko x = 1",
            "correct": false,
            "why": "3 da 1 sune lambobin da ke ninka mai canji (coefficients) daga daidaiton, ba tushen ba. Warware x² − x − 2 = 0 yana ba da x = 2 ko x = −1."
          }
        ],
        "why": "Maye gurbin x + 3 don y yana ba da x² − x − 2 = 0, wanda ke zama (x − 2)(x + 1) = 0.",
        "rule": "Maye gurbin maganar aljebra ta layi a cikin daidaiton murabba'i, tara kowane ɓangare a gefe guda, sannan ka warware daidaiton murabba'i da ya fitar don x.",
        "formula": {
          "notation": "y = x + 3 da y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 ko x = −1",
          "meaning": "Maganganun biyu sun yi daidai da y, don haka sun yi daidai da juna. Dole ne daidaiton murabba'i ya zama sifili kafin a saka a cikin baka, don haka matsar da kowane ɓangare zuwa gefe guda.",
          "example": "A cikin x² − x − 2 = 0, cire x da 3 daga bangarorin biyu yana sauya kowane ɓangare. Tushen biyu sune kawai lambobin wuraren daidaitawa na x (x-coordinates) na mahadar, ba wuraren ba."
        },
        "quickGo": {
          "prompt": "Wanne daidaiton murabba'i ya fito daga y = x + 6 da y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Sanya x + 6 = x² da tara su a gefe guda yana ba da x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Wannan yana matsar da x zuwa gefen da bai dace ba. x + 6 = x² yana zama x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Cire 6 daga bangarorin biyu yana ba da −6, ba +6 ba. Daidaiton shine x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Wannan yana cire ɓangaren −x. Sanya x + 6 = x² yana ba da x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kowane x yana zama wani wuri a kan layin",
      "paragraphs": [
        "Saka kowane x a cikin sauƙaƙaƙen daidaito, wato layin. Don x = 2, y = 2 + 3 = 5. Wannan yana bada (2, 5). Don x = −1, y = −1 + 3 = 2. Wannan yana bada (−1, 2).",
        "Haɗa kowane ƙima da nasa x. (2, 5) yana amfani da tushen x = 2. Ba (2, 2) ko (−1, 5) bane. Rubuta x = 2 → y = 5 da x = −1 → y = 2. Wannan yana riƙe kowane ma'aurata tare.",
        "Tabbatar da kowane wuri a cikin daidaitojen asali biyu. Don (2, 5): 5 = 2 + 3 da 5 = 2² + 1 = 5. Don (−1, 2): 2 = −1 + 3 da 2 = (−1)² + 1 = 2. Tabbatarwa tana kamawa kuskuren alama ko tushen da ya ɓace. Wuri a kan layi kaɗai ba mahadar giciye ba ne."
      ],
      "taught": {
        "paragraphs": [
          "Sauya kowane kima na x a cikin daidaiton da ya fi sauƙi, wato layin, domin samun wuraren daidaitawa na kowane mahadar. Don x = 2, y = 2 + 3 = 5 yana ba da (2, 5); don x = −1, y = −1 + 3 = 2 yana ba da (−1, 2). A ajiye kowane x tare da y dinsa: (2, 5) yana amfani da tushe x = 2, kuma ba (2, 2) ko (−1, 5) ba ne.",
          "A duba kowane ɗigo a cikin duka daidaiton asali. Don (2, 5): 5 = 2 + 3 da 5 = 2² + 1; don (−1, 2): 2 = −1 + 3 da 2 = (−1)² + 1. Dubawa yana gano kuskuren alama ko ɓataccen tushe, saboda ɗigo a kan layi kawai ba ya nufin wurin ketarewa."
        ],
        "keyTerms": [
          "wuraren daidaitawa",
          "mahadar",
          "sauya"
        ],
        "question": "Nemo wuraren mahadar guda biyu na y = x + 3 da y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) da (−1, 2)",
            "correct": true,
            "why": "Tushen x = 2 da x = −1 suna ba da y = 5 da y = 2 ta hanyar y = x + 3, don haka wuraren su ne (2, 5) da (−1, 2)."
          },
          {
            "text": "(2, 2) da (−1, 5)",
            "correct": false,
            "why": "An haɗa kimar y tare da x mara kyau. y = x + 3 yana ba da 5 don x = 2 da 2 don x = −1."
          },
          {
            "text": "(2, 5) da (1, 2)",
            "correct": false,
            "why": "Tushe na biyu shi ne x = −1, ba 1 ba. Sauya x = −1 a cikin y = x + 3 yana ba da y = 2."
          },
          {
            "text": "(5, 2) da (2, −1)",
            "correct": false,
            "why": "Waɗannan sun canza x da y. Tushen su ne x = 2 da x = −1, suna ba da wuraren (2, 5) da (−1, 2)."
          }
        ],
        "why": "Sauya x = 2 da x = −1 a cikin y = x + 3 don samun y = 5 da y = 2, wanda yake ba da (2, 5) da (−1, 2).",
        "rule": "Don canza kowane tushen x zuwa wurin mahadar, sauya shi a cikin layin don nemo kimar y da ta dace da shi.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\ndubawa (2, 5): 2 + 3 = 5 da 2² + 1 = 5 ✓\ndubawa (−1, 2): −1 + 3 = 2 da (−1)² + 1 = 2 ✓",
          "meaning": "Kowane tushe yana ba da kimar x, kuma layin yana ba da y da ya dace da shi. Ma'auratar tana zama mafita ne kawai idan ta gamsar da duka daidaiton asali guda biyu.",
          "example": "Amfani da layin ya fi sauƙi fiye da sake yin murabba'in kowane tushe. Rubuta x = −1 → y = 2 yana sa haɗin ya zama a bayyane kuma yana guje wa cakuda kimar y."
        },
        "quickGo": {
          "prompt": "Wane ne wuraren mahadar na y = x + 2 da y = x²?",
          "choices": [
            {
              "text": "(2, 4) da (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² yana ba da x² − x − 2 = 0, don haka x = 2 ko x = −1. Layin yana ba da y = 4 da y = 1."
            },
            {
              "text": "(2, 1) da (−1, 4)",
              "correct": false,
              "why": "An haɗa kimar y tare da x mara kyau. x = 2 yana ba da y = 4 kuma x = −1 yana ba da y = 1."
            },
            {
              "text": "(2, 4) da (1, 1)",
              "correct": false,
              "why": "Tushe na biyu shi ne x = −1, ba 1 ba. Wuraren su ne (2, 4) da (−1, 1)."
            },
            {
              "text": "(−2, 0) da (1, 3)",
              "correct": false,
              "why": "Duba a cikin y = x²: (−2)² = 4, ba 0 ba, kuma 1² = 1, ba 3 ba. Babu ɗayan ɗigogin da ke kan parabola."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mai rarrabewa yana bayyana adadin wuraren da layin ya ratsa",
      "paragraphs": [
        "Layi da kuma daidaiton murabba'i kan iya ratsa juna sau biyu, su taɓa juna sau ɗaya, ko kuma su rasa haɗuwa. Bayan maye gurbin, mai rarrabewa wato b² − 4ac yana bayyana yanayin da ake ciki. A cikin x² − x − 2 = 0, mai rarrabewar shi ne (−1)² − 4(1)(−2) = 9. Lambar da ta fi sifili tana nufin akwai tushe guda biyu daban-daban, don haka akwai wuraren ratsawa guda biyu.",
        "Idan mai rarrabewa ya zama sifili, daidaiton murabba'in yana da tushe guda ɗaya da aka maimaita. Layin yana taɓa kurbi a wuri ɗaya kawai. Layin yana zama tangent. Don y = 2x − 3 da y = x² − 4x + 6, za ka sami x² − 6x + 9 = 0. Mai rarrabewa shi ne 36 − 36 = 0. Tushen shi ne x = 3, don haka wurin shi ne (3, 3).",
        "Idan mai rarrabewa lambar da ba ta kai sifili ba ce (negative), babu tushe na gaske. Layin ba ya taɓa haɗuwa da kurbi. Don y = x + 1 da y = x² + 2, za ka sami x² − x + 1 = 0. Mai rarrabewa shi ne 1 − 4 = −3. Layin yana ƙasan parabola kuma akwai tazara. Aljebra da hoto suna nuna daidai."
      ],
      "taught": {
        "paragraphs": [
          "Layi da daidaiton murabba'i na iya haduwa sau biyu, su tabo juna sau ɗaya, ko kuma su rasa juna kwata-kwata. Bayan maye gurbin, mai rarrabewa b² − 4ac yana nuna wanne yanayi ne na gaskiya. Don x² − x − 2 = 0, yana zama (−1)² − 4(1)(−2) = 9, mai kyau, don haka akwai wuraren haduwa guda biyu daban.",
          "Lokacin da mai rarrabewa ya zama sifiri, daidaiton murabba'i yana da tushe guda ɗaya da aka maimaita kuma layin yana zama tangent: y = 2x − 3 da y = x² − 4x + 6 suna ba da x² − 6x + 9 = 0 tare da mai rarrabewa 36 − 36 = 0 da tushe x = 3, wanda ke ba da wurin haduwa ɗaya (3, 3). Lokacin da mai rarrabewa ya zama mara kyau, babu tushe na gaskiya: y = x + 1 da y = x² + 2 suna ba da x² − x + 1 = 0 tare da mai rarrabewa 1 − 4 = −3, don haka layin baya haduwa da parabola."
        ],
        "keyTerms": [
          "mai rarrabewa",
          "tangent",
          "tushe guda ɗaya da aka maimaita"
        ],
        "question": "Wuraren haduwa nawa na gaskiya y = 2x − 3 da y = x² − 4x + 6 suke da su?",
        "choices": [
          {
            "text": "Wurin tabawa (tangent) guda ɗaya.",
            "correct": true,
            "why": "Maye gurbin yana ba da x² − 6x + 9 = 0 tare da mai rarrabewa 36 − 36 = 0, don haka akwai tushe guda ɗaya da aka maimaita da wurin tabawa ɗaya."
          },
          {
            "text": "Wuraren haduwa guda biyu daban.",
            "correct": false,
            "why": "Mai rarrabewa shi ne 36 − 36 = 0, ba mai kyau ba. Wannan yana ba da tushe guda ɗaya da aka maimaita da wurin tabawa guda ɗaya."
          },
          {
            "text": "Babu wuraren haduwa na gaskiya.",
            "correct": false,
            "why": "Mai rarrabewa shi ne 0, wanda ke ba da wurin tabawa guda ɗaya. Babu wuraren haduwa na gaskiya zai bukaci mai rarrabewa mara kyau."
          },
          {
            "text": "Wuraren haduwa marasa adadi.",
            "correct": false,
            "why": "Layi da parabola ba za su iya haduwa a wurare marasa adadi ba; a nan mai rarrabewa shi ne 0, wanda ke ba da wurin haduwa guda ɗaya."
          }
        ],
        "why": "Maye gurbin yana ba da x² − 6x + 9 = 0, wanda mai rarrabewarsa shi ne 36 − 36 = 0, don haka layin yana tabo kurbi (curve) a wurin haduwa guda ɗaya.",
        "rule": "Don daidaiton murabba'i da aka kafa bayan maye gurbi, mai rarrabewa mai kyau yana ba da wuraren haduwa guda biyu, sifiri yana ba da wurin tabawa guda ɗaya, kuma mai rarrabewa mara kyau yana ba da babu komai.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → wurare biyu\nx² − 6x + 9 = 0: 36 − 36 = 0 → wurin tabawa guda ɗaya\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → babu wurin haduwa na gaskiya",
          "meaning": "Mai rarrabewa b² − 4ac yana gaya maka tushe nawa na gaskiya da daidaiton murabba'in da aka maye gurbi yake da shi, saboda haka kuma wuraren haduwa nawa na gaskiya da girif (graphs) suke da su, kafin ka fara warwarewa.",
          "example": "Yanayin tabawa x² − 6x + 9 = (x − 3)² yana da x = 3 a matsayin tushe da aka maimaita. Layin yana ba da y = 2(3) − 3 = 3, don haka wurin haduwa guda ɗaya shi ne (3, 3)."
        },
        "quickGo": {
          "prompt": "Wuraren haduwa nawa na gaskiya y = x da y = x² + 4 suke da su?",
          "choices": [
            {
              "text": "Babu wuraren haduwa na gaskiya.",
              "correct": true,
              "why": "Maye gurbin yana ba da x² − x + 4 = 0 tare da mai rarrabewa 1 − 16 = −15, wanda yake mara kyau, don haka babu tushe na gaskiya."
            },
            {
              "text": "Wurin tabawa (tangent) guda ɗaya.",
              "correct": false,
              "why": "Wurin tabawa yana bukatar mai rarrabewa 0. A nan mai rarrabewa shi ne −15, don haka layin baya haduwa da parabola."
            },
            {
              "text": "Wuraren haduwa guda biyu daban.",
              "correct": false,
              "why": "Mai rarrabewa mara kyau ne, ba mai kyau ba, don haka babu wuraren haduwa na gaskiya."
            },
            {
              "text": "Wuraren haduwa marasa adadi.",
              "correct": false,
              "why": "Layin da parabola kurbi ne daban-daban kuma mai rarrabewa mara kyau ne, don haka babu wuraren haduwa na gaskiya."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kada ka rasa asali ta wajen rarrabawa",
      "paragraphs": [
        "Wasu sauye-sauye suna ba da daidaiton murabba'i ba tare da lambar tsayayye ba. Ga y = x da y = x², kana samun x = x², saboda haka x² − x = 0. Sake sanyawa a cikin baka: x(x − 1) = 0. Don haka x = 0 ko x = 1. Wuraren sune (0, 0) da (1, 1).",
        "Rarraba ɓangarorin biyu da x yana barin x = 1 kawai. Wannan yana share wucewar a (0, 0). Rarrabawa da mai canji yana da aminci ne kawai lokacin da ba zai iya zama sifili ba. Anan x = 0 yana daya daga cikin amsoshin. Matsar da kowane ɓangare zuwa gefe guda kuma ka sanya a cikin baka.",
        "Asalin da aka maimaita ba asali ba ne da aka rasa. (x − 3)² = 0 yana da asali biyu da suka yi daidai, x = 3 da x = 3. Wadancan suna bayyana wuri guda. Kirga asali biyu da kuma tsammanin wurare biyu yana rikita kirga tare da hoto."
      ],
      "taught": {
        "paragraphs": [
          "Wasu maye gurbi suna ba da daidaiton murabba'i marar ɓangaren da ba ya canzawa. Don y = x da y = x², maye gurbin yana ba da x = x², don haka x² − x = 0. Saka a cikin baka yana ba da x(x − 1) = 0, don haka x = 0 ko x = 1, wanda ke ba da wuraren (0, 0) da (1, 1).",
          "Raba ɓangarori biyu na x = x² da x yana barin x = 1 kawai kuma yana share wurin haɗuwa a (0, 0). Raba da mai canji yana da aminci ne kawai idan ba zai iya zama sifili ba, don haka matsa kowane ɓangare zuwa gefe ɗaya sannan ka saka a cikin baka. Saiwa mai maimaitawa ba saiwar da ta ɓace ba ce: (x − 3)² = 0 yana da saiwoyi daidai, x = 3 da x = 3, waɗanda ke bayyana wuri ɗaya."
        ],
        "keyTerms": [
          "saka a cikin baka",
          "saiwa",
          "saiwa mai maimaitawa"
        ],
        "question": "Wurare nawa ne ke warware y = x da y = x²?",
        "choices": [
          {
            "text": "Biyu: (0, 0) da (1, 1).",
            "correct": true,
            "why": "x = x² yana zama x² − x = x(x − 1) = 0, wanda ke ba da x = 0 ko x = 1 da wuraren (0, 0) da (1, 1)."
          },
          {
            "text": "Ɗaya: (1, 1).",
            "correct": false,
            "why": "Wannan yana ɓatar da mafari ta hanyar raba da x. Saka x² − x = x(x − 1) a cikin baka yana kiyaye x = 0 kuma."
          },
          {
            "text": "Ɗaya: (0, 0).",
            "correct": false,
            "why": "(1, 1) ma yana biyan daidaito biyu. Wuraren biyu sune (0, 0) da (1, 1)."
          },
          {
            "text": "Babu ɗaya.",
            "correct": false,
            "why": "Duka (0, 0) da (1, 1) suna biyan y = x da y = x², don haka akwai warwarewa biyu."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 yana ba da x = 0 da x = 1, don haka duka (0, 0) da (1, 1) warwarewa ne.",
        "rule": "Kada ka taɓa raba ɓangarori biyu na daidaito da mai canji wanda zai iya zama sifili; matsa dukkan ɓangarori zuwa gefe ɗaya sannan ka saka a cikin baka don kiyaye kowace saiwa.",
        "formula": {
          "notation": "y = x da y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → saiwa mai maimaitawa x = 3 → wuri ɗaya",
          "meaning": "Saka a cikin baka yana kiyaye kowace saiwa, har da x = 0. Raba da x yana ɗauka x ba sifili ba ne kuma zai iya share ingantaccen wurin haɗuwa.",
          "example": "Raba x = x² da x yana ba da x = 1 kawai, yana ɓatar da (0, 0). Matsa ɓangarori don samun x(x − 1) = 0 yana kiyaye saiwoyi biyu."
        },
        "quickGo": {
          "prompt": "Wuraren haɗuwa nawa ne y = 2x da y = x² suke da su?",
          "choices": [
            {
              "text": "Biyu: (0, 0) da (2, 4).",
              "correct": true,
              "why": "2x = x² yana ba da x² − 2x = x(x − 2) = 0, don haka x = 0 ko x = 2 kuma wuraren sune (0, 0) da (2, 4)."
            },
            {
              "text": "Ɗaya: (2, 4).",
              "correct": false,
              "why": "Wannan yana ɓatar da (0, 0) ta hanyar raba da x. Saka x(x − 2) = 0 a cikin baka yana kiyaye saiwoyi biyu."
            },
            {
              "text": "Ɗaya: (0, 0).",
              "correct": false,
              "why": "(2, 4) ma yana biyan y = 2x da y = x². Akwai wuraren haɗuwa biyu."
            },
            {
              "text": "Babu ɗaya.",
              "correct": false,
              "why": "(0, 0) da (2, 4) duka suna biyan 2x = x², don haka akwai haɗuwa biyu."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Karanta amsar a matsayin bayani game da zane",
      "paragraphs": [
        "Kowace amsa wuri ce da ke kan zane-zane biyu. Wurare biyu na nufin layin ya yanke parabola sau biyu. Wuri gaya na nufin yana taɓawa. Babu wani ainihin wuri na nufin layin ya rasa. Mai rarrabewa yana ba da adadin kafin ka warware.",
        "Layi ba zai iya yanke parabola sau uku ba. Sauyawa yana ba da murabba'i, kuma murabba'i yana da tushe na gaske guda biyu a mafi yawa. Wannan hujja ce daga daidaito, ba daga hoto ba. Har ila yau yana bayyana dalilin da ya sa lanƙasa mafi girma zai iya ba da hayewa fiye da haka.",
        "A cikin tambayar kwaikwayo, wuraren daidaitawa suna buƙatar ma'ana. A ce x shine lokaci kuma y shine tsayi. X mara kyau na iya zama waje da ainihin yanayin. Yi watsi da wannan tushen tare da dalili. Watsi da tushe ba iri ɗaya bane da rasa shi. Aljebra ta same shi, kuma yanayin ya kawar da shi."
      ],
      "taught": {
        "paragraphs": [
          "Kowane maharbi ko wurin haɗuwa shine mafita da ke kan jadawalai biyu. Wurare biyu na nufin layin ya yanke parabola sau biyu, wuri ɗaya na nufin ta taɓa shi gefe ɗaya (tangent), kuma rashin wuri na nufin layin bai haɗu da ita ba. Mai rarrabewa (discriminant) yana gaya maka adadin kafin ka warware. Layi ba zai iya yanke parabola sau uku ba: maye gurbin yana ba da daidaiton murabba'i, kuma daidaiton murabba'i yana da aƙalla tushen gaske biyu.",
          "A cikin tambayar kwaikwayo (modelling), wuraren daidaitawa (coordinates) suna buƙatar ma'ana. Idan x shine lokaci kuma y shine tsayi, x mara kyau (negative) zai iya zama a waje da ainihin lamarin; ku yi watsi da wannan tushen tare da dalili. Watsi da tushe ba iri ɗaya bane da rasa shi: aljebra ta samo shi, kuma mahallin ya soke shi."
        ],
        "keyTerms": [
          "tangent",
          "mai rarrabewa",
          "haɗuwa"
        ],
        "question": "Sau nawa layin madaidaici zai iya haɗuwa da parabola?",
        "choices": [
          {
            "text": "Aƙalla sau biyu.",
            "correct": true,
            "why": "Maye gurbin yana ba da daidaiton murabba'i a cikin x, wanda ke da aƙalla tushen gaske biyu, don haka jadawalai suna haɗuwa aƙalla sau biyu."
          },
          {
            "text": "Sau biyu daidai.",
            "correct": false,
            "why": "Layin zai iya taɓa ta a wuri ɗaya na taɓawa ko ya rasa ta gaba ɗaya. Biyu shine matsakaici, ba alƙawari ba."
          },
          {
            "text": "Aƙalla sau uku.",
            "correct": false,
            "why": "Maye gurbin yana ba da daidaiton murabba'i, ba na kubiki ba. Daidaiton murabba'i yana da aƙalla tushen gaske biyu, don haka taron zai zama aƙalla sau biyu."
          },
          {
            "text": "Sau ɗaya daidai.",
            "correct": false,
            "why": "Layin zai iya yanke parabola a wurare biyu, taɓa a wuri ɗaya, ko rasa ta. Ba koyaushe yake zama sau ɗaya ba."
          }
        ],
        "why": "Saka layin a cikin parabola yana ba da daidaiton murabba'i tare da aƙalla tushen gaske biyu, don haka aƙalla wuraren haɗuwa biyu.",
        "rule": "Layin da parabola suna haɗuwa aƙalla sau biyu, saboda maye gurbin yana ba da daidaiton murabba'i tare da aƙalla tushen gaske biyu; mai rarrabewa (discriminant) yana gaya wanne yanayi ne yake aiki.",
        "formula": {
          "notation": "mai rarrabewa > 0 → tushe gaske guda 2 daban-daban → layi ya yanke karkace sau biyu\nmai rarrabewa = 0 → tushe gaske 1 da aka maimaita → taɓawa (tangent), wuri ɗaya\nmai rarrabewa < 0 → babu tushen gaske → babu ainihin haɗuwa\ndaidaiton murabba'i yana da aƙalla tushen gaske 2 → layi ya haɗu da parabola aƙalla sau biyu",
          "meaning": "Adadin ainihin tushen da aka maye gurbin na daidaiton murabba'i ya yi daidai da adadin ainihin wuraren haɗuwa. Tushen da aka maimaita yana ƙidaya wuri ɗaya, ba biyu ba.",
          "example": "Misalin taɓawa x² − 6x + 9 = 0 yana da tushen da aka maimaita x = 3 da wuri ɗaya kawai (3, 3). A cikin kwaikwayo, an ƙin amincewa da tushen da ke waje da yanayin tare da dalili, ba a manta da shi ba."
        },
        "quickGo": {
          "prompt": "Layin y = 5 ya haɗu da y = x² + 1 a wurare biyu. Tushen gaske nawa ne daidaiton murabba'i da aka maye gurbin yake da shi?",
          "choices": [
            {
              "text": "Tushen gaske guda biyu daban-daban.",
              "correct": true,
              "why": "5 = x² + 1 yana ba da x² − 4 = 0, don haka x = 2 ko x = −2: tushen gaske biyu daban-daban da wurare biyu."
            },
            {
              "text": "Tushen gaske ɗaya da aka maimaita.",
              "correct": false,
              "why": "x² − 4 = 0 yana da tushe daban-daban guda biyu, 2 da −2, ba tushen da aka maimaita ba. Tushen da aka maimaita ɗaya zai zama taɓawa (tangent)."
            },
            {
              "text": "Babu tushen gaske.",
              "correct": false,
              "why": "x² − 4 = 0 yana warwarewa zuwa x = 2 ko x = −2, don haka akwai tushen gaske guda biyu."
            },
            {
              "text": "Tushen gaske uku.",
              "correct": false,
              "why": "Daidaiton da aka maye gurbin x² − 4 = 0 na murabba'i ne, don haka yana da aƙalla tushen gaske biyu."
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
      "body": "x, y su ne wuraren daidaitawa (ba tare da raka'a ba). y = x + 3 da y = x² + 1 suna haɗuwa, don haka x = 2 ko x = −1; murabba'i yana nufin ninka kansa.",
      "notation": "y = x + 3 da y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 ko x = −1",
      "caption": "Layin shi ne y = x + 3 kuma lanƙwasa shi ne y = x² + 1. Tare suna ba da x² − x − 2 = 0. Wuraren su ne (2, 5) da (−1, 2), kuma kowane nau'i yana dacewa da daidaito biyu."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b, c su ne lambobin ninka (ba tare da raka'a ba); mai rarrabewa shi ne b² − 4ac, inda b² yake nufin murabba'in b. Mai rarrabewa mai kyau yana ba da wurare biyu, sifili ɗaya, mara kyau babu.",
      "notation": "b² − 4ac > 0: wurare biyu   ·   b² − 4ac = 0: wuri ɗaya na taɓawa   ·   b² − 4ac < 0: babu wuri na gaske",
      "caption": "Ga y = x + 3 da y = x² + 1 daidaiton da aka sake tsarawa yana da mai rarrabewa 9. Darajar da ta fi sifili tana ba da wurare biyu. Sifili yana ba da wuri ɗaya na taɓawa, kuma daraja mara kyau ba ta ba da wani wuri na gaske ba sam."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x shi ne wuri mai ɓoye, ba tare da raka'a ba. Daidaito sun ce y = x da y = x² sun haɗu, don haka x = 0 ko x = 1; murabba'i yana nufin ninka kansa.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 ko x = 1  →  (0, 0) da (1, 1)",
      "caption": "Ga y = x da y = x² sauyawa yana ba da x² − x = 0. Saka a cikin baka yana ba da x(x − 1) = 0, don haka x = 0 ko x = 1. Wuraren su ne (0, 0) da (1, 1), kuma raba da x yana goge mafari."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x shi ne wuri mai ɓoye, ba tare da raka'a ba. Zane-zane yana nuna cewa saka layi a cikin daidaiton murabba'i yana ba da daidaiton murabba'i a cikin x tare da mafi yawan tushen gaske guda biyu, don haka layi da lankwasar parabola suna haɗuwa aƙalla sau biyu.",
      "notation": "layi a cikin daidaiton digiri na biyu  →  daidaiton digiri na biyu a cikin x  →  aƙalla tushen gaske guda biyu  →  aƙalla wuraren haɗuwa biyu",
      "caption": "Layi a cikin daidaiton murabba'i yana ba da daidaiton murabba'i a cikin x. Yana da aƙalla tushen gaske guda biyu. Don haka layi da lankwasar parabola ba za su iya haɗuwa sau uku ba. Daidaiton yana bayyana iyaka, kuma hoton yana nuna shi kawai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Magance y = x + 3 da y = x² + 1.",
      "steps": [
        {
          "move": "Maye gurbin y da x + 3 a cikin lankwasa: x + 3 = x² + 1.",
          "why": "Maganganu biyu sun yi daidai da y, don haka sun yi daidai da juna. Wannan yana cire y kuma ya bar wuri ɗaya mai ɓoye."
        },
        {
          "move": "Tara kowane ɓangare a gefe ɗaya: x² − x − 2 = 0.",
          "why": "Daidaiton murabba'i dole ne ya yi daidai da sifili kafin ka saka a cikin baka. Cire x da 3 daga bangarorin biyu."
        },
        {
          "move": "Saka a cikin baka: (x − 2)(x + 1) = 0, don haka x = 2 ko x = −1.",
          "why": "Ninkawa yana da sifili ne kawai lokacin da ɓangare ɗaya ya zama sifili. Kowane ɓangare yana ba da yuwuwar x."
        },
        {
          "move": "Sa kowane x a cikin layi. x = 2 yana ba da y = 5. x = −1 yana ba da y = 2.",
          "why": "Haɗuwa wuri ne, ba darajar x ba. Layin yana ba da y dinsa da ƙarancin aiki."
        },
        {
          "move": "Bincika wurare biyu a cikin daidaito biyu: (2, 5) da (−1, 2) dukansu sun dace.",
          "why": "Binciken yana kama kuskuren haɗawa ko kuskuren alama. Daidaito biyu dole ne su riƙe ga kowane wuri."
        }
      ],
      "answer": "(2, 5) da (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Magance y = 2x − 3 da y = x² − 4x + 6. Bayyana dalilin da yasa ake samun haɗuwa ɗaya kawai.",
      "steps": [
        {
          "move": "Maye gurbin y da 2x − 3: 2x − 3 = x² − 4x + 6.",
          "why": "Layin yana cikin tsarin y = ... Yana iya maye gurbin y a cikin lankwasa kai tsaye."
        },
        {
          "move": "Sake tsarawa: x² − 6x + 9 = 0.",
          "why": "Cire 2x kuma ƙara 3 a ɓangarorin biyu. Sa'an nan kuma haɗa irin waɗannan ɓangarori."
        },
        {
          "move": "Saka a cikin baka: (x − 3)² = 0, don haka x = 3 tushe ne mai maimaitawa.",
          "why": "Tushen da aka maimaita yana ƙidaya darajar x sau biyu. Ba ya ba da wurare biyu daban-daban."
        },
        {
          "move": "Layin yana ba da y = 2(3) − 3 = 3, don haka wuri ɗaya tilo shi ne (3, 3).",
          "why": "Mai rarrabewa sifili ne, don haka layin yana taɓa lankwasa. Binciken shi ne 3 = 2(3) − 3 da 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), wuri na taɓawa tare da tushe mai maimaitawa"
    },
    {
      "id": "w3",
      "prompt": "Magance y = x + 1 da y = x² + 2. Me sakamakon ke gaya maka game da zane-zane?",
      "steps": [
        {
          "move": "Maye gurbin: x + 1 = x² + 2.",
          "why": "Maganganun madaidaici suna maye gurbin y a cikin lankwasa. An bar wuri ɗaya mai ɓoye."
        },
        {
          "move": "Sake tsarawa: x² − x + 1 = 0.",
          "why": "Cire x da 1 daga ɓangarorin biyu, don haka daidaiton murabba'i ya zama sifili."
        },
        {
          "move": "Nemo mai rarrabewa: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Mai rarrabewa mara kyau yana nufin babu tushen gaske. Babu x na gaske da za a haɗa da y."
        },
        {
          "move": "Babu haɗuwa ta gaske: mai rarrabewa shine −3, don haka zane-zane ba sa haɗuwa sam.",
          "why": "Babu tushen gaske amsa ce ta lissafin gini. Ba kuskure ba ne na gazawar gamawa."
        }
      ],
      "answer": "Babu haɗuwa ta gaske; mai rarrabewa shine −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Lambobin x sune amsa ta ƙarshe, kuma lambobin y na zabi ne.",
      "whyItFails": "Haɗuwa wuri ne, kuma wuri yana da kusurwoyi biyu. x = 2 da x = −1 kaɗai sun bayyana layuka a tsaye. Ba su bane haɗuwar y = x + 3 da y = x² + 1. Wuraren su ne (2, 5) da (−1, 2).",
      "correction": "Bayan kowane x, sa shi a cikin layi don samun y dinsa. Rubuta nau'in tare. Sa'an nan kuma bincika nau'in a cikin daidaito biyu.",
      "contrast": {
        "wrong": "x = 2 ko x = −1",
        "right": "(2, 5) da (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Daidaiton murabba'i koyaushe yana da haɗuwa biyu tare da layi.",
      "whyItFails": "Daidaiton murabba'i na iya samun tushe biyu, tushe ɗaya mai maimaitawa, ko babu ko ɗaya. Dauki y = 2x − 3 da y = x² − 4x + 6. Suna ba da (x − 3)² = 0, don haka akwai wuri ɗaya na taɓawa. Dauki y = x + 1 da y = x² + 2. Suna ba da mai rarrabewa mara kyau, don haka babu wuri na gaske. Biyu shine mafi yawa, ba alkawari ba ne.",
      "correction": "Yi amfani da mai rarrabewa ko zane-zane don ƙidaya haɗuwar. Mai kyau yana ba da biyu, sifili yana ba da ɗaya, kuma mara kyau ba ya ba da ko ɗaya.",
      "contrast": {
        "wrong": "kowane nau'in layi da daidaiton murabba'i yana da mafita biyu",
        "right": "biyu, wuri ɗaya na taɓawa, ko babu, bisa ga mai rarrabewa"
      }
    },
    {
      "id": "m3",
      "belief": "Raba ɓangarorin biyu da x sauƙi ne mara lahani.",
      "whyItFails": "Ga y = x da y = x², maye gurbin yana ba da x = x². Raba da x yana ɗauka cewa x ba sifili bane. Amma x = 0 yana ba da haɗuwar (0, 0). Rabon yana goge wannan tushe kuma ya bar (1, 1) kawai.",
      "correction": "Matsar da kowane ɓangare zuwa gefe ɗaya kuma saka a cikin baka: x² − x = x(x − 1) = 0. Sa'an nan x = 0 ko x = 1. Kada ka taɓa raba da mai canji wanda zai iya zama sifili.",
      "contrast": {
        "wrong": "x = x², raba da x, don haka x = 1",
        "right": "x² − x = x(x − 1) = 0, don haka x = 0 ko x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Za a iya haɗa lambobin x guda biyu tare da lambobin y guda biyu a kowane tsari.",
      "whyItFails": "Kowane y yana mallakar x ɗaya ta hanyar layin. Don y = x + 3, x = 2 yana ba da y = 5 kuma x = −1 yana ba da y = 2. Don haka (2, 2) baya kan kowane zane-zane. Lambobin y ba sa musanyawa.",
      "correction": "Sa kowane x daban-daban. Rubuta kibiya daga wancan x zuwa y dinsa. Sa'an nan kuma bincika kowane nau'in da aka gama a cikin daidaito biyu.",
      "contrast": {
        "wrong": "x = 2 ko −1. Don haka wuraren sune (2, 2) da (−1, 5)",
        "right": "(2, 5) da (−1, 2), kowane y wanda x dinsa ya samar"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Magance y = x + 2 da y = x².",
      "hint": "Maye gurbin y da x + 2. Sake tsarawa zuwa x² − x − 2 = 0, saka a cikin baka, sannan yi amfani da layin kowane y.",
      "answer": "(2, 4) da (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² yana ba da x² − x − 2 = 0. Abubuwan da suka fi fita sune (x − 2)(x + 1), don haka x = 2 ko x = −1. Layin yana ba da y = 4 da y = 1. Wuraren biyu sun dace da y = x².",
        "incorrect": "Matsar da kowane ɓangare zuwa gefe ɗaya: x² − x − 2 = 0. Abubuwan sune (x − 2)(x + 1). Sa'an nan kuma sa kowane x a cikin layi don nemo y dinsa."
      }
    },
    {
      "id": "p2",
      "prompt": "Magance y = 2x da y = x² + 1. Wadannan wuraren haɗuwa nawa ne?",
      "hint": "Maye gurbin y da 2x. Sake tsarawa zuwa x² − 2x + 1 = 0 kuma lura da cikakken murabba'i.",
      "answer": "Haɗuwa ɗaya a (1, 2), saboda (x − 1)² = 0 yana da tushe mai maimaitawa.",
      "feedback": {
        "correct": "2x = x² + 1 yana ba da x² − 2x + 1 = 0. Wannan shine (x − 1)², don haka x = 1 da y = 2. Mai rarrabewa sifili ne, don haka layin yana taɓawa a wuri ɗaya.",
        "incorrect": "Daidaiton murabba'i shine x² − 2x + 1 = 0, wanda shine (x − 1)². Tushen da aka maimaita yana ba da wuri ɗaya, ba biyu ba: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Magance y = x + 4 da y = x² + 2.",
      "hint": "Maye gurbin y da x + 4. Sake tsarawa, sannan saka daidaiton murabba'i da ka samu a cikin baka.",
      "answer": "(2, 6) da (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 yana ba da x² − x − 2 = 0, don haka x = 2 ko x = −1. Layin yana ba da y = 6 da y = 3. Nau'in biyu sun dace da lankwasa.",
        "incorrect": "Tara a gefe gaya: x² − x − 2 = 0. Abubuwan sune (x − 2)(x + 1). Sa kowane x a cikin y = x + 4 don samun y dinsa."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Warware y = x + 6 da y = x².",
      "modelAnswer": "(3, 9) da (−2, 4)",
      "marking": [
        "A maye gurbin y da x + 6 sannan a maida shi x² − x − 6 = 0.",
        "A raba zuwa (x − 3)(x + 2) = 0 sannan a samo x = 3 ko x = −2.",
        "A yi amfani da layin domin samo y = 9 da y = 4, sannan a gwada duka wuraren biyu a kan karkatacciyar layin."
      ],
      "check": {
        "accepted": [
          "(3, 9) da (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi ya warware y = 2x − 1 da y = x² − 2x + 3 sannan ya samo (x − 2)² = 0. Yi bayanin abin da wannan ya nuna masa game da layukan zane. Faɗi wurin da layukan suka haɗu. Faɗi dalilin da ya sa “lamba ɗaya kacal” ba ya nufin an yi asarar amsa.",
      "modelAnswer": "Daidaiton (x − 2)² = 0 yana da tushen da ya maimaita a x = 2, don haka mai rarrabewarsa sifili ne kuma layin yana taɓa karkatacciyar layin (parabola) a wuri ɗaya. Layin yana ba da y = 2(2) − 1 = 3, don haka haɗuwar ɗaya tilo ita ce (2, 3). Daidaiton murabba'i yana da tushe biyu daidai, x = 2 da x = 2, waɗanda suke nuna wuri guda; babu wani wuri na biyu daban, don haka babu abin da aka rasa. Mai rarrabewa mai daraja mai kyau zai ba da ƙimar x daban guda biyu da wurare biyu, yayin da mai rarrabewa mara daraja zai ba da wuri na zahiri babu.",
      "marking": [
        "Ya fassara tushen da ya maimaita a matsayin yanayin taɓawa ko kuma lokacin da mai rarrabewa yake sifili.",
        "Ya samo wurin (2, 3) ta hanyar maye gurbin x = 2 a cikin layin.",
        "Ya yi bayanin cewa tushe biyu daidai sun haɗu a wuri ɗaya, don haka wuri ɗaya shi ne amsa cikakkiya.",
        "Ya bambanta wannan da yanayin mai rarrabewa mai daraja mai kyau da wanda yake mara daraja."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Wani ɗalibi ya samo x = 1 da x = 4 don y = x + 1 da y = x² − 4x + 5, sannan ya rubuta amsoshin a matsayin (1, 1) da (4, 4). Gyara ma'auratan sannan ka yi bayanin kuskuren.",
      "modelAnswer": "(1, 2) da (4, 5). Dole ne ƙimar y ta fito daga maye gurbin kowane x a cikin layin guda: 1 + 1 = 2 da 4 + 1 = 5. Ɗalibin ya yi amfani da kowane x a matsayin y nasa, wanda ba dokar layin ba ce.",
      "marking": [
        "Ya gyara duka wuraren biyu zuwa (1, 2) da (4, 5).",
        "Ya yi bayanin cewa ana samun darajar y daga layin don wannan x, ba a ɗauko shi daga x ba."
      ],
      "check": {
        "accepted": [
          "(1, 2) da (4, 5). Dole ne ƙimar y ta fito daga maye gurbin kowane x a cikin layin guda: 1 + 1 = 2 da 4 + 1 = 5. Ɗalibin ya yi amfani da kowane x a matsayin y nasa, wanda ba dokar layin ba ce.",
          "(1, 2) da (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Kudin shigar wani ƙaramin bita daga sayar da kayayyaki n shi ne R = 12n − n² fam, kuma kudin kashewa shi ne C = 2n + 9 fam. Nemo ƙimar n inda aka daidaita kudin shiga da na kashewa ta hanyar warware R = C. Yi bayanin abin da amsoshi biyun ke nufi. Faɗi inda bitar take samun riba.",
      "whyItTransfers": "Dole ne ɗalibi ya gane cewa daidaita kuɗi yana nufin maganganun biyu daidai suke, ya maye gurbin ɗaya a cikin ɗayan, ya warware daidaiton murabba'i a cikin mahallin, sannan ya fassara tushen biyu maimakon amincewa da su kai tsaye. Lokacin riba yana buƙatar karanta alamar daidaiton murabba'i tsakanin tushensa, wanda tambaya ce daban daga neman tushen. Mahallin kuma yana sa yanayin haɗuwa biyu ya zama mai ma'ana: wurin daidaito ɗaya zai zama taɓawa, kuma rashin wurin zahiri zai nufin bitar ba ta taɓa biyan kuɗin kashewarta ba.",
      "answer": "Saita 12n − n² = 2n + 9. Sake tsarawa yana ba da n² − 10n + 9 = 0, don haka (n − 1)(n − 9) = 0 kuma n = 1 ko n = 9. A n = 1, R = 11 da C = 11; a n = 9, R = 27 da C = 27. Bitar ta daidaita a kaya 1 da kaya 9. Tsakanin su, don 1 < n < 9, kudin shiga ya fi na kashewa, don haka tana samun riba; a wajen wannan tsaka-tsakin tana asara. Tushen biyu karɓaɓɓu ne domin adadin kaya duka na iya zama 1 ko 9.",
      "marking": [
        "Ya saita maganganun kudin shiga da kudin kashewa su zama daidai sannan ya sake tsarawa zuwa n² − 10n + 9 = 0.",
        "Ya raba ko ya warware daidaiton murabba'i don samun n = 1 da n = 9.",
        "Ya gwada duka ƙimar daidaiton a R da C.",
        "Ya yi bayanin cewa riba tana faruwa tsakanin tushen, ba a kansu ba, kuma ya faɗi 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Warware y = x da y = x².",
      "answer": "x = x² yana ba da x² − x = x(x − 1) = 0, don haka x = 0 ko x = 1. Wuraren su ne (0, 0) da (1, 1). Rabawa da x zai sa a rasa mafari.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Ba tare da warwarewa ba, wurare nawa na zahiri y = x + 5 da y = x² + 1 suke da su? Yi bayani ta amfani da mai rarrabewa.",
      "answer": "Maye gurbin yana ba da x² − x − 4 = 0. Mai rarrabewarsa shi ne 1 + 16 = 17, wanda yake da daraja mai kyau, don haka akwai wuraren haɗuwa biyu na zahiri daban.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Yi bayanin dalilin da ya sa layi da karkatacciyar layi ba za su iya samun wuraren haɗuwa uku ba.",
      "answer": "Maye gurbin layi a cikin karkatacciyar layi yana samar da daidaiton murabba'i mai mai canji guda ɗaya. Daidaiton murabba'i yana da tushen zahiri guda biyu ne kawai, kuma kowane haɗuwa yana ba da ɗaya daga cikin waɗancan tushen, don haka za a iya samun wuraren haɗuwa biyu ne kawai.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya maye gurbin layi a cikin daidaiton murabba'i sannan ka sake tsarawa zuwa daidaiton murabba'i a cikin x?",
    "Za ka iya samo tushen biyu na daidaiton murabba'i ba tare da rasa ɗaya ba?",
    "Za ka iya maida kowane ƙimar x zuwa ma'auratan wurinsa ta amfani da layin?",
    "Za ka iya gwada kowane wurin haɗuwa a duka daidaiton farko?",
    "Za ka iya amfani da mai rarrabewa don yanke shawarar ko akwai haɗuwa biyu, ɗaya, ko babu?",
    "Za ka iya fassara haɗuwa da tushen da aka ƙi a cikin mahallin hoto ko samfuri?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ana karanta kowane daidaito a matsayin jumla daban, ana sanar da maye gurbi a matsayin “maye gurbin y da x ƙara uku”, kuma ana karanta kowane haɗuwa a matsayin ma'auratan wurare tare da sunayen ƙimarsu biyu."
    },
    {
      "need": "dyslexia",
      "alternative": "An tsara sake tsarawa aiki ɗaya a kowane layi, tare da sunan aikin tsakanin layukan, don haka tattara ɓangarori da rabawa ba a ɓoye suke ba a cikin tari mai yawa na alamomi."
    },
    {
      "need": "colour-vision",
      "alternative": "Ana bambanta layin da karkatacciyar layin a cikin hoton ta hanyar daidaitonsu da alamominsu da kuma launi, kuma ana bayyana adadin haɗuwa a rubuce kusa da zanen."
    },
    {
      "need": "motor",
      "alternative": "Duka amsoshin ana buga su ne. Ba a bukatar jan layi, danna haɗuwa, ko sarrafa hoto."
    },
    {
      "need": "cognitive",
      "alternative": "An gabatar da yanayin uku a matsayin tsari mai maimaitawa: maye gurbin, sake tsarawa, rarrabewa, warwarewa, ma'aurata, gwadawa. Ana amfani da matakai shida iri ɗaya a kowane misalin aiki."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessment and the workshop break-even transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations with one linear and one quadratic equation.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tawagar tsarin koyarwa na OpenMind",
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

export const HAUSA_TITLE = "Daidaiton lokaci ɗaya tare da murabba'i";
