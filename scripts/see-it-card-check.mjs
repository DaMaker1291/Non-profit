#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE "SEE IT" CARD GATE — every formula card must explain itself.
//
// A learner who meets a "See it" card first must be able to read it alone:
//   • every letter, subscript and symbol used in the notation is named in words
//     in the card's body BEFORE the formula uses it,
//   • its unit (or "no unit") is stated,
//   • the body says what the formula, equation or diagram means in a sentence,
//   • notation a weaker 15-year-old may not have (sin/cos/tan, inverse sine,
//     log, powers/indices, ΔT/ΔH, ρ, H₀, g, μ, Ω, π, Σ, reciprocal,
//     dimensionless) is explained in the same card,
//   • the card has a caption, and the first three bodies (the audio frames) fit
//     the two-sentence / 40-word frame budget so the voice says the same plain
//     explanation as the card,
//   • English lesson text that uses sin defines sine somewhere in the lesson.
//
// The gate runs over the 136 English lessons and the 11 draft language sets.
// Use `--isolated` to compile into a private temporary mirror (safe alongside
// other check runs); filters: `--lang=en|es|...|all`, `--subject=physics`,
// `--concept=light-optics`, `--max-report=80`.
// ─────────────────────────────────────────────────────────────────────────────
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines, ENGINE_SOURCES } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const hit = argv.find((arg) => arg === `--${name}` || arg.startsWith(`--${name}=`));
  if (!hit) return fallback;
  if (hit === `--${name}`) return true;
  return hit.slice(name.length + 3);
};
const isolated = Boolean(flag("isolated", false));
const langFilter = String(flag("lang", "all")).toLowerCase();
const subjectFilter = flag("subject", null);
const conceptFilter = flag("concept", null);
const maxReport = Number(flag("max-report", 120));

let mirror;
if (isolated) {
  mirror = mkdtempSync(join(tmpdir(), "openmind-see-it-"));
  execFileSync(
    "npx",
    [
      "tsc",
      ...ENGINE_SOURCES,
      "--outDir",
      mirror,
      "--module",
      "commonjs",
      "--target",
      "es2020",
      "--skipLibCheck",
      "--esModuleInterop",
      "--strict",
    ],
    { cwd: ROOT, stdio: "inherit" },
  );
} else {
  compileEngines();
  mirror = join(ROOT, ".verify");
}

const load = (rel) => require(join(mirror, rel));

const AUDIO = load("lesson-audio.js");
const { sentenceCount, wordCount } = AUDIO;
const { AUTHORED_LESSONS } = load("lessons/authored/index.js");

const LANGUAGES = [
  { code: "en", name: "English", lessons: AUTHORED_LESSONS, draft: false },
  { code: "es", name: "Spanish", lessons: load("lessons/authored/es/index.js").SPANISH_LESSONS, draft: true },
  { code: "fr", name: "French", lessons: load("lessons/authored/fr/index.js").FRENCH_LESSONS, draft: true },
  { code: "pt", name: "Portuguese", lessons: load("lessons/authored/pt/index.js").PORTUGUESE_LESSONS, draft: true },
  { code: "hi", name: "Hindi", lessons: load("lessons/authored/hi/index.js").HINDI_LESSONS, draft: true },
  { code: "ar", name: "Arabic", lessons: load("lessons/authored/ar/index.js").ARABIC_LESSONS, draft: true },
  { code: "sw", name: "Swahili", lessons: load("lessons/authored/sw/index.js").SWAHILI_LESSONS, draft: true },
  { code: "id", name: "Indonesian", lessons: load("lessons/authored/id/index.js").INDONESIAN_LESSONS, draft: true },
  { code: "vi", name: "Vietnamese", lessons: load("lessons/authored/vi/index.js").VIETNAMESE_LESSONS, draft: true },
  { code: "bn", name: "Bengali", lessons: load("lessons/authored/bn/index.js").BENGALI_LESSONS, draft: true },
  { code: "ha", name: "Hausa", lessons: load("lessons/authored/ha/index.js").HAUSA_LESSONS, draft: true },
  { code: "am", name: "Amharic", lessons: load("lessons/authored/am/index.js").AMHARIC_LESSONS, draft: true },
];

const selected = LANGUAGES.filter((entry) => langFilter === "all" || langFilter.split(",").includes(entry.code));
if (selected.length === 0) {
  console.error(`Unknown --lang filter: ${langFilter}`);
  process.exit(2);
}

// ── Elements, units and words the symbol scanner must not mistake for variables ──
const ELEMENTS = new Set(
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr".split(
    " ",
  ),
);
const UNIT_TOKENS = new Set([
  "Pa", "Hz", "kJ", "MJ", "kW", "mV", "Mpc", "Gy", "Bq", "Sv", "kg", "cm", "mm", "km", "dm", "mol", "mL",
  "kWh", "m/s", "m/s²", "N/kg", "J/kg", "J/kg°C", "°C", "cm³", "dm³", "m²", "m³", "mg", "µg", "ml", "s",
  "min", "h", "L", "u", "Ω", "kPa", "MPa",
]);
const KNOWN_ACRONYMS = new Set([
  "GPE", "KE", "LCM", "DNA", "RNA", "ATP", "ADP", "NAD", "FAD", "NADH", "FADH",
  "SOH", "CAH", "TOA", "ADH", "AV", "GDP", "BOD", "HIV", "GMO", "MMC", "MDC",
]);
const LOGIC_WORDS = new Set(["AND", "OR", "NOT"]);
const CODE_KEYWORDS = new Set(
  "def return for in if else elif while not and or None True False import from as class with try except finally break continue pass lambda yield global nonlocal assert del is print len range str int float list dict sum min max sorted abs round enumerate append items keys values pop get escape join document querySelector addEventListener textContent".split(
    " ",
  ),
);
const FORMULA_WORD_STOP = new Set(
  "read reads or and the of to from for each one two three four five six seven eight nine ten times divided by plus minus equals is are squared cubed square cube root nearest decimal place places dp sf unit units no yes only up down left right so then when where which that this with without same both more less than about around approx approximately exactly out into onto over under between above below after before while if else line lines row rows step steps pass passes in on at as be do go he if it me my so us we".split(
    " ",
  ),
);
const TWO_LETTER_PROSE = new Set(
  "of in is to on or an if so we it be do up no by at as de en el la lo un es al se su si ni du le et au ce do da em na um ou di ke dan la le un une des les voor van ne wa ya za pa ku tu ko ba ga ta ka ki mu".split(
    " ",
  ),
);

