import type { FigureSpec } from "./types";

/** Bengali versions of the plan figure shown beside the Bengali lesson audio.
 *  Geometry and numbers match the English and Hindi plan figure; only labels
 *  and the caption are translated into school Bengali. Labels stay short for
 *  320 px. */
export const BENGALI_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "তিনটি চেয়ারের চারটি সারি, আয়ত হিসেবে। এর ক্ষেত্রফল 3 × 4 = 12, আর একই আয়তকে শুইয়ে দিলে 4 × 3 পাওয়া যায় — একই বারোটি চেয়ার, তাই গুণকগুলোর ক্রম গুণফল বদলায় না।",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "5 থেকে শুরু করো। −3 বিয়োগ মানে বাঁ দিকে যাওয়ার চল সরিয়ে নেওয়া, তাই যাত্রা ডান দিকে 8 পর্যন্ত যায় — চিহ্নের কারণে দিক বদলে যায়।",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "একটি পূর্ণ বৃত্তের তিন চতুর্থাংশ। পুরো বৃত্ত 1। ছায়াযুক্ত অংশ চারটি সমান ভাগের তিনটি। এক চতুর্থাংশ মানে একটি ভাগ। তিনটি ভাগ মিলে 3/4 হয়। চারটি ভাগ মিলে বৃত্ত পূর্ণ হয়।",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "2/3-কে ছয় ভাগে কাটা হয়েছে: একই ছায়াযুক্ত পরিমাণ ছয়টি সমান ভাগের চারটি, কারণ প্রতিটি 1/3-কে অর্ধেক করলে সংখ্যা দ্বিগুণ ও আকার অর্ধেক হয়। তাই 2/3 = 4/6 — এবং এখন 5/6 সরাসরি যোগ করা যায়, কারণ দুটিই ছয় ভাগে গোনা হয়।",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "6 × 6 আয়তের ক্ষেত্রফল 36: 6 × 6 = 36, তাই 6 দুইবার 36-এর গুণনীয়ক। অন্য গুণনীয়ক জোড়া 1 × 36, 2 × 18, 3 × 12 ও 4 × 9; প্রতিটি জোড়ার গুণফল 36, এবং 36-এর মৌলিক উৎপাদকে ভাঙা 2² × 3²।",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "আগে ঘাত", detail: "2² = 4" },
        { id: "multiply", label: "তারপর গুণ", detail: "4 × 4 = 16" },
        { id: "add", label: "শেষে যোগ", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "হিসাবের ক্রম একটি ক্রম, তালিকা নয়: প্রথমে ঘাত, তারপর গুণ, শেষে যোগ করলে একই রাশি 19 দেয়। ক্রম বদলালে আলাদা উত্তর আসে, তাই প্রবাহ উপর থেকে নিচে আঁকা হয়েছে।",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "x বাহুর বর্গের ক্ষেত্রফল x²: x × x = x²। একই ভিত্তির ঘাতগুলো গুণ করলে সূচক যোগ হয়, আর ঘাতের ঘাতে সূচক গুণ হয়।",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) ক্ষেত্রফল হিসেবে: তিনটি সারি, প্রতিটিতে x ও 4। অংশগুলো 3x ও 12 — 12 সেই পদ যা 3x + 4 লিখলে বাদ পড়ে।",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) চার অংশে আঁকা: x², 2x, 3x ও 6। উত্তরের মাঝের পদ দুই পাশের অংশের যোগ, আর একটি বাদ দিলেই x² + 6 দেখায়।",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 একটি দাঁড়িপাল্লা হিসেবে: এক দিকে তিনটি থলি ও 5, অন্য দিকে 20। দুই দিক থেকে 5 বিয়োগ করলে তিনটি থলির জন্য 15 থাকে — তাই একটি থলির মান 5।",
  },
  coordinates: {
    spec: {
      kind: "axes",
      xMin: -1,
      xMax: 4,
      yMin: -1,
      yMax: 6,
      points: [{ at: [0, 1] }, { at: [1, 3] }, { at: [2, 5] }],
      lines: [{ from: [-1, -1], to: [2.5, 6] }],
    },
    caption:
      "y = 2x + 1 আঁকা হয়েছে: (0, 1) থেকে ডান দিকে প্রতি 1 পা গেলে 2 উপরে ওঠে, তাই বিন্দুগুলো একটি সরলরেখায়। বাঁকা রেখা মানে তালিকার হিসাবে ভুল, নতুন আবিষ্কার নয়।",
  },
  "straight-lines": {
    spec: {
      kind: "axes",
      xMin: -1,
      xMax: 4,
      yMin: -3,
      yMax: 6,
      lines: [{ from: [-1, -3], to: [3, 5] }],
      points: [{ at: [0, -1], label: "c" }],
      gradient: { from: [1, 1], to: [3, 5] },
    },
    caption:
      "y = 2x − 1 এবং তার উপর ঢালের ত্রিভুজ আঁকা: 2 ডানে ও 4 উপরে, তাই ঢাল 4 ÷ 2 = 2। রেখাটি উল্লম্ব অক্ষকে c-তে ছেদ করে, শূন্যের এক নিচে — এটাই x-এর পরে থাকা সংখ্যা, অন্য অক্ষের ছেদবিন্দু নয়।",
  },
  quadratics: {
    spec: {
      kind: "axes",
      xMin: -6,
      xMax: 1,
      yMin: -2,
      yMax: 8,
      curve: { a: 1, b: 5, c: 6 },
      points: [{ at: [-2, 0] }, { at: [-3, 0] }],
      lines: [{ from: [-2.5, -2], to: [-2.5, 8], dashed: true }],
    },
    caption:
      "y = x² + 5x + 6 তার উৎপাদক থেকে আঁকা: এটি অনুভূমিক অক্ষকে −2 ও −3-এ ছেদ করে, এটাই দুই মূল দেয় উৎপাদকে ভাঙা, এবং ঠিক মাঝের বিন্দু-রেখায় বাঁকে। যে উত্তরের জোড়া সেই রেখা দিয়ে যায় না, সেটাই সেই জোড়া যেখানে বীজগণিতে ভুল হয়েছে।",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "50 ক্ষেত্রফলের বর্গ 25টি সমান বর্গে কাটা: প্রতিটি ছোট বর্গের ক্ষেত্রফল 2, তাই তার বাহু √2, আর বড় বর্গের প্রতিটি বাহুতে সেগুলোর পাঁচটি আছে। তাই √50 = 5√2 — বর্গমূল হলো বর্গের বাহু, আঁকা অবস্থায়।",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x আকৃতি হিসেবে: x × x-এর বর্গ ও 3 × x-এর দুটি পটি (প্রতিটি 3x), এবং যেখানে তারা মেলে না সেখানে একটি খালি কোণ। চিহ্নিত 9 সেই কোণ পূরণ করে, তাই x² + 6x + 9 = (x + 3)²।",
  },
  "electricity-circuits": {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 5,
      yMin: 0,
      yMax: 12,
      lines: [{ from: [0, 0], to: [4, 8] }],
      gradient: { from: [0, 0], to: [4, 8] },
    },
    caption:
      "স্থির রোধের জন্য তড়িৎ প্রবাহ ও বিভব পার্থক্যের লেখচিত্র: রেখাটি মূলবিন্দু দিয়ে যায় ও সরল, তাই V, I-এর সমানুপাতী। এই রেখার ঢাল হলো রোধ (8 V ÷ 4 A = 2 Ω)।",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "পানির এক মোলে 6.02 × 10²³ অণু আছে এবং তার ভর 18 g। মোল কণার গণনা, ভর নয়; মোলার ভর গণনা ও দাঁড়িপাল্লার মধ্যে সেতু।",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O কণা হিসেবে। বাঁ দিকে: হাইড্রোজেনের দুই অণু (চারটি H পরমাণু) ও অক্সিজেনের এক অণু (দুইটি O পরমাণু)। ডান দিকে: পানির দুই অণু, প্রতিটিতে একটি O ও দুটি H — আবার চারটি H ও দুইটি O। পরমাণু কেবল সাজানো হয়েছে, তৈরি বা নষ্ট হয়নি; সহগ 2 অণুর সংখ্যা দ্বিগুণ করে, তাই পরমাণুর গণনা বদলায় না।",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "H₂ + Cl₂ → 2HCl-এর শক্তি প্রোফাইল, উদাহরণ হিসেবে, মাপের জন্য নয়। উল্লম্ব অক্ষ শক্তি; R বিক্রিয়ক ও P উৎপাদ। শীর্ষটি সক্রিয়ণ অবস্থা, আর Eₐ সক্রিয়ণ শক্তি — যে বাধা সংঘর্ষকে পার হতে হয়। P, R-এর নিচে, তাই উৎপাদের এনথালপি কম: ΔH ঋণাত্মক এবং বিক্রিয়া তাপোৎপাদী। বাধাটি কেবল ভাব দেখানোর জন্য আঁকা, মাপা মান নয়।",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "উদ্ভিদ কোষ, উদাহরণ হিসেবে, মাপের জন্য নয়। 1 নিউক্লিয়াস, যা DNA রাখে; 2 সাইটোপ্লাজম, যেখানে বেশি বিক্রিয়া হয়; 3 বড় স্থায়ী রসধারা; 4 ক্লোরোপ্লাস্ট, যাতে ক্লোরোফিল থাকে; 5 মাইটোকন্ড্রিয়া, যেখানে সবাত শ্বসন শক্তি দেয়; 6 সেলুলোজের কোষপ্রাচীর, কোষঝিল্লির বাইরে। প্রাচীর আকার ও সহায়তা দেয়; ভেতরের পাতলা ঝিল্লিই সেই দরজা যা ভেতরে-বাইরে যাওয়া জিনিস বেছে নেয়।",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "আলোর তীব্রতা",
      yLabel: "সালোকসংশ্লেষণের হার",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "আলোর তীব্রতার সঙ্গে সালোকসংশ্লেষণের হার। আলো সীমায়ক থাকা অবস্থায় বিন্দুগুলো উপরে ওঠে, তারপর সমান হয়ে যায়: এরপর অন্য কোনো উপাদান, যেমন কার্বন ডাইঅক্সাইড বা তাপমাত্রা, সীমায়ক হয়।",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "চতুর্থাংশ",
      "showDegrees": false
    },
    "caption": "বৃত্তকলা সম্পূর্ণ বৃত্তের একটি অংশ। 90°-এর বৃত্তকলা ক্ষেত্রফলের এক চতুর্থাংশ এবং পরিধির এক চতুর্থাংশ: ক্ষেত্রফল = (90/360)πr², বৃত্তচাপের দৈর্ঘ্য = (90/360) × 2πr।"
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "সময় (s)",
      "yLabel": "সম্পাদিত কাজ (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "ক্ষমতা হলো প্রতি সেকেন্ডে সম্পাদিত কাজ। এই রেখাটি দেখায় যে 5 s-এ 10 J স্থানান্তরিত হয়েছে, তাই ক্ষমতা 2 W; ঢালই ক্ষমতা, এবং আরও খাড়া ঢালের অর্থ একই কাজ কম সময়ে সম্পন্ন হওয়া।"
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "দূরত্ব",
      "yLabel": "চাপ",
      "markers": [
        {
          "at": 0.083,
          "label": "সংকোচন"
        },
        {
          "at": 0.25,
          "label": "প্রসারণ"
        }
      ]
    },
    "caption": "শব্দ একটি চাপ তরঙ্গ: সংকোচনে কণাগুলো কাছাকাছি আসে এবং প্রসারণে দূরে সরে যায়। তরঙ্গ মাধ্যমের মধ্য দিয়ে শক্তি বহন করে, কিন্তু কণাগুলোকে সঙ্গে নিয়ে যায় না; তাই প্যাটার্নটি এগোয়, বাতাস নয়।"
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "7 থেকে শুরু করো এবং 5 যোগ করো। তীরটি পাঁচটি ঘর ডানে সরে যায় এবং 12 তে গিয়ে থামে। যোগ হলো রেখা বরাবর একটি সরণ, এবং সংখ্যার চিহ্নটি দিক নির্ধারণ করে।"
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "12 থেকে শুরু করুন এবং 5 বিয়োগ করুন। তীরচিহ্নটি পাঁচটি ঘর বামদিকে সরে 7-এ এসে থামে। একটি ধনাত্মক সংখ্যা বিয়োগ করা মানে বামদিকে সরে যাওয়া, এবং একটি ঋণাত্মক সংখ্যা বিয়োগ করলে তা দিক পরিবর্তন করে।"
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "পুরো বৃত্তটি হলো ১২, যা তিনটি সমান টুকরোয় কাটা। একটি টুকরো হলো ৪, তাই ১২ ÷ 3 = 4। ভাগ হলো এমন একটি প্রক্রিয়া যা জানতে চায় একটি সম্পূর্ণ বস্তুকে সমানভাবে ভাগ করলে প্রতি গ্রুপে কত থাকে।"
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "বৃত্তটি সম্পূর্ণ অংশ, যা পাঁচটি সমান ভাগে বিভক্ত। দুটি ভাগ শেড করা এবং তিনটি নয়, তাই শেড করা ও শেড না করা অংশের অনুপাত ২:৩।"
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "২৭ সংখ্যাটি ৩০ থেকে তিন ঘর এবং ২০ থেকে সাত ঘর দূরে অবস্থিত, তাই এটি ৩০-এ রাউন্ড হয়। নিকটতম দশ হলো ব্যবধানের কাছের প্রান্ত, কেবল পরবর্তী সংখ্যাটি নয়।"
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"দশমিক বিন্দু ৪ ঘর সরিয়ে নাও","detail":"১০-এর সূচকটি কত ঘর সরাতে হবে তা নির্দেশ করে"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "একটি সংখ্যা, দুই রূপ। ১০-এর সূচক নির্দেশ করে দশমিক বিন্দু কত ঘর সরবে। ৪ ঘর ধনাত্মক হওয়ার কারণে 3.2 সংখ্যাটি 32,000-এ পরিণত হয়। একটি ঋণাত্মক সূচক দশমিক বিন্দুকে বাম দিকে সরিয়ে দেয় এবং এটি একটি ছোট সংখ্যা তৈরি করে।"
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "তীরচিহ্নটি ২-এর চেয়ে বড় প্রতিটি মান নির্দেশ করে। ২-এর ঘরের খোলা বৃত্তটি দেখায় যে ২ নিজে সেটটির মধ্যে নেই। একটি ভরা বৃত্ত এটিকে অন্তর্ভুক্ত করত।"
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "দুটি সরলরেখা যা (2, 3) বিন্দুতে ছেদ করে। এই বিন্দুটি উভয় রেখার উপরেই অবস্থিত, তাই x = 2 এবং y = 3 উভয় সমীকরণকে একসাথে সিদ্ধ করে। অন্য কোনো বিন্দু উভয় রেখায় নেই। এই জোড়াটিই একমাত্র সমাধান।"
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "y = x² − 4x + 3 বক্ররেখা এবং y = x − 1 সরলরেখা। এরা দুটি বিন্দুতে মিলিত হয়, (1, 0) এবং (4, 3)। উভয় বিন্দুই সমীকরণ দুটিকে সিদ্ধ করে, তাই উত্তর হলো জোড়া জোড়া মান।"
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "x এবং f(x) এর বিপরীতে আঁকা f(x) = 2x + 1 এর গ্রাফ। x = 2 এ আউটপুট হল 5। প্রতিটি ইনপুটের লাইনে ঠিক একটি বিন্দু থাকে, যা নিয়মটিকে একটি ফাংশন করে।"
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "পা 3 এবং 4 এবং কর্ণ 5 সহ একটি সমকোণী ত্রিভুজ। চিহ্নিত কোণে দাঁড়িয়ে বিপরীত বাহু 3 এবং সন্নিহিত বাহু 4। সেই কোণের স্পর্শক 3/4।"
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "একই কোণের সাইন এবং কোসাইন দুটি গ্রাফ। তারা যেখানে sinθ = cosθ অতিক্রম করে। এটি প্রথম চতুর্ভুজে 45° এ ঘটে। ক্রসিং হল সেই কোণ যেখানে উভয় মানই সমান। প্রতিটি 360° টার্নে একটি ক্রসিং আছে।"
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "A এবং B দুটি ব্যাসার্ধ সহ একটি জ্যা AB। O কেন্দ্রের কোণটি 2θ চিহ্নিত। একই চাপে C-এ কোণটি θ চিহ্নিত। কেন্দ্র কোণটি প্রান্তের কোণের দ্বিগুণ।"
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "দুটি ছোট বাহু হল 3 এবং 4। কর্ণ হল সমকোণের বিপরীত দিক এবং 3² + 4² = 5², তাই এর দৈর্ঘ্য 5। ছবি উত্তর ছাপানোর চেয়ে অজানা দিক চিহ্নিত করে।"
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"সমান্তরাল"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"ট্রান্সভার্সাল"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "একটি লাইন দুটি সমান্তরাল রেখা কাটে। দুটি চিহ্নিত কোণ প্রতিটি ক্রসিংয়ে একই কোণে বসে, তাই উভয়ই 45°। এই মত সমান কোণগুলি প্রমাণ করে যে রেখাগুলি সমান্তরাল থাকে।"
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "একটি 5 বাই 3 আয়তক্ষেত্রের ক্ষেত্রফল 15 বর্গ একক, এর সারি এবং কলামগুলিকে গুণ করে পাওয়া যায়; এর পরিধি হল 5 + 3 + 5 + 3 = 16 একক। ক্ষেত্রফল পৃষ্ঠ গণনা করে, পরিধি প্রান্ত পরিমাপ করে এবং অঙ্কন লেবেল উভয়ই।"
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 সেমি"},{"from":[4,0],"to":[4,3],"label":"15 সেমি"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 সেমি"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "4 cm, 2 cm এবং 3 cm লেবেলযুক্ত একটি কিউবয়েড এর তিনটি প্রান্ত। তাদের গুন করলে 4 × 2 × 3 = 24 cm³ পাওয়া যায়, 1 সেমি ঘনক সংখ্যা যা এটি পূরণ করে। সেই গণনা হল বাক্সের ভিতরের স্থান।"
  },
};

export function bengaliPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return BENGALI_PLAN_FIGURES[conceptId] ?? figure;
}
