// ─────────────────────────────────────────────────────────────────────────────
// SPEAK THE MEANING, NOT THE SYMBOLS.
//
// A chemistry lesson prints `2e⁻`, `H₂O`, `CO₂`, `−` and `→`. A voice handed
// those characters reads punctuation, or spells a formula letter by letter in
// the wrong order. This module turns the authored string into the sentence a
// person would say, and it is used at the LAST moment — when the audio is
// rendered and when the device read-aloud falls back — never on the text a
// learner reads.
//
// Two rules are absolute:
//   • CODE AND FILE NAMES ARE NEVER READ. A fenced block, an inline span, a
//     path and a filename are removed before anything else happens. Reading a
//     variable name aloud is worse than silence.
//   • THE FORMATTER IS PURE. No fs, no speech engine, so the suite can assert
//     it on the real authored text.
// ─────────────────────────────────────────────────────────────────────────────

/** Element symbols as a listener says them. A one-letter symbol stays a letter
 *  because the required reading is "H two O", not "hydrogen two oxygen". A
 *  multi-letter symbol becomes its name because "N a C l" is not English. */
const ELEMENT_WORDS: Readonly<Record<string, string>> = {
  H: "H", He: "helium", Li: "lithium", Be: "beryllium", B: "B", C: "C", N: "N", O: "O",
  F: "F", Ne: "neon", Na: "sodium", Mg: "magnesium", Al: "aluminium", Si: "silicon",
  P: "P", S: "S", Cl: "chlorine", Ar: "argon", K: "K", Ca: "calcium", Fe: "iron",
  Cu: "copper", Zn: "zinc", Ag: "silver", Ba: "barium", Pb: "lead", I: "I",
  Br: "bromine", Mn: "manganese", Ni: "nickel", Cr: "chromium", Co: "cobalt",
  Sn: "tin", Au: "gold", Hg: "mercury", Pt: "platinum", U: "uranium", Ra: "radium",
  Ti: "titanium", Sr: "strontium", Cs: "caesium", Rb: "rubidium", Kr: "krypton",
  Xe: "xenon", Rn: "radon", As: "arsenic", Se: "selenium", Sb: "antimony",
  Bi: "bismuth", Cd: "cadmium", Mo: "molybdenum", W: "tungsten", Zr: "zirconium",
};

const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];

/** 1–20 as words, because "2" in a formula is a COUNT and a listener needs it
 *  said; larger counts are left as digits, which every English voice reads. */
export function numberWord(value: number): string {
  return NUMBER_WORDS[value] ?? String(value);
}

const SUBSCRIPTS: Readonly<Record<string, string>> = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
};
const SUPERSCRIPTS: Readonly<Record<string, string>> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
};

/** A formula token read as its parts: `H2O` → "H two O", `CO2` → "C O two",
 *  `NaCl` → "sodium chlorine". Null when the token is not a formula, which is
 *  what keeps `GCSE`, `DNA` and `pH` as words. */
export function readFormula(token: string): string | null {
  if (!/^[A-Z]/.test(token)) return null;
  let rest = token;
  const parts: string[] = [];
  let elements = 0;
  let multiLetter = 0;
  let counted = 0;
  while (rest.length > 0) {
    const symbol = /^[A-Z][a-z]?/.exec(rest)?.[0];
    if (!symbol || !(symbol in ELEMENT_WORDS)) return null;
    rest = rest.slice(symbol.length);
    const digits = /^\d+/.exec(rest)?.[0] ?? "";
    if (digits) {
      rest = rest.slice(digits.length);
      counted += 1;
    }
    const count = digits ? Number(digits) : 1;
    if (symbol.length > 1) multiLetter += 1;
    // A zero subscript is a value, not an absent count: H₀ is "H zero", not
    // "H". Dropping it changed a number the learner can see on the page.
    parts.push(ELEMENT_WORDS[symbol] + (count !== 1 ? ` ${numberWord(count)}` : ""));
    elements += 1;
  }
  if (elements === 0) return null;
  // A single element with a count is a molecule of that element (O2, H2).
  if (elements === 1) return counted > 0 ? parts[0] : null;
  // Two or more elements: require a count or a named multi-letter symbol, so a
  // capitalised word (GCSE) is not read as four elements.
  if (counted === 0 && multiLetter === 0) return null;
  return parts.join(" ");
}

