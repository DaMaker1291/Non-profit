// ─────────────────────────────────────────────────────────────────────────────
// THE STUDIO'S OWN WORDS, IN THE LESSON'S LANGUAGE.
//
// The studio is built from an authored lesson; when that lesson is a complete
// Spanish or French translation, the buttons around it must not fall back to
// English. The interface language is not the same choice as the teaching
// language (a learner can read a Spanish lesson inside an English interface),
// so this module is keyed by the LESSON language, not by the UI dictionary.
//
// Only the languages with a complete authored translation need an entry today:
// `place-value` is translated into Spanish and French. Any other lesson
// language returns English — honest, because the lesson itself is English —
// rather than a half-translated mix assembled from unrelated dictionary keys.
//
// PURE. No React, no dictionary import. The same object can be read by the
// storyboard (on the server) and by the studio (in the browser).
// ─────────────────────────────────────────────────────────────────────────────

import type { LessonBlock } from "./lesson-contract";
import type { LessonFigureKind } from "./lesson-figure";

export type StudioBlockKind = LessonBlock["kind"];

export interface StudioChrome {
  readonly title: string;
  readonly lead: string;
  readonly listenRecap: string;
  readonly modesLabel: string;
  readonly tabWalk: string;
  readonly tabCards: string;
  readonly tabCheck: string;
  readonly walkRegion: string;
  readonly readFrame: string;
  readonly back: string;
  readonly play: string;
  readonly pause: string;
  readonly playAgain: string;
  readonly next: string;
  readonly walkNote: string;
  readonly startEyebrow: string;
  readonly fallbackHookTitle: string;
  readonly fallbackIdeaTitle: string;
  readonly fallbackExampleTitle: string;
  readonly ideaEyebrow: string;
  readonly ideaNumbered: (n: number) => string;
  readonly seeEyebrow: string;
  readonly watchOne: string;
  readonly watchAnother: string;
  readonly watchAnotherNumbered: (n: number) => string;
  readonly trapEyebrow: string;
  readonly keepEyebrow: string;
  readonly recapTitle: (count: number) => string;
  readonly kindLabel: (kind: StudioBlockKind) => string;
  /** A drawn figure's own name. The block kind is not the picture: a bar can be
   *  authored under `maths.area-model`, and calling it an area model above a
   *  part-whole bar is a caption that disagrees with the drawing. */
  readonly figureLabel: (kind: LessonFigureKind) => string;
  readonly cardsRegion: string;
  readonly answered: (known: number, again: number) => string;
  readonly showAnswer: (front: string) => string;
  readonly hideAnswer: (front: string) => string;
  readonly recall: string;
  readonly guidedQuestion: string;
  readonly misconception: string;
  readonly answer: string;
  /** Includes the colon, because French puts a space before it. */
  readonly answerPrefix: string;
  readonly tapReveal: string;
  readonly hintTitle: string;
  readonly previous: string;
  readonly nextCard: string;
  readonly again: string;
  readonly gotIt: string;
  readonly cardsNote: string;
  readonly trueOrFalse: string;
  readonly checkRegion: string;
  readonly checkLead: string;
  readonly checkLabel: string;
  readonly incorrectLabel: string;
  readonly answerLabel: string;
  readonly yourAnswerLabel: string;
  readonly compareLabel: string;
  readonly anotherQuestion: string;
  readonly tryAgain: string;
  readonly checkNote: string;
  readonly noCheck: string;
}

const EN_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Expression",
  "maths.number-line": "Number line",
  "maths.area-model": "Area model",
  "maths.graph": "Graph",
  "maths.proof": "Proof",
  "physics.equation": "Equation",
  "physics.units": "Units",
  "physics.model": "Model",
  "physics.graph": "Graph",
  "physics.experiment": "Experiment",
  "chemistry.equation": "Equation",
  "chemistry.formula": "Formula",
  "chemistry.particle-model": "Particle model",
  "chemistry.calculation": "Calculation",
  "biology.structure-function": "Structure and function",
  "biology.process": "Process",
  "biology.diagram": "Diagram",
  "biology.experiment": "Experiment",
  "computing.code": "Code",
  "computing.trace": "Trace",
  "computing.test": "Test",
  "computing.debug": "Debug",
};

const ES_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Expresión",
  "maths.number-line": "Recta numérica",
  "maths.area-model": "Modelo de área",
  "maths.graph": "Gráfica",
  "maths.proof": "Demostración",
  "physics.equation": "Ecuación",
  "physics.units": "Unidades",
  "physics.model": "Modelo",
  "physics.graph": "Gráfica",
  "physics.experiment": "Experimento",
  "chemistry.equation": "Ecuación",
  "chemistry.formula": "Fórmula",
  "chemistry.particle-model": "Modelo de partículas",
  "chemistry.calculation": "Cálculo",
  "biology.structure-function": "Estructura y función",
  "biology.process": "Proceso",
  "biology.diagram": "Diagrama",
  "biology.experiment": "Experimento",
  "computing.code": "Código",
  "computing.trace": "Traza",
  "computing.test": "Prueba",
  "computing.debug": "Depuración",
};

const FR_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Expression",
  "maths.number-line": "Droite numérique",
  "maths.area-model": "Modèle d'aire",
  "maths.graph": "Graphique",
  "maths.proof": "Démonstration",
  "physics.equation": "Équation",
  "physics.units": "Unités",
  "physics.model": "Modèle",
  "physics.graph": "Graphique",
  "physics.experiment": "Expérience",
  "chemistry.equation": "Équation",
  "chemistry.formula": "Formule",
  "chemistry.particle-model": "Modèle particulaire",
  "chemistry.calculation": "Calcul",
  "biology.structure-function": "Structure et fonction",
  "biology.process": "Processus",
  "biology.diagram": "Schéma",
  "biology.experiment": "Expérience",
  "computing.code": "Code",
  "computing.trace": "Trace",
  "computing.test": "Test",
  "computing.debug": "Débogage",
};

const PT_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Expressão",
  "maths.number-line": "Reta numérica",
  "maths.area-model": "Modelo de área",
  "maths.graph": "Gráfico",
  "maths.proof": "Demonstração",
  "physics.equation": "Equação",
  "physics.units": "Unidades",
  "physics.model": "Modelo",
  "physics.graph": "Gráfico",
  "physics.experiment": "Experimento",
  "chemistry.equation": "Equação",
  "chemistry.formula": "Fórmula",
  "chemistry.particle-model": "Modelo de partículas",
  "chemistry.calculation": "Cálculo",
  "biology.structure-function": "Estrutura e função",
  "biology.process": "Processo",
  "biology.diagram": "Diagrama",
  "biology.experiment": "Experimento",
  "computing.code": "Código",
  "computing.trace": "Rastreamento",
  "computing.test": "Teste",
  "computing.debug": "Depuração",
};

const EN_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Venn diagram",
  tree: "Tree diagram",
  bar: "Part-whole bar",
  scatter: "Scatter graph",
  "number-line": "Number line",
  rectangle: "Area model",
  "vertical-line": "Vertical-line test",
  "right-triangle": "Labelled right triangle",
  pie: "Sector of a circle",
  ray: "Bearing from north",
  grid: "Place-value grid",
};

const ES_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Diagrama de Venn",
  tree: "Diagrama de árbol",
  bar: "Barra de partes",
  scatter: "Gráfica de dispersión",
  "number-line": "Recta numérica",
  rectangle: "Modelo de área",
  "vertical-line": "Prueba de la recta vertical",
  "right-triangle": "Triángulo rectángulo etiquetado",
  pie: "Sector de un círculo",
  ray: "Rumbo desde el norte",
  grid: "Cuadrícula de valor posicional",
};

const FR_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Diagramme de Venn",
  tree: "Diagramme en arbre",
  bar: "Barre de parties",
  scatter: "Nuage de points",
  "number-line": "Droite numérique",
  rectangle: "Modèle d’aire",
  "vertical-line": "Test de la droite verticale",
  "right-triangle": "Triangle rectangle étiqueté",
  pie: "Secteur d’un cercle",
  ray: "Relèvement depuis le nord",
  grid: "Grille de valeur de position",
};

const PT_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Diagrama de Venn",
  tree: "Diagrama de árvore",
  bar: "Barra de partes",
  scatter: "Gráfico de dispersão",
  "number-line": "Reta numérica",
  rectangle: "Modelo de área",
  "vertical-line": "Teste da reta vertical",
  "right-triangle": "Triângulo retângulo rotulado",
  pie: "Setor de círculo",
  ray: "Rumo a partir do norte",
  grid: "Grade de valor posicional",
};

const AR_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "مقدار",
  "maths.number-line": "مستقيم الأعداد",
  "maths.area-model": "نموذج المساحة",
  "maths.graph": "رسم بياني",
  "maths.proof": "برهان",
  "physics.equation": "معادلة",
  "physics.units": "وحدات",
  "physics.model": "نموذج",
  "physics.graph": "رسم بياني",
  "physics.experiment": "تجربة",
  "chemistry.equation": "معادلة",
  "chemistry.formula": "صيغة",
  "chemistry.particle-model": "نموذج جسيمي",
  "chemistry.calculation": "حساب",
  "biology.structure-function": "البنية والوظيفة",
  "biology.process": "عملية",
  "biology.diagram": "رسم توضيحي",
  "biology.experiment": "تجربة",
  "computing.code": "شيفرة",
  "computing.trace": "تتبع",
  "computing.test": "اختبار",
  "computing.debug": "تنقيح",
};

const AR_FIGURES: Record<LessonFigureKind, string> = {
  venn: "مخطط فِن",
  tree: "مخطط شجري",
  bar: "شريط الأجزاء والكل",
  scatter: "مخطط التشتت",
  "number-line": "مستقيم الأعداد",
  rectangle: "نموذج المساحة",
  "vertical-line": "اختبار المستقيم الرأسي",
  "right-triangle": "مثلث قائم الزاوية مُسمّى",
  pie: "قطاع من دائرة",
  ray: "اتجاه من الشمال",
  grid: "شبكة القيمة المكانية",
};

