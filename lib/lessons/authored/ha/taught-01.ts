import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    hook:
      "Wani ma'aikacin shago ya karanta farashin a bayyane: arba'in da biyar, ba huɗu da biyar ba. Lambobi biyun nan suna da siffa ɗaya a kan takardar. Wurin da suka tsaya shi ne ya ba su daraja dabam. Me yake canza darajar lamba?",
    why:
      "Lambaran da aka rubuta ba jerin lambobi ba ne kawai. Kowane gida yana da darajarsa ta dindindin, kuma lambar da ke cikin gidan tana faɗin adadin wannan daraja. Wannan ka'ida ɗaya ce ke barin alamomi goma su rubuta kowace lamba da kake so. Ita ce kuma ke sa ɗauka, adadin goma da kwatanta lambobi su yi aiki.",
    sections: [
      {
        heading: "Kowane gida yana da darajarsa",
        paragraphs: [
          "Kowace lamba a cikin adadi tana ƙirga adadin gidanta. A cikin 4,782, lambar 4 tana nufin dubu huɗu, 7 tana nufin ɗari bakwai, 8 tana nufin goma takwas, 2 kuma tana nufin biyu ɗaya. Haɗa waɗannan adadin zai ba ka lambar kanta. Idan lambar ta koma wani gida, darajarta tana canzawa. Surar lambar ba ta ba ta ma'ana ba; darajar wuri ce ke ba ta ma'ana.",
          "Rubuta lamba a matsayin adadin gidajenta shi ake kira sifar faɗaɗa. Misali, 4,782 = 4,000 + 700 + 80 + 2. Kafin ka karanta dukan lamba, karanta kowane gida da ƙarfi domin darajar kowace lamba ta bayyana. Gidan ne yake yanke shawarar abin da lambar take ƙirgawa: 7 a gidan goma yana nufin saba'in, amma a gidan dubu yana nufin dubu bakwai.",
        ],
        keyTerms: ["darajar wuri", "gida", "lamba"],
        question: "Menene darajar 7 a cikin 4,782?",
        choices: [
          c("700", true, "7 yana cikin gidan ɗari, don haka yana ƙirga ɗari bakwai."),
          c("7", false, "Bakwai ita ce lambar kawai. Gidanta ne ya sa ta zama ɗari bakwai."),
          c("70", false, "Wannan gidan goma ne, inda 8 yake. 7 yana gida ɗaya zuwa hagu."),
          c("7,000", false, "Wannan gidan dubu ne, inda 4 yake."),
        ],
        why: "Darajar lamba tana zuwa daga gidanta. A nan akwai ɗari bakwai, goma takwas da dubu huɗu.",
        rule: "Darajar lamba ita ce lambar da aka ninka da darajar gidanta.",
        formula: {
          notation: "4,782 = 4,000 + 700 + 80 + 2\n605 = 600 + 5\n4 dubu, 7 ɗari, 8 goma, 2 ɗaya",
          meaning:
            "Sifar faɗaɗa tana rubuta darajar kowane gida. Gidan da yake da sifili ba ya ƙara komai a tarawa, amma yana riƙe wurinsa a lambar da aka rubuta.",
          example:
            "A cikin 4,782, 7 yana ƙirga ɗari bakwai domin yana gida na uku daga dama, wato gidan ɗari.",
        },
        quickGo: q("Menene darajar 9 a cikin 2,940?", [
          c("900", true, "9 yana cikin gidan ɗari, don haka darajarsa ɗari tara ce."),
          c("90", false, "Wannan gidan goma ne, inda 4 yake."),
          c("9", false, "9 yana gida uku daga dama, don haka darajarsa ta fi ɗaya nisa."),
          c("9,000", false, "Wannan gidan dubu ne, inda 2 yake."),
        ]),
      },
      {
        heading: "Kowane gida ya ninki gidan da ke hannun damarsa sau goma",
        paragraphs: [
          "Darajar kowane gida sau goma ce ta gidan da ke hannun damarsa. Goma ɗaya suna yin goma ɗaya, goma goma suna yin ɗari ɗaya, goma ɗari kuma suna yin dubu ɗaya. Motsa lamba gida ɗaya zuwa hagu, darajarta ta ninka sau goma. Motsa ta gida ɗaya zuwa dama, darajarta ta rabu da goma.",
          "Wannan tsari yana ci gaba a hannun dama na digon goma. Gida na farko bayan digon yana ƙirga goma bisa goma, na gaba yana ƙirga ɗari bisa ɗari, kowanne kuma ɗaya bisa goma na gidan da ke hagu. Digon goma yana nuna inda gidan ɗaya yake ƙarewa. Ba katanga ba ce tsakanin lambobi biyu dabam. Shi ya sa ɗauka yake aiki: goma ɗaya suna canzawa zuwa goma ɗaya a gida na gaba.",
        ],
        keyTerms: ["gida", "digon goma", "goma"],
        question: "Goma nawa ne ke cikin ɗari ɗaya?",
        choices: [
          c("10", true, "Ɗari ɗaya ƙungiyoyi goma ne na goma ɗaya, don haka goma goma suna yin ɗari ɗaya."),
          c("100", false, "Wannan adadin ɗaya ne a cikin ɗari ɗaya, ba adadin goma ba."),
          c("1", false, "Goma ɗaya daidai yake da 10. Ɗari ɗaya yana da kwafinsa goma."),
          c("1,000", false, "Dubu ɗaya goma ɗari ne, don haka yana da ɗari goma a ciki."),
        ],
        why: "Kowane gida sau goma ne na gidan da ke damarsa, don haka ɗari ɗaya yana da goma goma.",
        rule: "Motsa gida ɗaya zuwa hagu yana ninka darajar lamba sau goma; motsa zuwa dama yana raba ta da goma.",
        formula: {
          notation: "1 ɗari = 10 goma = 100 ɗaya\n3.5 = 3 ɗaya + 5 bisa goma = 3.50\n7.04 = 7 ɗaya + 0 bisa goma + 4 bisa ɗari",
          meaning:
            "Darajar wuri tana ci gaba bayan digon goma: goma bisa goma, sannan ɗari bisa ɗari. Sifili a ƙarshe ba ya ƙara daraja.",
          example:
            "A cikin 3.5, 5 yana ƙirga biyar bisa goma domin yana gida na farko bayan digon goma.",
        },
        quickGo: q("Menene darajar 6 a cikin 1.268?", [
          c("6 bisa ɗari", true, "6 yana gida na biyu bayan digon goma, don haka yana ƙirga shida bisa ɗari, wato 0.06."),
          c("6 bisa goma", false, "Gidan goma bisa goma shi ne na farko bayan digon, inda 2 yake."),
          c("6 ɗaya", false, "Gidan ɗaya yana hagu na digon goma, inda 1 yake."),
          c("6 bisa dubu", false, "Gidan dubu bisa dubu yana gida ɗaya zuwa dama, inda 8 yake."),
        ]),
      },
      {
        heading: "Sifili yana riƙe gida a buɗe",
        paragraphs: [
          "Sifili da ke tsakiyar lamba yana riƙe sauran lambobin a gidajensu. Wurin zama ne, ba adadi ba. A cikin 3,040, sifili yana riƙe gidan ɗari a buɗe. Idan ka cire shi, dukkan lambobin da ke hagu suna koma dama: 3,040 ya zama 340, wanda wata lamba ce dabam. Don haka sifili a matsayin mai riƙe wuri yana kiyaye tsarin darajar wuri.",
          "Kada ka yanke shawarar wace lamba ta fi girma ta hanyar ƙirga lambobi. Nemo gidan farko daga hagu inda lambobin biyu suka bambanta, sannan ka kwatanta a can. Darajar wannan gida ɗaya ta fi dukkan gidajen da ke damarsa tare. Idan lambobin sun yi daidai ne kawai ka matsa gida ɗaya zuwa dama.",
        ],
        keyTerms: ["darajar wuri", "lamba", "mai riƙe wuri"],
        question: "Wace lamba ce dubu uku da arba'in?",
        choices: [
          c("3,040", true, "3 yana gidan dubu, sifili yana riƙe gidan ɗari a buɗe, 4 kuma yana gidan goma."),
          c("340", false, "Wannan ba shi da gidan dubu. Lambobin sun koma dama lokacin da aka cire sifilin."),
          c("3,004", false, "A nan sifili yana gidan goma, 4 kuma yana gidan ɗaya: dubu uku da huɗu."),
          c("30,040", false, "A nan 3 yana gidan dubu goma: dubu talatin da arba'in."),
        ],
        why: "Sifili a gidan ɗari yana riƙe 3 a gidan dubu da 4 a gidan goma.",
        rule: "Sifili yana riƙe gida a buɗe, kuma gidan farko da ya bambanta daga hagu shi ne ke yanke shawarar wace lamba ta fi girma.",
        formula: {
          notation: "3,040 = 3,000 + 40\n3,400 = 3,000 + 400\ndon haka 3,040 < 3,400\n4,099 < 4,100 (gidan ɗari: 0 < 1)",
          meaning:
            "Sifar faɗaɗa tana nuna yadda sifili yake riƙe gidan ɗari a buɗe. Kwatantawa daga hagu, gidan farko da ya bambanta shi ne ke ba da amsar.",
          example:
            "Duka 4,099 da 4,100 suna da dubu huɗu. A gidan ɗari, 0 yana fuskantar 1, don haka 4,100 ya fi girma.",
        },
        quickGo: q("Wanne ya fi girma: 4,099 ko 4,100?", [
          c("4,100", true, "Dubu sun yi daidai. A gidan ɗari, 1 ya fi 0 girma, don haka 4,100 ya fi girma."),
          c("4,099", false, "99 yana kama da babba, amma goma da ɗaya ne kawai. Gidan ɗari ne ke yanke hukunci farko."),
          c("Dukkansu daidai suke", false, "Akwai bambancin 1 a tsakaninsu. A 4,099 gidan ɗari 0 ne, a 4,100 kuma 1."),
          c("Ba za a iya saninsa ba", false, "Kwatanta gida-gida daga hagu. Bambanci na farko yana gidan ɗari."),
        ]),
      },
    ],
    summary: [
      "Za ka iya faɗin darajar kowace lamba daga gidanta?",
      "Za ka iya bayyana dalilin da ya sa motsa gida ɗaya zuwa hagu yake ninka daraja sau goma?",
      "Za ka iya kwatanta lambobi gida-gida, ka mai da sifili mai riƙe wuri?",
    ],
  },

  multiplication: {
    hook:
      "Wani zaure yana da layuka goma sha huɗu na kujeru ashirin da uku. Babu wanda yake ƙirga kowace kujera. Kujerun suna yin murabba'i mai sauƙin yankewa: goma layuka na ashirin da uku, da huɗu layuka na ashirin da uku. Wace dabara ce wannan yanke yake ba mu?",
    why:
      "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado. Raba lamba bisa darajar wuri yana mai da ninkawa mai wahala sauƙin ninkawa biyu, sannan a haɗa sassan. Darajar wuri kuma tana bayyana dalilin da ya sa samfurin ɓangare na goma yake motsawa gida ɗaya zuwa hagu, da kuma dalilin da ya sa ninka da lamba ƙasa da ɗaya yake sa samfur ya zama ƙarami.",
    sections: [
      {
        heading: "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado",
        paragraphs: [
          "Ninkawa tana haɗa ƙungiyoyi daidai gwargwado. Ƙungiyoyi huɗu na uku suna yin goma sha biyu, wanda daidai yake da 3 + 3 + 3 + 3. Jerin gida yana nuna waɗannan ƙungiyoyi a matsayin layuka da ginshiƙai, kamar layuka huɗu na kujeru uku. Maɓallan lamba su ne lambobin da ake ninkawa tare, samfur kuma shi ne jimlar ƙirgawa.",
          "Teburin ninkawa yana adana waɗannan gaskiyar, don haka ba a sake gina kowane samfur daga farko ba. Ninkawa tana da ka'idar juye-juye: canza tsarin maɓallan ba ya canza samfur, don haka 4 × 3 da 3 × 4 dukkansu 12 ne. Sanin tsari biyu yana ba da gaskiyar ɗaya a hanyoyi biyu.",
        ],
        keyTerms: ["maɓallan lamba", "samfur", "jerin gida"],
        question: "A kan tebur akwai layuka huɗu, kowane yana da kofuna 3. Jimlar kofuna nawa ne?",
        choices: [
          c("12", true, "Ƙungiyoyi huɗu na uku suna yin 4 × 3 = 12 kofuna."),
          c("7", false, "Bakwai ita ce 4 + 3, wadda ke haɗa layi ɗaya da ƙungiya ɗaya kawai. A nan ƙungiyoyi huɗu ne na uku."),
          c("4", false, "Huɗu adadin layuka ne, ba jimlar kofunan ba."),
          c("3", false, "Uku adadin kofuna a layi ɗaya ne, ba a cikin layuka huɗu ba."),
        ],
        why: "Ƙungiyoyi huɗu daidai gwargwado na uku suna yin goma sha biyu; 4 + 3 yana haɗa lambobi biyu kawai ba daidai ba.",
        rule: "Ninkawa tana ƙirga adadin ƙungiyoyi daidai gwargwado, kuma canza tsarin maɓallan biyu ba ya canza samfur.",
        formula: {
          notation: "Ƙungiyoyi 4 na 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nmaɓalli × maɓalli = samfur\n6 × 7 = 7 × 6 = 42",
          meaning:
            "Maɓalli ɗaya yana ƙirga adadin ƙungiyoyi, ɗayan kuma girman kowace ƙungiya. Samfur shi ne jimlar ƙirgawa.",
          example:
            "Layuka shida na kujeru bakwai suna yin kujeru 42. Layuka bakwai na kujeru shida ma 42 ne, domin tsarin maɓallan ba shi da muhimmanci.",
        },
        quickGo: q("Wanne lissafi ne ke nuna ƙungiyoyi 5 na 6?", [
          c("5 × 6", true, "Ƙungiyoyi biyar daidai gwargwado na shida suna ba da samfur 5 × 6."),
          c("5 + 6", false, "Tarawa tana haɗa ƙungiya ɗaya ta biyar da ƙungiya ɗaya ta shida. A nan akwai ƙungiyoyi biyar na shida."),
          c("6 − 5", false, "Ɗebewa tana neman bambanci. Ba ta ƙirga ƙungiyoyi daidai gwargwado ba."),
          c("6 ÷ 5", false, "Rabawa tana raba adadi. Ƙungiyoyi biyar na shida ninkawa ce."),
        ]),
      },
      {
        heading: "Raba bisa darajar wuri",
        paragraphs: [
          "Don ninka babbar lamba, raba ta bisa darajar wuri sannan ka ninka kowane ɓangare da maɓalli ɗaya. A 23 × 4, raba 23 zuwa 20 da 3. Sannan 20 × 4 = 80 da 3 × 4 = 12, kuma 80 + 12 = 92. Ka'idar rarrabawa tana ba da hujjar wannan mataki: maɓallin yana kaiwa kowane ɓangare na lambar da aka raba.",
          "Hanyar jadawali tana zana wannan rarrabuwar a matsayin murabba'i da aka yanke zuwa ɓangarori biyu. Samfurin yanki yana nuna ɓangarori ɗaya. Gajeren ninkawa yana rubuta wannan lissafin a gida. Idan 3 × 4 ya ba da goma sha biyu, rubuta 2 a gidan ɗaya ka ɗauki goma ɗaya zuwa gidan goma. Ɗauka yana nufin musanya goma ɗaya da goma ɗaya, don haka gidajen suna riƙe darajarsu. Samfuran ɓangare su ne 80 da 12.",
        ],
        keyTerms: ["darajar wuri", "ka'idar rarrabawa", "hanyar jadawali", "ɗauka"],
        question: "Nawa ne 23 × 4?",
        choices: [
          c("92", true, "Raba 23 zuwa 20 da 3. Sannan 20 × 4 = 80 da 3 × 4 = 12, kuma 80 + 12 = 92."),
          c("83", false, "Wannan yana haɗa 3 × 4 = 12 ba daidai ba ko kuma ya rasa goma. Cikakken samfur shi ne 80 + 12 = 92."),
          c("86", false, "Wannan yana kama da ninka sau biyu. Ninka kowane ɓangare da 4: 80 + 12 = 92."),
          c("812", false, "Wannan yana rubuta samfuran ɓangare biyu kusa ba tare da haɗa su ba: 80 da 12 ba za su zauna a gida ɗaya ba."),
        ],
        why: "Raba 23 zuwa 20 da 3, ninka kowane ɓangare da 4, sannan ka haɗa samfuran.",
        rule: "Don ninka bisa darajar wuri, raba lamba zuwa ɓangarorin gidajenta, ninka kowane ɓangare da maɓalli ɗaya, sannan ka haɗa su.",
        formula: {
          notation: "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning:
            "Ka'idar rarrabawa tana ninka kowane ɓangare na lambar da aka raba da maɓallin. Haɗa ɓangarorin biyu yana dawo da cikakken samfur.",
          example:
            "A 34 × 6, ninka 30 da 6 ka sami 180, sannan ninka 4 da 6 ka sami 24. Haɗa su zai ba ka 204.",
        },
        quickGo: q("Nawa ne 47 × 3?", [
          c("141", true, "Raba 47 zuwa 40 da 7. Sannan 40 × 3 = 120, 7 × 3 = 21, kuma 120 + 21 = 141."),
          c("121", false, "Wannan yana haɗa 120 + 1. Ɓangaren ɗaya shi ne 7 × 3 = 21, ba 1 ba."),
          c("147", false, "Wannan yana ɗaukar 7 × 3 a matsayin 27. Daidai ɓangaren ɗaya 21 ne, kuma 120 + 21 = 141."),
          c("132", false, "Wannan yana haɗa 12 maimakon 21 don ɓangaren ɗaya. 40 × 3 = 120 da 7 × 3 = 21."),
        ]),
      },
      {
        heading: "Samfurin ɓangare na biyu yana motsawa gida ɗaya zuwa hagu",
        paragraphs: [
          "A 23 × 14, raba 14 zuwa 10 da 4. Layuka goma na 23 suna yin 230, layuka huɗu kuma suna yin 92. Waɗannan su ne samfurin ɓangare, jimlarsu kuma 322 ce. 1 a cikin 14 yana gidan goma, don haka yana ƙirga goma, ba ɗaya ba. Shi ya sa samfurin ɓangare na biyu yake motsawa gida ɗaya zuwa hagu a hanyar rubutu.",
          "Cikakken samfurin yanki yana da ɓangarori huɗu: goma na ashirin, goma na uku, huɗu na ashirin da huɗu na uku. Darajarsu ita ce 200, 30, 80 da 12, waɗanda idan aka haɗa su kuma suna ba da 322. Kowace lamba tana haɗuwa da kowace lamba, don haka ɓangarorin huɗu sun cika dukan murabba'in.",
        ],
        keyTerms: ["samfurin ɓangare", "gida", "samfurin yanki"],
        question: "Nawa ne 23 × 14?",
        choices: [
          c("322", true, "23 × 10 = 230 da 23 × 4 = 92, don haka 230 + 92 = 322."),
          c("115", false, "Wannan yana haɗa 23 da 92. Samfurin goma 230 ne, ba 23 ba, domin 1 a cikin 14 yana da darajar goma."),
          c("230", false, "Wannan samfurin ɓangare na goma ne kawai. Har yanzu dole a haɗa 92 na ɓangaren ɗaya."),
          c("92", false, "Wannan samfurin ɓangare na ɗaya ne kawai. Ya rasa layuka goma na 23."),
        ],
        why: "1 a cikin 14 yana ƙirga goma, don haka 23 × 10 = 230 shine samfurin ɓangare na farko, sannan 23 × 4 = 92.",
        rule: "Idan ka ninka da lamba mai lambobi biyu, kowane lamba yana ninka dukan lambar da ke sama, kuma samfurin goma yana motsawa gida ɗaya zuwa hagu.",
        formula: {
          notation: "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning:
            "Raba 14 zuwa 10 da 4 yana ba da samfuran ɓangare biyu. Samfurin goma ya fi sau goma girma, don haka yana motsawa gida ɗaya zuwa hagu.",
          example:
            "A 34 × 12, kwafi goma na 34 suna yin 340, kwafi biyu kuma suna yin 68. Haɗa su zai ba ka 408.",
        },
        quickGo: q("Nawa ne 17 × 13?", [
          c("221", true, "17 × 10 = 170 da 17 × 3 = 51, don haka 170 + 51 = 221."),
          c("68", false, "Wannan yana haɗa 17 da 51. Samfurin goma 170 ne, sau goma na 17, ba 17 ba."),
          c("201", false, "Duba haɗin: 170 + 51 = 221, ba 201 ba."),
          c("191", false, "Wannan yana haɗa 170 + 21. Samfurin ɗaya 17 × 3 = 51 ne, ba 21 ba."),
        ]),
      },
      {
        heading: "Yi hasashen girman kafin ka lissafta",
        paragraphs: [
          "Ninkawa ba koyaushe take sa lamba ta zama babba ba. Idan maɓallin yana ƙasa da ɗaya, samfur yana ƙasa da maɓallin ɗaya, domin ninka da juzu'i na adadi yana ɗaukar wani ɓangare na adadin. Rabin rabi shine rubu'i, don haka 0.5 × 0.5 = 0.25. Maɓallin da ya fi ɗaya yana sa samfur ya fi girma.",
          "A adadi na goma, ninka lambobin a matsayin cikakkun lambobi sannan ka ƙirga jimlar wuraren goma a maɓallan biyu ka sanya digon goma. Sannan kwatanta girman. A 0.4 × 0.6, huɗu ninki shida 24 ne, kuma wuraren goma biyu suna ba da 0.24, wanda ya ƙasa da 0.4 kamar yadda ya kamata. Kimantawa tana kama digon da aka sanya a waje mara kyau.",
        ],
        keyTerms: ["maɓalli", "wuraren goma", "kimantawa"],
        question: "Wanne samfur dole ya ƙasa da 0.4?",
        choices: [
          c("0.4 × 0.6", true, "Maɓallin 0.6 ƙasa yake da ɗaya, don haka shida bisa goma na 0.4 yana sa samfur ya ƙasa da 0.4."),
          c("0.4 × 1.5", false, "Maɓallin 1.5 ya fi ɗaya girma, don haka samfur ya fi 0.4 girma."),
          c("0.4 × 2", false, "Ninka da 2 yana ninka 0.4 sau biyu, don haka samfur ya fi girma."),
          c("0.4 × 1.2", false, "Maɓallin 1.2 ya fi ɗaya girma, don haka samfur ya fi 0.4 girma."),
        ],
        why: "Maɓallin da ya ƙasa da ɗaya yana ɗaukar wani ɓangare na maɓallin ɗaya, don haka samfur yana ƙarami.",
        rule: "Ninka da lamba ƙasa da ɗaya yana sa samfur ya ƙasa da maɓallin ɗaya, ninka da lamba sama da ɗaya kuma yana sa samfur ya fi girma.",
        formula: {
          notation: "0.4 × 0.6:\n4 × 6 = 24\n1 + 1 = 2 wuraren goma\n0.4 × 0.6 = 0.24\n0.24 < 0.4 domin 0.6 < 1\n0.5 × 0.5 = 0.25",
          meaning:
            "Wuraren goma na maɓallan suna haɗuwa. Kimantawa tana kallon maɓallan: ƙasa da ɗaya yana sa samfur ƙarami, sama da ɗaya kuma babba.",
          example:
            "Rabin rabi shine rubu'i, don haka 0.5 × 0.5 = 0.25, wanda ya ƙasa da maɓallan biyu. Ninka 0.5 da 2 yana ba da 1, wanda ya fi girma.",
        },
        quickGo: q("Ba tare da lissafta ba, 0.7 × 0.8 ya fi 0.7 ko ya ƙasa da 0.7?", [
          c("Ya ƙasa da 0.7", true, "Maɓallin 0.8 ya ƙasa da ɗaya, don haka 0.7 × 0.8 takwas bisa goma na 0.7 ne, wanda ya ƙasa da 0.7."),
          c("Ya fi 0.7", false, "Maɓallin da ya ƙasa da ɗaya yana ɗaukar wani ɓangare na lambar. Baya ƙara ta."),
          c("Daidai yake da 0.7", false, "Ninka da 0.8 yana canza adadi, idan maɓallin ɗaya ba sifili ba ne."),
          c("Ba za a iya saninsa ba tare da lissafta ba", false, "Kwatanta maɓallin da 1: 0.8 ƙasa yake da ɗaya, wannan yana sa alhakin ya bayyana."),
        ]),
      },
    ],
    summary: [
      "Za ka iya bayyana ninkawa a matsayin ƙungiyoyi daidai gwargwado kuma ka ambaci maɓallan lamba da samfur?",
      "Za ka iya raba lamba bisa darajar wuri don ninka ta?",
      "Za ka iya bayyana dalilin da ya sa samfurin goma yake motsawa gida ɗaya zuwa hagu?",
      "Za ka iya hasashen ko samfur zai fi girma ko zai fi ƙanƙanta kafin lissafin?",
    ],
  },
};
