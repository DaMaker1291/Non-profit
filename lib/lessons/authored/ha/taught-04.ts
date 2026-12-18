import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_04: Record<string, TaughtLesson> = {
  decimals: {
    hook:
      "Lokutan masu tsere biyu an buga su a matsayin 10.9 dakika da 10.45 dakika. Wanne lokaci ne ya fi sauri? Lambar da take da lambobi da yawa ba ta zama ta fi girma ko ƙarama kai tsaye ba.",
    why:
      "Adadi na goma shi ne jerin ginshiƙan da ka riga ka sani, an ci gaba da shi bayan ginshiƙin guda. Digon goma yana nuna inda ginshiƙin guda ya tsaya. Da zarar ka ga haka, kwatanta adadi na goma kwatanta ginshiƙai ne, ninkawa ƙidaya wuraren goma ne, kuma adadi na goma mai maimaitawa ana iya mayar da shi juzu'i.",
    sections: [
      {
        heading: "Digo yana nuna inda guda suke tsayawa",
        paragraphs: [
          "A hagu na digon goma, ginshiƙai suna ƙidaya guda, goma da ɗari. A dama nasa, suna ƙidaya kashi ɗaya cikin goma, kashi ɗari da kashi dubu. Kowanne ginshiƙi kashi ɗaya cikin goma ne na ginshiƙin da ke hannunsa na hagu. Digon goma yana raba ginshiƙin guda da ginshiƙin kashi ɗaya cikin goma kawai.",
          "Shi ya sa 0.27 yana nufin kashi biyu cikin goma da kashi bakwai cikin ɗari, wato 27/100. Adadi na goma jerin ginshiƙai ɗaya ne, ba lambobi biyu da digo ta haɗa su ba. Domin kwatanta adadi na goma, ba duka biyun adadin wuraren goma ɗaya, sa'an nan ka kwatanta daga hagu. Ga 0.1 da 0.09, rubuta su 0.10 da 0.09: ginshiƙin kashi ɗaya cikin goma yana da 1 a gaban 0, don haka 0.1 ya fi girma.",
        ],
        keyTerms: ["digon goma", "adadi na goma", "kashi ɗaya cikin goma"],
        question: "Me 7 yake nufi a cikin 0.27?",
        choices: [
          c("Kashi bakwai cikin ɗari", true, "7 yana cikin ginshiƙi na biyu bayan digon goma, wanda ke ƙidaya kashi ɗari."),
          c("Kashi bakwai cikin goma", false, "Ginshiƙin kashi ɗaya cikin goma shi ne na farko bayan digo, kuma yana ɗauke da 2."),
          c("Guda bakwai", false, "Ginshiƙin guda yana hagu na digon goma, kuma yana ɗauke da 0."),
          c("Goma bakwai", false, "Ginshiƙin goma yana wurare biyu hagu na digo. Babu lamba a wurin."),
        ],
        why: "Wurin lamba bayan digon goma yana gaya darajarta: na farko kashi ɗaya cikin goma, na biyu kashi ɗari.",
        rule: "Ginshiƙan da ke dama na digon goma suna ƙidaya kashi ɗaya cikin goma, kashi ɗari da sauransu, kowanne kashi ɗaya cikin goma ne na wanda ya gabata.",
        formula: {
          notation: "0.27 = kashi 2 cikin goma + kashi 7 cikin ɗari = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          meaning: "Ginshiƙin lambar ƙarshe shi ne yake sa lambar ƙasa. Ba duka lambobin adadin wuraren goma ɗaya yana sa ginshiƙansu su tsaya daidai don kwatance.",
          example: "Idan aka kwatanta 0.1 da 0.09 a matsayin 0.10 da 0.09, ginshiƙin kashi ɗaya cikin goma yana da 1 a gaban 0, don haka 0.1 ya fi girma.",
        },
        quickGo: q("Wanne ya fi girma, 0.4 ko 0.38?", [
          c("0.4", true, "Rubuta 0.4 a matsayin 0.40. Ginshiƙin kashi ɗaya cikin goma yana da 4 a gaban 3, don haka 0.4 ya fi girma."),
          c("0.38", false, "Tamanin da takwas yana kama da ya fi huɗu girma, amma lambobin suna ginshiƙai dabam. Ginshiƙin kashi ɗaya cikin goma ne ke yanke hukunci."),
          c("Dukansu daidai suke", false, "0.4 = 0.40, wanda ya fi 0.38 girma da kashi biyu cikin ɗari."),
          c("Ba za a iya kwatanta su ba", false, "Daidaita wuraren goma, sa'an nan kwatanta daga hagu."),
        ]),
      },
      {
        heading: "Sifili a ƙarshe ba ta da murya",
        paragraphs: [
          "Sifili a ƙarshen adadi na goma tana ƙidaya sifili a wani ginshiƙi kuma ba ta canza komai. Don haka 2.7, 2.70 da 2.700 adadi ɗaya ne. Ƙarin sifilin yana da amfani idan kana son lambobi biyu su nuna adadin wuraren goma ɗaya, kamar kafin haɗawa ko ɗebewa.",
          "Sifili da ke nan da nan bayan digon goma ya bambanta. Ita ce alamar da take buɗe ginshiƙi. A cikin 0.05, sifilin yana cika ginshiƙin kashi ɗaya cikin goma, 5 kuma yana ƙidaya kashi ɗari, don haka 0.05 kashi biyar ne cikin ɗari. A cikin 0.5, 5 yana ƙidaya kashi ɗaya cikin goma, wanda ya fi sau goma girma.",
        ],
        keyTerms: ["sifili a ƙarshe", "ginshiƙi"],
        question: "Wanne yake da daraja ɗaya da 2.7?",
        choices: [
          c("2.70", true, "Sifilin da ya ƙara yana cikin ginshiƙin kashi ɗari kuma yana ƙidaya sifili cikin ɗari, don haka darajar ba ta canza ba."),
          c("2.07", false, "A nan sifilin yana cikin ginshiƙin kashi ɗaya cikin goma. Yana buɗe ginshiƙi, don haka 7 yana ƙidaya kashi ɗari kuma darajar ta fi ƙanƙanta."),
          c("27.0", false, "Wannan yana motsa digon goma wuri ɗaya zuwa dama, yana sa lambar ta fi girma sau goma."),
          c("0.27", false, "Wannan kashi ashirin da bakwai ne cikin ɗari, wanda ya fi 2.7 ƙanƙanta sosai."),
        ],
        why: "Sifili a ƙarshen adadi na goma ba ta ƙara daraja; sifili da ke nan da nan bayan digo tana buɗe ginshiƙin da babu komai a ciki.",
        rule: "Sifili a ƙarshen adadi na goma ba ta canza darajarsa, amma sifili da ke nan da nan bayan digo tana buɗe ginshiƙi.",
        formula: {
          notation: "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          meaning: "Sifilin ƙarshe yana nuna wurare maras komai, don haka ana iya ƙarawa ko cirewa. Sifilin ciki ba za a cire shi ba domin shi ne yake sa darajar lambar da ke biyo baya.",
          example: "Rubuta 4.2 a matsayin 4.20 kafin ɗebewa 1.65 yana daidaita ginshiƙin kashi ɗari, don haka ginshiƙan sun tsaya daidai.",
        },
        quickGo: q("Wanne ya fi girma, 0.08 ko 0.8?", [
          c("0.8", true, "Rubuta su 0.80 da 0.08. Ginshiƙin kashi ɗaya cikin goma yana da 8 a gaban 0, don haka 0.8 ya fi girma."),
          c("0.08", false, "Kashi takwas cikin ɗari ya fi kashi takwas cikin goma ƙanƙanta. Sifilin da ya ƙara ba ya sa 0.08 girma."),
          c("Dukansu daidai suke", false, "0.8 = 0.80 = 80/100, yayin da 0.08 = 8/100. Sun bambanta da sau goma."),
          c("Ba za a iya kwatanta su ba", false, "Ba duka biyun wuraren goma biyu, sa'an nan ka kwatanta ginshiƙin kashi ɗaya cikin goma da farko."),
        ]),
      },
      {
        heading: "Ka ninka lambobi, sa'an nan ka ƙidaya ginshiƙai",
        paragraphs: [
          "Domin ninka adadi na goma biyu, fara ninka lambobin kamar babu digo. Sa'an nan ƙidaya adadin wuraren goma a cikin abubuwan ninkawa biyu. Sakamakon yana ɗauke da adadin wuraren goma ɗin nan. Kashi ɗaya cikin goma sau kashi ɗaya cikin goma kashi ɗaya cikin ɗari ne, don haka kashi biyu cikin goma sau kashi uku cikin goma kashi shida cikin ɗari ne, 0.06.",
          "Wuraren goma su ne ginshiƙai da ke bayan digon goma. Duba girman amsar tare da lambobin. Ninkawa da lambar da ta fi ƙasa da ɗaya tana ɗaukar ɓangare na adadin, don haka amsar ta fi ɗayan abin ninkawa ƙanƙanta. Ninkawa da lambar da ta fi ɗaya tana sa amsar ta fi girma. Duban girman yana kama digon goma da ta zama a wuri mara kyau.",
        ],
        keyTerms: ["adadi na goma", "ginshiƙai"],
        question: "Menene 0.3 × 0.2?",
        choices: [
          c("0.06", true, "3 × 2 = 6. Kowanne abin ninkawa yana da wuri ɗaya na goma, don haka amsar tana da biyu: 0.06."),
          c("0.6", false, "Wannan yana da wuri ɗaya na goma kawai. Kashi ɗaya cikin goma sau kashi ɗaya cikin goma kashi ɗari ne, don haka ana buƙatar wurare biyu."),
          c("6", false, "Wannan yana watsi da wuraren goma gaba ɗaya. Abubuwan ninkawa biyu sun fi ƙasa da ɗaya, don haka amsar ma ta fi ƙasa da ɗaya."),
          c("0.006", false, "Wannan yana da wurare uku na goma. Abubuwan ninkawa biyu suna da jimillar wurare biyu kawai."),
        ],
        why: "Ninka lambobin, sa'an nan ƙara wuraren goma na abubuwan ninkawa biyu.",
        rule: "Domin ninka adadi na goma, ninka lambobin kuma sanya digon goma yadda amsar za ta sami adadin wuraren goma na duka abubuwan ninkawa tare.",
        formula: {
          notation: "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = wurare 2 na goma\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          meaning: "Ana ninka lambobin kamar cikakkun lambobi. Haɗa wuraren goma na abubuwan ninkawa don samun adadin wuraren goma na amsar.",
          example: "Sifili digo huɗu sau sifili digo uku 0.12 ne. Ya fi 0.4 ƙanƙanta, domin ɗaukar kashi uku cikin goma na adadi yana sa ya yi ƙanƙanta.",
        },
        quickGo: q("Menene 0.2 × 0.4?", [
          c("0.08", true, "2 × 4 = 8, kuma jimillar wuraren goma biyu ne, don haka amsar 0.08 ce."),
          c("0.8", false, "Wannan yana da wuri ɗaya na goma kawai. Abubuwan ninkawa biyu masu wuri ɗaya suna ba da wurare biyu a amsar."),
          c("0.008", false, "Wannan yana da wurare uku na goma, ɗaya ya yi yawa."),
          c("8", false, "Abubuwan ninkawa biyu sun fi ƙasa da ɗaya, don haka amsar dole ta fi kowane ɗaya ƙanƙanta."),
        ]),
      },
      {
        heading: "Wasu juzu'ai ba sa ƙarewa",
        paragraphs: [
          "Adadi na goma mai tsayawa shi ake kira juzu'i mai ƙarewa; misali, 3/8 = 0.375 yana tsayawa. Idan ka raba 1 da 3, saura 1 yana zama kullum, don haka lambar 3 tana maimaitawa har abada: 1/3 = 0.333... Adadi na goma da jigo yake maimaitawa har abada ana kiransa adadi na goma mai maimaitawa. Kashi ɗaya cikin shida 0.1666... ne, kuma kashi ɗaya cikin bakwai 0.142857142857... ne, inda jigon 142857 yake maimaitawa.",
          "Ko juzu'i zai ƙare yana dogara ga lambar ƙasa bayan an sauƙaƙe shi. Adadi na goma mai ƙarewa ana iya rubuta shi da lambar ƙasa 10, 100 ko 1000, kuma waɗannan lambobin an gina su da lambobin farko 2 da 5 kawai. Don haka juzu'i a siffarsa mafi sauƙi yana ƙarewa ne kawai idan lambar ƙasarsa ba ta da wani lambar farko sai 2 ko 5. Lambar ƙasa 12 tana ɗauke da lambar farko 3, don haka 5/12 yana maimaitawa.",
        ],
        keyTerms: ["juzu'i mai ƙarewa", "adadi na goma mai maimaitawa", "lambar ƙasa"],
        question: "Wanne juzu'i ne adadi na gomansa yake ƙarewa?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2, yana da lambar farko 2 kawai, don haka 3/8 yana ƙarewa: shi ne 0.375."),
          c("1/3", false, "Lambar ƙasa 3 ba a gina ta da 2 da 5 kawai ba. Kashi ɗaya cikin uku 0.333... ne kuma yana maimaitawa."),
          c("5/12", false, "12 = 2 × 2 × 3, yana da lambar farko 3, don haka rabawa ba ya kai ga sifili a saura."),
          c("2/7", false, "Lambar ƙasa 7 ba 2 ko 5 ba ce, don haka adadinsa na goma yana maimaita jigon 285714."),
        ],
        why: "Juzu'i yana ƙarewa ne kawai idan lambar ƙasarsa a siffarsa mafi sauƙi ba ta da wani lambar farko sai 2 da 5.",
        rule: "Idan lambar ƙasa ba ta da wani lambar farko sai 2 ko 5, adadi na gomansa yana ƙarewa; in ba haka ba yana maimaitawa.",
        formula: {
          notation: "3/8 = 0.375  (8 = 2^3)\n5/12 = 0.41666...  (12 = 2^2 × 3)\n1/7 = 0.142857142857...",
          meaning: "Lambobin farko na lambar ƙasa suna yanke shawarar ko adadi na goma zai tsaya. Idan akwai wani lambar farko ban da 2 ko 5, lambobin suna kewayawa.",
          example: "Takwas an gina ta da 2 kawai, don haka 3/8 yana tsayawa bayan wurare uku na goma. Goma sha biyu tana da lambar farko 3, don haka 5/12 yana maimaita lambobi shida.",
        },
        quickGo: q("Wanne juzu'i ne adadi na gomansa yake maimaitawa?", [
          c("2/9", true, "9 = 3 × 3 yana da lambar farko ban da 2 ko 5, don haka adadi na goma yana maimaitawa: 0.222..."),
          c("1/4", false, "4 = 2 × 2, don haka 1/4 yana tsayawa a 0.25."),
          c("7/20", false, "20 = 2 × 2 × 5, don haka 7/20 yana tsayawa a 0.35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, don haka 3/16 yana tsayawa a 0.1875."),
        ]),
      },
      {
        heading: "Adadi na goma mai maimaitawa yana iya zama juzu'i",
        paragraphs: [
          "Adadi na goma mai maimaitawa ma lamba ce da za a iya rubutawa a matsayin juzu'i, wato juzu'i ɗaya a bisa wani cikakkiyar lamba. A ce x = 0.272727... Jigon yana da lambobi biyu, don haka ninka da 100 yana motsa digo bayan jigo ɗaya cikakke: 100x = 27.272727... Debe x yana cire wutsiyar da ke maimaitawa: 99x = 27, don haka x = 27/99 = 3/11.",
          "Mai ninka shi ne 10 da maɗaukakin tsawon jigon. Idan sashi ne kawai na adadin goma yake maimaitawa, fara matsawa da tsawon dukan sashin mai maimaitawa kafin debe. Ga 0.41666..., 100x − 10x = 90x = 37.5, don haka juzu'in yana da lambar sama 375 da lambar ƙasa 900, wanda ke sauƙaƙawa zuwa 5/12. Irin wannan hujja tana nuna 0.999... daidai yake da 1.",
        ],
        keyTerms: ["adadi na goma mai maimaitawa", "juzu'i"],
        question: "Idan aka rubuta 0.444... a matsayin juzu'i mafi sauƙi, me za a samu?",
        choices: [
          c("4/9", true, "A ce x = 0.444... Sa'an nan 10x − x = 9x = 4, don haka x = 4/9."),
          c("4/10", false, "4/10 = 0.4 yana tsayawa bayan lamba ɗaya. Ba shi da jerin 4 mara ƙarewa."),
          c("44/100", false, "44/100 = 0.44 ma yana tsayawa. Adadi na goma mai maimaitawa ba ya ƙarewa."),
          c("4/99", false, "Wannan ya fito daga 99x = 4, inda aka yi amfani da 100x. Domin motsa jigon lamba ɗaya ana ninka da 10, don haka lambar ƙasa 9."),
        ],
        why: "Ninka da 10 yana kawo wutsiyar da ke maimaitawa a layi ɗaya, don haka debe yana kawar da ita ya bar 9x = 4.",
        rule: "Domin mai da adadi na goma mai maimaitawa juzu'i, ninka da 10 har maɗaukakin tsawon jigon, debe asalin, sa'an nan ka warware juzu'in.",
        formula: {
          notation: "x = 0.272727...\n100x = 27.272727...\n99x = 27\nx = 27/99 = 3/11\n0.999...: 10x − x = 9x = 9, don haka x = 1",
          meaning: "A kwafi biyu wutsiyar da ke maimaitawa tana kama bayan digon goma, don haka debe yana kawar da ita. Tsawon jigon shi ne yake sa maɗaukakin 10.",
          example: "Ga 0.41666..., 100x − 10x = 90x = 37.5, don haka x = 375/900 = 5/12. Ya fi 1 ƙanƙanta kuma yana kusa da 0.4.",
        },
        quickGo: q("Rubuta 0.181818... a matsayin juzu'i mafi sauƙi.", [
          c("2/11", true, "Jigon 18 yana da lambobi biyu, don haka 100x − x = 99x = 18. Saboda haka x = 18/99 = 2/11."),
          c("18/100", false, "Wannan 0.18 ne kuma yana tsayawa. Domin adadi na goma mai maimaitawa ana buƙatar lambar ƙasa 99."),
          c("9/50", false, "Wannan daidai yake da 18/100 = 0.18, wanda yake tsayawa ba mai maimaitawa ba."),
          c("18/999", false, "Wannan yana da 9 uku, wanda zai dace da jigon lambobi uku. A nan jigon yana da lambobi biyu, don haka lambar ƙasa 99."),
        ]),
      },
    ],
    summary: [
      "Ka iya karanta ginshiƙan kowane gefen digon goma kuma ka kwatanta su?",
      "Ka iya bayyana cewa sifili a ƙarshe ba ta da murya amma sifili a ciki tana da murya?",
      "Ka iya ninka adadi na goma ka kuma duba girman amsar?",
      "Ka iya faɗin daga lambar ƙasa ko adadin juzu'i zai ƙare?",
      "Ka iya bayyana dalilin da yake sa adadi na goma ya maimaita?",
      "Ka iya mai da adadi na goma mai maimaitawa zuwa juzu'i?",
    ],
  },

  percentages: {
    hook:
      "Shaguna biyu duka suna cewa rangwame kashi 15. Ɗaya yana cire shi daga kaya na £40, ɗayan kuma daga kaya na £400. Kashin ɗaya ne, amma ajiyar kuɗin ba ɗaya ba ce. Me ya sa kashi ɗaya yake ba da adadi biyu dabam?",
    why:
      "Kashi raka'a ce ta kowa: kashi ɗaya cikin ɗari na gaba ɗaya. Wannan raka'a ce take sa kashi biyu su zama masu kwatantawa ko da gaba ɗayan ya bambanta. Juzu'i, adadi na goma da kashi siffofi ne uku na daraja ɗaya. Nemo kashi na adadi da juyar da canjin kashi duka suna amfani da mai ninka.",
    sections: [
      {
        heading: "Kashi rabo ne da ake ƙidaya shi cikin ɗari",
        paragraphs: [
          "Kalmomin kashi suna nufin cikin ɗari. Kashi yana rubuta rabo da lambar ƙasa 100, don haka 15% yana nufin kashi goma sha biyar cikin ɗari. Yana daidai da juzu'i 15/100 da adadi na goma 0.15. Gaba ɗaya shi ne abin da ake lissafin kashi a kansa: aji, farashi ko jimillar maki na jarrabawa. Kashi ɗaya na gaba ɗaya dabam yana ba da adadi dabam.",
          "Domin mai da juzu'i zuwa kashi, daidaita lambar ƙasa a 100 ko ninka da 100. Kashi uku cikin huɗu kashi 75 ne cikin ɗari, don haka 75%. Rabon ƙungiya ba zai iya wuce 100% ba, amma adadi na iya ƙaruwa fiye da 100%: idan farashi ya zama 120% na tsohon farashi, shi ne sau 1.2 na tsohon. Kashi da ya fi ƙasa da 1% ƙanƙanta ne, ba sifili ba; kashi 0.5% na 400 shine 2, domin 0.005 × 400 = 2.",
        ],
        keyTerms: ["kashi", "cikin ɗari", "lambar ƙasa"],
        question: "Idan aka rubuta 15% a matsayin adadi na goma, me za a samu?",
        choices: [
          c("0.15", true, "Kashi goma sha biyar yana nufin kashi goma sha biyar cikin ɗari, kuma 15 a raba da 100 yana ba da 0.15."),
          c("0.015", false, "Wannan yana rabawa da 1000. Kashi yana nufin cikin ɗari, don haka a raba da 100."),
          c("1.5", false, "Wannan yana rabawa da 10. Kashi goma sha biyar ya fi ƙasa da 1."),
          c("150", false, "Wannan yana ninka 15 da 10 maimakon rabawa da 100. Kashi goma sha biyar shi ne 0.15."),
        ],
        why: "Kashi yana nufin cikin ɗari, don haka 15% = 15/100 = 0.15.",
        rule: "Kashi rabo ne cikin 100, don haka ana rubuta shi a matsayin juzu'i mai lambar ƙasa 100 ko adadi na goma da aka raba da 100.",
        formula: {
          notation: "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          meaning: "Lambar ƙasa ta kashi 100 ce kullum. Raba 85/100 da 5 yana sauƙaƙa shi zuwa 17/20 ba tare da canza darajar ba.",
          example: "Kashi tamanin da biyar yana nufin kashi tamanin da biyar cikin ɗari, wanda ke sauƙaƙawa zuwa goma sha bakwai bisa ashirin kuma adadi na gomansa 0.85.",
        },
        quickGo: q("Rubuta 0.32 a matsayin kashi.", [
          c("32%", true, "Ninka 0.32 da 100 yana ba da 32%. Kashi 32 cikin ɗari yana nufin kashi talatin da biyu."),
          c("3.2%", false, "Wannan yana ninka da 10 maimakon 100. Kashi uku da biyu cikin goma na ɗari shi ne 0.032."),
          c("320%", false, "Wannan yana ninka da 1000. Kashi ɗari uku da ashirin shi ne 3.2, ba 0.32 ba."),
          c("0.32%", false, "Wannan yana barin adadi na goma yadda yake. Adadi na goma yana zama kashi ne bayan an ninka shi da 100."),
        ]),
      },
      {
        heading: "Kashi na adadi ninkawa ne",
        paragraphs: [
          "Domin nemo kashi na adadi, mai da kashi zuwa adadi na goma ka ninka. Kashi goma sha biyar na arba'in shi ne 0.15 × 40 = 6. Mai ninka 0.15 yana nufin kashi goma sha biyar cikin ɗari, don haka lissafin yana ɗaukar sashin nan. Kashi goma na adadi kashi ɗaya cikin goma ne, wanda ke taimakawa wajen kimanta amsar kafin lissafi.",
          "Kashi ana iya rabawa zuwa sassa masu sauƙi. Domin 15% na 40, kashi 10% shine 4, kashi 5% shine 2, sa'an nan 4 + 2 = 6. Rabawar tana aiki domin 15% jimlar 10% da 5% ce. Domin kwatanta kashi na gaba dabam, mai da kowane zuwa adadi bisa ga gaba ɗayansa; kashi kaɗan na babban gaba yana iya fi yawa girma.",
        ],
        keyTerms: ["kashi", "mai ninka"],
        question: "Menene kashi 15 na 40?",
        choices: [
          c("6", true, "0.15 × 40 = 6. Haka kuma kashi 10% na 40 shine 4, kashi 5% kuma 2, 4 + 2 = 6."),
          c("60", false, "Wannan ya fi sau goma, kamar kashi 15 yana nufin 1.5. Kashi goma sha biyar na 40 shi ne 6."),
          c("0.6", false, "Wannan yana rabawa da 100 maimakon ninka da 0.15. Yi lissafin rabawa: 4 + 2 = 6."),
          c("4", false, "Wannan kashi 10% na 40 ne kawai. Sauran 5% yana ƙara 2, jimillar 6."),
        ],
        why: "Kashi goma sha biyar na 40 yana nufin 0.15 × 40 = 6, kuma hanyar rabawa 4 + 2 = 6 ce.",
        rule: "Domin nemo kashi na adadi, ninka adadin da siffar adadi na goma na kashi.",
        formula: {
          notation: "15% na 40 = 0.15 × 40 = 6\n10% na 40 = 4; 5% na 40 = 2\n4 + 2 = 6\n30% na 80 = 3 × 8 = 24",
          meaning: "Mai ninka na adadi na goma yana ɗaukar sashin a mataki ɗaya. Raba kashi zuwa 10% da 5% yana ba da hanyar dubawa ba tare da ƙirgawa ba.",
          example: "Domin 30% na 80, kashi goma shi ne 8, irin waɗannan sassa uku suna ba da 24. Mai ninka 0.3 × 80 ma yana ba da 24.",
        },
        quickGo: q("Menene kashi 35 na 60?", [
          c("21", true, "Kashi 10% na 60 shine 6, kashi 30% shine 18, kashi 5% shine 3, don haka 18 + 3 = 21. Haka kuma 0.35 × 60 = 21."),
          c("24", false, "Wannan kashi 40 na 60 ne. Domin kashi talatin da biyar ana buƙatar 18 + 3 = 21."),
          c("19", false, "Duba rabawar: 30% shine 18 da 5% shine 3, don haka jimillar 21 ce, ba 19 ba."),
          c("3.5", false, "Wannan yana sanya digon goma a wuri mara kyau. Sittin sau 0.35 shine 21."),
        ]),
      },
      {
        heading: "Canji mai ninka ne, don haka ka juyar da shi da rabawa",
        paragraphs: [
          "Ƙaruwa kashi 20 tana nufin ninkawa da 1.2. Raguwa kashi 20 tana nufin ninkawa da 0.8. Canji mai ninka ne, ba ƙari ba; canje-canje biyu a jere ninka biyu ne, kuma ana ninka su: ƙaruwa kashi 20 sai raguwa kashi 20 yana ba da 1.2 × 0.8 = 0.96. Adadin ƙarshe kashi 96 cikin ɗari ne na farkon, ba farkon kansa ba, domin kashi na biyu yana aiki a kan sabon adadi.",
          "Tambayoyin juyar da kashi suna tafiyar da canji a baya. Idan riga ta kai £48 bayan rangwame kashi 20, £48 kashi 80 ne na farashin asali, don haka asali × 0.8 = 48 kuma asali = 48 ÷ 0.8 = 60. Ƙara kashi 20 a kan £48 yana ba da £57.60, wanda ba daidai ba ce domin rangwamen an lissafa shi daga farashin asali, ba daga farashin sayarwa ba.",
        ],
        keyTerms: ["kashi", "canji mai ninka"],
        question: "Farashi ya ƙaru da kashi 20, sa'an nan ya ragu da kashi 20. Yaya adadin ƙarshe yake da farkon?",
        choices: [
          c("Kashi 96 na farkon", true, "Masu ninka su ne 1.2 da 0.8, kuma 1.2 × 0.8 = 0.96, don haka adadin ƙarshe kashi 96 ne na farkon."),
          c("Daidai yake da farkon", false, "Canje-canjen biyu ba sa warwarewa domin raguwar tana faruwa a kan farashin da ya riga ya ƙaru. Masu ninka suna ba da 0.96, ba 1 ba."),
          c("Kashi 104 na farkon", false, "Wannan yana haɗa canjin kashi 20 da kashi 20. Canje-canje a jere suna ninkawa: 1.2 × 0.8 = 0.96."),
          c("Kashi 40 na farkon", false, "Wannan yana haɗa canje-canjen: 100% a debe 80%. A ninka masu ninka."),
        ],
        why: "Masu ninka biyu a jere su ne 1.2 da 0.8, kuma sakamakon ninkawarsu 0.96 ne.",
        rule: "Canjin kashi mai ninka ne, canje-canje a jere suna ninkawa, kuma domin juyar da canji ana rabawa da mai ninka.",
        formula: {
          notation: "Ƙaruwa kashi 20: × 1.20\nRaguwa kashi 20: × 0.80\n1.20 × 0.80 = 0.96 → kashi 96 na farkon\n40 → 48 → 38.40\nJuyawa: asali = 48 ÷ 0.8 = 60",
          meaning: "Kowane canjin kashi yana aiki a kan adadin da yake a lokacin, don haka masu ninka suna ninkawa. Rabawa da mai ninka yana juyar da canji ɗaya.",
          example: "£40 yana ƙaruwa kashi 20 zuwa £48, sa'an nan yana raguwa kashi 20 zuwa £38.40. Juyar da rangwame kashi 20 daga £48 yana buƙatar rabawa da 0.8 don samun £60.",
        },
        quickGo: q("Bayan rangwame kashi 20, farashin riga £64 ne. Nawa ne farashin asali?", [
          c("£80", true, "£64 kashi 80 ne na farashin asali. Raba 64 da 0.8 yana ba da 80, kuma 80 × 0.8 = 64."),
          c("£76.80", false, "Wannan yana ƙara kashi 20 na £64 a kan £64. Rangwamen an ɗauke shi daga farashin asali, don haka raba da 0.8."),
          c("£84", false, "Wannan yana ƙara £20 maimakon juyar da kashi. Dole a raba da mai ninka."),
          c("£51.20", false, "Wannan yana ninka £64 da 0.8 maimakon rabawa. Farashin sayarwa ya riga ya zama kashi 80 na asali."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayyana kashi rabo ne na me?",
      "Ka iya mai da kashi zuwa adadi na goma ko mai ninka?",
      "Ka iya nemo kashi na adadi da mai ninka ka kuma duba ta hanyar rabawa?",
      "Ka iya haɗa canje-canjen kashi ka juyar da canjin kashi?",
    ],
  },
};