const AR: StudioChrome = {
  title: "تعلّمه بطريقتك",
  lead: "جولة موجّهة وبطاقات واختبار سريع واحد — كلها مبنية من هذا الدرس. لا شيء هنا يُصحَّح أو يُسجَّل.",
  listenRecap: "استمع إلى ملخص الدرس",
  modesLabel: "أنماط الدرس",
  tabWalk: "1. الجولة",
  tabCards: "2. البطاقات",
  tabCheck: "3. اختبار سريع",
  walkRegion: "جولة موجّهة",
  readFrame: "اقرأ هذه الخطوة",
  back: "→ السابق",
  play: "تشغيل",
  pause: "إيقاف مؤقت",
  playAgain: "إعادة التشغيل",
  next: "التالي ←",
  walkNote:
    "الجولة مدخل إلى الدرس وليست الدرس كله. الشرح الكامل والتمثيلات والأمثلة المحلولة والتدريب في الأسفل.",
  startEyebrow: "ابدأ من هنا",
  fallbackHookTitle: "الفكرة في موقف واحد",
  fallbackIdeaTitle: "الفكرة",
  fallbackExampleTitle: "مثال محلول",
  ideaEyebrow: "الفكرة",
  ideaNumbered: (n) => `الفكرة · ${n}`,
  seeEyebrow: "شاهدها",
  watchOne: "شاهد مثالًا",
  watchAnother: "شاهد مثالًا آخر",
  watchAnotherNumbered: (n) => `شاهد مثالًا آخر · ${n}`,
  trapEyebrow: "انتبه — خطوة خاطئة",
  keepEyebrow: "احتفظ بهذه",
  recapTitle: (count) => {
    if (count === 0) return "احتفظ بهذا";
    if (count === 1) return "فكرة واحدة لتأخذها";
    return `${count} أفكار لتأخذها`;
  },
  kindLabel: (kind) => AR_KINDS[kind],
  figureLabel: (kind) => AR_FIGURES[kind],
  cardsRegion: "البطاقات",
  answered: (known, again) =>
    `${known + again} أُجيب عنها · ${known} حُفظت · ${again} للمراجعة. لا شيء يُسجَّل.`,
  showAnswer: (front) => `أظهر الإجابة: ${front}`,
  hideAnswer: (front) => `أخفِ الإجابة: ${front}`,
  recall: "استرجاع",
  guidedQuestion: "سؤال موجّه",
  misconception: "تصوّر خاطئ شائع",
  answer: "الإجابة",
  answerPrefix: "الإجابة:",
  tapReveal: "اضغط لإظهار الإجابة",
  hintTitle: "تلميح، ليس الإجابة",
  previous: "→ السابق",
  nextCard: "البطاقة التالية ←",
  again: "مرة أخرى",
  gotIt: "عرفتها",
  cardsNote:
    "هذه أسئلة الدرس نفسه. التدريب المُصحَّح هو الخطوة التالية؛ أما هذه البطاقات فتساعدك على التدريب فقط.",
  trueOrFalse: "صواب أم خطأ:",
  checkRegion: "اختبار سريع",
  checkLead:
    "أحد الأسئلة الموجّهة في هذا الدرس. اكتب إجابة لترى إجابة المؤلف والتغذية الراجعة.",
  checkLabel: "تحقق من إجابتي",
  incorrectLabel: "إذا اختلفت إجابتك فتحقق من هذا",
  answerLabel: "الإجابة",
  yourAnswerLabel: "إجابتك",
  compareLabel: "قارن حلك بهذا. لا شيء هنا يُصحَّح أو يُسجَّل.",
  anotherQuestion: "سؤال موجّه آخر",
  tryAgain: "أعد هذا الاختبار",
  checkNote:
    "تريد سؤالًا مُصحَّحًا؟ التدريب في الأسفل يُقدَّم من محرك الأسئلة ويُسجَّل في ملفك.",
  noCheck: "ليس لهذا الدرس اختبار سريع بعد؛ تدريبه الموجّه في الأسفل.",
};

const HI_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "व्यंजक",
  "maths.number-line": "संख्या रेखा",
  "maths.area-model": "क्षेत्रफल मॉडल",
  "maths.graph": "आलेख",
  "maths.proof": "प्रमाण",
  "physics.equation": "समीकरण",
  "physics.units": "मात्रक",
  "physics.model": "मॉडल",
  "physics.graph": "आलेख",
  "physics.experiment": "प्रयोग",
  "chemistry.equation": "समीकरण",
  "chemistry.formula": "सूत्र",
  "chemistry.particle-model": "कण मॉडल",
  "chemistry.calculation": "गणना",
  "biology.structure-function": "संरचना और कार्य",
  "biology.process": "प्रक्रम",
  "biology.diagram": "आरेख",
  "biology.experiment": "प्रयोग",
  "computing.code": "कोड",
  "computing.trace": "अनुगमन",
  "computing.test": "परीक्षण",
  "computing.debug": "त्रुटि सुधार",
};

const HI_FIGURES: Record<LessonFigureKind, string> = {
  venn: "वेन आरेख",
  tree: "वृक्ष आरेख",
  bar: "भाग-पूर्ण पट्टी",
  scatter: "प्रकीर्णन आलेख",
  "number-line": "संख्या रेखा",
  rectangle: "क्षेत्रफल मॉडल",
  "vertical-line": "ऊर्ध्वाधर रेखा परीक्षण",
  "right-triangle": "नामांकित समकोण त्रिभुज",
  pie: "वृत्त का त्रिज्यखंड",
  ray: "उत्तर से दिशा",
  grid: "स्थानीय मान ग्रिड",
};

const HI: StudioChrome = {
  title: "अपने ढंग से सीखिए",
  lead: "इसी पाठ से बनाया गया एक निर्देशित भ्रमण, फ़्लैशकार्ड और एक त्वरित जाँच — यहाँ कुछ भी अंकित नहीं होता।",
  listenRecap: "पाठ का सार सुनिए",
  modesLabel: "पाठ के मोड",
  tabWalk: "1. भ्रमण",
  tabCards: "2. फ़्लैशकार्ड",
  tabCheck: "3. त्वरित जाँच",
  walkRegion: "निर्देशित भ्रमण",
  readFrame: "यह चरण पढ़िए",
  back: "← पीछे",
  play: "चलाइए",
  pause: "रोकिए",
  playAgain: "फिर चलाइए",
  next: "आगे →",
  walkNote:
    "भ्रमण शुरुआत है, पूरा पाठ नहीं। पूरी व्याख्या, निरूपण, हल किए उदाहरण और अभ्यास नीचे हैं।",
  startEyebrow: "इससे शुरू करें",
  fallbackHookTitle: "एक स्थिति में विचार",
  fallbackIdeaTitle: "विचार",
  fallbackExampleTitle: "एक हल किया उदाहरण",
  ideaEyebrow: "विचार",
  ideaNumbered: (n) => `विचार · ${n}`,
  seeEyebrow: "इसे देखिए",
  watchOne: "एक देखिए",
  watchAnother: "एक और देखिए",
  watchAnotherNumbered: (n) => `एक और देखिए · ${n}`,
  trapEyebrow: "सावधान — एक गलत कदम",
  keepEyebrow: "इन्हें याद रखिए",
  recapTitle: (count) => {
    if (count === 0) return "इसे याद रखिए";
    if (count === 1) return "याद रखने की एक बात";
    return `${count} बातें याद रखने के लिए`;
  },
  kindLabel: (kind) => HI_KINDS[kind],
  figureLabel: (kind) => HI_FIGURES[kind],
  cardsRegion: "फ़्लैशकार्ड",
  answered: (known, again) =>
    `${known + again} का उत्तर दिया गया · ${known} याद · ${again} दोहराने के लिए। कुछ भी दर्ज नहीं होता।`,
  showAnswer: (front) => `उत्तर दिखाइए: ${front}`,
  hideAnswer: (front) => `उत्तर छिपाइए: ${front}`,
  recall: "स्मरण",
  guidedQuestion: "निर्देशित प्रश्न",
  misconception: "भ्रांति",
  answer: "उत्तर",
  answerPrefix: "उत्तर:",
  tapReveal: "उत्तर देखने के लिए दबाइए",
  hintTitle: "संकेत, उत्तर नहीं",
  previous: "← पिछला",
  nextCard: "अगला कार्ड →",
  again: "फिर से",
  gotIt: "समझ गया",
  cardsNote:
    "ये पाठ के अपने प्रश्न हैं। अंकित अभ्यास अगला कदम है; यह डेक केवल अभ्यास के लिए है।",
  trueOrFalse: "सही या गलत:",
  checkRegion: "त्वरित जाँच",
  checkLead:
    "इस पाठ का एक निर्देशित प्रश्न। लेखक का उत्तर और प्रतिक्रिया देखने के लिए उत्तर लिखिए।",
  checkLabel: "मेरा उत्तर जाँचिए",
  incorrectLabel: "अगर आपका उत्तर अलग है, तो यह देखिए",
  answerLabel: "उत्तर",
  yourAnswerLabel: "आपका उत्तर",
  compareLabel: "अपना काम इससे मिलाइए। यहाँ कुछ भी अंकित या दर्ज नहीं होता।",
  anotherQuestion: "एक और निर्देशित प्रश्न",
  tryAgain: "यह जाँच फिर कीजिए",
  checkNote:
    "अंकित प्रश्न चाहिए? नीचे का अभ्यास प्रश्न-इंजन से मिलता है और आपकी प्रोफ़ाइल में दर्ज होता है।",
  noCheck: "इस पाठ की त्वरित जाँच अभी नहीं है; इसका निर्देशित अभ्यास नीचे है।",
};

const BN_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "রাশি",
  "maths.number-line": "সংখ্যারেখা",
  "maths.area-model": "ক্ষেত্রফল মডেল",
  "maths.graph": "লেখচিত্র",
  "maths.proof": "প্রমাণ",
  "physics.equation": "সমীকরণ",
  "physics.units": "একক",
  "physics.model": "মডেল",
  "physics.graph": "লেখচিত্র",
  "physics.experiment": "পরীক্ষা",
  "chemistry.equation": "সমীকরণ",
  "chemistry.formula": "সূত্র",
  "chemistry.particle-model": "কণা মডেল",
  "chemistry.calculation": "হিসাব",
  "biology.structure-function": "গঠন ও কাজ",
  "biology.process": "প্রক্রিয়া",
  "biology.diagram": "চিত্র",
  "biology.experiment": "পরীক্ষা",
  "computing.code": "কোড",
  "computing.trace": "অনুসরণ",
  "computing.test": "পরীক্ষা",
  "computing.debug": "ত্রুটি খোঁজা",
};

