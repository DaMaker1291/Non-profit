import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    hook:
      "Wata tasi tana karɓar £3 da farko sannan £2 kowane kilomita. Kudin tafiyar d kilomita shi ne 3 + 2d. Menene 3 yake gaya maka a kan jadawali, kuma menene 2 yake gaya maka?",
    why:
      "Daidaiton layi madaidaici y = mx + c yana rubuta bayanai biyu: m ita ce gangara, wato saurin canji, kuma c ita ce yankewa, wato darajar farko. Rarrabe su yana bayanin dalilin da yasa layin yake karkata, inda yake ratsa layukan, da inda layi biyu suka haɗu.",
    sections: [
      {
        heading: "Gangara saurin canji ce, ba karkata da ka kiyasta da ido ba",
        paragraphs: [
          "Gangara tana auna yadda layi madaidaici yake hawa da sauri: ita ce canjin y da aka raba da canjin x, wato tashi bisa gudu. Ɗauki (2, 5) da (6, 13): canjin y shi ne 13 − 5 = 8, canjin x kuma 6 − 2 = 4, don haka gangara 8 ÷ 4 = 2 ce. Kowane raka'a ɗaya zuwa dama yana sa layin hawa raka'a biyu.",
          "A yi ɗebewa a tsari ɗaya a duka bambance-bambance, in ba haka ba alamar tana juyawa. Layin da ke sauka daga hagu zuwa dama yana da gangara mara kyau; layin kwance yana da gangara sifili; layin tsaye yana da canjin x sifili, don haka ba a iya rubuta gangarsa ba kuma ba a iya rubuta shi a matsayin y = mx + c ba. Gangara saurin canji ne, don haka raka'o'insa suna zuwa daga layukan biyu: mita cikin daƙiƙa ko fam ga kowane abu.",
        ],
        keyTerms: ["gangara", "layi madaidaici"],
        question: "Menene gangaron layin da yake ratsa (2, 5) da (6, 13)?",
        choices: [
          c("2", true, "Canjin y 13 − 5 = 8, canjin x 6 − 2 = 4, don haka gangara 8 ÷ 4 = 2."),
          c("1/2", false, "Wannan yana raba canjin kwance da canjin tsaye, 4 ÷ 8. Gangara ita ce canjin y ÷ canjin x = 8 ÷ 4 = 2."),
          c("4", false, "4 shine canjin x. Gangara tana raba canjin y 8 da canjin x 4, don haka 2."),
          c("8", false, "8 shine canjin y kawai. Raba shi da canjin x 4 yana ba gangara 2."),
        ],
        why: "Yi ɗebewa a tsari ɗaya: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule: "Gangaron layi madaidaici ita ce canjin y a kan canjin x, don haka tana auna saurin canji kuma tana ɗaukar raka'o'in layukan.",
        formula: {
          notation: "(2, 5) → (6, 13)\nCanjin y: 13 − 5 = 8\nCanjin x: 6 − 2 = 4\nGangara = 8 ÷ 4 = 2",
          meaning: "Gangara tana gaya maka y nawa yake canzawa ga kowane ƙari ɗaya a x. Gangara mai kyau tana hawa, mara kyau tana sauka, ta layin kwance kuma sifili ce.",
          example: "Daga (2, 5) zuwa (6, 13) tafiya dama 4 tana hawa 8, don haka kowane 1 dama yana hawa 2. Juya tsarin ɗebewar biyu yana ba (−8) ÷ (−4) = 2, amsar ɗaya.",
        },
        quickGo: q("Menene gangaron layin da yake ratsa (2, 1) da (5, 10)?", [
          c("3", true, "Canjin y 10 − 1 = 9, canjin x 5 − 2 = 3, don haka gangara 9 ÷ 3 = 3."),
          c("1/3", false, "Wannan yana raba canjin kwance da canjin tsaye, 3 ÷ 9. Gangara ita ce 9 ÷ 3 = 3."),
          c("9", false, "9 shine canjin y kawai. Raba shi da canjin x 3 yana ba gangara 3."),
          c("6", false, "Wannan yana ɗebewar daidaitawa dabam. Yi amfani da tsari ɗaya: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ]),
      },
      {
        heading: "Yankewa tana gaya wa inda layin yake farawa, ba inda ya ratsa ɗayan layin ba",
        paragraphs: [
          "A y = mx + c, saka x = 0 yana ba y = c, don haka layi yana ratsa layin tsaye a (0, c). A y = 3x − 4, yankewar y ita ce −4. Yankewar x tana can inda y = 0: warware 3x − 4 = 0 yana ba x = 4/3, wanda wuri ne daban. Kira duka biyu c yana haɗa tambayoyi biyu daban.",
          "A nan m ita ce gangara, wato lambar da ke gaban x: ƙara 1 a x yana sa y ya canja da m. m mai kyau yana hawa, m mara kyau yana sauka. Canza c yana motsa dukan layi sama ko ƙasa ba tare da canza gangara ba; don haka layi masu gangara ɗaya da yankewa daban masu kama da juna ne. Idan m da c duka ɗaya ne, layukan biyu ɗaya ne. Layin kwance yana da y = c da gangara sifili; layin tsaye x = a ba a rubuta gangarsa a y = mx + c ba.",
        ],
        keyTerms: ["gangara", "yankewa", "yankewar x", "masu kama da juna"],
        question: "Menene gangara da yankewar y na y = 3x − 4?",
        choices: [
          c("Gangara 3, yankewar y −4", true, "A y = mx + c, coefficient na x shine gangara 3 kuma tsayayyen lamba shine yankewar y −4."),
          c("Gangara −4, yankewar y 3", false, "An musanya su. Coefficient na x shine gangara 3, kuma tsayayyen lambar yankewar y −4 ce."),
          c("Gangara 3, yankewar y 4", false, "Tsayayyen lambar −4 ce tare da alamar debe, don haka yankewar y −4 ce."),
          c("Gangara −3, yankewar y −4", false, "Coefficient na x +3 ne, don haka layi yana hawa da gangara 3, ba ya sauka da −3 ba."),
        ],
        why: "Kwatanta da y = mx + c: m = 3 gangara ce kuma c = −4 ita ce yankewar y.",
        rule: "A y = mx + c, m ita ce gangara kuma c ita ce yankewar y, wato darajar y idan x = 0.",
        formula: {
          notation: "y = mx + c\ny = 3x − 4\nm = 3 (gangara); c = −4 → yana ratsa layin tsaye a (0, −4)\nYankewar x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          meaning: "Yankewar y ita ce daraja idan x = 0, ana iya karanta ta daga c. Yankewar x ana samun ta daban ta saka y = 0 a warware.",
          example: "A y = 3x − 4, idan x = 0 ana samun −4. Idan y = 0, 3x − 4 = 0, don haka x = 4/3. Yankewar biyu lambobi daban ne a layukan daban.",
        },
        quickGo: q("Faɗi gangara da yankewar y na y = −4x + 7.", [
          c("Gangara −4, yankewar y 7", true, "Coefficient na x −4 ne kuma tsayayyen lamba 7, don haka gangara −4 da yankewar y 7."),
          c("Gangara 4, yankewar y 7", false, "Alamar ta gangara ce. Coefficient na x −4 ne, don haka layi yana sauka da gangara −4."),
          c("Gangara 7, yankewar y −4", false, "An musanya su. Gangara ita ce lambar da aka ninka x, −4, kuma yankewar y 7 ce."),
          c("Gangara −4, yankewar y −7", false, "Tsayayyen lamba +7 ce, ba −7 ba, don haka yankewar y 7 ce."),
        ]),
      },
      {
        heading: "Wurare biyu suna sa layin a wuri, haka ma wuri ɗaya da gangara",
        paragraphs: [
          "Don samun daidaito daga wurare biyu, fara neman gangara sannan saka wuri ɗaya a y = mx + c. Ga (1, 3) da (4, 9), gangara (9 − 3) ÷ (4 − 1) = 2 ce. Saka x = 1 da y = 3 yana ba 3 = 2 + c, don haka c = 1 kuma daidaiton y = 2x + 1. Duba da (4, 9): 2 × 4 + 1 = 9.",
          "Idan an ba ka wuri ɗaya da gangara, yankewar y kawai ba a sani ba. Layin gangara −3 da yake ratsa (2, 7) yana biya 7 = −3 × 2 + c, don haka c = 13 kuma y = −3x + 13. Layukan masu kama da juna suna da gangara ɗaya. Layukan da suke haɗuwa a kusurwa ta 90° ninkin gangararsu −1 ne, don haka layin da yake kusurwa ta 90° da y = 2x + 1 yana da gangara −1/2.",
        ],
        keyTerms: ["gangara", "yankewar y", "masu kama da juna"],
        question: "Menene daidaiton layi madaidaici da yake ratsa (1, 3) da (4, 9)?",
        choices: [
          c("y = 2x + 1", true, "Gangara (9 − 3) ÷ (4 − 1) = 2. Saka (1, 3): 3 = 2 + c, don haka c = 1 kuma y = 2x + 1."),
          c("y = 2x + 3", false, "Wannan yana ɗaukar y 3 a matsayin yankewa. Saka (1, 3) yana ba 3 = 2(1) + c, don haka c = 1."),
          c("y = 3x + 1", false, "Gangara 6 ÷ 3 = 2 ce, ba 3 ba. Canjin y 6 ne kuma canjin x 3."),
          c("y = 2x − 1", false, "Saka (1, 3) yana ba 3 = 2 + c, don haka c = +1, wanda ke ba y = 2x + 1."),
        ],
        why: "Gangara (9 − 3) ÷ (4 − 1) = 2 ce, kuma saka (1, 3) yana ba c = 1.",
        rule: "Don samun daidaiton layi daga wurare biyu, fara neman gangara sannan saka wuri ɗaya a y = mx + c ka nemo c.",
        formula: {
          notation: "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; duba (4, 9): 2(4) + 1 = 9\nGangara kusurwa 90°: 2 × (−1/2) = −1",
          meaning: "Gangara tana ƙayyade hawa, sannan wuri ɗaya yana ƙayyade yankewa. Gangarar kusurwa ta 90° ita ce ɗaukar algamar asalin sa.",
          example: "Layin da yake ratsa (1, 3) da (4, 9) yana hawa 6 bayan tafiya 3 dama, don haka m = 2. Wurin da ba a yi amfani da shi (4, 9) yana tabbatar da daidaiton ya bi wuraren biyu.",
        },
        quickGo: q("Menene daidaiton layi mai gangara 3 da yake ratsa (2, 11)?", [
          c("y = 3x + 5", true, "A y = 3x + c, saka x = 2 da y = 11 yana ba 11 = 6 + c, don haka c = 5 kuma y = 3x + 5."),
          c("y = 3x + 11", false, "Wannan yana ɗaukar 11 a matsayin yankewa. Saka (2, 11) yana ba 11 = 6 + c, don haka c = 5."),
          c("y = 3x + 2", false, "Wannan yana ɗaukar x 2 a matsayin yankewa. Saka yana ba 11 = 6 + c, don haka c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c yana ba c = +5, ba −5 ba. Duba: 3(2) + 5 = 11."),
        ]),
      },
      {
        heading: "Zane kwatance ne da za ka iya karantawa",
        paragraphs: [
          "Za ka iya kwatanta layi madaidaici biyu da daidaitonsu. Ga yarjejeniyoyin 5 + 0.2d da 2 + 0.5d, daidaita su: 5 + 0.2d = 2 + 0.5d, don haka 3 = 0.3d kuma d = 10. A kilomita 10 kuɗinsu ɗaya ne; a ƙasa da 10 km na biyu ya fi arha, a sama da 10 km kuma na farko ya fi arha. Wurin haɗuwa yana amsar tambaya ta gaske.",
          "Haka kuma a zane-zanen kimiyya: a zanen nisa da lokaci gangara ita ce gudu, sashe a kwance na nufin abu yana tsaye; a zanen sauri da lokaci gangara ita ce haɓaka sauri, yankin da ke ƙasa kuma shi ne motsi. Karanta layukan a hankali, domin danne ma'aunin tsaye na iya nuna ƙaramin gangara a matsayin tsayi, kuma miƙa ma'aunin kwance na iya nuna babban gangara a matsayin kwance. Idan zane ya saba wa daidaito, amince da daidaiton.",
        ],
        keyTerms: ["gangara", "wurin haɗuwa", "layi madaidaici"],
        question: "A wace nisa yarjejeniyar 5 + 0.2d da 2 + 0.5d suke ba da kuɗi ɗaya?",
        choices: [
          c("10 km", true, "Saita 5 + 0.2d = 2 + 0.5d, sai 3 = 0.3d, don haka d = 10 km."),
          c("3 km", false, "3 shine bambancin kuɗin farko biyu. Raba 3 da 0.3 yana ba d = 10 km."),
          c("30 km", false, "Wannan yana kuskuren digo a 3 ÷ 0.3. 0.3 × 10 = 3, don haka nisa 10 km ce."),
          c("0.3 km", false, "0.3 shine bambancin gangara, ba nisa ba. Warware 3 = 0.3d yana ba d = 10 km."),
        ],
        why: "Daidaita kuɗin: 5 + 0.2d = 2 + 0.5d yana ba 3 = 0.3d, don haka d = 10 km.",
        rule: "Kwatanta manyan layi biyu ana yin su ta warware daidaitonsu tare: wurin haɗuwa yana ba darajar da duka biyu suke ba da sakamako ɗaya.",
        formula: {
          notation: "5 + 0.2d = 2 + 0.5d\n3 = 0.3d\nd = 3 ÷ 0.3 = 10\nDuba d = 10: 5 + 2 = 7 da 2 + 5 = 7\nSama da 10 km: 5 + 0.2d ya fi arha",
          meaning: "Wurin haɗuwa shi ne inda manyan biyu suke ba da sakamako ɗaya. A gefe ɗaya ɗaya ya fi girma, a ɗayan kuma na biyu.",
          example: "A 10 km kuɗin duka biyu £7 ne. A 5 km kuɗin na biyu £4.50 ne yayin da na farko £6, don haka a ƙasan wurin haɗuwa na biyu ya fi arha.",
        },
        quickGo: q("Wata yarjejeniyar waya tana ɗaukar 12 + 0.10g, wata kuma 20. A gigabyte nawa suke daidai?", [
          c("80", true, "12 + 0.10g = 20 yana ba 0.10g = 8, don haka g = 80."),
          c("8", false, "8 shine saura kuɗin bayan cire kuɗin wata. Raba 8 da 0.10 yana ba g = 80."),
          c("200", false, "Wannan yana raba 20 da 0.10 ya manta kuɗin wata £12. Warware 12 + 0.10g = 20 yana ba 80."),
          c("20", false, "20 shine kuɗin yarjejeniya ta biyu. Ta farko tana daidai da ita idan 12 + 0.10g = 20, wanda ke ba g = 80."),
        ]),
      },
    ],
    summary: [
      "Ka iya neman gangara daga wurare biyu ka bayyana ta a matsayin saurin canji mai raka'a?",
      "Ka iya faɗin gangara da yankewar y daga y = mx + c ka kuma rarrabe yankewar biyu?",
      "Ka iya neman daidaiton layi daga wurare biyu ko wuri ɗaya da gangara?",
      "Ka iya amfani da gangarori masu kama da juna da na kusurwa ta 90° don neman wurin haɗuwa?",
      "Ka iya karanta gangara da yankewa daga zanen gaske tare da ma'anarsu?",
    ],
  },

  quadratics: {
    hook:
      "Wani lambu mai siffar murabba'i tsawonsa ya fi faɗinsa mita biyar, kuma yankinsa mita 24 murabba'i. Idan faɗin x ne, yanki shi ne x(x + 5) = 24. Buɗe baka yana ba da daidaiton murabba'i, kuma warware shi yana ba da darajar faɗin guda ɗaya kawai.",
    why:
      "Daidaiton murabba'i yana haɗa magana biyu lokacin da ɗaya ta dogara da murabba'in ɗayan, don haka zanensa ba layi madaidaici ba ne, lanƙwasa ce. Tushe shi ne inda lanƙwasar take ratsa layin x, kuma yana iya zama biyu, ɗaya ko babu. Saka a cikin baka, cika murabba'i da mai rarrabewa kowanne yana karanta wani fanni na lanƙwasar.",
    sections: [
      {
        heading: "Maganar murabba'i lanƙwasa ce; tushe shi ne inda lanƙwasar take ratsa layin x",
        paragraphs: [
          "Maganar murabba'i tana da x² a matsayin maɗaukaki mafi girma, kamar x² + 5x + 6. Zanen ta parabola ne, lanƙwasa mai santsi mai siffar U; idan coefficient na x² mai kyau ne tana buɗewa sama, idan mara kyau ne tana buɗewa ƙasa. Amsoshin daidaiton sune darajojin x inda lanƙwasar take ratsa layin x, wato inda maganar ta zama sifili. Waɗannan darajojin ana kiran su tushe ko yankewar x.",
          "Parabola na iya ratsa layin sau biyu, taɓawa sau ɗaya, ko ta kasa ratsawa, don haka daidaiton murabba'i yana da tushe biyu, ɗaya ko babu na gaske. A tsarin ax² + bx + c = 0, mai rarrabewa shi ne b² − 4ac. Mai rarrabewa mai kyau yana ba tushe biyu, sifili yana ba tushe ɗaya da aka maimaita, kuma mara kyau ba ya ba tushe na gaske. Zane da algebra dole su dace; sabani alama ce ta kuskure.",
        ],
        keyTerms: ["daidaiton murabba'i", "tushe", "mai rarrabewa", "parabola"],
        question: "Idan mai rarrabewa mara kyau ne, nawa ne tushen gaske na daidaiton murabba'i?",
        choices: [
          c("Babu ɗaya", true, "Babu tushen gaske na lambar mara kyau a ƙarƙashin tushen murabba'i, don haka parabola ba ta ratsa layin x ba."),
          c("Biyu", false, "Tushe biyu na gaske suna buƙatar mai rarrabewa mai kyau. Lambar mara kyau ba ta da tushen murabba'i na gaske."),
          c("Ɗaya da aka maimaita", false, "Tushe da aka maimaita yana faruwa idan mai rarrabewa sifili ne, ba mara kyau ba."),
          c("Huɗu", false, "Maɗaukarin murabba'i biyu ne, don haka tushen gaske zai iya zama biyu kawai."),
        ],
        why: "Mai rarrabewa mara kyau yana barin lambar mara kyau a ƙarƙashin tushen murabba'i, don haka babu tushen gaske.",
        rule: "Tushen gaske na daidaiton murabba'i shine yankewar x na parabola, kuma alamar mai rarrabewa tana gaya maka ko akwai tushe biyu, ɗaya ko babu.",
        formula: {
          notation: "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: tushe biyu na gaske\nΔ = 0: tushe ɗaya da aka maimaita\nΔ < 0: babu tushen gaske",
          meaning: "Mai rarrabewa shi ne ɓangaren da ke ƙarƙashin tushen murabba'i a cikin ka'idar murabba'i. Alamar sa tana ƙayyade sau nawa parabola take ratsa layin x.",
          example: "A x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. Parabola ba ta ratsa layin x kwata-kwata; cika murabba'i nasa (x − 3)² + 1 ne.",
        },
        quickGo: q("Menene mai rarrabewar x² + 2x + 5 = 0?", [
          c("−16", true, "a = 1, b = 2 da c = 5, don haka Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "Wannan yana ɗebewa a jere dabam: 20 − 4 = 16. Ka'idar b² − 4ac ce, wadda ke ba −16."),
          c("24", false, "Wannan yana ƙara 4 da 20. Ka'idar tana ɗebewa 4ac, don haka 4 − 20 = −16."),
          c("−24", false, "Wannan yana lissafin −4 − 20. Ɓangaren farko b² shine 4 mai kyau, don haka Δ = 4 − 20 = −16."),
        ]),
      },
      {
        heading: "Saka a cikin baka yana aiki domin ninki yana sifili ne kawai idan ɓangare sifili ne",
        paragraphs: [
          "Dokar sifili a ninkawa tana cewa idan ninkin magana biyu sifili ne, aƙalla ɗaya daga cikinsu dole ya zama sifili. Don haka idan (x + 2)(x + 3) = 0, ko x + 2 = 0 ko kuma x + 3 = 0, wanda ke ba x = −2 ko x = −3. Warware kowane baka yana ba da daidaito na layi, domin a can maɗaukarin x 1 ne. Wannan gaskiyar ita ce ke mai da daidaiton murabba'i ɗaya zuwa daidaiton layi biyu masu sauƙi.",
          "Saka a cikin baka yana juyar da faɗaɗawa. Faɗaɗa (x + 2)(x + 3) yana ba x² + 2x + 3x + 6 = x² + 5x + 6. Tsayayyen lamba 6 shine ninkin 2 da 3, kuma coefficient na tsakiya 5 shine jimlar su. Faɗaɗa baka baya hanya ce mai kyau ta duba. Dokar sifili a ninkawa tana aiki ne kawai idan ninki sifili ne, don haka fara sake sasanta daidaiton ya zama daidai da sifili.",
        ],
        keyTerms: ["dokar sifili a ninkawa", "daidaiton murabba'i", "daidaito na layi", "tsayayyen lamba"],
        question: "Warware (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 ko x = −3", true, "Saita kowane baka sifili: x + 2 = 0 yana ba −2, kuma x + 3 = 0 yana ba −3."),
          c("x = 2 ko x = 3", false, "Waɗannan su ne lambobin bakan da alamar da ba daidai ba. Saita bakan sifili, don haka x = −2 ko −3."),
          c("x = −2 kawai", false, "Dokar sifili a ninkawa tana nufin kowane ɗaya daga cikin maganganun na iya zama sifili, don haka tushen biyu amsoshi ne."),
          c("x = 5 ko x = 6", false, "5 da 6 suna zuwa daga coefficient na faɗaɗawa. Maimakon haka saita kowane baka sifili."),
        ],
        why: "Ninki sifili ne kawai idan ɗaya daga cikin maganganun sifili ne, don haka saita kowane baka daidai da sifili.",
        rule: "Idan ninkin maganganu sifili ne, aƙalla ɗaya daga cikinsu sifili ne, don haka saita kowane baka sifili ka warware.",
        formula: {
          notation: "(x + 2)(x + 3) = 0\nx + 2 = 0 ko x + 3 = 0\nx = −2 ko x = −3\nFaɗaɗawa: (x + 2)(x + 3) = x² + 5x + 6",
          meaning: "Tsayayyen lamba 6 ita ce 2 × 3 kuma coefficient na tsakiya 5 shi ne 2 + 3. Saita kowane baka sifili yana ba da tushe ɗaya.",
          example: "A x² + 7x + 12 = 0, 3 da 4 suna ninka zuwa 12 kuma suna ƙarawa zuwa 7, don haka (x + 3)(x + 4) = 0 kuma x = −3 ko −4.",
        },
        quickGo: q("Warware x² − 5x + 6 = 0.", [
          c("x = 2 ko x = 3", true, "Saka a cikin baka yana ba (x − 2)(x − 3) = 0. Bakan suna sifili a x = 2 da x = 3."),
          c("x = −2 ko x = −3", false, "Wannan yana juyar da alamar tushe. Bakan (x − 2)(x − 3) ne, don haka tushen suna da kyau."),
          c("x = 1 ko x = 6", false, "1 da 6 suna ninka zuwa 6 amma suna ƙarawa zuwa 7, ba 5 ba. Jimlar biyun dole ta zama −5."),
          c("x = 5 ko x = 6", false, "Waɗannan coefficient na daidaito ne, ba tushe ba. Saita bakan sifili maimakon."),
        ]),
      },
      {
        heading: "Cika murabba'i da mai rarrabewa suna amsa tambayoyi daban",
        paragraphs: [
          "Cika murabba'i yana sake rubuta maganar murabba'i a tsarin (x + p)² + q, wanda ke nuna wurin juyawa. Wurin juyawa shi ne mafi ƙanƙanta ko mafi girma a lanƙwasar, kuma layin tsakiyar siffa shi ne layin tsaye da ke ratsa shi. A y = (x + 3)² − 4, baka yana sifili a x = −3 inda darajar y ta fi ƙanƙanta −4, don haka koli shi ne (−3, −4).",
          "Mai rarrabewa yana amsar tambaya daban: nawa ne tushen gaske. Ba ya ba da koli. Mai rarrabewa mai kyau yana nufin tushe biyu, sifili yana nufin tushe ɗaya da aka maimaita, mara kyau kuma yana nufin babu tushen gaske. Idan an ɗebewa murabba'i, kamar 5 − (x − 2)², wurin juyawa shi ne mafi girma: a x = 2 daraja 5 ce. Zaɓi cika murabba'i don tambayar koli, ka zaɓi mai rarrabewa don tambayar adadin tushe.",
        ],
        keyTerms: ["cika murabba'i", "wurin juyawa", "koli", "layin tsakiyar siffa", "mai rarrabewa"],
        question: "Menene koli na y = (x + 3)² − 4?",
        choices: [
          c("(−3, −4)", true, "Baka yana sifili a x = −3 kuma a lokacin y = −4. Wannan shi ne mafi ƙanƙanta wuri na parabola mai buɗewa sama."),
          c("(3, −4)", false, "Baka x + 3 yana sifili a x = −3, ba a 3 ba. Alamar x tana juyar da alamar baka."),
          c("(−3, 4)", false, "Tsayayyen lamba a wajen baka −4 ce, don haka y −4 ne, ba 4 ba."),
          c("(4, −3)", false, "Wannan yana musanya daidaitawa kuma yana canza alamar. Koli shine (−3, −4)."),
        ],
        why: "Murabba'i yana sifili ne kawai a x = −3, inda daraja ta fi ƙanƙanta −4.",
        rule: "Cika murabba'i cikin tsarin (x + p)² + q yana ba da koli (−p, q), kuma mai rarrabewa yana ƙidaya adadin tushen gaske.",
        formula: {
          notation: "x² + 6x + 5 = (x + 3)² − 4\nKoli (−3, −4), mafi ƙanƙanta\nLayin tsakiyar siffa: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² yana da mafi girma 5 a x = 2",
          meaning: "Baka yana sifili a x = −p, kuma ƙarawa ko ɗebewa a wajen baka yana ƙayyade ko q mafi ƙanƙanta ne ko mafi girma.",
          example: "x² − 6x + 10 = (x − 3)² + 1 yana da koli (3, 1). Mai rarrabewar sa 36 − 40 = −4 ne, don haka babu tushen gaske.",
        },
        quickGo: q("Menene koli na y = (x − 5)² + 3?", [
          c("(5, 3)", true, "Baka yana sifili a x = 5 kuma a lokacin daraja 3 ce. An ƙara murabba'i, don haka shi ne mafi ƙanƙanta."),
          c("(−5, 3)", false, "Baka x − 5 yana sifili a x = 5, ba −5 ba. Alamar x tana juyar da alamar baka."),
          c("(5, −3)", false, "Tsayayyen lamba a wajen baka +3 ce, don haka y 3 ne."),
          c("(−5, −3)", false, "Alamomi biyu ba daidai suke ba. Koli shine (5, 3)."),
        ]),
      },
    ],
    summary: [
      "Ka iya haɗa tushen daidaiton murabba'i da yankewar x na parabola?",
      "Ka iya warware daidaiton murabba'i ta saka a cikin baka da dokar sifili a ninkawa?",
      "Ka iya nemo koli ta hanyar cika murabba'i?",
      "Ka iya faɗin adadin tushen gaske na daidaiton murabba'i ta amfani da mai rarrabewa?",
    ],
  },
};
