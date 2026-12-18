import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SWAHILI_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    hook:
      "Teksi hutoza £3 kuanza na £2 kwa kila kilomita. Nauli ya kilomita d ni 3 + 2d. Namba 3 inakuambia nini kuhusu grafu, na namba 2 inakuambia nini?",
    why:
      "Mlinganyo wa mstari ulionyooka y = mx + c hurekodi ukweli miwili: m ni mteremko, yaani kiwango cha mabadiliko kisichobadilika, na c ni kikato cha y, yaani thamani ya kuanzia. Kuwatenganisha hawa wawili hueleza kwa nini mstari hupanda au hushuka, unavuka shoka wapi, na mistari miwili inakutana wapi.",
    sections: [
      {
        heading: "Mteremko ni kiwango, si mwinamo unaokadiriwa kwa macho",
        paragraphs: [
          "Mteremko hupima jinsi mstari unavyopanda: ni mabadiliko ya y yaliyogawanywa kwa mabadiliko ya x, pia huitwa kupanda juu ya kwenda mbele. Kwa pointi (2, 5) na (6, 13), mabadiliko ya y ni 13 − 5 = 8 na mabadiliko ya x ni 6 − 2 = 4, kwa hiyo mteremko ni 8 ÷ 4 = 2. Mstari hupanda vitengo viwili kwa kila kitengo kimoja kulia.",
          "Toa kwa mpangilio ule ule kwenye tofauti zote mbili, vinginevyo ishara inabadilika. Mstari unaoshuka kutoka kushoto kwenda kulia una mteremko hasi, mstari uliolala una mteremko wa sifuri, na mstari wa wima una mwendo wa mlalo wa sifuri, kwa hiyo mteremko wake haujafafanuliwa na hauwezi kuandikwa kama y = mx + c. Mteremko ni kiwango cha mabadiliko, kwa hiyo vipimo vyake vinatoka kwenye shoka: mita kwa sekunde kwenye grafu ya umbali-muda, au pauni kwa kipengele kwenye grafu ya gharama.",
        ],
        keyTerms: ["mteremko", "kiwango cha mabadiliko", "kupanda juu ya kwenda mbele"],
        question: "Tafuta mteremko wa mstari unaopitia (2, 5) na (6, 13).",
        choices: [
          c("2", true, "Mabadiliko ya y ni 13 − 5 = 8 na mabadiliko ya x ni 6 − 2 = 4, kwa hiyo mteremko ni 8 ÷ 4 = 2."),
          c("1/2", false, "Hii inagawanya kwenda mbele kwa kupanda, 4 ÷ 8. Mteremko ni mabadiliko ya y ÷ mabadiliko ya x = 8 ÷ 4 = 2."),
          c("4", false, "4 ni mabadiliko ya x. Mteremko hugawanya mabadiliko ya y, 8, kwa mabadiliko ya x, 4, na kutoa 2."),
          c("8", false, "8 ni mabadiliko ya y peke yake. Yagawanye kwa mabadiliko ya x, 4, ili kupata mteremko 2."),
        ],
        why: "Toa kwa mpangilio ule ule: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule: "Mteremko wa mstari ni mabadiliko ya y yaliyogawanywa kwa mabadiliko ya x, kwa hiyo hupima kiwango cha mabadiliko na hubeba vipimo vya shoka.",
        formula: {
          notation:
            "(2, 5) → (6, 13)\nmabadiliko ya y: 13 − 5 = 8\nmabadiliko ya x: 6 − 2 = 4\nmteremko = 8 ÷ 4 = 2",
          meaning:
            "Mteremko hukuambia ni kiasi gani y hubadilika kwa kila kitengo kimoja cha x. Mteremko chanya hupanda, hasi hushuka, na mstari wa mlalo una mteremko wa sifuri.",
          example:
            "Kati ya (2, 5) na (6, 13) mstari hupanda 8 wakati ukisogea 4 kulia, kwa hiyo hupanda 2 kwa kila 1 kulia. Kubadilisha mpangilio wa kutoa zote mbili hutoa (−8) ÷ (−4) = 2, jibu lile lile.",
        },
        quickGo: q("Tafuta mteremko wa mstari unaopitia (2, 1) na (5, 10).", [
          c("3", true, "Mabadiliko ya y ni 10 − 1 = 9 na mabadiliko ya x ni 5 − 2 = 3, kwa hiyo mteremko ni 9 ÷ 3 = 3."),
          c("1/3", false, "Hii inagawanya kwenda mbele kwa kupanda, 3 ÷ 9. Mteremko ni mabadiliko ya y ÷ mabadiliko ya x = 9 ÷ 3 = 3."),
          c("9", false, "9 ni mabadiliko ya y peke yake. Yagawanye kwa mabadiliko ya x, 3, ili kupata mteremko 3."),
          c("6", false, "Hii inatoa ratibu kwa njia nyingine. Tumia mpangilio ule ule: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ]),
      },
      {
        heading: "Kikato husema mstari unaanza wapi, si unavuka shoka lingine wapi",
        paragraphs: [
          "Kuweka x = 0 kwenye y = mx + c hutoa y = c, kwa hiyo mstari huvuka shoka la wima kwenye (0, c). Kwa y = 3x − 4, kikato cha y ni −4. Kikato cha x ni mahali y = 0: kutatua 3x − 4 = 0 hutoa x = 4/3, pointi tofauti. Kuita mikato yote miwili c huchanganya maswali mawili tofauti.",
          "Hapa m ni mteremko, namba iliyo mbele ya x: kuongeza 1 kwa x hubadilisha y kwa m. m chanya hupanda, m hasi hushuka. Kubadilisha c husogeza mstari wote juu au chini bila kubadilisha ukali wake, kwa hiyo mistari yenye mteremko sawa na mikato tofauti ni sambamba; kama m na c zote zinalingana, mistari hukutana kabisa. Mstari wa mlalo una mlinganyo y = c wenye mteremko wa sifuri, wakati mstari wa wima x = a una mteremko usiofafanuliwa.",
        ],
        keyTerms: ["kikato cha y", "kikato cha x", "mteremko", "sambamba"],
        question: "Kwa y = 3x − 4, mteremko na kikato cha y ni vipi?",
        choices: [
          c("Mteremko 3, kikato cha y −4", true, "Kwenye y = mx + c, kizidishi cha x ni mteremko 3 na namba isiyobadilika ni kikato cha y −4."),
          c("Mteremko −4, kikato cha y 3", false, "Hizi zimebadilishwa. Kizidishi cha x ni mteremko, 3, na namba isiyobadilika ni kikato cha y, −4."),
          c("Mteremko 3, kikato cha y 4", false, "Namba isiyobadilika ni −4, ikiwa na alama ya kutoa, kwa hiyo kikato cha y ni −4."),
          c("Mteremko −3, kikato cha y −4", false, "Kizidishi cha x ni +3, kwa hiyo mstari hupanda kwa mteremko 3, si −3."),
        ],
        why: "Linganisha na y = mx + c: m = 3 ni mteremko na c = −4 ni kikato cha y.",
        rule: "Kwenye y = mx + c, m ni mteremko na c ni kikato cha y, thamani ya y wakati x = 0.",
        formula: {
          notation:
            "y = mx + c\ny = 3x − 4\nm = 3 (mteremko); c = −4 → huvuka shoka la wima kwenye (0, −4)\nkikato cha x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          meaning:
            "Kikato cha y ni thamani wakati x = 0 na hakisikika kutoka c. Kikato cha x hupatikana kwa kujitenga kwa kuweka y = 0 na kutatua.",
          example:
            "Kwa y = 3x − 4, x = 0 hutoa −4. Kuweka y = 0 hutoa 3x − 4 = 0, kwa hiyo x = 4/3. Mikato miwili ni namba tofauti kwenye shoka tofauti.",
        },
        quickGo: q("Taja mteremko na kikato cha y cha y = −4x + 7.", [
          c("Mteremko −4, kikato cha y 7", true, "Kizidishi cha x ni −4 na namba isiyobadilika ni 7, kwa hiyo mteremko ni −4 na kikato cha y ni 7."),
          c("Mteremko 4, kikato cha y 7", false, "Ishara ni ya mteremko. Kizidishi cha x ni −4, kwa hiyo mstari hushuka kwa mteremko −4."),
          c("Mteremko 7, kikato cha y −4", false, "Hizi zimebadilishwa. Mteremko ni namba inayozidisha x, −4, na kikato cha y ni 7."),
          c("Mteremko −4, kikato cha y −7", false, "Namba isiyobadilika ni +7, si −7, kwa hiyo kikato cha y ni 7."),
        ]),
      },
      {
        heading: "Pointi mbili huweka mstari, na pointi moja pamoja na mteremko pia",
        paragraphs: [
          "Kupata mlinganyo kutoka pointi mbili, tafuta mteremko kwanza kisha weka pointi moja kwenye y = mx + c. Kwa (1, 3) na (4, 9), mteremko ni (9 − 3) ÷ (4 − 1) = 2. Kuweka x = 1 na y = 3 hutoa 3 = 2 + c, kwa hiyo c = 1 na mlinganyo ni y = 2x + 1. Kukagua (4, 9) hutoa 2 × 4 + 1 = 9.",
          "Ukiwa na pointi moja na mteremko, kikato cha y peke yake hakijulikani: mstari wenye mteremko −3 unaopitia (2, 7) hukidhi 7 = −3 × 2 + c, kwa hiyo c = 13 na y = −3x + 13. Mistari sambamba hushirikiana mteremko. Miteremko ya mistari ya kona ya mraba (perpendicular) huzidiana kupata −1, kwa hiyo mstari wa kona ya mraba kwa y = 2x + 1 una mteremko −1/2: kinyume (reciprocal) hubadilisha pembe na ishara ya kutoa hubadilisha kupanda kuwa kushuka.",
        ],
        keyTerms: ["mteremko", "kikato cha y", "mstari wa kona ya mraba", "kinyume"],
        question: "Tafuta mlinganyo wa mstari ulionyooka unaopitia (1, 3) na (4, 9).",
        choices: [
          c("y = 2x + 1", true, "Mteremko ni (9 − 3) ÷ (4 − 1) = 2. Kwa kutumia (1, 3): 3 = 2 + c hutoa c = 1, kwa hiyo y = 2x + 1."),
          c("y = 2x + 3", false, "Hii inatumia ratibu ya y 3 kama kikato. Kuweka (1, 3) hutoa 3 = 2(1) + c, kwa hiyo c = 1."),
          c("y = 3x + 1", false, "Mteremko ni 6 ÷ 3 = 2, si 3. Mabadiliko ya y ni 6 na mabadiliko ya x ni 3."),
          c("y = 2x − 1", false, "Kuweka (1, 3) hutoa 3 = 2 + c, kwa hiyo c = +1, ikitoa y = 2x + 1."),
        ],
        why: "Mteremko ni (9 − 3) ÷ (4 − 1) = 2, na kuweka (1, 3) hutoa c = 1.",
        rule: "Kupata mlinganyo wa mstari kutoka pointi mbili, tafuta mteremko kwanza kisha weka pointi moja kwenye y = mx + c ili kupata c.",
        formula: {
          notation:
            "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; kagua (4, 9): 2(4) + 1 = 9\nmteremko wa kona ya mraba: 2 × (−1/2) = −1",
          meaning:
            "Mteremko huweka ukali, na pointi moja huweka kikato. Mteremko wa mstari wa kona ya mraba ni kinyume hasi cha mteremko wa awali.",
          example:
            "Kupitia (1, 3) na (4, 9) mstari hupanda 6 kwa mwendo wa 3, kwa hiyo m = 2. Pointi isiyotumika, (4, 9), hukagua kwamba mlinganyo unatoshea pointi zote mbili.",
        },
        quickGo: q("Tafuta mlinganyo wa mstari unaopitia (2, 11) wenye mteremko 3.", [
          c("y = 3x + 5", true, "Badilisha x = 2 na y = 11 kwenye y = 3x + c: 11 = 6 + c, kwa hiyo c = 5 na y = 3x + 5."),
          c("y = 3x + 11", false, "Hii inatumia 11 kama kikato. Kubadilisha (2, 11) hutoa 11 = 6 + c, kwa hiyo c = 5."),
          c("y = 3x + 2", false, "Hii inatumia ratibu ya x kama kikato. Kubadilisha hutoa 11 = 6 + c, kwa hiyo c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c hutoa c = +5, si −5. Kagua: 3(2) + 5 = 11."),
        ]),
      },
      {
        heading: "Grafu ni kulinganisha unayoweza kusoma",
        paragraphs: [
          "Mistari miwili inaweza kulinganishwa kupitia milinganyo yake. Kwa mpango wa 5 + 0.2d na 2 + 0.5d, kuweka sawa hutoa 5 + 0.2d = 2 + 0.5d, kwa hiyo 3 = 0.3d na d = 10. Kwa kilomita 10 wote hutoza sawa; chini ya kilomita 10 wa pili ni nafuu, na juu ya kilomita 10 wa kwanza ni nafuu. Makutano hujibu swali halisi.",
          "Grafu za sayansi hutumia mawazo hayo hayo kuhusu mteremko na kikato: kwenye grafu ya umbali-muda mteremko ni kasi na sehemu iliyolala inamaanisha kitu kimesimama; kwenye grafu ya kasi-muda mteremko ni kuongeza kasi na eneo chini ya mstari ni uhamisho. Soma shoka kwa makini, kwa sababu kipimo cha wima kilichobanwa kinaweza kufanya mteremko mdogo uonekane mkali, wakati kipimo cha mlalo kilichinyooshwa kinaweza kufanya mteremko mkubwa uonekane tulivu. Amini mlinganyo wakati mchoro unatofautiana.",
        ],
        keyTerms: ["mteremko", "kikato", "mpango"],
        question: "Mipango miwili ni 5 + 0.2d na 2 + 0.5d. Ni kwa umbali gani hugharimu sawa?",
        choices: [
          c("Kilomita 10", true, "Sawazisha 5 + 0.2d = 2 + 0.5d: kisha 3 = 0.3d, kwa hiyo d = kilomita 10."),
          c("Kilomita 3", false, "3 ni tofauti kati ya malipo ya kuanzia. Gawanya 3 kwa 0.3 ili kupata d = kilomita 10."),
          c("Kilomita 30", false, "Hii inakosea nukta ya desimali kwenye 3 ÷ 0.3. Kwa kuwa 0.3 × 10 = 3, umbali ni kilomita 10."),
          c("Kilomita 0.3", false, "0.3 ni tofauti kati ya miteremko, si umbali. Kutatua 3 = 0.3d hutoa d = kilomita 10."),
        ],
        why: "Sawazisha gharama: 5 + 0.2d = 2 + 0.5d hutoa 3 = 0.3d, kwa hiyo d = kilomita 10.",
        rule: "Mipango miwili ya mstari hulinganishwa kwa kutatua milinganyo yake kwa wakati mmoja: makutano hutoa thamani ambapo yote mawili hutoa jibu lile lile.",
        formula: {
          notation:
            "5 + 0.2d = 2 + 0.5d\n3 = 0.3d\nd = 3 ÷ 0.3 = 10\nkagua d = 10: 5 + 2 = 7 na 2 + 5 = 7\njuu ya kilomita 10: 5 + 0.2d ni nafuu",
          meaning:
            "Makutano ni mahali ambapo mipango miwili hutoa matokeo sawa. Upande mmoja mpango mmoja ni mkubwa, na upande mwingine mwingine ni mkubwa.",
          example:
            "Kwa kilomita 10 mipango yote miwili hugharimu £7. Kwa kilomita 5 wa pili hugharimu £4.50 na wa kwanza £6, kwa hiyo wa pili ni nafuu chini ya makutano.",
        },
        quickGo: q("Mkataba wa simu hugharimu 12 + 0.10g na wa pili hugharimu 20. Ni kwa gigabaiti ngapi hugharimu sawa?", [
          c("80", true, "Sawazisha 12 + 0.10g = 20: kisha 0.10g = 8 na g = 80."),
          c("8", false, "8 ni gharama iliyobaki baada ya kutoa malipo ya mwezi. Gawanya 8 kwa 0.10 ili kupata g = 80."),
          c("200", false, "Hii inagawanya 20 kwa 0.10 na kupuuza malipo ya mwezi ya £12. Kutatua 12 + 0.10g = 20 hutoa 80."),
          c("20", false, "20 ni gharama ya mkataba wa pili. Mkataba wa kwanza hulingana nayo wakati 12 + 0.10g = 20, inayotoa g = 80."),
        ]),
      },
    ],
    summary: [
      "Unaweza kupata mteremko kutoka pointi mbili na kuueleza kama kiwango chenye vipimo?",
      "Unaweza kutaja mteremko na kikato cha y kutoka y = mx + c na kutenganisha mikato miwili?",
      "Unaweza kupata mlinganyo wa mstari kutoka pointi mbili au kutoka pointi moja na mteremko?",
      "Unaweza kutumia miteremko ya mistari sambamba na ya kona ya mraba na kutatua mahali mistari miwili inakutana?",
      "Unaweza kusoma mteremko na kikato cha grafu halisi pamoja na maana zake?",
    ],
  },
  quadratics: {
    hook:
      "Bustani ya mstatili ina urefu wa mita tano zaidi ya upana wake na eneo la mita za mraba 24. Kama upana ni x, eneo ni x(x + 5) = 24. Kupanua hutoa mlinganyo wa mraba, na kuutatua hutoa upana mmoja unaofaa.",
    why:
      "Mlinganyo wa mraba huunganisha kiasi mbili wakati kimoja kinategemea mraba wa kingine, kwa hiyo grafu yake ni mkunjo, si mstari ulionyooka. Mizizi yake ni mahali mkunjo unakutana na mhimili wa x, na inaweza kuwa miwili, moja au hakuna. Kutenganisha kwa vigawo, kukamilisha mraba na kibaguzi hujibu vipengele tofauti vya mkunjo ule ule.",
    sections: [
      {
        heading: "Mlinganyo wa mraba hueleza mkunjo. Mizizi yake ni mahali mkunjo unakutana na mhimili",
        paragraphs: [
          "Msemo wa mraba una muhula wa x² kama kipeo chake cha juu, kama x² + 5x + 6. Grafu yake ni parabola, mkunjo laini wenye umbo la U unaofunguka juu wakati kizidishi cha x² ni chanya na kufunguka chini wakati ni hasi. Suluhu za mlinganyo ni thamani za x ambapo mkunjo unavuka mhimili wa x, yaani mahali msemo ni sawa na sifuri. Thamani hizo huitwa mizizi, au ikatizo la x (x-intercepts).",
          "Parabola inaweza kuvuka mhimili mara mbili, kuugusa mara moja, au kukosa kabisa, kwa hiyo mlinganyo wa mraba unaweza kuwa na mizizi halisi miwili, moja au hakuna. Kibaguzi ni b² − 4ac kwa mlinganyo wa umbo ax² + bx + c = 0. Kibaguzi chanya hutoa mizizi miwili, sifuri hutoa mzizi mmoja unaorudiwa, na kibaguzi hasi hakitoi mizizi halisi. Grafu na aljebra lazima vikubaliane, kwa hiyo kutokukubaliana huonyesha kosa.",
        ],
        keyTerms: ["mlinganyo wa mraba", "parabola", "mizizi", "kibaguzi"],
        question: "Mlinganyo wa mraba una mizizi mingapi halisi ikiwa kibaguzi chake ni hasi?",
        choices: [
          c("Hakuna", true, "Thamani hasi chini ya kipeo cha pili haina mzizi wa pili wa halisi, kwa hiyo parabola haikutani na mhimili wa x."),
          c("Miwili", false, "Mizizi miwili halisi inahitaji kibaguzi chanya. Thamani hasi haiwezi kupatwa mzizi wa pili wa halisi."),
          c("Mzizi mmoja unaorudiwa", false, "Mzizi unaorudiwa hutokea wakati kibaguzi ni sifuri, si hasi."),
          c("Mine", false, "Mlinganyo wa mraba una kipeo cha pili, kwa hiyo unaweza kuwa na mizizi halisi isiyozidi miwili."),
        ],
        why: "Kibaguzi hasi huweka namba hasi chini ya kipeo cha pili, kwa hiyo hakuna mizizi halisi.",
        rule: "Mizizi halisi ya mlinganyo wa mraba ni ikatizo la x la parabola yake, na alama ya kibaguzi hukuambia kama kuna miwili, moja au hakuna.",
        formula: {
          notation:
            "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: mizizi miwili halisi\nΔ = 0: mzizi mmoja unaorudiwa\nΔ < 0: hakuna mizizi halisi",
          meaning:
            "Kibaguzi ni sehemu iliyo chini ya kipeo cha pili kwenye fomula ya mraba. Alama yake huamua ni mara ngapi parabola inakutana na mhimili wa x.",
          example:
            "Kwa x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. Parabola haivuki mhimili kamwe; umbo lake lililokamilishwa ni (x − 3)² + 1.",
        },
        quickGo: q("Kibaguzi cha x² + 2x + 5 = 0 ni kipi?", [
          c("−16", true, "a = 1, b = 2 na c = 5, kwa hiyo Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "Hii inatoa kwa njia nyingine: 20 − 4 = 16. Fomula ni b² − 4ac, inayotoa −16."),
          c("24", false, "Hii inajumlisha 4 na 20. Fomula hutoa 4ac, ikitoa 4 − 20 = −16."),
          c("−24", false, "Hii inakokotoa −4 − 20. Muhula wa kwanza b² ni 4 chanya, kwa hiyo Δ = 4 − 20 = −16."),
        ]),
      },
      {
        heading: "Kutenganisha kwa vigawo hufanya kazi kwa sababu zao ni sifuri tu wakati kigawo ni sifuri",
        paragraphs: [
          "Sifa ya zao la sifuri (zero product property) inasema kwamba ikiwa vigawo viwili vinazidiana kupata sifuri, angalau kigawo kimoja lazima kiwe sifuri. Kwa hiyo ikiwa (x + 2)(x + 3) = 0, basi x + 2 = 0 au x + 3 = 0, zikitoa x = −2 au x = −3. Kutatua kila mabano ni mlinganyo wa mstari kwa sababu x ina kipeo cha kwanza. Sifa hiyo hugeuza mlinganyo mmoja wa mraba kuwa milinganyo miwili rahisi ya mstari.",
          "Kutenganisha kwa vigawo hurejesha upanuzi wa mabano mawili. Kupanua (x + 2)(x + 3) hutoa x² + 2x + 3x + 6 = x² + 5x + 6. Kigezo kisichobadilika (constant) 6 ni zao la 2 na 3, na kizidishi cha kati 5 ni jumla yao. Kupanua vigawo tena ni ukaguzi wa kuaminika. Sifa ya zao la sifuri hufanya kazi tu wakati zao ni sawa na sifuri, kwa hiyo panga mlinganyo upya uwe sifuri kwanza.",
        ],
        keyTerms: ["sifa ya zao la sifuri", "kutenganisha kwa vigawo", "mlinganyo wa mstari", "kigezo kisichobadilika"],
        question: "Tatua (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 au x = −3", true, "Weka kila mabano sawa na sifuri: x + 2 = 0 hutoa −2, na x + 3 = 0 hutoa −3."),
          c("x = 2 au x = 3", false, "Hizi ni namba zilizo kwenye mabano zenye ishara isiyo sahihi. Mzizi hufanya mabano kuwa sifuri, kwa hiyo x = −2 au −3."),
          c("x = −2 peke yake", false, "Sifa ya zao la sifuri huruhusu kigawo chochote kuwa sifuri, kwa hiyo mizizi yote miwili ni suluhisho."),
          c("x = 5 au x = 6", false, "Tano na sita zinatoka kwenye vizidishi vilivyopanuliwa. Weka kila mabano sawa na sifuri badala yake."),
        ],
        why: "Zao ni sifuri tu wakati kigawo ni sifuri, kwa hiyo kila mabano huwekwa sawa na sifuri.",
        rule: "Ikiwa zao la vigawo ni sifuri, angalau kigawo kimoja ni sifuri, kwa hiyo weka kila mabano sawa na sifuri na utatue.",
        formula: {
          notation:
            "(x + 2)(x + 3) = 0\nx + 2 = 0 au x + 3 = 0\nx = −2 au x = −3\npanua: (x + 2)(x + 3) = x² + 5x + 6",
          meaning:
            "Kigezo kisichobadilika 6 ni 2 × 3 na kizidishi cha kati 5 ni 2 + 3. Kila mabano liliwekwa sifuri hutoa mzizi mmoja.",
          example:
            "Kwa x² + 7x + 12 = 0, jozi 3 na 4 huzidiana kupata 12 na hujumlisha kupata 7, kwa hiyo (x + 3)(x + 4) = 0 na x = −3 au −4.",
        },
        quickGo: q("Tatua x² − 5x + 6 = 0.", [
          c("x = 2 au x = 3", true, "Tenganisha kwa vigawo kama (x − 2)(x − 3) = 0. Mabano ni sifuri kwa x = 2 na x = 3."),
          c("x = −2 au x = −3", false, "Hii inabadilisha ishara za mizizi. Vigawo ni (x − 2)(x − 3), kwa hiyo mizizi ni chanya."),
          c("x = 1 au x = 6", false, "Moja na sita huzidiana kupata sita lakini hujumlisha kupata saba, si tano. Jozi lazima pia ijumlishe kupata −5."),
          c("x = 5 au x = 6", false, "Hizi ni vizidishi vya mlinganyo, si mizizi. Weka mabano sawa na sifuri badala yake."),
        ]),
      },
      {
        heading: "Kukamilisha mraba na kibaguzi hujibu maswali tofauti",
        paragraphs: [
          "Kukamilisha mraba huandika msemo wa mraba tena kama (x + p)² + q, unaoonyesha kigeuko chake (turning point). Kilele (vertex) ni kigeuko cha parabola, na mstari wa wima unaopita humo ni mhimili wa ulinganifu. Kwa y = (x + 3)² − 4, mabano ni sifuri kwa x = −3, ambapo y hufikia kiwango chake cha chini cha −4, kwa hiyo kigeuko ni (−3, −4).",
          "Kibaguzi hujibu swali lingine: ni mizizi mingapi halisi ipo. Hakitoi kigeuko. Kibaguzi chanya kinamaanisha mizizi miwili, sifuri inamaanisha mzizi mmoja unaorudiwa, na kibaguzi hasi kinamaanisha hakuna mizizi halisi. Ikiwa mraba unatolewa, kama katika 5 − (x − 2)², kigeuko ni kiwango cha juu: thamani 5 kwa x = 2. Chagua kukamilisha mraba kwa maswali ya kigeuko na kibaguzi kwa kuhesabu mizizi.",
        ],
        keyTerms: ["kukamilisha mraba", "kigeuko", "kilele", "kibaguzi"],
        question: "Kigeuko cha y = (x + 3)² − 4 ni kipi?",
        choices: [
          c("(−3, −4)", true, "Mabano ni sifuri kwa x = −3, na kisha y = −4. Hii ni pointi ya chini kabisa ya parabola inayofunguka juu."),
          c("(3, −4)", false, "Mabano x + 3 ni sifuri kwa x = −3, si 3. Ratibu ya x ina ishara kinyume na ile ya mabano."),
          c("(−3, 4)", false, "Namba isiyobadilika nje ya mabano ni −4, kwa hiyo ratibu ya y ni −4, si 4."),
          c("(4, −3)", false, "Hii inabadilishana ratibu na kubadilisha ishara. Kilele ni (−3, −4)."),
        ],
        why: "Mraba ni mdogo zaidi kwa sifuri, inayotokea kwa x = −3, na thamani ya chini kabisa ni −4.",
        rule: "Mraba uliokamilishwa (x + p)² + q una kigeuko kwenye (−p, q), wakati kibaguzi huhesabu mizizi halisi.",
        formula: {
          notation:
            "x² + 6x + 5 = (x + 3)² − 4\nkilele (−3, −4), kiwango cha chini\nmhimili wa ulinganifu: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² ina kiwango cha juu 5 kwa x = 2",
          meaning:
            "Mabano ni sifuri kwa x = −p, na q ni thamani ya chini kabisa au ya juu kabisa kulingana na kama mraba unaongezwa au unatolewa.",
          example:
            "x² − 6x + 10 = (x − 3)² + 1 ina kigeuko (3, 1). Kibaguzi chake ni 36 − 40 = −4, kwa hiyo hakina mizizi halisi.",
        },
        quickGo: q("Kigeuko cha y = (x − 5)² + 3 ni kipi?", [
          c("(5, 3)", true, "Mabano ni sifuri kwa x = 5, na thamani inakuwa 3. Kwa kuwa mraba unaongezwa, hiki ni kiwango cha chini."),
          c("(−5, 3)", false, "Mabano x − 5 ni sifuri kwa x = 5, si −5. Ratibu ya x ina ishara kinyume na ile ya mabano."),
          c("(5, −3)", false, "Namba isiyobadilika nje ya mabano ni +3, kwa hiyo ratibu ya y ni 3."),
          c("(−5, −3)", false, "Ishara zote mbili si sahihi. Kilele ni (5, 3)."),
        ]),
      },
    ],
    summary: [
      "Unaweza kuunganisha mizizi ya mlinganyo wa mraba na ikatizo la x la parabola yake?",
      "Unaweza kutatua mlinganyo wa mraba kwa kutenganisha kwa vigawo na sifa ya zao la sifuri?",
      "Unaweza kutumia kukamilisha mraba kupata kigeuko?",
      "Unaweza kutumia kibaguzi kusema mlinganyo wa mraba una mizizi mingapi halisi?",
    ],
  },
};