const BN_FIGURES: Record<LessonFigureKind, string> = {
  venn: "ভেন চিত্র",
  tree: "বৃক্ষচিত্র",
  bar: "অংশ-পূর্ণ বার",
  scatter: "বিচ্ছুরণ লেখচিত্র",
  "number-line": "সংখ্যারেখা",
  rectangle: "ক্ষেত্রফল মডেল",
  "vertical-line": "উল্লম্ব-রেখা পরীক্ষা",
  "right-triangle": "নামাঙ্কিত সমকোণী ত্রিভুজ",
  pie: "বৃত্তের বৃত্তাংশ",
  ray: "উত্তর থেকে দিক",
  grid: "স্থানীয় মানের ঘর",
};

const BN: StudioChrome = {
  title: "নিজের মতো শিখুন",
  lead: "এই পাঠ থেকেই বানানো একটি পরিচালিত ভ্রমণ, ফ্ল্যাশকার্ড ও একটি দ্রুত যাচাই — এখানে কিছুই নম্বর দেওয়া হয় না।",
  listenRecap: "পাঠের সারাংশ শুনুন",
  modesLabel: "পাঠের ধরন",
  tabWalk: "1. ভ্রমণ",
  tabCards: "2. ফ্ল্যাশকার্ড",
  tabCheck: "3. দ্রুত যাচাই",
  walkRegion: "পরিচালিত ভ্রমণ",
  readFrame: "এই ধাপটি পড়ুন",
  back: "← পেছনে",
  play: "চালান",
  pause: "থামান",
  playAgain: "আবার চালান",
  next: "সামনে →",
  walkNote:
    "ভ্রমণটি শুরুর পথ, পুরো পাঠ নয়। সম্পূর্ণ ব্যাখ্যা, চিত্র, সমাধান করা উদাহরণ ও অনুশীলন নিচে আছে।",
  startEyebrow: "এটি দিয়ে শুরু করুন",
  fallbackHookTitle: "একটি পরিস্থিতিতে ভাবটি",
  fallbackIdeaTitle: "ভাবটি",
  fallbackExampleTitle: "একটি সমাধান করা উদাহরণ",
  ideaEyebrow: "ভাবটি",
  ideaNumbered: (n) => `ভাব · ${n}`,
  seeEyebrow: "দেখুন",
  watchOne: "একটি দেখুন",
  watchAnother: "আরেকটি দেখুন",
  watchAnotherNumbered: (n) => `আরেকটি দেখুন · ${n}`,
  trapEyebrow: "সাবধান — একটি ভুল ধাপ",
  keepEyebrow: "এগুলো মনে রাখুন",
  recapTitle: (count) => {
    if (count === 0) return "এটি মনে রাখুন";
    if (count === 1) return "মনে রাখার একটি কথা";
    return `মনে রাখার ${count}টি কথা`;
  },
  kindLabel: (kind) => BN_KINDS[kind],
  figureLabel: (kind) => BN_FIGURES[kind],
  cardsRegion: "ফ্ল্যাশকার্ড",
  answered: (known, again) =>
    `${known + again}টির উত্তর দেওয়া হয়েছে · ${known}টি মনে আছে · ${again}টি আরেকবার দেখা দরকার। কিছুই নথিভুক্ত হয় না।`,
  showAnswer: (front) => `উত্তর দেখান: ${front}`,
  hideAnswer: (front) => `উত্তর লুকান: ${front}`,
  recall: "মনে করা",
  guidedQuestion: "পরিচালিত প্রশ্ন",
  misconception: "ভুল ধারণা",
  answer: "উত্তর",
  answerPrefix: "উত্তর:",
  tapReveal: "উত্তর দেখতে চাপুন",
  hintTitle: "সংকেত, উত্তর নয়",
  previous: "← আগের",
  nextCard: "পরের কার্ড →",
  again: "আবার",
  gotIt: "বুঝেছি",
  cardsNote:
    "এগুলো এই পাঠের নিজের প্রশ্ন। নম্বরসহ অনুশীলন পরের ধাপ; এই সেটটি শুধু অভ্যাসের জন্য।",
  trueOrFalse: "ঠিক বা ভুল:",
  checkRegion: "দ্রুত যাচাই",
  checkLead:
    "এই পাঠের একটি পরিচালিত প্রশ্ন। লেখকের উত্তর ও মতামত দেখতে উত্তর লিখুন।",
  checkLabel: "আমার উত্তর যাচাই করুন",
  incorrectLabel: "আপনার উত্তর আলাদা হলে এটি দেখুন",
  answerLabel: "উত্তর",
  yourAnswerLabel: "আপনার উত্তর",
  compareLabel: "নিজের কাজের সঙ্গে এটি মিলিয়ে দেখুন। এখানে কিছুই নম্বর দেওয়া বা নথিভুক্ত হয় না।",
  anotherQuestion: "আরেকটি পরিচালিত প্রশ্ন",
  tryAgain: "এই যাচাই আবার করুন",
  checkNote:
    "নম্বরসহ প্রশ্ন চান? নিচের অনুশীলন প্রশ্ন-ইঞ্জিন থেকে আসে এবং আপনার প্রোফাইলে নথিভুক্ত হয়।",
  noCheck: "এই পাঠের দ্রুত যাচাই এখনও নেই; নিচে এর পরিচালিত অনুশীলন আছে।",
};

const HA_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Magana",
  "maths.number-line": "Layin lambobi",
  "maths.area-model": "Tsarin yanki",
  "maths.graph": "Jadawali",
  "maths.proof": "Hujja",
  "physics.equation": "Daidaito",
  "physics.units": "Awo",
  "physics.model": "Tsari",
  "physics.graph": "Jadawali",
  "physics.experiment": "Gwaji",
  "chemistry.equation": "Daidaito",
  "chemistry.formula": "Tsari",
  "chemistry.particle-model": "Tsarin barbashi",
  "chemistry.calculation": "Lissafi",
  "biology.structure-function": "Tsari da aiki",
  "biology.process": "Tsari",
  "biology.diagram": "Zane",
  "biology.experiment": "Gwaji",
  "computing.code": "Lambobin tsari",
  "computing.trace": "Bin diddigin",
  "computing.test": "Gwaji",
  "computing.debug": "Gano kurakurai",
};

const HA_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Zanen Venn",
  tree: "Itace",
  bar: "Sandar sashi da duka",
  scatter: "Jadawalin watsewa",
  "number-line": "Layin lambobi",
  rectangle: "Tsarin yanki",
  "vertical-line": "Gwajin layi a tsaye",
  "right-triangle": "Madaidaicin kusurwa mai suna",
  pie: "Zangon madauwari",
  ray: "Hanya daga arewa",
  grid: "Gidan darajar wuri",
};

const HA: StudioChrome = {
  title: "Koyi a yadda ya fi maka",
  lead: "Zagaye mai jagoranci, katunan tunawa da dubawa ɗaya cikin sauri — duk an gina su daga wannan darasin. Babu abin da ake ba wa maki a nan.",
  listenRecap: "Saurari taƙaitawar darasin",
  modesLabel: "Yanayin darasin",
  tabWalk: "1. Zagaye",
  tabCards: "2. Katunan tunawa",
  tabCheck: "3. Dubawa cikin sauri",
  walkRegion: "Zagaye mai jagoranci",
  readFrame: "Karanta wannan matakin",
  back: "← Baya",
  play: "Fara",
  pause: "Tsaya",
  playAgain: "Sake kunnawa",
  next: "Gaba →",
  walkNote:
    "Zagayen hanya ce ta shiga, ba dukan darasin ba. Cikakken bayani, misalai, misalan da aka warware da kuma ayyuka suna ƙasa.",
  startEyebrow: "Fara da wannan",
  fallbackHookTitle: "Ra'ayin a wani yanayi",
  fallbackIdeaTitle: "Ra'ayin",
  fallbackExampleTitle: "Misalin da aka warware",
  ideaEyebrow: "Ra'ayin",
  ideaNumbered: (n) => `Ra'ayin · ${n}`,
  seeEyebrow: "Duba",
  watchOne: "Kalli ɗaya",
  watchAnother: "Kalli wani",
  watchAnotherNumbered: (n) => `Kalli wani · ${n}`,
  trapEyebrow: "A hankali — matakin da ba daidai ba",
  keepEyebrow: "Riƙe wannan",
  recapTitle: (count) => {
    if (count === 0) return "Riƙe wannan";
    if (count === 1) return "Abu ɗaya da za a riƙe";
    return `Abubuwa ${count} da za a riƙe`;
  },
  kindLabel: (kind) => HA_KINDS[kind],
  figureLabel: (kind) => HA_FIGURES[kind],
  cardsRegion: "Katunan tunawa",
  answered: (known, again) =>
    `${known + again} an amsa · ${known} an tuna · ${again} za a sake dubawa. Babu abin da ake rubutawa.`,
  showAnswer: (front) => `Nuna amsa: ${front}`,
  hideAnswer: (front) => `Ɓoye amsa: ${front}`,
  recall: "Tunawa",
  guidedQuestion: "Tambayar jagoranci",
  misconception: "Ra'ayin da ba daidai ba",
  answer: "Amsa",
  answerPrefix: "Amsa:",
  tapReveal: "Danna don ganin amsar",
  hintTitle: "Alama, ba amsar ba",
  previous: "← Baya",
  nextCard: "Katin gaba →",
  again: "Sake",
  gotIt: "Na gane",
  cardsNote:
    "Waɗannan tambayoyin darasin ne da kansu. Ayyukan da ake ba da maki shi ne mataki na gaba; wannan jarin na taimaka maka ka yi shiri kawai.",
  trueOrFalse: "Gaskiya ko ƙarya:",
  checkRegion: "Dubawa cikin sauri",
  checkLead:
    "Ɗaya daga cikin tambayoyin jagoranci na wannan darasin. Rubuta amsa don ganin amsar marubucin da sharhinsa.",
  checkLabel: "Duba amsata",
  incorrectLabel: "Idan naka ya bambanta, duba wannan",
  answerLabel: "Amsar",
  yourAnswerLabel: "Amsarka",
  compareLabel: "Kwatanta aikinka da wannan. Babu abin da ake ba wa maki ko rubutawa a nan.",
  anotherQuestion: "Wata tambayar jagoranci",
  tryAgain: "Sake wannan dubawa",
  checkNote:
    "Kana son tambaya mai maki? Aikin da ke ƙasa injin tambayoyi ne ke bayarwa kuma ana rubuta shi a bayananka.",
  noCheck: "Wannan darasin ba shi da dubawa cikin sauri tukuna; aikin jagoranci yana ƙasa.",
};

