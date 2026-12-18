import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    hook:
      "Balbu mbili zinazofanana na betri moja. Ziunganishe moja baada ya nyingine: zote zinaonekana hafifu. Sasa ziunganishe kando kwa kando, kila moja ikiwa na njia yake ya kurudi kwenye betri: zote zinang'aa kama balbu moja peke yake.",
    why:
      "Balbu hazikubadilika na betri haikubadilika. Tofauti iko kwenye kile ambacho kila balbu hupata. Mzunguko ni hadithi ya nishati inayosimuliwa kwa vibadala viwili tofauti: chaji huzunguka na haitumiki kamwe; nishati kwa chaji hupeanwa na kutumiwa. Tenganisha dhana hizi mbili na mada hii inakuwa rahisi.",
    sections: [
      {
        heading: "Mkondo ni chaji inayopita, si chaji inayotumika",
        paragraphs: [
          "Mzunguko wa umeme ni njia iliyofungwa kwa chaji. Mkondo wa umeme ni kasi ambayo chaji hupita kwenye nukta. Tunapima mkondo kwa ampea: ampea moja ni kulombu (coulomb) moja kwa sekunde. Kulombu ni kiasi kikubwa cha chaji. Chaji haitengenezwi na haipotei kamwe. Kwa hiyo kwenye mzunguko mmoja, chaji ile ile hupita kila nukta. Mkondo ni ule ule kabla ya balbu na baada yake.",
          "Balbu haitumii mkondo. Huchukua nishati kutoka kwa chaji inayopita ndani yake. Ndiyo sababu amimeta (ammeter) husoma kile kile mahali popote kwenye mzunguko wa mfululizo. Amimeta hupima mkondo. Visomo viwili pande zote za kijenzi si kabla na baada. Mkondo ungetumika, chaji ingerundikana ndani ya balbu, jambo ambalo fizikia hairuhusu.",
        ],
        keyTerms: ["mzunguko wa umeme", "mkondo wa umeme", "chaji", "kulombu (coulomb)", "amimeta (ammeter)"],
        question:
          "Balbu moja iko kwenye mzunguko wa mfululizo. Mkondo baada ya balbu unalinganaje na mkondo kabla yake?",
        choices: [
          c(
            "Ni ule ule",
            true,
            "Chaji huhifadhiwa, kwa hiyo chaji ile ile hupita kila nukta ya mzunguko wa mfululizo.",
          ),
          c(
            "Ni mdogo, kwa sababu balbu hutumia sehemu ya mkondo",
            false,
            "Balbu huhamisha nishati, si chaji. Mkondo haitumiki.",
          ),
          c(
            "Ni mkubwa, kwa sababu balbu huongeza chaji",
            false,
            "Balbu haitengenezi chaji; chaji huhifadhiwa.",
          ),
          c(
            "Ni sifuri baada ya balbu",
            false,
            "Mzunguko umefungwa, kwa hiyo mkondo unaendelea baada ya balbu.",
          ),
        ],
        why: "Chaji huhifadhiwa, kwa hiyo mkondo ni ule ule kwenye mzunguko wote wa mfululizo.",
        rule: "Mkondo wa umeme ni kasi ya mtiririko wa chaji, na chaji haitumiki kamwe kwenye mzunguko.",
        quickGo: q("Balbu huchukua nini kutoka kwa chaji inayopita ndani yake?", [
          c("Nishati", true, "Balbu huhamisha nishati kutoka kwa chaji kama mwanga na joto."),
          c("Chaji", false, "Chaji haitumiki; chaji ile ile inaendelea kwenye mzunguko."),
          c(
            "Mkondo",
            false,
            "Mkondo ni kasi ya mtiririko wa chaji na hubaki ule ule katika mfululizo.",
          ),
          c(
            "Ukinzani",
            false,
            "Ukinzani ni sifa ya balbu, si kitu ambacho chaji hupeana.",
          ),
        ]),
      },
      {
        heading: "Tofauti ya uwezo ni nishati kwa chaji, na ndiyo inayoshirikiwa",
        paragraphs: [
          "Betri huipa kila kulombu kiasi fulani cha nishati. Chaji inapopita kwenye kijenzi, sehemu ya nishati hutoka kama mwanga na joto. Tofauti ya uwezo katika kijenzi hicho hupima nishati hiyo. Tofauti ya uwezo ni nishati inayohamishwa kwa kila kulombu linalopita. Kizio chake ni volti. Volti moja ni joul moja kwa kulombu, kwa hiyo namba na kizio vyote ni sehemu ya jibu.",
          "Kwenye mzunguko wa mfululizo, chaji hupita kila kijenzi kimoja baada ya kingine. Nishati kwa kila kulombu hupeanwa kwa hatua, kwa hiyo tofauti za uwezo zinajumlishwa kupata volteji ya umeme. Kwenye mzunguko sambamba, kila tawi liko moja kwa moja kwenye umeme. Kila tawi hupata nishati yote kwa kila kulombu, kwa hiyo kila tawi lina volteji kamili ya umeme. Mkondo kisha hugawanyika kwa sababu chaji ina njia zaidi ya moja. Voltimita (voltmeter) hupima tofauti ya uwezo. Huunganishwa kwenye vituo vya kijenzi, si mfululizo ndani yake.",
        ],
        keyTerms: ["tofauti ya uwezo", "volteji", "voltimita (voltmeter)", "mfululizo", "sambamba"],
        question:
          "Balbu mbili zinazofanana ziko mfululizo kwenye umeme wa volti 12. Ni tofauti ipi ya uwezo kwa kila balbu?",
        choices: [
          c(
            "6 V",
            true,
            "Volteji ya umeme hugawanywa sawa, kwa hiyo kila balbu hupata 12 ÷ 2 = 6 V.",
          ),
          c(
            "12 V",
            false,
            "Katika mfululizo volteji hugawanywa; kila balbu haipati umeme wote.",
          ),
          c(
            "24 V",
            false,
            "Tofauti za uwezo zinajumlishwa kufikia volteji ya umeme, kwa hiyo kila moja ni ndogo kuliko 12 V, si kubwa.",
          ),
          c(
            "0 V",
            false,
            "Balbu zote mbili zimeunganishwa kwenye umeme na kila moja hupata sehemu ya volteji.",
          ),
        ],
        why: "Katika mfululizo, tofauti za uwezo zinajumlishwa kufikia volteji ya umeme.",
        rule:
          "Tofauti ya uwezo ni nishati kwa kila chaji; katika mfululizo hugawanywa, na katika sambamba kila tawi hupata umeme wote.",
        quickGo: q(
          "Balbu mbili ziko sambamba kwenye umeme wa volti 6. Ni tofauti ipi ya uwezo kwa kila balbu?",
          [
            c(
              "6 V",
              true,
              "Kila tawi la sambamba limeunganishwa moja kwa moja kwenye umeme, kwa hiyo kila moja hupata 6 V kamili.",
            ),
            c(
              "3 V",
              false,
              "Hii ingefaa kwa mfululizo wa balbu zinazofanana, si kwa sambamba.",
            ),
            c(
              "12 V",
              false,
              "Matawi ya sambamba hayajumlishi volteji; kila tawi hupata volteji ya umeme.",
            ),
            c("0 V", false, "Kila tawi limeunganishwa kwenye umeme."),
          ],
        ),
      },
      {
        heading: "Ukinzani ni kizuizi kinachoamua mkondo",
        paragraphs: [
          "Ukinzani hupima kiasi ambacho kijenzi kinapinga mkondo. Kizio chake ni ohm. Kwa kijenzi kwenye halijoto isiyobadilika, mkondo ni sawia na tofauti ya uwezo.",
          "Sawa na sawia inamaanisha mmoja huzidisha mara mbili wakati mwingine unazidisha mara mbili. Kigezo kisichobadilika katika uhusiano huo ni ukinzani, kwa hiyo tofauti ya uwezo ni sawa na mkondo mara ukinzani. Kupanga fomula upya ni ujuzi wa kila siku: ukinzani ni volteji iliyogawanywa kwa mkondo, na mkondo ni volteji iliyogawanywa kwa ukinzani.",
          "Kanuni hii inadhani halijoto inabaki ile ile. Balbu ya nyuzi (filament bulb) hupata joto inapong'aa, na ukinzani wake hupanda inapokuwa moto. Kwa hiyo grafu yake ya mkondo dhidi ya volteji ni mkunjo, si mstari mnyoofu.",
          "Kutaja dhana hiyo ni sehemu ya kutumia mlinganyo kwa uaminifu. Vijenzi vingine huvunja dhana hiyo kwa makusudi. Themista (thermistor) hubadilisha ukinzani na halijoto. Dayodi (diode) huruhusu mkondo kupita upande mmoja tu.",
        ],
        keyTerms: [
          "ukinzani",
          "ohm",
          "balbu ya nyuzi (filament bulb)",
          "themista (thermistor)",
          "dayodi (diode)",
        ],
        question:
          "Umeme wa volti 12 husukuma ampea 3 kupita kwenye kikinzanishi. Ukinzani wake ni upi?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c(
            "36 Ω",
            false,
            "Zidisha tu kama unataka volteji kutoka kwa mkondo na ukinzani; hapa gawanya.",
          ),
          c("0.25 Ω", false, "Hii inagawanya mkondo kwa volteji, kwa mpangilio usio sahihi."),
          c("4 V", false, "Ukinzani hupimwa kwa ohm, si kwa volti."),
        ],
        why: "Panga upya V = I R kuwa R = V ÷ I.",
        rule: "V = I R inafanya kazi kwa kijenzi kwenye halijoto isiyobadilika, na ukinzani hupimwa kwa ohm.",
        formula: {
          notation: "V = I R",
          meaning:
            "V ni tofauti ya uwezo kwa volti, I ni mkondo kwa ampea, na R ni ukinzani kwa ohm.",
          example:
            "Umeme wa volti 12 unaosukuma ampea 3 kupita kwenye kikinzanishi hutoa R = 12 ÷ 3 = 4 Ω.",
        },
        quickGo: q("Kwa nini grafu ya mkondo dhidi ya volteji ya balbu ya nyuzi ni mkunjo?", [
          c(
            "Ukinzani hupanda inapokuwa moto",
            true,
            "Nyuzi hupata joto zaidi, kwa hiyo ukinzani wake hupanda na grafu si mstari mnyoofu.",
          ),
          c(
            "Ukinzani wake hubaki ule ule",
            false,
            "Ukinzani usiobadilika ungetoa mstari mnyoofu unaopita kwenye asili.",
          ),
          c(
            "Volteji yake ni sifuri kila mara",
            false,
            "Balbu ina tofauti ya uwezo kati ya vituo vyake; mkunjo unatoka kwa kupata joto.",
          ),
          c(
            "Haifuati uhifadhi wa chaji",
            false,
            "Chaji bado huhifadhiwa; dhana ya halijoto isiyobadilika tu ndiyo inayoshindikana.",
          ),
        ]),
      },
      {
        heading: "Mfululizo na sambamba ni matokeo, si mapatano",
        paragraphs: [
          "Katika mfululizo kuna njia moja. Mkondo hauna pa pengine pa kwenda, kwa hiyo ni ule ule kote kwenye mzunguko. Ukinzani unajumlishwa kwa sababu chaji husukumwa kupitia kila kizuizi kimoja baada ya kingine.",
          "Katika sambamba kuna njia kadhaa. Mkondo hugawanyika kati yao na ukinzani wote hupungua. Njia mpya hurahisisha mtiririko wa chaji, kwa hiyo mzunguko sambamba huvuta mkondo zaidi kutoka kwenye umeme ule ule.",
          "Kanuni zote mbili zinatoka kwenye ukweli huo huo mbili. Chaji huhifadhiwa kwenye makutano. Nishati kwa kila kulombu huhifadhiwa kwenye mzunguko.",
          "Mwanafunzi anayeweza kuzitunga kanuni anaweza kuanza swali jipya ambalo hakuwahi kuliona. Mwanafunzi aliyekariri “mfululizo hujumlisha” hana kanuni ya kurejea. Mzunguko mchanganyiko unahitaji kanuni zote mbili kwa wakati mmoja.",
        ],
        keyTerms: ["mfululizo", "sambamba", "ukinzani"],
        question:
          "Vikinzanishi viwili vya 6 Ω viko mfululizo kwenye umeme wa volti 12. Mkondo ni upi?",
        choices: [
          c("1 A", true, "Ukinzani wote = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "Hii inatumia kikinzanishi kimoja cha 6 Ω badala ya 12 Ω zote."),
          c("0.5 A", false, "Hii inatumia 24 Ω, lakini ukinzani wa mfululizo unajumlishwa kuwa 12 Ω."),
          c("12 A", false, "Gawanya 12 V kwa 12 Ω; usiache volteji kama mkondo."),
        ],
        why: "Katika mfululizo ukinzani unajumlishwa; kisha tumia I = V ÷ R.",
        rule:
          "Katika mfululizo mkondo ni ule ule na ukinzani unajumlishwa; katika sambamba volteji ni ile ile na mikondo inajumlishwa.",
        quickGo: q(
          "Balbu mbili za 3 Ω ziko sambamba kwenye umeme wa volti 6. Mkondo wote kutoka kwenye umeme ni upi?",
          [
            c(
              "4 A",
              true,
              "Kila tawi huvuta 6 ÷ 3 = 2 A, kwa hiyo jumla ni 2 + 2 = 4 A.",
            ),
            c(
              "1 A",
              false,
              "Hii inatumia ukinzani wote wa 6 Ω, lakini ukinzani wa sambamba ni mdogo.",
            ),
            c("2 A", false, "Huu ni mkondo wa tawi moja, si mkondo wote."),
            c(
              "12 A",
              false,
              "Gawanya volteji ya kila tawi kwa ukinzani wake kabla ya kujumlisha.",
            ),
          ],
        ),
      },
    ],
    summary: [
      "Mkondo wa umeme ni kasi ya mtiririko wa chaji; chaji haitumiki kwenye mzunguko.",
      "Tofauti ya uwezo ni nishati kwa kila kulombu. Katika mfululizo hugawanywa, na katika sambamba kila tawi hupata umeme wote.",
      "V = I R inafanya kazi kwa kijenzi kwenye halijoto isiyobadilika; balbu ya nyuzi hupata joto na ukinzani wake hupanda.",
      "Mfululizo una njia moja na ukinzani unajumlishwa. Sambamba ina njia kadhaa, mkondo hugawanyika na ukinzani wote hupungua.",
    ],
  },

  "moles-calcs": {
    hook:
      "Huwezi kuhesabu chembe 6.02 × 10²³ moja kwa moja, lakini unaweza kupima uzito wa sampuli. Moli huunganisha vitendo hivi viwili: ni hesabu isiyobadilika ya chembe, na uzito wa moli moja kwa gramu ni sawa na uzito wa formula kwa uwiano wa dutu hiyo.",
    why:
      "Kila hesabu ya kemia hufuata njia hiyo hiyo: kwanza pata kiasi kwa moli, kisha tumia uwiano. Uzito, ujazo wa myeyusho na mlinganyo uliosawazishwa haviwezi kulinganishwa moja kwa moja. Moli huwapa kizio kimoja cha pamoja na huonyesha kitu kinachoitikia kinachoweka kikomo cha bidhaa.",
    sections: [
      {
        heading: "Moli ni hesabu inayoweza kupimwa",
        paragraphs: [
          "Moli ni kiasi cha dutu. Ina chembe 6.02 × 10²³. Namba hiyo ni kigezo cha Avogadro. Moli si uzito wala ujazo: ni hesabu.",
          "Uzito wa moli moja kwa gramu ni sawa na uzito wa formula kwa uwiano (relative formula mass). Moli moja ya kaboni-12 ina 12 g, moli moja ya maji ina karibu 18 g, na moli moja ya hidroksidi ya sodiamu ina 40 g. Kila sampuli ina idadi sawa ya vizio vya formula.",
          "Uzito wa formula kwa uwiano (relative formula mass), Mr, hupatikana kwa kujumlisha uzito wa kiatomiki kwa uwiano (relative atomic mass) wa kila atomu katika formula. Kwa NaOH, Mr = 23 + 16 + 1 = 40. Kwa CO₂, Mr = 12 + 2 × 16 = 44. Namba ndogo iliyo chini (subscript) ni ya atomu iliyo mbele yake. Kwa hiyo 2 katika CO₂ huongeza oksijeni mara mbili tu. Uzito wa moli (molar mass) M ni uzito wa moli moja kwa gramu, na kizio chake ni g/mol. Kiungo ni n = m ÷ M.",
        ],
        keyTerms: [
          "moli",
          "kigezo cha Avogadro",
          "uzito wa formula kwa uwiano (relative formula mass)",
          "uzito wa kiatomiki kwa uwiano (relative atomic mass)",
          "namba ndogo iliyo chini (subscript)",
          "uzito wa moli (molar mass)",
        ],
        question: "Uzito wa moli wa CO₂ ni upi? (C = 12, O = 16)",
        choices: [
          c(
            "44 g/mol",
            true,
            "Mr = 12 + 2 × 16 = 44. Uzito wa moli (molar mass) una namba hiyo hiyo, na kizio g/mol.",
          ),
          c(
            "12 g/mol",
            false,
            "12 ni sehemu ya kaboni tu. Jumlisha atomu mbili za oksijeni: 12 + 32 = 44.",
          ),
          c(
            "32 g/mol",
            false,
            "32 ni atomu mbili za oksijeni tu. Jumlisha kaboni: 12 + 32 = 44.",
          ),
          c(
            "28 g/mol",
            false,
            "28 ni uzito wa moli wa kaboni monoksidi, CO. Kaboni dioksidi ina oksijeni mbili: 44.",
          ),
        ],
        why: "Mr = 12 + 2 × 16 = 44. Uzito wa moli (molar mass) una namba hiyo hiyo, na kizio g/mol.",
        rule:
          "Moli moja ni chembe 6.02 × 10²³, na uzito wake kwa gramu ni sawa na uzito wa formula kwa uwiano; n = m ÷ M.",
        formula: {
          notation: "n = m ÷ M",
          meaning:
            "n ni kiasi kwa moli, m ni uzito kwa gramu, na M ni uzito wa moli (molar mass) kwa g/mol. Uzito wa formula kwa uwiano Mr hauna kizio; M ina kizio g/mol.",
          example:
            "NaOH: 8.0 g ÷ 40 g/mol = 0.20 mol. Ukaguzi: 0.20 mol × 40 g/mol = 8.0 g.",
        },
        quickGo: q("Kuna moli ngapi katika 10.0 g ya CaCO₃? (M = 100 g/mol)", [
          c("0.100 mol", true, "n = m ÷ M = 10.0 ÷ 100 = 0.100 mol."),
          c(
            "0.0100 mol",
            false,
            "Hii inagawanya kwa 1000 badala ya 100. n = 10.0 ÷ 100 = 0.100 mol.",
          ),
          c(
            "1.00 mol",
            false,
            "Moli moja ya CaCO₃ ina 100 g. 10.0 g ni sehemu ya kumi yake, 0.100 mol.",
          ),
          c(
            "10.0 mol",
            false,
            "Hii inachukulia gramu kama moli. Gawanya kwa uzito wa moli 100 g/mol: 0.100 mol.",
          ),
        ]),
      },
      {
        heading: "Fanya kazi kwa moli, kisha ubadilishe kurudi kwa kizio kinachoulizwa",
        paragraphs: [
          "Maswali mengi hutoa kiasi kimoja na kuuliza kingine. Badilisha kiasi kilichotolewa kuwa moli kwanza. Kisha tumia kiungo cha kemia. Kisha badilisha jibu kuwa kizio kinachoulizwa.",
          "Chukua 8.0 g ya hidroksidi ya sodiamu. Mr = 40, kwa hiyo uzito wake wa moli (molar mass) M = 40 g/mol. Kwa hiyo n = 8.0 ÷ 40 = 0.20 mol. Fanya njia ya kinyume: m = 0.20 × 40 = 8.0 g. Hatua ya kurudi ni ukaguzi.",
          "Swali la myeyusho (solution) hutoa mkusanyiko (concentration) na ujazo badala ya uzito. Mkusanyiko ni kiasi cha kiyeyushwa (solute) katika desimita ya ujazo moja ya myeyusho, kwa mol/dm³. Desimita ya ujazo moja ni 1000 cm³, kwa hiyo gawanya ujazo wa cm³ kwa 1000 kwanza. Kisha tumia n = c × V.",
        ],
        keyTerms: [
          "mkusanyiko (concentration)",
          "kiyeyushwa (solute)",
          "myeyusho (solution)",
          "desimita ya ujazo",
          "moli",
        ],
        question:
          "Kiasi cha moli katika 25.0 cm³ ya hidroksidi ya sodiamu ya 0.100 mol/dm³ ni kipi?",
        choices: [
          c(
            "0.00250 mol",
            true,
            "V = 25.0 ÷ 1000 = 0.0250 dm³. Kisha n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
          ),
          c(
            "2.50 mol",
            false,
            "Hii inatumia 25 dm³ badala ya 0.0250 dm³. Gawanya cm³ kwa 1000 kwanza. n = 0.00250 mol.",
          ),
          c(
            "0.250 mol",
            false,
            "Hii inagawanya kwa 100 badala ya 1000. 25.0 cm³ ni 0.0250 dm³, kwa hiyo n = 0.00250 mol.",
          ),
          c(
            "0.0250 mol",
            false,
            "0.0250 ni ujazo kwa dm³, si kiasi. Zidisha kwa 0.100 mol/dm³ kupata 0.00250 mol.",
          ),
        ],
        why:
          "V = 25.0 ÷ 1000 = 0.0250 dm³. Kisha n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
        rule:
          "Badilisha kiasi kilichotolewa kuwa moli kwanza, tumia kiungo cha kemia, kisha badilisha kuwa kizio kinachoulizwa.",
        formula: {
          notation: "n = c × V",
          meaning:
            "n ni kiasi kwa moli, c ni mkusanyiko (concentration) kwa mol/dm³, na V ni ujazo kwa dm³. Badilisha cm³ kuwa dm³ kwa kugawanya kwa 1000.",
          example:
            "25.0 cm³ = 0.0250 dm³. 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol.",
        },
        quickGo: q("Uzito wa 0.250 mol ya CaCO₃ ni upi? (M = 100 g/mol)", [
          c("25.0 g", true, "m = n × M = 0.250 × 100 = 25.0 g."),
          c(
            "0.00250 g",
            false,
            "Hii inagawanya kwa 100 badala ya kuzidisha. m = 0.250 × 100 = 25.0 g.",
          ),
          c("250 g", false, "Hii ni kubwa mara kumi. m = 0.250 × 100 = 25.0 g."),
          c("100 g", false, "100 g ni moli moja. 0.250 mol ni robo yake, 25.0 g."),
        ]),
      },
      {
        heading: "Mlinganyo uliosawazishwa hutoa uwiano wa moli",
        paragraphs: [
          "Vizidishi vya mlinganyo uliosawazishwa hutoa uwiano wa moli ambao chembe hutendeana. Katika 2H₂ + O₂ → 2H₂O, moli mbili za hidrojeni hutendeana na moli moja ya oksijeni kutoa moli mbili za maji.",
          "Vizidishi si uzito. Moli mbili za H₂ zina uzito wa karibu 4 g, na moli moja ya O₂ ina uzito wa karibu 32 g. Badilisha kila uzito kuwa moli kwanza.",
          "Kuchoma propana ni mfano kamili. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Chukua 4.4 g ya propana, na M = 44 g/mol. Kwa hiyo n = 4.4 ÷ 44 = 0.10 mol. Uwiano hutoa 0.40 mol ya maji. Uzito wake ni 0.40 × 18 = 7.2 g.",
        ],
        keyTerms: ["mlinganyo uliosawazishwa", "moli"],
        question:
          "Katika C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, ni moli ngapi za maji hutengenezwa kutoka moli 0.10 za propana?",
        choices: [
          c(
            "0.40 mol",
            true,
            "Uwiano wa moli ni propana 1 : maji 4. 0.10 mol × 4 = 0.40 mol ya maji.",
          ),
          c(
            "0.10 mol",
            false,
            "Hii ni kiasi cha propana. Mlinganyo hutoa maji 4 kwa kila propana 1, kwa hiyo ni 0.40 mol.",
          ),
          c(
            "0.30 mol",
            false,
            "Kizidishi cha maji ni 4, si 3. 0.10 × 4 = 0.40 mol.",
          ),
          c(
            "0.020 mol",
            false,
            "Hii inagawanya kwa uwiano badala ya kuzidisha. 0.10 × 4 = 0.40 mol.",
          ),
        ],
        why: "Uwiano wa moli ni propana 1 : maji 4. 0.10 mol × 4 = 0.40 mol ya maji.",
        rule:
          "Tumia vizidishi vya mlinganyo uliosawazishwa kama uwiano wa moli, kamwe si kama uwiano wa uzito.",
        formula: {
          notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          meaning:
            "Vizidishi hutoa uwiano wa moli: moli 1 ya propana : moli 5 za oksijeni : moli 3 za kaboni dioksidi : moli 4 za maji.",
          example:
            "4.4 g C₃H₈ ÷ 44 g/mol = 0.10 mol. 0.10 × 4 = 0.40 mol H₂O. 0.40 × 18 = 7.2 g.",
        },
        quickGo: q(
          "Ni uzito upi wa kaboni dioksidi hutengenezwa kutoka moli 0.30? (M = 44 g/mol)",
          [
            c("13.2 g", true, "m = n × M = 0.30 × 44 = 13.2 g."),
            c(
              "0.0068 g",
              false,
              "Hii inagawanya kwa 44 badala ya kuzidisha. m = 0.30 × 44 = 13.2 g.",
            ),
            c(
              "1.32 g",
              false,
              "Hii inazidisha kwa 4.4 badala ya 44. m = 0.30 × 44 = 13.2 g.",
            ),
            c(
              "44 g",
              false,
              "44 g ni moli moja. 0.30 mol ni chini ya moli moja, kwa hiyo uzito ni 13.2 g.",
            ),
          ],
        ),
      },
      {
        heading: "Kitu kinachokosa kwanza huisha kwanza",
        paragraphs: [
          "Vitu vinavyoitikia mara nyingi haviletwi kwa uwiano kamili. Kimoja huisha kwanza. Kitu hicho ni kitu kinachokosa kwanza (limiting reactant). Hufunga kikomo cha kiasi cha bidhaa. Kitu kingine kiko kwa ziada.",
          "Gawanya kiasi cha kila kiitikiaji kwa kizidishi chake. Kiasi kidogo zaidi cha mgawanyo kinaonyesha kitu kinachokosa kwanza. Kwa 2H₂ + O₂ → 2H₂O na 4.0 mol H₂ na 1.0 mol O₂, hidrojeni hutoa 4.0 ÷ 2 = 2.0 na oksijeni hutoa 1.0 ÷ 1 = 1.0. Oksijeni ina kiasi kidogo zaidi, kwa hiyo inaweka kikomo cha mmenyuko.",
          "Bidhaa ni 2.0 mol ya maji, na hubaki 2.0 mol ya hidrojeni. Baada ya kupata kitu kinachokosa kwanza, tumia kiasi chake pamoja na uwiano. Usitumie kiasi cha ziada kana kwamba vyote vimetendeana.",
        ],
        keyTerms: ["kitu kinachokosa kwanza (limiting reactant)", "kizidishi"],
        question:
          "Katika 2H₂ + O₂ → 2H₂O na 4.0 mol H₂ na 1.0 mol O₂, kitu kinachoitikia kinachokosa kwanza ni kipi?",
        choices: [
          c(
            "Oksijeni",
            true,
            "Gawanya kila kiasi kwa kizidishi chake: H₂ hutoa 4.0 ÷ 2 = 2.0, O₂ hutoa 1.0 ÷ 1 = 1.0. Kiasi kidogo zaidi ni cha oksijeni, kwa hiyo oksijeni inaweka kikomo.",
          ),
          c(
            "Hidrojeni",
            false,
            "Hidrojeni hutoa 4.0 ÷ 2 = 2.0 na oksijeni hutoa 1.0 ÷ 1 = 1.0. Oksijeni ina kiasi kidogo zaidi, kwa hiyo ndiyo inayokosa kwanza.",
          ),
          c(
            "Maji",
            false,
            "Maji ni bidhaa, si kitu kinachoitikia. Kitu kinachokosa kwanza ni oksijeni.",
          ),
          c(
            "Hakuna kinachokosa kwanza",
            false,
            "Kiasi haziko kwa uwiano 2:1. Oksijeni huisha kwanza, kwa hiyo ni kitu kinachokosa kwanza.",
          ),
        ],
        why:
          "Gawanya kila kiasi kwa kizidishi chake: H₂ hutoa 4.0 ÷ 2 = 2.0, O₂ hutoa 1.0 ÷ 1 = 1.0. Kiasi kidogo zaidi ni cha oksijeni, kwa hiyo inaweka kikomo cha mmenyuko.",
        rule:
          "Kitu kinachokosa kwanza kina kiasi kidogo zaidi cha moli zilizogawanywa kwa kizidishi, na ndicho huweka kikomo cha bidhaa.",
        formula: {
          notation: "kinachokosa kwanza = kidogo zaidi (moli ÷ kizidishi)",
          meaning:
            "Gawanya moli za kila kiitikiaji kwa kizidishi chake katika mlinganyo uliosawazishwa. Kiasi kidogo zaidi hutambua kitu kinachokosa kwanza (limiting reactant).",
          example:
            "H₂: 4.0 ÷ 2 = 2.0; O₂: 1.0 ÷ 1 = 1.0. Oksijeni ndiyo inayokosa kwanza.",
        },
        quickGo: q(
          "Ni moli ngapi za maji hutengenezwa kutoka 2.0 mol H₂ na 2.0 mol O₂?",
          [
            c(
              "2.0 mol",
              true,
              "H₂ hutoa 2.0 ÷ 2 = 1.0 na O₂ hutoa 2.0 ÷ 1 = 2.0. Hidrojeni ndiyo inayokosa kwanza. Uwiano hutoa 2.0 mol ya maji.",
            ),
            c(
              "4.0 mol",
              false,
              "Hii inadhani oksijeni yote inatendeana. Hidrojeni ndiyo inayokosa kwanza: 2.0 mol H₂ hutoa 2.0 mol H₂O.",
            ),
            c(
              "1.0 mol",
              false,
              "Hii inatumia hidrojeni moja kwa maji moja. Mlinganyo unahitaji H₂ mbili kwa O₂ moja, kutoa 2.0 mol ya maji.",
            ),
            c(
              "3.0 mol",
              false,
              "Hii inajumlisha viitikiaji badala ya kutumia kitu kinachokosa kwanza. 2.0 mol H₂ hutoa 2.0 mol ya maji.",
            ),
          ],
        ),
      },
      {
        heading: "Kagua kizio, ukubwa na hesabu ya kurudi",
        paragraphs: [
          "Ukaguzi tatu hukamata makosa mengi ya moli. Kwanza, kizio: gramu ÷ uzito wa moli (molar mass) hutoa moli, mkusanyiko (concentration) × ujazo kwa dm³ hutoa moli, na moli × uzito wa moli hutoa gramu. Pili, ukubwa: gramu chache za kiwanja kwa kawaida ni sehemu ya moli. Tatu, kurudi: zidisha jibu lako kurudi na uone kama thamani ya kuanzia inarudi.",
          "Weka ubadilishaji wa ujazo nje ya uwiano. Kubadilisha 25.0 cm³ kuwa 0.0250 dm³ ni hatua ya kipimo. Kutumia vizidishi ni hatua ya kemia.",
          "Zungusha mwishoni tu na toa kizio anachouliza swali. Jibu la mkusanyiko linahitaji mol/dm³, jibu la uzito linahitaji gramu, na jibu la kiasi linahitaji moli. Mwisho, jiulize kama jibu lina maana ya kikemikali: mmenyuko hauwezi kutoa bidhaa zaidi ya kile kitu kinachokosa kwanza (limiting reactant) kinaruhusu.",
        ],
        keyTerms: ["uzito wa moli (molar mass)", "mkusanyiko (concentration)", "kitu kinachokosa kwanza (limiting reactant)"],
        question:
          "Mwanafunzi huhesabu 0.0025 kama kiasi kwa moli lakini haandiki kizio. Kwa nini kizio kinahitajika?",
        choices: [
          c(
            "Bila kizio, namba inaweza kuwa uzito, ujazo au kiasi",
            true,
            "Kizio husema namba inapima nini. 0.0025 mol ni kiasi, ilhali 0.0025 g ni uzito na 0.0025 dm³ ni ujazo.",
          ),
          c(
            "Vizio havina umuhimu katika kemia",
            false,
            "Vizio vina umuhimu kwa sababu vinaonyesha kiasi kipi kilipimwa. Bila vizio, namba ina utata.",
          ),
          c(
            "Kizio hubadilisha namba",
            false,
            "Kizio hakibadilishi namba; kinaonyesha namba inapima nini.",
          ),
          c(
            "Kizio hubadilisha jibu kuwa uwiano",
            false,
            "Uwiano hauna kizio. Moli, gramu na dm³ ni vizio vya kiasi, uzito na ujazo.",
          ),
        ],
        why:
          "Kizio husema namba inapima nini. 0.0025 mol ni kiasi, ilhali 0.0025 g ni uzito na 0.0025 dm³ ni ujazo.",
        rule:
          "Kagua kizio, ukubwa na hesabu ya kurudi, na zungusha mwishoni tu.",
        quickGo: q("Ni hesabu ipi hutoa moli kutoka kwa uzito?", [
          c(
            "Gramu ÷ uzito wa moli",
            true,
            "n = m ÷ M. Gramu zilizogawanywa kwa gramu kwa moli huacha moli.",
          ),
          c(
            "Gramu × uzito wa moli",
            false,
            "Kuzidisha hutoa gramu za mraba kwa moli, si moli. Gawanya uzito kwa uzito wa moli.",
          ),
          c(
            "Moli × uzito wa moli",
            false,
            "Hii hutoa uzito kwa gramu. Kupata moli kutoka kwa uzito, gawanya kwa uzito wa moli.",
          ),
          c(
            "Mkusanyiko ÷ ujazo",
            false,
            "Hii hutoa mol/dm⁶, si moli. Moli = mkusanyiko × ujazo.",
          ),
        ]),
      },
    ],
    summary: [
      "Moli ni hesabu ya chembe 6.02 × 10²³, na uzito wa moli moja kwa gramu ni sawa na uzito wa formula kwa uwiano.",
      "Fanya kazi kwa moli kwanza: n = m ÷ M hubadilisha uzito, na n = c × V hubadilisha mkusanyiko na ujazo.",
      "Vizidishi vya mlinganyo uliosawazishwa hutoa uwiano wa moli, si uwiano wa uzito; onyesha kazi yako.",
      "Kitu kinachokosa kwanza kina kiasi kidogo zaidi cha moli zilizogawanywa kwa kizidishi, na huweka kikomo cha bidhaa.",
    ],
  },
};