function replaceFormulaTokens(text: string): string {
  return text.replace(/[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g, (token) => {
    const read = readFormula(token);
    return read === null ? token : ` ${read} `;
  });
}

/** Remove anything that must never be spoken: code fences, inline code, URLs,
 *  file paths and filenames. Prose keeps its punctuation. */
function stripUnspoken(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    // A PATH FIRST, because `lib/questions.ts` is one token: taking the
    // filename first left the directory behind and a voice said "lib".
    // Only project/code paths are removed: `d/dx`, `opposite/hypotenuse`,
    // `m/s` and `2/3` are mathematics and must be spoken, not silently dropped.
    .replace(/\b(?:\.{0,2}\/)?(?:lib|app|src|scripts|components|docs|public|audit|tests?|db|data|reports?|styles?)\/[\w./-]+/g, " ")
    .replace(/\b[\w-]+\.(?:tsx?|jsx?|mjs|cjs|json|css|html|py|md|sh|ya?ml|txt|csv|svg|png|jpe?g)\b/gi, " ");
}

function readSuperscriptCharges(text: string): string {
  return text
    // The required reading: 2e⁻ is "two electrons". The boundary before
    // `e` matters: without it "because −7" became "becausan electron7".
    .replace(/(^|[^A-Za-z])(\d+)\s*e\s*[⁻−]/g, (_match, lead: string, count: string) => `${lead}${numberWord(Number(count))} electrons`)
    .replace(/(^|[^A-Za-z])e\s*[⁻−]/g, "$1an electron")
    // Mg²⁺ is "magnesium two plus"; Cl⁻ is "chlorine minus".
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*([⁺⁻])/g, (_match, digits: string, sign: string) => {
      const value = Number([...digits].map((d) => SUPERSCRIPTS[d] ?? "").join(""));
      return ` ${numberWord(value)} ${sign === "⁺" ? "plus" : "minus"} `;
    })
    // A BARE CHARGE SIGN, after `2e⁻` and `Mg²⁺` have been read as words:
    // `Cl⁻` is "chlorine minus", never a superscript mark in the voice.
    .replace(/⁺/g, " plus ")
    .replace(/⁻/g, " minus ");
}

/** The sentence a voice says for an authored string. Pure and lossless in the
 *  sense that matters: nothing is invented, notation is only read out. */
export function spokenText(text: string): string {
  if (!text) return "";
  let out = stripUnspoken(text);
  out = readSuperscriptCharges(out);
  // Subscripts become the digits a reader says: H₂O → H2O → H two O. A
  // subscript after a digit is a base, not a formula count: 1011₂ must keep
  // its final 2 ("1011 two"), and H₀d must keep its zero ("H zero d").
  out = out.replace(/(\d)([₀-₉])/g, (_match, before: string, d: string) => `${before} ${SUBSCRIPTS[d] ?? d}`);
  out = out.replace(/([₀-₉])(?=[a-z])/g, (d) => ` ${SUBSCRIPTS[d] ?? d} `);
  out = out.replace(/[₀-₉]/g, (d) => SUBSCRIPTS[d] ?? d);
  // A run of superscript digits is one number: x¹⁰ is "x ten", not "x one
  // zero"; 6.02 × 10²³ is "ten twenty three" not "ten two three".
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => ` ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")} `);
  out = replaceFormulaTokens(out);
  // A LONE ELEMENT SYMBOL IS A NAME: `Mg²⁺` is "magnesium two plus", not
  // "M G two plus". Single-letter symbols stay letters, so H₂O is "H two O".
  out = out.replace(/\b(?:[A-Z][a-z])\b/g, (symbol) => ELEMENT_WORDS[symbol] ?? symbol);
  out = out
    .replace(/→/g, " gives ")
    .replace(/⇌/g, " is in equilibrium with ")
    .replace(/−/g, " minus ")
    .replace(/(\d)\s*–\s*(\d)/g, "$1 to $2")
    .replace(/±/g, " plus or minus ")
    .replace(/×/g, " times ")
    .replace(/÷/g, " divided by ")
    .replace(/≈/g, " approximately ")
    .replace(/≤/g, " less than or equal to ")
    .replace(/≥/g, " greater than or equal to ")
    .replace(/≠/g, " is not equal to ")
    .replace(/Δ/g, " delta ")
    .replace(/π/g, " pi ")
    .replace(/μ/g, " micro ")
    .replace(/°/g, " degrees ")
    .replace(/%/g, " per cent ")
    .replace(/&/g, " and ")
    .replace(/•/g, " ");
  // A hyphen between digits is a mass number: chlorine-35 reads "chlorine thirty five".
  out = out.replace(/(\w)-(\d)/g, "$1 $2");
  return out
    .replace(/[ \t]+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** A full stop ends a sentence only when whitespace follows and the next
 *  character can start one — the same two guards the lesson fade uses. */
export function sentenceCount(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;
  let count = 0;
  for (let i = 0; i < clean.length; i += 1) {
    const char = clean[i];
    if (char !== "." && char !== "!" && char !== "?") continue;
    const next = clean[i + 1];
    if (next !== undefined && !/\s/.test(next)) continue;
    const after = clean.slice(i + 1).trimStart()[0] ?? "";
    if (after && !/[A-Z0-9([“‘"']/.test(after)) continue;
    count += 1;
  }
  return count || 1;
}