const AM_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "አገላለጽ",
  "maths.number-line": "የቁጥር መስመር",
  "maths.area-model": "የስፋት ሞዴል",
  "maths.graph": "ግራፍ",
  "maths.proof": "ማስረጃ",
  "physics.equation": "ቀመር",
  "physics.units": "ክፍሎች",
  "physics.model": "ሞዴል",
  "physics.graph": "ግራፍ",
  "physics.experiment": "ሙከራ",
  "chemistry.equation": "ቀመር",
  "chemistry.formula": "ቀመር",
  "chemistry.particle-model": "የቅንጣት ሞዴል",
  "chemistry.calculation": "ስሌት",
  "biology.structure-function": "አወቃቀርና ተግባር",
  "biology.process": "ሂደት",
  "biology.diagram": "ሥዕላዊ መግለጫ",
  "biology.experiment": "ሙከራ",
  "computing.code": "ኮድ",
  "computing.trace": "ክትትል",
  "computing.test": "ሙከራ",
  "computing.debug": "ስህተት መመርመር",
};

const AM_FIGURES: Record<LessonFigureKind, string> = {
  venn: "የቬን ስእል",
  tree: "ዛፍ",
  bar: "የክፍል-ከሙሉ አሞሌ",
  scatter: "የተበታተኑ ነጥቦች ግራፍ",
  "number-line": "የቁጥር መስመር",
  rectangle: "የስፋት ሞዴል",
  "vertical-line": "የቁመት መስመር ፈተና",
  "right-triangle": "የተመሰጠረ ቐኝ ማዕዘን ትሪያንግል",
  pie: "የክብ ክፍል",
  ray: "ከሰሜን የሚወጣ ጨረር",
  grid: "የቦታ እሴት ሰንጠረዥ",
};

const AM: StudioChrome = {
  title: "በእርስዎ መንገድ ይማሩ",
  lead: "መመሪያ ያለው የአካሄድ ጉዞ፣ የማስታወሻ ካርዶችና አንድ ፈጣን ማረጋገጫ — ሁሉም ከዚህ ትምህርት የተሠሩ ናቸው። እዚህ ምንም አይመዘገብም።",
  listenRecap: "የትምህርቱን ማጠቃለያ ያዳምጡ",
  modesLabel: "የትምህርት ዘዴዎች",
  tabWalk: "1. የአካሄድ ጉዞ",
  tabCards: "2. የማስታወሻ ካርዶች",
  tabCheck: "3. ፈጣን ማረጋገጫ",
  walkRegion: "መመሪያ ያለው የአካሄድ ጉዞ",
  readFrame: "ይህን ደረጃ ያንብቡ",
  back: "← በስተኋላ",
  play: "ማጫወት",
  pause: "ለአፍታ ማቆም",
  playAgain: "እንደገና ማጫወት",
  next: "ቀጣይ →",
  walkNote:
    "የአካሄድ ጉዞው የመግቢያ መንገድ ነው፣ ሙሉ ትምህርቱ አይደለም። ሙሉ ማብራሪያው፣ ሥዕሎቹ፣ የተሰሩ ምሳሌዎችና ልምምዶች ከዚህ በታች አሉ።",
  startEyebrow: "በዚህ ይጀምሩ",
  fallbackHookTitle: "ሐሳቡ በአንድ ሁኔታ",
  fallbackIdeaTitle: "ሐሳቡ",
  fallbackExampleTitle: "የተሰራ ምሳሌ",
  ideaEyebrow: "ሐሳቡ",
  ideaNumbered: (n) => `ሐሳብ · ${n}`,
  seeEyebrow: "ይመልከቱ",
  watchOne: "አንዱን ይመልከቱ",
  watchAnother: "ሌላውን ይመልከቱ",
  watchAnotherNumbered: (n) => `ሌላውን ይመልከቱ · ${n}`,
  trapEyebrow: "ተጠንቀቁ — ትክክል ያልሆነው እርምጃ",
  keepEyebrow: "ይህን ያስታውሱ",
  recapTitle: (count) => {
    if (count === 0) return "ይህን ያስታውሱ";
    if (count === 1) return "አንድ የሚታወስ ነገር";
    return `${count} የሚታወሱ ነገሮች`;
  },
  kindLabel: (kind) => AM_KINDS[kind],
  figureLabel: (kind) => AM_FIGURES[kind],
  cardsRegion: "የማስታወሻ ካርዶች",
  answered: (known, again) =>
    `${known + again} ተመልሷል · ${known} ታውቋል · ${again} እንደገና ይታያል። ምንም አይመዘገብም።`,
  showAnswer: (front) => `መልስ አሳይ፦ ${front}`,
  hideAnswer: (front) => `መልስ ደብቅ፦ ${front}`,
  recall: "ማስታወስ",
  guidedQuestion: "የመመሪያ ጥያቄ",
  misconception: "የተሳሳተ ግንዛቤ",
  answer: "መልስ",
  answerPrefix: "መልስ፦",
  tapReveal: "መልሱን ለማየት ይንኩ",
  hintTitle: "ጥቆማ፣ መልስ አይደለም",
  previous: "← በስተኋላ",
  nextCard: "ቀጣይ ካርድ →",
  again: "እንደገና",
  gotIt: "ተረዳሁት",
  cardsNote:
    "እነዚህ የትምህርቱ የራሱ ጥያቄዎች ናቸው። በነጥብ የሚገመገሙ ልምምዶች ቀጣዩ ደረጃ ናቸው፤ እነዚህ ካርዶች ለማዘጋጀት ብቻ ይረዳሉ።",
  trueOrFalse: "እውነት ወይም ሐሰት፦",
  checkRegion: "ፈጣን ማረጋገጫ",
  checkLead:
    "ከዚህ ትምህርት የመመሪያ ጥያቄዎች አንዱ። መልስ ይጻፉና የደራሲውን መልስና ማብራሪያ ይመልከቱ።",
  checkLabel: "መልሴን ያረጋግጡ",
  incorrectLabel: "የእርስዎ የተለየ ከሆነ ይህን ይመልከቱ",
  answerLabel: "መልሱ",
  yourAnswerLabel: "የእርስዎ መልስ",
  compareLabel: "ሥራዎን ከዚህ ጋር ያወዳድሩ። እዚህ ምንም አይገመገምም፣ ምንም አይመዘገብም።",
  anotherQuestion: "ሌላ የመመሪያ ጥያቄ",
  tryAgain: "ይህን ማረጋገጫ እንደገና ይሞክሩ",
  checkNote:
    "በነጥብ የሚገመገም ጥያቄ ይፈልጋሉ? ከዚህ በታች ያለው ልምምድ በጥያቄ ሞተሩ የሚሰጥ ሲሆን በመዝገብዎ ውስጥ ይመዘገባል።",
  noCheck: "ይህ ትምህርት እስካሁን ፈጣን ማረጋገጫ የለውም፤ የመመሪያ ልምምዱ ከዚህ በታች አለ።",
};

const ID_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Ekspresi",
  "maths.number-line": "Garis bilangan",
  "maths.area-model": "Model luas",
  "maths.graph": "Grafik",
  "maths.proof": "Bukti",
  "physics.equation": "Persamaan",
  "physics.units": "Satuan",
  "physics.model": "Model",
  "physics.graph": "Grafik",
  "physics.experiment": "Eksperimen",
  "chemistry.equation": "Persamaan",
  "chemistry.formula": "Rumus",
  "chemistry.particle-model": "Model partikel",
  "chemistry.calculation": "Perhitungan",
  "biology.structure-function": "Struktur dan fungsi",
  "biology.process": "Proses",
  "biology.diagram": "Diagram",
  "biology.experiment": "Eksperimen",
  "computing.code": "Kode",
  "computing.trace": "Lacak",
  "computing.test": "Uji",
  "computing.debug": "Debug",
};

const ID_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Diagram Venn",
  tree: "Diagram pohon",
  bar: "Batang bagian-keseluruhan",
  scatter: "Grafik sebar",
  "number-line": "Garis bilangan",
  rectangle: "Model luas",
  "vertical-line": "Uji garis vertikal",
  "right-triangle": "Segitiga siku-siku berlabel",
  pie: "Sektor lingkaran",
  ray: "Sinar dari utara",
  grid: "Kisi nilai tempat",
};

const ID: StudioChrome = {
  title: "Belajar dengan cara Anda",
  lead: "Panduan langkah demi langkah, kartu belajar, dan satu pemeriksaan cepat — semuanya dibuat dari pelajaran ini. Tidak ada yang dinilai di sini.",
  listenRecap: "Dengarkan ringkasan pelajaran",
  modesLabel: "Mode pelajaran",
  tabWalk: "1. Panduan",
  tabCards: "2. Kartu",
  tabCheck: "3. Pemeriksaan cepat",
  walkRegion: "Panduan langkah demi langkah",
  readFrame: "Baca langkah ini",
  back: "← Kembali",
  play: "Putar",
  pause: "Jeda",
  playAgain: "Putar lagi",
  next: "Berikutnya →",
  walkNote:
    "Panduan ini adalah pintu masuk, bukan seluruh pelajaran. Penjelasan lengkap, gambar, contoh yang dikerjakan, dan latihan ada di bawah.",
  startEyebrow: "Mulai di sini",
  fallbackHookTitle: "Gagasan dalam satu situasi",
  fallbackIdeaTitle: "Gagasan",
  fallbackExampleTitle: "Contoh yang dikerjakan",
  ideaEyebrow: "Gagasan",
  ideaNumbered: (n) => `Gagasan · ${n}`,
  seeEyebrow: "Lihat ini",
  watchOne: "Lihat satu contoh",
  watchAnother: "Lihat contoh lain",
  watchAnotherNumbered: (n) => `Lihat contoh lain · ${n}`,
  trapEyebrow: "Hati-hati — langkah yang salah",
  keepEyebrow: "Ingat ini",
  recapTitle: (count) => {
    if (count === 0) return "Ingat ini";
    if (count === 1) return "Satu hal untuk diingat";
    return `${count} hal untuk diingat`;
  },
  kindLabel: (kind) => ID_KINDS[kind],
  figureLabel: (kind) => ID_FIGURES[kind],
  cardsRegion: "Kartu belajar",
  answered: (known, again) =>
    `${known + again} dijawab · ${known} sudah tahu · ${again} ulangi. Tidak ada yang dicatat.`,
  showAnswer: (front) => `Tampilkan jawaban: ${front}`,
  hideAnswer: (front) => `Sembunyikan jawaban: ${front}`,
  recall: "Mengulang",
  guidedQuestion: "Pertanyaan terbimbing",
  misconception: "Kesalahpahaman",
  answer: "Jawaban",
  answerPrefix: "Jawaban:",
  tapReveal: "Ketuk untuk melihat jawaban",
  hintTitle: "Petunjuk, bukan jawaban",
  previous: "← Sebelumnya",
  nextCard: "Kartu berikutnya →",
  again: "Lagi",
  gotIt: "Saya sudah tahu",
  cardsNote:
    "Ini adalah pertanyaan dari pelajaran ini sendiri. Latihan bertanda adalah langkah berikutnya; tumpukan kartu ini hanya membantu Anda berlatih.",
  trueOrFalse: "Benar atau salah:",
  checkRegion: "Pemeriksaan cepat",
  checkLead:
    "Salah satu pertanyaan terbimbing dari pelajaran ini. Tulis jawaban untuk melihat jawaban penulis dan penjelasannya.",
  checkLabel: "Periksa jawaban saya",
  incorrectLabel: "Jika jawaban Anda berbeda, perhatikan ini",
  answerLabel: "Jawabannya",
  yourAnswerLabel: "Jawaban Anda",
  compareLabel: "Bandingkan pekerjaan Anda dengan ini. Tidak ada yang dinilai atau dicatat di sini.",
  anotherQuestion: "Pertanyaan terbimbing lain",
  tryAgain: "Ulangi pemeriksaan ini",
  checkNote:
    "Ingin pertanyaan bertanda? Latihan di bawah dilayani oleh mesin soal dan dicatat di profil Anda.",
  noCheck: "Pelajaran ini belum memiliki pemeriksaan cepat; latihan terbimbingnya ada di bawah.",
};

