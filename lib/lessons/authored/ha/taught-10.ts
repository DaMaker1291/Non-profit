import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    hook:
      "Glo biyu iri ɗaya ne. Batir ɗaya. Haɗa su ɗaya bayan ɗaya, duka suna haske maras ƙarfi. Yanzu haɗa su a rassa, kowanne yana da hanyarsa zuwa batir. Duka suna haske kamar glon da yake shi kaɗai.",
    why:
      "Glo bai canza ba, batir ma bai canza ba. Bambancin yana cikin abin da kowane glo yake samu. Da'irar lantarki ita ce labarin makamashi a kalmomi biyu: caji yana gudana kuma ba ya ƙarewa; makamashin kowane caji ana canza shi kuma ana amfani da shi. Rarrabe waɗannan biyu yana sauƙaƙa fahimtar su.",
    sections: [
      {
        heading: "Gudanarwar lantarki wucewar caji ce, ba ƙarewar caji ba",
        paragraphs: [
          "Da'irar lantarki hanya ce rufaffiyar caji. Gudanarwar lantarki ita ce yawan saurin da caji yake wucewa a wani wuri, kuma muna auna ta da ampere. Ampere ɗaya ita ce coulomb ɗaya kowane daƙiƙa. Coulomb adadi ne mai yawa na caji. Ba a ƙirƙirar caji kuma ba a rasa shi, don haka a cikin jeri ɗaya caji ɗaya yana wucewa a kowane wuri. Gudanarwar lantarki ɗaya ce kafin bulb da bayansa.",
          "Bulb ba ya cinye gudanarwar lantarki; yana ɗaukar makamashi daga cajin da ke wucewa ta cikinsa. Shi ya sa ammeter yake karanta abu ɗaya a kowane wuri a cikin jeri. Ammeter ita ce na'urar da take auna gudanarwar lantarki. Idan gudanarwar lantarki tana ƙarewa, caji zai taru a cikin bulb, kuma babu wani abu a ilimin lissafi da ya ba da izinin haka.",
        ],
        keyTerms: ["gudanarwar lantarki", "ampere", "coulomb"],
        question: "Wani bulb yana cikin jeri. Yaya gudanarwar lantarki bayan bulb take kwatanta da kafinsa?",
        choices: [
          c("Ita kaɗai ce a kowane wuri", true, "Caji ana kiyaye shi, don haka caji ɗaya yana wucewa a kowane wuri na jeri."),
          c("Tana raguwa domin bulb yana cinye wani abu", false, "Bulb yana canza makamashi, ba caji ba. Gudanarwar lantarki ba ta ƙarewa."),
          c("Tana ƙaruwa domin bulb yana ƙara caji", false, "Bulb ba ya ƙirƙirar caji; caji ana kiyaye shi."),
          c("Tana zama sifili bayan bulb", false, "Jeri rufaffi ne, don haka gudanarwar lantarki tana ci gaba bayan bulb."),
        ],
        why: "Caji ana kiyaye shi, don haka gudanarwar lantarki ɗaya ce a ko'ina cikin jeri.",
        rule: "Gudanarwar lantarki ita ce saurin wucewar caji, kuma caji ba ya ƙarewa a cikin da'ira.",
        quickGo: q("Menene bulb yake ɗauka daga cajin da ke wucewa ta cikinsa?", [
          c("Makamashi", true, "Bulb yana ɗaukar makamashi daga caji ya mai da shi haske da zafi."),
          c("Caji", false, "Caji ba ya ƙarewa; caji ɗaya yana ci gaba da zagayawa cikin jeri."),
          c("Gudanarwar lantarki", false, "Gudanarwar lantarki ita ce saurin wucewar caji, kuma a jeri tana nan ɗaya."),
          c("Tsayin daka", false, "Tsayin daka halin bulb ne, ba abin da caji yake bayarwa ba."),
        ]),
      },
      {
        heading: "Bambancin ƙarfin lantarki makamashi ne na kowane caji, kuma shi ne ake rabawa",
        paragraphs: [
          "Batir yana ba kowane coulomb adadi na makamashi. Yayin da caji ke wucewa ta wani ɓangare, wani makamashi yana fitowa a matsayin haske da zafi. Bambancin ƙarfin lantarki na wannan ɓangare yana auna wannan makamashi: makamashin da aka canza ga kowane coulomb, raka'arsa volt. Volt ɗaya yana nufin joule ɗaya ga kowane coulomb. A jeri, caji yana wucewa ta kowane ɓangare bi da bi, don haka bambance-bambancen ƙarfin lantarki suna haɗuwa su zama ƙarfin lantarki na batir.",
          "A haɗin rassa, kowane reshe yana kai tsaye a ƙarshen batir biyu. Kowane reshe yana samun cikakken makamashi ga kowane coulomb, don haka kowane reshe yana da cikakken ƙarfin lantarki na batir. Sannan gudanarwar lantarki ta rabu domin caji yana da hanyoyi da yawa. Voltmeter ita ce na'urar da take auna bambancin ƙarfin lantarki; ana haɗa ta a ƙarshen ɓangaren biyu, ba a cikin jeri ba.",
        ],
        keyTerms: ["bambancin ƙarfin lantarki", "volt", "voltmeter"],
        question: "Glo biyu iri ɗaya suna cikin jeri da batir 12 V. Nawa ne bambancin ƙarfin lantarki na kowane glo?",
        choices: [
          c("6 V", true, "Ƙarfin lantarki na batir yana rabuwa daidai, don haka kowane glo yana samun 12 ÷ 2 = 6 V."),
          c("12 V", false, "A jeri ƙarfin lantarki yana rabuwa; kowane glo ba ya samun cikakken batir."),
          c("24 V", false, "Bambance-bambancen suna haɗuwa su zama 12 V, don haka kowane ƙasa da 12 V ne, ba fiye ba."),
          c("0 V", false, "Duka glon biyu suna haɗe da batir kuma kowanne yana samun wani ƙarfin lantarki."),
        ],
        why: "A jeri, bambance-bambancen ƙarfin lantarki suna haɗuwa su zama na batir.",
        rule: "Bambancin ƙarfin lantarki makamashi ne ga kowane coulomb; a jeri yana rabuwa, a rassa kowane reshe yana samun cikakken batir.",
        quickGo: q("Glo biyu suna cikin rassa da batir 6 V. Nawa ne bambancin ƙarfin lantarki na kowanne?", [
          c("6 V", true, "Kowane reshe na rassa yana kai tsaye a ƙarshen batir biyu, don haka kowanne yana samun cikakken 6 V."),
          c("3 V", false, "Wannan zai faru idan suna jeri, ba rassa ba."),
          c("12 V", false, "A rassa ƙarfin lantarki ba ya haɗuwa; kowane reshe yana samun na batir."),
          c("0 V", false, "Kowane reshe yana haɗe da ƙarshen batir biyu."),
        ]),
      },
      {
        heading: "Tsayin daka shi ne hanawa da ke sa gudanarwar lantarki",
        paragraphs: [
          "Tsayin daka yana auna yadda wani ɓangare yake hana gudanarwar lantarki. Raka'arsa ohm. A zafin jiki ɗaya, gudanarwar lantarki ta wani ɓangare tana daidai gwargwado da bambancin ƙarfin lantarki. Ma'ana idan ɗayan ya ninka, ɗayan ma yana ninka; lambar da ke tabbatar da wannan alaƙa ita ce tsayin daka. Don haka bambancin ƙarfin lantarki = gudanarwar lantarki × tsayin daka, wato V = I R. Wannan shi ne ka'idar Ohm, kuma tana iya sake rubutawa: tsayin daka = volt ÷ gudanarwar lantarki, gudanarwar lantarki = volt ÷ tsayin daka.",
          "Wannan ka'ida tana ɗauka zafin jiki bai canza ba. Glon filament yana zama zafi idan yana haske, kuma idan ya zama zafi tsayin dakarsa yana ƙaruwa, don haka jadawalin gudanarwar lantarki da volt ba layi madaidaici ba ne. Faɗin wannan zato wani ɓangare ne na amfani da daidaito aminci. Wasu ɓangarori suna karya wannan zato da gangan: thermistor yana canza tsayin dakarsa da zafin jiki, diode kuma yana barin gudanarwar lantarki ta bi ta hanya ɗaya kawai.",
        ],
        keyTerms: ["tsayin daka", "ohm", "V = I R"],
        question: "Batir 12 V yana tura gudanarwar lantarki 3 A ta wani resistor. Nawa ne tsayin dakarsa?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c("36 Ω", false, "Don nemo volt daga gudanarwar lantarki da tsayin daka ana ninka; a nan dole a raba."),
          c("0.25 Ω", false, "Wannan ya raba volt da gudanarwar lantarki a juya hanya. Dole a raba volt da gudanarwar lantarki: 12 ÷ 3 = 4."),
          c("4 V", false, "Raka'ar tsayin daka ohm ce, ba volt ba."),
        ],
        why: "V = I R idan an sake rubuta shi yana ba da R = V ÷ I.",
        rule: "A zafin jiki ɗaya, V = I R yana aiki ga wani ɓangare, kuma raka'ar tsayin daka ohm ce.",
        formula: {
          notation: "V = I R",
          meaning: "V shine bambancin ƙarfin lantarki a volt, I shine gudanarwar lantarki a ampere, R kuma tsayin daka a ohm.",
          example: "Idan batir 12 V ya tura gudanarwar lantarki 3 A, tsayin daka R = 12 ÷ 3 = 4 Ω.",
        },
        quickGo: q("Me ya sa jadawalin gudanarwar lantarki da volt na glon filament yake lanƙwasa?", [
          c("Tsayin dakarsa yana ƙaruwa idan ya zama zafi", true, "Filament yana zama zafi, don haka tsayin daka yana ƙaruwa kuma jadawalin ba layi madaidaici ba ne."),
          c("Tsayin dakarsa ba ya canzawa", false, "Idan tsayin daka bai canza ba, jadawalin zai zama layi madaidaici ta asali."),
          c("Volt ɗinsa koyaushe sifili ne", false, "Akwai volt a ƙarshen glo; lanƙwasawa ta faru ne saboda zafi."),
          c("Ba ya kiyaye caji", false, "Caji ana kiyaye shi har yanzu; zaton zafin jiki ɗaya ne kawai ya karye."),
        ]),
      },
      {
        heading: "Jeri da rassa sakamako ne, ba al'ada ba",
        paragraphs: [
          "A haɗin jeri hanya ɗaya ce. Gudanarwar lantarki ba ta da inda za ta wuce, don haka tana nan ɗaya a duk jeri. Tsayin daka yana haɗuwa domin caji yana tilastawa wuce ta shamaki ɗaya bayan ɗaya. A haɗin rassa akwai hanyoyi da yawa; gudanarwar lantarki tana rabuwa a kansu kuma jimillar tsayin daka tana raguwa. Sabuwar hanya tana sauƙaƙa wa caji wucewa, don haka da'irar rassa tana jawo gudanarwar lantarki da yawa daga batir ɗaya.",
          "Dokokin biyu duka suna fitowa daga bayanai biyu ɗaya: caji ana kiyaye shi a haɗuwa, kuma makamashi ga kowane coulomb ana kiyaye shi a kewayen jeri. ɗalibin da zai iya fitar da dokokin zai iya fara sabuwar tambaya. Wanda ya haddace kawai, 'a jeri ana haɗawa' ba shi da abin da zai duba. A da'ira gauraye, ana amfani da dokokin biyu tare.",
        ],
        keyTerms: ["haɗin jeri", "haɗin rassa"],
        question: "Resistor biyu na 6 Ω suna cikin jeri da batir 12 V. Nawa ne gudanarwar lantarki?",
        choices: [
          c("1 A", true, "Jimillar tsayin daka = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "Wannan ya yi amfani da resistor 6 Ω ɗaya maimakon jimillar 12 Ω."),
          c("0.5 A", false, "Wannan ya yi amfani da 24 Ω, amma a jeri tsayin daka yana haɗuwa zuwa 12 Ω."),
          c("12 A", false, "Ka raba 12 V da 12 Ω, kada ka mai da volt kanta gudanarwar lantarki."),
        ],
        why: "A jeri tsayin daka yana haɗuwa, sannan ka yi amfani da I = V ÷ R.",
        rule: "A jeri gudanarwar lantarki ɗaya ce kuma tsayin daka yana haɗuwa; a rassa ƙarfin lantarki ɗaya ne kuma gudanarwar lantarki tana haɗuwa.",
        quickGo: q("Glo biyu na 3 Ω suna cikin rassa da batir 6 V. Nawa ne jimillar gudanarwar lantarki daga batir?", [
          c("4 A", true, "Kowane reshe yana ɗauka 6 ÷ 3 = 2 A, don haka jimillar 2 + 2 = 4 A."),
          c("1 A", false, "Wannan ya ɗauki jimillar tsayin daka 6 Ω, amma a rassa tsayin daka yana raguwa."),
          c("2 A", false, "Wannan gudanarwar lantarki ta reshe ɗaya ce, ba jimillar ba."),
          c("12 A", false, "Ka raba ƙarfin lantarki na kowane reshe da tsayin dakarsa kafin haɗawa."),
        ]),
      },
    ],
    summary: [
      "Ka iya bayanin dalilin da gudanarwar lantarki ba ta ƙarewa a cikin bulb?",
      "Ka iya bayanin abin da bambancin ƙarfin lantarki yake aunawa?",
      "Ka iya amfani da V = I R da kuma bayanin zaton da yake yi?",
      "Ka iya lissafta gudanarwar lantarki da ƙarfin lantarki a jeri da rassa?",
    ],
  },

  "moles-calcs": {
    hook:
      "Ba za a iya ƙidayar 6.02 × 10²³ na ɓangarori ɗaya bayan ɗaya ba, amma ana iya auna samfurin. Mol yana haɗa waɗannan ayyukan biyu. Lambar ɓangarori ce ta kayyade. Nauyin mol ɗaya a gram yana daidai da nauyin tsari na dangi. Wannan nauyin shi ne nauyin mol, a g/mol. Don haka masanin kimiyya zai iya mayar da nauyi a cikin kwano zuwa ƙidayar ɓangarori, ko kuma daga ƙidayar zuwa nauyin samfur.",
    why:
      "Kowane lissafin sinadari yana yin matakai ɗaya: da farko nemi adadin mol, sannan ka yi amfani da rabo. Ba za a kwatanta nauyi, girma na halli da daidaitaccen lissafin sinadari kai tsaye ba; mol yana ba su raka'a ɗaya ta gama gari. Wannan kuma yana nuna iyakar samfurin: sinadarin da ya fara ƙarewa shi ne yake iyakance samfur.",
    sections: [
      {
        heading: "Mol ƙidaya ce da ake iya aunawa",
        paragraphs: [
          "Mol adadin abu ne. Yana ɗauke da ɓangarori 6.02 × 10²³; wannan lambar ita ce lambar Avogadro. Mol ba nauyi ba ne ko girma ba, ƙidaya ce. Nauyin mol ɗaya a gram yana daidai da nauyin tsari na dangi: mol ɗaya na carbon-12 12 g ne, mol ɗaya na ruwa kusan 18 g ne, mol ɗaya na sodium hydroxide 40 g ne. Kowane samfurin yana ɗauke da adadi ɗaya na raka'o'in tsari, ko da nauyin sun bambanta.",
          "Ana rubuta nauyin tsari na dangi a matsayin Mr. Ka haɗa nauyin tsari na dangi na kowane zarra a cikin tsarin: don NaOH, Mr = 23 + 16 + 1 = 40; don CO₂, Mr = 12 + 2 × 16 = 44. Nauyin mol shine nauyin mol ɗaya, raka'arsa g/mol, kuma lambarsa daidai ce da Mr. Alaƙar ita ce n = m ÷ M, inda n mol, m nauyi a gram, M kuma nauyin mol. Duba raka'a: gram ÷ gram kowane mol = mol.",
        ],
        keyTerms: ["mol", "lambar Avogadro", "nauyin mol"],
        question: "Menene nauyin mol na CO₂? (C = 12, O = 16)",
        choices: [
          c("44 g/mol", true, "Mr = 12 + 2 × 16 = 44. Lambar nauyin mol ita ma 44 ce, raka'a g/mol."),
          c("12 g/mol", false, "12 sashen carbon ne kawai. Ka ƙara oxygen biyu: 12 + 32 = 44."),
          c("32 g/mol", false, "32 oxygen biyu ne kawai. Ka ƙara carbon: 12 + 32 = 44."),
          c("28 g/mol", false, "28 nauyin mol ne na carbon monoxide CO. Carbon dioxide yana da oxygen biyu, don haka 44."),
        ],
        why: "Mr = 12 + 2 × 16 = 44. Lambar nauyin mol ɗaya ce, raka'a kuma g/mol.",
        rule: "Mol ɗaya yana ɗauke da ɓangarori 6.02 × 10²³, kuma nauyinsa a gram daidai yake da nauyin tsari na dangi; n = m ÷ M.",
        quickGo: q("Nawa ne mol a cikin 10.0 g CaCO₃? (M = 100 g/mol)", [
          c("0.100 mol", true, "n = m ÷ M = 10.0 ÷ 100 = 0.100 mol."),
          c("10.0 mol", false, "Wannan ya ɗauki nauyi daidai da nauyin mol ɗaya. Raba: 10.0 ÷ 100 = 0.100 mol."),
          c("100 mol", false, "Wannan ya ninka nauyi da nauyin mol maimakon rabawa. n = 0.100 mol."),
          c("0.010 mol", false, "10.0 ÷ 100 = 0.100 ne, ba 0.010 ba."),
        ]),
        formula: {
          notation: "n = m ÷ M\nCO₂: Mr = 12 + 2 × 16 = 44 → M = 44 g/mol\nNaOH: Mr = 23 + 16 + 1 = 40 → M = 40 g/mol\n8.0 g ÷ 40 g/mol = 0.20 mol",
          meaning: "m nauyi ne a gram, M nauyin mol ne a g/mol, n kuma adadin mol. Raka'ar g/mol tana haɗa nauyi da adadi ba tare da sun gauraye ba.",
          example: "Don 8.0 g NaOH, n = 8.0 ÷ 40 = 0.20 mol. A hanya ta baya, m = 0.20 × 40 = 8.0 g yana dawowa.",
        },
      },
      {
        heading: "Ka yi aiki a mol, sannan ka koma ga raka'ar da ake tambaya",
        paragraphs: [
          "Yawancin tambayoyi suna ba da adadi ɗaya suna neman wani. Da farko ka mai da adadin da aka bayar zuwa mol, sannan ka yi amfani da alaƙar sinadari, sannan ka mai da amsar zuwa raka'ar da ake tambaya. A 8.0 g sodium hydroxide, Mr = 40, don haka nauyin mol M = 40 g/mol kuma n = 8.0 ÷ 40 = 0.20 mol. A hanya ta baya m = 0.20 × 40 = 8.0 g; wannan juyawa ce ke tabbatar da aikin.",
          "A tambayar halli, ana ba da maida hankali da girma maimakon nauyi. Maida hankali shine adadin abin da ya narke a cikin dm³ ɗaya na halli, a mol/dm³. dm³ ɗaya daidai ne da 1000 cm³, don haka ka fara mai da girma daga cm³ zuwa dm³, sannan ka yi amfani da n = c × V.",
        ],
        keyTerms: ["nauyin mol", "mol", "maida hankali"],
        question: "Nawa ne mol a cikin 25.0 cm³ na sodium hydroxide mai maida hankali 0.100 mol/dm³?",
        choices: [
          c("0.00250 mol", true, "V = 25.0 ÷ 1000 = 0.0250 dm³. Sannan n = c × V = 0.100 × 0.0250 = 0.00250 mol."),
          c("2.50 mol", false, "Wannan ya yi amfani da 25 dm³ maimakon 0.0250 dm³. Ka raba cm³ da 1000 da farko."),
          c("0.250 mol", false, "Wannan ya raba da 100 maimakon 1000. 25.0 cm³ = 0.0250 dm³, don haka n = 0.00250 mol."),
          c("0.0250 mol", false, "0.0250 girma ne a dm³, ba adadi ba. Ninka da 0.100 mol/dm³ yana ba da 0.00250 mol."),
        ],
        why: "V = 25.0 ÷ 1000 = 0.0250 dm³. Sannan n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
        rule: "Da farko ka mai da adadin da aka bayar zuwa mol, sannan ka yi amfani da alaƙar sinadari, sannan ka mai da amsar zuwa raka'ar da ake tambaya.",
        quickGo: q("Nawa ne nauyin 0.250 mol CaCO₃? (M = 100 g/mol)", [
          c("25.0 g", true, "m = n × M = 0.250 × 100 = 25.0 g."),
          c("0.00250 g", false, "Wannan ya raba da 100 maimakon ninkawa. m = 0.250 × 100 = 25.0 g."),
          c("250 g", false, "Wannan ya ninka sau goma fiye da kima. m = 0.250 × 100 = 25.0 g."),
          c("100 g", false, "100 g nauyin mol ɗaya ne. 0.250 mol rabinne, wato kashi ɗaya cikin huɗu, 25.0 g."),
        ]),
        formula: {
          notation: "n = c × V",
          meaning: "n mol ne, c maida hankali ne a mol/dm³, V kuma girma ne a dm³. Ka raba cm³ da 1000 don samun dm³.",
          example: "25.0 cm³ = 0.0250 dm³. 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol.",
        },
      },
      {
        heading: "Daidaitaccen lissafin sinadari yana ba da rabon mol",
        paragraphs: [
          "Lambobin da ke gaban ɓangarori a daidaitaccen lissafin sinadari suna ba da rabon da ɓangarori suke amsawa. A 2H₂ + O₂ → 2H₂O, mol biyu na hydrogen suna amsawa da mol ɗaya na oxygen suna yin mol biyu na ruwa. Lambobin gaba ba nauyi ba ne: mol biyu na H₂ kusan 4 g ne, mol ɗaya na O₂ kuma kusan 32 g ne. Don haka fara mai da kowane nauyi zuwa mol.",
          "Konewar propane misali cikakke ne: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Ka ɗauki 4.4 g propane, M = 44 g/mol. Don haka n = 4.4 ÷ 44 = 0.10 mol, kuma rabon yana ba da 0.40 mol ruwa, wanda nauyinsa 0.40 × 18 = 7.2 g. Rabon na daidaitaccen lissafin sinadari ne, ba na samfurin ba; canza nauyin samfurin ba ya canza rabon mol, don haka ka fara daidaita lissafin.",
        ],
        keyTerms: ["daidaitaccen lissafin sinadari", "mol"],
        question: "A C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, nawa ne mol na ruwa da za a samu daga 0.10 mol propane?",
        choices: [
          c("0.40 mol", true, "Rabon mol shine 1 propane : 4 ruwa. 0.10 mol × 4 = 0.40 mol ruwa."),
          c("0.10 mol", false, "Wannan adadin propane ne. Lissafin yana ba da ruwa 4 ga kowane propane 1, don haka 0.40 mol."),
          c("0.30 mol", false, "Lambar ruwa 4 ce, ba 3 ba. 0.10 × 4 = 0.40 mol."),
          c("0.020 mol", false, "Wannan ya raba da rabo maimakon ninka. 0.10 × 4 = 0.40 mol."),
        ],
        why: "Rabon mol shine 1 propane : 4 ruwa. 0.10 mol × 4 = 0.40 mol ruwa.",
        rule: "Ka yi amfani da lambobin daidaitaccen lissafin sinadari a matsayin rabon mol, ba rabon nauyi ba.",
        formula: {
          notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O\n1 mol propane : 4 mol ruwa\n0.10 × 4 = 0.40 mol ruwa",
          meaning: "Lambobin da ke gaban kowane abu a cikin daidaitaccen lissafi suna ba da rabon mol. Raba nauyin kafin ka yi amfani da rabon.",
          example: "Daga 0.10 mol propane, 0.10 × 4 = 0.40 mol ruwa yana samuwa; nauyinsa 0.40 × 18 = 7.2 g.",
        },
        quickGo: q("Nawa ne nauyin carbon dioxide da za a samu daga 0.30 mol? (M = 44 g/mol)", [
          c("13.2 g", true, "m = n × M = 0.30 mol × 44 g/mol = 13.2 g."),
          c("0.30 g", false, "Wannan adadin mol ne kawai. Ka ninka da nauyin mol 44 g/mol."),
          c("44 g", false, "44 g nauyin mol ɗaya ne; dole a ninka shi da 0.30."),
          c("132 g", false, "Wannan ya ninka sau goma fiye da kima. 0.30 × 44 = 13.2 g."),
        ]),
      },
      {
        heading: "Sinadarin da ya fara ƙarewa yana ƙarewa farko",
        paragraphs: [
          "Ba koyaushe ake ba da sinadaran a cikin rabo daidai ba. Ɗaya daga cikinsu yana ƙarewa farko; wannan shi ne sinadarin da ya fara ƙarewa (limiting reactant). Yana iyakance adadin samfurin, ɗayan kuma yana da yawa fiye da buƙata. Ka raba adadin kowane sinadari da lambar da ke gabansa a cikin daidaitaccen lissafi; ƙaramin sakamako shi ne ke nuna sinadarin da ya fara ƙarewa.",
          "A 2H₂ + O₂ → 2H₂O, idan an ba da 4.0 mol H₂ da 1.0 mol O₂, hydrogen yana ba da 4.0 ÷ 2 = 2.0, oxygen kuma 1.0 ÷ 1 = 1.0. Sakamakon oxygen ya fi ƙanƙanta, don haka oxygen shi ne sinadarin da ya fara ƙarewa. Samfurin shi ne 2.0 mol ruwa, kuma 2.0 mol hydrogen ya rage. Idan ka sami sinadarin da ya fara ƙarewa, yi amfani da adadinsa tare da rabo; kada ka ɗauka duka ɗayan ya amsa.",
        ],
        keyTerms: ["sinadarin da ya fara ƙarewa", "samfur"],
        question: "A 2H₂ + O₂ → 2H₂O, idan an ba da 4.0 mol H₂ da 1.0 mol O₂, wanne sinadari ne ya fara ƙarewa?",
        choices: [
          c("Oxygen", true, "Ka raba kowane adadi da lambarsa: H₂ yana ba da 4.0 ÷ 2 = 2.0, O₂ kuma 1.0 ÷ 1 = 1.0. Oxygen ne ya fi ƙanƙanta, don haka shi ne ya fara ƙarewa."),
          c("Hydrogen", false, "Hydrogen yana ba da 4.0 ÷ 2 = 2.0, oxygen kuma 1.0 ÷ 1 = 1.0. Sakamakon oxygen ya fi ƙanƙanta, don haka oxygen ne ya fara ƙarewa."),
          c("Ruwa", false, "Ruwa samfuri ne, ba sinadarin da ke shiga ba. Sinadarin da ya fara ƙarewa shi ne oxygen."),
          c("Babu wanda ya fara ƙarewa", false, "Adadin biyun ba su daidai da rabo 2:1 ba. Oxygen yana ƙarewa farko, don haka shi ne mai iyakancewa."),
        ],
        why: "Ka raba kowane adadi da lambarsa: H₂ yana ba da 4.0 ÷ 2 = 2.0, O₂ kuma 1.0 ÷ 1 = 1.0. Oxygen ne ya fi ƙanƙanta, don haka shi ne ya fara ƙarewa.",
        rule: "Sinadarin da rabon adadinsa da lambar sa ya fi ƙanƙanta shi ne sinadarin da ya fara ƙarewa, kuma shi ne yake iyakance samfur.",
        quickGo: q("Nawa ne mol ruwa za a samu daga 2.0 mol H₂ da 2.0 mol O₂?", [
          c("2.0 mol", true, "H₂ yana ba da 2.0 ÷ 2 = 1.0, O₂ kuma 2.0 ÷ 1 = 2.0. Hydrogen shi ne mai iyakancewa, don haka 2.0 mol H₂ yana ba da 2.0 mol ruwa."),
          c("4.0 mol", false, "Wannan ya ɗauka duka oxygen ya amsa. Hydrogen shi ne mai iyakancewa: 2.0 mol H₂ yana ba da 2.0 mol H₂O."),
          c("1.0 mol", false, "Wannan ya ɗauka hydrogen ɗaya ga kowane ruwa. Lissafin yana buƙatar H₂ biyu ga kowane O₂, don haka 2.0 mol ruwa."),
          c("3.0 mol", false, "Wannan ya haɗa sinadaran biyu ba tare da amfani da mai iyakancewa ba. 2.0 mol H₂ yana ba da 2.0 mol ruwa."),
        ]),
        formula: {
          notation: "Mai iyakancewa = mafi ƙanƙanta (mol ÷ lambar gaba)",
          meaning: "Ka raba mol na kowane sinadari da lambarsa a daidaitaccen lissafi. Sakamako mafi ƙanƙanta yana nuna sinadarin da ya fara ƙarewa.",
          example: "H₂: 4.0 ÷ 2 = 2.0; O₂: 1.0 ÷ 1 = 1.0. Oxygen shi ne mai iyakancewa.",
        },
      },
      {
        heading: "Ka duba raka'a, girman lamba da kuma lissafin juyawa",
        paragraphs: [
          "Dubawa uku suna kama yawancin kuskuren mol. Na farko raka'a: gram ÷ nauyin mol = mol, maida hankali × girma a dm³ = mol, mol × nauyin mol = gram. Na biyu girman lamba: gram kaɗan na abu yawanci ɓangare ne na mol. Na uku juyawa: ka ninka amsar ka ga ko darajar farko ta dawo.",
          "Canjin girma yana waje da rabo: mai da 25.0 cm³ zuwa 0.0250 dm³ mataki ne na aunawa, amfani da lambar gaba kuma mataki ne na sinadari. Barin raka'a a waje yana ɓoye kuskure: 0.0025 mol a bayyane yake, amma 0.0025 kawai zai iya zama nauyi, girma ko adadi. Ba da raka'ar da tambaya take nema: amsar maida hankali tana buƙatar mol/dm³, amsar nauyi gram, amsar adadi mol. A ƙarshe ka tambayi ko amsar tana da ma'ana a sinadari; samfur ba zai iya wuce abin da sinadarin da ya fara ƙarewa ya ba da izini ba.",
        ],
        keyTerms: ["nauyin mol", "sinadarin da ya fara ƙarewa", "raka'a"],
        question: "Wani ɗalibi ya lissafta adadi a mol a matsayin 0.0025 amma bai rubuta raka'a ba. Me ya sa ake buƙatar raka'a?",
        choices: [
          c("Idan babu raka'a, lambar ba ta bayyana ko nauyi, girma ko adadi ce", true, "Raka'a tana nuna abin da lambar take aunawa. 0.0025 mol adadi ne, 0.0025 g nauyi ne, 0.0025 dm³ kuma girma ne."),
          c("Ba a buƙatar raka'a a sinadari", false, "Raka'a tana nuna wace babbar adadi aka auna. Idan babu raka'a lambar ba ta da ma'ana."),
          c("Raka'a tana canza lambar", false, "Raka'a ba ta canza lambar ba; tana gaya maka abin da lambar take aunawa."),
          c("Idan akwai raka'a amsar ta zama rabo", false, "Rabo ba shi da raka'a. Mol, gram da dm³ sune raka'o'in adadi, nauyi da girma."),
        ],
        why: "Raka'a tana nuna abin da lambar take aunawa. 0.0025 mol adadi ne, 0.0025 g nauyi ne, 0.0025 dm³ kuma girma ne.",
        rule: "Ka duba raka'a, girman lamba da lissafin juyawa, kuma ka kusantar a ƙarshe kawai.",
        quickGo: q("Wanne lissafi ne ke ba da mol daga nauyi?", [
          c("Gram ÷ nauyin mol", true, "n = m ÷ M. Gram da nauyin mol a gram kowane mol suna ba da mol."),
          c("Gram × nauyin mol", false, "Ninka yana ba da gram murabba'i ga kowane mol, ba mol ba. Ka raba nauyi da nauyin mol."),
          c("Mol × nauyin mol", false, "Wannan yana ba da nauyi a gram. Don samun mol daga nauyi ka raba da nauyin mol."),
          c("Maida hankali ÷ girma", false, "Wannan yana ba da mol/dm⁶, ba mol ba. Mol = maida hankali × girma."),
        ]),
      },
    ],
    summary: [
      "Ka iya canza nauyi zuwa mol da mol zuwa nauyi?",
      "Ka iya nemo mol daga maida hankali da girma?",
      "Ka iya amfani da daidaitaccen lissafin sinadari a matsayin rabon mol don nuna aikin?",
      "Ka iya gane sinadarin da ya fara ƙarewa?",
    ],
  },
};
