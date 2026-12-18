import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    hook:
      "Wani girke-girke yana neman kashi biyu cikin uku na kofi. A kan kofin an yi alama a goma sha biyu. Kashi biyu cikin uku ba adadi dabam ba ne a goma sha biyu; adadi ɗaya ne, sai dai an ƙidaya shi a ƙananan sassa. Yawancin kuskuren juzu'ai kan girman ɓangare ne, ba kan lissafi ba.",
    why:
      "Lambar ƙasa tana gaya girman ɓangare ɗaya, lambar sama kuma tana ƙidaya ɓangarorin. Adadi ana iya haɗawa ne kawai lokacin da girmansu ya daidai. Ninkawa tana nemo ɓangare na ɓangare, rabawa tana ƙidaya nawa ne za su shiga, kuma adadi gauraye dole a mai da shi juzu'i mara kyau kafin a yi lissafi.",
    sections: [
      {
        heading: "Lambar ƙasa tana nuna girma",
        paragraphs: [
          "Juzu'i yana ɗauke da bayanai biyu. Lambar ƙasa ita ce lambar da ke ƙasa, kuma tana gaya girman ɓangare ɗaya. Kashi ɗaya cikin huɗu ya fi kashi ɗaya cikin shida girma, domin ana raba gaba ɗaya zuwa ɓangarori kaɗan. Lambar sama ita ce lambar da ke sama, kuma tana ƙidaya ɓangarori nawa kake da su. Kashi uku cikin huɗu da kashi ɗaya cikin huɗu ana haɗa su kai tsaye domin dukansu suna ƙidaya huɗu cikin huɗu; huɗu cikin huɗu suka zama gaba ɗaya.",
          "Amma kashi ɗaya cikin uku da kashi ɗaya cikin huɗu ba za a haɗa su ta hanyar haɗa lambobin sama da lambobin ƙasa ba. Ƙididdigar da ake yi ɗaya ce ga ɓangarori uku, ɗaya kuma ga ɓangarori huɗu, don haka girmansu ya bambanta. Awo haka yake: mita uku da santimita huɗu ba su zama bakwai ba har sai ka mai da su raka'a ɗaya. Lambar ƙasa ɗaya ita ce girman da suka raba, wanda ke sa ƙididdigar ta zama mai ma'ana.",
        ],
        keyTerms: ["lambar ƙasa", "lambar sama", "lambar ƙasa ɗaya"],
        question: "Me ya sa ba za a haɗa 1/3 + 1/4 ta haɗa lambobin sama da na ƙasa kawai ba?",
        choices: [
          c("Girman sashen uku da sashen huɗu ya bambanta", true, "Ƙididdigar tana nufin ɓangarori masu girma dabam, don haka dole a sake rubuta su da lambar ƙasa ɗaya kafin haɗawa."),
          c("Domin lambobin ƙasa duka biyu ne mara biyu", false, "Ko lambar ƙasa tana da biyu ko a'a, ba ita ce ke yanke hanyar ba. Matsalar ita ce girman ɓangarori ya bambanta."),
          c("Domin amsar dole ta fi 1 girma", false, "1/3 + 1/4 bai kai 1 ba. Batun girman amsar ba ne, batun girman ɓangarori ne."),
          c("Za a iya haɗa lambobin sama da na ƙasa", false, "Haɗa lambobin sama da na ƙasa yana ba da 2/7, wanda bai kai 1/3 ba. Jimlar juzu'ai masu kyau dole ta fi kowane ɗaya girma."),
        ],
        why: "Ƙididdigar ɓangarori daidai girmansu ne kawai ake haɗawa, don haka ana buƙatar lambar ƙasa ɗaya da farko.",
        rule: "Lambar ƙasa tana gaya girman ɓangare, don haka ana iya haɗa ko debe juzu'ai ne kawai idan lambobin ƙasarsu sun yi daidai.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning: "Idan lambobin ƙasa sun yi daidai, a haɗa lambobin sama a bar lambar ƙasa. Idan sun bambanta, a fara sake rubutu.",
          example: "Kashi uku cikin huɗu da kashi ɗaya cikin huɗu huɗu cikin huɗu ne, wato gaba ɗaya. Kashi biyu cikin biyar da kashi ɗaya cikin biyar uku cikin biyar ne.",
        },
        quickGo: q("Wanne daidaito ne za a iya haɗawa kai tsaye ba tare da canza juzu'in ba?", [
          c("2/7 + 3/7", true, "Dukansu suna ƙidaya kashi bakwai, don haka lambobin sama suna haɗuwa kai tsaye: 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Rabin da kashi ɗaya cikin uku girmansu ya bambanta. Sake rubuta su a kashi shida kafin haɗawa."),
          c("3/4 + 2/5", false, "Kashi huɗu cikin huɗu da kashi biyu cikin biyar girmansu ya bambanta. Ana buƙatar lambar ƙasa ɗaya 20."),
          c("1/6 + 1/8", false, "Kashi shida da kashi takwas girmansu ya bambanta. Sake rubuta duka biyu da lambar ƙasa ɗaya da farko."),
        ]),
      },
      {
        heading: "Lambar ƙasa ɗaya tana canza suna, ba adadi ba",
        paragraphs: [
          "Ninka lambar sama da lambar ƙasa da lamba ɗaya yana ba da juzu'i daidai. Kashi ɗaya cikin uku yana zama 4/12 idan ka ninka lambobin biyu da huɗu. Kashi ɗaya cikin huɗu yana zama 3/12 idan ka ninka lambobin biyu da uku. Ƙananan ɓangarorin sun fi girmansu sau huɗu ƙanƙanta, adadinsu kuma ya ninka sau huɗu, don haka kowane juzu'i ya riƙe darajarsa.",
          "Wannan lambar ƙasa ɗaya da suke raba ita ce lambar ƙasa ɗaya. Ƙaramin ninkin lamba na kowa na lambobin ƙasa yana sa adadi ya kasance ƙanana, amma kowane ninkin lamba na kowa yana aiki kuma yana iya buƙatar sauƙaƙawa a ƙarshe. Ɗebewa ma yana buƙatar irin wannan sake rubutu. Kada ka taɓa haɗa lambobin ƙasa: haɗa girma biyu yana ƙirƙirar girman da ba na kowane juzu'i ba.",
        ],
        keyTerms: ["juzu'i daidai", "ƙaramin ninkin lamba na kowa", "lambar ƙasa ɗaya"],
        question: "Me ne 1/3 a kashi goma sha biyu?",
        choices: [
          c("4/12", true, "Ninka lambar sama da lambar ƙasa na 1/3 da huɗu yana ba da 4/12, adadi ɗaya a ƙananan ɓangarori."),
          c("3/12", false, "Wannan yana ninka lambar ƙasa da huɗu kawai. Dole a ninka lambar sama da wannan lamba."),
          c("1/12", false, "Wannan yana canza lambar ƙasa ba tare da ninka lambar sama ba, don haka juzu'in ya yi ƙanƙanta sosai."),
          c("4/9", false, "Wannan yana ƙara uku ga lambobin biyu, maimakon ninka su da lamba ɗaya."),
        ],
        why: "Kashi ɗaya cikin uku yana zama kashi huɗu cikin goma sha biyu idan ka ninka sama da ƙasa da huɗu.",
        rule: "Ninka lambar sama da lambar ƙasa da lamba ɗaya yana ƙirƙirar juzu'i daidai da ɓangarori girmansu ɗaya.",
        formula: {
          notation: "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning: "Ana sake rubuta kowane juzu'i da lambar ƙasa ɗaya 12. Sa'an nan a haɗa ko a debe lambobin sama kawai.",
          example: "Domin 1/3 + 1/4, ƙaramin ninkin lamba na kowa na uku da huɗu 12 ne. Kashi huɗu cikin goma sha biyu da kashi uku cikin goma sha biyu bakwai cikin goma sha biyu ne.",
        },
        quickGo: q("Yi lissafin 1/2 + 1/5.", [
          c("7/10", true, "Sake rubuta 1/2 a 5/10 da 1/5 a 2/10. Sa'an nan 5/10 + 2/10 = 7/10."),
          c("2/7", false, "Wannan yana haɗa lambobin sama da lambobin ƙasa. Dole a fara daidaita lambobin ƙasa."),
          c("3/10", false, "Wannan yana mai da 1/5 zuwa 2/10 amma yana barin 1/2 a kashi ɗaya cikin goma. Rabi kashi biyar ne cikin goma."),
          c("1/7", false, "Wannan ba jimlar juzu'in biyu ba ce. Yi amfani da kashi goma: 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Ninkawa na nufin na; rabawa na nufin nawa ne suka shiga",
        paragraphs: [
          "Kashi biyu cikin uku na kashi uku cikin biyar yana nufin ɓangare na ɓangare. Ka ninka lambobin sama, ka kuma ninka lambobin ƙasa: (2 × 3)/(3 × 5) = 6/15 = 2/5. Idan duka juzu'ai sun fi ƙasa da ɗaya, amsar dole ta fi kowane ɗaya ƙanƙanta. Juzu'in da ya fi ɗaya yana iya sa amsar ta fi girma, kamar 3/2 × 8/3 = 4.",
          "Rabawa tana yin tambaya dabam: nawa ne na mai rabawa za su shiga cikin abin da ake rabawa? Kashi biyu cikin uku a raba da kashi ɗaya cikin shida yana tambaya nawa kashi ɗaya cikin shida za su shiga cikin kashi biyu cikin uku. Kashi biyu cikin uku kashi huɗu cikin shida ne, don haka amsar huɗu ce. Rabawa da juzu'i yana ɗaya da ninkawa da juzu'in juyawa na juzu'in da ya biyo baya.",
        ],
        keyTerms: ["juzu'in juyawa", "rabawa"],
        question: "Menene sauƙaƙan siffar 2/3 × 3/5?",
        choices: [
          c("2/5", true, "Ninka lambobin sama da na ƙasa yana ba da (2 × 3)/(3 × 5) = 6/15, wanda ke sauƙaƙawa zuwa 2/5."),
          c("5/8", false, "Wannan yana haɗa lambobin sama da na ƙasa maimakon ninka su."),
          c("6/8", false, "Lambar sama 6 daidai ce, amma lambar ƙasa yakamata ta zama 3 × 5 = 15, ba 3 + 5 = 8 ba."),
          c("2/15", false, "Wannan yana ninka lambar sama ba daidai ba. Biyu sau uku shida ne, don haka 6/15 = 2/5."),
        ],
        why: "Ninkawa kai tsaye yana ba da 6/15, sa'an nan raba sama da ƙasa da uku yana ba da 2/5.",
        rule: "Domin neman ɓangare na ɓangare, ninka juzu'ai kai tsaye; domin rabawa da juzu'i, ninka da juzu'in juyawa.",
        formula: {
          notation: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning: "Ninkawa yana ninka adadi da girma. Rabawa tana ninka da juzu'in juyawa, domin yana ƙidaya nawa ne na mai rabawa zai shiga ciki.",
          example: "Kashi uku bisa biyu sau kashi takwas bisa uku huɗu ne, wanda ya fi kashi takwas bisa uku girma. Mai ninka da ya fi ɗaya yana ɗaukar kwafi fiye da ɗaya.",
        },
        quickGo: q("Yi lissafin 3/4 ÷ 1/8.", [
          c("6", true, "Kashi uku cikin huɗu kashi shida cikin takwas ne, don haka kashi shida cikin takwas suna shiga ciki. Haka kuma 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "Wannan yana ninka 3/4 da 1/8 maimakon rabawa. Rabawa da 1/8 yana buƙatar juzu'in juyawa 8/1."),
          c("1/6", false, "Wannan yana juya abin da ake rabawa, ba mai rabawa ba. Bar 3/4 a wurin sa ka ninka da 8/1."),
          c("2", false, "Yi lissafi: kashi biyu cikin takwas suna shiga cikin kashi uku cikin huɗu sau shida, ba sau biyu ba."),
        ]),
      },
      {
        heading: "Adadi gauraye da juzu'i mara kyau suna nuna adadi ɗaya",
        paragraphs: [
          "Adadi gauraye kamar 2 3/4 yana nufin gaba biyu da kashi uku cikin huɗu. Kowane gaba cikakke kashi huɗu cikin huɗu ne, don haka gaba biyu kashi takwas cikin huɗu ne. Kashi takwas cikin huɗu da kashi uku cikin huɗu kashi goma sha ɗaya cikin huɗu ne. Wannan shi ne juzu'i mara kyau, domin lambar sama ta fi lambar ƙasa girma. Don mai da adadi gauraye, ninka cikakkiyar lamba da lambar ƙasa, ƙara lambar sama, ka bar lambar ƙasa a wurin ta.",
          "Kafin haɗawa, ɗebewa, ninkawa ko rabawa, mai da adadi gauraye zuwa juzu'i mara kyau. A ninkawa ba za a ninka gabaɗikan sassan dabam da juzu'ai ba: 1 1/2 × 2 2/3 shi ne 3/2 × 8/3 = 24/6 = 4, ba 2 1/3 ba. Bayan lissafi, sake rubuta shi a siffar adadi gauraye idan tambayar ta buƙaci haka.",
        ],
        keyTerms: ["adadi gauraye", "juzu'i mara kyau"],
        question: "A rubuta 2 3/4 a matsayin juzu'i mara kyau, me za a samu?",
        choices: [
          c("11/4", true, "Gaba biyu takwas cikin huɗu ne, da ƙari uku cikin huɗu suna ba da goma sha ɗaya cikin huɗu."),
          c("23/4", false, "Wannan yana haɗa lambobi 2 da 3 kawai. Dole a fara ninka gaba biyu da huɗu."),
          c("5/4", false, "Wannan yana ƙara 2 + 3 don lambar sama amma ya bar huɗu. Kowane gaba huɗu cikin huɗu ne, don haka gaba biyu takwas cikin huɗu ne."),
          c("9/4", false, "Wannan shi ne 2 1/4. Gaba biyu takwas cikin huɗu ne, da ƙari uku cikin huɗu, don haka goma sha ɗaya cikin huɗu."),
        ],
        why: "Gaba biyu takwas cikin huɗu ne, da ƙari uku cikin huɗu yana ba da goma sha ɗaya cikin huɗu.",
        rule: "Adadi gauraye cikakkiyar lamba ne tare da juzu'i; kafin lissafi, mai da shi juzu'i mara kyau.",
        formula: {
          notation: "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning: "Ninka cikakkiyar lamba da lambar ƙasa, sa'an nan ƙara lambar sama. Bayan haka yi amfani da juzu'i mara kyau a lissafi.",
          example: "Domin haɗa 3 1/3 da 2 1/2, mai da su 10/3 da 5/2, sa'an nan 20/6 da 15/6. Jimlar 35/6 ce, wato 5 5/6.",
        },
        quickGo: q("Yi lissafin 2 1/4 × 1 1/3.", [
          c("3", true, "Mai da duka biyu zuwa juzu'i mara kyau: 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "Wannan yana ninka gabaɗikan sassan dabam. Adadi gauraye lamba ɗaya ce, don haka sai an fara mai da shi."),
          c("9/4", false, "Wannan juzu'i mara kyau na farko ne kawai. Dole a ninka duka abubuwan ninkawa."),
          c("4", false, "Duba lissafi: 9/4 × 4/3 = 36/12 = 3, ba huɗu ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayyana dalilin da ya sa ake buƙatar ɓangarori girmansu ɗaya kafin haɗawa ko ɗebewa?",
      "Ka iya rubuta juzu'ai da lambar ƙasa ɗaya?",
      "Ka iya ninka juzu'ai kuma ka faɗi dalilin da ya sa amsar ta fi kowane ɗaya ƙanƙanta?",
      "Ka iya raba da juzu'i ta ninkawa da juzu'in juyawa?",
      "Ka iya mai da adadi gauraye zuwa juzu'i mara kyau kafin lissafi?",
    ],
  },

  "factors-primes": {
    hook:
      "Wani mai yin fale-fale yana da fale-fale murabba'i 36, kuma yana son murabba'i mai tsayi ba tare da gibi ba. Zai iya yin layi 1 na 36, layuka 2 na 18, layuka 3 na 12, layuka 4 na 9 ko layuka 6 na 6. Fale-falen 36 ɗin nan suna ba da murabba'ai masu tsayi dabam-dabam, kuma kowane tsari jodar maɓallan lamba ce.",
    why:
      "Maɓallin lamba da ninkin lamba kwatance biyu ne na gaskiyar ninkawa ɗaya: daga 6 × 6 = 36, 6 maɓallin lamba ne na 36, kuma 36 ninkin lamba ne na 6. Rarrabawar lambobin farko tana warware lamba zuwa lambobin farko. Daga ita ake samun HCF da LCM, kuma kalmomin tambaya suna gaya wanne ake nema.",
    sections: [
      {
        heading: "Maɓalli yana rabawa, ninki kuma ana samun sa ta ninkawa",
        paragraphs: [
          "Maɓallin lamba na cikakkiyar lamba yana raba ta daidai ba tare da saura ba. Maɓallan lamba na 36 su ne 1, 2, 3, 4, 6, 9, 12, 18 da 36. Suna zuwa a jodai, kamar 4 × 9 = 36. Ninkin lamba na 6 shi ne sau 6 na cikakkiyar lamba: 6, 12, 18, 24, 30 da sauransu. Don haka 9 maɓallin lamba ne na 36, kuma 36 ninkin lamba ne na 9.",
          "Lambar farko tana da maɓallai biyu dabam kawai: 1 da ita kanta. Lambobin farko sun fara da 2, 3, 5, 7, 11 da 13. Lamba 1 tana da maɓalli ɗaya kawai, don haka 1 ba lambar farko ba ce. Lambar haɗe tana da maɓallai fiye da biyu, kamar 4 = 2 × 2 ko 9 = 3 × 3. Lamba 2 ita ce kaɗai lambar farko da ta zama cikakkiya, domin kowace cikakkiyar lamba ana raba ta da 2.",
        ],
        keyTerms: ["maɓallin lamba", "ninkin lamba", "lambar farko", "lambar haɗe"],
        question: "Wanne magana gaskiya ne?",
        choices: [
          c("9 maɓallin lamba ne na 36, kuma 36 ninkin lamba ne na 9", true, "9 × 4 = 36, don haka 9 yana raba 36 daidai, kuma 36 sau 9 na cikakkiyar lamba ne."),
          c("9 ninkin lamba ne na 36", false, "Ninkin lamba na 36 ya fi ko daidai da 36. Tara ya fi ƙasa, don haka ba zai iya zama ninkin lamba na 36 ba."),
          c("36 maɓallin lamba ne na 9", false, "36 ya fi 9 girma kuma ba ya raba ta daidai. Alaƙar tana juya a hanya daya."),
          c("9 duka maɓallin lamba ne kuma ninkin lamba na 36", false, "9 maɓallin lamba ne na 36, ba ninkin lamba ba. Domin ya zama ninkin lamba na 36, dole ya zama sau 36 na cikakkiyar lamba."),
        ],
        why: "9 yana raba 36 daidai, don haka 9 maɓallin lamba ne na 36, kuma 36 ninkin lamba ne na 9.",
        rule: "Maɓallin lamba yana raba lamba daidai, ninkin lamba ana samun sa ta ninkawa da cikakkiyar lamba, kuma lambar farko tana da maɓallai biyu dabam kawai.",
        formula: {
          notation: "9 × 4 = 36\n9, maɓallin lamba na 36\n36, ninkin lamba na 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nLambobin farko: 2, 3, 5, 7, 11, 13, ...",
          meaning: "Kowace gaskiyar ninkawa tana haɗa jodar maɓallan lamba da ninkin lamba. Lambar farko ba ta da wani jodar maɓalli sai 1 da ita kanta.",
          example: "Jodar maɓallan lamba na 36 suna tsayawa a 6 × 6, domin maɓalli na gaba zai maimaita jodar da ta gabata. 1 ba lambar farko ba ce, kuma 2 ita ce kaɗai lambar farko cikakkiya.",
        },
        quickGo: q("Wace lamba ce lambar farko?", [
          c("7", true, "Maɓallan 7 masu kyau su ne 1 da 7 kawai, don haka tana da maɓallai biyu kuma ita ce lambar farko."),
          c("9", false, "9 = 3 × 3, don haka tana da maɓalli na uku 3 kuma lambar haɗe ce."),
          c("1", false, "1 tana da maɓalli ɗaya kawai, ita kanta. Lambar farko tana buƙatar maɓallai biyu dabam."),
          c("15", false, "15 = 3 × 5, don haka bayan 1 da 15 akwai maɓallai 3 da 5, kuma lambar haɗe ce."),
        ]),
      },
      {
        heading: "Rarrabawar lambobin farko tana warware lamba zuwa lambobin farko",
        paragraphs: [
          "Bishiyar maɓallin lamba tana farawa da lamba, sa'an nan a raba ta zuwa jodar maɓallai. Kowane maɓallin lamba a ganyen bishiyar lambar farko ne. 36 a raba zuwa 4 × 9, sa'an nan 4 zuwa 2 × 2 da 9 zuwa 3 × 3. Ganyen su ne 2, 2, 3 da 3, don haka 36 = 2 × 2 × 3 × 3. Ko da an fara da wata hanya dabam, lambobin farko ɗaya ne kawai ake samu, sai tsarin da ya bambanta.",
          "Rubutun maɗaukaki yana ƙidaya maɓallai masu maimaitawa. Don haka 2 × 2 × 3 × 3 = 2² × 3². Rarrabawar lambobin farko ba ta ƙarewa sai kowanne maɓalli ya zama lambar farko; 2 × 2 × 9 bai ƙare ba domin 9 lambar haɗe ce. Kowace cikakkiyar lamba da ta fi 1 tana da rarrabawar lambobin farko guda ɗaya, sai tsari, shi ya sa bishiyar maɓallan lamba abin dogaro ce.",
        ],
        keyTerms: ["rarrabawar lambobin farko", "maɗaukaki", "maɓallin lamba"],
        question: "A rubuta 36 a matsayin sakamakon ninka lambobin farko, me za a samu?",
        choices: [
          c("2² × 3²", true, "Ganyen lambobin farko su ne 2, 2, 3 da 3, don haka 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "Wannan jodar maɓallai ce na 36, amma 4 da 9 duka lambar haɗe ne. Dole a ci gaba da rabawa har kowanne maɓalli ya zama lambar farko."),
          c("2 × 18", false, "Wannan yana ɗauke da 18, wadda lambar haɗe ce. Dole a sake raba ta zuwa 2 × 3 × 3."),
          c("2 × 3 × 6", false, "Wannan yana ɗauke da 6 = 2 × 3, wadda lambar haɗe ce. Sakamakon ƙarshe yana ɗauke da lambobin farko huɗu."),
        ],
        why: "Raba 36 gaba ɗaya yana ba da biyu 2 da biyu 3, wanda a rubutun maɗaukaki shi ne 2² × 3².",
        rule: "Rarrabawar lambobin farko tana warware lamba zuwa lambobin farko, kuma rubutun maɗaukaki yana rubuta maɓallai masu maimaitawa a taƙaice.",
        formula: {
          notation: "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning: "Ci gaba da raba rassa masu haɗewa har kowace ganye ta zama lambar farko. Idan lambar farko ta maimaita, rubuta ta da maɗaukaki.",
          example: "Raba 60 zuwa 6 × 10, sa'an nan 6 = 2 × 3 da 10 = 2 × 5. Lambobin farko su ne 2, 2, 3 da 5, don haka 2² × 3 × 5.",
        },
        quickGo: q("Rubuta 72 a matsayin sakamakon ninka lambobin farko da rubutun maɗaukaki.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "8 da 9 duka lambar haɗe ne. Rarrabawar lambobin farko tana ɗauke da lambobin farko kawai."),
          c("2² × 3³", false, "Wannan yana ba da 4 × 27 = 108. Domin 72, maɗaukaki su ne 2³ da 3²."),
          c("2 × 36", false, "36 lambar haɗe ce, kuma dole a raba ta zuwa 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "HCF yana ɗaukar lambobin farko na kowa, LCM yana ɗaukar maɗaukaki mafi girma",
        paragraphs: [
          "Rubuta lambobin biyu a matsayin rarrabawar lambobin farko. Ga 24 = 2³ × 3 da 36 = 2² × 3², mafi girman maɓallin lamba na kowa, wato HCF, shi ne lambar mafi girma da take raba duka biyun. Maɓallin lamba na kowa yana iya amfani da lambobin farko da ke cikin jerin biyu kawai, kuma ba zai iya ɗaukar kwafi fiye da mafi ƙarancin maɗaukaki ba, don haka HCF = 2² × 3 = 12.",
          "Mafi ƙaramin ninkin lamba na kowa, wato LCM, shi ne ƙaramar lambar da 24 da 36 duka suke rabawa. Dole ya ƙunshi isassun lambobin farko don gina kowace lamba, don haka ɗauki maɗaukaki mafi girma na kowace lambar farko: LCM = 2³ × 3² = 72. Domin lambobi biyu, HCF × LCM daidai yake da sakamakon ninkawar lambobin biyun, wanda ke zama dubawa cikin sauri: 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["HCF", "LCM", "maɓallin lamba na kowa", "lambobin farko"],
        question: "Menene HCF na 24 da 36?",
        choices: [
          c("12", true, "24 = 2³ × 3 da 36 = 2² × 3². Lambobin farko na kowa a maɗaukaki mafi ƙaranci suna ba da 2² × 3 = 12."),
          c("6", false, "Shida maɓallin lamba na kowa ne, amma ba shi ne mafi girma ba. Goma sha biyu ma yana raba duka lambobin biyu."),
          c("72", false, "72 shi ne LCM, ba maɓallin lamba na kowa ba. Ya fi kowace lamba daga cikin biyun girma."),
          c("864", false, "Wannan sakamakon ninka 24 × 36 ne. Maɓallin lamba na kowa dole ya raba duka lambobin biyu kuma ba zai fi ƙaramarsu girma ba."),
        ],
        why: "Lambobin farko na kowa su ne 2² da 3, wanda sakamakon ninkawarsu shi ne 12.",
        rule: "HCF yana ɗaukar maɗaukaki mafi ƙaranci na lambobin farko na kowa, LCM kuma yana ɗaukar maɗaukaki mafi girma na kowace lambar farko.",
        formula: {
          notation: "24 = 2³ × 3\n36 = 2² × 3²\nHCF = 2² × 3 = 12\nLCM = 2³ × 3² = 72\nDubawa: 12 × 72 = 864 = 24 × 36",
          meaning: "Maɓallin lamba na kowa yana ɗaukar mafi ƙarancin maɗaukaki na kowace lambar farko ta kowa. Ninkin lamba na kowa yana ɗaukar mafi girma na kowace lambar farko da ta bayyana.",
          example: "Ga 18 = 2 × 3² da 30 = 2 × 3 × 5, HCF = 2 × 3 = 6, LCM = 2 × 3² × 5 = 90.",
        },
        quickGo: q("Nemo LCM na 12 da 18.", [
          c("36", true, "12 = 2² × 3 da 18 = 2 × 3². Ɗaukar maɗaukaki mafi girma yana ba da 2² × 3² = 36."),
          c("6", false, "Shida HCF ne, ba LCM ba."),
          c("216", false, "Wannan sakamakon ninka 12 × 18 ne. Ninkin lamba na kowa ne, amma ba shi ne mafi ƙaranci ba."),
          c("54", false, "54 ninkin lamba ne na 18, amma ba na 12 ba, don haka ba ninkin lamba na kowa ba ne."),
        ]),
      },
      {
        heading: "Yanayin yana gaya tambayar maɓalli ce ko tambayar ninki",
        paragraphs: [
          "Kalmomin tambaya suna gaya ko HCF ko LCM ake buƙata. Idan an ce a raba adadi biyu zuwa akwatuna ko ƙungiyoyi iri ɗaya ba tare da saura ba, ana neman maɓallin lamba na kowa; kalmomin mafi girma ko mafi girman abin da zai yiwu suna nuna HCF. Idan abubuwa biyu suna maimaitawa a tazara dabam-dabam sai a tambaya lokaci na gaba da za su sake haɗuwa, ana neman ninkin lamba na kowa; kalmomin na gaba ko mafi ƙaranci suna nuna LCM.",
          "Kullum duba amsar da ma'anar tambaya. HCF dole ya raba duka lambobin biyu kuma ba zai fi kowace ɗayarsu girma ba. LCM dole ya zama ninkin lamba na duka biyun kuma ya kai aƙalla girman kowace ɗayarsu. Maɓallin lamba na kowa da ba mafi girma ba, ko ninkin lamba na kowa da ba mafi ƙaranci ba, yana amsa tambaya mai rauni kuma ba a gama lissafin ba.",
        ],
        keyTerms: ["HCF", "LCM"],
        question: "Agogo biyu suna bugawa tare da 09:00. Ɗaya yana bugawa kowane minti 18, ɗayan kuma kowane minti 24. Yaushe ne za su sake bugawa tare?",
        choices: [
          c("10:12", true, "Lokacin haɗuwa na gaba shi ne LCM(18, 24) = minti 72 bayan 09:00, wato 10:12."),
          c("10:00", false, "Wannan minti 60 ne bayan 09:00, wanda ba ninkin lamba na 18 ko 24 ba ne."),
          c("09:42", false, "Wannan minti 42 ne bayan 09:00, wanda ba ninkin lamba na kowa na 18 da 24 ba ne."),
          c("10:24", false, "Wannan minti 84 ne bayan 09:00. Mafi ƙaramin ninkin lamba na kowa minti 72 ne, don haka za su haɗu kafin wannan."),
        ],
        why: "Agogon biyu za su sake haɗuwa bayan LCM na 18 da 24, wato minti 72.",
        rule: "Akwatuna iri ɗaya suna neman HCF, yayin da abubuwan da suke maimaitawa suka sake haɗuwa suna neman LCM, kuma amsar dole ta cika mafi ƙarfin sharadi.",
        formula: {
          notation: "18 = 2 × 3²\n24 = 2³ × 3\nLCM = 2³ × 3² = minti 72\n09:00 + minti 72 = 10:12",
          meaning: "Lokacin haɗuwa dole ya zama ninkin lamba na duka tazara. LCM yana ba da haɗuwa ta farko bayan farawa.",
          example: "Domin rular 24 da fensir 36 a cikin akwatuna iri ɗaya, mafi girman adadi a kowane akwati HCF(24, 36) = 12 ne, wanda ke ba da akwatuna 2 na rula da 3 na fensir.",
        },
        quickGo: q("Wani malami yana da kananan katunan ja 40 da shuɗi 60 kuma yana yin akwatuna iri ɗaya da launi ɗaya a kowace akwati. Menene mafi girman adadin katunan a kowace akwati?", [
          c("20", true, "Girman akwati mafi girma dole ya raba duka 40 da 60. HCF(40, 60) = 20."),
          c("10", false, "Goma maɓallin lamba na kowa ne, amma ba shi ne mafi girma ba. Ashirin ma yana raba duka lambobin biyu."),
          c("120", false, "120 LCM ne. Girman akwati dole ya raba duka adadin biyun, don haka ba zai fi 40 girma ba."),
          c("2,400", false, "Wannan sakamakon ninka 40 × 60 ne. Maɓallin lamba na kowa dole ya raba duka adadin biyun daidai kuma ya isa kowane akwati."),
        ]),
      },
    ],
    summary: [
      "Ka iya bambance maɓallin lamba da ninkin lamba?",
      "Ka iya faɗin ko lamba lambar farko ce ko lambar haɗe?",
      "Ka iya gina bishiyar maɓallai ka rubuta sakamakon da rubutun maɗaukaki?",
      "Ka iya nemo HCF da LCM daga rarrabawar lambobin farko?",
      "Ka iya amfani da kalmomin tambaya wajen zaɓar HCF ko LCM?",
    ],
  },
};