const VI_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Biểu thức",
  "maths.number-line": "Trục số",
  "maths.area-model": "Mô hình diện tích",
  "maths.graph": "Đồ thị",
  "maths.proof": "Chứng minh",
  "physics.equation": "Phương trình",
  "physics.units": "Đơn vị",
  "physics.model": "Mô hình",
  "physics.graph": "Đồ thị",
  "physics.experiment": "Thí nghiệm",
  "chemistry.equation": "Phương trình",
  "chemistry.formula": "Công thức",
  "chemistry.particle-model": "Mô hình hạt",
  "chemistry.calculation": "Tính toán",
  "biology.structure-function": "Cấu trúc và chức năng",
  "biology.process": "Quá trình",
  "biology.diagram": "Sơ đồ",
  "biology.experiment": "Thí nghiệm",
  "computing.code": "Mã",
  "computing.trace": "Truy vết",
  "computing.test": "Kiểm thử",
  "computing.debug": "Gỡ lỗi",
};

const VI_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Biểu đồ Ven",
  tree: "Sơ đồ cây",
  bar: "Thanh phần trên tổng thể",
  scatter: "Đồ thị phân tán",
  "number-line": "Trục số",
  rectangle: "Mô hình diện tích",
  "vertical-line": "Kiểm tra đường thẳng đứng",
  "right-triangle": "Tam giác vuông có nhãn",
  pie: "Hình quạt tròn",
  ray: "Tia từ phương bắc",
  grid: "Lưới giá trị theo vị trí",
};

const VI: StudioChrome = {
  title: "Học theo cách của bạn",
  lead: "Một lộ trình từng bước, thẻ ghi nhớ và một bài kiểm tra nhanh — tất cả đều dựng từ bài học này. Không có gì được chấm ở đây.",
  listenRecap: "Nghe tóm tắt bài học",
  modesLabel: "Chế độ bài học",
  tabWalk: "1. Xem từng bước",
  tabCards: "2. Thẻ ghi nhớ",
  tabCheck: "3. Kiểm tra nhanh",
  walkRegion: "Lộ trình từng bước",
  readFrame: "Đọc bước này",
  back: "← Quay lại",
  play: "Phát",
  pause: "Tạm dừng",
  playAgain: "Phát lại",
  next: "Tiếp theo →",
  walkNote:
    "Phần xem từng bước là lối vào, không phải toàn bộ bài học. Toàn bộ phần giải thích, hình vẽ, ví dụ đã giải và bài luyện tập nằm bên dưới.",
  startEyebrow: "Bắt đầu với điều này",
  fallbackHookTitle: "Ý tưởng trong một tình huống",
  fallbackIdeaTitle: "Ý tưởng",
  fallbackExampleTitle: "Một ví dụ đã giải",
  ideaEyebrow: "Ý tưởng",
  ideaNumbered: (n) => `Ý tưởng · ${n}`,
  seeEyebrow: "Xem hình này",
  watchOne: "Xem một ví dụ",
  watchAnother: "Xem ví dụ khác",
  watchAnotherNumbered: (n) => `Xem ví dụ khác · ${n}`,
  trapEyebrow: "Chú ý — bước làm sai",
  keepEyebrow: "Ghi nhớ điều này",
  recapTitle: (count) => {
    if (count === 0) return "Ghi nhớ điều này";
    if (count === 1) return "Một điều cần nhớ";
    return `${count} điều cần nhớ`;
  },
  kindLabel: (kind) => VI_KINDS[kind],
  figureLabel: (kind) => VI_FIGURES[kind],
  cardsRegion: "Thẻ ghi nhớ",
  answered: (known, again) =>
    `${known + again} đã trả lời · ${known} đã nhớ · ${again} cần xem lại. Không có gì được ghi lại.`,
  showAnswer: (front) => `Hiện đáp án: ${front}`,
  hideAnswer: (front) => `Ẩn đáp án: ${front}`,
  recall: "Nhớ lại",
  guidedQuestion: "Câu hỏi hướng dẫn",
  misconception: "Hiểu nhầm",
  answer: "Đáp án",
  answerPrefix: "Đáp án:",
  tapReveal: "Chạm để xem đáp án",
  hintTitle: "Gợi ý, không phải đáp án",
  previous: "← Trước",
  nextCard: "Thẻ tiếp theo →",
  again: "Lại",
  gotIt: "Tôi đã hiểu",
  cardsNote:
    "Đây là những câu hỏi của chính bài học này. Phần luyện tập có chấm điểm là bước tiếp theo; chồng thẻ này chỉ giúp bạn luyện tập.",
  trueOrFalse: "Đúng hay sai:",
  checkRegion: "Kiểm tra nhanh",
  checkLead:
    "Một trong những câu hỏi hướng dẫn của bài học này. Hãy viết câu trả lời để xem đáp án của tác giả và phần giải thích.",
  checkLabel: "Kiểm tra câu trả lời của tôi",
  incorrectLabel: "Nếu câu trả lời của bạn khác, hãy xem điều này",
  answerLabel: "Đáp án",
  yourAnswerLabel: "Câu trả lời của bạn",
  compareLabel: "So sánh bài làm của bạn với nội dung này. Không có gì được chấm hay ghi lại ở đây.",
  anotherQuestion: "Câu hỏi hướng dẫn khác",
  tryAgain: "Thử lại bài kiểm tra này",
  checkNote:
    "Muốn câu hỏi có chấm điểm? Phần luyện tập bên dưới do hệ thống câu hỏi cung cấp và được ghi vào hồ sơ của bạn.",
  noCheck: "Bài học này chưa có bài kiểm tra nhanh; phần luyện tập có hướng dẫn nằm bên dưới.",
};

const EN: StudioChrome = {
  title: "Learn it your way",
  lead: "A guided walkthrough, flashcards and one quick check — all built from this lesson. Nothing here is marked.",
  listenRecap: "Listen to the lesson recap",
  modesLabel: "Lesson modes",
  tabWalk: "1. Walkthrough",
  tabCards: "2. Flashcards",
  tabCheck: "3. Quick check",
  walkRegion: "Guided walkthrough",
  readFrame: "Read this frame",
  back: "← Back",
  play: "Play",
  pause: "Pause",
  playAgain: "Play again",
  next: "Next →",
  walkNote:
    "The walkthrough is a way in, not the whole lesson. The full explanation, representations, worked examples and practice are below.",
  startEyebrow: "Start with this",
  fallbackHookTitle: "The idea in one situation",
  fallbackIdeaTitle: "The idea",
  fallbackExampleTitle: "A worked example",
  ideaEyebrow: "The idea",
  ideaNumbered: (n) => `The idea · ${n}`,
  seeEyebrow: "See it",
  watchOne: "Watch one",
  watchAnother: "Watch another",
  watchAnotherNumbered: (n) => `Watch another · ${n}`,
  trapEyebrow: "Watch out — a wrong move",
  keepEyebrow: "Keep these",
  recapTitle: (count) => {
    if (count === 0) return "Keep this";
    if (count === 1) return "One thing to take away";
    return `${count} things to take away`;
  },
  kindLabel: (kind) => EN_KINDS[kind],
  figureLabel: (kind) => EN_FIGURES[kind],
  cardsRegion: "Flashcards",
  answered: (known, again) =>
    `${known + again} answered · ${known} remembered · ${again} to revisit. Nothing is recorded.`,
  showAnswer: (front) => `Show answer: ${front}`,
  hideAnswer: (front) => `Hide answer: ${front}`,
  recall: "Recall",
  guidedQuestion: "Guided question",
  misconception: "Misconception",
  answer: "Answer",
  answerPrefix: "Answer:",
  tapReveal: "Tap to reveal the answer",
  hintTitle: "A hint, not the answer",
  previous: "← Previous",
  nextCard: "Next card →",
  again: "Again",
  gotIt: "Got it",
  cardsNote:
    "These are the lesson's own questions. Marked practice is the next step; this deck only helps you rehearse.",
  trueOrFalse: "True or false:",
  checkRegion: "Quick check",
  checkLead:
    "One of this lesson's guided questions. Type an answer to see the authored answer and feedback.",
  checkLabel: "Check my answer",
  incorrectLabel: "If yours is different, check this",
  answerLabel: "The answer",
  yourAnswerLabel: "Your answer",
  compareLabel: "Compare your working with this. Nothing here is marked or recorded.",
  anotherQuestion: "Another guided question",
  tryAgain: "Try this check again",
  checkNote:
    "Want a marked question? The practice below is served by the question engine and recorded against your profile.",
  noCheck: "This lesson has no quick check yet; its guided practice is below.",
};

