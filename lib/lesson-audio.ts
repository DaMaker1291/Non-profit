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

const ELEMENT_WORDS_ES: Readonly<Record<string, string>> = {
  H: "hache", He: "helio", Li: "litio", Be: "berilio", B: "boro", C: "ce", N: "ene", O: "o",
  F: "flúor", Ne: "neón", Na: "sodio", Mg: "magnesio", Al: "aluminio", Si: "silicio",
  P: "fósforo", S: "azufre", Cl: "cloro", Ar: "argón", K: "potasio", Ca: "calcio", Fe: "hierro",
  Cu: "cobre", Zn: "cinc", Ag: "plata", Ba: "bario", Pb: "plomo", I: "yodo",
  Br: "bromo", Mn: "manganeso", Ni: "níquel", Cr: "cromo", Co: "cobalto",
  Sn: "estaño", Au: "oro", Hg: "mercurio", Pt: "platino", U: "uranio", Ra: "radio",
  Ti: "titanio", Sr: "estroncio", Cs: "cesio", Rb: "rubidio", Kr: "kriptón",
  Xe: "xenón", Rn: "radón", As: "arsénico", Se: "selenio", Sb: "antimonio",
  Bi: "bismuto", Cd: "cadmio", Mo: "molibdeno", W: "wolframio", Zr: "circonio",
};

function readFormulaEs(token: string): string | null {
  if (!/^[A-Z]/.test(token)) return null;
  let rest = token;
  const parts: string[] = [];
  let elements = 0;
  let multiLetter = 0;
  let counted = 0;
  while (rest.length > 0) {
    const symbol = /^[A-Z][a-z]?/.exec(rest)?.[0];
    if (!symbol || !(symbol in ELEMENT_WORDS_ES)) return null;
    rest = rest.slice(symbol.length);
    const digits = /^\d+/.exec(rest)?.[0] ?? "";
    if (digits) {
      rest = rest.slice(digits.length);
      counted += 1;
    }
    const count = digits ? Number(digits) : 1;
    if (symbol.length > 1) multiLetter += 1;
    parts.push(ELEMENT_WORDS_ES[symbol] + (count !== 1 ? ` ${count}` : ""));
    elements += 1;
  }
  if (elements === 0) return null;
  if (elements === 1) return counted > 0 ? parts[0] : null;
  if (counted === 0 && multiLetter === 0) return null;
  return parts.join(" ");
}

