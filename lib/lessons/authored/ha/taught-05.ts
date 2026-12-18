import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    hook:
      "Mutane biyu suna karanta magana ɗaya: 2 + 3 × 4. Ɗaya ya sami 20, ɗayan kuma ya sami 14. Babu wanda ya yi kuskuren lissafi. Sun bambanta a kan wane aiki zai fara, kuma rubutacciyar magana ba ta da murya da za ta sasanta su.",
    why:
      "Tsarin ayyukan lissafi yarjejeniya ce da ke sa kowane mai karatu ya sami daraja ɗaya. Ninkawa tana faruwa kafin tarawa saboda sakamakon ninkawa adadi ɗaya ne. Baka na ba da damar tambaya ta faɗi wane adadi take nufi. Sanin tsarin da dalilinsa na sa karantawa, warwarewa da gina magana su zama da sauƙi.",
    sections: [
      {
        heading: "Magana dole ta ɗauki ma'ana ɗaya",
        paragraphs: [
          "Magana mai ayyuka fiye da ɗaya tana buƙatar karatu ɗaya da aka yarda da shi. Tsarin ayyukan lissafi shi ne wannan yarjejeniya. Idan babu shi, 2 + 3 × 4 za a iya karanta shi daga hagu zuwa dama a matsayin 5 × 4 = 20, ko kuma a fara ninkawa a sami 2 + 12 = 14. Kowane lissafi na na'ura da tebur na bin wannan tsari ɗaya.",
          "Ninkawa tana ɗaure da ƙarfi saboda sakamakon ninkawa adadi ɗaya ne. Uku sau huɗu goma sha biyu ne, wanda aka yi da rukuni huɗu na uku. Biyun da ke gaba ana ƙara shi sau ɗaya a kan wannan adadin. Karanta daga hagu zuwa dama na ɗaukar uku a matsayin abin da za a ƙara kafin a ninka, wanda ke canza ma'anar magana.",
        ],
        keyTerms: ["tsarin ayyukan lissafi", "ninkawa", "adadi"],
        question: "Menene darajar 2 + 3 × 4?",
        choices: [
          c("14", true, "Ka fara ninkawa: 3 × 4 = 12, sa'an nan ka ƙara 2 ka sami 14."),
          c("20", false, "Wannan ya fara 2 + 3. Ninkawa tana faruwa kafin tarawa, don haka 3 × 4 dole ta fara."),
          c("24", false, "Wannan yana ninka dukkan lambobin. 3 da 4 ne kawai ake ninkawa, sa'an nan a ƙara 2."),
          c("9", false, "Wannan yana ƙara 2 + 3 sa'an nan ya ƙara 4. Maganar tana ɗauke da alamar ninkawa."),
        ],
        why: "Sakamakon 3 × 4 adadi ɗaya ne na 12, kuma ana ƙara 2 a kansa sau ɗaya.",
        rule: "Magana tana da daraja ɗaya da aka yarda da ita: yi ninkawa kafin tarawa saboda sakamakon ninkawa adadi ɗaya ne.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning: "Ana warware ninkawa da farko. Baka zai canza wane ɓangare ake ɗauka a matsayin adadi ɗaya.",
          example: "A 4 + 3 × 5, ka ninka 3 × 5 = 15 ka ƙara 4 ka sami 19. Da baka, (4 + 3) × 5 = 35.",
        },
        quickGo: q("Menene 5 + 2 × 6?", [
          c("17", true, "Ka fara 2 × 6 = 12, sa'an nan ka ƙara 5 ka sami 17."),
          c("42", false, "Wannan ya fara 5 + 2 = 7 sannan ya ninka da 6. Ninkawa dole ta fara."),
          c("30", false, "Wannan yana ninka 5 × 6 kuma ya yi watsi da 2. Sakamakon 2 × 6 = 12 ne, sannan a ƙara 5."),
          c("12", false, "Wannan yana warware 2 × 6 amma ya manta ƙara 5."),
        ]),
      },
      {
        heading: "Baka, sai maɗaukaki, sai ninkawa da rabawa",
        paragraphs: [
          "Ga tsarin: farko baka, sa'an nan maɗaukaki, sa'an nan ninkawa da rabawa, sa'an nan tarawa da ɗebewa. Yi aiki a cikin baka na ciki da farko. Ninkawa da rabawa suna kan matsayi ɗaya, don haka idan duka sun bayyana sai a yi daga hagu zuwa dama. Tarawa da ɗebewa su ma suna kan matsayi ɗaya kuma ana binsu daga hagu zuwa dama.",
          "Maɗaukaki hanya ce gajera ta rubuta maimaita ninkawa. A cikin 2³, tushe shi ne 2 kuma maɗaukaki 3 yana nufin 2 × 2 × 2 = 8. Ka warware maɗaukaki kafin ka ninka sakamakon da wani abu da ke kewaye da shi. Rabawa da ninkawa suna kan matsayi ɗaya, don haka 12 ÷ 3 × 2 = 4 × 2 = 8, ba 2 ba; rabawa tana shafar lambar da ke nan da nan bayanta kawai.",
        ],
        keyTerms: ["baka", "maɗaukaki", "tushe", "rabawa"],
        question: "Menene darajar 3 + 2³ × 2?",
        choices: [
          c("19", true, "Maɗaukakin 2³ = 8. Sa'an nan 8 × 2 = 16, kuma 3 + 16 = 19."),
          c("22", false, "Wannan ya fara 3 + 8 = 11 sannan ya ninka sau biyu. Ninkawa tana faruwa kafin tarawa."),
          c("16", false, "Wannan yana warware 2³ × 2 = 16 amma ya bar 3."),
          c("11", false, "Wannan yana warware 3 + 2³ = 11 amma bai ninka da 2 a ƙarshe ba."),
        ],
        why: "Ka yi maɗaukaki da farko, sa'an nan ninkawa, sa'an nan tarawa.",
        rule: "Bi tsarin: baka, maɗaukaki, ninkawa da rabawa, sa'an nan tarawa da ɗebewa; yi daga hagu zuwa dama kawai idan ayyukan biyu suna kan matsayi ɗaya.",
        formula: {
          notation: "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning: "Ana warware maɗaukaki kafin ninkawa, kuma baka kafin rabawa. Ayyukan da ke kan matsayi ɗaya suna tafiya daga hagu zuwa dama.",
          example: "A cikin 36 ÷ (2 + 4) × 3, baka tana ba da 6. Sa'an nan 36 ÷ 6 = 6 kuma 6 × 3 = 18.",
        },
        quickGo: q("Warware 20 ÷ 5 × 2.", [
          c("8", true, "Rabawa da ninkawa suna kan matsayi ɗaya, don haka daga hagu zuwa dama: 20 ÷ 5 = 4, sannan 4 × 2 = 8."),
          c("2", false, "Wannan ya fara 5 × 2. Rabawa da ninkawa suna kan matsayi ɗaya, don haka raba daga hagu da farko."),
          c("4", false, "Wannan ya raba 20 da 5 sannan ya tsaya. Maganar tana da × 2 a yi."),
          c("40", false, "Wannan yana ninka da 2 kafin raba da 5. Daga hagu zuwa dama rabawa ce ta fara."),
        ]),
      },
      {
        heading: "Kana iya ƙara baka, ba kawai bin su ba",
        paragraphs: [
          "Baka tana bayyana wane ɓangare na magana adadi ɗaya ne. Lambobi ɗaya na iya ba da daraja dabam da tsari dabam: 3 + 4 × 5 = 23, yayin da (3 + 4) × 5 = 35. Baka kayan aiki ne na bayyana haɗin da kake nufi, ba ka'ida da za a bi kawai ba.",
          "Don zaɓar inda baka za ta je, ka yi aiki da baya daga darajar da kake so. A cikin 8 + 2 × 5, darajar da babu baka ita ce 18. Don kai 50, dole a yi tarawa da farko, don haka ka rubuta (8 + 2) × 5. Bayan ka sa baka, ka sake warware lambobin don tabbatar ka sami darajar da kake so.",
        ],
        keyTerms: ["baka", "tarawa"],
        question: "A ina za a sa baka a 3 + 4 × 5 don daraja ta zama 35?",
        choices: [
          c("(3 + 4) × 5", true, "Baka tana ba da 7, sa'an nan 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "Wannan yana sa baka a ninkawar da ta riga ta fara, don haka darajar ta zama 23."),
          c("(3 + 4 × 5)", false, "Baka a kewayen dukan magana ba ta canza haɗin da ninkawa take bi, don haka 23 ce."),
          c("Babu bukatar baka", false, "Idan babu baka, 4 × 5 na faruwa da farko, don haka darajar 23 ce, ba 35 ba."),
        ],
        why: "Idan an fara 3 + 4 ana samun 7, kuma 7 × 5 na samun 35 da ake so.",
        rule: "Baka tana ƙayyade wane ɓangare na magana adadi ɗaya ne, kuma aiki da baya daga abin da ake so na nuna inda za ta tsaya.",
        formula: {
          notation: "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning: "Canza wurin baka yana canza haɗin magana, ba lambobin ba. Ana warware abin da ke cikin baka da farko.",
          example: "Lambobi 6, 2 da 3 suna ba da 12 ba tare da baka ba, amma 24 idan an sa baka a tarawa. Lambobin ba su canza ba, haɗin ne ya canza.",
        },
        quickGo: q("Sa baka a 8 + 2 × 5 don daraja ta zama 50.", [
          c("(8 + 2) × 5", true, "Baka tana ba da 10, sa'an nan 10 × 5 = 50."),
          c("8 + (2 × 5)", false, "Wannan yana sa baka a ninkawar da ta riga ta fara, don haka darajar ta zama 18."),
          c("(8 + 2 × 5)", false, "Baka a kewayen dukan magana ba ta canza komai; ninkawa na fara, don haka 18 ce."),
          c("Babu bukatar baka", false, "Idan babu baka, darajar ita ce 8 + 10 = 18, ba 50 ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayyana dalilin da yasa ninkawa take faruwa kafin tarawa?",
      "Ka iya bin tsarin baka, maɗaukaki, ninkawa da rabawa, sa'an nan tarawa da ɗebewa?",
      "Ka iya yin aiki daga hagu zuwa dama idan ayyuka biyu suna kan matsayi ɗaya?",
      "Ka iya sa baka don samun daraja da ake so sannan ka gwada amsar?",
    ],
  },

  "indices-intro": {
    hook:
      "Wata takarda tana da kauri kusan 0.1 mm. Ka ninka ta rabi sau goma. Tulin zai yi kauri 0.1 × 2¹⁰ = 102.4 mm, kusan fadin hannunka. Tulin yana da ɗaruruwan 1024, ba 10 × 2 = 20 ba.",
    why:
      "Maɗaukaki hanya ce gajera ta maimaita ninkawa, ba sabon aiki ba. Ka'idodinsa suna zuwa daga ƙidaya kwafi na tushe ɗaya, kuma suna ci gaba har zuwa sifili, maɗaukaki maras kyau da maɗaukakin juzu'i.",
    sections: [
      {
        heading: "Maɗaukaki na ƙidaya kwafi. Ba ya ninkawa.",
        paragraphs: [
          "Alamar aⁿ tana nufin kwafi n na a da aka ninka tare. Don haka a⁵ = a × a × a × a × a. a shi ne tushe, wato lambar da ake ninkawa. 5 shi ne maɗaukaki. Maɗaukaki na ƙidaya kwafi, ba ya ninka tushe. 3⁴ = 3 × 3 × 3 × 3 = 81, ba 3 × 4 = 12 ba. Haka kuma 2¹⁰ = 1024, ba 20 ba.",
          "Rubutun yana riga yana cikin raka'o'in fage da girma. Murabba'i mai gefe 5 cm yana da fage 5² = 25 cm², kuma kubu mai gefe 5 cm yana da girma 5³ = 125 cm³. A aljebra, x · x · x shi ne x³. Maɗaukaki na shafar lambar da aka rubuta shi a kanta kawai. Don haka 2x³ na nufin 2 × x³; 2 shi ne coefficient, wato lambar da ke ninka ɓangaren harafi. Baka tana canza tushe: (2x)³ = 8x³, yayin da 2x³ = 2 × x³.",
        ],
        keyTerms: ["maɗaukaki", "tushe", "coefficient"],
        question: "Menene darajar 3⁴?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. Maɗaukaki na ƙidaya kwafi huɗu na tushe 3."),
          c("12", false, "Wannan yana ninka tushe da maɗaukaki: 3 × 4. Maɗaukaki na ƙidaya kwafi, don haka amsar 81 ce."),
          c("64", false, "64 shi ne 4³, ba 3⁴ ba. A nan tushe 3 ne kuma maɗaukaki 4."),
          c("27", false, "27 shi ne 3³, kwafi ɗaya ya ranta. 3⁴ na buƙatar kwafi huɗu, don haka 81."),
        ],
        why: "3⁴ yana nufin ninkin kwafi huɗu na 3, kuma 3 × 3 × 3 × 3 = 81.",
        rule: "Maɗaukaki na faɗin adadin kwafi na tushe da aka ninka tare, ba adadin da ake ninka tushe da shi ba.",
        formula: {
          notation: "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² kuma 5³ = 125 cm³",
          meaning: "Lambar da ke sama tana ƙidaya kwafi na tushe. Coefficient da ke waje tana ninka maɗaukaki, amma baka tana sa coefficient ɗin ta shiga cikin maɗaukaki.",
          example: "Idan x = 2, to 2x³ = 2 × 8 = 16, amma (2x)³ = 4³ = 64. Baka ce take bayyana wane lamba ake yi wa kubu.",
        },
        quickGo: q("Menene darajar 2⁵?", [
          c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, wato ninkin kwafi biyar na 2."),
          c("10", false, "Wannan yana ninka 2 da 5. Maɗaukaki na ƙidaya kwafi biyar na 2, don haka 32."),
          c("25", false, "25 shi ne 5², ba 2⁵ ba. A nan tushe 2 ne kuma an ninka shi sau biyar."),
          c("64", false, "64 shi ne 2⁶, kwafi shida na 2. 2⁵ na da kwafi biyar, don haka 32."),
        ]),
      },
      {
        heading: "Ninkawa na ƙara adadin kwafi. Rabawa na ɗebewa.",
        paragraphs: [
          "Ka rubuta a² × a³ a matsayin (a × a)(a × a × a). Ka ga kwafi biyar na a, don haka a² × a³ = a⁵. A wannan ka'idar ninkawa, ana ƙara maɗaukaki, kuma tana aiki ne kawai idan tushen ɗaya ne. 2³ × 2² = 2⁵, amma 2³ × 3² ba za a rubuta shi a matsayin maɗaukaki ɗaya ba saboda kwafin lambobi dabam ne.",
          "Rabawa na soke kwafi: a⁵ ÷ a² = a³, kuma gaba ɗaya aᵐ ÷ aⁿ = aᵐ⁻ⁿ, matukar tushe ba sifili ba ne. Ana sarrafa coefficient dabam da maɗaukaki: 3a² × 4a³ = 12a⁵, kuma 8x⁵ ÷ 2x² = 4x³. Maɗaukaki a kan maɗaukaki na bi ka'ida dabam: (a²)³ kwafi uku ne na a², don haka kwafi shida na a, wato (aᵐ)ⁿ = aᵐⁿ. Haɗa ka'idar ninkawa da ta maɗaukaki a kan maɗaukaki shi ne kuskuren da aka fi yawan yi.",
        ],
        keyTerms: ["maɗaukaki", "tushe", "coefficient", "rabawa"],
        question: "Menene darajar a² × a³?",
        choices: [
          c("a⁵", true, "Tushen ɗaya ne, don haka a ninka maɗaukaki ana ƙara su: 2 + 3 = 5."),
          c("a⁶", false, "Wannan yana ninka maɗaukaki. Wannan ka'idar maɗaukaki a kan maɗaukaki ce, ba ta ninkawa ba."),
          c("a¹", false, "Wannan yana debe maɗaukaki, wato ka'idar rabawa, ba ta ninkawa ba."),
          c("2a⁵", false, "Babu coefficient a cikin ninkin. a² × a³ a⁵ ne kawai."),
        ],
        why: "Ka rubuta kwafin: kwafi biyu da kwafi uku suna haɗuwa su zama kwafi biyar, don haka ana ƙara maɗaukaki.",
        rule: "Idan tushe ɗaya ne, ninkawa na ƙara maɗaukaki, rabawa na debe maɗaukaki, kuma maɗaukaki a kan maɗaukaki na ninka maɗaukaki.",
        formula: {
          notation: "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning: "Ninkawa na haɗa rukunin kwafi, don haka maɗaukaki na tarawa. Rabawa na soke kwafi, don haka maɗaukaki na ɗebewa. Maɗaukaki a kan maɗaukaki na yin rukunoni da yawa, don haka maɗaukaki na ninkawa.",
          example: "Idan a = 2, to a² × a³ = 4 × 8 = 32 = 2⁵, ba 2⁶ = 64 ba. Saka lamba na nuna cewa ƙara maɗaukaki a ninkawa daidai ne.",
        },
        quickGo: q("Sauƙaƙa 5⁴ × 5³ zuwa maɗaukaki ɗaya.", [
          c("5⁷", true, "Tushe 5 ɗaya ne, don haka a ƙara maɗaukaki: 4 + 3 = 7."),
          c("5¹²", false, "Wannan yana ninka maɗaukaki. Ninkawa na ƙara adadin kwafi, don haka 5⁷."),
          c("5¹", false, "Wannan yana debe maɗaukaki, wato ka'idar rabawa. A ninkawa ana samun 5⁷."),
          c("10⁷", false, "Idan ana ninka maɗaukakin 5, tushe 5 ne kawai. Maɗaukaki ne kawai ke canzawa."),
        ]),
      },
      {
        heading: "Maɗaukakin sifili da maras kyau na ci gaba da tsari.",
        paragraphs: [
          "A kowane tushe da ba sifili ba, a⁰ = 1. Ka raba aⁿ da aⁿ: ka'idar rabawa tana ba da a⁰, kuma darajar ita ce 1 saboda an raba lamba da kanta. Misali 5³ ÷ 5³ = 125 ÷ 125 = 1, don haka 5⁰ = 1. Wannan ba sabuwar ma'ana da aka ƙirƙira don cike gibi ba ce; ta zo daga ka'idar rabawa. Tushe ba zai iya zama sifili ba saboda rabawa da sifili ba ta yiwuwa, shi ya sa 0⁰ ba shi da ma'ana.",
          "Ka rubuta maɗaukakin 2 suna sauka: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Kowanne ajali rabin wanda ya gabata ne. Maɗaukaki maras kyau yana nufin juyawa: a⁻ⁿ = 1/aⁿ, matukar tushe ba sifili ba ne. Ka'idar rabawa tana ba da 2² ÷ 2⁵ = 2⁻³, kuma rabawar kanta ita ce 4 ÷ 32 = 1/8, don haka 2⁻³ = 1/8. Maɗaukaki maras kyau yana sa maɗaukakin ya sauka ƙarƙashin layin juzu'i; ba ya mai da darajar maras kyau.",
        ],
        keyTerms: ["maɗaukaki", "tushe", "juyawa"],
        question: "Menene darajar 2⁻³?",
        choices: [
          c("1/8", true, "Maɗaukaki maras kyau na nufin juyawa: 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "Maɗaukaki maras kyau na nufin rabawa ko juyawa, ba alamar ɗebewa ba. 2⁻³ = 1/8."),
          c("−6", false, "Wannan yana ninka 2 da −3. Maɗaukaki maras kyau na nufin juyawa, don haka amsar 1/8 ce."),
          c("6", false, "Wannan yana ninka 2 da 3 kuma ya bar alamar ɗebewa. 2⁻³ = 1/8."),
        ],
        why: "Maɗaukaki maras kyau na nufin ɗaya a kan maɗaukakin mai kyau: 1/2³ = 1/8.",
        rule: "A kowane tushe da ba sifili ba, a⁰ = 1 kuma a⁻ⁿ = 1/aⁿ, don haka maɗaukaki maras kyau juyawa ne, ba daraja maras kyau ba.",
        formula: {
          notation: "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning: "Raba maɗaukaki daidai da kansa na ba da maɗaukakin sifili, wanda darajarsa ta kamata ta zama 1. Ci gaba da ɗebewa a ƙasa da sifili na ba da maɗaukaki maras kyau, wanda ke nufin juyawa.",
          example: "Maɗaukakin 2 na sauka: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Kowane mataki yana rabawa da 2, don haka 2⁻¹ = 1/2 kuma 2⁻² = 1/4, kuma darajar tana da kyau.",
        },
        quickGo: q("Menene darajar 4⁻²?", [
          c("1/16", true, "4⁻² = 1/4² = 1/16. Maɗaukaki maras kyau yana ɗaukar juyawar murabba'in."),
          c("−16", false, "Ko da maɗaukaki maras kyau ne, darajar tana da kyau: 1/4² = 1/16."),
          c("−8", false, "Wannan yana ninka 4 da −2. Maɗaukaki maras kyau na nufin juyawa, ba ninkawa ba."),
          c("1/8", false, "8 shi ne 2³, ba 4² ba. 4² = 16, don haka 4⁻² = 1/16."),
        ]),
      },
      {
        heading: "Maɗaukakin juzu'i tushe ne. Tarkuna biyu sun rage.",
        paragraphs: [
          "Maɗaukakin juzu'i na nufin tushe. Idan a¹⁄² × a¹⁄² = a¹, to a¹⁄² yana ninka kansa ya ba da a, don haka a¹⁄² = √a ga a ≥ 0. Gaba ɗaya aᵐ⁄ⁿ = (ⁿ√a)ᵐ: lambar ƙasa ta juzu'in tana nuna tushe, lambar sama kuma tana nuna maɗaukaki. Misali 16³⁄⁴ = (⁴√16)³ = 2³ = 8, kuma 27²⁄³ = (³√27)² = 3² = 9. Tushen murabba'i da tushen kubu suna ba da lambar da aka yi mata murabba'i ko kubu. Maɗaukakin juzu'i ba ninkawa da juzu'i ba ne.",
          "Tarkuna biyu sun tsira. Na farko shi ne inda maɗaukaki yake: 2x³ na nufin 2 × x³, amma (2x)³ = 8x³; idan x = 2, na farko 16 ne, na biyu kuma 64. Na biyu shi ne yin amfani da ka'idar ninkawa a kan tarawa: a² × a³ = a⁵, amma a² + a³ ba a⁵ ba ne, domin idan a = 2, 4 + 8 = 12 yayin da a⁵ = 32. Idan ka yi shakka a kan ka'ida, saka ƙaramin lamba a wurin harafi ka warware ɓangarorin biyu. Ka'idar da ta kasa a a = 2 ba ka'ida ba ce.",
        ],
        keyTerms: ["maɗaukaki", "juzu'i", "tushen murabba'i", "tushen kubu"],
        question: "Menene darajar 16¹⁄²?",
        choices: [
          c("4", true, "Maɗaukakin 1/2 na nufin tushen murabba'i, kuma √16 = 4 domin 4 × 4 = 16."),
          c("8", false, "Wannan yana raba 16 da rabi. Maɗaukakin 1/2 na nufin tushen murabba'i, ba rabin lamba ba."),
          c("256", false, "Wannan yana yin murabba'in 16. Maɗaukaki 2 da maɗaukakin 1/2 dabam ne; √16 = 4."),
          c("32", false, "Wannan yana ninka 16 sau biyu. Maɗaukakin 1/2 na neman tushen murabba'i, wanda shi ne 4."),
        ],
        why: "Maɗaukakin 1/2 na nufin tushen murabba'i, kuma 4 × 4 = 16, don haka 16¹⁄² = 4.",
        rule: "Maɗaukakin juzu'i na ɗaukar tushe da lambar ƙasa, sannan maɗaukaki da lambar sama; saka ƙaramin lamba na iya gwada kowace dabarar maɗaukaki.",
        formula: {
          notation: "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning: "Lambar ƙasa ta maɗaukakin juzu'i tana faɗin wane tushe a ɗauka, lambar sama kuma tana faɗin wane maɗaukaki a yi. Ɗaukar tushe da farko na sa lambar ta zama ƙarama.",
          example: "16³⁄⁴ shi ne 8, ba 16 × 3/4 = 12 ba. 16³⁄⁴ = (⁴√16)³ = 2³ = 8. Maɗaukakin juzu'i ba ya nufin ninka da juzu'in.",
        },
        quickGo: q("Menene darajar 81¹⁄²?", [
          c("9", true, "81¹⁄² = √81 = 9 domin 9 × 9 = 81."),
          c("27", false, "27 shi ne 81 ÷ 3. Maɗaukakin 1/2 na neman lambar da ta ninka kanta ta ba da 81, wato 9."),
          c("18", false, "Wannan rabin 36 ne, ba 81 ba. 81¹⁄² = √81 = 9."),
          c("40.5", false, "Wannan rabin 81 ne. Maɗaukakin 1/2 na neman tushen murabba'i, ba rabi ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayyana cewa maɗaukaki na ƙidaya kwafi, ba ya ninkawa?",
      "Ka iya amfani da ka'idar ninkawa, rabawa da maɗaukaki a kan maɗaukaki?",
      "Ka iya bayyana maɗaukakin sifili da maras kyau daga tsarin?",
      "Ka iya juya maɗaukakin juzu'i zuwa tushe kuma ka gwada shi da ƙaramin lamba?",
      "Ka iya gane maɗaukaki da aka sanya a wuri mara kyau ko ka'idar da aka yi kuskure, sannan ka gwada ta hanyar maye gurbin lamba?",
    ],
  },
};