// Unit cues across English and the 11 draft languages. The check is deliberately
// generous about wording (a named unit, an abbreviation, or an explicit
// "no unit / count / ratio" phrase); it is strict about the clause containing
// the symbol's definition.
const UNIT_WORDS = [
  // English
  "volts?", "amperes?", "amps?", "ohms?", "joules?", "watts?", "newtons?", "metres?", "meters?", "seconds?",
  "minutes?", "hours?", "degrees?", "celsius", "kelvin", "pascals?", "hertz", "moles?", "coulombs?", "grams?",
  "kilograms?", "litres?", "liters?", "square met", "cubic met", "per second", "per kilogram", "per mole",
  "no unit", "unitless", "dimensionless", "pure number", "count", "counts", "ratio", "number", "total",
  "units?", "elements?", "atoms?", "molecules?", "electrons?", "protons?", "neutrons?", "bytes?", "bits?",
  "items?", "turns?", "half-lives?", "pixels?", "characters?", "words?", "percentage", "percent",
  // element names (English and translated)
  "hydrogen", "carbon", "oxygen", "nitrogen", "sodium", "chlorine", "potassium", "calcium", "magnesium",
  "aluminium", "aluminum", "silicon", "phosphorus", "sulfur", "sulphur", "iron", "copper", "zinc", "silver",
  "gold", "lead", "helium", "neon", "argon", "iodine", "bromine", "fluorine", "beryllium", "boron", "lithium",
  "titanium", "chromium", "manganese", "nickel", "cobalt", "tin", "mercury", "uranium", "platinum", "barium",
  "hidrógeno", "hidrogeno", "carbono", "oxígeno", "oxigeno", "nitrógeno", "nitrogeno", "sodio", "cloro",
  "potasio", "calcio", "magnesio", "hierro", "cobre", "zinc", "plata", "oro", "plomo", "azufre", "fósforo",
  "hydrogène", "carbone", "oxygène", "azote", "chlore", "sodium", "fer", "cuivre", "argent", "or", "plomb",
  "hidrogênio", "oxigênio", "nitrogênio", "sódio", "cloro", "potássio", "cálcio", "magnésio", "ferro",
  "hidrogen", "karbon", "oksigen", "nitrogen", "natrium", "klorin", "kalium", "kalsium", "magnesium", "besi",
  "tembaga", "perak", "emas", "timbal", "belerang", "fosfor",
  "hiđro", "hydro", "cacbon", "oxi", "nitơ", "natri", "clo", "kali", "canxi", "magie", "sắt", "đồng", "bạc",
  "vàng", "chì", "lưu huỳnh", "photpho",
  "हाइड्रोजन", "कार्बन", "ऑक्सीजन", "नाइट्रोजन", "सोडियम", "क्लोरीन", "पोटैशियम", "कैल्शियम", "मैग्नीशियम",
  "लोहा", "तांबा", "चांदी", "सोना", "सीसा", "गंधक", "फॉस्फोरस",
  "হাইড্রোজেন", "কার্বন", "অক্সিজেন", "নাইট্রোজেন", "সোডিয়াম", "ক্লোরিন", "পটাশিয়াম", "ক্যালসিয়াম",
  "ম্যাগনেসিয়াম", "লোহা", "তামা", "রুপা", "সোনা", "সীসা", "সালফার", "ফসফরাস",
  "هيدروجين", "كربون", "أكسجين", "نيتروجين", "صوديوم", "كلور", "بوتاسيوم", "كالسيوم", "مغنيسيوم", "حديد",
  "نحاس", "فضة", "ذهب", "رصاص", "كبريت", "فوسفور",
  "hidrojeni", "kaboni", "oksijeni", "nitrojeni", "sodiamu", "klorini", "potasiamu", "kalsiamu", "magnesiamu",
  "chuma", "shaba", "fedha", "dhahabu", "risasi", "salfari", "fosforasi",
  "hydrogen", "carbon", "oxygen", "nitrogen", "sodium", "chlorine", "potassium", "calcium", "magnesium",
  "iron", "copper", "silver", "gold", "lead", "sulfur", "phosphorus",
  "ሃይድሮጅን", "ካርቦን", "ኦክሲጅን", "ናይትሮጅን", "ሶዲየም", "ክሎሪን", "ፖታስየም", "ካልሲየም", "ማግኒዚየም", "ብረት", "መዳብ", "ብር", "ወርቅ", "እርሳስ",
  // Translated unit names and generic "no unit / count / ratio" words
  "sin unidad", "adimensional", "número", "numero", "cantidad", "conteo", "cuenta", "proporción", "proporcion", "razón", "razon",
  "sans unité", "sans unite", "adimensionnel", "nombre", "quantité", "quantite", "compte", "rapport", "proportion",
  "sem unidade", "adimensional", "número", "numero", "quantidade", "contagem", "razão", "razao", "proporção", "proporcao",
  "tanpa satuan", "tidak bersatuan", "bilangan", "angka", "banyaknya", "jumlah", "rasio", "perbandingan", "hitungan",
  "không có đơn vị", "không đơn vị", "vô thứ nguyên", "số", "so", "số lượng", "tổng", "tong", "tỉ lệ", "tỉ số", "đếm",
  "इकाई रहित", "कोई इकाई नहीं", "बिना इकाई", "संख्या", "गिनती", "मात्रा", "कुल", "अनुपात", "भिन्न", "गुणा",
  "এককহীন", "একক নেই", "কোনো একক নেই", "সংখ্যা", "গণনা", "পরিমাণ", "মোট", "অনুপাত", "সংখ্যক",
  "بلا وحدة", "بدون وحدة", "بلا وحدات", "عدد", "كمية", "مجموع", "نسبة", "نسبة خالصة", "معدل", "فرق",
  "hakuna kipimo", "bila kipimo", "isiyo na kipimo", "vipimo", "bila vipimo", "idadi", "hesabu", "jumla", "uwiano", "kiasi", "mara",
  "babu raka'a", "maras raka'a", "ba tare da raka'a", "nauni", "ba a amfani da nauni", "babu nauni", "na'ura", "ba tare da na'ura", "lambar", "adadi", "jimlar", "jimla", "rabo", "yawa", "sau",
  "አሃድ", "አሃድ የለውም", "ያለ አሃድ", "ቁጥር", "ብዛት", "ድምር", "ጥምርታ", "መቁጠሪያ", "ዲግሪ", "ሜትር", "ሰከንድ", "ኒውተን", "ጁል", "ዋት", "ቮልት", "አምፔር", "ኦም", "ሞል", "ግራም", "ኪሎግራም",
  // Catalan/Portuguese/French/Indonesian/etc common unit names
  "voltios?", "amperios?", "ohmios?", "julios?", "vatios?", "newtons?", "metros?", "segundos?", "grados?", "grados? celsius",
  "grado", "grados", "celsius", "kelvin", "pascal", "pascales", "hercio", "hercios", "mol", "moles", "gramo", "gramos", "kilogramo", "kilogramos",
  "volts?", "ampères?", "ampères?", "ohms?", "joules?", "watts?", "newtons?", "mètres?", "secondes?", "degrés?", "degres?", "grammes?", "kilogrammes?",
  "volts?", "amperes?", "ohms?", "joules?", "watts?", "newtons?", "metros?", "segundos?", "graus?", "gramas?", "quilogramas?",
  "volt", "ampere", "ohm", "joule", "watt", "newton", "meter", "detik", "derajat", "gram", "kilogram", "mol",
  "vôn", "vún", "ampe", "am-pe", "ôm", "jun", "oát", "niutơn", "mét", "giây", "độ", "gam", "kilôgam",
  "वोल्ट", "एम्पियर", "एम्पीयर", "ओम", "जूल", "वाट", "न्यूटन", "मीटर", "सेकंड", "डिग्री", "सेल्सियस", "केल्विन", "पास्कल", "हर्ट्ज़", "मोल", "ग्राम", "किलोग्राम",
  "ভোল্ট", "অ্যাম্পিয়ার", "ওহম", "জুল", "ওয়াট", "নিউটন", "মিটার", "সেকেন্ড", "ডিগ্রি", "সেলসিয়াস", "কেলভিন", "প্যাসকেল", "হার্টজ", "মোল", "গ্রাম", "কিলোগ্রাম",
  "فولت", "أمبير", "أوم", "جول", "واط", "نيوتن", "متر", "ثانية", "درجة", "مئوية", "كلفن", "باسكال", "هرتز", "مول", "جرام", "كيلوجرام", "كيلوغرام",
  "volt", "ampea", "om", "juli", "wati", "nyutoni", "mita", "sekunde", "digiri", "selsiasi", "kelvin", "paskali", "hetzi", "moli", "gramu", "kilogramu",
  "volt", "amp", "ohm", "joule", "watt", "newton", "mita", "dakika", "digiri", "selsius", "kelvin", "pascal", "hertz", "mol", "gram", "kilogram",
  "ቮልት", "አምፒየር", "ኦም", "ጁል", "ዋት", "ኒውተን", "ሜትር", "ሰከንድ", "ዲግሪ", "ሴልሺየስ", "ኬልቪን", "ፓስካል", "ሄርትዝ", "ሞል", "ግራም", "ኪሎግራም", "መለኪያ", "መለኪያዎች",
];
const UNIT_RE = new RegExp(
  `(?:${UNIT_WORDS.map((w) => (w.includes("?") ? w : w.replace(/[.*+^${}()|[\]\\]/g, "\\$&"))).join("|")}|(?<![A-Za-z])(?:m|s|g|kg|km|cm|mm|dm|N|J|W|V|A|Pa|Hz|kJ|MJ|kW|mV|mol|Ω|°C|°|%|£|\\$)(?![A-Za-z]))`,
  "i",
);
const UNIT_PATTERN_FILE = ".see-it-unit"; // only to keep the regex readable above
void UNIT_PATTERN_FILE;

