import type { FrameFigure } from "./lesson-frame-figures";

/** Amharic frame drawings for the 24 Amharic draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English and Hausa frames exactly.
 *  Labels stay short so they fit inside a 320 px frame. */
export const AMHARIC_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "መቶ", value: "400", weight: 1 },
        { label: "አስር", value: "50", weight: 0.125 },
        { label: "አንድ", value: "2", weight: 0.04 },
      ],
    },
    description:
      "ቁጥር 452 በቦታ እሴቱ መሠረት ተከፍሏል። የመቶዎች ቦታ 400፣ የአስሮች ቦታ 50 እና የአንዶች ቦታ 2 ይይዛል። እያንዳንዱ ቦታ ከቀኝ ያለው ቦታ አሥር እጥፍ ነው፣ ስለዚህ ክፍሎቹ ተደምረው 452 ይሆናሉ።",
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
      "በእያንዳንዱ ረድፍ 4 አሉ። የ4 ሦስት ረድፎች 12 ይሆናሉ። የ4 አምስት ረድፎች 20 ይሆናሉ። እያንዳንዱ ቀጣይ ረድፍ በምርቱ ላይ 4 ይጨምራል።",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "መነሻ", value: "5", weight: 0.625 },
        { label: "ውጤት", value: "8", weight: 1 },
      ],
    },
    description:
      "5 − (−3) ማለት ከ5 ወደ ቀኝ ሦስት ደረጃዎች ሲሄዱ የሚደርሱበት ቦታ ነው። በዚያም 8 ያገኛሉ። አሉታዊ ቁጥር መቀነስ እሴቱን መጨመር ነው፦ 5 + 3 = 8። ሁለቱ ብሎኖች መነሻውንና ውጤቱን በተመጣጣኝ ያሳያሉ።",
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
      "3/4 እና 2/3ን በአሥራ ሁለት ክፍሎች አወዳድሩ። 3/4 = 9/12። 2/3 = 8/12። 9/12 ከ8/12 ይበልጣል፣ ስለዚህ 3/4 የበለጠው ክፍልፋይ ነው።",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "2/3ን በ1/6 ማካፈል ማለት በ2/3 ውስጥ ስንት የ1/6 ክፍሎች እንዳሉ መጠየቅ ነው። ብሎኑ 2/3ን በእኩል የ1/6 አራት ክፍሎች ይከፍለዋል። አራት የ1/6 ክፍሎች 2/3 ይሆናሉ፣ ምክንያቱም 4 × 1/6 = 4/6 ሲሆን ወደ 2/3 ይቀላል። ስለዚህ መልሱ 4 ነው።",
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
      "ብሎኖቹ የ24 እና የ36 አካፋዮችን ይቆጥራሉ። 24 ስምንት አካፋዮች አሉት፣ 36 ዘጠኝ አካፋዮች አሉት። ዋና አካፋዮቻቸው ይለያያሉ፦ 24 = 2³ × 3 እና 36 = 2² × 3²። ትልቁ የጋራ አካፋይ 2² × 3 ማለት 12 ነው፣ ትንሹ የጋራ ብዜት ደግሞ 2³ × 3² ማለት 72 ነው።",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "የመጀመሪያ", value: "0.45", weight: 0.9 },
        { label: "ሁለተኛ", value: "0.50", weight: 1 },
      ],
    },
    description:
      "0.45 እና 0.5ን ያወዳድሩ። የአስርዮሽ ቦታዎችን ለማስተካከል 0.5ን 0.50 ብለው ይጻፉ። በ0.45 በአስርዮች ቦታ 4 እና በመቶኛዎች ቦታ 5 አሉ። በ0.50 በአስርዮች ቦታ 5 እና በመቶኛዎች ቦታ 0 አሉ። 50 ከ45 ይበልጣል፣ ስለዚህ 0.5 ትልቁ ቁጥር ነው። ሁለቱ ብሎኖች ሁለቱን እሴቶች በተመጣጣኝ ያሳያሉ።",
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
      "ሁለት ዋጋዎች አጠገብ አጠገብ። £40 ወደ £34 ቀንሷል፣ £400 ደግሞ ወደ £340 ቀንሷል። ቅናሹ የእያንዳንዱ ዋጋ እኩል ክፍል ነው። የመነሻ ዋጋዎቹ እኩል አይደሉም።",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "እንደተጻፈ", value: "14", weight: 0.7 },
        { label: "በቅንፍ", value: "20", weight: 1 },
      ],
    },
    description:
      "በ2 + 3 × 4 ውስጥ ማባዛት መጀመሪያ ይሠራል። ስለዚህ 3 × 4 = 12፣ ከዚያ 2 + 12 = 14። ቅንፍ ቅደም ተከተሉን ይለውጣል፦ (2 + 3) × 4 = 5 × 4 = 20። ሁለቱ ብሎኖች ውጤቶቹን በተመጣጣኝ ያሳያሉ።",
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
      "የ2 ሁለት ኃይሎች። 2 ወደ 9 ኃይል = 512። 2 ወደ 10 ኃይል = 1024። ኃይሉ አንድ ደረጃ ሲጨምር እሴቱ እጥፍ ይሆናል፣ ምክንያቱም 2 × 512 = 1024። ኃይሉ መሠረቱን የተደጋገመ ማባዛት ይቆጥራል፣ ስለዚህ 2 ወደ 10 ኃይል ማለት 2ን አሥር ጊዜ ማባዛት ነው።",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "አንድ ብሎክ በሁለት ክፍሎች፣ 3x እና 4። ሙሉው ብሎክ 3x + 4 ነው፣ ስለዚህ 4 ራሱን የቻለ ክፍል ነው።",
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
      "የ4(2x − 5) ማስፋፋትን በx = 5 ላይ ያረጋግጡ። ትክክለኛው ማስፋፋት 8x − 20 ሲሆን 40 − 20 = 20 ይሰጣል። የተሳሳተው ማስፋፋት 8x − 5 ሲሆን 40 − 5 = 35 ይሰጣል። 8x − 20 ብቻ ከ4 × 5 ማለት 20 ጋር ይስማማል።",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "ለእኩልታው 3x + 5 = 20 አንድ ብሎክ። ሙሉው ብሎክ 20 ነው። አንዱ ክፍል 5 ነው፣ ስለዚህ ቀሪው 3x = 20 − 5 = 15 ነው። 15ን በ3 ያካፍሉ፣ x = 5 ያገኛሉ።",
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
      "ነጥብ (3, 4)። x-አስተባባሪው 3 ነው፣ ስለዚህ 3 ቦታ ወደ ቀኝ እንሄዳለን። y-አስተባባሪው 4 ነው፣ ስለዚህ 4 ቦታ ወደ ላይ እንሄዳለን። ቁጥሮቹ ከተቀያየሩ (4, 3) ይሆናል፦ 4 ወደ ቀኝና 3 ወደ ላይ። ይህ ሌላ ነጥብ ነው።",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "የy ለውጥ", value: "8", weight: 1 },
        { label: "የx ለውጥ", value: "4", weight: 0.5 },
      ],
    },
    description:
      "መስመሩ በ(2, 5) እና በ(6, 13) ነጥቦች ያልፋል። ቀጥ ያለ ለውጥ 13 − 5 = 8 ነው። አግድም ለውጥ 6 − 2 = 4 ነው። ቅልጥፍና ቀጥ ያለ ለውጥ በአግድም ለውጥ የተካፈለ ነው፦ 8 ÷ 4 = 2።",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "የ(x + 2)(x + 3) መካከለኛ ቃል 5x ነው። ከx × 3 ማለት 3x እና ከ2 × x ማለት 2x ይመጣል። ብሎኩ 5xን በ2x እና በ3x ይከፍለዋል፣ 2 + 3 = 5። ቋሚው 6 ከ2 × 3 ነው።",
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
      "ሁለት ሱርዶች። የ36 ካሬ ሥር 6 ነው። የ72 ካሬ ሥር የ6 × 2 ካሬ ሥር ነው፣ ምክንያቱም 72 = 36 × 2። √72 በግምት 8.49 ነው፣ ስለዚህ ብሎኩ ይረዝማል። 6 ÷ 8.49 በግምት 0.707 ነው፣ ማለት 1/√2።",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "የ(x + 3)² መካከለኛ ቃል 6x ነው። ወደ 3x እና 3x ይከፈላል፣ እያንዳንዱ ከአንድ ቅንፍ። 3x + 3x = 6x። ቋሚው 3 × 3 = 9 ነው፣ ስለዚህ (x + 3)² = x² + 6x + 9።",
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
      "ተቃውሞ 4 ኦም ነው። በ12 ቮልት የኃይል ልዩነት ጊዜ ጅረቱ 12 ÷ 4 = 3 አምፔር ነው። በ6 ቮልት ጊዜ ጅረቱ 6 ÷ 4 = 1.5 አምፔር ነው። የኃይል ልዩነቱ ግማሽ ሲሆን ጅረቱም ግማሽ ይሆናል።",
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
      "የሶዲየም ሃይድሮክሳይድ NaOH የሞል ብዛት 40 ነው። አንድ ሞል NaOH 40 ግራም ነው። ስለዚህ 8.0 g = 8.0 ÷ 40 = 0.20 mol። 10.0 g = 10.0 ÷ 40 = 0.25 mol። ሁለቱ ብሎኖች ሁለቱን ብዛቶች በተመጣጣኝ ያሳያሉ።",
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
      "የ2H₂ + O₂ → 2H₂O ምጣኔ። ለ2 ሞል ሃይድሮጅን 1 ሞል ኦክስጅን ያስፈልጋል፣ እና 2 ሞል ውሃ ይፈጠራል። ኮፊሸንቶቹ የመጠን ምጣኔን ያሳያሉ።",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "የተሰበሩ ቦንዶች", value: "679", weight: 0.7858796296296297 },
        { label: "የተፈጠሩ ቦንዶች", value: "864", weight: 1 },
      ],
    },
    description:
      "የH₂ + Cl₂ → 2HCl የቦንድ ኃይል በኪሎጁል በአንድ ሞል። የተሰበሩ ቦንዶች፦ 436 + 243 = 679። የተፈጠሩ ቦንዶች፦ 2 × 432 = 864። ቦንድ ሲፈጠር ተጨማሪ ኃይል ይወጣል፣ ስለዚህ ΔH = 679 − 864 = −185 ኪሎጁል በአንድ ሞል።",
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
      "ብሎኖቹ የገጽ ስፋት እና የመጠን ምጣኔን ያሳያሉ። 1 ሴ.ሜ ጎን ያለው ኪዩብ 6 ካሬ ሴ.ሜ ገጽ ስፋትና 1 ኪዩብ ሴ.ሜ መጠን አለው፣ ማለት 6 : 1። 2 ሴ.ሜ ጎን ያለው ኪዩብ 24 ካሬ ሴ.ሜ ገጽ ስፋትና 8 ኪዩብ ሴ.ሜ መጠን አለው፣ ማለት 3 : 1። ትልቁ ኪዩብ በእያንዳንዱ የመጠን ክፍል ትንሽ ገጽ ስፋት አለው።",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "ጥቂት ብርሃን", value: "ቀስ", weight: 0.3 },
        { label: "መካከለኛ ብርሃን", value: "ፈጣን", weight: 0.7 },
        { label: "ብዙ ብርሃን", value: "ቀጥተኛ", weight: 0.7 },
      ],
    },
    description:
      "ብርሃን ሲጨምር ፎቶሲንቴሲስ የሚደረግበት ፍጥነት። ፍጥነቱ መጀመሪያ ይጨምራል፣ ከዚያ መጨመር ያቆማል፦ በዚያን ጊዜ እንደ ካርቦን ዳይኦክሳይድ ወይም የሙቀት መጠን ያሉ ሌላ ነገር ወሳኝ ይሆናል።",
  },
};
