import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_09: Record<string, TaughtLesson> = {
  surds: {
    hook:
      "Wani fili mai siffar murabba'i yana da yanki mita murabba'i 2. Gefensa √2 mita ne. Me ya sa a ke riƙe √2 a cikin lissafi maimakon 1.414?",
    why:
      "Inda lissafi ya buƙaci juya murabba'i, surd yana riƙe da cikakkiyar daraja. Ka'idar ninka tushe da bambancin murabba'i biyu suna sauƙaƙawa, haɗawa, ninkawa da kuma kawar da surd daga ƙasa. Ka kusantar a ƙarshe sau ɗaya kawai.",
    sections: [
      {
        heading: "Cikakken tushe lamba ne, ba adadi ba",
        paragraphs: [
          "Tushen murabba'i na lamba shi ne darajar da idan aka ninka ta sau biyu a kanta za a samu wannan lambar: √9 = 3 domin 3² = 9. Tushen murabba'i na 2 ita ce lambar tabbatacce da murabbinta ya zama 2. Babu wani juzu'i da murabbinsa zai zama 2 daidai, don haka √2 lambar maras daidaito da juzu'i ce kuma adadinta na goma ba ya ƙarewa kuma ba ya maimaitawa. Tushen da aka bar shi a alamar tushe ana kiransa surd. Surd yana riƙe da cikakkiyar daraja, yayin da 1.414 kusanci ne kawai.",
          "Gefen √2 mita yana ba da yanki daidai da mita murabba'i 2. Idan ka kusantar da gefen zuwa 1.414, yanki yakan zama 1.999396, wanda ya ɗan yi ƙasa da 2 kuma kuskuren yana girma idan an ninka shi. Ana iya sauƙaƙa surd ba tare da kusanci ba: 72 = 36 × 2 kuma √36 = 6, don haka √72 = 6√2. Darajar ba ta canza ba; siffar rubutu kawai ta canza. Surd ita ce lambar da kanta, ba kwafinta da aka kusantar ba.",
        ],
        keyTerms: ["tushen murabba'i", "surd", "lambar maras daidaito da juzu'i"],
        question: "Wanne bayani game da √2 ne daidai?",
        choices: [
          c("Lambar maras daidaito da juzu'i ce, babu juzu'i da yake daidai da ita.", true, "Babu juzu'in da murabbinsa zai zama 2 daidai, don haka adadinta ba ya ƙarewa kuma ba ya maimaitawa."),
          c("Tana daidai da 1.414 daidai.", false, "1.414 kusanci ne kawai. Murabbinsa 1.999396 ne, ba 2 daidai ba."),
          c("Lambar daidaito ce domin adadinta yana maimaitawa.", false, "Adadin √2 ba ya ƙarewa kuma ba ya maimaitawa, don haka ba ta daidaito ba ce."),
          c("Ba lamba ba ce.", false, "√2 ita ce lambar tabbatacce da murabbinta 2, kuma kusan 1.414 ce."),
        ],
        why: "Babu juzu'in da murabbinsa zai zama 2, don haka √2 lambar maras daidaito da juzu'i ce kuma 1.414 kusanci ne kawai.",
        rule: "Surd yana riƙe da cikakkiyar tushe a siffar alamar tushe, kamar √2; adadinsa na goma kusanci ne kawai domin ba ya ƙarewa kuma ba ya maimaitawa.",
        formula: {
          notation: "Gefen √2: yanki = (√2)² = 2\nGefen 1.414: yanki = 1.414² = 1.999396\n√72 = √(36 × 2) = 6√2",
          meaning: "Surd ita ce cikakkiyar lambar, adadi kuma kusancinta ne. Sauƙaƙawa yana canza siffa, ba daraja ba.",
          example: "Kusantar √2 zuwa 1.414 yana rage yankin murabba'i kaɗan. A maimakon haka, √72 ya zama 6√2 kuma darajarsa ta kasance daidai.",
        },
        quickGo: q("Wanne daga cikinsu surd ne?", [
          c("√7", true, "7 ba shi da maɓallin murabba'i sai 1, kuma babu juzu'in da murabbinsa zai zama 7, don haka √7 surd ne."),
          c("√9", false, "√9 = 3 daidai, don haka lamba cikakkiya ce, ba surd ba."),
          c("√16", false, "√16 = 4 daidai, don haka lamba cikakkiya ce, ba surd ba."),
          c("√25", false, "√25 = 5 daidai, don haka lamba cikakkiya ce, ba surd ba."),
        ]),
      },
      {
        heading: "Ka'idar ninka tushe tana fitar da maɓallin murabba'i",
        paragraphs: [
          "Ka'idar ninka tushe tana cewa √(a × b) = √a × √b idan a da b sifili ne ko sama da sifili. Wannan gaskiya ce domin ninka gefen dama sau biyu a kansa yana ba da a × b, kuma ƙangarorin biyu ba su da kyau. Cikakken murabba'i lamba ce cikakkiya da aka ninka ta da kanta, kamar 36. Don haka maɓallin murabba'i yana fita daga tushe: √72 = √36 × √2 = 6√2. Zaɓar 9 × 8 yana ba da 3√8, wanda daidai ne amma bai cika sauƙaƙawa ba domin 8 yana riƙe da murabba'in 4.",
          "Ka'idar tana aiki ga ninkawa: √3 × √12 = √36 = 6, kuma √5 × √5 = 5. Lambar da ke gaban surd ita ce lambar ninka, kuma tana ninkawa da kanta: 2√3 × 4√5 = 8√15. Lambobin da ke gaba suna ninkawa tare, lambobin da ke cikin tushe kuma suna ninkawa tare. Maɓallin murabba'i mafi girma yana ba da siffar da ta fi sauƙi; ka tabbata babu maɓallin murabba'i sai 1 da ya rage a cikin tushe.",
        ],
        keyTerms: ["cikakken murabba'i", "maɓallin murabba'i", "surd"],
        question: "Sauƙaƙa √72.",
        choices: [
          c("6√2", true, "Maɓallin murabba'i mafi girma na 72 shi ne 36: √72 = √36 × √2 = 6√2."),
          c("3√8", false, "Wannan daidai ne amma bai cika sauƙaƙawa ba domin 8 yana riƙe da murabba'in 4. Ana iya mai da shi 6√2."),
          c("36√2", false, "√36 = 6 ne, ba 36 ba. Siffar da ta yi daidai ita ce 6√2."),
          c("8√3", false, "72 ba 64 × 3 ba ne, don haka 8√3 ba daidai ba ne. 36 × 2 yana ba da 6√2."),
        ],
        why: "Rubuta 72 a matsayin 36 × 2, sannan ka ɗauki tushen murabba'i na kowane maɓalli don samun 6√2.",
        rule: "√(a × b) = √a × √b idan a da b ba su da kyau; fitar da maɓallin murabba'i mafi girma don sauƙaƙa surd.",
        formula: {
          notation: "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning: "Maɓallin murabba'i yana fita daga tushe a matsayin tushensa cikakke. Lambar ninka da lambobin ciki suna ninkawa daban.",
          example: "36 cikakken murabba'i ne kuma tushensa 6, don haka 2 yana zama a cikin tushe. Duba cewa 2 ba shi da maɓallin murabba'i sai 1.",
        },
        quickGo: q("Sauƙaƙa √50.", [
          c("5√2", true, "Maɓallin murabba'i mafi girma na 50 shi ne 25: √50 = √25 × √2 = 5√2."),
          c("2√5", false, "Wannan ya musanya wurin lambar ninka da surd. √50 = √25 × √2 = 5√2, kuma 2√5 kusan 4.47 ne."),
          c("25√2", false, "√25 = 5 ne, ba 25 ba. Siffar da ta yi daidai ita ce 5√2."),
          c("10√2", false, "Murabbin 10√2 shine 200, ba 50 ba. Yi amfani da √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "Surd masu kama ne kawai ake iya haɗawa",
        paragraphs: [
          "Haɗawa tana aiki kamar tattara ɓangarori masu kama: 3√2 + 4√2 = 7√2 domin akwai kwafin √2 guda bakwai. Amma √2 + √3 ba √5 ba ce: da adadi √2 + √3 kusan 3.146 ne, yayin da √5 kusan 2.236 ne. Surd da ke da lamba ɗaya a ƙarƙashin tushe bayan sauƙaƙawa ana kiransa surd masu kama. Lambar da ke ƙarƙashin tushe ce kawai take tantance ko surd ɗin ya kama.",
          "Sauƙaƙa kowane surd da farko domin surd masu kama na iya ɓoyewa a cikin lambobi manya: √18 = 3√2 da √8 = 2√2, don haka √18 + √8 = 5√2. Canza lambar ninka ba ya canza surd. Idan ɓangaren ƙasa ya yi daidai, ka tattara lambobin ninka; idan bai yi ba, ka bar jimlar daidai yadda take. Wannan jimlar da ba a haɗa ba cikakkiyar amsa ce.",
        ],
        keyTerms: ["surd masu kama", "surd"],
        question: "Sauƙaƙa √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 kuma √8 = 2√2, don haka jimlar ita ce 5√2."),
          c("√26", false, "Ba a iya haɗa lambobin da ke ƙarƙashin tushe. Sauƙaƙa da farko: 3√2 + 2√2 = 5√2."),
          c("5√10", false, "Wannan ya ninka lambobin da ke cikin tushe kuma bai riƙe √2 ba. Jimlar ita ce 5√2."),
          c("6√2", false, "Sauƙaƙa kowane tushe da farko: √18 = 3√2 da √8 = 2√2. Sannan 3 + 2 = 5 ya ba da 5√2."),
        ],
        why: "Bayan sauƙaƙawa za ka samu 3√2 + 2√2, sannan ka haɗa lambobin ninka don samun 5√2.",
        rule: "Ka haɗa ko debe surd kawai idan sun kama: sauƙaƙa kowane tushe da farko, sannan ka tattara lambobin ninka na surd ɗaya.",
        formula: {
          notation: "3√2 + 4√2 = 7√2\n√2 + √3 ya kasance yadda yake\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\nDubawa: √18 ≈ 4.243, √8 ≈ 2.828, jimlar ≈ 7.071 = 5√2",
          meaning: "Surd yana aiki kamar ɓangare a aljebra: surd masu kama su ne ɓangarori ɗaya, kuma ana haɗa lambobin ninka. Surd da ba su kama ba ba sa haɗuwa a tushe ɗaya.",
          example: "√18 ≈ 4.243 da √8 ≈ 2.828, don haka jimlar kusan 7.071 ce, daidai da 5√2. Duba da adadi yana tabbatar da sauƙaƙawar.",
        },
        quickGo: q("Sauƙaƙa √75 + √12.", [
          c("7√3", true, "√75 = 5√3 kuma √12 = 2√3, don haka jimlar ita ce 7√3."),
          c("√87", false, "Ba a iya haɗa lambobin da ke ƙarƙashin tushe. Bayan sauƙaƙawa 5√3 + 2√3 = 7√3."),
          c("7√15", false, "Wannan ya haɗa lambobin ciki kuskure. Duka biyun ninkin √3 ne, don haka 7√3."),
          c("5√3", false, "Wannan ya riƙe √75 kawai. √12 = 2√3, don haka 5√3 + 2√3 = 7√3."),
        ]),
      },
      {
        heading: "Kawar da surd daga ƙasa yana riƙe da daraja",
        paragraphs: [
          "Ba a hana surd a cikin lambar ƙasa ba, amma irin wannan juzu'i yana da wahalar kwatantawa ko haɗawa. Kawar da surd daga ƙasa yana nufin rubuta juzu'in da lamba cikakkiya a ƙasa. Ana ninka sama da ƙasa da abu ɗaya, wanda ninka da 1 ne, don haka darajar ba ta canzawa. Misali, 6/√3: ninka sama da ƙasa da √3, ka samu 6√3/3 = 2√3.",
          "Ƙasa mai ɓangarori biyu kamar 3 + √2 tana buƙatar abu daban. Surd mai alaƙa shi ne ɓangarorin biyu da alamar tsakiya ta juya, a nan 3 − √2. Ninka su yana ba da 9 − 2 = 7 domin ɓangarorin tsallakewa suna soke juna; wannan shi ne bambancin murabba'i biyu: (a + b)(a − b) = a² − b². Saboda haka 1/(3 + √2) = (3 − √2)/7. Duba da adadi kafin da bayan don tabbatar darajar ba ta canza ba.",
        ],
        keyTerms: ["kawar da surd daga ƙasa", "surd mai alaƙa", "lambar ƙasa"],
        question: "Kawar da surd daga ƙasar 1/(3 + √2).",
        choices: [
          c("(3 − √2)/7", true, "Ninka sama da ƙasa da 3 − √2. Ƙasa tana zama 9 − 2 = 7, sama kuma 3 − √2."),
          c("(3 + √2)/7", false, "Dole a ninka saman da surd mai alaƙa 3 − √2, ba 3 + √2 ba. Amsar ita ce (3 − √2)/7."),
          c("(3 − √2)/9", false, "Ƙasa (3 + √2)(3 − √2) = 9 − 2 = 7 ne, ba 9 ba. Amsar ita ce (3 − √2)/7."),
          c("1/(3 − √2)", false, "Wannan ya canza daraja ba tare da ninka da surd mai alaƙa ba. Kawar da surd yana ba da (3 − √2)/7."),
        ],
        why: "Ninka sama da ƙasa da 3 − √2, wanda ke sa ƙasa ta zama 9 − 2 = 7.",
        rule: "Don kawar da surd daga ƙasa mai ɓangarori biyu, ninka sama da ƙasa da surd mai alaƙa wanda ke canza alamar tsakiya.",
        formula: {
          notation: "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning: "Ninka da siffa daidai da 1 yana canza siffa, ba daraja ba. Surd mai alaƙa yana cire surd daga ƙasa mai ɓangarori biyu.",
          example: "Ƙasa (3 + √2)(3 − √2) ita ce bambancin murabba'i biyu, don haka ɓangarorin surd suna sokewa kuma 9 − 2 = 7 ya rage. Adadinta kafin da bayan kusan 0.2265 ne.",
        },
        quickGo: q("Kawar da surd daga ƙasar 8/√2.", [
          c("4√2", true, "Ninka sama da ƙasa da √2: 8√2/2 = 4√2."),
          c("8√2", false, "Ƙasa ta zama 2, don haka 8√2 ya kamata a raba shi da 2 don samun 4√2."),
          c("4", false, "√2 yana nan a sama. Amsar daidai ita ce 4√2, ba 4 ba."),
          c("2√2", false, "8 ÷ 2 = 4, don haka amsar ita ce 4√2, ba 2√2 ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayanin abin da surd yake da kuma dalilin da ya sa cikakken tushe yake da kyau fiye da kusancin adadi a wasu lokuta?",
      "Ka iya sauƙaƙa tushen murabba'i ta fitar da maɓallin murabba'i mafi girma?",
      "Ka iya haɗa ko ninka surd da ka'ida daidai da tattara surd masu kama?",
      "Ka iya kawar da surd daga ƙasa mai ɓangare ɗaya ta ninka da surd ɗin kansa?",
      "Ka iya kawar da surd daga ƙasa mai ɓangarori biyu da surd mai alaƙa da kuma duba daraja?",
    ],
  },

  "completing-square": {
    hook:
      "Wani baranda murabba'i ne, x mita da x mita. Ana jera ɗiga biyu daidai, kowanne fadinsa mita 3, a gefuna biyu. Wani kusurwa murabba'i ya rage ba a cika ba. Me ya sa wannan kusurwa yake mai da siffar ta zama cikakken murabba'i?",
    why:
      "Hanyar cika murabba'i ba jerin matakai da za a haddace ba ce. Rabin lambar da ke ninka x shi ne fadin kowane ɗiga, kuma murabbin wannan rabin yana ba da kusurwar da ta ɓace. Siffar murabba'in da aka cika tana nuna wurin juyawa kuma tana warware daidaiton murabba'i.",
    sections: [
      {
        heading: "Murabba'i da ɗiga biyu daidai suna barin kusurwa a buɗe",
        paragraphs: [
          "x² + 6x ba cikakken murabba'i ba ne domin ba baka ɗaya da aka ninka da kansa ba ne. x² murabba'i ne mai gefe x, 6x kuma ɗiga biyu daidai ne, kowanne 3x. Raba 6 zuwa 3 + 3 yana ba da fadin kowane ɗiga, wanda shine rabin lambar da ke ninka x. Siffar tana da murabba'i ɗaya da ɗiga biyu, amma kusurwa murabba'i ɗaya a buɗe take. Don haka ba za a iya rubuta ta a matsayin baka ɗaya ba har yanzu.",
          "Kusurwar da ta ɓace mita 3 da mita 3 ce, yankinta kuma 9. Ka ƙara ta za ka samu x² + 6x + 9, wanda shi ne (x + 3)². Faɗaɗa (x + 3)² yana ba da x² + 3x + 3x + 9, waɗannan su ne ɓangarori huɗu ɗaya: murabba'in, ɗiga biyu da kusurwa. Neman wannan kusurwa shi ne hanyar cika murabba'i. An raba 6 biyu domin akwai ɗiga biyu daidai, sannan murabbin 3 ya ba da kusurwa.",
        ],
        keyTerms: ["cikakken murabba'i", "ɗiga biyu daidai", "kusurwa"],
        question: "Wanne lamba za a ƙara wa x² + 6x don ya zama cikakken murabba'i?",
        choices: [
          c("9", true, "Rabin 6 shi ne 3, kuma 3² = 9. Ƙara 9 yana ba da (x + 3)²."),
          c("6", false, "Shida ita ce lambar da ke ninka x. Kusurwar da ta ɓace ita ce murabbin rabin wannan lambar, 3² = 9."),
          c("3", false, "Uku shi ne fadin ɗiga, rabin 6. Yankin kusurwar da ta ɓace shi ne 3 × 3 = 9."),
          c("36", false, "Wannan ya yi murabbin cikakkiyar lambar 6. Ka raba biyu da farko, sannan ka yi murabba'i: 3² = 9."),
        ],
        why: "Gefen kusurwar da ta ɓace shi ne rabin lambar da ke ninka x, don haka yankinta 3² = 9 ne.",
        rule: "Don cika murabba'in x² + bx, ƙara murabbin rabin b.",
        formula: {
          notation: "x² + 6x\nRabin 6 = 3\n(x + 3)² = x² + 6x + 9\nKusurwa = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning: "Fadin kowane ɗiga shine rabin lambar da ke ninka x, kuma kusurwar ita ce murabbin wannan rabin fadi.",
          example: "Don x² + 10x, rabin 10 shi ne 5, sannan 5² = 25 ya ba da (x + 5)². Don x² − 8x, (−4)² = 16 ya ba da (x − 4)².",
        },
        quickGo: q("Wanne lamba za a ƙara wa x² + 14x don ya zama cikakken murabba'i?", [
          c("49", true, "Rabin 14 shi ne 7, kuma 7² = 49 yana ba da (x + 7)²."),
          c("14", false, "Goma sha huɗu ita ce lambar da ke ninka x. Kana buƙatar murabbin rabinta."),
          c("7", false, "Bakwai shi ne fadin ɗiga. Yankin kusurwar da ta ɓace shi ne 7² = 49."),
          c("196", false, "Wannan ya yi murabbin cikakkiyar lambar 14. Ka raba biyu da farko, sannan ka yi murabba'i: 7² = 49."),
        ]),
      },
      {
        heading: "Ka ƙara kusurwa, sannan ka cire ta",
        paragraphs: [
          "Wani lokaci ana ba da lamba maras x tun da farko. A x² + 6x + 5, lambar 5 ita ce ake kira lamba maras x. Don cika murabba'i, ƙara 9 sannan ka cire 9 a lokaci ɗaya: (x² + 6x + 9) − 9 + 5. Canje-canjen biyu suna sokewa, don haka darajar ba ta canzawa ga kowane x.",
          "Siffar murabba'in da aka cika ita ce (x + 3)² − 4 domin −9 + 5 = −4. Alamar rabin tana bin alamar ɓangaren da ke da x: a x² − 6x, siffar ita ce (x − 3)² kuma dole a cire 9. Kullum ka faɗaɗa don dubawa: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5.",
        ],
        keyTerms: ["lamba maras x", "faɗaɗa", "murabba'i"],
        question: "Rubuta x² + 6x + 5 a matsayin murabba'i da aka cika.",
        choices: [
          c("(x + 3)² − 4", true, "Ƙara da cire 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."),
          c("(x + 3)² − 9", false, "Wannan ya cire 9 amma ya manta da asalin +5. Dole a haɗa −9 + 5 = −4."),
          c("(x + 3)² + 5", false, "Wannan yana riƙe +5 ba tare da cire 9 da aka ƙara ba. Darajar za ta yi yawa."),
          c("(x + 6)² − 31", false, "An yi amfani da cikakkiyar lambar 6 a cikin baka maimakon rabinta. Rabin 6 shi ne 3."),
        ],
        why: "Ka ƙara kuma ka cire 9 a cikin baka, sannan ka haɗa −9 + 5 = −4.",
        rule: "Ka cika murabba'i ta ƙara da cire kusurwar, sannan ka haɗa sauran lambobin da ba su da x.",
        formula: {
          notation: "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning: "Ƙara da cire murabba'i ɗaya yana riƙe da jimlar daidai. Alamar cikin baka tana bin alamar ɓangaren da ke da x.",
          example: "A x² − 8x + 11, rabin −8 shi ne −4, murabbinsa kuma 16. Siffar ita ce (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Rubuta x² + 10x + 7 a matsayin murabba'i da aka cika.", [
          c("(x + 5)² − 18", true, "Rabin 10 shi ne 5 kuma 5² = 25. Sannan 7 − 25 = −18, don haka (x + 5)² − 18."),
          c("(x + 5)² − 25", false, "Wannan ya cire 25 amma ya manta da asalin +7. Dole a haɗa 7 − 25 = −18."),
          c("(x + 5)² + 7", false, "Wannan yana riƙe +7 kuma ya manta cire 25 da aka ƙara don cika murabba'i."),
          c("(x + 5)² − 7", false, "Lambar waje shine 7 − 25 = −18, ba −7 ba."),
        ]),
      },
      {
        heading: "Murabba'in da aka cika yana nuna wurin juyawa",
        paragraphs: [
          "Murabba'i ba ya zama maras kyau. A y = (x + 3)² − 4, (x + 3)² yana da ƙaramin daraja sifili, wanda ake samu a x = −3. Don haka ƙaramin darajar duka ita ce −4 kuma wurin juyawa shi ne (−3, −4). Layin tsaye da ke wucewa ta wurin juyawa shi ne layin daidaitawa, a nan x = −3, kuma hangen yana kama da madubi a ɓangarorin biyu.",
          "Idan an cire murabba'in, wurin juyawa shi ne babban daraja. A y = 5 − (x − 2)², murabba'in yana da ƙarancin sifili kuma ana cire shi, don haka a x = 2 daraja mafi girma ita ce 5. Alamar da ke gaban baka tana tantance ko wurin juyawa ƙarami ne ko babba, alamar cikin baka kuma tana ba da akasin alamar x a wurin juyawa.",
        ],
        keyTerms: ["wurin juyawa", "layin daidaitawa"],
        question: "Menene ƙaramin darajar y = (x + 3)² − 4?",
        choices: [
          c("−4", true, "A x = −3 murabba'in sifili ne, sannan ƙaramin darajar y ita ce −4."),
          c("3", false, "Uku yana da alaƙa da x a wurin juyawa, ba ƙaramin daraja ba. x = −3 kuma y = −4."),
          c("−3", false, "−3 ita ce x a inda aka samu ƙaramin daraja, ba ƙaramin daraja kanta ba."),
          c("4", false, "Lambar ita ce −4, don haka ƙaramin daraja −4 ne, ba 4 ba."),
        ],
        why: "A x = −3 baka tana sifili, don haka ƙaramin darajar y ita ce −4.",
        rule: "Murabba'in da aka cika (x + p)² + q yana da wurin juyawa a (−p, q); idan an ƙara baka shi ne ƙarami, idan an cire shi shi ne babba.",
        formula: {
          notation: "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nA x = −3: ƙarami −4 → wurin juyawa (−3, −4)\nLayin daidaitawa: x = −3\ny = 5 − (x − 2)² yana da babba 5 a x = 2",
          meaning: "Baka tana iya zama sifili amma ba ta iya zama maras kyau ba. Lambar da ke bayan baka ita ce ke tantance ƙarami ko babba.",
          example: "A y = (x − 4)² − 5, baka tana sifili a x = 4, don haka ƙarami −5 ne kuma wurin juyawa (4, −5).",
        },
        quickGo: q("Menene babban darajar y = 7 − (x − 1)²?", [
          c("7", true, "A x = 1 murabba'in sifili ne, kuma cire sifili yana barin babban daraja 7."),
          c("1", false, "Ɗaya ita ce x a inda aka samu babban daraja, ba babban daraja ba."),
          c("−1", false, "Idan an cire murabba'i y ba zai wuce 7 ba. Babban daraja 7 ne."),
          c("6", false, "Shida ita ce daraja a x = 0, ba babba ba. A x = 1 murabba'in sifili ne, don haka 7."),
        ]),
      },
      {
        heading: "Wannan mataki ɗaya yana warware daidaito",
        paragraphs: [
          "Daidaiton murabba'i da ba a iya warwarewa ta hanyar fitar da maɓalli ana iya warware shi da cika murabba'i. A x² + 4x + 1 = 0, rubuta gefen hagu a matsayin (x + 2)² − 3 = 0, don haka (x + 2)² = 3. Kowane lamba tabbatacce yana da tushen murabba'i biyu, ɗaya tabbatacce ɗaya maras kyau, don haka x + 2 = √3 ko x + 2 = −√3. Hakan yana ba da x = −2 + √3 ko x = −2 − √3. Idan ka ɗauki tushen tabbatacce kawai, ka rasa amsa ɗaya.",
          "Ka'idar murabba'i ita ce wannan hanya ɗaya da aka yi da haruffa a, b, c. Domin daidaiton murabba'i yana da tushe biyu, ka'idar tana ɗauke da ±. Sassan da ke ƙarƙashin tushe shi ne mai rarrabewa, wanda ke tantance ko daidaiton yana da tushe biyu, ɗaya maimaitacce, ko babu tushe na gaske. Tushen da aka rubuta da surd amsa ce cikakkiya kuma ana iya barin sa haka.",
        ],
        keyTerms: ["daidaiton murabba'i", "tushen murabba'i", "mai rarrabewa"],
        question: "Warware x² + 4x + 1 = 0 ta cika murabba'i.",
        choices: [
          c("x = −2 ± √3", true, "Cika murabba'i yana ba da (x + 2)² = 3, don haka x + 2 = ±√3 kuma x = −2 ± √3."),
          c("x = −2 ± 3", false, "Murabba'in yana daidai da 3, don haka ka ɗauki tushen murabba'i na 3, ba 3 kanta ba."),
          c("x = 2 ± √3", false, "Alamar x tana akasin baka: x + 2 = ±√3 yana ba da x = −2 ± √3."),
          c("x = −4 ± √3", false, "Rabin 4 shi ne 2, don haka baka (x + 2)² ce, ba (x + 4)² ba."),
        ],
        why: "Cika murabba'i ya keɓe murabba'in, sannan ka ɗauki tushen tabbatacce da maras kyau.",
        rule: "Don warwarewa ta cika murabba'i, ka keɓe murabba'in, ka ɗauki tushe biyu, sannan ka sauƙaƙa kowane amsa.",
        formula: {
          notation: "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning: "Matsar da lamba maras x yana barin murabba'in shi kaɗai. Ɗaukar tushe biyu yana ba da amsoshi biyu, waɗanda ake rubuta da ±.",
          example: "A x² + 6x + 2 = 0, cika murabba'i yana ba da (x + 3)² = 7, don haka x = −3 + √7 ko x = −3 − √7.",
        },
        quickGo: q("Warware x² + 2x − 4 = 0 ta cika murabba'i.", [
          c("x = −1 ± √5", true, "Rabin 2 shi ne 1, don haka (x + 1)² − 1 − 4 = 0 ya ba da (x + 1)² = 5 kuma x = −1 ± √5."),
          c("x = 1 ± √5", false, "Baka x + 1 = 0 tana ba da x = −1, don haka alamar 1 maras kyau ce."),
          c("x = −1 ± 5", false, "Murabba'in yana daidai da 5, don haka ka ɗauki tushen murabba'i na 5, ba 5 kanta ba."),
          c("x = −2 ± √5", false, "Rabin 2 shi ne 1, don haka baka (x + 1)² ce, ba (x + 2)² ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayanin dalilin da ake amfani da rabin lambar da ke ninka x a hanyar cika murabba'i?",
      "Ka iya rubuta daidaiton murabba'i a matsayin murabba'i da aka cika ta ƙara da cire kusurwa?",
      "Ka iya karanta wurin juyawa da layin daidaitawa daga murabba'in da aka cika?",
      "Ka iya warware daidaito ta cika murabba'i da ɗaukar amsoshi biyu?",
    ],
  },
};
