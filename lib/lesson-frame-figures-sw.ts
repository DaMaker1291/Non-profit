import type { FrameFigure } from "./lesson-frame-figures";

/** Swahili frame drawings for the 24 Swahili draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English frames exactly. */
export const SWAHILI_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "mamia", value: "400", weight: 1 },
        { label: "makumi", value: "50", weight: 0.125 },
        { label: "mamoja", value: "2", weight: 0.04 },
      ],
    },
    description:
      "Namba 452 imegawanywa kwa thamani ya nafasi, kwa uwiano. Safu ya mamia ina 400, safu ya makumi ina 50 na safu ya mamoja ina 2. Kila safu ni mara kumi ya thamani ya safu iliyo kulia kwake, kwa hiyo sehemu hizo hukutana kuunda 452.",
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
      "Mpangilio miwili yote hutumia safu za 4. Safu 3 za 4 hutengeneza 12. Safu 5 za 4 hutengeneza 20. Kila safu ya ziada huongeza 4 kwenye zao.",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "mwanzo", value: "5", weight: 0.625 },
        { label: "matokeo", value: "8", weight: 1 },
      ],
    },
    description:
      "Hesabu 5 − (−3) inauliza mwendo kutoka 5 hatua tatu kuelekea kulia. Hiyo hutua kwenye 8. Kutoa hasi ni sawa na kujumlisha ukubwa wake: 5 + 3 = 8. Picha zinaonyesha thamani ya mwanzo na matokeo kwa uwiano.",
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
      "Kulinganisha 3/4 na 2/3 katika sehemu za kumi na mbili. 3/4 ni 9/12. 2/3 ni 8/12. 9/12 ni kubwa kuliko 8/12, kwa hiyo 3/4 ni sehemu kubwa zaidi.",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "2/3 gawanya kwa 1/6 inauliza ni sehemu ngapi za 1/6 zinaingia katika 2/3. Mstari hugawanya 2/3 katika sehemu nne sawa za 1/6. Sehemu nne za 1/6 hutengeneza 2/3, kwa sababu 4 mara 1/6 ni 4/6, ambayo hurahisishwa kuwa 2/3. Kwa hiyo jibu ni 4.",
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
      "Picha zinahesabu vigawo vya 24 na 36. Kuna vigawo 8 vya 24 na vigawo 9 vya 36. Uandikaji wao kama zao la namba za kwanza unatofautiana: 24 ni 2³ × 3 na 36 ni 2² × 3². Kigawo kikubwa zaidi cha pamoja ni 2² × 3, yaani 12, na kizidishio kidogo zaidi cha pamoja ni 2³ × 3², yaani 72.",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "ya kwanza", value: "0.45", weight: 0.9 },
        { label: "ya pili", value: "0.50", weight: 1 },
      ],
    },
    description:
      "Linganisha 0.45 na 0.5. Andika 0.5 kama 0.50 ili thamani zote mbili ziwe na nafasi mbili za desimali. 0.45 ina 4 katika nafasi ya kumi na 5 katika nafasi ya mia. 0.50 ina 5 katika nafasi ya kumi na 0 katika nafasi ya mia. Kwa kuwa 50 inazidi 45 katika nafasi ya mia, 0.5 ni namba kubwa zaidi. Picha zinaonyesha thamani mbili kwa uwiano.",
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
      "Bei mbili kando kando. £40 inakuwa £34, na £400 inakuwa £340. Punguzo ni sehemu hiyo hiyo ya kila bei. Bei za mwanzo si sawa.",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "kama ilivyoandikwa", value: "14", weight: 0.7 },
        { label: "yenye mabano", value: "20", weight: 1 },
      ],
    },
    description:
      "Katika 2 + 3 × 4, kuzidisha hufanyika kabla ya kujumlisha. Kwa hiyo 3 × 4 ni 12, na 2 + 12 ni 14. Mabano hubadilisha mpangilio: (2 + 3) × 4 ni 5 × 4, yaani 20. Picha zinaonyesha matokeo mawili kwa uwiano.",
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
      "Vipeo viwili vya 2. 2 kwa kipeo 9 ni 512. 2 kwa kipeo 10 ni 1024. Kila hatua ya kupanda kwa kipeo huongeza thamani mara mbili, kwa sababu 2 mara 512 ni 1024. Kipeo huhesabu nakala za msingi, kwa hiyo 2 kwa kipeo 10 inamaanisha mbili kumi zilizozidishwa.",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "Mstari mmoja umegawanywa katika sehemu mbili, 3x na 4. Mstari wote ni 3x + 4, kwa hiyo 4 ni sehemu ya urefu na haiwezi kuachwa.",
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
      "Kagua upanuzi wa 4(2x − 5) kwa x = 5. Upanuzi sahihi ni 8x − 20, unaotoa 40 − 20 = 20. Upanuzi usio sahihi, 8x − 5, unatoa 40 − 5 = 35. Ni 8x − 20 peke yake inayolingana na nne mara tano, yaani 20.",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "Mstari mmoja wa mlinganyo 3x + 5 = 20. Mstari wote ni 20. Sehemu moja ni 5, kwa hiyo sehemu iliyobaki, 3x, ni 20 toa 5, yaani 15. Gawanya 15 kwa 3 kupata x = 5.",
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
      "Pointi (3, 4). Ratibu ya x ni 3, kwa hiyo sogea sehemu 3 kulia. Ratibu ya y ni 4, kwa hiyo sogea sehemu 4 juu. Kubadilisha namba husema (4, 3): 4 kulia na 3 juu. Hiyo ni pointi tofauti.",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "mabadiliko ya y", value: "8", weight: 1 },
        { label: "mabadiliko ya x", value: "4", weight: 0.5 },
      ],
    },
    description:
      "Mstari hupita (2, 5) na (6, 13). Kupanda ni 13 toa 5, yaani 8. Kwenda mbele ni 6 toa 2, yaani 4. Mteremko ni kupanda juu ya kwenda mbele: 8 gawanya kwa 4, yaani 2.",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "Muhula wa kati wa (x + 2)(x + 3) ni 5x. Unatoka x mara 3, yaani 3x, na 2 mara x, yaani 2x. Mstari hubadilisha 5x kuwa 2x na 3x, na 2 + 3 ni 5. Kigezo kisichobadilika 6 ni 2 mara 3.",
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
      "Namba mbili za mzizi. Mzizi wa mraba wa 36 ni 6. Mzizi wa mraba wa 72 ni 6 mara mzizi wa mraba wa 2, kwa sababu 72 ni 36 mara 2. √72 ni karibu 8.49, kwa hiyo mstari wake ni mrefu zaidi. Sita gawanya kwa 8.49 ni karibu 0.707, ambayo ni moja juu ya √2.",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "Muhula wa kati wa (x + 3) mraba ni 6x. Unagawanyika kuwa 3x na 3x, moja kutoka kila mabano. 3x jumlisha 3x ni 6x. Kigezo kisichobadilika ni 3 mara 3, yaani 9, kwa hiyo (x + 3) mraba ni x² + 6x + 9.",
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
      "Kikinzanishi cha ohm 4. Kwa tofauti ya uwezo ya volti 12, mkondo ni 12 gawanya kwa 4, yaani ampea 3. Kwa tofauti ya uwezo ya volti 6, mkondo ni 6 gawanya kwa 4, yaani ampea 1.5. Kupunguza tofauti ya uwezo kwa nusu hupunguza mkondo kwa nusu.",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "moli 0.20", weight: 0.8 },
        { label: "10.0 g", value: "moli 0.25", weight: 1 },
      ],
    },
    description:
      "Uzito wa formula kwa uwiano wa hidroksidi ya sodiamu, NaOH, ni 40. Moli moja ya NaOH ina uzito wa 40 g. Kwa hiyo 8.0 g ni 8.0 gawanya kwa 40, yaani moli 0.20. 10.0 g ni 10.0 gawanya kwa 40, yaani moli 0.25. Picha zinaonyesha uzito mbili kwa uwiano.",
  },
  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "moli 2", weight: 0.66 },
        { label: "O₂", value: "moli 1", weight: 0.33 },
        { label: "H₂O", value: "moli 2", weight: 0.66 },
      ],
    },
    description:
      "Uwiano katika 2H₂ + O₂ hutoa 2H₂O. Moli 2 za hidrojeni zinahitaji moli 1 ya oksijeni, na hutengeneza moli 2 za maji. Vizidishi ni uwiano wa kiasi.",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "vilivyovunjika", value: "679", weight: 0.7858796296296297 },
        { label: "vilivyoumbwa", value: "864", weight: 1 },
      ],
    },
    description:
      "Nishati ya vifungo kwa H₂ + Cl₂ → 2HCl, kwa kJ kwa moli. Vifungo vilivyovunjika: 436 + 243 = 679. Vifungo vilivyoumbwa: 2 × 432 = 864. Nishati iliyotolewa ni zaidi ya iliyofyonzwa, kwa hiyo ΔH = 679 − 864 = −185 kJ kwa moli.",
  },
  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "sentimita 1", value: "6 kwa 1", weight: 1 },
        { label: "sentimita 2", value: "3 kwa 1", weight: 0.5 },
      ],
    },
    description:
      "Picha zinaonyesha uwiano wa eneo la uso kwa ujazo. Kipande cha sentimita 1 kwa kila upande kina eneo la uso la sm² 6 na ujazo wa sm³ 1, uwiano wa 6 kwa 1. Kipande cha sentimita 2 kwa kila upande kina eneo la uso la sm² 24 na ujazo wa sm³ 8, uwiano wa 3 kwa 1. Kipande kikubwa kina eneo dogo zaidi kwa kila kipimo cha ujazo.",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "hafifu", value: "polepole", weight: 0.3 },
        { label: "zaidi", value: "kasi zaidi", weight: 0.7 },
        { label: "mkali sana", value: "haibadiliki", weight: 0.7 },
      ],
    },
    description:
      "Kasi ya usanisinuru mwanga unapozidi kuwa mkali. Kasi hupanda mwanzoni, kisha huacha kupanda: kitu kingine, kama kaboni dioksidi au halijoto, ndicho kinachozuia sasa.",
  },
};
