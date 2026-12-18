import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_02: Record<string, TaughtLesson> = {
  negatives: {
    hook:
      "A wani gini, lif yana da benaye sama da ƙasa da ƙasa. Sifili shine ƙasa. Ana iya zuwa saman sifili, amma ana iya zuwa ƙasansa ma. Wuraren da ke ƙasa suna buƙatar lambobi dabam da waɗanda ke sama. Wane irin lambobi ne suke nuna wuri a ƙasa da sifili?",
    why:
      "Lamba mara kyau wuri ne a kan layin lambobi, ba alamar ɗebewa da aka makala da lamba ba kawai. Sanin wuri yana ba da damar kwatanta lambobi, ƙara da ɗebewa a kan layin, da kuma fahimtar ka'idodin alama a ninkawa da rabawa. Juzu'i ma lambobi ne, don haka suna iya zama ƙasa da sifili.",
    sections: [
      {
        heading: "Ƙasa da sifili wuri ne kuma",
        paragraphs: [
          "Lamba mara kyau wuri ne a kan layin lambobi. Ba alamar ɗebewa kawai da aka manna wa lamba ba ce. Zafin jiki a ƙasa da sifili, benaye a ƙasan titi, zurfin ruwa da basussuka dukkansu hanyar ɗaya suke bi: ƙasa, ko hagu, ko ƙasa da sifili. Biyu matakai biyu ne zuwa dama na sifili. Minus biyu kuma matakai biyu ne zuwa hagu. Dukkansu nisa ɗaya ne daga sifili, a bangarori dabam.",
          "Nisa daga sifili da wuri abubuwa ne biyu dabam. Shi ya sa shanya lambobin marasa kyau yake ban mamaki. Bakwai ya fi biyu girma, amma minus bakwai ya fi minus biyu nisa zuwa hagu. Don haka minus bakwai ita ce ƙaramar lamba. Lambobin suna faɗin nisa daga sifili, alamar kuma tana faɗin wane gefe. Karanta layin daga hagu zuwa dama yana ba da ƙarami zuwa babba.",
        ],
        keyTerms: ["lamba mara kyau", "layin lambobi", "wuri"],
        question: "Wace lamba ce ƙarama, −7 ko −2?",
        choices: [
          c("−7", true, "−7 yana nesa zuwa hagu fiye da −2 a kan layin lambobi, don haka shi ne ƙarama."),
          c("−2", false, "−2 yana kusa da sifili. Tana hagu da −7, don haka ita ce babba."),
          c("Dukkansu daidai suke", false, "Wurare dabam suke a kan layin: −7 yana hagu da −2."),
          c("Ba za a iya saninsa ba", false, "A kan layin lambobi, wurin da ke hagu shi ne ƙarama. −7 yana hagu da −2."),
        ],
        why: "A kan layin lambobi, lambar da ta fi nisa zuwa hagu daga sifili ita ce ƙarama, don haka −7 < −2.",
        rule: "Lamba mara kyau wuri ne a hagu na sifili, kuma wanda ya fi nisa zuwa hagu shi ne ƙarama.",
        formula: {
          notation: "−9 < −4 < 0 < 2\n−7 < −2\n|−7| = 7, |−2| = 2",
          meaning:
            "Karanta daga hagu zuwa dama don ƙarami zuwa babba. Nisa daga sifili tana faɗin girman lamba, alamar kuma tana faɗin gefe.",
          example:
            "Minus bakwai yana matakai bakwai zuwa hagu na sifili. Minus biyu yana matakai biyu zuwa hagu kawai. Don haka −7 ya fi −2 ƙarama.",
        },
        quickGo: q("Shanya −4, 3, −9 da 0 daga ƙarami zuwa babba.", [
          c("−9, −4, 0, 3", true, "Wanda ya fi nisa zuwa hagu shi ne farko: −9, sannan −4, sannan 0, sannan 3."),
          c("3, 0, −4, −9", false, "Wannan shi ne babba zuwa ƙarami, akasin abin da tambaya take nema."),
          c("−4, −9, 0, 3", false, "−9 yana nesa zuwa hagu fiye da −4, don haka ya kamata ya zo farko."),
          c("0, 3, −4, −9", false, "0 yana tsakiyar layin, ba farkon jerin ba."),
        ]),
      },
      {
        heading: "Tarawa tana motsa dama, ɗebewa tana motsa hagu",
        paragraphs: [
          "Ƙara lamba tabbatacce yana motsa ka zuwa dama a kan layin lambobi, ƙara lamba mara kyau kuma yana motsa ka zuwa hagu. Ɗebewa tabbatacce yakan motsa zuwa hagu, amma ɗebewa mara kyau yana cire motsi zuwa hagu, don haka yana motsa zuwa dama. Sunan aikin yana faɗin motsin, alamar kuma tana faɗin shugabanci.",
          "Shi ya sa 5 − (−3) = 8. Ka fara a 5, sannan ka cire motsi uku zuwa hagu: wannan yana kai ka matakai uku zuwa dama. Ka rubuta shi a matsayin 5 + 3 = 8. Duba amsar: 8 + (−3) = 5, wanda ya dawo da farkon wuri. Alamu biyu masu jere suna canza shugabanci.",
        ],
        keyTerms: ["layin lambobi", "shugabanci", "ɗebewa"],
        question: "Nawa ne 5 − (−3)?",
        choices: [
          c("8", true, "Cire uku zuwa hagu yana juya motsi zuwa matakai uku zuwa dama daga 5, don haka amsar 8 ce."),
          c("2", false, "Wannan yana ɗebe girman 3 kawai ba tare da juya shugabanci ba. Ɗebewa mara kyau yana motsa zuwa dama."),
          c("−8", false, "Wannan yana motsawa zuwa hagu daga 5 kuma yana ba da alama mara kyau. Cire motsi na hagu yana kai ka dama."),
          c("−2", false, "Wannan yana ɗebe girman sannan yana tafiya zuwa gefen da ba daidai ba. Fara a 5 ka matsa uku zuwa dama."),
        ],
        why: "Ɗebewa mara kyau yana daidai da ƙara girman sa, don haka 5 − (−3) = 5 + 3 = 8.",
        rule: "A kan layin lambobi, ƙara yana motsa dama, ɗebewa yana motsa hagu, kuma ɗebewa mara kyau yana motsa dama.",
        formula: {
          notation: "5 − (−3) = 5 + 3 = 8\nDuba: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning:
            "Cire motsi zuwa hagu yana mai da shi motsi zuwa dama. Rubuta alamu biyu a matsayin tarawa don shugabanci ya bayyana.",
          example:
            "Fara a 5 ka cire matakai uku zuwa hagu, za ka ƙare a 8. Ƙara −3 zai dawo da kai 5, don haka 8 + (−3) = 5.",
        },
        quickGo: q("Nawa ne 3 − 8?", [
          c("−5", true, "Fara a 3 ka matsa matakai takwas zuwa hagu. Motsin ya wuce sifili ya ƙare a −5."),
          c("5", false, "Wannan yana ɗebe ƙarami daga babba. Daga 3 ka matsa zuwa hagu, don haka amsar mara kyau ce."),
          c("−11", false, "Wannan yana haɗa girman sannan ya riƙe alama mara kyau. Ɗebewa daga 3 yana kaiwa −5."),
          c("11", false, "Wannan yana haɗa 3 da 8. Ɗebewa daga 3 yana motsawa zuwa hagu zuwa −5."),
        ]),
      },
      {
        heading: "Biyu marasa kyau suna ba da tabbatacce",
        paragraphs: [
          "Kowane maɓalli mara kyau yana juya alamar samfur sau ɗaya. Juyawa ɗaya tana sa samfur ya zama mara kyau, juyawa biyu kuma tana soke juna har Samfur ya zama tabbatacce. Don haka (−2) × (−3) = 6. Rabawa tana bin ka'ida ɗaya, domin rabawa tana tambayar wace lamba a ninka da mai rabawa za a sami sakamako. Raba tabbatacce da mara kyau yana ba da mara kyau, raba mara kyau da mara kyau kuma yana ba da tabbatacce.",
          "Tsari yana nuna dalilin da ya sa ka'idar alama dole ta kasance haka. Riƙe maɓalli na biyu a −3, sannan ka rage maɓalli na farko da ɗaya kowane lokaci: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Samfur yana tashi da 3 a kowane mataki. Ci gaba da tsarin: (−1) × (−3) = 3 da (−2) × (−3) = 6.",
        ],
        keyTerms: ["maɓalli", "samfur", "mara kyau"],
        question: "Nawa ne (−2) × (−3)?",
        choices: [
          c("6", true, "Maɓallan biyu dukkansu marasa kyau ne. Juyawa biyu suna dawo da tabbatacce, kuma 2 × 3 = 6."),
          c("−6", false, "Wannan yana juya alama sau ɗaya ne kawai. Akwai maɓallai marasa kyau guda biyu, don haka juyawa biyu suke."),
          c("−5", false, "Wannan yana haɗa −2 da −3 ba tare da amfani da ninkawa ba. Ninkawa tana ninka girman: 2 × 3 = 6."),
          c("1", false, "Wannan bambancin juyawa ne, ba samfur ba. Riƙe girman daidai: 2 × 3 = 6."),
        ],
        why: "Duk maɓallan biyu marasa kyau ne, don haka juyawa biyu suna ba da tabbatacce; girman kuwa 2 × 3 = 6.",
        rule: "Idan adadin maɓallan marasa kyau ya kasance cikakke, samfur yana tabbatacce; idan ya kasance mara kyau, samfur yana mara kyau.",
        formula: {
          notation: "(−2) × (−3) = 6\n3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3",
          meaning:
            "Juya alamar sau ɗaya don kowane maɓalli mara kyau. Juyawa biyu suna sokewa, samfur kuma yana ɗaukar girman lambobin kawai.",
          example:
            "Tsarin yana sauka daga 3 zuwa 0, samfur kuma yana tashi daga −9 zuwa 0. Ci gaba da wannan tsari yana ba da 3 da 6 don maɓallan marasa kyau.",
        },
        quickGo: q("Nawa ne (−4) × 5?", [
          c("−20", true, "Maɓalli ɗaya mara kyau yana juya alamar sau ɗaya, kuma 4 × 5 = 20, don haka amsar −20 ce."),
          c("20", false, "Wannan yana watsi da alamar mara kyau. Maɓalli ɗaya mara kyau yana sa samfur ya zama mara kyau."),
          c("−9", false, "Wannan yana haɗa 4 da 5 ba tare da ninkawa ba. Girman samfur 20 ne."),
          c("−1", false, "Wannan bambanci ne, ba samfur ba. Ninka 4 da 5 ka sami 20, sannan ka sa alama mara kyau."),
        ]),
      },
      {
        heading: "Juzu'i ma yana iya zama a ƙasa da sifili",
        paragraphs: [
          "Juzu'i lamba ne, don haka yana da wuri a kan wannan layin. −2/3 matakai biyu bisa uku ne zuwa hagu na sifili, −3/4 kuma matakai uku bisa huɗu zuwa hagu. Don kwatanta su, yi amfani da lambar ƙasa ɗaya: −2/3 = −8/12, −3/4 = −9/12. −9/12 ya fi nisa zuwa hagu, don haka −3/4 ita ce ƙaramar lamba. Alamar ba ta canza yadda ake kwatanta juzu'i; tana faɗin wane gefen sifili suke.",
          "Ayyuka huɗu suna amfani da ka'idodin alama ɗaya da lissafin juzu'i. Haɗa ko ɗebewa tana buƙatar lambar ƙasa ɗaya kawai. −2/3 + 1/4 = −8/12 + 3/12 = −5/12. Don ninkawa da rabawa, yanke shawarar alama da farko, sannan ka yi aiki da girman. Raba da juzu'in juyawa: −3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8. Raba da lambar ƙasa da ɗaya tana ninka girman. Lambar sama da lambar ƙasa dukkansu suna bin ka'idar alama ɗaya.",
        ],
        keyTerms: ["lambar ƙasa ɗaya", "juzu'in juyawa", "lambar sama"],
        question: "Wace ce ƙarama, −3/4 ko −2/3?",
        choices: [
          c("−3/4", true, "A lambar ƙasa 12: −3/4 = −9/12 da −2/3 = −8/12. −9/12 ya fi nisa zuwa hagu, don haka −3/4 ita ce ƙarama."),
          c("−2/3", false, "−2/3 = −8/12, wanda yake kusa da sifili fiye da −9/12. Don haka ita ce babba."),
          c("Dukkansu daidai suke", false, "A lambar ƙasa 12 suna −9/12 da −8/12, wanda suka bambanta da 1/12."),
          c("Ba za a iya saninsa ba", false, "Sake rubuta su da lambar ƙasa ɗaya, sannan ka kwatanta wuraren da suke a hagu na sifili."),
        ],
        why: "A cikin goma sha biyu, −3/4 = −9/12 ya fi −2/3 = −8/12 nisa zuwa hagu, don haka −3/4 ta fi ƙanƙanta.",
        rule: "Juzu'i mara kyau lamba ce a kan layin lambobi; kwatanta su da lambar ƙasa ɗaya, kuma yi amfani da ka'idodin alama a kowane aiki.",
        formula: {
          notation: "−2/3 = −8/12\n−3/4 = −9/12\ndon haka −3/4 < −2/3\n−1/2 + 3/4 = −2/4 + 3/4 = 1/4\n−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8",
          meaning:
            "Lambar ƙasa ɗaya tana sa kwatance ya zama kai tsaye. Rabawa da juzu'i tana ninka da juzu'in juyawa, lambar sama da ƙasa kuma suna bin ka'idar alama ɗaya.",
          example:
            "−3/4 = −0.75 ya fi −2/3 = −0.666... nisa zuwa hagu. Duba da −1/2 + 3/4 = −2/4 + 3/4 = 1/4.",
        },
        quickGo: q("Nawa ne −1/2 + 3/4?", [
          c("1/4", true, "Rubuta −1/2 a matsayin −2/4. Sannan −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Wannan yana ɗebe 3/4 daga −1/2 ba daidai ba. −2/4 + 3/4 = 1/4."),
          c("1", false, "Wannan yana haɗa lambobin sama kawai ba tare da lambar ƙasa ɗaya ba. Amsar 1/4 ce."),
          c("−5/4", false, "Wannan yana haɗa −2/4 da −3/4. Alamar 3/4 tabbatacce ce, don haka amsar 1/4 ce."),
        ]),
      },
    ],
    summary: [
      "Za ka iya sanya lambobi marasa kyau a kan layin lambobi?",
      "Za ka iya ƙara da ɗebewa a fadin sifili?",
      "Za ka iya bayyana dalilin da ya sa ɗebewa mara kyau yake motsa zuwa dama?",
      "Za ka iya amfani da ka'idodin alama a samfur?",
      "Za ka iya amfani da ka'idodin alama a rabo?",
      "Za ka iya kwatanta da lissafta juzu'i marasa kyau?",
    ],
  },

  fractions: {
    hook:
      "Abokai biyu sun sayi pizza ɗaya mai girman ɗaya. Ɗaya ta yanka ta zuwa ɓangarori huɗu daidai, ta ci ɗaya. Ɗayan kuma ya yanka ta zuwa ɓangarori takwas daidai, ya ci ɗaya. Dukkansu sun ci ɓangare ɗaya. Shin sun ci adadi ɗaya na pizza?",
    why:
      "Juzu'i yana ɗauke da ayyuka biyu dabam a cikin lambobi biyu. Lambar ƙasa tana ƙayyade girman kowane ɓangare. Lambar sama kuma tana ƙirga ɓangarori nawa kake ɗauka. Musanya waɗannan ayyukan shi ne ke haifar da yawancin kuskuren juzu'i. Ganin juzu'i a matsayin aya a kan layin lambobi kuma yana haɗa su da adadi na goma da kashi.",
    sections: [
      {
        heading: "Juzu'i yana ƙirga ɓangarori masu girman ɗaya",
        paragraphs: [
          "An rubuta juzu'i a matsayin cikakkun lambobi biyu da layi a tsakani. Lambar ƙasa ita ce lambar da ke ƙasa. Tana faɗin ɓangarori nawa daidai aka yanka dukan abin. Lambar sama ita ce lambar da ke sama. Tana ƙirga ɓangarori nawa daga cikin waɗannan kake ɗauka. A cikin 3/8, an yanka dukan abin zuwa ɓangarori takwas daidai, kuma kana ɗaukar uku daga cikinsu.",
          "Juzu'i na rukuni yana da lambar sama 1, kamar 1/5 ko 1/8. Lambar ƙasa tana ƙayyade girman ɓangare ɗaya, don haka babbar lambar ƙasa tana sa kowane ɓangare ya yi ƙanƙanta. Yanka kek ɗaya zuwa sassa biyar yana ba da guda mafi girma fiye da yanka shi zuwa sassa takwas. Kowace ɓangare tana raguwa idan an raba dukan abin ga hanyoyi da yawa.",
        ],
        keyTerms: ["lambar sama", "lambar ƙasa", "juzu'i na rukuni"],
        question: "An yanka pizza zuwa ɓangarori 8 daidai, ka ci 3. Wane juzu'in pizza ka ci?",
        choices: [
          c("3/8", true, "Lambar ƙasa 8 tana ƙirga ɓangarorin daidai a dukan abin, lambar sama 3 kuma tana ƙirga ɓangarorin da ka ci."),
          c("8/3", false, "Wannan yana musanya ayyukan. Takwas adadin ɓangarori ne a dukan abin, ba adadin da aka ci ba."),
          c("3/5", false, "Lambar ƙasa dole ta ƙirga dukkan ɓangarori 8 daidai, ba ɓangarori 5 da suka rage ba."),
          c("5/8", false, "Wannan yana ƙirga ɓangarori 5 da ba ka ci ba. Lambar sama dole ta ƙirga ɓangarori 3 da ka ci."),
        ],
        why: "Lambar ƙasa tana ƙirga dukkan ɓangarori daidai a dukan abin, lambar sama kuma tana ƙirga ɓangarorin da aka ɗauka.",
        rule: "Juzu'i yana faɗin adadin ɓangarori daidai: lambar ƙasa tana ƙayyade girman ɓangare, lambar sama kuma tana ƙirga ɓangarorin.",
        formula: {
          notation: "3/8: lambar sama 3, lambar ƙasa 8\n1/8 juzu'i na rukuni ne\n1/5 > 1/8",
          meaning:
            "An yanka dukan abin zuwa takwas ɗaya bisa takwas, kuma an ɗauki uku daga cikinsu. Ɗaya bisa biyar ya fi girma fiye da ɗaya bisa takwas domin ɓangarorin biyar sun fi girma.",
          example:
            "1/5 ɓangare ɗaya ne daga dukan abin da aka yanka zuwa sassa 5. 1/8 ɓangare ɗaya ne daga wannan dukan abin da aka yanka zuwa sassa 8, don haka 1/5 ya fi girma.",
        },
        quickGo: q("Wanne ya fi girma: ɗaya bisa huɗu ko ɗaya bisa shida?", [
          c("Ɗaya bisa huɗu", true, "Rubu'i ya fi ɓangarorin shida girma domin an yanka dukan abin zuwa sassa kaɗan."),
          c("Ɗaya bisa shida", false, "Lambar ƙasa 6 ta fi girma, don haka kowane ɓangare na shida ya fi na rubu'i ƙanƙanta. Babbar lambar ƙasa tana sa ɓangare ƙarami."),
          c("Dukkansu daidai suke", false, "Ɗaya bisa huɗu ita ce 3/12, ɗaya bisa shida kuma 2/12, don haka ba daidai suke ba."),
          c("Ba za a iya yanke hukunci ba", false, "Dukkansu juzu'i na rukuni ne, don haka kwatanta lambobin ƙasa yana yanke hukunci: 4 < 6 yana nufin rubu'i ya fi girma."),
        ]),
      },
      {
        heading: "Adadi ɗaya, sunaye da yawa",
        paragraphs: [
          "Ninka lambar sama da lambar ƙasa da lamba ɗaya maras sifili yana yin juzu'i mai daidaito. Ɓangarorin suna ƙara ƙanƙanta kuma suna ƙara yawa, amma adadin duka baya canzawa. Ninka 2/3 sama da ƙasa da 5 yana ba da 10/15. Ka canza sunan ɓangarorin ba tare da canza darajarsu ba.",
          "Don kwatanta juzu'i da lambobin ƙasa dabam, sake rubuta su da lambar ƙasa ɗaya. Uku bisa huɗu da biyu bisa uku dukkansu suna zama goma sha biyu: 2/3 = 8/12 da 3/4 = 9/12, don haka 3/4 ya fi girma. Don sauƙaƙawa, raba sama da ƙasa da maɓallin lamba har babu wani maɓalli sama da 1 da ya rage. Raba 12/18 da 6 yana ba da 2/3.",
        ],
        keyTerms: ["juzu'i mai daidaito", "lambar ƙasa ɗaya", "sauƙaƙawa", "maɓallin lamba"],
        question: "Wane juzu'i yake daidai da 2/3?",
        choices: [
          c("4/6", true, "Ninka lambar sama 2 da lambar ƙasa 3 da 2 yana ba da 4/6, wanda adadi ɗaya ne."),
          c("4/5", false, "An ninka lambar sama sau biyu, amma an ƙara 2 a lambar ƙasa maimakon ninka ta sau biyu."),
          c("2/6", false, "An ninka lambar ƙasa kaɗai da 2, don haka juzu'in rabin girman 2/3 ne."),
          c("3/4", false, "3/4 ya fi 2/3 girma. Ba daidai suke ba: 2/3 = 8/12 da 3/4 = 9/12."),
        ],
        why: "Ninka sama da ƙasa da lamba ɗaya yana riƙe juzu'in daidai da asalinsa.",
        rule: "Ninka ko raba lambar sama da lambar ƙasa da lamba ɗaya maras sifili yana canza sunan juzu'i ba tare da canza darajarsa ba.",
        formula: {
          notation: "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 da 2/3 = 8/12\ndon haka 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning:
            "Layi na farko yana yin juzu'i mai daidaito. Layukan tsakiya suna amfani da lambar ƙasa 12 don kwatantawa. Layi na ƙarshe yana sauƙaƙawa da maɓallin lamba 6.",
          example:
            "Ɓangarori daidai suna sa adadi ya zama abin kwatantawa. Tara bisa goma sha biyu ya fi takwas bisa goma sha biyu da ɗaya bisa goma sha biyu, don haka uku bisa huɗu ya fi girma.",
        },
        quickGo: q("Wanne ya fi girma, 3/5 ko 5/8?", [
          c("5/8", true, "A cikin arba'in: 3/5 = 24/40 da 5/8 = 25/40. Arba'in da biyar yana fi girma."),
          c("3/5", false, "Wannan yana kama da babba ne kawai don lambar ƙasa 5 ta fi ƙanƙanta. A cikin arba'in shi ne 24/40 a kan 25/40."),
          c("Dukkansu daidai suke", false, "Juzu'in sun bambanta da 1/40: 5/8 = 25/40 da 3/5 = 24/40."),
          c("Ba za a iya kwatanta su ba", false, "Kowane juzu'i biyu ana iya kwatanta su bayan sake rubuta su da lambar ƙasa ɗaya."),
        ]),
      },
      {
        heading: "Juzu'i lamba ɗaya ne a kan layi",
        paragraphs: [
          "Kowane juzu'i aya ɗaya ce a kan layin lambobi. Aya 3/4 tana tsakanin 0 da 1, kuma ta fi kusa da 1. Juzu'i da lambar samarsa ta fi lambar ƙasarsa shi ake kira juzu'i da ya fi ɗaya. Bakwai bisa huɗu ya fi ɗaya. Rubuta shi a matsayin adadi gauraye ɗaya da uku bisa huɗu, domin 7 ÷ 4 yana ba da 1 ragowar 3.",
          "Layin lambobi yana ba da gwajin sauri a kan rabi. Ninka lambar sama sau biyu ka kwatanta da lambar ƙasa. Idan ninkin ya fi ƙasa, juzu'in yana ƙasa da rabi. 5/12 yana ba da 10, wanda ya ƙasa da 12, don haka 5/12 yana ƙasa da rabi. Idan kana son zaɓi tsakanin juzu'i biyu, sake rubuta su da lambar ƙasa ɗaya.",
        ],
        keyTerms: ["juzu'i da ya fi ɗaya", "adadi gauraye", "layin lambobi"],
        question: "Wane adadi gauraye yake daidai da 7/4?",
        choices: [
          c("1 3/4", true, "7 ÷ 4 = 1 ragowar 3, don haka 7/4 ya zama ɗaya da uku bisa huɗu."),
          c("3 1/4", false, "Wannan yana musanya cikakken adadi da ragowar. 7 ÷ 4 yana ba da 1, ba 3 ba."),
          c("7 1/4", false, "Wannan yana riƙe 7 a matsayin cikakken adadi ba tare da rabawa ba. 7/4 ya kusa da 2, ba 7 ba."),
          c("4 3/4", false, "Wannan yana ɗaukar lambar ƙasa a matsayin cikakken adadi. 7 ÷ 4 = 1 ragowar 3."),
        ],
        why: "7 ÷ 4 yana ba da cikakke 1 da ragowar 3, don haka 7/4 = 1 3/4 a kan layin lambobi.",
        rule: "Juzu'i da ya fi ɗaya yana da wuri sama da 1; raba sama da ƙasa don canza shi zuwa adadi gauraye.",
        formula: {
          notation: "7/4 = 1 3/4\n5/12: 2 × 5 = 10 < 12, don haka 5/12 < 1/2\n3/4 = 9/12 > 6/12",
          meaning:
            "Raba lambar sama da lambar ƙasa don samun cikakken adadi da ragowar. Don kwatanta da rabi, ninka lambar sama sau biyu ka kwatanta da lambar ƙasa.",
          example:
            "Bakwai bisa huɗu ya zama ɗaya da uku bisa huɗu. Duba: 1 × 4 + 3 = 7, don haka ya dawo 7/4.",
        },
        quickGo: q("5/12 ya fi rabi ko ya ƙasa da rabi?", [
          c("Ya ƙasa da rabi", true, "Ninka lambar sama sau biyu: 2 × 5 = 10, wanda ya ƙasa da 12, don haka 5/12 yana ƙasa da rabi."),
          c("Ya fi rabi", false, "Wannan yana buƙatar ninkin 5 ya fi 12. Goma ya ƙasa da goma sha biyu."),
          c("Daidai yake da rabi", false, "Rabin 12 shine 6, kuma 5/12 ya ƙasa da 6/12 da 1/12."),
          c("Ba za a iya kwatanta shi da rabi ba", false, "Ninka lambar sama sau biyu yana kwatanta kowane juzu'i tabbatacce da rabi kai tsaye."),
        ]),
      },
      {
        heading: "Adadi na goma da kashi sunan lamba ɗaya ne",
        paragraphs: [
          "Juzu'i, adadi na goma da kashi hanyoyi uku ne na rubuta daraja ɗaya. Uku bisa huɗu, 0.75 da kashi 75 cikin ɗari dukkansu suna tsaye a aya ɗaya. Digon goma yana raba gidan ɗaya da gidan goma bisa goma. Canza juzu'i zuwa adadi na goma yana raba lambar sama da lambar ƙasa.",
          "Kashi wani ɓangare ne cikin ɗari, don haka canza adadi na goma zuwa kashi yana ninka da 100. Canza siffa ba ya canza adadin. Ganin wannan daraja a siffofi uku yana sauƙaƙa tambayoyin kashi domin adadi na goma shi ne hanya mafi sauri ta lissafta.",
        ],
        keyTerms: ["adadi na goma", "kashi", "digon goma"],
        question: "Wanne biyu yake nuna daraja ɗaya da 3/4?",
        choices: [
          c("0.75 da kashi 75", true, "Uku a raba huɗu shine 0.75, kuma ninka 0.75 da 100 yana ba da kashi 75."),
          c("0.34 da kashi 34", false, "Wannan yana ɗaukar lambobi 3 da 4 a matsayin adadi na goma. Raba 3 da 4 don samun 0.75."),
          c("0.75 da kashi 34", false, "0.75 daidai ne, amma 0.75 a matsayin kashi shine 75, ba 34 ba."),
          c("7.5 da kashi 75", false, "Digon goma yana gida ɗaya da yawa zuwa dama. Uku bisa huɗu ya ƙasa da ɗaya."),
        ],
        why: "Raba lambar sama da lambar ƙasa don adadi na goma, sannan ninka da 100 don kashi.",
        rule: "Juzu'i, adadi na goma da kashi na iya sunan lamba ɗaya: raba don adadi na goma, ninka da 100 don kashi.",
        formula: {
          notation: "3/4 = 3 ÷ 4 = 0.75\n0.75 × 100 = 75%\n1/5 = 0.20 = 20%",
          meaning:
            "Raba lambar sama da lambar ƙasa yana ba da adadi na goma. Kashi shi ne wannan adadi wanda aka ninka da 100.",
          example:
            "Uku bisa huɗu shine sifili da saba'in da biyar. Ninka da 100 kuma yana zama kashi saba'in da biyar. Darajar ba ta canza ba.",
        },
        quickGo: q("Rubuta 0.6 a matsayin kashi.", [
          c("Kashi 60", true, "Ninka 0.6 da 100 don samun kashi 60. Kashi yana ƙirga ɗari bisa ɗari, don haka 0.6 shine sittin bisa ɗari."),
          c("Kashi 6", false, "Wannan yana ninka da 10 maimakon 100. Kashi shida shine 0.06, sau goma ƙarami."),
          c("Kashi 0.6", false, "Wannan shine 0.006 a matsayin adadi na goma. Canzawa daga adadi na goma zuwa kashi yana ninka da 100."),
          c("Kashi 600", false, "Wannan yana ninka da 1000. Kashi ɗari shida shine 6, ba 0.6 ba."),
        ]),
      },
    ],
    summary: [
      "Za ka iya faɗin abin da lambar sama da lambar ƙasa suke ƙirgawa?",
      "Za ka iya yin juzu'i mai daidaito da kwatanta juzu'i biyu da lambar ƙasa ɗaya?",
      "Za ka iya komawa tsakanin juzu'i da ya fi ɗaya, adadi gauraye da aya a layin lambobi?",
      "Za ka iya rubuta daraja ɗaya a matsayin juzu'i, adadi na goma da kashi?",
    ],
  },
};