const DEF_VERB = {
  en: /\b(?:is|are|means?|stands? for|represents?|equals?|called|named|written)\b|=|’s|'s/i,
  es: /\b(?:es|son|significa|significan|equivale|equivale a|representa|representan|se lee|quiere decir|se llama|llamado|llamada)\b/i,
  fr: /\b(?:est|sont|signifie|signifient|représente|représentent|veut dire|veulent dire|se lit|s'appelle|appelé|appelée)\b/i,
  pt: /(?<![\p{L}\p{N}_])(?:é|são|significa|significam|representa|representam|equivale|quer dizer|se lê|chama-se|chamado|chamada)(?![\p{L}\p{N}_])/iu,
  id: /\b(?:adalah|ialah|berarti|menyatakan|bermakna|disebut|sama dengan)\b/i,
  vi: /(?:^|\s)(?:là|nghĩa là|có nghĩa|biểu thị|cho biết|được gọi là|bằng)(?:\s|$)/iu,
  hi: /(?:है|हैं|का अर्थ|मतलब|दर्शाता|दर्शाते|बराबर|कहलाता|कहलाते|समान)/u,
  bn: /(?:হলো|হল|হয়|মানে|বোঝায়|দেখ|থাকে|রাখে|প্রকাশ করে|সমান|নাম)/u,
  ar: /(?:هو|هي|هما|يعني|تعني|يساوي|تساوي|يمثل|تمثل|بمعنى|أي)/u,
  sw: /\b(?:ni|ndio|inamaanisha|humaanisha|inawakilisha|ni sawa na|kwa maana)\b/i,
  ha: /\b(?:shi ne|ita ce|su ne|ce|ne|suna nufin|yana nufin|tana nufin|ma'ana|wato|yake)\b/i,
  am: /(?:ነው|ናቸው|ማለት|ይለዋል|ይወክላል|ይወክላሉ|እኩል|ይባላል|ማለቱ|ሲሆኑ|ሆኑ)/u,
};

const MEANING_RE =
  /\b(?:says?|means?|tells?|states?|shows?|gives?|describes?|represents?|explains?|reads?|returns?|prints?|adds?|counts?|checks?|finds?|stores?|loops?|repeats?|searches?|holds?|keeps?|updates?|sets?|uses?|runs?|sends?|builds?|joins?|converts?|escapes?|validates?|protects?|compares?|links?|measures?|defines?|is the (?:formula|equation|rule|relationship))\b|(?:dice|dicen|muestra|muestran|indica|indican|explica|explican|resulta|resultan|obtiene|obtienen|da|dan|se lee|dit|disent|montre|montrent|indique|indiquent|explique|expliquent|donne|donnent|obtient|obtiennent|maintient|conservent|garde|dizem|mostra|mostram|indicam|explicam|resulta|resultam|dá|dão|obtém|obtêm|mengatakan|menunjukkan|menjelaskan|menghasilkan|menyatakan|memberi|memberikan|nói|cho biết|cho thấy|cho ta|cho ra|ta được|cho kết quả|biểu thị|biểu diễn|thỏa mãn|trình bày|cho |giữ|कहता|कहती|दिखाता|दिखाती|बताता|बताती|दर्शाता|दर्शाती|दर्शाते|मिलता|मिलती|मिलते|प्राप्त|देता|देती|जिससे|अतः|रहता|रहती|रखता|रखती|बनाए|বলে|দেখায়|বোঝায়|নির্দেশ|পাও|যায়|যায়|দেয়|দেখানো|দেখ|থাকে|রাখে|ফলে|يقول|تقول|توضح|يوضح|تبين|يبين|يعطي|تعطي|ينتج|تنتج|نتج|يظهر|تظهر|يحافظ|تحافظ|يبقى|تبقى|inasema|inaonyesha|inaeleza|unaonyesha|huonyesha|linaonyesha|kunatoa|unatoa|inatoa|unamaanisha|huandika|inaandika|kunafanya|kufanya|kubaki|huweka|inabaki|yana cewa|tana cewa|yana nuna|tana nuna|suna nuna|yana ba da|tana ba da|ana samun|yana bayar|tana bayar|yana nufin|tana nufin|ይላል|ትላለች|ያሳያል|ማለት|ያሳያሉ|ይሰጣል|ይሰጣሉ|የሚሰጠው|የሚያሳይ|ያደርጋል|ያደርጋሉ|ይቀጥል|ይቀጥላል|ያቆያል)/i;

const PY_POWER_RE = /[²³⁴⁵⁶⁷⁸⁹⁰]|\^|\*\*|⁻¹|⁻²/;
const POWER_WORDS_RE =
  /\b(?:squared|cubed|multiplied by itself|times itself|raised to|power|powers|exponent|indices|index|inverse)\b|cuadrado|cuadrada|al cubo|cubo|elevado|potencia|exponente|carré|carrée|au carré|puissance|exposant|quadrado|quadrada|cubo|potência|expoente|kuadrat|kubik|pangkat|bilangan pokok|bình phương|lập phương|lũy thừa|số mũ|वर्ग|घन|घात|बिजली|বর্গ|ঘন|ঘাত|مربع|مكعب|أس|قوة|أسس|mraba|mchemraba|kipeo|murabba'i|kubu|iko|maɗaukaki|maɗaukarin|vipeo|ካሬ|ኪዩብ|ኃይል|ኃይሎች|አርእስት|ደረጃ|ስልጣን|ቁራጭ/i;

const HARD_SYMBOL_RULES = [
  { token: "ρ", re: /\b(?:density|resistivity|rho)\b|densidad|densité|densidade|massa jenis|kerapatan|khối lượng riêng|घनत्व|ঘনত্ব|كثافة|msongamano|yawan jiki|እፍጋት/i, label: "rho must be named as density/resistivity" },
  { token: "Ω", re: /\b(?:ohms?|resistance)\b|ohmio|ohm|resistencia|résistance|resistência|hambatan|điện trở|प्रतिरोध|रोध|রোধ|مقاومة|upinzani|juri|ተቃውሞ/i, label: "Ω must be named as ohm/resistance" },
  { token: "π", re: /\b(?:pi|circle|circumference|diameter|radius)\b|pi|circunferencia|círculo|cercle|circonférence|circunferência|círculo|lingkaran|keliling|hình tròn|chu vi|वृत्त|परिधि|বৃত্ত|পরিধি|دائرة|محيط|duara|mzunguko|da'ira|ቀለበት|ክብ/i, label: "π must be named as pi/circle ratio" },
  { token: "μ", re: /\b(?:friction|coefficient|micro|magnetic|permeability)\b|fricción|rozamiento|frottement|atrito|gesekan|ma sát|घर्षण|গুণাঙ্ক|ঘর্ষণ|احتكاك|msuguano|kangi|ግጭት/i, label: "μ must be explained (friction coefficient / micro / magnetic)" },
  { token: "H₀", re: /\bhubble\b|hubble/i, label: "H₀ must be named as the Hubble constant" },
  { token: "g", re: /\b(?:gravity|gravitational|field strength|grams?|acceleration due to gravity|gas)\b|grammes?|gramos?|gramas?|grama|gramu|gam|ግራም|gravedad|gravitatoire|gravité|gravidade|gravitasi|trọng trường|गुरुत्व|महत्व|महात्व|মাধ্যাকর্ষণ|جاذبية|جرام|غرام|msukosuko|gravitini|ስበት|ክብደት/i, label: "g must be named (gravitational field strength / acceleration due to gravity / grams / gas-state label)" },
  { token: "Σ", re: /\b(?:sum|total|add)\b|suma|somme|soma|jumlah|tổng|योग|कुल|যোগ|مجموع|jumla|jimlar|ድምር/i, label: "Σ must be named as sum/total" },
];

const FUNCTION_RULES = [
  {
    id: "sin",
    detect: (s) => /\bsin\b(?!\s+[a-zà-ÿ]{3,})|sin⁻¹|sin\^−?1|arcsin/.test(s),
    check: (body) => (text, lang) => {
      const localSine = {
        en: /\bsine\b/i,
        es: /\bseno\b/i,
        fr: /\bsinus\b/i,
        pt: /\bseno\b/i,
        id: /\bsinus\b/i,
        vi: /(?:\bsin\b|hàm sin|côsin)/i,
        hi: /(?:साइन|ज्या)/u,
        bn: /(?:সাইন|জ্যা)/u,
        ar: /(?:جيب|جا\b)/u,
        sw: /\b(?:sine|sini)\b/i,
        ha: /\b(?:sine|sinin)\b/i,
        am: /(?:ሳይን)/u,
      };
      const explainVerb = /\b(?:is|are|means?|compares?|gives?|returns?|represents?|describes?)\b|es\b|son\b|significa|est\b|sont\b|signifie|é\b|são\b|adalah|ialah|berarti|là\b|nghĩa là|है|हैं|का अर्थ|হলো|হল|মানে|هو|هي|يعني|تعني|ni\b|ndio\b|inamaanisha|shi ne|ita ce|ነው|ማለት/i;
      const conceptWord = /\b(?:angle|trigonometry|ratio|opposite|hypotenuse|number|function|wave|coordinate|graph|unit circle|side)\b|ángulo|trigonometría|razón|opuesto|hipotenusa|número|angle|rapport|opposé|hypoténuse|trigonométrie|nombre|ângulo|razão|oposto|hipotenusa|número|sudut|trigonometri|rasio|sisi depan|miring|bilangan|góc|lượng giác|tỉ số|đối|huyền|số|कोण|त्रिकोणमिति|अनुपात|लंब|कर्ण|संख्या|কোণ|ত্রিকোণমিতি|অনুপাত|সংখ্যা|زاوية|مثلثات|نسبة|مقابل|وتر|عدد|pembe|trigonometria|uwiano|kinyume|idadi|kwana|hashi|lambar|ማዕዘን|ትሪግኖሜትሪ|ጥምርታ|ቁጥር/i;
      const sineRe = localSine[lang] || localSine.en;
      const segments = text.split(/(?<=[.!?])\s+|\n+/);
      return segments.some((seg) => {
        if (!sineRe.test(seg)) return false;
        const sIdx = seg.search(sineRe);
        const tail = seg.slice(sIdx);
        const verb = explainVerb.exec(tail);
        if (!verb) return false;
        return conceptWord.test(tail.slice(verb.index + verb[0].length));
      });
    },
  },
  {
    id: "cos",
    detect: (s) => /\bcos\b|cos⁻¹|cos\^−?1|arccos/.test(s),
    check: (body) => (text, lang) => {
      const word = { en: /\bcosine\b/i, es: /\bcoseno\b/i, fr: /\bcosinus\b/i, pt: /\bcosseno\b/i, id: /\bkosinus\b/i, vi: /(?:\bcosin\b|côsin)/i, hi: /(?:कोसाइन|कोज्या)/u, bn: /(?:কোসাইন|কোজ্যা)/u, ar: /(?:جيب تمام|جتا)/u, sw: /\b(?:cosine|kosini)\b/i, ha: /\b(?:cosine|kosin)\b/i, am: /(?:ኮሳይን)/u }[lang] || /\bcosine\b/i;
      const concept = /\b(?:angle|trigonometry|ratio|adjacent|hypotenuse|number|graph|coordinate|side)\b|ángulo|trigonometría|razón|adyacente|hipotenusa|número|angle|rapport|adjacent|hypoténuse|trigonométrie|ângulo|razão|adjacente|hipotenusa|sudut|trigonometri|rasio|samping|miring|góc|lượng giác|tỉ số|kề|huyền|कोण|त्रिकोणमिति|अनुपात|संलग्न|कर्ण|কোণ|ত্রিকোণমিতি|অনুপাত|সন্নিহিত|زاوية|مثلثات|نسبة|مجاور|وتر|pembe|trigonometria|uwiano|kando|ማዕዘን|ትሪግኖሜትሪ|ጥምርታ/i;
      const verb = /\b(?:is|are|means?|compares?|gives?|returns?|represents?)\b|es\b|son\b|significa|est\b|sont\b|signifie|é\b|são\b|adalah|berarti|là\b|है|हैं|হলো|হল|هو|هي|يعني|ni\b|ndio\b|inamaanisha|shi ne|ነው/i;
      return text.split(/(?<=[.!?])\s+|\n+/).some((seg) => {
        if (!word.test(seg)) return false;
        const tail = seg.slice(seg.search(word));
        const v = verb.exec(tail);
        if (!v) return false;
        return concept.test(tail.slice(v.index + v[0].length));
      });
    },
  },
  {
    id: "tan",
    detect: (s) => /\btan\b|tan⁻¹|tan\^−?1|arctan/.test(s),
    check: (body) => (text, lang) => {
      const word = { en: /\btangent\b/i, es: /\btangente\b/i, fr: /\btangente\b/i, pt: /\btangente\b/i, id: /\btangen\b/i, vi: /(?:\btan\b|tang)/i, hi: /(?:टैंजेंट|स्पर्शज्या|टैन)/u, bn: /(?:ট্যানজেন্ট|স্পর্শক)/u, ar: /(?:ظل|تان)/u, sw: /\b(?:tangent|tanjiti)\b/i, ha: /\b(?:tangent|tanjiti)\b/i, am: /(?:ታንጀንት)/u }[lang] || /\btangent\b/i;
      const concept = /\b(?:angle|gradient|slope|ratio|opposite|adjacent|trigonometry|number|crosses?|touches?)\b|ángulo|pendiente|razón|opuesto|adyacente|trigonometría|pente|rapport|opposé|adjacent|trigonométrie|ângulo|inclinação|razão|oposto|adjacente|trigonometria|sudut|gradien|kemiringan|rasio|sisi depan|trigonometri|góc|độ dốc|tỉ số|đối|kề|lượng giác|कोण|ढाल|प्रवणता|अनुपात|लंब|आधार|त्रिकोणमिति|কোণ|ঢাল|অনুপাত|লম্ব|ভূমি|زاوية|ميل|نسبة|مقابل|مجاور|pembe|mteremko|uwiano|kinyume|kando|kwana|hashi|ማዕዘን|ቁልቁል|ጥምርታ/i;
      const verb = /\b(?:is|are|means?|compares?|gives?|returns?|represents?|describes?)\b|es\b|son\b|significa|est\b|sont\b|signifie|é\b|são\b|adalah|berarti|là\b|है|हैं|হলো|হল|هو|هي|يعني|ni\b|ndio\b|inamaanisha|shi ne|ነው/i;
      return text.split(/(?<=[.!?])\s+|\n+/).some((seg) => {
        if (!word.test(seg)) return false;
        const tail = seg.slice(seg.search(word));
        const v = verb.exec(tail);
        if (!v) return false;
        return concept.test(tail.slice(v.index + v[0].length));
      });
    },
  },
  {
    id: "inverse-sin",
    detect: (s) => /sin⁻¹|sin\^−?1|arcsin/.test(s),
    check: (body) => (text) => /inverse sine|sin⁻¹|arcsin|the angle whose sine|seno inverso|inverse de sinus|seno inverso|sinus invers|invers sinus|arcsin|sine⁻¹|कोण जिसका साइन|যে কোণের সাইন|الزاوية التي جيبها|pembe ambayo sine|አንግል/i.test(text) && /\b(?:angle)\b|ángulo|angle|ângulo|sudut|góc|कोण|কোণ|زاوية|pembe|kwana|ማዕዘን/i.test(text),
  },
  {
    id: "log",
    detect: (s) => /\blog\b|log₁₀|log₂/.test(s),
    check: (body) => (text, lang) => {
      const word = { en: /\blogarithm\b/i, es: /\blogaritmo\b/i, fr: /\blogarithme\b/i, pt: /\blogaritmo\b/i, id: /\blogaritma\b/i, vi: /\blôgarit|logarit\b/i, hi: /(?:लघुगणक|लॉगरिथम)/u, bn: /(?:লগারিদম|লগ্যারিদম)/u, ar: /لوغاريتم|لوغارتم/u, sw: /\blogarithimu\b/i, ha: /\blogarithm|logarith|\blog\b/i, am: /ሎጋሪዝም/u }[lang] || /\blogarithm\b/i;
      const powerWord = /\b(?:power|powers|exponent|base|multiply|multiplied|times)\b|potencia|base|exponente|puissance|exposant|multiplicar|potência|expoente|pangkat|bilangan pokok|kali|lũy thừa|cơ số|घात|आधार|গুণ|ঘাত|ভিত্তি|قوة|أس|أساس|nguvu|kuzidisha|ƙarfi|sau|ሃይል|መሠረት/i;
      return word.test(text) && powerWord.test(text);
    },
  },
];

// ── Symbol extraction ─────────────────────────────────────────────────────────
function isCodeKind(block) {
  const { kind, notation } = block;
  if (kind === "computing.code" || kind === "computing.debug") return true;
  if (kind === "computing.test" || kind === "computing.trace") {
    return /\bdef\s|\bimport\s|\bassert\s/.test(notation);
  }
  return false;
}

function codeSymbols(block) {
  const n = block.notation || "";
  const syms = new Set();
  const add = (s) => {
    if (!s) return;
    s = s.trim().replace(/^[*&]+/, "").replace(/:.*$/, "").replace(/=.*$/, "").trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(s)) return;
    if (CODE_KEYWORDS.has(s) || s === "_") return;
    syms.add(s);
  };
  for (const m of n.matchAll(/\bdef\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/g)) {
    add(m[1]);
    for (const param of m[2].split(",")) add(param.split("=")[0]);
  }
  for (const m of n.matchAll(/\bfor\s+([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s+in\b/g)) {
    for (const part of m[1].split(",")) add(part);
  }
  for (const m of n.matchAll(/(?:^|\n)\s*(?:let|const|var)?\s*([A-Za-z_]\w*)\s*(?:=|\+=|-=|\*=|\/=)/g)) add(m[1]);
  return [...syms].sort();
}

function traceSymbols(block) {
  const n = block.notation || "";
  const syms = new Set();
  const add = (s) => {
    if (!s || CODE_KEYWORDS.has(s)) return;
    syms.add(s);
  };
  // Trace columns / test calls, not prose words: assignments at a line/segment
  // start, after a comma or an arrow, or inside a `line N:` prefix.
  for (const m of n.matchAll(/(?:^|[\n,;→·]|\bline\s+\d+:\s*|\s{2,})\s*([A-Za-z_]\w*)\s*=(?!=)/g)) add(m[1]);
  for (const m of n.matchAll(/(?<!\.)\b([A-Za-z_]\w*)\s*\(/g)) add(m[1]);
  return [...syms].sort();
}

const CHEM_FORMULA_RE =
  /(?<![A-Za-z])(?:\d*[A-Z][a-z]?(?:[₀-₉\dₙₘ]*)?)+(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]+)?(?![A-Za-z])/g;
const COMMON_FORMULAS = new Set(["H2O", "CO2", "CH4", "O2", "H2", "N2", "CO", "HCl", "NaCl", "NaOH", "NH3", "C6H12O6", "CaCO3", "H2SO4", "MgCl2", "H2O2", "C3H8", "C3H6", "CH3OH", "C2H5OH"]);

function parseFormulaToken(token) {
  let t = token.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]+$/g, "");
  t = t.replace(/^\d+/, "");
  const els = [];
  const hasCharge = /[⁺⁻]/.test(token);
  let hasDigitOrCharge = /[₀-₉\d⁺⁻]/.test(token) || hasCharge;
  let hasLetterSub = false;
  while (t.length > 0) {
    const m = /^([A-Z][a-z]?)([₀-₉\dₙₘ]*)/.exec(t);
    if (!m || !ELEMENTS.has(m[1])) return null;
    els.push(m[1]);
    if (m[2] && /[ₙₘ]/.test(m[2])) hasLetterSub = true;
    t = t.slice(m[0].length);
  }
  if (els.length === 0) return null;
  return { els, hasDigitOrCharge, hasCharge, hasLetterSub, raw: token.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]+$/g, "") };
}