const ES: StudioChrome = {
  title: "Aprende a tu manera",
  lead: "Un recorrido guiado, tarjetas y una comprobación rápida, todo construido a partir de esta lección. Nada de esto se califica.",
  listenRecap: "Escuchar el resumen de la lección",
  modesLabel: "Modos de la lección",
  tabWalk: "1. Recorrido",
  tabCards: "2. Tarjetas",
  tabCheck: "3. Comprobación rápida",
  walkRegion: "Recorrido guiado",
  readFrame: "Leer este paso",
  back: "← Atrás",
  play: "Reproducir",
  pause: "Pausa",
  playAgain: "Repetir",
  next: "Siguiente →",
  walkNote:
    "El recorrido es una entrada, no la lección completa. La explicación, las representaciones, los ejemplos resueltos y la práctica están debajo.",
  startEyebrow: "Empieza así",
  fallbackHookTitle: "La idea en una situación",
  fallbackIdeaTitle: "La idea",
  fallbackExampleTitle: "Un ejemplo resuelto",
  ideaEyebrow: "La idea",
  ideaNumbered: (n) => `La idea · ${n}`,
  seeEyebrow: "Míralo",
  watchOne: "Mira uno",
  watchAnother: "Mira otro",
  watchAnotherNumbered: (n) => `Mira otro · ${n}`,
  trapEyebrow: "Cuidado: un paso equivocado",
  keepEyebrow: "Quédate con esto",
  recapTitle: (count) => {
    if (count === 0) return "Quédate con esto";
    if (count === 1) return "Una idea para recordar";
    return `${count} ideas para recordar`;
  },
  kindLabel: (kind) => ES_KINDS[kind],
  figureLabel: (kind) => ES_FIGURES[kind],
  cardsRegion: "Tarjetas",
  answered: (known, again) =>
    `${known + again} respondidas · ${known} recordadas · ${again} por repasar. No se registra nada.`,
  showAnswer: (front) => `Mostrar respuesta: ${front}`,
  hideAnswer: (front) => `Ocultar respuesta: ${front}`,
  recall: "Recordar",
  guidedQuestion: "Pregunta guiada",
  misconception: "Error frecuente",
  answer: "Respuesta",
  answerPrefix: "Respuesta:",
  tapReveal: "Toca para ver la respuesta",
  hintTitle: "Una pista, no la respuesta",
  previous: "← Anterior",
  nextCard: "Siguiente tarjeta →",
  again: "Otra vez",
  gotIt: "Lo sabía",
  cardsNote:
    "Estas son las preguntas de la propia lección. La práctica calificada es el paso siguiente; este mazo solo te ayuda a ensayar.",
  trueOrFalse: "Verdadero o falso:",
  checkRegion: "Comprobación rápida",
  checkLead:
    "Una de las preguntas guiadas de esta lección. Escribe una respuesta para ver la respuesta del autor y sus comentarios.",
  checkLabel: "Comprobar mi respuesta",
  incorrectLabel: "Si la tuya es distinta, revisa esto",
  answerLabel: "La respuesta",
  yourAnswerLabel: "Tu respuesta",
  compareLabel: "Compara tu razonamiento con esto. Aquí no se califica ni se registra nada.",
  anotherQuestion: "Otra pregunta guiada",
  tryAgain: "Repetir esta comprobación",
  checkNote:
    "¿Quieres una pregunta calificada? La práctica de abajo la sirve el motor de preguntas y se registra en tu perfil.",
  noCheck: "Esta lección todavía no tiene comprobación rápida; su práctica guiada está debajo.",
};

const SW_KINDS: Record<StudioBlockKind, string> = {
  "maths.expression": "Usemi",
  "maths.number-line": "Mstari wa namba",
  "maths.area-model": "Mfano wa eneo",
  "maths.graph": "Grafu",
  "maths.proof": "Uthibitisho",
  "physics.equation": "Mlinganyo",
  "physics.units": "Vipimo",
  "physics.model": "Mfano",
  "physics.graph": "Grafu",
  "physics.experiment": "Jaribio",
  "chemistry.equation": "Mlinganyo",
  "chemistry.formula": "Fomula",
  "chemistry.particle-model": "Mfano wa chembe",
  "chemistry.calculation": "Hesabu",
  "biology.structure-function": "Muundo na kazi",
  "biology.process": "Mchakato",
  "biology.diagram": "Mchoro",
  "biology.experiment": "Jaribio",
  "computing.code": "Msimbo",
  "computing.trace": "Ufuatiliaji",
  "computing.test": "Jaribio",
  "computing.debug": "Utatuzi",
};

const SW_FIGURES: Record<LessonFigureKind, string> = {
  venn: "Mchoro wa Venn",
  tree: "Mchoro wa mti",
  bar: "Upau wa sehemu",
  scatter: "Grafu ya mtawanyiko",
  "number-line": "Mstari wa namba",
  rectangle: "Mfano wa eneo",
  "vertical-line": "Jaribio la mstari wima",
  "right-triangle": "Pembetatu ya kulia yenye lebo",
  pie: "Sekta ya duara",
  ray: "Mwelekeo kutoka kaskazini",
  grid: "Gridi ya thamani ya nafasi",
};

const FR: StudioChrome = {
  title: "Apprends à ta façon",
  lead: "Un parcours guidé, des cartes et une vérification rapide, tous construits à partir de cette leçon. Rien ici n'est noté.",
  listenRecap: "Écouter le résumé de la leçon",
  modesLabel: "Modes de la leçon",
  tabWalk: "1. Parcours",
  tabCards: "2. Cartes",
  tabCheck: "3. Vérification rapide",
  walkRegion: "Parcours guidé",
  readFrame: "Lire cette étape",
  back: "← Retour",
  play: "Lire",
  pause: "Pause",
  playAgain: "Rejouer",
  next: "Suivant →",
  walkNote:
    "Le parcours est une entrée, pas la leçon entière. L'explication, les représentations, les exemples résolus et l'exercice sont plus bas.",
  startEyebrow: "Commence ici",
  fallbackHookTitle: "L'idée dans une situation",
  fallbackIdeaTitle: "L'idée",
  fallbackExampleTitle: "Un exemple résolu",
  ideaEyebrow: "L'idée",
  ideaNumbered: (n) => `L'idée · ${n}`,
  seeEyebrow: "Vois-le",
  watchOne: "Regarde un exemple",
  watchAnother: "Regarde un autre",
  watchAnotherNumbered: (n) => `Regarde un autre · ${n}`,
  trapEyebrow: "Attention : un pas faux",
  keepEyebrow: "Retiens ceci",
  recapTitle: (count) => {
    if (count === 0) return "Retiens ceci";
    if (count === 1) return "Une idée à retenir";
    return `${count} idées à retenir`;
  },
  kindLabel: (kind) => FR_KINDS[kind],
  figureLabel: (kind) => FR_FIGURES[kind],
  cardsRegion: "Cartes",
  answered: (known, again) =>
    `${known + again} répondues · ${known} retenues · ${again} à revoir. Rien n'est enregistré.`,
  showAnswer: (front) => `Afficher la réponse : ${front}`,
  hideAnswer: (front) => `Masquer la réponse : ${front}`,
  recall: "Rappel",
  guidedQuestion: "Question guidée",
  misconception: "Erreur fréquente",
  answer: "Réponse",
  answerPrefix: "Réponse :",
  tapReveal: "Touche pour révéler la réponse",
  hintTitle: "Un indice, pas la réponse",
  previous: "← Précédent",
  nextCard: "Carte suivante →",
  again: "Encore",
  gotIt: "Je savais",
  cardsNote:
    "Ce sont les questions de la leçon elle-même. L'exercice noté est l'étape suivante ; ce paquet t'aide seulement à t'entraîner.",
  trueOrFalse: "Vrai ou faux :",
  checkRegion: "Vérification rapide",
  checkLead:
    "Une des questions guidées de cette leçon. Écris une réponse pour voir la réponse de l'auteur et son retour.",
  checkLabel: "Vérifier ma réponse",
  incorrectLabel: "Si la tienne diffère, vérifie ceci",
  answerLabel: "La réponse",
  yourAnswerLabel: "Ta réponse",
  compareLabel: "Compare ton raisonnement avec ceci. Rien ici n'est noté ni enregistré.",
  anotherQuestion: "Une autre question guidée",
  tryAgain: "Refaire cette vérification",
  checkNote:
    "Tu veux une question notée ? L'exercice ci-dessous est servi par le moteur de questions et enregistré dans ton profil.",
  noCheck: "Cette leçon n'a pas encore de vérification rapide ; son exercice guidé est plus bas.",
};

const PT: StudioChrome = {
  title: "Aprenda do seu jeito",
  lead: "Um percurso guiado, cartões e uma verificação rápida, todos feitos a partir desta lição. Nada aqui é avaliado.",
  listenRecap: "Ouvir o resumo da lição",
  modesLabel: "Modos da lição",
  tabWalk: "1. Percurso",
  tabCards: "2. Cartões",
  tabCheck: "3. Verificação rápida",
  walkRegion: "Percurso guiado",
  readFrame: "Ler esta etapa",
  back: "← Voltar",
  play: "Ouvir",
  pause: "Pausar",
  playAgain: "Ouvir de novo",
  next: "Próximo →",
  walkNote:
    "O percurso é uma entrada, não a lição inteira. A explicação completa, as representações, os exemplos resolvidos e a prática estão abaixo.",
  startEyebrow: "Comece aqui",
  fallbackHookTitle: "A ideia em uma situação",
  fallbackIdeaTitle: "A ideia",
  fallbackExampleTitle: "Um exemplo resolvido",
  ideaEyebrow: "A ideia",
  ideaNumbered: (n) => `A ideia · ${n}`,
  seeEyebrow: "Veja",
  watchOne: "Veja um exemplo",
  watchAnother: "Veja outro",
  watchAnotherNumbered: (n) => `Veja outro · ${n}`,
  trapEyebrow: "Atenção: um passo errado",
  keepEyebrow: "Guarde isto",
  recapTitle: (count) => {
    if (count === 0) return "Guarde isto";
    if (count === 1) return "Uma coisa para guardar";
    return `${count} coisas para guardar`;
  },
  kindLabel: (kind) => PT_KINDS[kind],
  figureLabel: (kind) => PT_FIGURES[kind],
  cardsRegion: "Cartões",
  answered: (known, again) =>
    `${known + again} respondidos · ${known} lembrados · ${again} para revisar. Nada é registrado.`,
  showAnswer: (front) => `Mostrar resposta: ${front}`,
  hideAnswer: (front) => `Esconder resposta: ${front}`,
  recall: "Recordar",
  guidedQuestion: "Pergunta guiada",
  misconception: "Erro comum",
  answer: "Resposta",
  answerPrefix: "Resposta:",
  tapReveal: "Toque para revelar a resposta",
  hintTitle: "Uma dica, não a resposta",
  previous: "← Anterior",
  nextCard: "Próximo cartão →",
  again: "De novo",
  gotIt: "Entendi",
  cardsNote:
    "Estas são as perguntas da própria lição. A prática avaliada é o próximo passo; este baralho só ajuda a treinar.",
  trueOrFalse: "Verdadeiro ou falso:",
  checkRegion: "Verificação rápida",
  checkLead:
    "Uma das perguntas guiadas desta lição. Digite uma resposta para ver a resposta do autor e o retorno.",
  checkLabel: "Conferir minha resposta",
  incorrectLabel: "Se a sua for diferente, verifique isto",
  answerLabel: "A resposta",
  yourAnswerLabel: "Sua resposta",
  compareLabel: "Compare seu trabalho com isto. Nada aqui é avaliado nem registrado.",
  anotherQuestion: "Outra pergunta guiada",
  tryAgain: "Refazer esta verificação",
  checkNote:
    "Quer uma pergunta avaliada? A prática abaixo é gerada pelo mecanismo de perguntas e registrada no seu perfil.",
  noCheck: "Esta lição ainda não tem verificação rápida; a prática guiada está abaixo.",
};

