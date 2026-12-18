import type { FrameFigure } from "./lesson-frame-figures";

/** Hausa frame drawings for the 24 Hausa draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English, Hindi and Bengali frames exactly.
 *  Labels stay short so they fit inside a 320 px frame. */
export const HAUSA_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "ɗari", value: "400", weight: 1 },
        { label: "goma", value: "50", weight: 0.125 },
        { label: "ɗaya", value: "2", weight: 0.04 },
      ],
    },
    description:
      "An raba lambar 452 gwargwadon darajar wuri. Gidan ɗari yana da 400, gidan goma yana da 50, gidan ɗaya yana da 2. Kowane gida sau goma ne na gidan da ke damarsa, don haka sassan nan tare suna yin 452.",
  },
  multiplication: {
    spec: {
      kind: "bars",
      bars: [
        { label: "3 × 4", value: "12", weight: 0.6 },
        { label: "5 × 4", value: "20", weight: 1 },
      ],
    },
    description:
      "Akwai 4 a jere biyu. Jera 3 na 4 suna yin 12. Jera 5 na 4 suna yin 20. Kowane jere na gaba yana ƙara 4 a samfur.",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "Farko", value: "5", weight: 0.625 },
        { label: "Sakamako", value: "8", weight: 1 },
      ],
    },
    description:
      "5 − (−3) na nufin daga 5 zuwa dama matakai uku ina za ka iso. A can za ka sami 8. Cire lamba mara kyau daidai yake da ƙara darajarta: 5 + 3 = 8. Sandunan biyu suna nuna farkon daraja da sakamakon a gwargwado.",
  },
  fractions: {
    spec: {
      kind: "bars",
      bars: [
        { label: "3/4", value: "9/12", weight: 0.75 },
        { label: "2/3", value: "8/12", weight: 0.6666666666666666 },
      ],
    },
    description:
      "Kwatanta 3/4 da 2/3 a cikin ɓangare goma sha biyu. 3/4 = 9/12. 2/3 = 8/12. 9/12 ya fi 8/12 girma, don haka 3/4 shi ne juzu'i mafi girma.",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "Raba 2/3 da 1/6 na nufin nawa ɓangare na 1/6 ke cikin 2/3. Sandar tana raba 2/3 zuwa ɓangare huɗu daidai na 1/6. Ɓangare huɗu na 1/6 suna yin 2/3, domin 4 × 1/6 = 4/6, wanda ya sauƙaƙa zuwa 2/3. Don haka amsar ita ce 4.",
  },
  "factors-primes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "24", value: "8", weight: 0.8888888888888888 },
        { label: "36", value: "9", weight: 1 },
      ],
    },
    description:
      "Sandunan suna ƙirga maɓallan lamba na 24 da 36. 24 yana da maɓallan lamba takwas, 36 kuma yana da tara. Ƙasassun masu ninka su sun bambanta: 24 = 2³ × 3 da 36 = 2² × 3². HCF shi ne 2² × 3 wato 12, LCM kuma 2³ × 3² wato 72.",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "Na farko", value: "0.45", weight: 0.9 },
        { label: "Na biyu", value: "0.50", weight: 1 },
      ],
    },
    description:
      "Kwatanta 0.45 da 0.5. Don daidaita gidajen goma, rubuta 0.5 a matsayin 0.50. A 0.45 akwai 4 a gidan goma da 5 a gidan ɗari. A 0.50 akwai 5 a gidan goma da 0 a gidan ɗari. 50 ya fi 45 girma a gidan ɗari, don haka 0.5 shi ne lambar mafi girma. Sandunan biyu suna nuna darajojin biyu a gwargwado.",
  },
  percentages: {
    spec: {
      kind: "price-cards",
      cards: [
        { price: "£40", reduced: "£34" },
        { price: "£400", reduced: "£340" },
      ],
    },
    description:
      "Farashi biyu a gefe da gefe. £40 ya ragu zuwa £34, £400 kuma ya ragu zuwa £340. Rangwamen kashi ɗaya ne na kowane farashi. Farashin farko ba daidai suke ba.",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Kamar rubutu", value: "14", weight: 0.7 },
        { label: "A baka", value: "20", weight: 1 },
      ],
    },
    description:
      "A 2 + 3 × 4, ninkawa tana faruwa da farko. Don haka 3 × 4 = 12, sannan 2 + 12 = 14. Baka na canza tsari: (2 + 3) × 4 = 5 × 4 = 20. Sandunan biyu suna nuna sakamako a gwargwado.",
  },
  "indices-intro": {
    spec: {
      kind: "bars",
      bars: [
        { label: "2⁹", value: "512", weight: 0.5 },
        { label: "2¹⁰", value: "1024", weight: 1 },
      ],
    },
    description:
      "Maɗaukaki biyu na 2. Maɗauki 9 na 2 = 512. Maɗauki 10 na 2 = 1024. Idan maɗauki ya ƙaru mataki ɗaya, darajar tana ninki biyu, domin 2 × 512 = 1024. Maɗauki yana ƙirga maimaita ninka tushe, don haka maɗauki 10 na 2 yana nufin ninka 2 sau goma.",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "Sanda ɗaya da ɓangare biyu, 3x da 4. Dukan sandar ita ce 3x + 4, don haka 4 ɓangare ne mai tsawo kuma ba za a iya barinsa ba.",
  },
  "algebra-expand": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8x − 20", value: "20", weight: 0.5714285714285714 },
        { label: "8x − 5", value: "35", weight: 1 },
      ],
    },
    description:
      "Tabbatar da faɗaɗawar 4(2x − 5) a x = 5. Faɗaɗawar daidai ita ce 8x − 20, wadda take ba da 40 − 20 = 20. Faɗaɗawar kuskure ita ce 8x − 5, tana ba da 40 − 5 = 35. 8x − 20 ce kawai ta dace da 4 × 5 wato 20.",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "Sanda ɗaya don daidaito 3x + 5 = 20. Dukan sandar 20. Ɗaya ɓangare 5 ne, don haka sauran 3x = 20 − 5 = 15. Raba 15 da 3, sai ka sami x = 5.",
  },
  coordinates: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 3", value: "3", weight: 0.75 },
        { label: "y = 4", value: "4", weight: 1 },
      ],
    },
    description:
      "Wuri (3, 4). Abscissa 3 ne, don haka mu matsa gida 3 zuwa dama. Ordinate 4 ne, don haka mu matsa gida 4 zuwa sama. Idan an canza lambobin sai ya zama (4, 3): 4 zuwa dama da 3 zuwa sama. Wannan wuri ne daban.",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Canjin y", value: "8", weight: 1 },
        { label: "Canjin x", value: "4", weight: 0.5 },
      ],
    },
    description:
      "Layin yana wucewa ta wuraren (2, 5) da (6, 13). Canjin tsaye 13 − 5 = 8. Canjin kwance 6 − 2 = 4. Gangara ita ce canjin tsaye a raba da canjin kwance: 8 ÷ 4 = 2.",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "Tsakiyar kalma ta (x + 2)(x + 3) ita ce 5x. Tana zuwa daga x × 3 wato 3x da 2 × x wato 2x. Sandar tana raba 5x zuwa 2x da 3x, kuma 2 + 3 = 5. Tsayayyen 6 shi ne 2 × 3.",
  },
  surds: {
    spec: {
      kind: "bars",
      bars: [
        { label: "√36", value: "6", weight: 0.7071067811865476 },
        { label: "√72", value: "6√2", weight: 1 },
      ],
    },
    description:
      "Surds biyu. Tushen murabba'i na 36 shi ne 6. Tushen murabba'i na 72 shi ne tushen murabba'i na 6 × 2, domin 72 = 36 × 2. √72 kusan 8.49 ne, don haka sandarsa ta fi tsayi. 6 ÷ 8.49 kusan 0.707 ne, wato 1/√2.",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "Tsakiyar kalma ta (x + 3)² ita ce 6x. Tana rabuwa zuwa 3x da 3x, kowace daga baka ɗaya. 3x + 3x = 6x. Tsayayyen kalma shi ne 3 × 3 = 9, don haka (x + 3)² = x² + 6x + 9.",
  },
  "electricity-circuits": {
    spec: {
      kind: "bars",
      bars: [
        { label: "12 V", value: "3 A", weight: 1 },
        { label: "6 V", value: "1.5 A", weight: 0.5 },
      ],
    },
    description:
      "Turance 4 ohm. A kan bambancin ƙarfin lantarki na 12 volt, halin lantarki shi ne 12 ÷ 4 = 3 ampere. A kan 6 volt, halin lantarki shi ne 6 ÷ 4 = 1.5 ampere. Idan bambancin ƙarfin lantarki ya ragu rabi, halin lantarki shima yana raguwa rabi.",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "0.20 mol", weight: 0.8 },
        { label: "10.0 g", value: "0.25 mol", weight: 1 },
      ],
    },
    description:
      "Nauyin mol na sodium hydroxide NaOH shi ne 40. Nauyin mol ɗaya na NaOH 40 g ne. Don haka 8.0 g = 8.0 ÷ 40 = 0.20 mol. 10.0 g = 10.0 ÷ 40 = 0.25 mol. Sandunan biyu suna nuna nauyin biyu a gwargwado.",
  },
  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "2 mol", weight: 0.66 },
        { label: "O₂", value: "1 mol", weight: 0.33 },
        { label: "H₂O", value: "2 mol", weight: 0.66 },
      ],
    },
    description:
      "Rabon 2H₂ + O₂ → 2H₂O. Ana buƙatar mol 1 na oxygen don mol 2 na hydrogen, kuma suna yin mol 2 na ruwa. Coefficients suna nuna rabon adadi.",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Haɗin da aka karya", value: "679", weight: 0.7858796296296297 },
        { label: "Haɗin da aka gina", value: "864", weight: 1 },
      ],
    },
    description:
      "Ƙarfin haɗi na H₂ + Cl₂ → 2HCl, a kJ a kowace mol. Haɗin da aka karya: 436 + 243 = 679. Haɗin da aka gina: 2 × 432 = 864. Ƙarin kuzari ya fita wajen gina haɗi, don haka ΔH = 679 − 864 = −185 kJ a kowace mol.",
  },
  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 cm", value: "6 : 1", weight: 1 },
        { label: "2 cm", value: "3 : 1", weight: 0.5 },
      ],
    },
    description:
      "Sandunan suna nuna rabon fannin farfajiya da girma. Kubun da gefensa 1 cm yana da fannin farfajiya 6 cm² da girma 1 cm³, wato 6 : 1. Kubun da gefensa 2 cm yana da fannin farfajiya 24 cm² da girma 8 cm³, wato 3 : 1. Babban kubun yana da ƙaramin fannin farfajiya a kowane raka'a na girma.",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "Haske kaɗan", value: "Sannu", weight: 0.3 },
        { label: "Haske mai ƙarfi", value: "Mai sauri", weight: 0.7 },
        { label: "Haske mai yawa", value: "Tsayayye", weight: 0.7 },
      ],
    },
    description:
      "Saurin gina abinci da haske yayin da ƙarfin haske ya ƙaru. Saurin yana ƙaruwa da farko, sannan ya daina ƙaruwa: a lokacin wani abu ne, kamar carbon dioxide ko zafin jiki, yake iyakancewa.",
  },
};
