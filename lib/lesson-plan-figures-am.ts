import type { FigureSpec } from "./types";

/** Amharic versions of the plan figure shown beside the Amharic lesson audio.
 *  Geometry and numbers match the English and Hausa plan figures; only labels
 *  and the captions are translated into school Amharic. Labels stay short for
 *  320 px. */
export const AMHARIC_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "አራት ረድፎች የሦስት ወንበር፣ በአራት ማዕዘን መልክ። ስፋቱ 3 × 4 = 12 ነው፣ አራት ማዕዘኑን አዞሩት 4 × 3 ይሰጣል — አሥራ ሁለቱ ወንበሮች አንድ ናቸው፣ ስለዚህ የምክንያቶች ቅደም ተከተል ምርቱን አይለውጥም።",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "ከ5 ይጀምሩ። −3 መቀነስ ወደ ግራ የሚሄደውን እንቅስቃሴ ማስወገድ ነው፣ ስለዚህ ጉዞው ወደ ቀኝ ወደ 8 ይደርሳል — ምልክቱ አቅጣጫውን ይለውጣል።",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "የሙሉ ክብ ሦስት አራተኛ። ሙሉ ክቡ 1 ነው። የተሸለበው ክፍል ከአራት እኩል ክፍሎች ሦስቱ ነው። አንድ አራተኛ አንድ ክፍል ማለት ነው። ሦስቱ ክፍሎች 3/4 ይሆናሉ። አራቱ ክፍሎች ክቡን ይሞላሉ።",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "2/3 በስድስት ክፍሎች ተከፍሏል፦ ተመሳሳዩ የተሸለበ መጠን አሁን ከስድስት እኩል ክፍሎች አራቱ ነው፣ ምክንያቱም እያንዳንዱን 1/3 ግማሽ ማድረግ ቁጥሩን እጥፍ አድርጎ መጠኑን ግማሽ ያደርገዋል። ስለዚህ 2/3 = 4/6 — እና አሁን 5/6ን በቀጥታ መጨመር ይቻላል፣ ምክንያቱም ሁለቱም በስድስት ይቆጠራሉ።",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "የ6 × 6 አራት ማዕዘን ስፋት 36 ነው፦ 6 × 6 = 36፣ ስለዚህ 6 የ36 አካፋይ ነው። ሌሎች የአካፋይ ጥንዶች 1 × 36፣ 2 × 18፣ 3 × 12 እና 4 × 9 ናቸው፤ እያንዳንዱ ጥንድ 36 ይሰጣል፣ የ36 ዋና አካፋዮች ደግሞ 2² × 3² ናቸው።",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "ኃይል በመጀመሪያ", detail: "2² = 4" },
        { id: "multiply", label: "ከዚያ ማባዛት", detail: "4 × 4 = 16" },
        { id: "add", label: "በመጨረሻ መደመር", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "የሥሌት ቅደም ተከተል ቅደም ተከተል ነው፣ ዝርዝር አይደለም፦ መጀመሪያ ኃይል፣ ከዚያ ማባዛት፣ በመጨረሻ መደመር አንድ አገላለጽ 19 ይሰጣል። ቅደም ተከተሉን መለወጥ ሌላ መልስ ይሰጣል፣ ስለዚህ ፍሰቱ ከላይ ወደ ታች ተዘጋጅቷል።",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "ጎኑ x የሆነ ካሬ ስፋት x² ነው፦ x × x = x²። ተመሳሳይ መሠረት ያላቸውን ኃይሎች ሲያባዙ ኃይሎቹ ይደመራሉ፣ የኃይል ኃይል ደግሞ ይባዛል።",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) በስፋት መልክ፦ ሦስት ረድፎች፣ እያንዳንዱ x እና 4 ይይዛል። ክፍሎቹ 3x እና 12 ናቸው — 12 ነው 3x + 4 ብለው ሲጽፉ የሚጠፋው ቃል።",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) በአራት ክፍሎች ተከፍሏል፦ x²፣ 2x፣ 3x እና 6። የመልሱ መካከለኛ ቃል የሁለቱ ጎን ክፍሎች ድምር ነው፣ አንዱን መተው x² + 6 ብቻ ያሳያል።",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 እንደ ሚዛን፦ አንድ ጎን ሦስት ከረጢት እና 5፣ ሌላው ጎን 20። ከሁለቱም ጎን 5 መቀነስ ለሦስቱ ከረጢት 15 ይተዋል — ስለዚህ የአንድ ከረጢት እሴት 5 ነው።",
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
      "y = 2x + 1 ተዘጋጅቷል፦ ከ(0, 1) ጀምሮ በየ1 ወደ ቀኝ ሲሄዱ 2 ወደ ላይ ይወጣል፣ ስለዚህ ነጥቦቹ በአንድ ቀጥታ መስመር ላይ ናቸው። የመስመሩ መጠማዘዝ በስሌት ስህተት ምክንያት ነው፣ አዲስ ነገር አይደለም።",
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
      "y = 2x − 1 ከቅልጥፍናው ትሪያንግል ጋር ተዘጋጅቷል፦ 2 ወደ ቀኝ እና 4 ወደ ላይ፣ ስለዚህ ቅልጥፍና 4 ÷ 2 = 2 ነው። መስመሩ ቀጥታውን ዘንግ በc ይገናኛል፣ ከዜሮ በታች አንድ — ይህ ከx በኋላ ያለው ቁጥር ነው፣ የሌላ ቦታ መገናኛ አይደለም።",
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
      "y = x² + 5x + 6 ከአካፋዮቹ ተዘጋጅቷል፦ አግድሙን ዘንግ በ−2 እና በ−3 ይገናኛል፣ እነዚህ አካፋዮቹን የሰጡት ሁለቱ ሥሮች ናቸው፣ የመጠማዘዣው ነጥብ በመካከላቸው ነው። በዚህ መስመር የማያልፍ የመልስ ነጥብ በአልጀብራ ስሌት የተሳሳተ ነው።",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "ስፋቱ 50 የሆነ ካሬ በ25 እኩል ትንንሽ ካሬዎች ተከፍሏል፦ የእያንዳንዱ ትንሽ ካሬ ስፋት 2 ነው፣ ስለዚህ ጎኑ √2 ነው፣ የትልቁ ካሬ እያንዳንዱ ጎን አምስት ከእነዚህ ይይዛል። ስለዚህ √50 = 5√2 — ካሬ ሥር የካሬው ጎን ነው፣ በሥዕል ተብራርቷል።",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x በሥዕል፦ የx × x ካሬ እና ሁለት 3 × x ስፋቶች (እያንዳንዱ 3x)፣ እንዲሁም ያልተሟላው ጥግ። 9 ብሎ የተመለከተው ጥግ ይህን ይሞላል፣ ስለዚህ x² + 6x + 9 = (x + 3)²።",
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
      "ለተረጋጋ ተቃውሞ የጅረትና የኃይል ልዩነት ግራፍ፦ መስመሩ በመነሻው ያልፋል እና ቀጥተኛ ነው፣ ስለዚህ V ከI ጋር በተመጣጣኝ ነው። የዚህ መስመር ቅልጥፍና ተቃውሞው ነው (8 V ÷ 4 A = 2 Ω)።",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "አንድ ሞል ውሃ 6.02 × 10²³ ቅንጣቶች አሉት እና ብዛቱ 18 ግራም ነው። ሞል የቅንጣቶች ቁጥር ነው፣ ብዛት አይደለም፤ የሞል ብዛት ደግሞ በቁጥርና በመጠን መካከል ያለው ድልድይ ነው።",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O በቅንጣቶች መልክ። በግራ፦ ሁለት የሃይድሮጅን ሞለኪውሎች (አራት H) እና አንድ የኦክስጅን ሞለኪውል (ሁለት O)። በቀኝ፦ ሁለት የውሃ ሞለኪውሎች፣ እያንዳንዱ አንድ O እና ሁለት H ይይዛል — እንደገና አራት H እና ሁለት O። አተሞች ተደራጅተዋል እንጂ አልተፈጠሩም አልጠፉም፤ ኮፊሸንት 2 የሞለኪውሎችን ቁጥር ያባዛል፣ ስለዚህ የአተሞች ሒሳብ አይለወጥም።",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "የH₂ + Cl₂ → 2HCl የኃይል መስመር፣ ምሳሌ ብቻ ነው፣ በትክክል የተለካ አይደለም። ቀጥ ያለው ዘንግ ኃይል ነው፤ R ተሳታፊዎቹ፣ P የተፈጠሩት ናቸው። ከፍተኛው ጫፍ የሽግግር ሁኔታ ነው፣ Eₐ ደግሞ የንቃት ኃይል ነው — ምላሹ ማለፍ ያለበት እንቅፋት። P ከR በታች ነው፣ ስለዚህ የውጤቶቹ ኤንታልፒ ቀንሷል፦ ΔH አሉታዊ ነው እና ምላሹ ሙቀት ይለቃል። እንቅፋቱ ለማወዳደር ብቻ ተዘጋጅቷል፣ አልተለካም።",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "የዕፅዋት ሕዋስ ምሳሌ፣ በትክክል የተለካ አይደለም። 1 ኑክሌይ፣ DNA ይይዛል፤ 2 ሳይቶፕላዝም፣ አብዛኛው ሥራ የሚደረግበት፤ 3 ትልቁ ቫኪዩል፤ 4 ክሎሮፕላስት፣ ክሎሮፊል ያለው፤ 5 ሚቶኮንድሪያ፣ ኦክስጅን ትንፋሽ ኃይል የሚሰጥበት፤ 6 የሴሉሎዝ ሕዋስ ግድግዳ፣ ከሸራሸራ ውጭ። ግድግዳው ቅርጽና ድጋፍ ይሰጣል፤ ውስጠኛው ቀጭን ሸራሸራ የሚገባና የሚወጣውን ይመርጣል።",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "የብርሃን ጥንካሬ",
      yLabel: "የፎቶሲንቴሲስ ፍጥነት",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "የፎቶሲንቴሲስ ፍጥነት ከብርሃን ጥንካሬ ጋር። ብርሃን ወሳኝ እያለ ነጥቦቹ ወደ ላይ ይወጣሉ፣ ከዚያም ቀጥታ ይሆናሉ፦ ከዚያ በኋላ እንደ ካርቦን ዳይኦክሳይድ ወይም የሙቀት መጠን ያለ ሌላ ነገር ወሳኝ ይሆናል።",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "ሩብ",
      "showDegrees": false
    },
    "caption": "ሴክተር የሙሉ ክብ ክፋይ ነው። የ90° ሴክተር የስፋቱ ሩብ እና የዙሪያው ሩብ ነው፦ ስፋት = (90/360)πr²፣ የቅስት ርዝመት = (90/360) × 2πr።"
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "ጊዜ (s)",
      "yLabel": "የተሠራ ሥራ (J)",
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
    "caption": "ፓወር በአንድ ሴክንድ የሚሠራ ሥራ ነው። ይህ መስመር 10 J በ5 s ውስጥ መተላለፉን ያሳያል፣ ስለዚህ ፓወር 2 W ነው፤ ቁልቁለቱ ፓወር ነው፣ የበለጠ ቁልቁል ያለው መስመር ደግሞ ተመሳሳይ ሥራ በአጭር ጊዜ መሠራቱን ያሳያል።"
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "ርቀት",
      "yLabel": "ግፊት",
      "markers": [
        {
          "at": 0.083,
          "label": "መጭመቅ"
        },
        {
          "at": 0.25,
          "label": "መስፋፋት"
        }
      ]
    },
    "caption": "ድምፅ የግፊት ሞገድ ነው፦ ቅንጣቶች በመጭመቅ ጊዜ ይቀራረባሉ፣ በመስፋፋት ጊዜ ይለያያሉ። ሞገዱ ኃይልን በመካከለኛው ውስጥ ያስተላልፋል ቅንጣቶቹን ግን አይወስድም፣ ስለዚህ ንድፉ ይንቀሳቀሳል አየሩ ግን አይንቀሳቀስም።"
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "በ 7 ይጀምሩ እና 5 ይጨምሩ። ቀስቱ ወደ ቀኝ አምስት ቦታዎችን ይንቀሳቀሳል እና 12 ላይ ያርፋል። መደመር በመስመሩ ላይ የሚደረግ እንቅስቃሴ ነው፣ እና የቁጥሩ ምልክት አቅጣጫውን ይወስናል።"
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "ከ 12 ይጀምሩ እና 5 ን ይቀንሱ። ቀስቱ ወደ ግራ አምስት ቦታዎችን ይንቀሳቀሳል እና 7 ላይ ያርፋል። አዎንታዊ ቁጥርን መቀነስ ወደ ግራ የሚደረግ እንቅስቃሴ ነው፣ እና አሉታዊ ቁጥርን መቀነስ አቅጣጫውን ይለውጠዋል።"
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "ጠቅላላ ክበቡ 12 ነው፣ በሶስት እኩል ክፍሎች ተቆርጧል። አንዱ ክፍል 4 ነው፣ ስለዚህ 12 ÷ 3 = 4። መካፈል ማለት ሙሉ ቁጥር በእኩል ሲከፈል በአንዱ ቡድን ውስጥ ምን ያህል እንደሚኖር መጠየቅ ነው።"
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "ክበቡ ሙሉውን ክፍል ይወክላል፣ በአምስት እኩል ክፍሎች የተከፈለ ነው። ሁለት ክፍሎች የተሸፈኑ ሲሆኑ ሶስቱ ግን አልተሸፈኑም፤ ስለዚህ የተሸፈኑት እና ያልተሸፈኑት ድርሻዎች በ 2:3 ጥምርታ ውስጥ ናቸው።"
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 ከ30 በሦስት ደረጃዎች፣ ከ20 ደግሞ በሰባት ደረጃዎች ራቅ ብሎ ስለሚገኝ ወደ 30 ይጠጋጋል። በአቅራቢያ የሚገኝ አስር ማለት በጊዜው መጀመሪያና መጨረሻ መካከል የቀረበው ነጥብ እንጂ በቀላሉ የሚቀጥለው ቁጥር አይደለም።"
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"ነጥቡን 4 ቦታዎች ያንቀሳቅሱ","detail":"የ10 ኃይል ቦታዎቹን ይቆጥራል"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "አንድ ቁጥር፣ ሁለት መንገዶች። የ10 ኃይል ነጥቡ ምን ያህል እንደሚንቀሳቀስ ይነግራል። አራት አዎንታዊ ቦታዎች 3.2ን ወደ 32,000 ይቀይራሉ። አሉታዊ ኃይል ግን ነጥቡን ወደ ግራ ያንቀሳቅሰዋል፣ ይህም ትንሽ ቁጥር ይፈጥራል።"
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "ቀስቱ ከ 2 የሚበልጡ እሴቶችን በሙሉ ያሳያል። በ 2 ላይ ያለው ክፍት ክብ 2 ራሱ በስብስቡ ውስጥ እንደሌለ ያሳያል። የተሞላ ክብ ቢሆን ኖሮ 2ን ያካትት ነበር።"
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "በ (2, 3) ላይ የሚገናኙ ሁለት መስመሮች። ይህ ነጥብ በሁለቱም መስመሮች ላይ ስለሚገኝ፣ x = 2 እና y = 3 ሁለቱንም እኩልታዎች በአንድ ጊዜ ይፈታሉ። ሌላ ነጥብ በሁለቱም መስመሮች ላይ የለም። ይህ ጥንድ ብቸኛው መፍትሄ ነው።"
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "የኳድራቲክ ኩርባው y = x² − 4x + 3 እና መስመሩ y = x − 1። በሁለት ነጥቦች ይገናኛሉ፣ እነሱም (1, 0) እና (4, 3) ናቸው። ሁለቱም ነጥቦች ለሁለቱም እኩልታዎች ትክክል ስለሆኑ፣ መልሱ የሁለት ጥንድ ነጥቦች ስብስብ ነው።"
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "የf(x) = 2x + 1 በ x እና f(x) ላይ ተስሏል። በ x = 2 ውጤቱ 5 ነው. እያንዳንዱ ግብአት በመስመሩ ላይ በትክክል አንድ ነጥብ አለው, ይህም ደንቡን ተግባራዊ የሚያደርገው ነው."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "የቀኝ ትሪያንግል እግሮች 3 እና 4 እና hypotenuse 5. በተሰየመው አንግል ላይ ቆሞ ፣ ተቃራኒው ጎን 3 እና የተጠጋው ጎን 4 ነው። የዚያ አንግል ታንጀንት 3/4 ነው።"
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "የአንድ አንግል ሳይን እና ኮሳይን ሁለት ግራፎች። በ sinθ = cosθ ይሻገራሉ። በመጀመሪያ ሩብ ውስጥ በ 45 ° ላይ ይከሰታል. መሻገሪያው ሁለቱም እሴቶች እኩል የሆኑበት አንግል ነው። በእያንዳንዱ 360° መዞር አንድ መሻገሪያ አለ።"
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "አንድ ኮርድ AB ከሁለቱ ራዲየስ ወደ A እና B. በማዕከሉ O ላይ ያለው አንግል 2θ ምልክት ተደርጎበታል። በ C ላይ ያለው አንግል፣ በተመሳሳይ ቅስት ላይ፣ θ. ማዕከላዊው አንግል በዳርቻው ላይ ሁለት እጥፍ ነው."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "ሁለቱ አጫጭር ጎኖች 3 እና 4 ናቸው። ሃይፖቴኑዝ ከቀኝ አንግል ትይዩ ጎን ነው እና 3² + 4² = 5² ስለዚህ ርዝመቱ 5 ነው። ስዕሉ መልሱን ከማተም ይልቅ የማይታወቅውን ጎን ያመለክታል."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"ትይዩ"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"ተሻጋሪ"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "አንድ መስመር ሁለት ትይዩ መስመሮችን ይቆርጣል. ሁለቱ ምልክት የተደረገባቸው ማዕዘኖች በእያንዳንዱ መሻገሪያ ላይ አንድ ጥግ ላይ ይቀመጣሉ, ስለዚህ ሁለቱም 45° ናቸው. እንደነዚህ ያሉት እኩል ማዕዘኖች መስመሮቹ ትይዩ ሆነው እንደሚቆዩ የሚያሳይ ማስረጃ ነው።"
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "A 5 በ3 አራት ማዕዘን ቦታ 15 ስኩዌር አሃዶች፣ ረድፎችን እና ዓምዶቹን በማባዛት የተገኘ ነው። ፔሪሜትር 5 + 3 + 5 + 3 = 16 አሃዶች ነው። አካባቢው መሬቱን ይቆጥራል፣ ፔሪሜትር ጠርዙን ይለካል እና ስዕሉ ሁለቱንም ይለያል።"
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 ሴ.ሜ"},{"from":[4,0],"to":[4,3],"label":"15 ሴ.ሜ"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 ሴ.ሜ"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "ባለ ሶስት ጫፎቹ 4 ሴሜ፣ 2 ሴሜ እና 3 ሴ.ሜ የተለጠፈ ኩቦይድ። እነሱን ማባዛት የሚሞላው 4 × 2 × 3 = 24 cm³ የኩብ ብዛት 1 ሴ.ሜ ይሰጣል። ይህ ቁጥር በሳጥኑ ውስጥ ያለው ክፍተት ነው."
  },
};

export function amharicPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return AMHARIC_PLAN_FIGURES[conceptId] ?? figure;
}