function isKeySymbolToken(tok) {
  tok = tok.trim();
  if (!tok) return false;
  if (/^[A-Za-z]$/.test(tok)) return true;
  if (/^[A-Za-z][₀-₉ₐₑₒₓₕₖₗₘₙₚₛₜᵣ]+$/.test(tok)) return true;
  if (/^Δ[A-Za-z]$/.test(tok)) return true;
  if (/^[αβγδθλμπρσφχψωΩΣ]$/.test(tok)) return true;
  if (/^[A-Z]{2,}$/.test(tok)) return true;
  return false;
}

function mathSymbols(block) {
  const kind = block.kind || "";
  const notation = (block.notation || "").replace(/\r/g, "");
  if (!notation.trim()) return { symbols: [], functions: [], formulaText: notation };

  const found = new Map(); // display token -> kind (plain/el/acr)
  const funcs = new Set();
  const addSym = (tok, type = "plain") => {
    tok = String(tok).trim();
    if (!tok) return;
    if (!found.has(tok) || (type === "el" && found.get(tok) === "plain")) found.set(tok, type);
  };
  let s = notation;

  // Functions and inverse functions.
  if (/sin⁻¹|sin\s*\^\s*[−-]?1|arcsin/.test(s)) {
    funcs.add("sin");
    funcs.add("inverse-sin");
  }
  if (/cos⁻¹|cos\s*\^\s*[−-]?1|arccos/.test(s)) {
    funcs.add("cos");
    funcs.add("inverse-cos");
  }
  if (/tan⁻¹|tan\s*\^\s*[−-]?1|arctan/.test(s)) {
    funcs.add("tan");
    funcs.add("inverse-tan");
  }
  for (const m of s.matchAll(/\b(sin|cos|tan|log|ln|exp)\b/g)) {
    if (m[1] === "sin" && /^\s+[a-zà-ÿ]{3,}/.test(s.slice(m.index + 3))) continue;
    funcs.add(m[1]);
  }
  if (/\blog\s*[₀-₉]+\b|\blog\s*\(/.test(s)) funcs.add("log");
  s = s.replace(/\b(?:sin|cos|tan)\s*⁻¹/g, " ").replace(/\b(?:sin|cos|tan)\s*\^\s*[−-]?1/g, " ").replace(/\barc(?:sin|cos|tan)\b/g, " ");
  s = s.replace(/\b(?:log|ln)\s*[₀-₉]+\b/g, " ").replace(/\b(?:sin|cos|tan|log|ln|exp)\b/g, " ");
  s = s.replace(/\b(?:max|min|det|mod|adj|sqrt|read|reads)\b/g, " ");
  if (/\bdet\b/.test(notation)) funcs.add("det");
  if (/\bmax\s*\(/.test(notation)) funcs.add("max");
  if (/\bmin\s*\(/.test(notation)) funcs.add("min");

  // French/Portuguese elisions (l'équation, d'un) join a word, not variables.
  s = s.replace(/(^|[^A-Za-z\u00C0-\u024F])[ldjmnstc]['’](?=[A-Za-z\u00C0-\u024F])/gi, "$1 ");
  // Strip degree-Celsius and abbreviation fragments so their letters are not
  // mistaken for variables.
  s = s.replace(/°\s*C\b/g, " ");
  s = s.replace(/\bd\.p\.|\bs\.f\./gi, " ");

  // Special multi-letter symbols the plain-letter rules would split.
  s = s.replace(/\bpH\b/g, () => {
    addSym("pH");
    return " ";
  });
  s = s.replace(/\bRf\b/g, () => {
    addSym("Rf");
    return " ";
  });
  // Logic operators are ordinary words in the notation, not letter symbols.
  s = s.replace(/\b(?:AND|OR|NOT)\b/g, " ");
  // "(aq)" is the aqueous-state label, not the two variables a and q.
  s = s.replace(/\(\s*aq\s*\)/g, () => {
    addSym("aq");
    return " ";
  });
  // Known acronyms (GPE, KE, LCM, DNA, ATP, ...), before formula splitting.
  s = s.replace(/\b([A-Z]{2,})\b/g, (token) => {
    if (KNOWN_ACRONYMS.has(token)) {
      addSym(token, "acr");
      return " ";
    }
    return token;
  });

  // Chemical formulas: in chemistry/biology notation or when they carry a count
  // or charge (H₂O, O₂, CO₂, CH₄, Ca²⁺) so genotype tokens like Pp stay variables.
  if (kind.startsWith("chemistry") || kind.startsWith("biology") || /[₀-₉]/.test(notation)) {
    s = s.replace(CHEM_FORMULA_RE, (token) => {
      if (UNIT_TOKENS.has(token)) return token;
      const parsed = parseFormulaToken(token);
      if (!parsed) return token;
      const raw = parsed.raw;
      const looksCommon = COMMON_FORMULAS.has(raw.replace(/[₀-₉]/g, (d) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(d))));
      const chemistry = kind.startsWith("chemistry");
      const science = chemistry || kind.startsWith("biology");
      const accepted =
        (parsed.hasDigitOrCharge && parsed.els.length >= 1) ||
        (parsed.hasLetterSub && parsed.els.length >= 1) ||
        (chemistry && parsed.els.length >= 1 && raw.length >= 2) ||
        (science && parsed.hasCharge && parsed.els.length >= 1) ||
        (looksCommon && parsed.els.length >= 1);
      if (!accepted) return token;
      for (const el of parsed.els) addSym(el, "el");
      if (parsed.hasLetterSub) addSym("n");
      return " ";
    });
  }

  // Subscripted variables (m₁, u₂, H₀, Mᵣ, Eₐ) and underscore variables (a_upper).
  s = s.replace(/([A-Za-z][₀-₉ₐₑₒₓₕₖₗₘₙₚₛₜᵣ]+)/g, (token) => {
    // Do not treat a lone unit-like token as a variable; these are real symbols in
    // this curriculum (H₀, m₁, u₂, Mᵣ, Eₐ, etc.).
    addSym(token);
    return " ";
  });
  s = s.replace(/(?<![A-Za-z0-9_])([A-Za-z]{1,2}_[A-Za-z]+)(?![A-Za-z0-9_])/g, (token) => {
    addSym(token);
    return " ";
  });

  // Δ quantities and Greek symbols.
  s = s.replace(/Δ\s?([A-Za-z])/g, (_m, letter) => {
    addSym(`Δ${letter}`);
    return " ";
  });
  for (const greek of "αβγδθλμπρσφχψωΩΣ") {
    if (s.includes(greek)) {
      addSym(greek);
      s = s.split(greek).join(" ");
    }
  }



  // Two-letter units inside expressions (kg, cm, Pa, Hz, kJ, ...).
  const twoUnits = /^(?:kg|cm|mm|km|dm|mg|ml|mL|Pa|Hz|kJ|MJ|kW|mV|Gy|Bq|Sv|Mpc|mol)$/;

  // Process segments separated by ·, ; or newline. Unit keys ("F: N · m: kg")
  // yield only their left-hand symbols; formula chunks split adjacent letters
  // such as ut/at/ab; prose diagrams yield standalone single letters.
  for (const rawSeg of s.split(/\n|·|;/)) {
    let seg = rawSeg.trim();
    if (!seg) continue;

    // Unit key: symbols before ':' and units after. If the left side is a word
    // label ("alternate:", "water:", "rate:"), strip the label before reading
    // the formula on the right; a pure unit key ("energy: J") adds no symbols.
    const colon = /^([^:=]+):\s*(.+)$/.exec(seg);
    let wordLabel = false;
    if (colon) {
      const lhsItems = colon[1].trim().split(/\s*(?:,|\band\b|\/)\s*/).filter(Boolean);
      if (lhsItems.length > 0 && lhsItems.every(isKeySymbolToken)) {
        for (const item of lhsItems) addSym(item);
        continue;
      }
      seg = colon[2].trim();
      wordLabel = true;
      if (!seg) continue;
    }

    const shape = seg
      .replace(/\b(?:cm|mm|dm|km|kg|mol|m|s)(?:\s*\/\s*[A-Za-zµΩ°]+)?[²³⁻¹]+/g, " ")
      .replace(/\bmol\s+dm⁻³\b/g, " ");
    const formulaChunk =
      /=|[+×÷^√±≤≥<>⇌]|[−]|\d[A-Za-z]|\d\s+[A-Z][a-z]?\b|[A-Za-z]\s*[_₀-₉]|[²³⁴⁵⁶⁷⁸⁹⁰]|∠/.test(shape);

    if (formulaChunk) {
      // Strip number+unit expressions (10 m/s, 4 s, 37 °C, 0.5 m²).
      let f = seg.replace(/\b\d+(?:\.\d+)?\s+([A-Za-zµΩ°][A-Za-zµΩ°²³/·]*)/g, (m, unit) => {
        const clean = unit.replace(/[²³⁴⁵⁶⁷⁸⁹⁰]+$/g, "");
        const cand = unit.replace(/[·].*$/, "");
        if (
          UNIT_TOKENS.has(clean) ||
          UNIT_TOKENS.has(cand) ||
          UNIT_TOKENS.has(unit) ||
          /^(?:m|s|g|kg|cm|mm|km|dm|N|J|W|V|A|Pa|Hz|kJ|MJ|kW|mV|mol|Ω|°C|°|%|min|h|L|mL|u|Mpc|Gy|Bq|Sv|km\/s|m\/s|m\/s²|N\/kg|J\/kg|J\/kg°C)(?:\/|²|³|·|$)/.test(unit)
        ) {
          return " ";
        }
        return m;
      });
      // Strip leading labels that are plain words followed by a colon? handled above.
      f = f.replace(/\p{Script=Latin}+/gu, (run, offset, whole) => {
        // Accented words (núcleo, más, fórmula, não, équation) are prose, not variables.
        if (/[^\x00-\x7F]/.test(run)) return " ";
        if (run.length === 1) {
          const after = whole.slice(offset + 1);
          // The article "a" inside a prose phrase in a formula segment
          // ("has a minimum at ...") is not the acceleration symbol a.
          if (run === "a" && /^\s+[a-z]{2,}/.test(after)) return " ";
          // Spanish/Portuguese/French one-letter conjunctions and articles
          // ("y 3", "o x", "e x", "o anterior") are words, not variables.
          if (["y", "o", "e"].includes(run) && /^\s+(?:[A-Za-z\u00C0-\u024F]|\d|\()/.test(after)) return " ";
          addSym(run);
          return " ";
        }
        const lower = run.toLowerCase();
        if (twoUnits.test(run) || UNIT_TOKENS.has(run)) return " ";
        if (run.length === 2) {
          // Prose connectors (in, of, de, en, la, ...) join words, not variables.
          if (TWO_LETTER_PROSE.has(lower)) return " ";
          // "at least", "at 0°", "at x = 1" inside a prose phrase is not the
          // product a×t (which appears attached to digits/operators, e.g. 2as, at²).
          if ((lower === "at" || lower === "as") && /^\s+(?:[A-Za-z]|\d|°|\()/.test(whole.slice(offset + run.length))) return " ";
          addSym(run[0]);
          addSym(run[1]);
          return " ";
        }
        // Short runs (up to 3 letters) that contain a capital are algebra
        // products or labels (BIL, GMm, ACB, PP); split them. Longer runs are
        // words, even when capitalised ("Perimeter", "Counterexample").
        // Three-letter capitalised words like "Arc" have only one capital and
        // are ordinary labels; algebra labels (ACB, GMm) have two or more capitals.
        if (run.length === 3 && (run.match(/[A-Z]/g) || []).length >= 2) {
          for (const ch of run) addSym(ch);
          return " ";
        }
        return " ";
      });
      // Greek/Δ/subscript tokens were already removed; nothing else.
      continue;
    }

    // A colon segment whose left side is a word label ("charge: C", "rate: ...")
    // names a quantity in prose and its unit after the colon; its right side is
    // not a variable list, so it adds no symbols.
    if (wordLabel) continue;

    // Prose/diagram segment: standalone single letters (except the article "a")
    // and uppercase letter runs such as ∠AOB, which name points/vertices.
    for (const m of seg.matchAll(/(?<![\p{L}\p{N}_])([A-Za-z])(?![\p{L}\p{N}_])/gu)) {
      const letter = m[1];
      if (letter === "a") continue;
      const after = seg.slice(m.index + 1);
      if (["e", "o", "y"].includes(letter) && /^\s+(?:[\p{L}\d(])/u.test(after)) continue;
      addSym(letter);
    }
    for (const m of seg.matchAll(/(?<![\p{L}\p{N}_])[A-Z]{2,}(?![\p{L}\p{N}_])/gu)) {
      const token = m[0];
      if (KNOWN_ACRONYMS.has(token) || LOGIC_WORDS.has(token) || UNIT_TOKENS.has(token)) continue;
      for (const ch of token) addSym(ch);
    }
  }

  return {
    symbols: [...found.keys()].sort(),
    symbolTypes: found,
    functions: [...funcs].sort(),
    formulaText: notation,
  };
}

// ── Clause and definition checks ──────────────────────────────────────────────
function clausesOf(text) {
  const pieces = [];
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1] || "";
    const prev = text[i - 1] || "";
    if (ch === ";") {
      pieces.push({ text: text.slice(start, i), start });
      start = i + 1;
    } else if (ch === "." && (i + 1 === text.length || /\s/.test(next)) && !/\d/.test(prev)) {
      pieces.push({ text: text.slice(start, i + 1), start });
      start = i + 1;
    } else if (ch === "\n") {
      pieces.push({ text: text.slice(start, i), start });
      start = i + 1;
    }
  }
  if (start < text.length) pieces.push({ text: text.slice(start), start });
  return pieces.filter((piece) => piece.text.trim().length > 0);
}

function escapeRe(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenRegex(sym) {
  const escaped = escapeRe(sym);
  const isWordy = /^[A-Za-z0-9_₀-₉ₐₑₒₓₕₖₗₘₙₚₛₜᵣΔ]+$/.test(sym);
  return new RegExp(`${isWordy ? "(?<![A-Za-z0-9_])" : "(?<![\\p{L}\\p{N}_])"}${escaped}${isWordy ? "(?![A-Za-z0-9_])" : "(?![\\p{L}\\p{N}_])"}`, "gu");
}

function firstMatchIndex(text, sym) {
  const re = tokenRegex(sym);
  const m = re.exec(text);
  return m ? m.index : -1;
}

function clauseDefinesSymbol(clause, sym, defRe, unitRe, lenientOrder = false) {
  const re = tokenRegex(sym);
  const tokenMatch = re.exec(clause);
  if (!tokenMatch) return false;
  const tokenIndex = tokenMatch.index;
  if (!defRe.test(clause)) return false;
  if (!unitRe.test(clause)) return false;
  defRe.lastIndex = 0;
  const verbMatch = defRe.exec(clause);
  const verbIndex = verbMatch ? verbMatch.index : -1;
  // Symbol may be named before the verb ("V is potential difference..."), or
  // appear as a unit abbreviation after it in parentheses ("... in volts (V)").
  // Draft-language word order may put the symbol after the verb ("es V en voltios").
  if (verbIndex < 0 || tokenIndex < verbIndex) return true;
  if (lenientOrder && verbIndex >= 0) return true;
  const paren = new RegExp(`\\([^)]*${escapeRe(sym)}[^)]*\\)`, "u");
  if (paren.test(clause)) return true;
  const before = clause.slice(Math.max(0, tokenIndex - 24), tokenIndex);
  if (/\b(?:symbol|letter|unit|written|named|called|en|in|de|of)\s*$/i.test(before)) return true;
  return false;
}

function checkCard(lesson, block, index, lang, failures) {
  const id = `${lang.code}/${lesson.conceptId}#r${index + 1}`;
  const fail = (msg) => failures.push(`${id}: ${msg}`);
  const body = (block.body || "").trim();
  const caption = (block.caption || "").trim();
  const notation = (block.notation || "").trim();
  if (!body) {
    fail("empty body");
    return;
  }
  if (!caption) fail("empty caption — every See-it card needs its caption");
  const defRe = DEF_VERB[lang.code] || DEF_VERB.en;
  const clauses = clausesOf(body);

  // Audio frames use the first three representation bodies. They must fit the
  // two-sentence / 40-word frame budget so the voice says the same words.
  if (index < 3) {
    if (sentenceCount(body) > 2) fail(`body has ${sentenceCount(body)} sentences; audio frame allows 2`);
    if (wordCount(body) > 40) fail(`body has ${wordCount(body)} words; audio frame allows 40`);
  }
  if (wordCount(body) > 180) fail("body exceeds 180 words");
  for (const sentence of body.split(/(?<=[.!?])\s+(?=[A-Z0-9“"'(])/)) {
    const words = wordCount(sentence);
    if (words > 65) fail(`sentence runs to ${words} words`);
  }
  if (!MEANING_RE.test(body)) {
    fail("body does not say what the formula, equation or diagram means");
  }

  const isCode = isCodeKind(block);
  const isComputing = typeof block.kind === "string" && block.kind.startsWith("computing.");
  const isTrace = isComputing && !isCode;
  let symbols = [];
  let functions = [];
  let symbolTypes = new Map();
  if (isCode || isTrace) {
    symbols = isCode ? codeSymbols(block) : traceSymbols(block);
    // Code/trace cards have variables, not measurement units; use a broad cue.
    const codeUnitRe = /\b(?:number|numbers|value|values|text|string|list|array|index|indices|position|count|total|score|name|row|rows|item|items|target|bound|bounds|range|middle|first|last|flag|true|false|function|parameter|argument|input|output|result|message|request|response|address|email|page|click|loop|step|pass|line|character|letter|word|sentence|storage|variable|state|key|pair|size|length|stored|holds?|shown|printed|added|updated|escaped|validated|structure|look|label|counter|event|element|tag|check|tests?|case|expected|error|loop|variable|program|call|value|column|entry|entries|field|record|rows?)\b/i;
    for (const sym of symbols) {
      const idx = firstMatchIndex(body, sym);
      if (idx < 0) {
        fail(`code symbol "${sym}" is never named in the body`);
        continue;
      }
      const clause = clauses.find((c) => idx >= c.start && idx < c.start + c.text.length);
      if (!clause || !clauseDefinesSymbol(clause.text, sym, defRe, codeUnitRe)) {
        fail(`code symbol "${sym}" is not defined in words (with its meaning) in the body before it is used`);
      }
    }
  } else if (notation) {
    const extracted = mathSymbols(block);
    symbols = extracted.symbols;
    functions = extracted.functions;
    symbolTypes = extracted.symbolTypes;
    const symbolUnitRe = UNIT_RE;
    for (const sym of symbols) {
      const idx = firstMatchIndex(body, sym);
      if (idx < 0) {
        fail(`symbol "${sym}" from the notation is never named in the body`);
        continue;
      }
      const clause = clauses.find((c) => idx >= c.start && idx < c.start + c.text.length);
      if (!clause || !clauseDefinesSymbol(clause.text, sym, defRe, symbolUnitRe, lang.code !== "en")) {
        fail(`symbol "${sym}" is not defined in words, with a unit or "no unit", before its first use in the body`);
      }
    }

    // Functions need a real explanation, not just a label.
    for (const fn of functions) {
      if (fn === "det") {
        if (!/\bdeterminant\b|determinante|déterminant|determinannya|định thức|सारणिक|নির্ণায়ক|محدد|kiamua|detarmen|ወሳኝ/i.test(body)) fail("notation uses det but the body does not explain determinant");
        continue;
      }
      if (fn === "max" || fn === "min") {
        if (!/\b(?:largest|maximum|smallest|minimum|max|min)\b|mayor|máximo|mínimo|maior|máximo|terbesar|terkecil|nilai terbesar|nilai terkecil|lớn nhất|nhỏ nhất|अधिकतम|न्यूनतम|সর্বোচ্চ|সর্বনিম্ন|أكبر|أصغر|kubwa|ndogo|mafi girma|ƙarami|ትልቁ|ትንሹ/i.test(body)) fail(`notation uses ${fn} but the body does not say largest/smallest`);
        continue;
      }
      const rule = FUNCTION_RULES.find((r) => r.id === fn);
      if (rule && !rule.check(body)(body, lang.code)) {
        fail(`notation uses ${fn} but the body does not explain what ${fn} means in plain words (angle/number/ratio)`);
      }
    }
    for (const rule of FUNCTION_RULES) {
      if (rule.detect(notation) && !rule.check(body)(body, lang.code)) {
        if (!failures.some((f) => f.startsWith(id) && f.includes(`${rule.id === "inverse-sin" ? "sin" : rule.id}`))) {
          fail(`notation uses ${rule.id} but the body does not explain it in plain words`);
        }
      }
    }

    // Hard notation table.
    for (const rule of HARD_SYMBOL_RULES) {
      if (rule.token === "g" && lesson.subject === "maths") continue;
      if (symbols.includes(rule.token) && !rule.re.test(body)) fail(rule.label);
    }
    if (functions.includes("inverse-sin") && !/not 1 divided by|not the reciprocal|does not mean 1 divided|no es 1 dividido|pas 1 divisé|não é 1 dividido|bukan 1 dibagi|không phải 1 chia|1 से विभाजित नहीं|1 দিয়ে ভাগ নয়|ليس 1 مقسوم|si 1 iliyogawanywa|ba a raba 1|አይደለም 1 ተከፋፍሎ/i.test(body) && !/inverse sine[^.]{0,80}angle|angle whose sine|el ángulo cuyo seno|l'angle dont le sinus|o ângulo cujo seno|sudut yang sinusnya|góc có sin|वह कोण जिसका साइन|যে কোণের সাইন|الزاوية التي جيبها|pembe ambayo sine|kwana da sine|ማዕዘኑ ሳይን/i.test(body)) {
      // A short inverse-sine card can define it without the explicit "not
      // reciprocal" warning; only flag when nothing explains it as an angle.
    }
    if (symbols.some((s) => s.startsWith("Δ"))) {
      if (!/\bchange\b|cambio|variación|variacion|changement|variação|variacao|perubahan|thay đổi|परिवर्तन|বদল|পরিবর্তন|تغير|mabadiliko|canji|ለውጥ/i.test(body)) {
        fail("Δ symbol is used but the body does not say it means a change");
      }
      for (const delta of symbols.filter((s) => s.startsWith("Δ"))) {
        if (delta === "ΔT" && !/temperature|temperatura|température|temperatur|nhiệt độ|तापमान|তাপমাত্রা|درجة الحرارة|joto|zafin jiki|ሙቀት/i.test(body)) fail("ΔT must be named as temperature change");
        if (delta === "ΔH" && !/enthalpy|energy|heat|entalpía|entalpia|énergie|energia|enthalpie|energi|panas|nhiệt|enthalpy|एन्थैल्पी|ऊर्जा|এনথালপি|শক্তি|إنثالبي|طاقة|enthalpia|nishati|enthalpi|ኃይል/i.test(body)) fail("ΔH must be named as enthalpy/energy change");
        if (delta === "Δp" && !/momentum|momento|cantidad de movimiento|quantité de mouvement|quantidade de movimento|momentum|động lượng|संवेग|ভরবেগ|زخم|kasi|motsi|ነሐሴ/i.test(body)) fail("Δp must be named as momentum change");
      }
    }
    if (PY_POWER_RE.test(notation)) {
      if (!POWER_WORDS_RE.test(body)) {
        fail("notation uses powers/indices but the body does not explain squaring/cubing/raising to a power");
      }
    }
    if (/√/.test(notation)) {
      if (!/\bsquare root\b|raíz cuadrada|racine carrée|raiz quadrada|akar kuadrat|akar|kan kuadrat|căn bậc hai|वर्गमूल|বর্গমূল|الجذر التربيعي|mzizi wa pili|tushen murabba'i|ስር/i.test(body)) {
        fail("notation uses √ but the body does not say square root");
      }
    }
    if (/\breciprocal\b/i.test(`${body} ${caption} ${notation}`)) {
      if (!/\b(?:one divided by|1 divided by|flip(?:ped)?|inverted|turned upside down|1 over)\b|uno dividido|1 dividido|un divisé|um dividido|satu dibagi|1 dibagi|một chia|1 chia|एक को भाग|1 से भाग|এক দিয়ে ভাগ|واحد مقسوم|moja iliyogawanywa|ɗaya a raba|አንድ በተከፋፈለ/i.test(`${body} ${caption}`)) {
        fail('uses the word "reciprocal" but does not explain it as one divided by / flipped');
      }
    }
    if (/\bdimensionless\b/i.test(`${body} ${caption} ${notation}`)) {
      if (!/\b(?:no unit|unitless|units cancel|pure number|has no units)\b|sin unidad|sans unité|sem unidade|tanpa satuan|không đơn vị|इकाई रहित|इकाई नहीं|এককহীন|একক নেই|بلا وحدة|بدون وحدة|hakuna kipimo|bila kipimo|babu raka'a|አሃድ የለውም/i.test(`${body} ${caption}`)) {
        fail('uses the word "dimensionless" but does not explain it as "no unit"');
      }
    }
    // Plain check: a notation variable used in the caption must exist in the
    // body's key too (the body is the first thing the learner reads).
    if (caption && symbols.length > 0) {
      for (const sym of symbols) {
        if (sym.length === 1 && /[a-z]/.test(sym) && sym === "a") continue; // article in prose
        const cref = tokenRegex(sym);
        if (cref.test(caption) && firstMatchIndex(body, sym) < 0) {
          fail(`caption uses "${sym}" but the body never names it`);
        }
      }
    }
  }
}

// ── Lesson-level sine rule ────────────────────────────────────────────────────
function lessonText(lesson) {
  const parts = [];
  const walk = (value, key = "") => {
    if (typeof value === "string") {
      if (key !== "notation") parts.push(value);
    } else if (Array.isArray(value)) {
      for (const item of value) walk(item, key);
    } else if (value && typeof value === "object") {
      for (const [k, v] of Object.entries(value)) walk(v, k);
    }
  };
  walk(lesson);
  return parts.join("\n");
}

function usesSin(lesson) {
  return /\bsin\b|sin⁻¹|arcsin/.test(lessonText(lesson));
}

function lessonDefinesSine(lesson) {
  const text = lessonText(lesson);
  const segments = text.split(/(?<=[.!?])\s+|\n+/);
  for (const seg of segments) {
    if (/\bsine\b/i.test(seg) && /\b(?:angle|trigonometry|ratio|opposite|hypotenuse|number|function|graph|coordinate|y-coordinate)\b/i.test(seg)) {
      return true;
    }
  }
  return false;
}

// ── Run ───────────────────────────────────────────────────────────────────────
const symbolsOnly = Boolean(flag("symbols", false));
if (symbolsOnly) {
  for (const lang of selected) {
    for (const lesson of lang.lessons) {
      if (subjectFilter && lesson.subject !== subjectFilter) continue;
      if (conceptFilter && lesson.conceptId !== conceptFilter) continue;
      (lesson.representations || []).forEach((block, index) => {
        if (isCodeKind(block) || (typeof block.kind === "string" && block.kind.startsWith("computing."))) {
          const syms = isCodeKind(block) ? codeSymbols(block) : traceSymbols(block);
          console.log(`${lang.code}/${lesson.conceptId}#r${index + 1} [${block.kind}] code: ${syms.join(", ") || "(none)"}`);
        } else {
          const ex = mathSymbols(block);
          console.log(`${lang.code}/${lesson.conceptId}#r${index + 1} [${block.kind}] symbols: ${ex.symbols.join(", ") || "(none)"} | functions: ${ex.functions.join(", ") || "(none)"}`);
        }
      });
    }
  }
  if (isolated && mirror) rmSync(mirror, { recursive: true, force: true });
  process.exit(0);
}

let checkedCards = 0;
let changedAble = 0;
let failedCards = 0;
let passedCards = 0;
const failures = [];
const perLang = {};

for (const lang of selected) {
  let lessonCount = 0;
  let cardCount = 0;
  let lessonFail = 0;
  for (const lesson of lang.lessons) {
    if (subjectFilter && lesson.subject !== subjectFilter) continue;
    if (conceptFilter && lesson.conceptId !== conceptFilter) continue;
    lessonCount += 1;
    const reps = lesson.representations || [];
    cardCount += reps.length;
    const before = failures.length;
    reps.forEach((block, index) => {
      checkedCards += 1;
      checkCard(lesson, block, index, lang, failures);
    });
    if (lang.code === "en" && usesSin(lesson) && !lessonDefinesSine(lesson)) {
      failures.push(`en/${lesson.conceptId}: lesson text uses sin but never defines sine in plain words`);
    }
    if (failures.length > before) {
      lessonFail += 1;
      const cardFails = failures.slice(before).filter((f) => f.includes("#r"));
      if (cardFails.length > 0) failedCards += 1;
    } else {
      passedCards += reps.length;
    }
    changedAble += 1;
  }
  perLang[lang.code] = { lessons: lessonCount, cards: cardCount, lessonsWithFailures: lessonFail };
  console.log(`${lang.code.padEnd(2)} ${lang.name.padEnd(10)} lessons ${String(lessonCount).padStart(3)}  cards ${String(cardCount).padStart(3)}  lessons with failures ${String(lessonFail).padStart(3)}`);
}

// De-duplicate exact duplicate failures and show a bounded list.
const uniqueFailures = [...new Set(failures)];
console.log(`\nSee-it cards: ${checkedCards} cards checked, ${uniqueFailures.length} failure(s)`);
if (uniqueFailures.length > 0) {
  for (const line of uniqueFailures.slice(0, maxReport)) console.log(`  ✗ ${line}`);
  if (uniqueFailures.length > maxReport) {
    console.log(`  … and ${uniqueFailures.length - maxReport} more (use --max-report=0 to hide details; --subject / --lang / --concept to filter)`);
  }
}
if (isolated && mirror) rmSync(mirror, { recursive: true, force: true });
if (uniqueFailures.length > 0) process.exit(1);
console.log("✓ every See-it card names its symbols, states units and says what its formula means; sine is defined where used");
