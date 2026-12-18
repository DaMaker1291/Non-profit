import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    hook:
      "Wata makaranta tana ajiye alkalan allo a cikin akwatuna iri ɗaya. Kowane akwati yana ɗauke da adadi ɗaya na alƙalami da ba a sani ba. Wani shafi mai akwatuna uku da alƙalami huɗu a kwance na ɗauke da 3x + 4 alƙalami. Wannan magana taƙaitaccen bayanin adadi ne, ba lambar sirri da za a haddace ba.",
    why:
      "Aljebra na farawa ne lokacin da ba a san lamba ba tukuna, amma har yanzu dole a ƙidaya ta a haɗa ta. Harafi yana ba wa lambar suna, kuma coefficient na ƙidaya kwafi nawa kake da su. Daga wannan tunani ne ake tara ɓangarori masu kama, faɗaɗa baka da kuma saka daraja don gwada maganar tana nufin abu ɗaya.",
    sections: [
      {
        heading: "Harafi lamba ce mai suna",
        paragraphs: [
          "A cikin 5x, 5 shi ne coefficient kuma x shi ne abin da ba a sani ba. Maganar tana nufin kwafi biyar na x da aka haɗa tare. Idan x = 4, darajar ita ce 5 × 4 = 20. Ba yana nufin biyar sai huɗu ba, kuma ba biyar da huɗu ba. Coefficient na faɗin adadin kwafi na harafin da kake da su. Don haka maganganun aljebra taƙaitaccen bayanin adadi ne.",
          "Harafi na iya zama mai canji, wato lamba da take canzawa daga hali zuwa hali. Yana iya zama abin da ba a sani ba kuma, wato daraja ɗaya da ba a gano ta ba tukuna. Idan littafi yana da fam 3, kuɗin littattafai n shi ne 3n; a nan n mai canji ne domin adadin littattafai na iya canzawa. Idan akwatuna uku da alƙalami huɗu suna da jimil 22, x abin da ba a sani ba ne domin ana neman daraja ɗaya. Saka daraja a maganar ta zama lamba.",
        ],
        keyTerms: ["coefficient", "abin da ba a sani ba", "mai canji", "maganganun aljebra"],
        question: "Idan x = 4, menene darajar 5x?",
        choices: [
          c("20", true, "5x na nufin 5 × x, don haka saka 4 a wurin x yana ba da 5 × 4 = 20."),
          c("9", false, "Tara tana zuwa daga ƙara 5 + 4. Coefficient 5 na nufin kwafi biyar da aka ninka, ba a ƙara ba."),
          c("54", false, "Wannan yana rubuta lamba 5 kusa da 4. A cikin 5x, 5 tana ninka x."),
          c("1", false, "Wannan yana debe 4 daga 5. Ninkawa tana ba da 20."),
        ],
        why: "Coefficient 5 na ƙidaya kwafi biyar na x, don haka 5x ita ce 5 × 4 idan x = 4.",
        rule: "Coefficient na ƙidaya kwafi na harafi, don haka 5x na nufin 5 ninka x.",
        formula: {
          notation: "5x na nufin 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: akwatuna uku da alƙalami huɗu a kwance\nlittattafai n a fam 3 kowanne: 3n",
          meaning: "Coefficient na faɗin kwafi nawa na harafin ake da su. Lamba maras canji tana ƙidaya adadi dabam da ba shi da harafi.",
          example: "Idan littafi yana da fam 3 kuma ka sayi littattafai n, kuɗin shi ne 3n. Idan n = 5, kuɗin shi ne 3 × 5 = fam 15.",
        },
        quickGo: q("Idan y = 6, menene darajar 3y + 5?", [
          c("23", true, "3y na nufin 3 × 6 = 18, sa'an nan ka ƙara 5 ka sami 23."),
          c("18", false, "Wannan yana warware 3y amma ya manta ƙara 5."),
          c("14", false, "Wannan yana ƙara 3 + 6 + 5. 3 tana ninka y, ba a ƙara ta ba."),
          c("9", false, "Wannan yana ƙara 3 + 6 kuma ya manta duka ninkawa da 5."),
        ]),
      },
      {
        heading: "Ɓangarori masu kama ne kawai ake iya ƙidayawa tare",
        paragraphs: [
          "Ɓangarori su ne sassan magana da tarawa da ɗebewa ke raba su. A cikin 7x + 4 − 3x + 9 akwai ɓangarori huɗu: biyu na x da biyu lamba maras canji. Ɓangarori masu kama suna da ɓangaren harafi ɗaya daidai, don haka 7x da −3x ɓangarori masu kama ne, kuma 4 da 9 ma haka suke. Idan ka tara su, coefficient na tarawa ko ɗebewa: 7x − 3x = 4x kuma 4 + 9 = 13, don haka amsar ita ce 4x + 13.",
          "Ba za a haɗa ɓangarori masu haruffa dabam ba. 3x + 2y na ƙidaya uku na wani abu da biyu na wani abu dabam, don haka yana zama 3x + 2y; rubuta 5xy na ƙirƙirar ninkin da ba ya maganar. Haka kuma 3x da 2x² suna zama dabam domin x tsawon ne kuma x² fage ne. Saka lamba a asalin magana da sauƙaƙawar da ake zato na nuna kuskure da sauri.",
        ],
        keyTerms: ["ɓangarori masu kama", "lamba maras canji", "coefficient"],
        question: "Sauƙaƙa 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "Ka tara ɓangarorin x: 7x − 3x = 4x. Ka tara lambobin marasa canji: 4 + 9 = 13."),
          c("4x + 9", false, "Wannan yana debe ɓangarorin x amma ya bar lamba maras canji 4."),
          c("10x + 13", false, "Wannan yana ƙara 7x + 3x maimakon debe 3x. Alamar na cikin ɓangaren, don haka 7x − 3x = 4x."),
          c("13x", false, "Wannan yana haɗa lambobin marasa canji da ɓangarorin x. Lamba maras canji tana cikin iyalinta dabam."),
        ],
        why: "Ɓangarorin x suna taruwa zuwa 4x, kuma lambobin marasa canji suna taruwa zuwa 13, kuma suna zama dabam.",
        rule: "Ɓangarori masu kama masu ɓangaren harafi ɗaya ne kawai ake iya tarawa, kuma lambobin marasa canji suna da iyalinsu dabam.",
        formula: {
          notation: "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning: "Ka tara ɓangarori masu ɓangaren harafi ɗaya, ka tara lambobin marasa canji dabam. Ka ƙara ko debe coefficient ɗinsu, ka bar ɓangaren harafi yadda yake.",
          example: "A cikin 5x + 8 − 2x + 3, ɓangarorin x suna ba da 5x − 2x = 3x kuma lambobin marasa canji suna ba da 8 + 3 = 11, don haka sakamakon 3x + 11 ne.",
        },
        quickGo: q("Sauƙaƙa 9a + 5 − 4a + 2.", [
          c("5a + 7", true, "9a − 4a = 5a, kuma 5 + 2 = 7, don haka sauƙaƙawar ita ce 5a + 7."),
          c("5a + 5", false, "Wannan yana tara ɓangarorin a amma ya manta ƙara lamba maras canji 2."),
          c("13a + 7", false, "Wannan yana ƙara 9a + 4a maimakon debe 4a."),
          c("9a + 7", false, "Wannan yana haɗa lambobin marasa canji amma ya bar ɓangarorin a ba a tara su ba."),
        ]),
      },
      {
        heading: "Faɗaɗawa na ninka dukan abin da ke cikin baka",
        paragraphs: [
          "Baka tana haɗa ɓangarori zuwa adadi ɗaya. A cikin 3(x + 4), dukan adadin x + 4 ana ninka shi da 3, don haka duka ɓangarori biyu na ciki ana ninka su da 3. Faɗaɗawa tana rubuta 3 × x + 3 × 4 = 3x + 12. Hoton fage na nuna murabba'i mai tsawo raka'a 3 da fadi x + 4, wanda ya ƙunshi ɗakin 3x da ɗakin 12.",
          "Ka'idar tana aiki da ɗebewa da coefficient maras kyau: 4(2x − 3) = 8x − 12, kuma −2(x + 5) = −2x − 10 domin −2 tana ninka kowane ɓangare na ciki. Saka lamba don gwadawa. Idan x = 1, 4(2x − 3) tana ba da 4 × (−1) = −4, kuma 8x − 12 tana ba da −4, don haka duka sun dace.",
        ],
        keyTerms: ["baka", "faɗaɗawa", "ɓangare"],
        question: "Faɗaɗa 3(x + 4).",
        choices: [
          c("3x + 12", true, "Ka ninka kowane ɓangare na baka da 3: 3 × x = 3x kuma 3 × 4 = 12."),
          c("3x + 4", false, "Wannan yana ninka x kawai. Mai ninka 3 dole ya ninka 4 ma."),
          c("x + 12", false, "Wannan yana ninka 4 da 3 amma ya bar mai ninka a kan x."),
          c("3x + 7", false, "Wannan yana ƙara 3 + 4 maimakon ninkawa. 3 tana ninka dukan baka."),
        ],
        why: "Mai ninka 3 yana ninka x da 4 dabam dabam, don haka 3x + 12.",
        rule: "Faɗaɗa baka na nufin ninka kowane ɓangare na ciki da mai ninka da ke waje.",
        formula: {
          notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning: "Kowane ɓangare na cikin baka ana ninka shi da mai ninkin da ke waje. Mai ninki maras kyau na canza alamar kowane ɓangare na ciki.",
          example: "A cikin 2(3x + 4), ninka kowane ɓangare sau biyu yana ba da 6x + 8. Idan x = 1, baka tana ba da 2 × 7 = 14 kuma 6 + 8 = 14.",
        },
        quickGo: q("Faɗaɗa 5(2x − 3).", [
          c("10x − 15", true, "2x ninkin 5 shi ne 10x, kuma −3 ninkin 5 shi ne −15."),
          c("10x − 3", false, "Wannan yana ninka 2x kawai ya bar −3 yadda yake."),
          c("2x − 15", false, "Wannan yana ninka −3 da 5 amma ya manta ninka 2x da 5."),
          c("10x + 15", false, "Ko da mai ninki 5 mai kyau ne, alamar −3 tana zama maras kyau, don haka lamba maras canji ita ce −15."),
        ]),
      },
      {
        heading: "Saka lamba na nuna maganar har yanzu tana nufin abu ɗaya",
        paragraphs: [
          "Saka lamba shi ne sanya lamba a wurin kowane kwafin mai canji, sa'an nan ka warware sakamakon. Asalin magana da sauƙaƙarta dole su ba da daraja ɗaya ga kowace lambar da aka yarda da ita. A cikin 7x + 4 − 3x + 9, idan x = 2 asalin yana ba da 14 + 4 − 6 + 9 = 21, kuma sauƙaƙar 4x + 13 tana ba da 8 + 13 = 21.",
          "Wannan maganganun aljebra yana haɗa magana da adadin da take bayyanawa. Murabba'i mai tsawo mai fadi x santimita da tsawon 2x + 5 santimita yana da kewaye 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Idan x = 8, kewaye shi ne 6 × 8 + 10 = 58 cm. Idan darajojin ba su dace ba, sauƙaƙawa ta rasa ɓangare ko alama.",
        ],
        keyTerms: ["mai canji", "kewaye", "maganganun aljebra"],
        question: "A x = 2, gwada 7x + 4 − 3x + 9 = 4x + 13. Wace daraja ce a kowane gefe?",
        choices: [
          c("Duka gefen 21", true, "Asalin magana 14 + 4 − 6 + 9 = 21, kuma 4x + 13 ita ce 8 + 13 = 21."),
          c("Duka gefen 17", false, "Goma sha bakwai darajar 4x + 9 ce a x = 2, wadda ta bar lamba maras canji 4."),
          c("21 da 17", false, "Sauƙaƙawa daidai tana ba da daraja ɗaya a kowace hanya. Goma sha bakwai na zuwa daga sauƙaƙawa kuskure."),
          c("8 da 21", false, "Takwas ita ce 4x kawai, ba 4x + 13 ba. Sauƙaƙar magana tana ba da 21."),
        ],
        why: "Saka x = 2 a kowace hanya yana ba da daraja ɗaya, wato 21.",
        rule: "Saka lamba na maye gurbin kowane kwafin harafi da lamba kuma yana gwada cewa asalin magana da sauƙaƙarta suna ba da daraja ɗaya.",
        formula: {
          notation: "7x + 4 − 3x + 9, x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; a x = 2 duka suna ba da 5",
          meaning: "Ana saka lamba ɗaya a wurin kowane kwafin x. Idan darajojin sun dace, ana tabbatar maganganun biyu daidai ne.",
          example: "Sauƙaƙar 3(2x − 5) + 4x ita ce 10x − 15. A x = 2, asalin magana tana ba da 3(−1) + 8 = 5 kuma amsar tana ba da 20 − 15 = 5.",
        },
        quickGo: q("Idan x = −2, menene darajar 4x − 3?", [
          c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
          c("−5", false, "Wannan yana ƙara −2 da −3 ba tare da ninka da 4 ba. Ɗangaren farko 4 × (−2) = −8 ne."),
          c("5", false, "Wannan yana amfani da x = 2 maimakon x = −2: 4 × 2 − 3 = 5."),
          c("11", false, "Ka duba alamar: 4 × (−2) = −8 ce, kuma debe 3 yana ba da −11, ba mai kyau ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayyana abin da coefficient da mai canji suke nufi?",
      "Ka iya tara ɓangarori masu kama kuma ka faɗi waɗanne ne ba za a iya haɗawa ba?",
      "Ka iya faɗaɗa baka da mai ninki mai kyau ko maras kyau?",
      "Ka iya saka lamba don gwada maganar tana nufin abu ɗaya?",
    ],
  },

  "algebra-expand": {
    hook:
      "Wata gona tana da tsawon x + 3 mita da fadin x + 2 mita. Layukan da aka zana sun raba ta zuwa ƙananan murabba'i huɗu. Jimlar fagensu ita ce x² + 5x + 6. 5x ba ka'ida da wani ya ƙirƙira ba ce: zararra biyu ce a tsaye gefe da gefe.",
    why:
      "Faɗaɗa baka tana zuwa daga hoton fage: kowane ɓangare na baka ɗaya yana ninka kowane ɓangare na baka ɗaya. Saka a cikin baka ita ce hanyar komawa baya, kuma tana neman lambobi biyu da suka ba da ninki da jimlar da ake so.",
    sections: [
      {
        heading: "Baka adadi ɗaya ne. Ana ninka kowane ɓangare.",
        paragraphs: [
          "Magana kamar 4(2x − 5) tana nufin kwafi huɗu na dukan bakan. Baka tana ɗauke da ɓangarori biyu, don haka faɗaɗawa tana ninka kowane ɓangare da 4: 4 × 2x = 8x kuma 4 × (−5) = −20, wanda ke ba da 8x − 20. Rubuta 8x − 5 a maimakon haka, 4 ta kai ɓangaren farko kawai kuma darajar magana ta canza.",
          "Ka'idar rarrabawa ita ce sunan hukuma na wannan ka'ida, kuma hoton fage shi ne dalilin da yasa take aiki. Alamar ɗebewa na cikin ɓangaren da take gaba: −5 tana ninka tare da alamarta. Saka lamba don gwada faɗaɗawa: a x = 3, 4(2x − 5) = 4 × 1 = 4, kuma 8x − 20 = 24 − 20 = 4, amma 8x − 5 na ba da 19.",
        ],
        keyTerms: ["baka", "faɗaɗawa", "ka'idar rarrabawa"],
        question: "Faɗaɗa 4(2x − 5).",
        choices: [
          c("8x − 20", true, "Ka ninka ɓangarori biyu da 4: 4 × 2x = 8x kuma 4 × (−5) = −20."),
          c("8x − 5", false, "4 ta ninka 2x kawai. Dole ta ninka −5 ma, wanda ke ba da −20 kuma faɗaɗawar 8x − 20 ce."),
          c("8x + 20", false, "Ko da an ninka da 4 mai kyau, alamar −5 tana zama maras kyau. Lamba maras canji ita ce −20."),
          c("2x − 20", false, "4 dole ta ninka 2x kuma ta ninka −5. Kwafi huɗu na 2x suna ba da 8x."),
        ],
        why: "Ka ninka kowane ɓangare na ciki da 4: 4 × 2x = 8x kuma 4 × (−5) = −20.",
        rule: "Mai ninki da ke wajen baka yana ninka kowane ɓangare na ciki, tare da alamarsa.",
        formula: {
          notation: "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\ngwajin x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning: "Mai ninki da ke waje yana kai ga kowane ɓangare na ciki, tare da alamar. Saka lamba ya kamata ya ba da daraja ɗaya daga asalin magana da faɗaɗawar.",
          example: "A x = 3, baka tana ba da 4(6 − 5) = 4, kuma faɗaɗawar tana ba da 24 − 20 = 4. Faɗaɗawar kuskure 8x − 5 tana ba da 19, don haka saka lamba na kama ta.",
        },
        quickGo: q("Faɗaɗa 3(2x + 7).", [
          c("6x + 21", true, "Ka ninka ɓangarori biyu da 3: 3 × 2x = 6x kuma 3 × 7 = 21."),
          c("6x + 7", false, "3 ta ninka 2x kawai. Dole ta ninka 7 ma, wanda ke ba da 21 kuma faɗaɗawar 6x + 21 ce."),
          c("6x + 10", false, "3 × 7 = 21, ba 10 ba. Faɗaɗawar ita ce 6x + 21."),
          c("2x + 21", false, "3 dole ta ninka 2x kuma ta ninka 7. Kwafi uku na 2x suna ba da 6x."),
        ]),
      },
      {
        heading: "Baka biyu suna ba da ninki huɗu. Biyu ninkin giciye ne.",
        paragraphs: [
          "(x + 3)(x + 2) fagen murabba'i mai tsawo ne wanda kowane gefensa ya rabu zuwa ɓangarori biyu. Ƙananan murabba'ai huɗu suna da fage x², 2x, 3x da 6: na farko daga x × x, biyun tsakiya ninkin giciye ne, na ƙarshe kuma 3 × 2. Idan aka tara ɓangarori masu kama, 2x + 3x = 5x, don haka faɗaɗawar ita ce x² + 5x + 6. Coefficient na tsakiya 5 jimlar 3 da 2 ne, kuma lamba maras canji 6 ninkinsu ne.",
          "Alamar na cikin ɓangaren da ke biye da ita. A cikin (x − 3)(x + 2), ninkin huɗu sune x², +2x, −3x da −6. Ɓangaren tsakiya shi ne −x, don haka faɗaɗawar ita ce x² − x − 6; alamar ɗebewa da ke gaban 3 ba ta ɓacewa ba idan an haɗa ɓangaren da x. Yana canza alamar dukan wancan ninkin.",
        ],
        keyTerms: ["coefficient", "lamba maras canji", "ninkin giciye"],
        question: "Faɗaɗa (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "Ninkin huɗu sune x², 2x, 3x da 6. Tara ɓangarori masu kama don samun x² + 5x + 6."),
          c("x² + 6", false, "Wannan yana barin x² da 3 × 2 kawai, ya bar 2x da 3x. Ɓangaren da ya ɓace shi ne 5x."),
          c("x² + 6x + 6", false, "Ɓangarorin tsakiya sune 2x da 3x, waɗanda ke taruwa zuwa 5x, ba 6x ba."),
          c("x² + 5x + 5", false, "Lamba maras canji ita ce ninkin 3 × 2 = 6, ba 5 ba. Coefficient na tsakiya shi ne jimlar 5."),
        ],
        why: "Ka rubuta ninkin huɗu x², 2x, 3x da 6, sa'an nan ka tara 2x + 3x don samun x² + 5x + 6.",
        rule: "Faɗaɗa baka biyu na ba da ninki huɗu: coefficient na tsakiya jimlar lambobi biyu ne, kuma lamba maras canji ninkinsu ne.",
        formula: {
          notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\ngwajin x = 10: (13)(12) = 156 = 100 + 50 + 6",
          meaning: "Kowane ɓangare na baka ta farko yana ninka kowane ɓangare na baka ta biyu, wanda ke ba da ninki huɗu. Sa'an nan ɓangarori masu kama suna taruwa.",
          example: "A x = 10, bakan suna ba da 13 × 12 = 156, kuma x² + 5x + 6 tana ba da 100 + 50 + 6 = 156. Ɓangarorin tsakiya biyu suna kawo 50 da ya ɓace.",
        },
        quickGo: q("Faɗaɗa (x + 6)(x − 2).", [
          c("x² + 4x − 12", true, "Ninkin huɗu sune x², −2x, 6x da −12. Ɓangaren tsakiya shi ne 4x, don haka faɗaɗawar ita ce x² + 4x − 12."),
          c("x² + 8x − 12", false, "Ɓangarorin tsakiya sune −2x da +6x, waɗanda ke taruwa zuwa +4x, ba +8x ba."),
          c("x² + 4x + 12", false, "Lamba maras canji ita ce +6 × (−2) = −12, ba +12 ba."),
          c("x² − 4x − 12", false, "−2x + 6x = +4x, ba −4x ba. Ɓangaren tsakiya yana da kyau."),
        ]),
      },
      {
        heading: "Saka a cikin baka na karanta wancan murabba'in daga fagensa",
        paragraphs: [
          "Saka a cikin baka (factorise) na x² + 5x + 6 na tambaya: waɗanne lambobi biyu ne suka ba da lamba maras canji da coefficient na tsakiya? Lamba maras canji 6 ninkinsu ne, kuma coefficient na tsakiya 5 jimlarsu ce. Ma'auratan 2 da 3 sun cika duka sharuɗɗan, don haka x² + 5x + 6 = (x + 2)(x + 3). Tsarin bakan ba shi da muhimmanci, amma dole a cika sharuɗɗan biyu.",
          "Ma'auratan da suka cika sharadi ɗaya kawai ba su zama saka a cikin baka ba. 1 da 6 suna ninka zuwa 6 amma suna taruwa zuwa 7, don haka (x + 1)(x + 6) na faɗaɗa zuwa x² + 7x + 6. Alamomi suna rage binciken. Lamba maras canji mai kyau na nufin lambobin biyu suna da alama ɗaya; maras kyau na nufin akasin alama, kuma coefficient na tsakiya na faɗin wacce alama ta fi girma. A x² − x − 6, lambar maras kyau ta fi girma, don haka −3 da +2 suke ba da −6 da −1, wato (x − 3)(x + 2).",
        ],
        keyTerms: ["saka a cikin baka", "lamba maras canji", "coefficient"],
        question: "Saka x² + 9x + 20 a cikin baka.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 kuma 4 + 5 = 9, don haka abubuwan su ne (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, amma 2 + 10 = 12, ba 9 ba. Coefficient na tsakiya kuskure ne."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, amma 1 + 20 = 21, ba 9 ba. Wannan na faɗaɗa zuwa x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "Ninkin 4 da −5 shi ne −20, ba +20 ba. Alamomin biyu dole su kasance masu kyau."),
        ],
        why: "Ka nemi lambobi biyu masu ninkin 20 da jimlar 9: su ne 4 da 5, don haka (x + 4)(x + 5).",
        rule: "Don saka x² + bx + c a cikin baka, ka nemi lambobi biyu da suke ninka zuwa c kuma suke taruwa zuwa b.",
        formula: {
          notation: "x² + 9x + 20\n4 da 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\ngwaji: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning: "Lamba maras canji ninkin lambobin biyu ne, kuma coefficient na tsakiya jimlarsu ce. Faɗaɗa abin da aka zato na gwada sharuɗɗan biyu tare.",
          example: "A x² + 7x + 12, 3 da 4 suna ninka zuwa 12 kuma suna taruwa zuwa 7, don haka (x + 3)(x + 4). Ma'auratan 2 da 6 sun kasa gwajin tarawa domin 2 + 6 = 8.",
        },
        quickGo: q("Saka x² − 2x − 15 a cikin baka.", [
          c("(x − 5)(x + 3)", true, "−5 × 3 = −15 kuma −5 + 3 = −2, don haka ninki da jimlar duka sun dace."),
          c("(x + 5)(x − 3)", false, "5 × (−3) = −15, amma 5 + (−3) = +2, ba −2 ba. Canza alamar."),
          c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, ba −15 ba. Lamba maras canji na buƙatar akasin alama."),
          c("(x − 15)(x + 1)", false, "−15 × 1 = −15, amma −15 + 1 = −14, ba −2 ba. Lambobin su ne 5 da 3."),
        ]),
      },
      {
        heading: "Idan ninkin giciye sun soke, ɓangaren tsakiya na tafiya",
        paragraphs: [
          "Don saka bambancin murabba'i biyu kamar (x + 5)(x − 5), ka lura cewa ninkin giciye +5x da −5x suna soke, ya rage x² − 25. Adadi ɗaya da aka yi murabba'i an debe wani adadi da aka yi murabba'i. Wannan tsari ba keɓantawa ba ne ga faɗaɗawa; bakan biyu suna da alamar dabam ɗaya kawai.",
          "Tsarin yana aiki ko da ɓangarorin da aka yi murabba'i suna da coefficient: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). Tushen murabba'i na ɓangaren farko yana ba da ɓangaren x, kuma tushen murabba'i na na biyu yana ba da lambar. Rubuta (3x + 4)(3x + 4) na yin murabba'in bakan kuma ya bar ɓangaren tsakiya, don haka faɗaɗawa na gwada.",
        ],
        keyTerms: ["bambancin murabba'i biyu", "tushen murabba'i", "faɗaɗawa"],
        question: "Menene abubuwan x² − 25?",
        choices: [
          c("(x + 5)(x − 5)", true, "Ninkin giciye +5x da −5x suna soke, ya rage x² − 25."),
          c("(x − 5)(x − 5)", false, "Wannan na faɗaɗa zuwa x² − 10x + 25, ɓangaren tsakiya ya tsaya kuma lamba maras canji ta zama mai kyau."),
          c("(x + 5)(x + 5)", false, "Wannan na faɗaɗa zuwa x² + 10x + 25, ba x² − 25 ba."),
          c("(x − 25)(x + 1)", false, "Wannan na faɗaɗa zuwa x² − 24x − 25. Tushen murabba'in x² da 25 su ne x da 5."),
        ],
        why: "Alamomin abubuwan dole su bambanta don ɓangaren tsakiya ya soke: (x + 5)(x − 5) = x² − 25.",
        rule: "Bambancin murabba'i biyu a² − b² yana da abubuwa (a + b)(a − b) domin ɓangaren tsakiya na soke.",
        formula: {
          notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\ngwaji: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning: "Bakan biyu iri ɗaya ne sai alama ɗaya, don haka ɓangarorin tsakiya daidai suke da akasin alama kuma suna soke. Bambancin murabba'i biyu ne kawai ke rage.",
          example: "Don saka 16x² − 25 a cikin baka, ka ɗauki tushen murabba'i 4x da 5 ka sa akasin alama: (4x + 5)(4x − 5). Faɗaɗawa na nuna cewa ɓangaren tsakiya ya soke.",
        },
        quickGo: q("Menene abubuwan 16x² − 25?", [
          c("(4x + 5)(4x − 5)", true, "16x² = (4x)² kuma 25 = 5², don haka bambancin murabba'i biyu shi ne (4x + 5)(4x − 5)."),
          c("(4x − 5)(4x − 5)", false, "Wannan na faɗaɗa zuwa 16x² − 40x + 25, ɓangaren tsakiya ya tsaya. Alamomin dole su bambanta."),
          c("(4x + 5)(4x + 5)", false, "Wannan na faɗaɗa zuwa 16x² + 40x + 25, ba 16x² − 25 ba."),
          c("(16x + 5)(x − 5)", false, "Wannan na faɗaɗa zuwa 16x² − 75x − 25. Tushen murabba'in 16x² shi ne 4x, ba 16x ba."),
        ]),
      },
    ],
    summary: [
      "Ka iya faɗaɗa baka ta hanyar ninka kowane ɓangare?",
      "Ka iya faɗaɗa baka biyu kuma ka tara ɓangaren tsakiya?",
      "Ka iya saka x² + bx + c a cikin baka ta gwada ninki da jimlar?",
      "Ka iya kiyaye alamomi yadda ya kamata a faɗaɗawa da saka a cikin baka?",
      "Ka iya gane bambancin murabba'i biyu, ka saka shi a cikin baka, ka gwada shi?",
    ],
  },
};
