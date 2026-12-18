import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    hook:
      "Watu wawili wanasoma usemi ule ule: 2 + 3 × 4. Mmoja anapata 20, mwingine 14. Hakuna aliyekosea hesabu. Wanatofautiana kuhusu shughuli ipi inakuja kwanza, na usemi ulioandikwa hauna sauti ya kusuluhisha hilo.",
    why:
      "Mpangilio wa shughuli uliokubaliwa hufanya kila msomaji apate thamani ile ile. Kuzidisha huja kabla ya kujumlisha kwa sababu zao tayari ni kiasi kimoja. Mabano huruhusu swali kusema kiasi gani kinachomaanishwa. Kujua mpangilio na sababu yake hurahisisha kusoma, kufanya na kuandika usemi kwa usalama.",
    sections: [
      {
        heading: "Usemi lazima uwe na maana moja",
        paragraphs: [
          "Usemi wenye shughuli zaidi ya moja unahitaji usomaji mmoja uliokubaliwa. Mpangilio wa shughuli ndio makubaliano hayo. Bila hiyo, 2 + 3 × 4 inaweza kusomwa kutoka kushoto kwenda kulia kama 5 × 4 = 20, au kwa zao kwanza kama 2 + 12 = 14. Vikokotoo na lahajedwali hufuata mpangilio huo huo uliokubaliwa.",
          "Kuzidisha hushikilia kwa nguvu zaidi kwa sababu zao ni kiasi kimoja. Tatu mara nne ni kumi na mbili, iliyofanywa na makundi manne ya tatu. Mbili zilizo mbele huongezwa kwa kiasi hicho kizima mara moja. Kusoma kutoka kushoto kwenda kulia kunachukulia tatu kama kitu cha kujumlisha kabla ya kuzidisha, jambo linalobadilisha usemi.",
        ],
        keyTerms: ["mpangilio wa shughuli", "shughuli", "zao"],
        question: "Thamani ya 2 + 3 × 4 ni ipi?",
        choices: [
          c("14", true, "Zidisha kwanza: 3 × 4 = 12, kisha jumlisha 2 kupata 14."),
          c("20", false, "Hii inajumlisha 2 + 3 kwanza. Kuzidisha huja kabla ya kujumlisha, kwa hiyo 3 × 4 lazima ifanyike kwanza."),
          c("24", false, "Hii inazidisha namba zote. Ni 3 na 4 tu zinazozidishwa, kisha 2 inajumlishwa."),
          c("9", false, "Hii inajumlisha 2 + 3 kisha inajumlisha 4. Usemi una ishara ya kuzidisha."),
        ],
        why: "Zao 3 × 4 ni kiasi kimoja cha 12, na 2 inajumlishwa kwacho mara moja.",
        rule:
          "Usemi una thamani moja uliokubaliwa: fanya kuzidisha kabla ya kujumlisha kwa sababu zao ni kiasi kimoja.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning:
            "Kuzidisha hufanywa kwanza. Mabano yangalibadilisha sehemu ipi inachukuliwa kama kiasi kimoja.",
          example:
            "Kwa 4 + 3 × 5, zidisha 3 × 5 = 15 kisha jumlisha 4 kupata 19. Ukiwa na mabano, (4 + 3) × 5 = 35.",
        },
        quickGo: q("5 + 2 × 6 ni nini?", [
          c("17", true, "Zidisha 2 × 6 = 12 kwanza, kisha jumlisha 5 kupata 17."),
          c("42", false, "Hii inajumlisha 5 + 2 = 7 kwanza kisha inazidisha kwa 6. Kuzidisha lazima kuje kwanza."),
          c("30", false, "Hii inazidisha 5 × 6 na kupuuza 2. Zao ni 2 × 6 = 12, kisha jumlisha 5."),
          c("12", false, "Hii inafanya 2 × 6 lakini inasahau kujumlisha 5."),
        ]),
      },
      {
        heading: "Mabano, kisha vipeo, kisha kuzidisha na kugawanya",
        paragraphs: [
          "Mpangilio ni huu: mabano kwanza, kisha vipeo (pia huitwa namba kipeo), kisha kuzidisha na kugawanya, kisha kujumlisha na kutoa. Fanya kazi ndani ya mabano ya ndani kabisa kwanza. Kuzidisha na kugawanya vina kiwango kimoja, kwa hiyo vikiwa vyote, fanya kutoka kushoto kwenda kulia. Kujumlisha na kutoa pia vina kiwango kimoja na hufanywa kutoka kushoto kwenda kulia.",
          "Kipeo ni njia fupi ya kuandika kuzidisha kwa kurudia. Katika 2³, msingi ni 2 na namba kipeo 3 inamaanisha 2 × 2 × 2 = 8. Fanya kipeo kabla ya kuzidisha matokeo kwa kitu kilicho karibu nacho. Kugawanya na kuzidisha vina kiwango kimoja, kwa hiyo 12 ÷ 3 × 2 = 4 × 2 = 8, si 2; kugawanya kunahusika tu na namba iliyo mara moja baada yake.",
        ],
        keyTerms: ["mabano", "kipeo", "msingi", "namba kipeo"],
        question: "3 + 2³ × 2 ni nini?",
        choices: [
          c("19", true, "Kipeo 2³ = 8. Kisha 8 × 2 = 16, na 3 + 16 = 19."),
          c("22", false, "Hii inajumlisha 3 + 8 = 11 kwanza kisha inazidisha mara mbili. Kuzidisha huja kabla ya kujumlisha."),
          c("16", false, "Hii inafanya 2³ × 2 = 16 lakini inaacha 3."),
          c("11", false, "Hii inafanya 3 + 2³ = 11 lakini haizidishi kwa 2 mwishoni."),
        ],
        why: "Fanya kipeo kwanza, kisha kuzidisha, kisha kujumlisha.",
        rule:
          "Pitia mabano, vipeo, kuzidisha na kugawanya, kisha kujumlisha na kutoa, ukitumia kutoka kushoto kwenda kulia tu kwa shughuli za kiwango kimoja.",
        formula: {
          notation:
            "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning:
            "Kipeo hufanywa kabla ya kuzidisha, na mabano kabla ya kugawanya. Shughuli za kiwango kimoja hufanywa kutoka kushoto kwenda kulia.",
          example: "Katika 36 ÷ (2 + 4) × 3, mabano yanatoa 6. Kisha 36 ÷ 6 = 6 na 6 × 3 = 18.",
        },
        quickGo: q("Fanya 20 ÷ 5 × 2.", [
          c("8", true, "Kugawanya na kuzidisha vina kiwango kimoja, kwa hiyo fanya kutoka kushoto kwenda kulia: 20 ÷ 5 = 4, kisha 4 × 2 = 8."),
          c("2", false, "Hii inazidisha 5 × 2 kwanza. Kugawanya na kuzidisha vina kiwango kimoja, kwa hiyo gawanya kwanza kutoka kushoto."),
          c("4", false, "Hii inagawanya 20 kwa 5 kisha inasimama. Usemi bado una × 2 ya kufanya."),
          c("40", false, "Hii inazidisha kwa 2 kabla ya kugawanya kwa 5. Kutoka kushoto kwenda kulia, kugawanya huja kwanza."),
        ]),
      },
      {
        heading: "Unaweza kuongeza mabano, si kuyatii tu",
        paragraphs: [
          "Mabano yanaweza kuongezwa kusema sehemu ipi ya usemi ni kiasi kimoja. Namba zile zile zinaweza kutoa thamani tofauti kwa makundi tofauti: 3 + 4 × 5 = 23, ilhali (3 + 4) × 5 = 35. Mabano ni chombo cha kueleza kundi unalomaanisha, si kanuni ya kuitii tu.",
          "Ili kuchagua mahali mabano yake, fanya kazi nyuma kutoka thamani unayolenga. Katika 8 + 2 × 5, thamani bila mabano ni 18. Ili kufikia 50, kujumlisha lazima kuwekwe kwenye mabano kwanza: (8 + 2) × 5. Baada ya kuandika mabano, kuingiza namba tena hukagua kwamba thamani ni ile uliyoitaka.",
        ],
        keyTerms: ["mabano", "kuingiza namba", "fanya kazi nyuma"],
        question: "Mabano yapi yanafanya 3 + 4 × 5 kuwa 35?",
        choices: [
          c("(3 + 4) × 5", true, "Mabano hufanya 7, na 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "Hii inaweka mabano kwenye kuzidisha, ambako tayari hufanyika kwanza, kwa hiyo thamani inabaki 23."),
          c("(3 + 4 × 5)", false, "Kuweka mabano kwenye usemi wote hakuongezi kundi jipya. Kuzidisha bado huja kwanza na thamani ni 23."),
          c("Hakuna mabano yanayohitajika", false, "Bila mabano, 4 × 5 huja kwanza na thamani ni 23, si 35."),
        ],
        why: "Kuweka 3 + 4 pamoja kwanza hufanya 7, na kuzidisha kwa 5 kunatoa lengo 35.",
        rule:
          "Mabano hueleza sehemu ipi ya usemi ni kiasi kimoja, na kufanya kazi nyuma kutoka lengo huonyesha yanapaswa kuwa wapi.",
        formula: {
          notation:
            "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning:
            "Kusogeza mabano hubadilisha kundi bila kubadilisha namba. Sehemu iliyo kwenye mabano hufanywa kwanza.",
          example:
            "Namba 6, 2 na 3 hutoa 12 bila mabano na 24 yenye mabano kuzunguka kujumlisha. Namba hazikubadilika; kundi lilibadilika.",
        },
        quickGo: q("Weka mabano ili 8 + 2 × 5 iwe sawa na 50.", [
          c("(8 + 2) × 5", true, "Mabano hufanya 10, na 10 × 5 = 50."),
          c("8 + (2 × 5)", false, "Hii inaweka mabano kwenye kuzidisha, ambako tayari huja kwanza. Thamani inabaki 18."),
          c("(8 + 2 × 5)", false, "Kuweka mabano kwenye usemi wote hakubadilishi kitu. Kuzidisha bado huja kwanza, ikitoa 18."),
          c("Hakuna mabano yanayohitajika", false, "Bila mabano thamani ni 8 + 10 = 18, si 50."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza kwa nini kuzidisha huja kabla ya kujumlisha?",
      "Unaweza kufuata mabano, vipeo, kuzidisha na kugawanya, kisha kujumlisha na kutoa?",
      "Unaweza kufanya kazi kutoka kushoto kwenda kulia ndani ya kiwango kimoja?",
      "Unaweza kuongeza mabano kufikia thamani inayotakiwa na kukagua jibu?",
    ],
  },

  "indices-intro": {
    hook:
      "Karatasi ina unene wa takriban 0.1 mm. Kunja katikati mara kumi. Rundo lingekuwa na tabaka 10 × 2 = 20, au mengi zaidi?",
    why:
      "Kipeo ni njia fupi ya kuandika kuzidisha kwa kurudia, si shughuli mpya. Kanuni za vipeo hufuata kutoka kuhesabu nakala za msingi ule ule, na zinategemea pia vipeo vya sifuri, hasi na sehemu.",
    sections: [
      {
        heading: "Kipeo huhesabu nakala. Hakizidishi.",
        paragraphs: [
          "Alama aⁿ inamaanisha nakala n za a zilizozidishwa pamoja. Katika a⁵ = a × a × a × a × a, a ni msingi, namba inayozidishwa, na 5 ni kipeo, pia huitwa namba kipeo. Kipeo huhesabu nakala; si kizidishi, kwa hiyo 3⁴ = 3 × 3 × 3 × 3 = 81, si 3 × 4 = 12.",
          "Vipeo hukua haraka: 2¹⁰ = 1024, si 20, na kuzidisha kipeo kwa mbili hupiga thamani mraba. Alama hii inaonekana katika vipimo kama 5² = 25 cm² kwa eneo na 5³ = 125 cm³ kwa ujazo. Katika aljebra, x · x · x = x³. Kizidishi ni namba inayozidisha sehemu ya herufi, kwa hiyo 2x³ inamaanisha 2 × x³, ilhali (2x)³ = 8x³ kwa sababu mabano yanajumuisha 2 katika kipeo.",
        ],
        keyTerms: ["msingi", "kipeo", "kizidishi"],
        question: "3⁴ ni nini?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. Kipeo huhesabu nakala nne za msingi 3."),
          c("12", false, "Hii inazidisha msingi kwa kipeo: 3 × 4. Kipeo huhesabu nakala, kwa hiyo jibu ni 81."),
          c("64", false, "64 ni 4³, si 3⁴. Msingi ni 3 na kipeo ni 4."),
          c("27", false, "27 ni 3³, nakala moja pungufu ya 3. 3⁴ inahitaji nakala nne, ikitoa 81."),
        ],
        why: "3⁴ inamaanisha nakala nne za 3 zilizozidishwa, na 3 × 3 × 3 × 3 = 81.",
        rule:
          "Kipeo huhesabu ni nakala ngapi za msingi zinazozidishwa pamoja, si kile msingi unazidishwa nacho.",
        formula: {
          notation: "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² na 5³ = 125 cm³",
          meaning:
            "Namba iliyoinuliwa huhesabu nakala za msingi. Kizidishi kilicho nje ya kipeo huzidisha kipeo; mabano huweka kizidishi ndani ya kipeo.",
          example:
            "Kwa x = 2, 2x³ = 2 × 8 = 16, ilhali (2x)³ = 4³ = 64. Mabano hubadilisha namba ipi inapigwa kubuni.",
        },
        quickGo: q("2⁵ ni nini?", [
          c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, nakala tano za 2 zilizozidishwa."),
          c("10", false, "Hii inazidisha 2 kwa 5. Kipeo huhesabu nakala tano za 2, ikitoa 32."),
          c("25", false, "25 ni 5², si 2⁵. Msingi ni 2 na unazidishwa mara tano."),
          c("64", false, "64 ni 2⁶, nakala sita za 2. 2⁵ ina nakala tano, ikitoa 32."),
        ]),
      },
      {
        heading: "Kuzidisha huongeza hesabu. Kugawanya hutoa.",
        paragraphs: [
          "Kuandika a² × a³ kama (a × a)(a × a × a) kunaonyesha nakala tano za a, kwa hiyo a² × a³ = a⁵. Kanuni hii ya vipeo kwa kuzidisha huongeza vipeo na hufanya kazi tu kwa vipeo vya msingi sawa: 2³ × 2² = 2⁵, lakini 2³ × 3² haiwezi kuwa kipeo kimoja kwa sababu nakala ni za namba tofauti.",
          "Kugawanya huondoa nakala: a⁵ ÷ a² = a³, kwa hiyo aᵐ ÷ aⁿ = aᵐ⁻ⁿ kwa msingi usio sifuri. Kila kizidishi hushughulikiwa kando na vipeo: 3a² × 4a³ = 12a⁵ na 8x⁵ ÷ 2x² = 4x³. Kipeo cha kipeo ni kanuni nyingine: (a²)³ inamaanisha makundi matatu ya nakala mbili, kwa hiyo (aᵐ)ⁿ = aᵐⁿ.",
        ],
        keyTerms: ["msingi sawa", "kipeo", "kizidishi"],
        question: "a² × a³ ni nini?",
        choices: [
          c("a⁵", true, "Kuzidisha vipeo vya msingi sawa huongeza vipeo: 2 + 3 = 5."),
          c("a⁶", false, "Hii inazidisha vipeo. Hiyo ni kanuni ya kipeo cha kipeo, si ya kuzidisha."),
          c("a¹", false, "Hii inatoa vipeo, ambayo ni kanuni ya kugawanya, si ya kuzidisha."),
          c("2a⁵", false, "Hakuna kizidishi katika zao. a² × a³ ni a⁵ tu."),
        ],
        why: "Andika nakala: nakala mbili zikifuatiwa na tatu hufanya nakala tano, kwa hiyo vipeo vinaongezwa.",
        rule:
          "Zidisha vipeo vya msingi sawa kwa kuongeza vipeo, gawanya kwa kutoa vipeo, na inua kipeo kwa kipeo kwa kuzidisha vipeo.",
        formula: {
          notation:
            "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning:
            "Kuzidisha huunganisha makundi ya nakala, kwa hiyo hesabu zinaongezwa. Kugawanya huondoa nakala, kwa hiyo hesabu zinatoa. Kipeo cha kipeo hufanya makundi mengi, kwa hiyo hesabu zinazidishwa.",
          example:
            "Kwa a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, si 2⁶ = 64. Kuingiza namba kunaonyesha kwamba kuongeza vipeo ni sahihi kwa kuzidisha.",
        },
        quickGo: q("Rahisisha 5⁴ × 5³ kama kipeo kimoja.", [
          c("5⁷", true, "Msingi 5 ni ule ule, kwa hiyo jumlisha vipeo: 4 + 3 = 7."),
          c("5¹²", false, "Hii inazidisha vipeo. Kuzidisha huongeza hesabu za nakala, ikitoa 5⁷."),
          c("5¹", false, "Hii inatoa vipeo, kanuni ya kugawanya. Kuzidisha kunatoa 5⁷."),
          c("10⁷", false, "Msingi unabaki 5 unapozidisha vipeo vya 5. Kipeo tu hubadilika."),
        ]),
      },
      {
        heading: "Vipeo vya sifuri na hasi vinaendeleza mfumo.",
        paragraphs: [
          "Kwa msingi wowote usio sifuri, a⁰ = 1. Gawanya aⁿ kwa aⁿ: kanuni ya kugawanya inatoa a⁰, ilhali thamani ni namba ile ile iliyogawanywa yenyewe, ambayo ni 1. Kwa mfano 5³ ÷ 5³ = 125 ÷ 125 = 1, kwa hiyo 5⁰ = 1. Sifuri kwa kipeo sifuri haijafafanuliwa, kwa sababu kugawanya kwa sifuri hakuna maana.",
          "Kipeo hasi kinamaanisha kigeuzi: a⁻ⁿ = 1/aⁿ kwa msingi usio sifuri. Kanuni ya kugawanya inatoa 2² ÷ 2⁵ = 2⁻³, na mgawanyo huo huo ni 4 ÷ 32 = 1/8, kwa hiyo 2⁻³ = 1/8. Vipeo vinavyoshuka 32, 16, 8, 4, 2, 1, 1/2, 1/4 vinaonyesha kila muhula ni nusu ya uliotangulia. Kipeo hasi husogeza kipeo chini ya mstari wa sehemu; hakifanyi thamani kuwa hasi.",
        ],
        keyTerms: ["haijafafanuliwa", "kigeuzi", "msingi"],
        question: "2⁻³ ni nini?",
        choices: [
          c("1/8", true, "Kipeo hasi kinamaanisha kigeuzi: 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "Kipeo hasi kinaonyesha kugawanya, si ishara hasi. 2⁻³ = 1/8."),
          c("−6", false, "Hii inazidisha 2 kwa −3. Kipeo hasi kinamaanisha kigeuzi, kwa hiyo jibu ni 1/8."),
          c("6", false, "Hii inazidisha 2 kwa 3 na kupuuza kipeo hasi. 2⁻³ = 1/8."),
        ],
        why: "Kipeo hasi kinamaanisha 1 juu ya kipeo chanya: 1/2³ = 1/8.",
        rule:
          "Kwa msingi wowote usio sifuri, a⁰ = 1 na a⁻ⁿ = 1/aⁿ, kwa hiyo kipeo hasi kinamaanisha kigeuzi badala ya thamani hasi.",
        formula: {
          notation:
            "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning:
            "Kugawanya vipeo sawa kunatoa kipeo sifuri, ambacho lazima kiwe 1. Kuendelea kutoa chini ya sifuri kunatoa kipeo hasi, kinachomaanisha kigeuzi.",
          example:
            "Vipeo vya 2 vinashuka: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Kila hatua inagawanya kwa 2, kwa hiyo 2⁻¹ = 1/2 na 2⁻² = 1/4; thamani zinabaki chanya.",
        },
        quickGo: q("4⁻² ni nini?", [
          c("1/16", true, "4⁻² = 1/4² = 1/16. Kipeo hasi kinachukua kigeuzi cha mraba."),
          c("−16", false, "Kipeo ni hasi, lakini thamani ni chanya: 1/4² = 1/16."),
          c("−8", false, "Hii inazidisha 4 kwa −2. Kipeo hasi kinamaanisha kigeuzi, si kuzidisha."),
          c("1/8", false, "8 ni 2³, si 4². 4² = 16, kwa hiyo 4⁻² = 1/16."),
        ]),
      },
      {
        heading: "Kipeo cha sehemu ni mzizi. Mitego miwili inabaki.",
        paragraphs: [
          "Kipeo cha sehemu kinamaanisha mzizi. Ikiwa a¹⁄² × a¹⁄² = a¹, basi a¹⁄² ikizidishwa yenyewe inatoa a, kwa hiyo a¹⁄² = √a kwa a ≥ 0. Kwa jumla aᵐ⁄ⁿ = (ⁿ√a)ᵐ: asili ya kipeo cha sehemu hutoa mzizi na kiasi hutoa kipeo. Kwa mfano 16³⁄⁴ = (⁴√16)³ = 2³ = 8 na 27²⁄³ = (³√27)² = 3² = 9. Kipeo cha sehemu hakimaanishi kuzidisha kwa sehemu.",
          "Mitego miwili inabaki. Kwanza, kipeo kinamilikiwa na msingi wake tu: 2x³ inamaanisha 2 × x³, ilhali (2x)³ = 8x³. Pili, usitumie kanuni ya kuzidisha kwenye kujumlisha: a² × a³ = a⁵, lakini a² + a³ si a⁵. Kuingiza namba ni kuweka namba ndogo mahali pa herufi na kufanya pande zote mbili; kanuni inayoshindikana kwa a = 2 si kanuni.",
        ],
        keyTerms: ["mzizi", "kipeo cha sehemu", "kipeo", "msingi", "kuingiza namba"],
        question: "16¹⁄² ni nini?",
        choices: [
          c("4", true, "Kipeo cha nusu kinamaanisha mzizi wa mraba, na √16 = 4 kwa sababu 4 × 4 = 16."),
          c("8", false, "Hii inagawanya 16 kwa nusu. Kipeo cha nusu kinamaanisha mzizi wa mraba, si nusu ya namba."),
          c("256", false, "Hii inapiga 16 mraba. Kuinua kwa kipeo 2 ni tofauti na kipeo 1/2; √16 = 4."),
          c("32", false, "Hii inazidisha 16 mara mbili. Kipeo 1/2 kinauliza mzizi wa mraba, ambao ni 4."),
        ],
        why: "Kipeo 1/2 kinamaanisha mzizi wa mraba, na 4 × 4 = 16, kwa hiyo 16¹⁄² = 4.",
        rule:
          "Kipeo cha sehemu huchukua mzizi (asili) na kipeo (kiasi), na kuingiza namba ndogo hukagua dai lolote la vipeo.",
        formula: {
          notation:
            "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning:
            "Asili ya kipeo cha sehemu hueleza mzizi upi wa kuchukua, na kiasi hueleza kipeo kipi cha kutumia. Kuchukua mzizi kwanza kunabakiza namba ndogo.",
          example:
            "16³⁄⁴ ni 8, si 16 × 3/4 = 12. Chukua mzizi wa nne wa 16 kupata 2, kisha piga 2 kubuni kupata 8.",
        },
        quickGo: q("81¹⁄² ni nini?", [
          c("9", true, "Kipeo cha nusu kinamaanisha mzizi wa mraba, na 9 × 9 = 81, kwa hiyo 81¹⁄² = 9."),
          c("40.5", false, "Hii inagawanya 81 kwa nusu. Kipeo cha sehemu kinamaanisha mzizi, si kuzidisha kwa sehemu."),
          c("162", false, "Hii inazidisha 81 mara mbili. Kipeo 1/2 kinauliza mzizi wa mraba, ambao ni 9."),
          c("6,561", false, "Hii inapiga 81 mraba. Kipeo 1/2 kinachukua mzizi wa mraba, ikitoa 9."),
        ]),
      },
    ],
    summary: [
      "Unaweza kueleza kipeo kama hesabu ya vigawo vinavyojirudia na kukokotoa kipeo?",
      "Unaweza kutumia kanuni za kuzidisha, kugawanya na kipeo cha kipeo kwa msingi sawa na kusema kwa nini zinafanya kazi?",
      "Unaweza kueleza kwa nini a⁰ = 1 na kwa nini kipeo hasi hutoa kigeuzi?",
      "Unaweza kukokotoa kipeo cha sehemu kama mzizi na kipeo?",
      "Unaweza kuona kipeo kilichowekwa vibaya au kanuni iliyotumika kwenye shughuli isiyo sahihi na kukagua kwa kuingiza namba?",
    ],
  },
};
