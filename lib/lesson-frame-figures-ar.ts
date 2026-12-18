import type { FrameFigure } from "./lesson-frame-figures";

/** Arabic frame drawings for the 24 Arabic draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English frames exactly. Labels stay
 *  short so they fit inside a 320 px frame. */
export const ARABIC_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "مئات", value: "400", weight: 1 },
        { label: "عشرات", value: "50", weight: 0.125 },
        { label: "آحاد", value: "2", weight: 0.04 },
      ],
    },
    description:
      "العدد 452 مقسوم حسب القيمة المكانية، بالتناسب. عمود المئات يحمل 400، وعمود العشرات يحمل 50، وعمود الآحاد يحمل 2. كل عمود يساوي عشرة أمثال قيمة العمود الذي على يمينه، لذلك تتجمع الأجزاء لتكوّن 452.",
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
      "مصفوفتان كلتاهما تستعمل صفوفًا من 4. ثلاثة صفوف من 4 تصنع 12. وخمسة صفوف من 4 تصنع 20. كل صف إضافي يضيف 4 إلى الناتج.",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "البداية", value: "5", weight: 0.625 },
        { label: "النتيجة", value: "8", weight: 1 },
      ],
    },
    description:
      "الحساب 5 − (−3) يسأل عن حركة من 5 ثلاث خطوات إلى اليمين. فتستقر عند 8. طرح عدد سالب يساوي جمع مقداره: 5 + 3 = 8. يرسم الشريطان القيمة الابتدائية والنتيجة بالتناسب.",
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
      "مقارنة 3/4 بـ 2/3 بأجزاء من اثني عشر. 3/4 تساوي 9/12. و2/3 تساوي 8/12. و9/12 أكبر من 8/12، لذلك 3/4 هي الكسر الأكبر.",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "قسمة 2/3 على 1/6 تسأل عن عدد الأجزاء من 1/6 التي تتسع في 2/3. يقسم الشريط 2/3 إلى أربعة أجزاء متساوية كل منها 1/6. أربعة أجزاء من 1/6 تصنع 2/3، لأن 4 ضرب 1/6 يساوي 4/6 الذي يختزل إلى 2/3. لذلك الجواب 4.",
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
      "يحصي الشريطان عوامل 24 و36. لـ 24 ثمانية عوامل ولـ 36 تسعة عوامل. وتحليل كل منهما إلى عوامل أولية يختلف: 24 = 2³ × 3 و36 = 2² × 3². القاسم المشترك الأكبر هو 2² × 3 أي 12، والمضاعف المشترك الأصغر هو 2³ × 3² أي 72.",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "الأول", value: "0.45", weight: 0.9 },
        { label: "الثاني", value: "0.50", weight: 1 },
      ],
    },
    description:
      "قارن 0.45 بـ 0.5. اكتب 0.5 على صورة 0.50 لتتساوى منزلتان عشريتان. في 0.45 الرقم 4 في منزلة الأعشار والرقم 5 في منزلة الأجزاء من مائة. وفي 0.50 الرقم 5 في منزلة الأعشار والرقم 0 في منزلة الأجزاء من مائة. بما أن 50 أكبر من 45 في منزلة الأجزاء من مائة، فإن 0.5 هو العدد الأكبر. يرسم الشريطان القيمتين بالتناسب.",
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
      "سعران متجاوران. £40 يصير £34، و£400 يصير £340. الخصم هو النسبة نفسها من كل سعر. والسعران الأصليان ليسا متساويين.",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "كما كُتب", value: "14", weight: 0.7 },
        { label: "بأقواس", value: "20", weight: 1 },
      ],
    },
    description:
      "في 2 + 3 × 4 يُنفَّذ الضرب قبل الجمع. لذلك 3 × 4 تساوي 12، و2 + 12 تساوي 14. الأقواس تغيّر الترتيب: (2 + 3) × 4 تساوي 5 × 4 أي 20. يرسم الشريطان النتيجتين بالتناسب.",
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
      "قوتان للعدد 2. 2 للقوة 9 تساوي 512. و2 للقوة 10 تساوي 1024. كل خطوة صعود في القوة تضاعف القيمة، لأن 2 ضرب 512 يساوي 1024. القوة تحسب عدد تكرار الأساس، لذلك 2 للقوة 10 تعني عشرة من 2 مضروبة معًا.",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "شريط واحد مقسوم إلى جزأين، 3x و4. الشريط كله 3x + 4، لذلك 4 جزء من الطول ولا يمكن حذفه.",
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
      "اختبر فك 4(2x − 5) عند x = 5. الفك الصحيح هو 8x − 20، الذي يعطي 40 − 20 = 20. والفك الخاطئ 8x − 5 يعطي 40 − 5 = 35. فقط 8x − 20 يوافق أربعة أمثال خمسة أي 20.",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "شريط واحد للمعادلة 3x + 5 = 20. الشريط كله 20. أحد الجزأين هو 5، لذلك الباقي 3x يساوي 20 ناقص 5 أي 15. اقسم 15 على 3 تحصل على x = 5.",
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
      "النقطة (3، 4). الإحداثي السيني 3، لذلك تحرك 3 خطوات إلى اليمين. والإحداثي الصادي 4، لذلك تحرك 4 خطوات إلى الأعلى. تبديل العددين يعطي (4، 3): 4 إلى اليمين و3 إلى الأعلى. وهذه نقطة مختلفة.",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "تغير y", value: "8", weight: 1 },
        { label: "تغير x", value: "4", weight: 0.5 },
      ],
    },
    description:
      "المستقيم يمر بالنقطتين (2، 5) و(6، 13). الصعود هو 13 ناقص 5 أي 8. والمسافة الأفقية هي 6 ناقص 2 أي 4. الميل هو الصعود على المسافة الأفقية: 8 قسمة 4 أي 2.",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "الحد الأوسط في (x + 2)(x + 3) هو 5x. يأتي من x ضرب 3 أي 3x، ومن 2 ضرب x أي 2x. يقسم الشريط 5x إلى 2x و3x، و2 + 3 تساوي 5. والثابت 6 هو 2 ضرب 3.",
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
      "جذران أصمّان. الجذر التربيعي لـ 36 هو 6. والجذر التربيعي لـ 72 هو 6 ضرب الجذر التربيعي لـ 2، لأن 72 تساوي 36 ضرب 2. √72 تقارب 8.49، لذلك شريطه أطول. و6 قسمة 8.49 تقارب 0.707، أي 1 على √2.",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "الحد الأوسط في مربع (x + 3) هو 6x. ينقسم إلى 3x و3x، جزء من كل قوس. و3x زائد 3x يساوي 6x. والحد الثابت هو 3 ضرب 3 أي 9، لذلك مربع (x + 3) يساوي x² + 6x + 9.",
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
      "مقاومة قيمتها 4 أوم. عند فرق جهد 12 فولت يكون التيار 12 قسمة 4 أي 3 أمبير. وعند فرق جهد 6 فولت يكون التيار 6 قسمة 4 أي 1.5 أمبير. تنصيف فرق الجهد ينصّف التيار.",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "مول 0.20", weight: 0.8 },
        { label: "10.0 g", value: "مول 0.25", weight: 1 },
      ],
    },
    description:
      "الكتلة المولية لهيدروكسيد الصوديوم NaOH بالتناسب هي 40. مول واحد من NaOH كتلته 40 g. لذلك 8.0 g تساوي 8.0 قسمة 40 أي 0.20 مول. و10.0 g تساوي 10.0 قسمة 40 أي 0.25 مول. يرسم الشريطان الكتلتين بالتناسب.",
  },
  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "مول 2", weight: 0.66 },
        { label: "O₂", value: "مول 1", weight: 0.33 },
        { label: "H₂O", value: "مول 2", weight: 0.66 },
      ],
    },
    description:
      "النسبة في 2H₂ + O₂ تعطي 2H₂O. مولان من الهيدروجين يحتاجان مولًا واحدًا من الأكسجين، وينتجان مولين من الماء. المعاملات هي نسبة الكميات.",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "المكسورة", value: "679", weight: 0.7858796296296297 },
        { label: "المتكوّنة", value: "864", weight: 1 },
      ],
    },
    description:
      "طاقات الروابط في H₂ + Cl₂ → 2HCl بوحدة kJ لكل مول. الروابط المكسورة: 436 + 243 = 679. والروابط المتكوّنة: 2 × 432 = 864. الطاقة المتحررة أكبر من الطاقة الممتصة، لذلك ΔH = 679 − 864 = −185 kJ لكل مول.",
  },
  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 سم", value: "6 : 1", weight: 1 },
        { label: "2 سم", value: "3 : 1", weight: 0.5 },
      ],
    },
    description:
      "يرسم الشريطان نسبة مساحة السطح إلى الحجم. المكعب الذي طول ضلعه 1 سم مساحة سطحه 6 cm² وحجمه 1 cm³، أي نسبة 6 إلى 1. والمكعب الذي طول ضلعه 2 سم مساحة سطحه 24 cm² وحجمه 8 cm³، أي نسبة 3 إلى 1. المكعب الأكبر له مساحة أقل لكل وحدة حجم.",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "خفيف", value: "أبطأ", weight: 0.3 },
        { label: "أقوى", value: "أسرع", weight: 0.7 },
        { label: "شديد جدًا", value: "ثابت", weight: 0.7 },
      ],
    },
    description:
      "سرعة البناء الضوئي كلما ازداد شدة الضوء. ترتفع في البداية ثم تتوقف عن الارتفاع: عامل آخر، مثل ثاني أكسيد الكربون أو درجة الحرارة، هو المحدد الآن.",
  },
};
