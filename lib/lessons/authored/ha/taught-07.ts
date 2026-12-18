import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    hook:
      "Maya ta sayi littattafai uku da alkalami na ₦5, jimillar ₦20. Idan farashin littafi ɗaya shi ne x, jimillar tana ba da daidaiton 3x + 5 = 20. Warware daidaito na nufin nemo darajar x da ke sa gefe biyu su yi daidai. Wanne aikin juyawa ne zai fara kawar da 5 da 3?",
    why:
      "Daidaito yana cewa gefe biyu daidai suke, kamar ma'aunin sikeli. Canza gefe ɗaya kawai zai karya wannan magana. Don warwarewa sai ka bar abin da ba a sani ba shi kaɗai: yi aikin juyawa a gefe biyu a jere na baya. A ƙarshe saka amsar a asalin daidaito ka duba.",
    sections: [
      {
        heading: "Daidaito ma'auni ne, kuma kowane mataki dole ne ya kiyaye shi",
        paragraphs: [
          "Magana kamar 3x + 5 ba ta da alamar daidai. An gina ta daga x a matakai biyu: da farko an ninka x da 3, sai aka ƙara 5. Daidaiton 3x + 5 = 20 yana cewa sakamakon 20 ne. Don nemo x, koma hanya ta baya: debe 5 daga gefe biyu, sai ka raba gefe biyu da 3. Kowane aiki dole ya shafi dukan gefe ɗaya, in ba haka ba daidaiton ya lalace. Aikin da yake warware wani aiki shi ne aikin juyawa (inverse).",
          "A 4x − 7 = 17, ƙara 7 a gefe biyu yana ba 4x = 24. Sai raba gefe biyu da 4 ka sami x = 6. Raba da sifili ba ya aiki. Rubuta aikin da ka yi a kowane mataki yana ba kowane mataki dalili. Alamar daidai ba a tsallake ta ba; gefe biyu suna canzawa da adadi ɗaya, don haka suna zama daidai.",
        ],
        keyTerms: ["daidaito", "magana", "aikin juyawa"],
        question: "Menene matakin farko na warware 3x + 5 = 20?",
        choices: [
          c("Debe 5 daga gefe biyu", true, "An ƙara 5 a ƙarshe, don haka debe 5 daga gefe biyu yana ba 3x = 15."),
          c("Raba gefen hagu kawai da 3", false, "Canza gefe ɗaya kawai yana karya ma'auni. Aikin juyawa na +5 shine debe 5 a gefe biyu."),
          c("Debe 3x daga gefe biyu", false, "Wannan yana kawar da ɓangaren x da kake so ka ajiye. Juya +5 da ×3 maimako."),
          c("Ƙara 5 a gefe biyu", false, "Ƙara 5 yana ƙara gefen hagu, ba ya kawar da +5 da ke akwai."),
        ],
        why: "An ƙara 5 a ƙarshe, don haka debe 5 a gefe biyu kafin rabawa da 3.",
        rule: "Daidaito ma'auni ne: yi aikin juyawa iri ɗaya a gefe biyu don kiyaye daidaito.",
        formula: {
          notation: "3x + 5 = 20\nDebe 5: 3x = 15\nRaba da 3: x = 5\nDuba: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning: "A kowane mataki ana yi aikin juyawa ɗaya a gefe biyu. Alamar daidai tana zama gaskiya a kowane layi.",
          example: "A 4x − 7 = 17, ƙara 7 a gefe biyu yana ba 4x = 24, sannan raba da 4 yana ba x = 6.",
        },
        quickGo: q("Warware 4x + 3 = 31.", [
          c("x = 7", true, "Debe 3 a gefe biyu: 4x = 28. Raba da 4: x = 7."),
          c("x = 28", false, "Wannan ya tsaya a 4x = 28. Coefficient na x har yanzu 4 ne, don haka a raba da 4."),
          c("x = 8", false, "Duba: 4 × 8 + 3 = 35, ba 31 ba. 28 ÷ 4 = 7."),
          c("x = 6", false, "Duba: 4 × 6 + 3 = 27, ba 31 ba. Amsar daidai ita ce 7."),
        ]),
      },
      {
        heading: "Juya ayyukan a jere na baya",
        paragraphs: [
          "Tsari yana da muhimmanci. A 2x + 9 = 21, an ninka x da 2 sannan aka ƙara 9. Ƙarin ya zo na ƙarshe, don haka fara debe 9: 2x = 12. Sai raba da 2: x = 6. Idan ka fara raba da 2, ka sami x + 4.5 = 10.5; daidai ne amma x bai tsaya shi kaɗai ba kuma lambobin sun fi wahala. Kowane mataki aikin juyawa ne.",
          "Coefficient ita ce lambar da ke gaban x. A 5 − 2x = 11, an debe ɓangaren x, don haka ƙara 2x a gefe biyu shi ne mataki mafi sauƙi: 5 = 11 + 2x. Debe 11: −6 = 2x. Raba da 2: x = −3. Hanyoyi fiye da ɗaya na iya aiki, amma kowace hanya dole ta kiyaye daidaito kuma ta bar abin da ba a sani ba shi kaɗai.",
        ],
        keyTerms: ["coefficient", "daidaito", "aikin juyawa"],
        question: "Warware 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Ƙara 2x a gefe biyu: 5 = 11 + 2x. Debe 11: −6 = 2x. Raba da 2: x = −3."),
          c("x = 3", false, "Duba: 5 − 2 × 3 = −1, ba 11 ba. Amsar tana da alamar debe."),
          c("x = −8", false, "Duba: 5 − 2 × (−8) = 21, ba 11 ba. Kuskuren alama ya ba da −8."),
          c("x = 8", false, "Duba: 5 − 2 × 8 = −11. Duka alama da daraja ba daidai suke ba."),
        ],
        why: "Ƙara 2x a gefe biyu yana raba ɓangaren x, sannan debe 11 da rabawa da 2 suna ba x = −3.",
        rule: "Yi aikin juyawa a gefe biyu ka kuma juya ayyukan a jere na baya.",
        formula: {
          notation: "5 − 2x = 11\nƘara 2x: 5 = 11 + 2x\nDebe 11: −6 = 2x\nRaba da 2: x = −3\nDuba: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning: "Ƙara 2x a gefe biyu yana sa ɓangaren x ya zama mai kyau. Sai a juya ayyukan a jere na baya.",
          example: "A 2x + 9 = 21, debe 9 da farko yana ba 2x = 12, sannan rabawa da 2 yana ba x = 6.",
        },
        quickGo: q("Warware 7 − 3x = 4.", [
          c("x = 1", true, "Ƙara 3x a gefe biyu: 7 = 4 + 3x. Debe 4: 3 = 3x. Raba da 3: x = 1."),
          c("x = 3", false, "Wannan ya tsaya a 3 = 3x. Raba gefe biyu da 3 yana ba x = 1."),
          c("x = −1", false, "Duba: 7 − 3(−1) = 10, ba 4 ba. Amsar tana da kyau."),
          c("x = 11/3", false, "Wannan yana ƙara 7 da 4, ba ya debe. Matakin shine 7 − 4 = 3, sannan x = 1."),
        ]),
      },
      {
        heading: "Abin da ba a sani ba a gefe biyu: fara tattara ɓangarorin x",
        paragraphs: [
          "Abin da ba a sani ba shi ne x; idan x ya bayyana a gefe biyu, tattara ɓangarorin x a gefe ɗaya ka kuma tattara lambobin a ɗayan. A 5x + 3 = 2x + 18, debe 2x a gefe biyu: 3x + 3 = 18. Debe 3: 3x = 15. Raba da 3: x = 5. Debe ɓangaren x mafi ƙanƙanta yana barin coefficient mai kyau, don haka yakan fi sauƙi.",
          "Baka ba sabuwar doka ba ce; ƙarin mataki ne kawai. A 3(x + 2) = 15, za ka iya faɗaɗawa: 3x + 6 = 15, sannan ka warware. Ko kuma ka fara raba gefe biyu da 3: x + 2 = 5. Hanyoyin biyu daidai ne. Zaɓi hanyar da lambobin suka fi sauƙi, sannan saka amsar ka duba.",
        ],
        keyTerms: ["baka", "coefficient", "abin da ba a sani ba"],
        question: "Warware 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Debe 2x: 3x + 3 = 18. Debe 3: 3x = 15. Raba da 3: x = 5."),
          c("x = 15", false, "Wannan ya tsaya a 3x = 15. Coefficient na x 3 ne, don haka x = 5."),
          c("x = 3", false, "Duba: 5 × 3 + 3 = 18 amma 2 × 3 + 18 = 24. Gefe biyu ba daidai suke ba."),
          c("x = 7", false, "Duba: 5 × 7 + 3 = 38 amma 2 × 7 + 18 = 32. Gefe biyu ba daidai suke ba."),
        ],
        why: "Debe 2x yana tattara ɓangarorin x a gefe ɗaya; sai debe 3 da rabawa da 3 suna ba x = 5.",
        rule: "Tattara ɓangarorin x a gefe ɗaya da lambobin a ɗayan, sannan ka juya sauran ayyukan.",
        formula: {
          notation: "5x + 3 = 2x + 18\nDebe 2x: 3x + 3 = 18\nDebe 3: 3x = 15\nRaba da 3: x = 5\nDuba: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning: "Aikin yana shafar dukan gefe, don haka debe 2x yana kawar da shi daga gefen dama kuma yana tattara x a gefen hagu.",
          example: "A 7x − 4 = 3x + 12, debe 3x: 4x − 4 = 12. Ƙara 4: 4x = 16. Raba da 4: x = 4.",
        },
        quickGo: q("Warware 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Debe 3x: 5x + 1 = 31. Debe 1: 5x = 30. Raba da 5: x = 6."),
          c("x = 30", false, "Wannan ya tsaya a 5x = 30. Raba gefe biyu da 5 yana ba x = 6."),
          c("x = 5", false, "Duba: 8 × 5 + 1 = 41 amma 3 × 5 + 31 = 46. Gefe biyu ba daidai suke ba."),
          c("x = 7", false, "Duba: 8 × 7 + 1 = 57 amma 3 × 7 + 31 = 52. Gefe biyu ba daidai suke ba."),
        ]),
      },
      {
        heading: "Saka amsa a asali: dubawa ɓangare ne na warwarewa",
        paragraphs: [
          "Warwarewa ita ce darajar da ta sa asalin daidaito ya zama gaskiya. Saka lamba a wurin harafi shi ake kira substitution. A 3x + 5 = 20, saka x = 5 a gefen hagu: 3 × 5 + 5 = 20, wanda ya yi daidai da gefen dama. Dubawa yana kama kuskuren alama, kuskuren lissafi da kuskuren tattara ɓangarori.",
          "Dubawa yana kuma nuna dalilin da yasa 'canza gefe ka canza alama' bai isa ba. Wannan shawarar tana aiki ga ɓangaren da aka ƙara ko aka debe kawai; ba ta bayanin ninkawa, rabawa ko baka ba. Faɗi aikin juyawa da kake yi, ka kuma yi shi a gefe biyu. Sannan saka amsa a asalin daidaito shi ne tabbaci na ƙarshe.",
        ],
        keyTerms: ["daidaito", "substitution", "aikin juyawa"],
        question: "Wanne daraja ne warwarewar 3x + 5 = 20?",
        choices: [
          c("x = 5", true, "Saka 5: 3 × 5 + 5 = 20, wanda ya yi daidai da gefen dama."),
          c("x = 3", false, "Saka 3: 3 × 3 + 5 = 14, ba 20 ba."),
          c("x = 15", false, "15 shine 3x bayan debe 5, ba x ba. Raba da 3 yana ba 5."),
          c("x = 20", false, "Saka 20: 3 × 20 + 5 = 65, ba 20 ba."),
        ],
        why: "Saka x = 5 yana sa gefen hagu ya zama 20, daidai da gefen dama na asalin daidaito.",
        rule: "Warwarewa ita ce darajar da ta sa asalin daidaito gaskiya, don haka saka ta a asali ka duba.",
        formula: {
          notation: "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nx = 3 → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3; duba: 7(3) − 2 = 19",
          meaning: "Saka darajar da ake tsammani a asalin daidaito yana tabbatar da gefe biyu. Idan basu yi daidai ba, ita ba warwarewa ba ce.",
          example: "Warwarewar 7x − 2 = 19 ita ce x = 3; saka ta yana ba 7 × 3 − 2 = 19.",
        },
        quickGo: q("Wanne saka yake nuna x = 6 shine warwarewar 4x − 7 = 17?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Saka 6 a wurin x: 24 − 7 = 17, daidai da gefen dama."),
          c("4(6) − 7 = 24", false, "Wannan ya tsaya bayan ninkawa, bai debe 7 ba. Gefen hagu 17 ne."),
          c("6(4) + 7 = 31", false, "Wannan yana ƙara 7 maimakon debe 7, don haka ba ya duba daidaiton da aka rubuta."),
          c("4 + 6 − 7 = 3", false, "Wannan yana ƙara 4 da 6, ba ya ninka su. 4x na nufin 4 × x."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayanin dalilin da yasa ake yi aiki iri ɗaya a gefe biyu na daidaito?",
      "Ka iya warware daidaito ta hanyar juya ayyuka a jere na baya?",
      "Ka iya tattara ɓangarorin x da ke gefe biyu da kuma warware baka?",
      "Ka iya saka amsa a asalin daidaito ka duba?",
    ],
  },

  coordinates: {
    hook:
      "An tsara wani gari a kan jadawali. Tashar tana tsakiyar. Wani aboki ya rubuta 'haɗu da ni a (3, 2)', wani kuma ya rubuta (2, 3). Shin su wuri ɗaya ne?",
    why:
      "Jadawali yana mai da biyu na lambobi wuri, kuma yana mai da daidaito tarin wurare. Daidaitawa tana ba ka zana wurare, duba ko wuri yana kan layi, da karanta inda layi biyu suka haɗu.",
    sections: [
      {
        heading: "Biyu tafiya ce: fara a kwance, sai a tsaye",
        paragraphs: [
          "Biyu (x, y) tafiya ce daga mafari (0, 0). Lambar farko x tana tafiya a kwance; lambar biyu y tana tafiya a tsaye. Don haka (3, −2) yana nufin raka'a uku dama da raka'a biyu ƙasa, yayin da (−3, 2) ke nufin raka'a uku hagu da raka'a biyu sama.",
          "Layukan biyu sun raba fili zuwa kwata huɗu; a kwata na sama dama duka daidaitawa suna da kyau. Alamar tana nuna alkibla: x mai kyau dama ne, x mara kyau hagu ne, y mai kyau sama ne, y mara kyau ƙasa ne. Daidaitawa sifili tana nufin babu motsi a wannan layin, don haka (0, 3) yana kan layin tsaye yayin da (4, 0) ke kan layin kwance. Musanya lambobin biyu yana nuna wurin a kan layin y = x.",
        ],
        keyTerms: ["mafari", "kwata", "daidaitawa"],
        question: "Wanne wuri yake raka'a uku hagu da raka'a biyu ƙasa daga mafari?",
        choices: [
          c("(−3, −2)", true, "Hagu yana sa x ya zama mara kyau, −3; ƙasa yana sa y ya zama mara kyau, −2. Ƙarfin kwance ana rubuta shi farko."),
          c("(−2, −3)", false, "Wannan ya musanya tafiyoyin biyu: biyu hagu da uku ƙasa. Daidaitawar kwance tana zuwa farko."),
          c("(3, −2)", false, "Wannan yana tafiya dama, ba hagu ba. Hagu yana sa x ya zama mara kyau."),
          c("(−3, 2)", false, "Wannan yana tafiya sama, ba ƙasa ba. Ƙasa yana sa y ya zama mara kyau."),
        ],
        why: "Hagu na nufin x mara kyau kuma ƙasa na nufin y mara kyau; ana rubuta daidaitawar kwance farko.",
        rule: "Biyu (x, y) yana tafiya daga mafari a kwance farko sannan a tsaye, don haka tsari shi ne adireshin.",
        formula: {
          notation: "(3, −2) = raka'a 3 dama, 2 ƙasa\n(−3, 2) = raka'a 3 hagu, 2 sama\n(0, −4) = babu tafiya a kwance, raka'a 4 ƙasa",
          meaning: "Alamar kowace daidaitawa tana nuna alkiblarta daga mafari. Daidaitawa sifili tana nufin wurin yana kan ɗayan layin.",
          example: "(3, −2) yana cikin kwata na ƙasa dama, domin x mai kyau ne y kuma mara kyau ne. (0, −4) yana kan layin tsaye domin babu tafiya a kwance.",
        },
        quickGo: q("Wanne wuri yake kan layin tsaye y?", [
          c("(0, 5)", true, "Idan x = 0 babu tafiya a kwance, don haka wurin yana kan layin tsaye y raka'a biyar sama."),
          c("(5, 0)", false, "Idan y = 0 babu tafiya a tsaye, don haka wannan wurin yana kan layin kwance x."),
          c("(2, 5)", false, "Daidaitawa biyu ba sifili ba ne, don haka wurin yana cikin kwata na sama dama."),
          c("(−3, −5)", false, "Daidaitawa biyu ba sifili ba ne, don haka wurin yana cikin kwata na ƙasa hagu."),
        ]),
      },
      {
        heading: "Daidaito doka ce ta wanne wuri ya cancanta",
        paragraphs: [
          "Daidaito kamar y = 2x + 1 doka ce. Zaɓi x, ninka shi biyu, ka ƙara ɗaya; sakamakon shi ne y da ya dace da shi. Jerin darajoji yana rubuta biyoyin; haɗa wuraren yana zama layi madaidaici, domin kowane ƙari na 1 a x yana ƙara adadi ɗaya a y.",
          "Wuri yana kan layi ne kawai idan daidaitawarsa biyu suka bi daidaiton. Saka darajar x a wurin harafi ka kwatanta sakamakon da y na wurin. Ratsa layin tsaye ana same ta ta saka x = 0; ratsa layin kwance ana same ta ta warware y = 0.",
        ],
        keyTerms: ["daidaito", "daidaitawa", "layi madaidaici"],
        question: "A y = 2x + 1, idan x = 2 menene y?",
        choices: [
          c("5", true, "Saka x = 2: 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "Wannan yana ninka 2 da biyu amma ya manta ƙara 1. Dokar ita ce 2x + 1, wanda ke ba 5."),
          c("3", false, "Wannan yana ƙara 2 da 1 maimakon ninka 2 da biyu. Dokar tana cewa 2 × 2 + 1 = 5."),
          c("6", false, "Wannan yana ƙara 2 maimakon 1 bayan ninkawa. 2 × 2 + 1 = 5."),
        ],
        why: "Saka x = 2 a y = 2x + 1 yana ba y = 4 + 1 = 5.",
        rule: "Daidaito doka ce ta wuraren layinta, kuma wuri yana kan layi ne kawai idan daidaitawarsa ta bi daidaiton.",
        formula: {
          notation: "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\nGwada (2, 4): 2(2) + 1 = 5 ≠ 4",
          meaning: "Kowane x da aka saka yana ba da y da ya dace da shi, don haka jerin darajoji yana samuwa. Wannan saka ita ce ke nuna ko wuri yana kan layi.",
          example: "(2, 5) yana kan y = 2x + 1 domin 2(2) + 1 = 5. Wurin (2, 4) yana raka'a ɗaya ƙasan layin, kuma ratsa layin tsaye shine (0, 1).",
        },
        quickGo: q("Shin (3, 4) yana kan y = 2x − 1?", [
          c("A'a, domin 2(3) − 1 = 5, ba 4 ba.", true, "Saka x = 3 yana ba y = 5, don haka (3, 4) yana raka'a ɗaya ƙasan layin."),
          c("I, domin 2(3) − 1 = 4.", false, "2 × 3 = 6 kuma 6 − 1 = 5, ba 4 ba. Wurin bai bi daidaiton ba."),
          c("I, domin bambancin x da y ɗaya ne.", false, "Dokar ita ce y = 2x − 1, ba y = x + 1 ba. Saka yana ba 5, ba 4 ba."),
          c("A'a, domin dokar tana ba y = 3 idan x = 3.", false, "Dokar tana ba 2(3) − 1 = 5. (3, 4) ba ya kan layi, amma dalilin ba daidai ba ne."),
        ]),
      },
      {
        heading: "Layin kwance da layin tsaye suna sa daidaitawa ɗaya a wuri",
        paragraphs: [
          "Daidaiton da yake da y kawai yana sa tsayi a wuri. Kowane wuri a y = 3 yana da y = 3 ko x ɗinsa nawa, don haka layin yana tafiya a kwance. Daidaiton da yake da x kawai yana sa wurin kwance a wuri, don haka x = −2 shi ne layin tsaye.",
          "Layukan biyu ma iri ɗaya ne: layin kwance x shi ne y = 0, layin tsaye y kuma shi ne x = 0, don haka a kan kowane layi daidaitawa ɗaya tana sifili koyaushe. Layi kamar y = 2x yana ratsa mafari domin idan x = 0, y = 0; y = 2x + 1 ba ya ratsawa, ratsa layin tsaye nasa 1 ne.",
        ],
        keyTerms: ["layin kwance", "layin tsaye", "daidaitawa"],
        question: "Wanne layi ne layin tsaye?",
        choices: [
          c("x = 4", true, "Kowane wuri a x = 4 yana da wurin kwance 4, don haka layin yana tafiya tsaye sama da ƙasa."),
          c("y = 4", false, "Kowane wuri a y = 4 yana da tsayi 4, don haka layin yana tafiya daga hagu zuwa dama kuma a kwance yake."),
          c("y = 2x", false, "Wannan dokar tana haɗa kowane x da ninkinsa sau biyu, don haka yana zana layi mai karkata ta mafari."),
          c("x + y = 0", false, "Idan aka sake rubuta shi y = −x ne, wanda layi ne mai karkata ta mafari, ba layin tsaye ba."),
        ],
        why: "Layin da x ke tsayawa a wuri yayin da y ke da 'yanci shi ne layin tsaye, don haka x = 4 layin tsaye ne.",
        rule: "Daidaiton da yake ƙayyade y yana ba layin kwance, wanda kuma yake ƙayyade x yana ba layin tsaye.",
        formula: {
          notation: "y = 3: (0, 3), (2, 3), (−1, 3)   a kwance\nx = −2: (−2, 0), (−2, 3), (−2, −1)   a tsaye\nHaɗuwa: (−2, 3)",
          meaning: "Daidaitawar da sunanta ke cikin daidaito ita aka ɗaure, ɗayan kuma yana da 'yanci. Idan y aka ɗaure layin kwance ne; idan x aka ɗaure layin tsaye ne.",
          example: "Layin kwance y = 3 da layin tsaye x = −2 suna haɗuwa a (−2, 3), inda darajojin da aka ɗaure biyu suke.",
        },
        quickGo: q("A ina layi y = −1 da x = 4 suka haɗu?", [
          c("(4, −1)", true, "Wurin haɗuwar yana da x = 4 da y = −1, don haka wurin shine (4, −1)."),
          c("(−1, 4)", false, "Wannan ya musanya daidaitawa. x shine 4 kuma y shine −1, ana rubuta (4, −1)."),
          c("(4, 1)", false, "Wannan yana ɗaukar +1 maimakon −1 don y. Layi y = −1 ne."),
          c("(−4, 1)", false, "Wannan ya canza alamar daidaitawa biyu. Daidaiton yana ƙayyade x = 4 da y = −1."),
        ]),
      },
      {
        heading: "Wurin haɗuwa shine biyu da ke bi dokoki biyu",
        paragraphs: [
          "Inda layi madaidaici biyu suka haɗu, wuri ɗaya yana kan duka biyu, don haka daidaitawarsa tana bi daidaiton biyu a lokaci ɗaya. Ka daidaita dokoki biyu ka nemo wurin haɗuwa. Ga y = x + 3 da y = 2x + 1, x + 3 = 2x + 1 yana ba x = 2, sannan y = 5. Saka amsar yana nuna duka dokoki suna ba da y ɗaya.",
          "Wannan wurin haɗuwa shi ne warwarewar daidaito biyu tare, kuma zane hotonsa ne. Zanen yana da gaskiya kamar layukan nasa: idan ma'aunin kwance da na tsaye sun bambanta, gangara na iya kama da ta fi tsayi. Karanta sunayen layukan, duba nisa, ka kuma yi amfani da saka don tabbatar da kowace magana.",
        ],
        keyTerms: ["wurin haɗuwa", "daidaitawa", "daidaito", "layi madaidaici"],
        question: "A ina layukan y = x + 3 da y = 2x + 1 suka haɗu?",
        choices: [
          c("(2, 5)", true, "A wurin haɗuwa x + 3 = 2x + 1, don haka x = 2. Duka dokoki suna ba y = 5."),
          c("(5, 2)", false, "Wannan ya musanya daidaitawa. Wurin haɗuwar yana da x = 2 da y = 5."),
          c("(1, 4)", false, "A x = 1 dokar farko tana ba 4 amma ta biyu tana ba 3, don haka layukan ba su haɗu ba tukuna."),
          c("(2, 4)", false, "A x = 2 dokar farko tana ba 5 kuma ta biyu 5, don haka haɗuwa (2, 5) ce, ba (2, 4) ba."),
        ],
        why: "Daidaita dokoki biyu yana ba x + 3 = 2x + 1, wanda ke ba x = 2 sannan y = 5.",
        rule: "A wurin haɗuwar layi biyu, daidaitawa tana bi daidaiton biyu tare.",
        formula: {
          notation: "y = x + 3 da y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\nDuba: 5 = 2 + 3 da 5 = 2(2) + 1",
          meaning: "Daidaita magana biyu yana ba x inda y na layi biyu yake ɗaya. Saka a cikin daidaiton biyu yana tabbatar da haɗuwar.",
          example: "Layukan y = x + 3 da y = 2x + 1 suna haɗuwa a (2, 5). Ma'auni dabam na iya nuna ɗaya ya fi tsayi, amma daidaitawar tana bi daidaiton biyu.",
        },
        quickGo: q("A ina layukan y = x + 1 da y = 3x − 3 suka haɗu?", [
          c("(2, 3)", true, "Saita x + 1 = 3x − 3, sai 4 = 2x, don haka x = 2. Sannan y = 2 + 1 = 3."),
          c("(3, 2)", false, "Wannan ya musanya daidaitawa. A x = 2 duka dokoki suna ba y = 3, don haka haɗuwa (2, 3) ce."),
          c("(1, 2)", false, "A x = 1 dokar farko tana ba 2 amma ta biyu 0, don haka babu haɗuwa a nan."),
          c("(2, 1)", false, "A x = 2 duka dokoki suna ba 3, ba 1 ba. Haɗuwa (2, 3) ce."),
        ]),
      },
    ],
    summary: [
      "Ka iya zana biyu ka ambaci kwatanta kuma ka bayyana dalilin da yasa tsari ke da muhimmanci?",
      "Ka iya yin jerin darajoji daga daidaito ka duba ko wuri yana kan layi?",
      "Ka iya rarrabe layin kwance da layin tsaye daga daidaito?",
      "Ka iya nemo wurin haɗuwar layi biyu ka duba shi a daidaiton biyu?",
      "Ka iya bayanin dalilin da yasa ma'aunin layukan da ba daidai ba ke iya nuna kuskure, da yadda saka ke tabbatarwa?",
    ],
  },
};