function replaceFormulaTokensEs(text: string): string {
  return text.replace(/[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g, (token) => {
    const read = readFormulaEs(token);
    return read === null ? token : ` ${read} `;
  });
}

const FORMULA_NAMES_ES: Readonly<Record<string, string>> = {
  "H₂O₂": "peróxido de hidrógeno",
  "H₂O": "agua",
  "CO₂": "dióxido de carbono",
  "O₂": "oxígeno",
  "H₂": "hidrógeno",
  "N₂": "nitrógeno",
  "CH₄": "metano",
  "C₃H₈": "propano",
  "C₆H₁₂O₆": "glucosa",
  "HCl": "cloruro de hidrógeno",
  "NH₃": "amoníaco",
  "Cl₂": "cloro",
  "NaOH": "hidróxido de sodio",
};

const FORMULA_PATTERN_ES = "H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH";

/** A counted formula is a count of molecules: "2 O₂" is "dos moléculas de
 *  oxígeno", not "dos oxígeno". The count may be a digit or a Spanish word. */
function countedFormulaEs(text: string): string {
  const pattern = new RegExp(
    `(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])((?:un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\\d+)\\s*)(${FORMULA_PATTERN_ES})(?![₀-₉A-Za-z])`,
    "gi",
  );
  return text.replace(pattern, (match, lead: string, countRaw: string, formula: string) => {
    const name = FORMULA_NAMES_ES[formula];
    if (!name) return match;
    const count = countRaw.trim();
    const isOne = count === "1" || count === "un" || count === "una" || count === "uno";
    return `${lead}${isOne ? "una" : count} ${isOne ? "molécula" : "moléculas"} de ${name}`;
  });
}

const unitEs = (count: string, singular: string, plural: string): string =>
  Number(count) === 1 ? `un ${singular}` : `${count} ${plural}`;

const currencyEs = (count: string, singular: string, plural: string, feminine: boolean): string =>
  Number(count.replace(",", ".")) === 1 ? `${feminine ? "una" : "un"} ${singular}` : `${count} ${plural}`;

/** Spanish spoken form for the Spanish audio renderer and the device voice.
 *  It reads symbols, charges, formulae and units as Spanish words, while
 *  leaving digits and fractions for the renderer's number-to-words pass. */
export function spokenTextEs(text: string): string {
  if (!text) return "";
  let out = stripUnspoken(text);
  // Whole equations first, so a listener hears the reaction, not a string of
  // isolated formulae.
  out = out
    .replace(/2H₂\s*\+\s*O₂\s*→\s*2H₂O/g, " dos moléculas de hidrógeno más una molécula de oxígeno dan dos moléculas de agua ")
    .replace(/CH₄\s*\+\s*2O₂\s*→\s*CO₂\s*\+\s*2H₂O/g, " metano más dos moléculas de oxígeno dan dióxido de carbono más dos moléculas de agua ")
    .replace(/C₃H₈\s*\+\s*5O₂\s*→\s*3CO₂\s*\+\s*4H₂O/g, " propano más cinco moléculas de oxígeno dan tres moléculas de dióxido de carbono más cuatro moléculas de agua ")
    .replace(/6CO₂\s*\+\s*6H₂O\s*→\s*C₆H₁₂O₆\s*\+\s*6O₂/g, " seis moléculas de dióxido de carbono más seis moléculas de agua dan una molécula de glucosa más seis moléculas de oxígeno ")
    .replace(/H₂\s*\+\s*Cl₂\s*→\s*2HCl/g, " hidrógeno más cloro dan dos moléculas de cloruro de hidrógeno ");
  // A formula already named in words is not read twice, and a counted formula
  // is a count of molecules rather than a bare number and a name.
  out = out.replace(
    /\b(propano|metano|glucosa|agua|oxígeno|hidrógeno|nitrógeno|dióxido de carbono|peróxido de hidrógeno)\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH)(?![A-Za-z0-9₀-₉])/gi,
    "$1",
  );
  out = countedFormulaEs(out);
  // Common formulae next, so a listener hears the substance, not its letters.
  out = out
    .replace(/n\s*=\s*m\s*÷\s*M/g, " moles igual a masa entre masa molar ")
    .replace(/m\s*=\s*n\s*×\s*M/g, " masa igual a moles por masa molar ")
    .replace(/n\s*=\s*c\s*×\s*V/g, " moles igual a concentración por volumen ")
    .replace(/V\s*=\s*I\s*R/g, " tensión igual a corriente por resistencia ")
    .replace(/R\s*=\s*V\s*÷\s*I/g, " resistencia igual a tensión entre corriente ")
    .replace(/I\s*=\s*V\s*÷\s*R/g, " corriente igual a tensión entre resistencia ")
    .replace(/V\s*÷\s*I/g, " tensión entre corriente ")
    .replace(/V\s*÷\s*R/g, " tensión entre resistencia ")
    .replace(/I\s*R/g, " corriente por resistencia ")
    .replace(/Mᵣ/g, " eme erre ")
    .replace(/(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])Mr(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, "$1 eme erre ")
    .replace(/(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])M(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, "$1 eme ")
    .replace(/C₃H₈/g, " propano ")
    .replace(/CH₄/g, " metano ")
    .replace(/C₆H₁₂O₆/g, " glucosa ")
    .replace(/CaCO₃/g, " carbonato de calcio ")
    .replace(/CuSO₄/g, " sulfato de cobre ")
    .replace(/6CO₂/g, " seis moléculas de dióxido de carbono ")
    .replace(/6H₂O/g, " seis moléculas de agua ")
    .replace(/6O₂/g, " seis moléculas de oxígeno ")
    .replace(/2H₂O/g, " dos moléculas de agua ")
    .replace(/2H₂/g, " dos moléculas de hidrógeno ")
    .replace(/2HCl/g, " dos moléculas de cloruro de hidrógeno ")
    .replace(/dos\s+HCl/g, " dos moléculas de cloruro de hidrógeno ")
    .replace(/Cl₂/g, " cloro ")
    .replace(/H₂O₂/g, " peróxido de hidrógeno ")
    .replace(/H₂O/g, " agua ")
    .replace(/CO₂/g, " dióxido de carbono ")
    .replace(/O₂/g, " oxígeno ")
    .replace(/H₂/g, " hidrógeno ")
    .replace(/N₂/g, " nitrógeno ")
    .replace(/CH₄/g, " metano ")
    .replace(/NH₃/g, " amoníaco ")
    .replace(/HCl/g, " ácido clorhídrico ")
    .replace(/NaOH/g, " hidróxido de sodio ")
    .replace(/CO₃²⁻/g, " ion carbonato ")
    .replace(/SO₄²⁻/g, " ion sulfato ")
    .replace(/OH⁻/g, " ion hidróxido ")
    .replace(/H⁺/g, " ion hidrógeno ")
    .replace(/Mg²⁺/g, " ion magnesio ")
    .replace(/Ca²⁺/g, " ion calcio ")
    .replace(/Na⁺/g, " ion sodio ")
    .replace(/Cl⁻/g, " ion cloruro ")
    .replace(/ΔH/g, " delta hache ")
    .replace(/pH/g, " pe hache ");
  // Units and symbols before the general symbol pass.
  out = out
    .replace(/kJ\s*mol⁻¹/g, " kilojulios por mol ")
    .replace(/kJ\s*\/\s*mol/g, " kilojulios por mol ")
    .replace(/g\s*mol⁻¹/g, " gramos por mol ")
    .replace(/g\s*\/\s*mol/g, " gramos por mol ")
    .replace(/mol\s*dm⁻³/g, " moles por decímetro cúbico ")
    .replace(/mol\s*\/\s*dm³/g, " moles por decímetro cúbico ")
    .replace(/mol\s*\/\s*L/g, " moles por litro ")
    .replace(/J\s*\/\s*\(\s*g\s*°C\s*\)/g, " julios por gramo y grado Celsius ")
    .replace(/J\s*\/\s*g\s*°C/g, " julios por gramo y grado Celsius ")
    .replace(/(\d+)\s*°C/g, (_m, n: string) => ` ${unitEs(n, "grado Celsius", "grados Celsius")} `)
    .replace(/(\d+)\s*°F/g, (_m, n: string) => ` ${unitEs(n, "grado Fahrenheit", "grados Fahrenheit")} `)
    .replace(/°C/g, " grados Celsius ")
    .replace(/°F/g, " grados Fahrenheit ")
    .replace(/(\d+)\s*cm³/g, (_m, n: string) => ` ${unitEs(n, "centímetro cúbico", "centímetros cúbicos")} `)
    .replace(/(\d+)\s*dm³/g, (_m, n: string) => ` ${unitEs(n, "decímetro cúbico", "decímetros cúbicos")} `)
    .replace(/(\d+)\s*m³/g, (_m, n: string) => ` ${unitEs(n, "metro cúbico", "metros cúbicos")} `)
    .replace(/(\d+)\s*cm²/g, (_m, n: string) => ` ${unitEs(n, "centímetro cuadrado", "centímetros cuadrados")} `)
    .replace(/(\d+)\s*m²/g, (_m, n: string) => ` ${unitEs(n, "metro cuadrado", "metros cuadrados")} `)
    .replace(/(\d+)\s*kJ(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "kilojulio", "kilojulios")} `)
    .replace(/(\d+)\s*J(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "julio", "julios")} `)
    .replace(/(\d+)\s*kg(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "kilogramo", "kilogramos")} `)
    .replace(/(\d+)\s*g(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "gramo", "gramos")} `)
    .replace(/(\d+)\s*mol(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "mol", "moles")} `)
    .replace(/(\d+)\s*cm(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "centímetro", "centímetros")} `)
    .replace(/(\d+)\s*mm(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "milímetro", "milímetros")} `)
    .replace(/(\d+)\s*m(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "metro", "metros")} `)
    .replace(/(\d+)\s*L(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "litro", "litros")} `)
    .replace(/(\d+)\s*Ω/g, (_m, n: string) => ` ${unitEs(n, "ohmio", "ohmios")} `)
    .replace(/(\d+)\s*V(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "voltio", "voltios")} `)
    .replace(/(\d+)\s*A(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "amperio", "amperios")} `)
    .replace(/(\d+)\s*M(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g, (_m, n: string) => ` ${unitEs(n, "molar", "molares")} `)
    .replace(/\bdm³(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])/g, " decímetros cúbicos ")
    .replace(/\bcm³(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])/g, " centímetros cúbicos ")
    .replace(/\bm³(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])/g, " metros cúbicos ")
    .replace(/\bcm²(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])/g, " centímetros cuadrados ")
    .replace(/\bm²(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])/g, " metros cuadrados ");
  // Charges, subscripts and superscripts.
  out = out.replace(/([a-zA-Z0-9)\]])\s*⁻\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_match, base: string, run: string) => `${base} elevado a menos ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/(^|[^A-Za-z])(\d+)\s*e\s*[⁻−]/g, (_match, lead: string, count: string) => `${lead}${count} electrones`);
  out = out.replace(/(^|[^A-Za-z])e\s*[⁻−]/g, "$1un electrón");
  out = out.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*([⁺⁻])/g, (_match, digits: string, sign: string) => ` ${digits} ${sign === "⁺" ? "positivo" : "negativo"} `);
  out = out.replace(/⁺/g, " positivo ").replace(/⁻/g, " negativo ");
  out = out.replace(/(\d)([₀-₉])/g, (_match, before: string, d: string) => `${before} ${SUBSCRIPTS[d] ?? d}`);
  out = out.replace(/([₀-₉])(?=[a-z])/g, (d) => ` ${SUBSCRIPTS[d] ?? d} `);
  out = out.replace(/[₀-₉]/g, (d) => SUBSCRIPTS[d] ?? d);
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]{2,})/g, (_match, base: string, run: string) => `${base} elevado a ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/([a-zA-Z0-9)\]])\s*²/g, "$1 al cuadrado");
  out = out.replace(/([a-zA-Z0-9)\]])\s*³/g, "$1 al cubo");
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (_match, base: string, run: string) => `${base} elevado a ${SUPERSCRIPTS[run] ?? ""}`);
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => ` elevado a ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")} `);
  out = replaceFormulaTokensEs(out);
  out = out
    .replace(/→/g, " da ")
    .replace(/⇌/g, " está en equilibrio con ")
    .replace(/−/g, " menos ")
    .replace(/(\d)\s*–\s*(\d)/g, "$1 a $2")
    .replace(/±/g, " más o menos ")
    .replace(/×/g, " por ")
    .replace(/·/g, " por ")
    .replace(/÷/g, " entre ")
    .replace(/≈/g, " aproximadamente ")
    .replace(/</g, " menor que ")
    .replace(/>/g, " mayor que ")
    .replace(/≤/g, " menor o igual que ")
    .replace(/≥/g, " mayor o igual que ")
    .replace(/≠/g, " distinto de ")
    .replace(/Δ/g, " delta ")
    .replace(/Σ/g, " suma de ")
    .replace(/π/g, " pi ")
    .replace(/μ/g, " micro ")
    .replace(/°/g, " grados ")
    .replace(/%/g, " por ciento ")
    .replace(/&/g, " y ")
    .replace(/•/g, " ")
    .replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyEs(n, "libra", "libras", true)} `)
    .replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyEs(n, "euro", "euros", false)} `)
    .replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyEs(n, "dólar", "dólares", false)} `)
    .replace(/£/g, " libras ")
    .replace(/€/g, " euros ")
    .replace(/\$/g, " dólares ")
    .replace(/√/g, " raíz cuadrada de ")
    .replace(/=/g, " igual a ")
    .replace(/\+/g, " más ")
    .replace(/\^/g, " elevado a ")
    .replace(/∞/g, " infinito ")
    .replace(/∈/g, " pertenece a ")
    .replace(/∠/g, " ángulo ")
    .replace(/△/g, " triángulo ")
    .replace(/⊥/g, " perpendicular ")
    .replace(/∥/g, " paralelo ")
    .replace(/⇒/g, " implica ")
    .replace(/⇔/g, " si y solo si ")
    .replace(/∴/g, " por tanto ")
    .replace(/∵/g, " porque ")
    .replace(/½/g, " un medio ")
    .replace(/¼/g, " un cuarto ")
    .replace(/¾/g, " tres cuartos ")
    .replace(/[|_]/g, " ");
  out = out.replace(/(\w)-(\d)/g, "$1 $2");
  return out
    .replace(/[ \t]+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\.{2,}/g, ".")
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