const SW: StudioChrome = {
  title: "Jifunze kwa njia yako",
  lead: "Mwongozo wa hatua kwa hatua, kadi na ukaguzi mmoja wa haraka — vyote kutoka somo hili. Hakuna kinachohitimu hapa.",
  listenRecap: "Sikiliza muhtasari wa somo",
  modesLabel: "Njia za somo",
  tabWalk: "1. Mwongozo",
  tabCards: "2. Kadi",
  tabCheck: "3. Ukaguzi wa haraka",
  walkRegion: "Mwongozo wa hatua kwa hatua",
  readFrame: "Soma hatua hii",
  back: "← Rudi",
  play: "Anza",
  pause: "Simamisha",
  playAgain: "Anza tena",
  next: "Endelea →",
  walkNote:
    "Mwongozo ni njia ya kuingia, si somo lote. Maelezo kamili, vielelezo, mifano iliyofanyiwa kazi na mazoezi ziko chini.",
  startEyebrow: "Anza hapa",
  fallbackHookTitle: "Wazo katika hali moja",
  fallbackIdeaTitle: "Wazo",
  fallbackExampleTitle: "Mfano uliofanyiwa kazi",
  ideaEyebrow: "Wazo",
  ideaNumbered: (n) => `Wazo · ${n}`,
  seeEyebrow: "Liona",
  watchOne: "Tazama moja",
  watchAnother: "Tazama lingine",
  watchAnotherNumbered: (n) => `Tazama lingine · ${n}`,
  trapEyebrow: "Angalia — hatua isiyo sahihi",
  keepEyebrow: "Kumbuka haya",
  recapTitle: (count) => {
    if (count === 0) return "Kumbuka hili";
    if (count === 1) return "Jambo moja la kukumbuka";
    return `Mambo ${count} ya kukumbuka`;
  },
  kindLabel: (kind) => SW_KINDS[kind],
  figureLabel: (kind) => SW_FIGURES[kind],
  cardsRegion: "Kadi",
  answered: (known, again) =>
    `${known + again} zimejibiwa · ${known} zimekumbukwa · ${again} za kurudia. Hakuna kinachorekodiwa.`,
  showAnswer: (front) => `Onyesha jibu: ${front}`,
  hideAnswer: (front) => `Ficha jibu: ${front}`,
  recall: "Kumbuka",
  guidedQuestion: "Swali la mwongozo",
  misconception: "Dhana potofu",
  answer: "Jibu",
  answerPrefix: "Jibu:",
  tapReveal: "Gusa kuona jibu",
  hintTitle: "Kidokezo, si jibu",
  previous: "← Nyuma",
  nextCard: "Kadi inayofuata →",
  again: "Tena",
  gotIt: "Nimeelewa",
  cardsNote:
    "Haya ni maswali ya somo lenyewe. Mazoezi yanayohitimu ni hatua inayofuata; kadi hizi zinakusaidia kujifunza tu.",
  trueOrFalse: "Kweli au uongo:",
  checkRegion: "Ukaguzi wa haraka",
  checkLead:
    "Moja ya maswali ya mwongozo ya somo hili. Andika jibu kuona jibu lililoandikwa na maelezo.",
  checkLabel: "Kagua jibu langu",
  incorrectLabel: "Kama lako ni tofauti, angalia hili",
  answerLabel: "Jibu",
  yourAnswerLabel: "Jibu lako",
  compareLabel: "Linganisha kazi yako na hii. Hakuna kinachohitimu au kurekodiwa hapa.",
  anotherQuestion: "Swali lingine la mwongozo",
  tryAgain: "Jaribu ukaguzi huu tena",
  checkNote:
    "Unataka swali linalohitimu? Mazoezi chini yanatolewa na injini ya maswali na hurekodiwa kwenye wasifu wako.",
  noCheck: "Somo hili bado halina ukaguzi wa haraka; mazoezi yake ya mwongozo yako chini.",
};

/** The studio's words for a lesson language: Spanish, French, Swahili, or
 *  English. A regional code (`es-MX`) follows its language, because the
 *  authored lesson does too. */
export function studioChrome(language: string | undefined): StudioChrome {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  if (code === "es") return ES;
  if (code === "fr") return FR;
  if (code === "sw") return SW;
  if (code === "pt") return PT;
  if (code === "ar") return AR;
  if (code === "hi") return HI;
  if (code === "bn") return BN;
  if (code === "ha") return HA;
  if (code === "am") return AM;
  if (code === "id") return ID;
  if (code === "vi") return VI;
  return EN;
}

/** The question-first taught path's own labels. English is the original
 *  wording; Spanish is the first translated taught path. Other languages fall
 *  back to English until their taught path is authored. */
export interface TaughtChrome {
  readonly yourTurn: string;
  readonly tryThisFirst: string;
  readonly chooseAnswer: string;
  readonly yourAnswer: string;
  readonly rule: string;
  readonly quickGo: string;
  readonly formula: string;
  readonly yes: string;
  readonly notQuite: string;
  readonly answerIs: (answer: string) => string;
  readonly chooseQuick: string;
  readonly checkYourself: string;
  readonly ideaOf: (n: number, total: number) => string;
  readonly watchOut: string;
  readonly wrongIdea: string;
  readonly whyItFails: string;
  readonly theFix: string;
  readonly step: (n: number) => string;
  readonly why: string;
  readonly answer: string;
  readonly morePractice: string;
  readonly tryEach: string;
}

const EN_TAUGHT: TaughtChrome = {
  yourTurn: "Your turn",
  tryThisFirst: "Try this first",
  chooseAnswer: "Choose an answer",
  yourAnswer: "Your answer",
  rule: "Rule",
  quickGo: "Quick go",
  formula: "Formula",
  yes: "Yes.",
  notQuite: "Not quite.",
  answerIs: (answer) => `The answer is ${answer}.`,
  chooseQuick: "Choose an answer for the quick go",
  checkYourself: "Check yourself",
  ideaOf: (n, total) => `Idea ${n} of ${total}`,
  watchOut: "Watch out",
  wrongIdea: "The wrong idea",
  whyItFails: "Why it fails",
  theFix: "The fix",
  step: (n) => `Step ${n}`,
  why: "Why:",
  answer: "Answer",
  morePractice: "More practice",
  tryEach: "Try each one. A hint is there if you need it, and the answer waits until you have had a go.",
};

const ES_TAUGHT: TaughtChrome = {
  yourTurn: "Tu turno",
  tryThisFirst: "Prueba esto primero",
  chooseAnswer: "Elige una respuesta",
  yourAnswer: "Tu respuesta",
  rule: "Regla",
  quickGo: "Prueba rápida",
  formula: "Fórmula",
  yes: "Sí.",
  notQuite: "No exactamente.",
  answerIs: (answer) => `La respuesta es ${answer}.`,
  chooseQuick: "Elige una respuesta para la prueba rápida",
  checkYourself: "Compruébalo",
  ideaOf: (n, total) => `Idea ${n} de ${total}`,
  watchOut: "Cuidado",
  wrongIdea: "La idea equivocada",
  whyItFails: "Por qué falla",
  theFix: "La corrección",
  step: (n) => `Paso ${n}`,
  why: "Por qué:",
  answer: "Respuesta",
  morePractice: "Más práctica",
  tryEach: "Prueba cada una. Tienes una pista si la necesitas y la respuesta aparece cuando lo hayas intentado.",
};

const FR_TAUGHT: TaughtChrome = {
  yourTurn: "À ton tour",
  tryThisFirst: "Essaie d'abord",
  chooseAnswer: "Choisis une réponse",
  yourAnswer: "Ta réponse",
  rule: "Règle",
  quickGo: "Vérification rapide",
  formula: "Formule",
  yes: "Oui.",
  notQuite: "Pas tout à fait.",
  answerIs: (answer) => `La réponse est ${answer}.`,
  chooseQuick: "Choisis une réponse pour la vérification rapide",
  checkYourself: "Vérifie ta réponse",
  ideaOf: (n, total) => `Idée ${n} sur ${total}`,
  watchOut: "Attention",
  wrongIdea: "L'idée fausse",
  whyItFails: "Pourquoi elle échoue",
  theFix: "La correction",
  step: (n) => `Étape ${n}`,
  why: "Pourquoi :",
  answer: "Réponse",
  morePractice: "Plus d'entraînement",
  tryEach: "Essaie chaque question. Un indice est là si tu en as besoin, et la réponse n'apparaît qu'après ton essai.",
};

const PT_TAUGHT: TaughtChrome = {
  yourTurn: "Sua vez",
  tryThisFirst: "Tente isto primeiro",
  chooseAnswer: "Escolha uma resposta",
  yourAnswer: "Sua resposta",
  rule: "Regra",
  quickGo: "Teste rápido",
  formula: "Fórmula",
  yes: "Sim.",
  notQuite: "Quase lá.",
  answerIs: (answer) => `A resposta é ${answer}.`,
  chooseQuick: "Escolha uma resposta para o teste rápido",
  checkYourself: "Confira sua resposta",
  ideaOf: (n, total) => `Ideia ${n} de ${total}`,
  watchOut: "Atenção",
  wrongIdea: "A ideia errada",
  whyItFails: "Por que ela falha",
  theFix: "A correção",
  step: (n) => `Passo ${n}`,
  why: "Por quê:",
  answer: "Resposta",
  morePractice: "Mais prática",
  tryEach: "Tente cada uma. Há uma dica se você precisar, e a resposta aparece depois que você tentar.",
};

