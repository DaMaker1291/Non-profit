import type { FrameFigure } from "./lesson-frame-figures";

/** Bengali frame drawings for the 24 Bengali draft lessons. Labels and
 *  screen-reader descriptions use the same school vocabulary as the lessons;
 *  geometry, weights and numbers match the English and Hindi frames exactly.
 *  Labels stay short so they fit inside a 320 px frame. */
export const BENGALI_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "শতক", value: "400", weight: 1 },
        { label: "দশক", value: "50", weight: 0.125 },
        { label: "একক", value: "2", weight: 0.04 },
      ],
    },
    description:
      "সংখ্যা 452 স্থানীয় মান অনুযায়ী অনুপাতে ভাগ করা হয়েছে। শতকের ঘরে 400, দশকের ঘরে 50 ও এককের ঘরে 2 আছে। প্রতিটি ঘর তার ডান পাশের ঘরের দশ গুণ, তাই এই অংশগুলো মিলে 452 হয়।",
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
      "দুটি সারিতে 4 করে আছে। 4-এর 3টি সারি 12 হয়। 4-এর 5টি সারি 20 হয়। প্রতিটি পরের সারি গুণফলে 4 যোগ করে।",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "শুরু", value: "5", weight: 0.625 },
        { label: "ফলাফল", value: "8", weight: 1 },
      ],
    },
    description:
      "5 − (−3) মানে 5 থেকে ডান দিকে তিন ধাপ গেলে কোথায় পৌঁছাব। সেখানে 8 পাওয়া যায়। ঋণাত্মক সংখ্যা বিয়োগ করা তার মান যোগ করা: 5 + 3 = 8। দুটি দণ্ড শুরুর মান ও ফলাফলকে অনুপাতে দেখায়।",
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
      "3/4 ও 2/3-এর তুলনা বারো ভাগে। 3/4 = 9/12। 2/3 = 8/12। 9/12 বড় 8/12-এর চেয়ে, তাই 3/4 বড় ভগ্নাংশ।",
  },
  "fraction-ops": {
    spec: {
      kind: "bar-parts",
      parts: ["1/6", "1/6", "1/6", "1/6"],
      weights: [1, 1, 1, 1],
      total: "2/3",
    },
    description:
      "2/3-কে 1/6 দিয়ে ভাগ মানে 2/3-এর মধ্যে 1/6-এর কতগুলো অংশ আছে। দণ্ডটি 2/3-কে 1/6-এর চারটি সমান অংশে ভাগ করে। 1/6-এর চারটি অংশ 2/3 হয়, কারণ 4 × 1/6 = 4/6, যা কমে 2/3 হয়। তাই উত্তর 4।",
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
      "দণ্ডগুলো 24 ও 36-এর গুণনীয়ক গোনে। 24-এর আটটি গুণনীয়ক ও 36-এর নয়টি গুণনীয়ক আছে। দুটির মৌলিক উৎপাদক আলাদা: 24 = 2³ × 3 এবং 36 = 2² × 3²। গ.সা.গু. 2² × 3 অর্থাৎ 12, এবং ল.সা.গু. 2³ × 3² অর্থাৎ 72।",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "প্রথম", value: "0.45", weight: 0.9 },
        { label: "দ্বিতীয়", value: "0.50", weight: 1 },
      ],
    },
    description:
      "0.45 ও 0.5-এর তুলনা। দশমিক ঘর সমান করতে 0.5-কে 0.50 লিখি। 0.45-এ দশমাংশের ঘরে 4 ও শতাংশের ঘরে 5 আছে। 0.50-এ দশমাংশের ঘরে 5 ও শতাংশের ঘরে 0 আছে। শতাংশে 50 বড় 45-এর চেয়ে, তাই 0.5 বড় সংখ্যা। দুটি দণ্ড দুটি মান অনুপাতে দেখায়।",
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
      "দুটি দাম পাশাপাশি। £40 কমে £34 হয়, আর £400 কমে £340 হয়। ছাড় প্রতিটি দামের সমান অংশ। শুরুর দামগুলো সমান নয়।",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "যেমন লেখা", value: "14", weight: 0.7 },
        { label: "বন্ধনীতে", value: "20", weight: 1 },
      ],
    },
    description:
      "2 + 3 × 4-এ গুণ আগে হয়। তাই 3 × 4 = 12, আর 2 + 12 = 14। বন্ধনী ক্রম বদলে দেয়: (2 + 3) × 4 = 5 × 4 = 20। দুটি দণ্ড ফলাফল অনুপাতে দেখায়।",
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
      "2-এর দুটি ঘাত। 2-এর ঘাত 9 = 512। 2-এর ঘাত 10 = 1024। ঘাত এক ধাপ বাড়লে মান দ্বিগুণ হয়, কারণ 2 × 512 = 1024। ঘাত ভিত্তির পুনরাবৃত্ত গুণ গোনে, তাই 2-এর ঘাত 10 মানে 2-কে দশবার গুণ করা।",
  },
  "algebra-expressions": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "4"],
      weights: [3, 1],
      total: "3x + 4",
    },
    description:
      "একটি দণ্ড দুই ভাগে, 3x ও 4। পুরো দণ্ড 3x + 4, তাই 4 দৈর্ঘ্যের অংশ এবং তাকে বাদ দেওয়া যায় না।",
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
      "x = 5-এ 4(2x − 5)-এর বিস্তৃতি যাচাই। সঠিক বিস্তৃতি 8x − 20, যা 40 − 20 = 20 দেয়। ভুল বিস্তৃতি 8x − 5, 40 − 5 = 35 দেয়। কেবল 8x − 20-ই 4 × 5 অর্থাৎ 20-এর সঙ্গে মেলে।",
  },
  "linear-equations": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "5"],
      weights: [15, 5],
      total: "20",
    },
    description:
      "সমীকরণ 3x + 5 = 20-এর জন্য একটি দণ্ড। পুরো দণ্ড 20। একটি অংশ 5, তাই বাকি 3x = 20 − 5 = 15। 15-কে 3 দিয়ে ভাগ করলে x = 5 হয়।",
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
      "বিন্দু (3, 4)। ভুজ 3, তাই ডান দিকে 3 ঘর যাই। কোটি 4, তাই উপরে 4 ঘর যাই। সংখ্যা বদলালে (4, 3) হয়: 4 ডানে ও 3 উপরে। সেটি আলাদা বিন্দু।",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "y-এর বদল", value: "8", weight: 1 },
        { label: "x-এর বদল", value: "4", weight: 0.5 },
      ],
    },
    description:
      "রেখাটি (2, 5) ও (6, 13) বিন্দু দিয়ে যায়। উল্লম্ব পরিবর্তন 13 − 5 = 8। অনুভূমিক পরিবর্তন 6 − 2 = 4। ঢাল উল্লম্ব পরিবর্তন ভাগ অনুভূমিক পরিবর্তন: 8 ÷ 4 = 2।",
  },
  quadratics: {
    spec: {
      kind: "bar-parts",
      parts: ["2x", "3x"],
      weights: [2, 3],
      total: "5x",
    },
    description:
      "(x + 2)(x + 3)-এর মাঝের পদ 5x। এটি আসে x × 3 অর্থাৎ 3x এবং 2 × x অর্থাৎ 2x থেকে। দণ্ড 5x-কে 2x ও 3x-এ ভাগ করে, এবং 2 + 3 = 5। ধ্রুবক 6 হলো 2 × 3।",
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
      "দুটি করণী। 36-এর বর্গমূল 6। 72-এর বর্গমূল 6 × 2-এর বর্গমূল, কারণ 72 = 36 × 2। √72 প্রায় 8.49, তাই তার দণ্ড লম্বা। 6 ÷ 8.49 প্রায় 0.707, অর্থাৎ 1/√2।",
  },
  "completing-square": {
    spec: {
      kind: "bar-parts",
      parts: ["3x", "3x"],
      weights: [3, 3],
      total: "6x",
    },
    description:
      "(x + 3)²-এর মাঝের পদ 6x। এটি 3x ও 3x-এ ভাগ হয়, প্রতিটি বন্ধনী থেকে একটি। 3x + 3x = 6x। ধ্রুবক পদ 3 × 3 = 9, তাই (x + 3)² = x² + 6x + 9।",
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
      "4 ওহম রোধ। 12 ভোল্ট বিভব পার্থক্যে তড়িৎ প্রবাহ 12 ÷ 4 = 3 অ্যাম্পিয়ার। 6 ভোল্ট বিভব পার্থক্যে তড়িৎ প্রবাহ 6 ÷ 4 = 1.5 অ্যাম্পিয়ার। বিভব পার্থক্য অর্ধেক হলে তড়িৎ প্রবাহও অর্ধেক হয়।",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "0.20 মোল", weight: 0.8 },
        { label: "10.0 g", value: "0.25 মোল", weight: 1 },
      ],
    },
    description:
      "সোডিয়াম হাইড্রক্সাইড NaOH-এর মোলার ভর 40। NaOH-এর এক মোলের ভর 40 g। তাই 8.0 g = 8.0 ÷ 40 = 0.20 মোল। 10.0 g = 10.0 ÷ 40 = 0.25 মোল। দুটি দণ্ড দুটি ভর অনুপাতে দেখায়।",
  },
  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "2 মোল", weight: 0.66 },
        { label: "O₂", value: "1 মোল", weight: 0.33 },
        { label: "H₂O", value: "2 মোল", weight: 0.66 },
      ],
    },
    description:
      "2H₂ + O₂ → 2H₂O-এর অনুপাত। হাইড্রোজেনের 2 মোলের জন্য অক্সিজেনের 1 মোল দরকার, এবং তারা পানির 2 মোল তৈরি করে। সহগগুলো পরিমাণের অনুপাত।",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "ভাঙা বন্ধন", value: "679", weight: 0.7858796296296297 },
        { label: "তৈরি বন্ধন", value: "864", weight: 1 },
      ],
    },
    description:
      "H₂ + Cl₂ → 2HCl-এর বন্ধন শক্তি, kJ প্রতি মোলে। ভাঙা বন্ধন: 436 + 243 = 679। তৈরি বন্ধন: 2 × 432 = 864। তৈরি হওয়া বন্ধনে বেশি শক্তি নির্গত হয়, তাই ΔH = 679 − 864 = −185 kJ প্রতি মোল।",
  },
  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 সেমি", value: "6 : 1", weight: 1 },
        { label: "2 সেমি", value: "3 : 1", weight: 0.5 },
      ],
    },
    description:
      "দণ্ডগুলো পৃষ্ঠতলের ক্ষেত্রফল ও আয়তনের অনুপাত দেখায়। 1 সেমি বাহুর ঘনকের পৃষ্ঠতলের ক্ষেত্রফল 6 cm² ও আয়তন 1 cm³, অর্থাৎ 6 : 1। 2 সেমি বাহুর ঘনকের পৃষ্ঠতলের ক্ষেত্রফল 24 cm² ও আয়তন 8 cm³, অর্থাৎ 3 : 1। বড় ঘনকে প্রতি একক আয়তনে পৃষ্ঠতলের ক্ষেত্রফল কম।",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "কম আলো", value: "ধীর", weight: 0.3 },
        { label: "উজ্জ্বল", value: "দ্রুত", weight: 0.7 },
        { label: "খুব উজ্জ্বল", value: "স্থির", weight: 0.7 },
      ],
    },
    description:
      "আলোর তীব্রতা বাড়লে সালোকসংশ্লেষণের হার। হার আগে বাড়ে, তারপর বাড়া থেমে যায়: তখন অন্য কোনো উপাদান, যেমন কার্বন ডাইঅক্সাইড বা তাপমাত্রা, সীমায়ক।",
  },
};
