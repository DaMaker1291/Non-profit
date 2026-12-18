import type { FrameFigure } from "./lesson-frame-figures";

/** Hindi frame drawings for the 24 Hindi draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English frames exactly. Labels stay
 *  short so they fit inside a 320 px frame. */
export const HINDI_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "सैकड़े", value: "400", weight: 1 },
        { label: "दहाई", value: "50", weight: 0.125 },
        { label: "इकाई", value: "2", weight: 0.04 },
      ],
    },
    description:
      "संख्या 452 स्थानीय मान के अनुसार अनुपात में बाँटी गई है। सैकड़े के स्थान पर 400, दहाई के स्थान पर 50 और इकाई के स्थान पर 2 है। हर स्थान अपने दाएँ स्थान के मान का दस गुना है, इसलिए ये भाग मिलकर 452 बनाते हैं।",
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
      "दोनों सारणियों में 4 के पंक्तियाँ हैं। 4 की 3 पंक्तियाँ 12 बनाती हैं। 4 की 5 पंक्तियाँ 20 बनाती हैं। हर अगली पंक्ति गुणनफल में 4 जोड़ती है।",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "शुरुआत", value: "5", weight: 0.625 },
        { label: "परिणाम", value: "8", weight: 1 },
      ],
    },
    description:
      "5 − (−3) पूछता है 5 से दाईं ओर तीन कदम चलने पर कहाँ पहुँचेंगे। वहाँ 8 मिलता है। ऋणात्मक संख्या घटाना उसके परिमाण को जोड़ना है: 5 + 3 = 8। दोनों पट्टियाँ आरंभिक मान और परिणाम को अनुपात में दिखाती हैं।",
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
      "3/4 और 2/3 की बारहवें भागों में तुलना। 3/4 = 9/12 है। 2/3 = 8/12 है। 9/12, 8/12 से बड़ा है, इसलिए 3/4 बड़ा भिन्न है।",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "2/3 को 1/6 से भाग देने का अर्थ है, 2/3 में 1/6 के कितने भाग आते हैं। पट्टी 2/3 को 1/6 के चार बराबर भागों में बाँटती है। 1/6 के चार भाग 2/3 बनाते हैं, क्योंकि 4 × 1/6 = 4/6, जो घटकर 2/3 बनता है। इसलिए उत्तर 4 है।",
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
      "पट्टियाँ 24 और 36 के गुणनखंड गिनती हैं। 24 के आठ गुणनखंड और 36 के नौ गुणनखंड हैं। दोनों का अभाज्य गुणनखंडन अलग है: 24 = 2³ × 3 और 36 = 2² × 3²। महत्तम समापवर्तक 2² × 3 यानी 12 है, और लघुत्तम समापवर्त्य 2³ × 3² यानी 72 है।",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "पहला", value: "0.45", weight: 0.9 },
        { label: "दूसरा", value: "0.50", weight: 1 },
      ],
    },
    description:
      "0.45 और 0.5 की तुलना। दोनों दशमलव स्थान बराबर करने के लिए 0.5 को 0.50 लिखिए। 0.45 में दशांश स्थान पर 4 और शतांश स्थान पर 5 है। 0.50 में दशांश स्थान पर 5 और शतांश स्थान पर 0 है। शतांश में 50, 45 से बड़ा है, इसलिए 0.5 बड़ी संख्या है। पट्टियाँ दोनों मान अनुपात में दिखाती हैं।",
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
      "दो कीमतें साथ-साथ। £40 घटकर £34 होती है, और £400 घटकर £340 होती है। छूट हर कीमत का समान भाग है। शुरुआती कीमतें समान नहीं हैं।",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "जैसा लिखा", value: "14", weight: 0.7 },
        { label: "कोष्ठक से", value: "20", weight: 1 },
      ],
    },
    description:
      "2 + 3 × 4 में गुणा पहले होता है। इसलिए 3 × 4 = 12, और 2 + 12 = 14। कोष्ठक क्रम बदल देते हैं: (2 + 3) × 4 = 5 × 4 = 20। दोनों पट्टियाँ परिणाम अनुपात में दिखाती हैं।",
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
      "2 की दो घातें। 2 की घात 9 = 512 है। 2 की घात 10 = 1024 है। घात में हर एक कदम ऊपर जाने पर मान दोगुना होता है, क्योंकि 2 × 512 = 1024। घात आधार की पुनरावृत्ति गिनती है, इसलिए 2 की घात 10 का अर्थ है 2 को दस बार गुणा करना।",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "एक पट्टी दो भागों में, 3x और 4। पूरी पट्टी 3x + 4 है, इसलिए 4 लंबाई का भाग है और उसे छोड़ा नहीं जा सकता।",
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
      "x = 5 पर 4(2x − 5) के विस्तार की जाँच। सही विस्तार 8x − 20 है, जो 40 − 20 = 20 देता है। गलत विस्तार 8x − 5, 40 − 5 = 35 देता है। केवल 8x − 20 ही 4 × 5 यानी 20 से मेल खाता है।",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "समीकरण 3x + 5 = 20 के लिए एक पट्टी। पूरी पट्टी 20 है। एक भाग 5 है, इसलिए बाकी 3x = 20 − 5 = 15 है। 15 को 3 से भाग देने पर x = 5 मिलता है।",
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
      "बिंदु (3, 4)। x-निर्देशांक 3 है, इसलिए दाईं ओर 3 स्थान जाइए। y-निर्देशांक 4 है, इसलिए ऊपर 4 स्थान जाइए। संख्याएँ बदलने पर (4, 3) मिलता है: 4 दाएँ और 3 ऊपर। वह अलग बिंदु है।",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "y में बदलाव", value: "8", weight: 1 },
        { label: "x में बदलाव", value: "4", weight: 0.5 },
      ],
    },
    description:
      "रेखा (2, 5) और (6, 13) से गुज़रती है। ऊर्ध्वाधर बदलाव 13 − 5 = 8 है। क्षैतिज बदलाव 6 − 2 = 4 है। ढाल ऊर्ध्वाधर बदलाव बटा क्षैतिज बदलाव है: 8 ÷ 4 = 2।",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "(x + 2)(x + 3) का मध्य पद 5x है। यह x × 3 यानी 3x और 2 × x यानी 2x से आता है। पट्टी 5x को 2x और 3x में बाँटती है, और 2 + 3 = 5 है। अचर 6, 2 × 3 है।",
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
      "दो करणी। 36 का वर्गमूल 6 है। 72 का वर्गमूल 6 × 2 का वर्गमूल है, क्योंकि 72 = 36 × 2। √72 लगभग 8.49 है, इसलिए उसकी पट्टी लंबी है। 6 ÷ 8.49 लगभग 0.707 है, यानी 1/√2।",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "(x + 3)² का मध्य पद 6x है। यह 3x और 3x में बँटता है, हर कोष्ठक से एक। 3x + 3x = 6x है। अचर पद 3 × 3 = 9 है, इसलिए (x + 3)² = x² + 6x + 9 है।",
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
      "4 ओम का प्रतिरोध। 12 वोल्ट विभवांतर पर विद्युत धारा 12 ÷ 4 = 3 एम्पियर है। 6 वोल्ट विभवांतर पर विद्युत धारा 6 ÷ 4 = 1.5 एम्पियर है। विभवांतर आधा करने पर धारा भी आधी हो जाती है।",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "0.20 मोल", weight: 0.8 },
        { label: "10.0 g", value: "0.25 मोल", weight: 1 },
      ],
    },
    description:
      "सोडियम हाइड्रॉक्साइड NaOH का मोलर द्रव्यमान 40 है। NaOH के एक मोल का द्रव्यमान 40 g है। इसलिए 8.0 g = 8.0 ÷ 40 = 0.20 मोल है। 10.0 g = 10.0 ÷ 40 = 0.25 मोल है। पट्टियाँ दोनों द्रव्यमान अनुपात में दिखाती हैं।",
  },
  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "2 मोल", weight: 0.66 },
        { label: "O₂", value: "1 मोल", weight: 0.33 },
        { label: "H₂O", value: "2 मोल", weight: 0.66 },
      ],
    },
    description:
      "2H₂ + O₂ → 2H₂O में अनुपात। हाइड्रोजन के 2 मोल को ऑक्सीजन के 1 मोल की ज़रूरत है, और वे पानी के 2 मोल बनाते हैं। गुणांक मात्राओं का अनुपात हैं।",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "टूटे बंध", value: "679", weight: 0.7858796296296297 },
        { label: "बने बंध", value: "864", weight: 1 },
      ],
    },
    description:
      "H₂ + Cl₂ → 2HCl के लिए बंध ऊर्जाएँ, kJ प्रति मोल में। टूटे बंध: 436 + 243 = 679। बने बंध: 2 × 432 = 864। बने बंधों में ऊर्जा अधिक निकलती है, इसलिए ΔH = 679 − 864 = −185 kJ प्रति मोल।",
  },
  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 सेमी", value: "6 : 1", weight: 1 },
        { label: "2 सेमी", value: "3 : 1", weight: 0.5 },
      ],
    },
    description:
      "पट्टियाँ पृष्ठीय क्षेत्रफल और आयतन का अनुपात दिखाती हैं। 1 सेमी भुजा वाले घन का पृष्ठीय क्षेत्रफल 6 cm² और आयतन 1 cm³ है, यानी 6 : 1। 2 सेमी भुजा वाले घन का पृष्ठीय क्षेत्रफल 24 cm² और आयतन 8 cm³ है, यानी 3 : 1। बड़े घन में हर इकाई आयतन के लिए कम पृष्ठीय क्षेत्रफल है।",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "कम रोशनी", value: "धीमी", weight: 0.3 },
        { label: "तेज़ रोशनी", value: "तेज़", weight: 0.7 },
        { label: "बहुत तेज़", value: "स्थिर", weight: 0.7 },
      ],
    },
    description:
      "प्रकाश तेज़ होने पर प्रकाश संश्लेषण की दर। दर पहले बढ़ती है, फिर बढ़ना रुक जाती है: अब कोई और कारक, जैसे कार्बन डाइऑक्साइड या तापमान, सीमाकारी है।",
  },
};
