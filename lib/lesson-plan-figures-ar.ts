import type { FigureSpec } from "./types";

/** Arabic versions of the plan figure shown beside the Arabic lesson audio.
 *  Geometry and numbers match the English plan figure; only labels and the
 *  caption are translated into school Arabic. Labels stay short for 320 px. */
export const ARABIC_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "أربعة صفوف من ثلاثة كراسٍ، مرسومة مستطيلًا. مساحته 3 × 4 = 12، وإدارة المستطيل نفسه على ضلعه تعطي 4 × 3 — اثني عشر كرسيًا أيضًا، ولهذا لا يغيّر ترتيب العاملين الناتج.",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "ابدأ عند 5. طرح −3 يعني إزالة حركة إلى اليسار، لذلك تسير الرحلة إلى اليمين حتى 8 — يتغير الاتجاه بسبب الإشارة.",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "ثلاثة أرباع دائرة واحدة. الدائرة كاملة تساوي 1. الجزء الملوّن ثلاثة من أربعة أجزاء متساوية. الربع جزء واحد. وثلاثة أجزاء تصنع 3/4. وأربعة أجزاء تملأ الدائرة.",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "2/3 مقطّعة إلى أسداس: الكمية الملوّنة نفسها تساوي أربعة من ستة أجزاء متساوية، لأن قطع كل 1/3 إلى نصفين يضاعف العدد وينصّف الحجم. لذلك 2/3 = 4/6 — والآن يمكن جمع 5/6 إليه مباشرة، لأن كلتيهما تُعدّان بالأسداس.",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "مستطيل 6 في 6 مساحته 36: 6 × 6 = 36، لذلك 6 عامل من عوامل 36 مرتين. أزواج العوامل الأخرى هي 1 × 36 و2 × 18 و3 × 12 و4 × 9؛ كل زوج يضرب فيعطي 36، وتحليل 36 إلى عوامل أولية هو 2² × 3².",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "القوى أولًا", detail: "2² = 4" },
        { id: "multiply", label: "ثم الضرب", detail: "4 × 4 = 16" },
        { id: "add", label: "ثم الجمع", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "ترتيب العمليات ترتيب لا قائمة: المقدار نفسه يعطي 19 عندما تُحسب القوة أولًا ثم الضرب ثم الجمع في النهاية. تغيير الترتيب يعطي جوابًا مختلفًا، لذلك رُسم التتابع من اليمين إلى اليسار نزولًا نحو الأسفل.",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "مربع ضلعه x مساحته x²: x × x = x². ضرب قوتين للأساس نفسه يجمع الأسين، وقوة القوة تضرب الأسين.",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) على هيئة مساحة: ثلاثة صفوف، كل منها فيه x و4. تُقرأ الأجزاء 3x و12 — والرقم 12 هو الحد الذي يحذفه من يكتب 3x + 4.",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) مرسومة أربعة أجزاء: x² و2x و3x و6. الحد الأوسط في الجواب هو مجموع الجزأين المتقاطعين، وحذف أحدهما هو بالضبط سبب ظهور x² + 6 بدلًا منه.",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 على هيئة ميزان: ثلاثة أكياس و5 في طرف مقابل 20 في الطرف الآخر. اطرح 5 من الطرفين فيبقى للأكياس الثلاثة 15 — لذلك الكيس الواحد يساوي 5.",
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
      "y = 2x + 1 مرسومة: من (0، 1) كل خطوة بمقدار 1 إلى اليمين تتحرك 2 إلى الأعلى، لذلك تقع النقاط على مستقيم واحد. الخط المنحني سيكون خطأ حسابيًا في الجدول، لا اكتشافًا.",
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
      "y = 2x − 1 ومثلث الصعود فوق المسافة الأفقية مرسومان فوقه: 2 إلى اليمين و4 إلى الأعلى، لذلك الميل 4 ÷ 2 = 2. يقطع المستقيم المحور الرأسي عند c، أي خطوة واحدة تحت الصفر — وهو العدد الذي بعد x، لا موضع التقاطع مع المحور الآخر.",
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
      "y = x² + 5x + 6 مرسومة من عواملها: تقطع المحور الأفقي عند −2 و−3، وهما الجذران اللذان يعطيهما التحليل إلى عوامل، وتنعطف عند الخط المنقّط في المنتصف تمامًا. زوج الجوابين الذي لا يمر عبر ذلك الخط هو الزوج الذي أخطأ فيه الجبر.",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "مربع مساحته 50 مقسوم إلى 25 مربعًا متساويًا: مساحة كل مربع صغير 2، لذلك ضلعه √2، وللمربع الكبير خمسة منها على كل ضلع. ولهذا √50 = 5√2 — الجذر هو ضلع المربع، مرسومًا.",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x مرسومة شكلًا: مربع x في x مع شريطين كل منهما 3 في x (3x لكل واحد)، وفراغ حيث لا يلتقيان. والرقم 9 المميز هو الزاوية التي تغلقه، لذلك x² + 6x + 9 = (x + 3)².",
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
      "رسم بياني للتيار مقابل فرق الجهد لمقاومة ثابتة: المستقيم يمر بنقطة الأصل وهو خط مستقيم، لذلك V تتناسب طرديًا مع I. وميل هذا المستقيم هو المقاومة (8 V ÷ 4 A = 2 Ω).",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "مول واحد من الماء يحوي 6.02 × 10²³ جزيئًا وكتلته 18 g. المول عدد جسيمات لا كتلة؛ والكتلة المولية جسر بين العدد والميزان.",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O على هيئة جسيمات. على اليسار: جزيئان من الهيدروجين (أربع ذرات H) وجزيء واحد من الأكسجين (ذرتا O). وعلى اليمين: جزيئان من الماء، كل منهما فيه O واحدة وذرتا H — أربع ذرات H وذرتا O من جديد. الذرات أُعيد ترتيبها ولم تُخلق ولم تُفنَ؛ المعامل 2 يضاعف عدد الجزيئات، ولهذا لا يتغير عدد الذرات.",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "مخطط التغير في الطاقة لـ H₂ + Cl₂ → 2HCl، للمثال لا للقياس. المحور الرأسي هو الطاقة؛ R المواد المتفاعلة وP النواتج. القمة هي الحالة الانتقالية، وEₐ طاقة التنشيط — الحاجز الذي يجب أن يتجاوزه التصادم. P تحت R، لذلك طاقة النواتج أقل: ΔH سالبة والتفاعل ناشر للحرارة. رسم الحاجز لتوضيح الفكرة لا لقيمة مقيسة.",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "خلية نباتية، للمثال لا للقياس. 1 النواة، تحفظ DNA؛ 2 السيتوبلازم، حيث تحدث معظم التفاعلات؛ 3 الفجوة العصارية الكبيرة الدائمة؛ 4 البلاستيدات الخضراء، تحتوي الكلوروفيل؛ 5 الميتوكوندريا، حيث ينتج التنفس الهوائي الطاقة؛ 6 جدار الخلية من السليلوز، خارج الغشاء البلازمي. الجدار يعطي الشكل والدعامة؛ والغشاء الذي بداخله قليلًا هو الحاجز الذي يختار ما يدخل وما يخرج.",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "شدة الضوء",
      yLabel: "سرعة البناء الضوئي",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "سرعة البناء الضوئي مقابل شدة الضوء. ترتفع النقاط عندما يكون الضوء هو المحدد، ثم تستوي: بعد ذلك يكون عامل آخر، مثل ثاني أكسيد الكربون أو درجة الحرارة، هو المحدد.",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "ربع",
      "showDegrees": false
    },
    "caption": "القطاع جزء من الدائرة الكاملة. القطاع الذي قياسه 90° يمثل ربع المساحة وربع المحيط: المساحة = (90/360)πr²، وطول القوس = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "الزمن (s)",
      "yLabel": "الشغل المنجز (J)",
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
    "caption": "القدرة هي الشغل المنجز في الثانية. يوضح هذا المستقيم نقل 10 J خلال 5 s، لذلك القدرة تساوي 2 W؛ الميل هو القدرة، والمستقيم الأكثر انحدارًا يعني إنجاز الشغل نفسه في زمن أقل."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "المسافة",
      "yLabel": "الضغط",
      "markers": [
        {
          "at": 0.083,
          "label": "انضغاط"
        },
        {
          "at": 0.25,
          "label": "تخلخل"
        }
      ]
    },
    "caption": "الصوت موجة ضغط: تتقارب الجسيمات عند الانضغاط وتتباعد عند التخلخل. تنقل الموجة الطاقة عبر الوسط دون أن تحمل الجسيمات معها، ولهذا يتحرك النمط بينما لا يتحرك الهواء."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "ابدأ من 7 وأضف 5. يتحرك السهم خمسة أماكن إلى اليمين ويستقر عند 12. الجمع هو حركة على طول الخط، وإشارة العدد تحدد الاتجاه."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "ابدأ عند 12 واطرح 5. يتحرك السهم خمس أماكن إلى اليسار ويستقر عند 7. طرح رقم موجب هو حركة إلى اليسار، وطرح رقم سالب يعكس الاتجاه."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "الدائرة الكاملة هي 12، مقسمة إلى ثلاث شرائح متساوية. الشريحة الواحدة هي 4، لذا 12 ÷ 3 = 4. تسأل القسمة عن مقدار ما يوضع في مجموعة واحدة عندما يتم تقسيم الكل بالتساوي."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "تمثل الدائرة الكل، وهي مقسمة إلى خمسة أجزاء متساوية. جزآن مظللان وثلاثة أجزاء غير مظللة، لذا فإن نسبة الأجزاء المظللة إلى غير المظللة هي 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "يقع العدد 27 على بعد ثلاث خطوات من 30 وسبع خطوات من 20، لذا يُقرَّب إلى 30. أقرب عشرة هي الطرف الأقرب في الفترة، وليس مجرد العدد التالي في الترتيب."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"حرك الفاصلة 4 منازل","detail":"أس العشرة يحدد عدد المنازل"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "العدد نفسه، بطريقتان. يحدد أس العشرة مقدار تحرك الفاصلة. تحرك الفاصلة 4 منازل لليمين يحول 3.2 إلى 32,000. أما الأس السالب فيحرك الفاصلة لليسار، مما ينتج عدداً صغيراً."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "يشير السهم إلى كل قيمة أكبر من 2. الدائرة المفتوحة عند 2 توضح أن 2 نفسها ليست ضمن المجموعة. الدائرة المظللة كانت ستتضمنها."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "مستقيمان يتقاطعان عند (2, 3). تقع هذه النقطة على كلا المستقيمين، لذا فإن x = 2 و y = 3 هما حل المعادلتين معًا. لا توجد أي نقطة أخرى على كلا المستقيمين. هذا الزوج هو الحل الوحيد."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "المنحنى y = x² − 4x + 3 والمستقيم y = x − 1. يتقاطعان عند نقطتين هما (1, 0) و (4, 3). تحقق هاتان النقطتان كلتا المعادلتين، لذا الحل هو زوجا الإحداثيات."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "الرسم البياني لـ f(x) = 2x + 1 مرسوم مقابل x وf(x). عند x = 2 يكون الناتج 5. كل مدخل له نقطة واحدة بالضبط على السطر، وهو ما يجعل القاعدة دالة."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "مثلث قائم الزاوية له أرجل 3 و 4 ووتر 5. عند الوقوف عند الزاوية المحددة، يكون الضلع المقابل 3 والضلع المجاور 4. ظل تلك الزاوية هو 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "رسمان بيانيان لجيب وجيب التمام للزاوية نفسها. يعبرون حيث sinθ = cosθ. يحدث ذلك عند 45 درجة في الربع الأول. التقاطع هو الزاوية التي تكون فيها القيمتان متساويتان. يوجد معبر واحد في كل دورة 360 درجة."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "وتر AB مع نصفي قطرين إلى A وB. الزاوية في المركز O محددة بـ 2θ. الزاوية عند C، على نفس القوس، مُشار إليها بـ θ. الزاوية المركزية هي ضعف الزاوية عند الحافة."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "الجانبان الأقصر هما 3 و4. الوتر هو الضلع المقابل للزاوية القائمة، و3² + 4² = 5²، إذن طوله 5. تشير الصورة إلى الجانب المجهول بدلاً من طباعة الإجابة."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"موازي"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"مستعرض"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "خط يقطع خطين متوازيين. الزاويتان المحددتان تقعان في نفس الزاوية عند كل تقاطع، لذا فإن كلاهما 45°. الزوايا المتساوية مثل هذه هي دليل على أن المستقيمين يظلان متوازيين."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "مستطيل 5 بـ 3 مساحته 15 وحدة مربعة، يمكن العثور عليه بضرب صفوفه وأعمدته؛ محيطها 5 + 3 + 5 + 3 = 16 وحدات. تقوم المساحة بحساب السطح، ويقيس المحيط الحافة، وتسمي علامات الرسم كليهما."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 سم"},{"from":[4,0],"to":[4,3],"label":"15 سم"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 سم"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "مكعبة أحرفها الثلاثة 4 سم، 2 سم، 3 سم. بضربهم نحصل على 4 × 2 × 3 = 24 cm³ عدد المكعبات التي تملأها 1 سم. هذا العدد هو المساحة داخل الصندوق."
  },
};

export function arabicPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return ARABIC_PLAN_FIGURES[conceptId] ?? figure;
}