const SW_TAUGHT: TaughtChrome = {
  yourTurn: "Zamu yako",
  tryThisFirst: "Jaribu hili kwanza",
  chooseAnswer: "Chagua jibu",
  yourAnswer: "Jibu lako",
  rule: "Kanuni",
  quickGo: "Jaribio la haraka",
  formula: "Fomula",
  yes: "Ndiyo.",
  notQuite: "Karibu.",
  answerIs: (answer) => `Jibu ni ${answer}.`,
  chooseQuick: "Chagua jibu la jaribio la haraka",
  checkYourself: "Jikague",
  ideaOf: (n, total) => `Wazo ${n} kati ya ${total}`,
  watchOut: "Jihadhari",
  wrongIdea: "Wazo lisilo sahihi",
  whyItFails: "Kwa nini halifanyi kazi",
  theFix: "Sahihisho",
  step: (n) => `Hatua ${n}`,
  why: "Kwa nini:",
  answer: "Jibu",
  morePractice: "Mazoezi zaidi",
  tryEach: "Jaribu kila moja. Kidokezo kipo ukikihitaji, na jibu huonekana baada ya kujaribu.",
};

const AR_TAUGHT: TaughtChrome = {
  yourTurn: "دورك",
  tryThisFirst: "جرّب هذا أولًا",
  chooseAnswer: "اختر إجابة",
  yourAnswer: "إجابتك",
  rule: "القاعدة",
  quickGo: "اختبار سريع",
  formula: "الصيغة",
  yes: "نعم.",
  notQuite: "ليس تمامًا.",
  answerIs: (answer) => `الإجابة هي ${answer}.`,
  chooseQuick: "اختر إجابة للاختبار السريع",
  checkYourself: "تحقق من إجابتك",
  ideaOf: (n, total) => `الفكرة ${n} من ${total}`,
  watchOut: "انتبه",
  wrongIdea: "الفكرة الخاطئة",
  whyItFails: "لماذا تفشل",
  theFix: "التصحيح",
  step: (n) => `الخطوة ${n}`,
  why: "لماذا:",
  answer: "الإجابة",
  morePractice: "مزيد من التدريب",
  tryEach: "جرّب كل واحدة. يوجد تلميح إن احتجته، وتظهر الإجابة بعد أن تحاول.",
};

const HI_TAUGHT: TaughtChrome = {
  yourTurn: "आपकी बारी",
  tryThisFirst: "पहले इसे आज़माइए",
  chooseAnswer: "उत्तर चुनिए",
  yourAnswer: "आपका उत्तर",
  rule: "नियम",
  quickGo: "त्वरित जाँच",
  formula: "सूत्र",
  yes: "सही।",
  notQuite: "बिलकुल नहीं।",
  answerIs: (answer) => `उत्तर ${answer} है।`,
  chooseQuick: "त्वरित जाँच के लिए उत्तर चुनिए",
  checkYourself: "अपना उत्तर जाँचिए",
  ideaOf: (n, total) => `विचार ${n} / ${total}`,
  watchOut: "ध्यान दें",
  wrongIdea: "गलत धारणा",
  whyItFails: "यह क्यों गलत है",
  theFix: "सही तरीका",
  step: (n) => `चरण ${n}`,
  why: "क्यों:",
  answer: "उत्तर",
  morePractice: "और अभ्यास",
  tryEach: "हर एक को आज़माइए। ज़रूरत पर संकेत मिलता है, और कोशिश के बाद उत्तर दिखता है।",
};

const BN_TAUGHT: TaughtChrome = {
  yourTurn: "তোমার পালা",
  tryThisFirst: "আগে এটি চেষ্টা করো",
  chooseAnswer: "একটি উত্তর বাছো",
  yourAnswer: "তোমার উত্তর",
  rule: "নিয়ম",
  quickGo: "দ্রুত যাচাই",
  formula: "সূত্র",
  yes: "ঠিক আছে।",
  notQuite: "পুরোপুরি নয়।",
  answerIs: (answer) => `উত্তর ${answer}।`,
  chooseQuick: "দ্রুত যাচাইয়ের জন্য একটি উত্তর বাছো",
  checkYourself: "তোমার উত্তর যাচাই করো",
  ideaOf: (n, total) => `ভাব ${n} / ${total}`,
  watchOut: "সাবধান",
  wrongIdea: "ভুল ধারণা",
  whyItFails: "কেন এটি ব্যর্থ হয়",
  theFix: "সঠিক উপায়",
  step: (n) => `ধাপ ${n}`,
  why: "কেন:",
  answer: "উত্তর",
  morePractice: "আরও অনুশীলন",
  tryEach: "প্রতিটি চেষ্টা করো। দরকার হলে সংকেত আছে, আর চেষ্টার পর উত্তর দেখা যায়।",
};

const AM_TAUGHT: TaughtChrome = {
  yourTurn: "የእርስዎ ተራ",
  tryThisFirst: "መጀመሪያ ይህን ይሞክሩ",
  chooseAnswer: "መልስ ይምረጡ",
  yourAnswer: "የእርስዎ መልስ",
  rule: "ደንብ",
  quickGo: "ፈጣን ማረጋገጫ",
  formula: "ቀመር",
  yes: "ትክክል ነው።",
  notQuite: "በትክክል አይደለም።",
  answerIs: (answer) => `መልሱ ${answer} ነው።`,
  chooseQuick: "ለፈጣን ማረጋገጫ መልስ ይምረጡ",
  checkYourself: "መልስዎን ይመልከቱ",
  ideaOf: (n, total) => `ሐሳብ ${n} / ${total}`,
  watchOut: "ጠንቀቅ ያድርጉ",
  wrongIdea: "የተሳሳተ ሐሳብ",
  whyItFails: "ለምን አይሳካም",
  theFix: "ትክክለኛው መንገድ",
  step: (n) => `ደረጃ ${n}`,
  why: "ለምን፦",
  answer: "መልስ",
  morePractice: "ተጨማሪ ልምምድ",
  tryEach: "እያንዳንዱን ይሞክሩ። ካስፈለገ ፍንጭ ይሰጣል፤ ከመሞከር በኋላም መልሱ ይታያል።",
};

const ID_TAUGHT: TaughtChrome = {
  yourTurn: "Sekarang giliran Anda",
  tryThisFirst: "Coba ini dulu",
  chooseAnswer: "Pilih jawaban",
  yourAnswer: "Jawaban Anda",
  rule: "Aturan",
  quickGo: "Cek cepat",
  formula: "Rumus",
  yes: "Benar.",
  notQuite: "Belum tepat.",
  answerIs: (answer) => `Jawabannya ${answer}.`,
  chooseQuick: "Pilih jawaban untuk cek cepat",
  checkYourself: "Periksa jawaban Anda",
  ideaOf: (n, total) => `Gagasan ${n} / ${total}`,
  watchOut: "Hati-hati",
  wrongIdea: "Gagasan yang keliru",
  whyItFails: "Mengapa itu gagal",
  theFix: "Cara yang benar",
  step: (n) => `Langkah ${n}`,
  why: "Mengapa:",
  answer: "Jawaban",
  morePractice: "Latihan tambahan",
  tryEach: "Coba setiap soal. Ada petunjuk bila perlu, dan jawaban tampil setelah mencoba.",
};

const VI_TAUGHT: TaughtChrome = {
  yourTurn: "Đến lượt bạn",
  tryThisFirst: "Hãy thử bài này trước",
  chooseAnswer: "Chọn câu trả lời",
  yourAnswer: "Câu trả lời của bạn",
  rule: "Quy tắc",
  quickGo: "Kiểm tra nhanh",
  formula: "Công thức",
  yes: "Đúng.",
  notQuite: "Chưa đúng.",
  answerIs: (answer) => `Đáp án là ${answer}.`,
  chooseQuick: "Chọn câu trả lời để kiểm tra nhanh",
  checkYourself: "Tự kiểm tra câu trả lời",
  ideaOf: (n, total) => `Ý ${n} / ${total}`,
  watchOut: "Chú ý",
  wrongIdea: "Ý sai",
  whyItFails: "Vì sao cách đó sai",
  theFix: "Cách sửa",
  step: (n) => `Bước ${n}`,
  why: "Vì sao:",
  answer: "Đáp án",
  morePractice: "Luyện thêm",
  tryEach: "Hãy thử từng bài. Có gợi ý khi cần, và đáp án hiện ra sau khi bạn thử.",
};

const HA_TAUGHT: TaughtChrome = {
  yourTurn: "Kai ne yanzu",
  tryThisFirst: "Gwada wannan da farko",
  chooseAnswer: "Zaɓi amsa",
  yourAnswer: "Amsarka",
  rule: "Ka'ida",
  quickGo: "Saurin gwadawa",
  formula: "Tsari",
  yes: "Daidai ne.",
  notQuite: "Ba daidai ba ne sosai.",
  answerIs: (answer) => `Amsar ita ce ${answer}.`,
  chooseQuick: "Zaɓi amsa don saurin gwadawa",
  checkYourself: "Duba amsarka",
  ideaOf: (n, total) => `Ra'ayi ${n} / ${total}`,
  watchOut: "A hankali",
  wrongIdea: "Ra'ayin da ba daidai ba",
  whyItFails: "Dalilin da ya sa ba ya aiki",
  theFix: "Gyaran",
  step: (n) => `Mataki ${n}`,
  why: "Dalili:",
  answer: "Amsa",
  morePractice: "Ƙarin atisaye",
  tryEach: "Gwada kowanne. Ana ba da alamu idan ana buƙata, kuma amsar tana bayyana bayan ƙoƙari.",
};

export function taughtChrome(language: string | undefined): TaughtChrome {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return code === "es" ? ES_TAUGHT : code === "pt" ? PT_TAUGHT : code === "sw" ? SW_TAUGHT : code === "ar" ? AR_TAUGHT : code === "hi" ? HI_TAUGHT : code === "bn" ? BN_TAUGHT : code === "ha" ? HA_TAUGHT : code === "am" ? AM_TAUGHT : code === "vi" ? VI_TAUGHT : code === "id" ? ID_TAUGHT : code === "fr" ? FR_TAUGHT : EN_TAUGHT;
}
