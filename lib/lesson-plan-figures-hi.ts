import type { FigureSpec } from "./types";

/** Hindi versions of the plan figure shown beside the Hindi lesson audio.
 *  Geometry and numbers match the English plan figure; only labels and the
 *  caption are translated into school Hindi. Labels stay short for 320 px. */
export const HINDI_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "तीन कुर्सियों की चार पंक्तियाँ, आयत के रूप में। इसका क्षेत्रफल 3 × 4 = 12 है, और उसी आयत को करवट लिटाने पर 4 × 3 मिलता है — वही बारह कुर्सियाँ, इसलिए गुणकों का क्रम गुणनफल नहीं बदलता।",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "5 से शुरू कीजिए। −3 घटाने का अर्थ है बाईं ओर की चाल हटाना, इसलिए यात्रा दाईं ओर 8 तक जाती है — चिह्न के कारण दिशा बदल जाती है।",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "एक पूरे वृत्त के तीन चौथाई। पूरा वृत्त 1 है। छायांकित भाग चार बराबर भागों में से तीन है। एक चौथाई एक भाग है। तीन भाग मिलकर 3/4 बनाते हैं। चार भाग वृत्त भर देते हैं।",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "2/3 को छह भागों में काटा गया: वही छायांकित मात्रा छह बराबर भागों में से चार है, क्योंकि हर 1/3 को आधा करने से संख्या दोगुनी और आकार आधा हो जाता है। इसलिए 2/3 = 4/6 — और अब 5/6 को सीधे जोड़ा जा सकता है, क्योंकि दोनों छहवें भागों में गिने जाते हैं।",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "6 × 6 आयत का क्षेत्रफल 36 है: 6 × 6 = 36, इसलिए 6, 36 का गुणनखंड दो बार है। दूसरे गुणनखंड युग्म 1 × 36, 2 × 18, 3 × 12 और 4 × 9 हैं; हर युग्म का गुणनफल 36 है, और 36 का अभाज्य गुणनखंडन 2² × 3² है।",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "पहले घात", detail: "2² = 4" },
        { id: "multiply", label: "फिर गुणा", detail: "4 × 4 = 16" },
        { id: "add", label: "फिर जोड़", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "संक्रियाओं का क्रम एक क्रम है, सूची नहीं: वही व्यंजक 19 देता है जब पहले घात, फिर गुणा और अंत में जोड़ किया जाए। क्रम बदलने पर अलग उत्तर मिलता है, इसलिए प्रवाह ऊपर से नीचे की ओर खींचा गया है।",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "भुजा x वाले वर्ग का क्षेत्रफल x² है: x × x = x²। समान आधार वाली घातों को गुणा करने पर घातांक जुड़ते हैं, और घात की घात में घातांक गुणा होते हैं।",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) क्षेत्रफल के रूप में: तीन पंक्तियाँ, हर एक में x और 4। भाग 3x और 12 पढ़े जाते हैं — 12 वह पद है जिसे 3x + 4 लिखने वाला छोड़ देता है।",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) चार भागों में खींचा गया: x², 2x, 3x और 6। उत्तर का मध्य पद दोनों सिरों के भागों का जोड़ है, और एक को छोड़ देना ही x² + 6 दिखने का कारण है।",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 एक तराज़ू के रूप में: एक ओर तीन थैले और 5, दूसरी ओर 20। दोनों ओर से 5 घटाइए, तो तीन थैलों के लिए 15 बचता है — इसलिए एक थैला 5 का है।",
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
      "y = 2x + 1 खींची गई है: (0, 1) से हर 1 कदम दाएँ जाने पर 2 ऊपर जाते हैं, इसलिए बिंदु एक सीधी रेखा पर हैं। टेढ़ी रेखा सारणी की गणना में गलती होगी, कोई खोज नहीं।",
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
      "y = 2x − 1 और उस पर ढाल का त्रिभुज खींचा गया है: 2 आगे और 4 ऊपर, इसलिए ढाल 4 ÷ 2 = 2 है। रेखा ऊर्ध्वाधर अक्ष को c पर काटती है, शून्य से एक नीचे — यह x के बाद वाली संख्या है, दूसरे अक्ष से काटने का बिंदु नहीं।",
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
      "y = x² + 5x + 6 अपने गुणनखंडों से खींचा गया है: यह क्षैतिज अक्ष को −2 और −3 पर काटता है, यही दो मूल गुणनखंडन देता है, और ठीक बीच की बिंदु-रेखा पर मुड़ता है। जो उत्तर युग्म उस रेखा से नहीं गुज़रता, वही युग्म है जिसमें बीजगणित ने गलती की।",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "50 क्षेत्रफल वाला वर्ग 25 बराबर वर्गों में काटा गया: हर छोटे वर्ग का क्षेत्रफल 2 है, इसलिए उसकी भुजा √2 है, और बड़े वर्ग की हर भुजा पर उनमें से पाँच हैं। इसलिए √50 = 5√2 — वर्गमूल वर्ग की भुजा है, खींची हुई।",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x आकृति के रूप में: x × x का वर्ग और 3 × x की दो पट्टियाँ (हर एक 3x), और जहाँ वे नहीं मिलतीं वहाँ एक खाली कोना। चिह्नित 9 वही कोना भरता है, इसलिए x² + 6x + 9 = (x + 3)²।",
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
      "स्थिर प्रतिरोध के लिए विद्युत धारा और विभवांतर का ग्राफ: रेखा मूल बिंदु से गुज़रती है और सीधी है, इसलिए V, I के समानुपाती है। इस रेखा की ढाल प्रतिरोध है (8 V ÷ 4 A = 2 Ω)।",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "पानी के एक मोल में 6.02 × 10²³ अणु होते हैं और उसका द्रव्यमान 18 g है। मोल कणों की गिनती है, द्रव्यमान नहीं; मोलर द्रव्यमान गिनती और तराज़ू के बीच पुल है।",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O कणों के रूप में। बाईं ओर: हाइड्रोजन के दो अणु (चार H परमाणु) और ऑक्सीजन का एक अणु (दो O परमाणु)। दाईं ओर: पानी के दो अणु, हर एक में एक O और दो H — फिर से चार H और दो O। परमाणु दोबारा व्यवस्थित हुए हैं, बने या नष्ट नहीं हुए; गुणांक 2 अणुओं की संख्या दोगुनी करता है, इसलिए परमाणुओं की गिनती नहीं बदलती।",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "H₂ + Cl₂ → 2HCl के लिए ऊर्जा प्रोफ़ाइल, उदाहरण के लिए न कि माप के लिए। ऊर्ध्वाधर अक्ष ऊर्जा है; R अभिकारक और P उत्पाद हैं। शिखर संक्रमण अवस्था है, और Eₐ सक्रियण ऊर्जा — वह बाधा जिसे टकराव को पार करना है। P, R से नीचे है, इसलिए उत्पादों की एन्थैल्पी कम है: ΔH ऋणात्मक है और अभिक्रिया ऊष्माक्षेपी है। बाधा को केवल विचार दिखाने के लिए खींचा गया है, मापा मान नहीं।",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "पादप कोशिका, उदाहरण के लिए न कि माप के लिए। 1 केंद्रक, जो DNA रखता है; 2 कोशिका द्रव्य, जहाँ अधिकतर अभिक्रियाएँ होती हैं; 3 बड़ी स्थायी रसधानी; 4 हरितलवक, जिसमें पर्णहरित होता है; 5 माइटोकॉन्ड्रिया, जहाँ वायवीय श्वसन ऊर्जा देता है; 6 सेल्युलोज़ की कोशिका भित्ति, कोशिका झिल्ली के बाहर। भित्ति आकार और सहारा देती है; थोड़ी भीतर की झिल्ली वह द्वार है जो अंदर आने-जाने वाली चीज़ें चुनती है।",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "प्रकाश की तीव्रता",
      yLabel: "प्रकाश संश्लेषण की दर",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "प्रकाश की तीव्रता के सामने प्रकाश संश्लेषण की दर। जब प्रकाश सीमाकारी होता है तब बिंदु ऊपर जाते हैं, फिर सपाट हो जाते हैं: उसके बाद कोई और कारक, जैसे कार्बन डाइऑक्साइड या तापमान, सीमाकारी होता है।",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "चौथाई",
      "showDegrees": false
    },
    "caption": "त्रिज्यखंड पूरे वृत्त का एक भाग होता है। 90° का त्रिज्यखंड क्षेत्रफल का एक चौथाई और परिधि का एक चौथाई होता है: क्षेत्रफल = (90/360)πr², चाप की लंबाई = (90/360) × 2πr।"
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "समय (s)",
      "yLabel": "किया गया कार्य (J)",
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
    "caption": "शक्ति प्रति सेकंड किया गया कार्य है। यह रेखा दर्शाती है कि 5 s में 10 J स्थानांतरित हुए, इसलिए शक्ति 2 W है; ढाल शक्ति है, और अधिक खड़ी ढाल का अर्थ होगा कि वही कार्य कम समय में किया जाए।"
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "दूरी",
      "yLabel": "दाब",
      "markers": [
        {
          "at": 0.083,
          "label": "संपीडन"
        },
        {
          "at": 0.25,
          "label": "विरलन"
        }
      ]
    },
    "caption": "ध्वनि एक दाब तरंग है: संपीडन पर कण पास-पास आ जाते हैं और विरलन पर दूर-दूर हो जाते हैं। तरंग माध्यम से ऊर्जा ले जाती है, पर कणों को साथ नहीं ले जाती; इसीलिए पैटर्न आगे बढ़ता है, वायु नहीं।"
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "7 से शुरू करें और 5 जोड़ें। तीर पांच स्थान दाईं ओर जाता है और 12 पर रुकता है। जोड़ना रेखा पर एक गति है, और संख्या का चिह्न दिशा निर्धारित करता है।"
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "12 से शुरू करें और 5 घटाएं। तीर बाईं ओर पांच स्थान चलता है और 7 पर उतरता है। एक धनात्मक संख्या घटाना बाईं ओर की चाल है, और एक ऋणात्मक संख्या घटाने से दिशा पलट जाती है।"
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "पूरा वृत्त 12 है, जिसे तीन बराबर भागों में काटा गया है। एक भाग 4 है, इसलिए 12 ÷ 3 = 4। भाग का अर्थ है कि जब किसी कुल मात्रा को बराबर भागों में बाँटा जाए, तो प्रत्येक समूह में कितनी मात्रा आती है।"
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "यह वृत्त एक पूर्ण इकाई है, जिसे पाँच बराबर भागों में काटा गया है। दो भाग छायांकित हैं और तीन भाग छायांकित नहीं हैं, इसलिए छायांकित और बिना छायांकित भागों का अनुपात 2:3 है।"
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27, 30 से तीन स्थान दूर और 20 से सात स्थान दूर है, इसलिए इसे पूर्णांकित करने पर 30 प्राप्त होता है। निकटतम दहाई अंतराल का वह सिरा है जो अधिक करीब है, न कि केवल अगली संख्या।"
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"दशमलव को 4 स्थान खिसकाएँ","detail":"दस की घात स्थानों की संख्या बताती है"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "एक ही संख्या, दो तरीके। दस की घात बताती है कि दशमलव कितनी दूर खिसकता है। चार धनात्मक स्थान 3.2 को 32,000 में बदल देते हैं। एक ऋणात्मक घात दशमलव को बाईं ओर खिसकाती है, जिससे एक छोटी संख्या बनती है।"
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "तीर का निशान 2 से बड़ी हर एक संख्या को दर्शाता है। 2 पर बना खुला वृत्त दिखाता है कि 2 स्वयं इस समूह में शामिल नहीं है। एक भरा हुआ वृत्त इसे शामिल करता।"
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "दो रेखाएँ जो (2, 3) पर प्रतिच्छेद करती हैं। वह बिंदु दोनों रेखाओं पर स्थित है, इसलिए x = 2 और y = 3 दोनों समीकरणों को एक साथ हल करते हैं। कोई अन्य बिंदु दोनों रेखाओं पर नहीं है। यह युग्म ही एकमात्र हल है।"
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "वक्र y = x² − 4x + 3 और रेखा y = x − 1। ये दो बिंदुओं, (1, 0) और (4, 3) पर मिलते हैं। दोनों बिंदु दोनों समीकरणों को संतुष्ट करते हैं, इसलिए उत्तर जोड़ों का युग्म है।"
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "x और f(x) के विरुद्ध f(x) = 2x + 1 का ग्राफ खींचा गया है। x = 2 पर आउटपुट 5 है। प्रत्येक इनपुट की रेखा पर बिल्कुल एक बिंदु होता है, जो नियम को एक फ़ंक्शन बनाता है।"
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "पैर 3 और 4 और कर्ण 5 वाला एक समकोण त्रिभुज। चिह्नित कोण पर खड़े होकर, विपरीत भुजा 3 और आसन्न भुजा 4 है। उस कोण की स्पर्श रेखा 3/4 है।"
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "एक ही कोण की ज्या और कोज्या के दो ग्राफ़। वे वहां पार करते हैं जहां synθ = cosθ। यह प्रथम चतुर्थांश में 45° पर होता है। क्रॉसिंग वह कोण है जहां दोनों मान बराबर होते हैं। प्रत्येक 360° मोड़ में एक क्रॉसिंग होती है।"
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "A और B की दो त्रिज्याओं वाली एक जीवा AB। केंद्र O पर कोण 2θ अंकित है। उसी चाप पर C पर कोण θ अंकित है। केंद्र का कोण किनारे के कोण का दोगुना है।"
  },
};

export function hindiPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return HINDI_PLAN_FIGURES[conceptId] ?? figure;
}
