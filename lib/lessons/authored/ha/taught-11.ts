import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const HAUSA_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "Murhu na iskar gas yana kona methane da shuɗin wuta mai tsabta. Wurin dumama da ba daidai ba yana kona methane ɗin nan da wuta mai rawaya, wadda take samar da iskar da za ta iya kashe mutane yayin barci. Man fetur ɗin ɗaya ne; yawan oxygen da ya isa wutar shi ne ya canza samfurin.",
    why:
      "Aiki ba ya ƙirƙirar atom kuma ba ya lalata su. Yana sake tsara su ne kawai. Daidaitaccen lissafin sinadari yana rubuta wannan kiyayewa, sannan yana faɗin nawa ake buƙata daga kowane abu kuma nawa aka samu.",
    sections: [
      {
        heading: "Daidaitaccen lissafi yana rubuta kiyayewa",
        paragraphs: [
          "Daidaitaccen lissafin sinadari yana nuna adadin atom ɗin kowane sinadari kafin da bayan aiki. Konewar methane ana rubuta ta a matsayin CH₄ + 2O₂ → CO₂ + 2H₂O. Carbon ɗaya, hydrogen huɗu da oxygen huɗu suna nan a kowane ɓangare, don haka lissafin yana rubuta kiyayewa.",
          "Ka ƙidaya kowane sinadari a ɓangarorin biyu, ɗaya bayan ɗaya. Idan adadin ɗaya ya bambanta, lissafin ya ƙirƙiri ko ya rasa kwayoyin halitta, kuma babu wani aiki na gaske da ke yin haka. Coefficient ɗin kuma shiri ne ga aiki na gaske: methane ɗin nan a iska mai yawa yana ba da shuɗin wuta, amma a iska kaɗan yana ba da carbon monoxide.",
        ],
        keyTerms: ["daidaitaccen lissafin sinadari", "kiyayewa"],
        question: "Methane yana konewa a matsayin CH₄ + 2O₂ → CO₂ + 2H₂O. Nawa oxygen atom ne a kowane ɓangare?",
        choices: [
          c("Huɗu a kowane ɓangare", true, "2O₂ yana ba da oxygen atom huɗu, CO₂ + 2H₂O ma yana ba da huɗu. Lissafin yana kiyaye oxygen."),
          c("Biyu a kowane ɓangare", false, "2O₂ na nufin kwayoyin oxygen biyu, wato atom oxygen huɗu, ba biyu ba."),
          c("Uku a kowane ɓangare", false, "Ka ƙidaya oxygen a CO₂ da 2H₂O: biyu da biyu suna ba da huɗu."),
          c("Shida a kowane ɓangare", false, "Ka ƙidaya oxygen a 2O₂ a hagu da CO₂ + 2H₂O a dama: huɗu a kowane ɓangare, ba shida ba."),
        ],
        why: "2O₂ yana ba da oxygen atom huɗu, CO₂ + 2H₂O ma yana ba da huɗu, don haka lissafin yana kiyaye oxygen.",
        rule: "Daidaitaccen lissafi yana da adadin atom ɗin kowane sinadari daidai a ɓangarorin biyu, domin aiki yana sake tsara atom ɗin ne kawai.",
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning: "CH₄ methane ne, O₂ oxygen ne, CO₂ carbon dioxide ne, H₂O kuma ruwa ne. Coefficient ɗin yana ƙidaya kwayoyin halitta, kuma kowane sinadari yana da adadin atom ɗaya a kowane ɓangare.",
          example: "Carbon ɗaya, hydrogen huɗu da oxygen huɗu suna bayyana a kowane ɓangare.",
        },
        quickGo: q("Propane yana konewa a matsayin C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Nawa oxygen atom ne a dama?", [
          c("Goma", true, "3CO₂ yana ba da oxygen atom shida, 4H₂O yana ba da huɗu, don haka dama tana da goma. 5O₂ a hagu ma yana ba da goma."),
          c("Takwas", false, "Ka ƙidaya oxygen a 3CO₂ da 4H₂O: shida da huɗu suna ba da goma, ba takwas ba."),
          c("Biyar", false, "Biyar ita ce adadin kwayoyin O₂ a hagu, ba adadin oxygen atom a dama ba."),
          c("Goma sha uku", false, "Ka ƙidaya oxygen a 3CO₂ da 4H₂O: shida da huɗu suna ba da goma, ba goma sha uku ba."),
        ]),
      },
      {
        heading: "Coefficient yana canza adadi, subscript yana canza abin da yake",
        paragraphs: [
          "Lambar da ke gaban tsari ana kiranta coefficient. Tana ninka dukan tsarin, don haka 2O₂ na nufin oxygen atom huɗu, ba biyu ba. Ƙaramin lambar da ke cikin tsari shi ne subscript, kuma yana cikin abin da yake da kansa.",
          "H₂O ruwa ne, amma H₂O₂ hydrogen peroxide ne, wanda maganin bleach ne. Dukansu sinadari ne na gaske, don haka ba ka da izinin canza subscript ɗin. Motsi ɗaya kawai aka halatta: saka coefficient a gaban cikakken tsari ko canza shi, har kowane sinadari ya yi daidai a ɓangarorin biyu. Ƙaramin jerin lambobi cikakku shi ne amsar da ake so.",
        ],
        keyTerms: ["coefficient", "subscript"],
        question: "A cikin 2H₂ + O₂ → 2H₂O, menene 2 ɗin da ke gaban H₂ yake nufi?",
        choices: [
          c("Kwayoyin hydrogen biyu", true, "Coefficient yana ninka dukan tsarin. 2H₂ na nufin kwayoyin hydrogen biyu, wato hydrogen atom huɗu."),
          c("Hydrogen atom biyu a kowane kwayoyin halitta", false, "Wannan ana rubuta shi H₂, inda 2 ɗin subscript ne. 2 ɗin da ke gaba yana ƙidaya dukan kwayoyin halitta."),
          c("Hydrogen yana da nauyin 2", false, "Coefficient yana ƙidaya barbashi. Ba ya ba da nauyi a gram."),
          c("Akwai oxygen atom biyu", false, "2 ɗin yana gaban H₂, don haka yana ƙidaya kwayoyin hydrogen, ba oxygen ba."),
        ],
        why: "Coefficient yana ninka dukan tsarin. 2H₂ na nufin kwayoyin hydrogen biyu, wato hydrogen atom huɗu.",
        rule: "Coefficient yana canza yawan barbashi; subscript yana cikin tsarin abin da yake kuma ba a canza shi don daidaitawa.",
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "Coefficient 2 yana ninka dukan tsarin. Kwayoyin hydrogen biyu da kwayoyin oxygen ɗaya suna yin kwayoyin ruwa biyu.",
          example: "Hydrogen atom huɗu da oxygen atom biyu suna bayyana a kowane ɓangare.",
        },
        quickGo: q("Wane canji ne zai daidaita H₂ + O₂ → H₂O ba tare da canza wani abu ba?", [
          c("2H₂ + O₂ → 2H₂O", true, "Saka 2 a gaban H₂ da H₂O yana ba da hydrogen huɗu da oxygen biyu a kowane ɓangare. Canza H₂O zuwa H₂O₂ yana canza abin da yake."),
          c("H₂ + O₂ → H₂O₂", false, "H₂O₂ hydrogen peroxide ne, ba ruwa ba. Subscript yana canza abin da yake."),
          c("H₂ + O₂ → 2H₂O", false, "Wannan yana ba da hydrogen atom huɗu a dama amma biyu kawai a hagu."),
          c("H₂ + 2O₂ → H₂O", false, "Wannan yana ba da oxygen atom huɗu a hagu amma ɗaya kawai a dama."),
        ]),
      },
      {
        heading: "Daidaitaccen lissafi rabon adadi ne",
        paragraphs: [
          "Coefficient ɗin suna ba da rabon da barbashi ke aiki da shi. H₂ biyu da O₂ ɗaya suna ba da H₂O biyu, don haka idan ka ƙidaya a mol rabon ɗaya ne, domin mol adadi ne na dindindin. Rabon adadi ne, ba rabon nauyi ba: mol ɗaya na oxygen yana da nauyin 32 g, mol ɗaya na hydrogen kuma 2 g.",
          "Rabon yana ɗaukan cewa sinadaran da ke shiga suna nan daidai gwargwadon buƙata. Sinadarin da ya fara ƙarewa shi ake kira sinadarin da ya fara ƙarewa, kuma shi ne yake tabbatar da nawa samfur zai iya samuwa. Ɗayan kuma yana da yawa, kuma wani ɓangare nasa zai rage.",
        ],
        keyTerms: ["mol", "sinadarin da ya fara ƙarewa"],
        question: "A cikin 2H₂ + O₂ → 2H₂O, idan kana da 2 mol H₂ da 1 mol O₂, nawa mol H₂O zai samu?",
        choices: [
          c("2 mol", true, "Lissafin yana ba da mol biyu na ruwa ga kowane mol biyu na hydrogen, don haka 2 mol H₂ yana yin 2 mol H₂O."),
          c("1 mol", false, "Mol ɗaya na O₂ yana aiki da mol biyu na H₂, kuma lissafin yana yin mol biyu na ruwa."),
          c("3 mol", false, "Ka haɗa mol ɗin kawai idan lissafin ya faɗa haka. A nan 2 mol H₂ yana ba da 2 mol H₂O."),
          c("4 mol", false, "Coefficient ɗin H₂O 2 ne, ba 4 ba. Rabon 2 : 1 : 2 ne."),
        ],
        why: "Lissafin yana ba da mol biyu na ruwa ga kowane mol biyu na hydrogen, don haka 2 mol H₂ yana ba da 2 mol H₂O.",
        rule: "Coefficient ɗin daidaitaccen lissafi suna ba da rabon mol, kuma sinadarin da ya fara ƙarewa shi ne yake tabbatar da yawan samfur.",
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "Coefficient ɗin 2, 1 da 2 su ne rabon mol: 2 mol H₂ suna aiki da 1 mol O₂ don yin 2 mol H₂O.",
          example: "2 mol H₂ da 1 mol O₂ suna yin 2 mol H₂O.",
        },
        quickGo: q("2H₂ + O₂ → 2H₂O. Wanne sinadari ne yake ƙarewa da farko idan ka haɗa 2 mol H₂ da 2 mol O₂?", [
          c("H₂", true, "2 mol H₂ yana buƙatar 1 mol O₂ kawai, don haka H₂ yana ƙarewa da farko. Ƙarin O₂ yana da yawa."),
          c("O₂", false, "Akwai O₂ fiye da abin da H₂ yake buƙata, don haka O₂ yana da yawa, ba shi ne yake ƙarewa ba."),
          c("Dukansu suna ƙarewa", false, "Ɗaya ne kawai yake ƙarewa da farko. A nan H₂ yana buƙatar 1 mol O₂ kuma akwai 2 mol."),
          c("Babu wanda yake ƙarewa", false, "Koyaushe ɗaya yana ƙarewa da farko a cikin rabon da aka bayar."),
        ]),
      },
      {
        heading: "Nauyi da mol suna haɗuwa ta rabo ɗaya",
        paragraphs: [
          "Mol ɗaya yana ɗauke da lambar Avogadro na barbashi, wadda tana da dindindin kuma tana da girma ƙwarai. Nauyin mol ɗaya a gram shi ne nauyin tsari na dangi. Ruwa yana da nauyin tsari na dangi 18, don haka mol ɗaya na ruwa yana da nauyin 18 g.",
          "Mol yana daidai da nauyi a rabawa da nauyin tsari na dangi. Sannan rabon da ke cikin lissafin yana kai ka zuwa wani abu, kuma ninkawa ɗaya tana mayar da kai gram. Rubuta matakai uku kafin ka saka lamba: ta haka raka'o'in suna kasancewa daidai.",
        ],
        keyTerms: ["lambar Avogadro", "nauyin tsari na dangi"],
        question: "Nawa mol ne ke cikin 18 g na ruwa? (Mᵣ = 18)",
        choices: [
          c("1 mol", true, "Mol = nauyi ÷ nauyin tsari na dangi = 18 ÷ 18 = 1 mol."),
          c("18 mol", false, "Ka raba nauyi da nauyin tsari na dangi: 18 ÷ 18 = 1, ba 18 ba."),
          c("0.5 mol", false, "0.5 mol ruwa zai zama 9 g, ba 18 g ba."),
          c("324 mol", false, "Wannan yana ninka nauyi da Mᵣ. Ƙa'ida ita ce raba nauyi da Mᵣ."),
        ],
        why: "Mol = nauyi ÷ nauyin tsari na dangi = 18 ÷ 18 = 1 mol.",
        rule: "Don tafiya daga nauyi zuwa nauyi, canza nauyi zuwa mol, yi amfani da rabon mol, sannan canza mol zuwa nauyi.",
        formula: {
          notation: "n = m / Mᵣ",
          meaning: "n adadi ne a mol, m nauyi ne a gram, Mᵣ kuma nauyin tsari na dangi ne wanda ba shi da raka'a.",
          example: "4.4 g na propane da Mᵣ = 44 yana ba da n = 4.4 / 44 = 0.1 mol.",
        },
        quickGo: q("4.4 g na propane (Mᵣ = 44) yana konewa ya ba da ruwa. Nawa mol na propane ne wannan?", [
          c("0.1 mol", true, "Mol = nauyi ÷ Mᵣ = 4.4 ÷ 44 = 0.1 mol."),
          c("4.4 mol", false, "Ka raba nauyi da Mᵣ. 4.4 ÷ 44 = 0.1, ba 4.4 ba."),
          c("44 mol", false, "44 shi ne nauyin tsari na dangi, ba adadin mol ba."),
          c("0.01 mol", false, "4.4 ÷ 44 = 0.1. Ka duba wurin digo."),
        ]),
      },
    ],
    summary: [
      "Daidaitaccen lissafi yana rubuta kiyayewa, domin aiki yana sake tsara atom ɗin ne kawai.",
      "Coefficient yana canza adadi; subscript yana cikin abin da yake kuma ba a canza shi.",
      "Daidaitaccen lissafi yana ba da rabon mol, ba rabon nauyi ba, kuma sinadarin da ya fara ƙarewa yana tabbatar da samfur.",
      "Ƙididdiga tana tafiya matakai uku: nauyi zuwa mol, rabo, sannan mol zuwa nauyi.",
    ],
  },

  "energy-changes": {
    hook:
      "Ka buɗe abin dumama hannu kuma zai yi zafi. Ka fasa buhun sanyi kuma zai yi sanyi. Dukansu ayyukan sinadari ne ba tare da wuta ba. Bambancin shi ne alkiblar makamashin: a ɗaya samfuran suna ɗauke da enthalpy kaɗan, a ɗayan kuma suna ɗauke da ƙari.",
    why:
      "Canjin makamashi yana bayanin dalilin da man fetur yake da amfani, dalilin da buhun sanyi yake sanyaya, da kuma dalilin da zanen aiki yake da tuddai. Lissafin enthalpy, enthalpy na haɗi da calorimetry duk suna auna wannan makamashi.",
    sections: [
      {
        heading: "Alamar ΔH tana faɗin inda makamashin ya tafi",
        paragraphs: [
          "Enthalpy shi ne makamashin da tsarin yake riƙe da shi a matsayin matsi na dindindin. Aiki yana iya canza wannan riƙon: samfuran na iya zama ƙasa ko sama fiye da abin da ya shiga. ΔH shi ne samfur a debe abin da ya shiga, don haka yana faɗin inda makamashin ya tafi.",
          "Idan samfuran suna riƙe da kaɗan, ΔH mara kyau ne kuma aikin mai fitar da zafi ne; makamashin da ya bar tsarin yana dumama abin da ke kewaye. Idan samfuran suna riƙe da ƙari, ΔH tabbatacce ne kuma aikin mai shan zafi ne, don haka yana ɗaukar makamashi daga kewaye suka yi sanyi.",
        ],
        keyTerms: ["enthalpy", "ΔH", "mai fitar da zafi", "mai shan zafi"],
        question: "Aiki yana da ΔH = −120 kJ/mol. Menene ma'anar hakan?",
        choices: [
          c("Aikin mai fitar da zafi ne kuma yana sakin makamashi ga kewaye", true, "ΔH shi ne samfur a debe abin da ya shiga. Ƙima mara kyau tana nufin samfuran suna riƙe da enthalpy kaɗan, don haka makamashi yana fita kuma yana dumama kewaye."),
          c("Aikin mai shan zafi ne kuma yana ɗaukar makamashi", false, "Aikin mai shan zafi yana da ΔH tabbatacce. ΔH mara kyau yana nufin mai fitar da zafi."),
          c("Yana sa kewaye su yi sanyi", false, "Aikin mai fitar da zafi yana dumama kewaye. ΔH mara kyau ba ya sa su sanyi."),
          c("Ba shi da canjin makamashi", false, "ΔH = −120 kJ/mol ba sifili ba ne. Makamashi yana fitowa."),
        ],
        why: "ΔH shi ne samfur a debe abin da ya shiga. Ƙima mara kyau tana nufin samfuran suna riƙe da enthalpy kaɗan, don haka makamashi yana fita kuma yana dumama kewaye.",
        rule: "ΔH shi ne samfur a debe abin da ya shiga; mara kyau yana nufin mai fitar da zafi, tabbatacce kuma yana nufin mai shan zafi.",
        quickGo: q("Aikin mai shan zafi yana da wane alama ga ΔH?", [
          c("Tabbatacce", true, "A cikin aikin mai shan zafi samfuran suna riƙe da enthalpy fiye da abin da ya shiga, don haka ΔH tabbatacce ne."),
          c("Mara kyau", false, "ΔH mara kyau na mai fitar da zafi ne. Mai shan zafi yana da tabbatacce."),
          c("Sifili", false, "Sifili yana nufin babu canjin enthalpy. Mai shan zafi yana ɗaukar makamashi."),
          c("Ba shi da alama", false, "ΔH koyaushe yana da alama da take nuna alkiblar canjin makamashi."),
        ]),
      },
      {
        heading: "Karya haɗi yana cin makamashi; ƙirƙirar haɗi yana biya shi",
        paragraphs: [
          "Haɗin covalent tsari ne mai ƙarfi na lantarki da ake rabawa. Jawo atom ɗin ya rabu yana ɗaukar makamashi, don haka kowane haɗin da aka karya kuɗi ne. Ƙirƙirar sabon haɗi yana sakin makamashi, don haka kowane haɗin da aka yi a samfur biya ne.",
          "Aiki yana mai fitar da zafi idan biyan ya fi kuɗi girma, kuma yana mai shan zafi idan kuɗin ya fi biyan girma. Enthalpy na haɗi a matsakaici ne, ana auna shi a yanayin iskar gas, don haka jimillar kiyasi ce ba ƙimar daidai ba. Hanyar tana hasashen alamar da girman kiyasi da kyau, amma calorimeter ne ake buƙata don ƙimar daidai.",
        ],
        keyTerms: ["enthalpy na haɗi", "mai fitar da zafi", "mai shan zafi"],
        question: "Me ya sa karya haɗi yake ɗaukar makamashi?",
        choices: [
          c("Haɗi tsari ne mai ƙarfi, don haka jawo atom ɗin ya rabu yana cin makamashi", true, "Haɗin covalent tsari ne mai ƙarfi na lantarki da ake rabawa. Jawo atom ɗin ya rabu yana ɗaukar makamashi; ƙirƙirar sabon haɗi yana sakin shi."),
          c("Karya haɗi yana sakin makamashi", false, "Karya haɗi yana ɗaukar makamashi. Ƙirƙirar sabon haɗi yana sakin makamashi."),
          c("Haɗi ba su da ƙarfi", false, "Haɗi tsari ne mai ƙarfi. Karya su yana ɗaukar makamashi ko da ƙarfi ko rarrauna ne."),
          c("Karya haɗi yana sa kewaye su yi sanyi", false, "Kewaye na sanyi kawai idan aikin gaba ɗaya mai shan zafi ne. Karya haɗi koyaushe yana cin makamashi."),
        ],
        why: "Haɗin covalent tsari ne mai ƙarfi na lantarki da ake rabawa. Jawo atom ɗin ya rabu yana ɗaukar makamashi; ƙirƙirar sabon haɗi yana sakin shi.",
        rule: "Karya haɗi yana cin makamashi, ƙirƙirar haɗi yana biya shi; ΔH shi ne haɗin da aka karya a debe haɗin da aka yi.",
        formula: {
          notation: "ΔH = Σ(haɗin da aka karya) − Σ(haɗin da aka yi)",
          meaning: "ΔH shi ne canjin enthalpy a kJ/mol; Σ yana nufin jimillar enthalpy na haɗi. Karya haɗi kuɗi ne, ƙirƙirar haɗi kuma biya ne.",
          example: "Idan karya haɗi ya ci 2,000 kJ/mol kuma ƙirƙirar haɗi ya saki 2,400 kJ/mol, ΔH = 2,000 − 2,400 = −400 kJ/mol.",
        },
        quickGo: q("A cikin aikin mai fitar da zafi, menene gaskiya game da haɗi?", [
          c("Makamashi da aka saki wajen ƙirƙirar haɗi ya fi abin da aka cinye wajen karya haɗi", true, "Mai fitar da zafi na nufin makamashin da aka saki wajen ƙirƙirar sabon haɗi ya fi makamashin da ake buƙata don karya tsohon haɗi."),
          c("Makamashi da aka cinye wajen karya haɗi ya fi abin da aka saki wajen ƙirƙira", false, "Wannan zai zama mai shan zafi. Mai fitar da zafi na nufin ƙirƙirar haɗi ya saki fiye da abin da karya haɗi ke cinyewa."),
          c("Ba a karya haɗi", false, "A kowane aiki ana karya haɗi a cikin abin da ya shiga. Mai fitar da zafi na nufin ƙirƙirar haɗi ya saki ƙarin makamashi."),
          c("Karya haɗi yana sakin makamashi", false, "Karya haɗi yana cin makamashi. Zafin yana zuwa ne daga ƙirƙirar sabon haɗi."),
        ]),
      },
      {
        heading: "Calorimetry yana auna zafi, sannan mol yana raba shi",
        paragraphs: [
          "Calorimetry yana barin aikin ya dumama ko ya sanyaya sanannen nauyin ruwa. Ruwa yana da ƙarfin ɗaukar zafi na musamman kusan 4.18 J/g°C. Makamashin da aka musayar shi ne q = m × c × ΔT, inda m nauyin ruwa ne a gram, c ƙarfin ɗaukar zafi ne, ΔT kuma canjin zafin jiki ne.",
          "Sakamakon q zafin adadin da ya yi aiki a wannan gwajin ne, ba zafin cikakken mol ba. Don bayar da ΔH ga kowane mol, ka raba q da adadin mol ɗin da suka yi aiki, kuma ka canza joules zuwa kilojoules. Idan ruwan ya yi zafi, aikin ya saki zafi, don haka ΔH mara kyau ne.",
        ],
        keyTerms: ["calorimetry", "ƙarfin ɗaukar zafi na musamman", "ΔH"],
        question: "Aiki ya dumama 100 g ruwa da 5.0 °C. Menene q? Yi amfani da c = 4.18 J/g°C.",
        choices: [
          c("2,090 J", true, "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J."),
          c("418 J", false, "Wannan ya raba da 5 maimakon ninka. q = 100 × 4.18 × 5.0 = 2,090 J."),
          c("20,900 J", false, "Wannan ya yi girma sau goma. Ka duba ninkawa: 100 × 4.18 × 5.0 = 2,090 J."),
          c("0.0209 J", false, "Wannan ya raba da lambobin maimakon ninka su. q = 2,090 J."),
        ],
        why: "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J.",
        rule: "Calorimetry yana ba da q = m × c × ΔT ga adadin da ya yi aiki; raba da mol kuma canza zuwa kJ/mol don ΔH.",
        formula: {
          notation: "q = m × c × ΔT",
          meaning: "q zafi ne a joules; m nauyin ruwa ne a gram; c ƙarfin ɗaukar zafi ne a J/g°C; ΔT canjin zafin jiki ne a °C.",
          example: "100 g × 4.18 J/g°C × 5.0 °C = 2,090 J.",
        },
        quickGo: q("Me ya sa dole a raba q da adadin mol?", [
          c("Don a sami canjin enthalpy ga kowane mol maimakon jimillar zafi na gwajin", true, "q shi ne jimillar zafin adadin da ya yi aiki. Raba da mol yana ba da makamashi ga kowane mol, wanda shi ne ΔH yake bayarwa."),
          c("Don canza joules zuwa kilojoules", false, "Raba da mol ba ya canza raka'a. Don canza joules zuwa kilojoules, raba da 1,000."),
          c("Don sa alamar ta zama mara kyau", false, "Alamar tana zuwa daga canjin zafin jiki, ba daga raba da mol ba."),
          c("Don auna canjin zafin jiki", false, "Ana auna canjin zafin jiki kafin lissafi. Raba da mol yana ba da makamashi ga kowane mol."),
        ]),
      },
      {
        heading: "Zane yana nuna shinge da bambanci",
        paragraphs: [
          "Zanen aikin makamashi yana zana makamashi a kan tafiyar aikin. Abin da ya shiga yana kan mataki ɗaya, samfur kuma kan wani mataki, kuma tsakanin su akwai kololuwa. Hawan daga abin da ya shiga zuwa kololuwa shi ne makamashin fara aiki, wanda shi ne mafi ƙarancin makamashin da barbashi da suka haɗu suke buƙata don fara aikin.",
          "Bambanci tsakanin matakan biyu shi ne ΔH, kuma waɗannan manyan guda biyu ne dabam. Catalyst yana buɗe wata hanya dabam: yana sa kololuwa ta yi ƙasa don haɗuwa da yawa su sami isasshen makamashi, amma ba ya motsa matakan abin da ya shiga ko samfur, don haka ΔH baya canzawa.",
        ],
        keyTerms: ["makamashin fara aiki", "catalyst", "ΔH"],
        question: "A kan zanen aiki, hawan daga abin da ya shiga zuwa kololuwa yana nuna me?",
        choices: [
          c("Makamashin fara aiki", true, "Hawan daga abin da ya shiga zuwa kololuwa shi ne makamashin fara aiki. ΔH shi ne bambanci tsakanin matakan abin da ya shiga da samfur."),
          c("Canjin enthalpy", false, "ΔH shi ne bambanci tsakanin matakan abin da ya shiga da samfur. Hawan zuwa kololuwa shi ne makamashin fara aiki."),
          c("Yawan samfur", false, "Zanen zane ne na makamashi, ba yawan samfur ba."),
          c("Saurin aiki", false, "Zanen yana nuna shingen makamashi, ba saurin kai tsaye ba."),
        ],
        why: "Hawan daga abin da ya shiga zuwa kololuwa shi ne makamashin fara aiki. ΔH shi ne bambanci tsakanin matakan abin da ya shiga da samfur.",
        rule: "A kan zane, makamashin fara aiki shi ne hawan zuwa kololuwa, ΔH kuma shi ne bambanci tsakanin matakan abin da ya shiga da samfur; catalyst yana rage kololuwa kawai.",
        quickGo: q("Me catalyst yake canzawa a kan zanen aiki?", [
          c("Yana rage kololuwar makamashin fara aiki amma ΔH baya canzawa", true, "Catalyst yana ba da hanya mai ƙarancin makamashi, don haka kololuwa ta yi ƙasa. Matakan abin da ya shiga da samfur ba sa canzawa, don haka ΔH baya canzawa."),
          c("Yana canza matakan abin da ya shiga da samfur", false, "Catalyst ba ya canza makamashin abin da ya shiga ko samfur."),
          c("Yana sa ΔH ya fi zama mara kyau", false, "Catalyst baya canza ΔH. Yana rage makamashin fara aiki kawai."),
          c("Yana kawar da makamashin fara aiki gaba ɗaya", false, "Catalyst yana rage makamashin fara aiki amma ba ya kawar da shi."),
        ]),
      },
    ],
    summary: [
      "ΔH shi ne samfur a debe abin da ya shiga; mara kyau ga mai fitar da zafi, tabbatacce ga mai shan zafi.",
      "Karya haɗi yana cin makamashi, ƙirƙirar haɗi yana sakin shi; ΔH = haɗin da aka karya − haɗin da aka yi, kuma sakamakon kiyasi ne.",
      "Calorimetry yana ba da q = m × c × ΔT ga adadin da ya aiki; raba da mol kuma canza zuwa kilojoules ga kowane mol.",
      "A kan zane, makamashin fara aiki shi ne hawan zuwa kololuwa, ΔH kuma shi ne bambanci tsakanin matakai; catalyst yana rage hawan kawai.",
    ],
  },
};
