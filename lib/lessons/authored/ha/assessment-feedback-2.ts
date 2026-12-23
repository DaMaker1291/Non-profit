import type { HausaFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Hausa item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const HA_ASSESSMENT_FEEDBACK_2: Record<string, HausaFeedbackPair> = {
  "electricity-circuits:a2": [
    "A jere, R jimla = 4 + 8 = 12 Ω. I = V / R = 12 / 12 = 1 A. A kowane turance, V = IR: 4 Ω → 4 V da 8 Ω → 8 V; 4 + 8 = 12 V.",
    "A jere, turance na haɗuwa (12 Ω) kuma lantarki ɗaya ce a kowane wuri: I = 12 ÷ 12 = 1 A. Sannan V = IR yana ba da 4 V da 8 V. Raba 12 V da kowane turance daban yana ɗaukar dukan ƙarfin lantarki a kowane ɗaya, don haka jimillar ƙarfin bai zama 12 V ba.",
  ],
  "moles-calcs:a1": [
    "n = nauyi ÷ nauyin mol = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Raba nauyi da nauyin mol: 5,0 g ÷ 100 g/mol = 0,050 mol. Ninkawa zai ba da 500; ma'aunin mol yana nuna dole a raba.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Sannan n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Da farko ka mai da ƙarar zuwa dm³: 40,0 ÷ 1 000 = 0,0400 dm³. Sannan n = cV = 0,250 × 0,0400 = 0,0100 mol. Amfani da 40,0 kai tsaye yana sa sakamakon ya ninka sau 1 000.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "Nauyi shi ne adadin mol a ninka da nauyin mol: 0,25 × 44 = 11 g. Raba 0,25 da 44 yana ba da ƙaramin lamba da ma'aunin da bai dace ba.",
  ],
  "equations-stoich:a2": [
    "8,8 g na propana = 8,8 ÷ 44 = 0,2 mol. Lissafin yana ba da 3 mol CO₂ ga kowane mol propana: 0,2 × 3 = 0,6 mol. Da M(CO₂) = 44 g/mol: 0,6 × 44 = 26,4 g.",
    "Mai da shi mol da farko: 8,8 ÷ 44 = 0,2 mol. Rabon lissafin shi ne 3 mol CO₂ ga 1 mol propana, don haka ana samu 0,6 mol, ba 0,2 ba. Sannan ninka da 44: 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g na methane = 32 ÷ 16 = 2 mol. Lissafin yana ba da 1 mol CO₂ ga kowane mol CH₄, don haka 2 mol. Sannan 2 × 44 = 88 g.",
    "Mai da methane mol (32 ÷ 16 = 2 mol). Rabo 1:1 ne, don haka ana samu 2 mol CO₂; ninka da 44 yana ba da 88 g. Sake ninkawa da 2 (176 g) ko yin 32 × 44 yana manta mai da mol da amfani da rabo.",
  ],
  "energy-changes:a1": [
    "Haɗin da suka karye: 436 + 193 = 629 kJ/mol. Haɗin da suka samu: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (mai fitar zafi).",
    "Yi amfani da ΔH = makamashin haɗin da suka karye − makamashin haɗin da suka samu: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Juya cirewar yana ba da +103; alamar cirewa tana nuna makamashi yana fitowa. Manta 2 na H–Br biyu yana kuskure sakamakon.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Ninka nauyi a gram, zafin jiki na musamman da canjin zafin jiki: 50,0 × 4,18 × 4,0 = 836 J. Manta 4,0 ko mai da nauyi zuwa kg kafin amfani da 4,18 J/g °C yana ba da sakamako mara kyau; ma'aunin J ne, ba kJ ba.",
  ],
  "cells:a3": [
    "Mitokondria tana fitar da makamashi daga glucose ta numfashin sel.",
    "Numfashin sel da yake fitar da makamashi daga glucose yana faruwa a mitokondria. Cibiyar tana adana umarni ba ta fitar da makamashi ba; ambaton wata gabobin jiki kuskure ne na aiki.",
  ],
  "photosynthesis:a5": [
    "Bayan 20, haske ba ya iyakancewa: gudu ba ya ƙaruwa. Wani abu, kamar yawan CO₂ ko zafin jiki, shi ne ke ƙayyade ɓangaren miƙe; ƙarin haske ba zai iya ƙara gudu gaba ɗaya ba.",
    "Ɓangaren miƙe yana nufin abin da ke kan gadar (haske) ba ya iyakancewa kuma. Ambaci wani abu (CO₂ ko zafin jiki) ka bayyana cewa ya cika ko yana da ƙarancin. Cewa ƙarin haske yana ƙara gudu ya saba da ɓangaren miƙe na jadawali.",
  ],
  "sound-acoustics:a1": [
    "Sauti yana tafiya da komowa: 340 × 0,8 = 272 m. Nisan bango rabinsa ne: 136 m.",
    "Amsar sauti tana zuwa bango sannan ta dawo, don haka 340 × 0,8 = 272 m ita ce dukan nisa. Raba da 2 don nisan bango: 136 m. Amsa 272 m ta manta hanyar dawowa.",
  ],
  "sound-acoustics:a2": [
    "Daga v = fλ, λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Sake rubuta v = fλ a matsayin λ = v ÷ f: 340 ÷ 250 = 1,36 m. Ninka 340 × 250 yana ba da babbar lamba; tsawon igiyar sauti nisa ne na zagaye ɗaya kuma dole ya zama ƙarami.",
  ],
  "circle-area-arc:a1": [
    "Sashen da'ira kashi 60/360 = 1/6 ne na dukan da'ira: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Yi amfani da kashin kusurwa: 60/360 = 1/6 na yankin da'ira. (1/6) × 36π = 6π cm². Amfani da tsarin zagaye (12π) ko manta kashi yana ba da yanki mara kyau.",
  ],
  "circle-area-arc:a2": [
    "Tsawon baka = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "Kashin ɗaya ne 1/6, amma yanzu na zagaye 2πr = 12π: 12π ÷ 6 = 2π cm. Amfani da πr² (yankin sashen) maimakon zagaye yana haɗa tsari biyu.",
  ],
  "work-power:a1": [
    "Nauyin shi ne 5 × 9,8 = 49 N. Aiki = ƙarfi × nisa = 49 × 2,0 = 98 J.",
    "Fara lissafin nauyi da g: 5 × 9,8 = 49 N. Sannan ninka da tsayi: 49 × 2,0 = 98 J. Amfani da nauyi 5 kg a matsayin ƙarfi yana manta ninkawa da 9,8; ma'aunin aiki jaule (J) ne.",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "Ƙarfin aiki shi ne makamashin da aka tura a raba da lokaci: 900 ÷ 6,0 = 150 W. Ninka 900 × 6 yana ba da babbar lamba; ma'aunin ƙarfin aiki wati (W) ne.",
  ],
  "work-power:a4": [
    "Inganci = amfani mai kyau ÷ jimillar shigarwa = 375 ÷ 500 = 0,75 (ko 75%), kuma 0,75 < 1 domin wani ɓangare na makamashi yana ɓacewa.",
    "Raba amfani mai kyau da jimillar shigarwa: 375 ÷ 500 = 0,75. Inganci koyaushe bai kai 1 (ko 100%) ba domin makamashin amfani ba zai iya wuce abin da ya shiga ba. Juya juzu'in (500/375) yana ba da fiye da 1, abin da ba zai yiwu ba.",
  ],
  "addition:a1": [
    "6 + 8 = 14: rubuta 4 ka riƙe 1 goma. 7 + 4 + 1 = 12 gomomi. Sakamako: 124.",
    "A ɗaya, 6 + 8 = 14: rubuta 4 ka koma da 1 zuwa gomomi. Sannan 7 + 4 + 1 = 12: sakamakon 124. Manta abin da ka riƙe yana ba da 114; yin 76 + 8 = 84 yana manta 40.",
  ],
  "subtraction:a1": [
    "400 − 86: aro ɗari (gomomi 10), sannan aro goma (ɗaya 10). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Sakamako: 314.",
    "A ɗaya ba za a iya 0 − 6 ba, don haka ka yi aro: 400 ta zama ɗari 3, gomomi 9 da ɗaya 10. Sa'an nan 10 − 6 = 4 da 9 − 8 = 1; ya rage 314. Rubuta 6 don 0 − 6 ko manta cire abin da aka aro yana kuskure sakamakon.",
  ],
  "division:a1": [
    "252 ÷ 7: gomomi 25 ÷ 7 = gomomi 3 da saura gomomi 4; ɗaya 42 ÷ 7 = 6. Sakamako: 36.",
    "Raba ɗaruruwa da gomomi: 252 gomomi 25 ce. 25 ÷ 7 = gomomi 3 da saura gomomi 4, wadda ta zama ɗaya 40: 42 ÷ 7 = 6. Sakamako 36. Idan ka bar sauran gomomin ba ka mai da su ɗaya ba, sakamakon zai kuskure.",
  ],
  "division:a4": [
    "263 ÷ 6: gomomi 26 ÷ 6 = gomomi 4 (saura 2); ɗaya 23 ÷ 6 = 3 da saura 5. AmSa 43, saura 5. Tabbatarwa: 43 × 6 + 5 = 263.",
    "Raba gomomi (26 ÷ 6 = 4, saura gomomi 2 ya zama ɗaya 23), sannan ɗaya (23 ÷ 6 = 3, saura 5). Amsa 43 da saura 5. Saura dole ya fi ƙasa da mai raba 6; idan ka samu 8, har yanzu akwai 6 ɗaya.",
  ],
  "ratio:a1": [
    "Raba ɓangarorin biyu da 15: 45 ÷ 15 = 3 da 60 ÷ 15 = 4. Kwatancin 3 : 4.",
    "Sauƙaƙawa ita ce raba ɓangarorin biyu da lamba ɗaya, a nan 15: 45 : 60 = 3 : 4. Cire ɓangare ɗaya daga wani ko raba ɓangare ɗaya kawai yana canza darajar kwatancin.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 ɓangarori daidai. Ɓangare ɗaya = 72 ÷ 9 = 8. Don haka 5 × 8 = 40 da 4 × 8 = 32.",
    "Haɗa lambobin kwatancin (5 + 4 = 9), raba 72 da 9 don samun ɓangare ɗaya (8) sannan ka ninka: 40 da 32. Raba 72 da 5 ko 4 daban yana ba da ɓangarorin da jimillarsu ba ta zama 72 ba.",
  ],
};
