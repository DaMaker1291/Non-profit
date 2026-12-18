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


const ELEMENT_WORDS_FR: Readonly<Record<string, string>> = {
  H: "hache", He: "hélium", Li: "lithium", Be: "béryllium", B: "bé", C: "cé", N: "ène", O: "o",
  F: "effe", Ne: "néon", Na: "sodium", Mg: "magnésium", Al: "aluminium", Si: "silicium",
  P: "pé", S: "esse", Cl: "chlore", Ar: "argon", K: "ka", Ca: "calcium", Fe: "fer",
  Cu: "cuivre", Zn: "zinc", Ag: "argent", Ba: "baryum", Pb: "plomb", I: "i",
  Br: "brome", Mn: "manganèse", Ni: "nickel", Cr: "chrome", Co: "cobalt",
  Sn: "étain", Au: "or", Hg: "mercure", Pt: "platine", U: "uranium", Ra: "radium",
  Ti: "titane", Sr: "strontium", Cs: "césium", Rb: "rubidium", Kr: "krypton",
  Xe: "xénon", Rn: "radon", As: "arsenic", Se: "sélénium", Sb: "antimoine",
  Bi: "bismuth", Cd: "cadmium", Mo: "molybdène", W: "tungstène", Zr: "zirconium",
};

function readFormulaFr(token: string): string | null {
  if (!/^[A-Z]/.test(token)) return null;
  let rest = token;
  const parts: string[] = [];
  let elements = 0;
  let multiLetter = 0;
  let counted = 0;
  while (rest.length > 0) {
    const symbol = /^[A-Z][a-z]?/.exec(rest)?.[0];
    if (!symbol || !(symbol in ELEMENT_WORDS_FR)) return null;
    rest = rest.slice(symbol.length);
    const digits = /^\d+/.exec(rest)?.[0] ?? "";
    if (digits) {
      rest = rest.slice(digits.length);
      counted += 1;
    }
    const count = digits ? Number(digits) : 1;
    if (symbol.length > 1) multiLetter += 1;
    parts.push(ELEMENT_WORDS_FR[symbol] + (count !== 1 ? ` ${count}` : ""));
    elements += 1;
  }
  if (elements === 0) return null;
  if (elements === 1) return counted > 0 ? parts[0] : null;
  if (counted === 0 && multiLetter === 0) return null;
  return parts.join(" ");
}

function replaceFormulaTokensFr(text: string): string {
  return text.replace(/[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g, (token) => {
    const read = readFormulaFr(token);
    return read === null ? token : ` ${read} `;
  });
}

const FORMULA_NAMES_FR: Readonly<Record<string, { name: string; de: string; count: string }>> = {
  "H₂O₂": { name: "peroxyde d'hydrogène", de: "de peroxyde d'hydrogène", count: "de peroxyde d'hydrogène" },
  "H₂O": { name: "eau", de: "d'eau", count: "d'eau" },
  "CO₂": { name: "dioxyde de carbone", de: "de dioxyde de carbone", count: "de dioxyde de carbone" },
  "O₂": { name: "dioxygène", de: "de dioxygène", count: "de dioxygène" },
  "H₂": { name: "dihydrogène", de: "de dihydrogène", count: "de dihydrogène" },
  "N₂": { name: "diazote", de: "de diazote", count: "de diazote" },
  "CH₄": { name: "méthane", de: "de méthane", count: "de méthane" },
  "C₃H₈": { name: "propane", de: "de propane", count: "de propane" },
  "C₆H₁₂O₆": { name: "glucose", de: "de glucose", count: "de glucose" },
  "HCl": { name: "chlorure d'hydrogène", de: "de chlorure d'hydrogène", count: "de chlorure d'hydrogène" },
  "NH₃": { name: "ammoniac", de: "d'ammoniac", count: "d'ammoniac" },
  "Cl₂": { name: "dichlore", de: "de dichlore", count: "de dichlore" },
  "NaOH": { name: "hydroxyde de sodium", de: "d'hydroxyde de sodium", count: "d'hydroxyde de sodium" },
  "CaCO₃": { name: "carbonate de calcium", de: "de carbonate de calcium", count: "de carbonate de calcium" },
  "CuSO₄": { name: "sulfate de cuivre", de: "de sulfate de cuivre", count: "de sulfate de cuivre" },
};

const FORMULA_PATTERN_FR = "H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄";

/** A counted formula is a count of molecules: "2 O₂" is "deux molécules de
 *  dioxygène", not "deux dioxygène". The count may be a digit or a French word. */
function countedFormulaFr(text: string): string {
  const pattern = new RegExp(
    `(^|[^A-Za-zÀ-ÿ0-9])((?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|\\d+)\\s*)(${FORMULA_PATTERN_FR})(?![₀-₉A-Za-z])`,
    "gi",
  );
  return text.replace(pattern, (match, lead: string, countRaw: string, formula: string) => {
    const entry = FORMULA_NAMES_FR[formula];
    if (!entry) return match;
    const count = countRaw.trim();
    const isOne = count === "1" || count === "un" || count === "une";
    return `${lead}${isOne ? "une molécule" : `${count} molécules`} ${entry.count}`;
  });
}

const unitFr = (count: string, singular: string, plural: string): string =>
  Number(count) === 1 ? `un ${singular}` : `${count} ${plural}`;

const currencyFr = (count: string, singular: string, plural: string): string =>
  Number(count.replace(",", ".")) === 1 ? `un ${singular}` : `${count} ${plural}`;

/** French spoken form for the French audio renderer and the device voice.
 *  It reads symbols, charges, formulae and units as French words, while
 *  leaving digits and fractions for the renderer's number-to-words pass. */
export function spokenTextFr(text: string): string {
  if (!text) return "";
  let out = stripUnspoken(text);
  out = out
    .replace(
      /La notation montre que CH₄ \+ 2O₂ → CO₂ \+ 2H₂O conserve un carbone, quatre hydrogènes et quatre oxygènes de chaque côté\./g,
      "La notation montre que la réaction entre une molécule de méthane et deux molécules de dioxygène, qui donne une molécule de dioxyde de carbone et deux molécules d'eau, conserve un carbone, quatre hydrogènes et quatre oxygènes de chaque côté.",
    )
    .replace(
      /La notation montre que C₃H₈ \+ 5O₂ → 3CO₂ \+ 4H₂O équilibre trois carbones, huit hydrogènes et dix oxygènes\./g,
      "La notation montre que la réaction entre une molécule de propane et cinq molécules de dioxygène, qui donne trois molécules de dioxyde de carbone et quatre molécules d'eau, équilibre trois carbones, huit hydrogènes et dix oxygènes.",
    )
    .replace(
      /La notation montre que C₃H₈ \+ 5O₂ → 3CO₂ \+ 4H₂O brûle le propane avec le rapport 1 : 5 : 3 : 4\./g,
      "La notation montre que la combustion d'une molécule de propane avec cinq molécules de dioxygène donne trois molécules de dioxyde de carbone et quatre molécules d'eau, dans le rapport un pour cinq pour trois pour quatre.",
    )
    .replace(
      /La notation montre que H₂ \+ Cl₂ → 2HCl forme deux molécules de chlorure d'hydrogène en conservant deux atomes de chaque élément\./g,
      "La notation montre que la réaction entre une molécule de dihydrogène et une molécule de dichlore, qui donne deux molécules de chlorure d'hydrogène, conserve deux atomes de chaque élément.",
    )
    .replace(
      /La notation montre que 6CO₂ \+ 6H₂O → C₆H₁₂O₆ \+ 6O₂ transforme six molécules de dioxyde de carbone et six d'eau en glucose et six de dioxygène avec la lumière\./g,
      "La notation montre que six molécules de dioxyde de carbone et six molécules d'eau donnent une molécule de glucose et six molécules de dioxygène grâce à la lumière.",
    )
    .replace(
      /Prenons 2H₂ \+ O₂ → 2H₂O\./g,
      "Prenons deux molécules de dihydrogène et une molécule de dioxygène : elles donnent deux molécules d'eau.",
    )
    .replace(
      /CH₄ \+ 2O₂ → CO₂ \+ 2H₂O \(équilibré avec des coefficients\)/g,
      "une molécule de méthane plus deux molécules de dioxygène donnent une molécule de dioxyde de carbone plus deux molécules d'eau, équilibré avec des coefficients",
    )
    .replace(/2H₂\s*\+\s*O₂\s*→\s*2H₂O/g, " deux molécules de dihydrogène plus une molécule de dioxygène donnent deux molécules d'eau ")
    .replace(/CH₄\s*\+\s*2O₂\s*→\s*CO₂\s*\+\s*2H₂O/g, " une molécule de méthane plus deux molécules de dioxygène donnent une molécule de dioxyde de carbone plus deux molécules d'eau ")
    .replace(/C₃H₈\s*\+\s*5O₂\s*→\s*3CO₂\s*\+\s*4H₂O/g, " une molécule de propane plus cinq molécules de dioxygène donnent trois molécules de dioxyde de carbone plus quatre molécules d'eau ")
    .replace(/6CO₂\s*\+\s*6H₂O\s*→\s*C₆H₁₂O₆\s*\+\s*6O₂/g, " six molécules de dioxyde de carbone plus six molécules d'eau donnent une molécule de glucose plus six molécules de dioxygène ")
    .replace(/H₂\s*\+\s*Cl₂\s*→\s*2HCl/g, " une molécule de dihydrogène plus une molécule de dichlore donnent deux molécules de chlorure d'hydrogène ");
  // A formula already named in words is not read twice, and a counted formula
  // is a count of molecules rather than a bare number and a name.
  out = out.replace(
    /\b(peroxyde d'hydrogène|dioxyde de carbone|chlorure d'hydrogène|hydroxyde de sodium|carbonate de calcium|sulfate de cuivre|dioxygène|dihydrogène|diazote|méthane|propane|glucose|ammoniac|dichlore|eau)\s*\((?:H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)\)/gi,
    "$1",
  );
  out = out.replace(
    /\b(propane|méthane|glucose|eau|dioxygène|dihydrogène|diazote|dioxyde de carbone|peroxyde d'hydrogène|ammoniac|dichlore|chlorure d'hydrogène|hydroxyde de sodium)\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![A-Za-z0-9₀-₉])/gi,
    "$1",
  );
  out = countedFormulaFr(out);
  out = out.replace(/\bde\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![A-Za-z0-9₀-₉])/g, (_m, formula: string) => {
    const entry = FORMULA_NAMES_FR[formula];
    return entry ? ` ${entry.de} ` : ` ${formula} `;
  });
  out = out.replace(/H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄/g, (formula) => ` ${FORMULA_NAMES_FR[formula]?.name ?? formula} `);
  // Named equations and symbols.
  out = out
    .replace(/n\s*=\s*m\s*÷\s*M/g, " n égale m divisé par M ")
    .replace(/m\s*=\s*n\s*×\s*M/g, " m égale n fois M ")
    .replace(/n\s*=\s*c\s*×\s*V/g, " n égale c fois V ")
    .replace(/c\s*=\s*n\s*÷\s*V/g, " c égale n divisé par V ")
    .replace(/V\s*=\s*I\s*×?\s*R/g, " V égale I fois R ")
    .replace(/R\s*=\s*V\s*÷\s*I/g, " R égale V divisé par I ")
    .replace(/I\s*=\s*V\s*÷\s*R/g, " I égale V divisé par R ")
    .replace(/q\s*=\s*m\s*×\s*c\s*×\s*ΔT/g, " q égale m fois c fois delta T ")
    .replace(/Mᵣ/g, " ème erre ")
    .replace(/(^|[^A-Za-zÀ-ÿ])Mr(?=$|[^A-Za-zÀ-ÿ])/g, "$1 ème erre ")
    .replace(/ΔH/g, " delta hache ")
    .replace(/ΔT/g, " delta té ")
    .replace(/pH/g, " pé hache ");
  // Units and symbols before the general symbol pass.
  out = out
    .replace(/kJ\s*mol⁻¹/g, " kilojoules par mole ")
    .replace(/kJ\s*\/\s*mol/g, " kilojoules par mole ")
    .replace(/g\s*mol⁻¹/g, " grammes par mole ")
    .replace(/g\s*\/\s*mol/g, " grammes par mole ")
    .replace(/mol\s*dm⁻³/g, " moles par décimètre cube ")
    .replace(/mol\s*\/\s*dm³/g, " moles par décimètre cube ")
    .replace(/mol\s*\/\s*L/g, " moles par litre ")
    .replace(/J\s*\/\s*\(\s*g\s*°C\s*\)/g, " joules par gramme et degré Celsius ")
    .replace(/J\s*\/\s*g\s*°C/g, " joules par gramme et degré Celsius ")
    .replace(/(\d+)\s*°C/g, (_m, n: string) => ` ${unitFr(n, "degré Celsius", "degrés Celsius")} `)
    .replace(/(\d+)\s*°F/g, (_m, n: string) => ` ${unitFr(n, "degré Fahrenheit", "degrés Fahrenheit")} `)
    .replace(/°C/g, " degrés Celsius ")
    .replace(/°F/g, " degrés Fahrenheit ")
    .replace(/(\d+)\s*cm³/g, (_m, n: string) => ` ${unitFr(n, "centimètre cube", "centimètres cubes")} `)
    .replace(/(\d+)\s*dm³/g, (_m, n: string) => ` ${unitFr(n, "décimètre cube", "décimètres cubes")} `)
    .replace(/(\d+)\s*m³/g, (_m, n: string) => ` ${unitFr(n, "mètre cube", "mètres cubes")} `)
    .replace(/(\d+)\s*cm²/g, (_m, n: string) => ` ${unitFr(n, "centimètre carré", "centimètres carrés")} `)
    .replace(/(\d+)\s*m²/g, (_m, n: string) => ` ${unitFr(n, "mètre carré", "mètres carrés")} `)
    .replace(/(\d+)\s*kJ(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "kilojoule", "kilojoules")} `)
    .replace(/(\d+)\s*J(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "joule", "joules")} `)
    .replace(/(\d+)\s*kg(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "kilogramme", "kilogrammes")} `)
    .replace(/(\d+)\s*g(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "gramme", "grammes")} `)
    .replace(/(\d+)\s*mol(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => (Number(n) === 1 ? " une mole " : ` ${n} moles `))
    .replace(/(\d+)\s*cm(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "centimètre", "centimètres")} `)
    .replace(/(\d+)\s*mm(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "millimètre", "millimètres")} `)
    .replace(/(\d+)\s*m(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "mètre", "mètres")} `)
    .replace(/(\d+)\s*L(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "litre", "litres")} `)
    .replace(/(\d+)\s*Ω/g, (_m, n: string) => ` ${unitFr(n, "ohm", "ohms")} `)
    .replace(/(\d+)\s*V(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "volt", "volts")} `)
    .replace(/(\d+)\s*A(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitFr(n, "ampère", "ampères")} `)
    .replace(/\bdm³(?![A-Za-zÀ-ÿ0-9])/g, " décimètres cubes ")
    .replace(/\bcm³(?![A-Za-zÀ-ÿ0-9])/g, " centimètres cubes ")
    .replace(/\bm³(?![A-Za-zÀ-ÿ0-9])/g, " mètres cubes ")
    .replace(/\bcm²(?![A-Za-zÀ-ÿ0-9])/g, " centimètres carrés ")
    .replace(/\bm²(?![A-Za-zÀ-ÿ0-9])/g, " mètres carrés ");
  // Charges, subscripts and superscripts.
  out = out.replace(/([a-zA-Z0-9)\]])\s*⁻\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_match, base: string, run: string) => `${base} puissance moins ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/(^|[^A-Za-zÀ-ÿ])(\d+)\s*e\s*[⁻−]/g, (_match, lead: string, count: string) => `${lead}${Number(count) === 1 ? "un électron" : `${count} électrons`}`);
  out = out.replace(/(^|[^A-Za-zÀ-ÿ])e\s*[⁻−]/g, "$1un électron");
  out = out.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*([⁺⁻])/g, (_match, digits: string, sign: string) => ` ${digits} ${sign === "⁺" ? "plus" : "moins"} `);
  out = out.replace(/⁺/g, " plus ").replace(/⁻/g, " moins ");
  out = out.replace(/(\d)([₀-₉])/g, (_match, before: string, d: string) => `${before} ${SUBSCRIPTS[d] ?? d}`);
  out = out.replace(/([₀-₉])(?=[a-zà-ÿ])/g, (d) => ` ${SUBSCRIPTS[d] ?? d} `);
  out = out.replace(/[₀-₉]/g, (d) => SUBSCRIPTS[d] ?? d);
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]{2,})/g, (_match, base: string, run: string) => `${base} puissance ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/([a-zA-Z0-9)\]])\s*²/g, "$1 au carré");
  out = out.replace(/([a-zA-Z0-9)\]])\s*³/g, "$1 au cube");
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (_match, base: string, run: string) => `${base} puissance ${SUPERSCRIPTS[run] ?? ""}`);
  out = out.replace(/ⁿ/g, " puissance n ").replace(/ᵐ/g, " puissance m ");
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => ` puissance ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")} `);
  out = replaceFormulaTokensFr(out);
  out = out
    .replace(/→/g, " donne ")
    .replace(/⇌/g, " est en équilibre avec ")
    .replace(/−/g, " moins ")
    .replace(/(\d)\s*–\s*(\d)/g, "$1 à $2")
    .replace(/[–—]/g, " ")
    .replace(/±/g, " plus ou moins ")
    .replace(/×/g, " fois ")
    .replace(/·/g, " fois ")
    .replace(/÷/g, " divisé par ")
    .replace(/≈/g, " environ ")
    .replace(/</g, " inférieur à ")
    .replace(/>/g, " supérieur à ")
    .replace(/≤/g, " inférieur ou égal à ")
    .replace(/≥/g, " supérieur ou égal à ")
    .replace(/≠/g, " différent de ")
    .replace(/Δ/g, " delta ")
    .replace(/Σ/g, " somme de ")
    .replace(/π/g, " pi ")
    .replace(/μ/g, " micro ")
    .replace(/°/g, " degrés ")
    .replace(/%/g, " pour cent ")
    .replace(/&/g, " et ")
    .replace(/•/g, " ")
    .replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyFr(n, "livre", "livres")} `)
    .replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyFr(n, "euro", "euros")} `)
    .replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyFr(n, "dollar", "dollars")} `)
    .replace(/£/g, " livres ")
    .replace(/€/g, " euros ")
    .replace(/\$/g, " dollars ")
    .replace(/√/g, " racine carrée de ")
    .replace(/=/g, " égale ")
    .replace(/\+/g, " plus ")
    .replace(/\^/g, " puissance ")
    .replace(/∞/g, " infini ")
    .replace(/∈/g, " appartient à ")
    .replace(/∠/g, " angle ")
    .replace(/△/g, " triangle ")
    .replace(/⊥/g, " perpendiculaire ")
    .replace(/∥/g, " parallèle ")
    .replace(/⇒/g, " implique ")
    .replace(/⇔/g, " si et seulement si ")
    .replace(/½/g, " un demi ")
    .replace(/¼/g, " un quart ")
    .replace(/¾/g, " trois quarts ")
    .replace(/[«»"]/g, " ")
    .replace(/[|_]/g, " ");
  out = out.replace(/(\w)-(\d)/g, "$1 $2");
  return out
    .replace(/\bque une\b/g, "qu'une")
    .replace(/\bque un\b/g, "qu'un")
    .replace(/[ \t]+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
}

const ELEMENT_WORDS_PT: Readonly<Record<string, string>> = {
  H: "agá", He: "hélio", Li: "lítio", Be: "berílio", B: "bê", C: "cê", N: "ene", O: "ó",
  F: "efe", Ne: "neônio", Na: "sódio", Mg: "magnésio", Al: "alumínio", Si: "silício",
  P: "pê", S: "esse", Cl: "cloro", Ar: "argônio", K: "cá", Ca: "cálcio", Fe: "ferro",
  Cu: "cobre", Zn: "zinco", Ag: "prata", Ba: "bário", Pb: "chumbo", I: "i",
  Br: "bromo", Mn: "manganês", Ni: "níquel", Cr: "cromo", Co: "cobalto",
  Sn: "estanho", Au: "ouro", Hg: "mercúrio", Pt: "platina", U: "urânio", Ra: "rádio",
  Ti: "titânio", Sr: "estrôncio", Cs: "césio", Rb: "rubídio", Kr: "criptônio",
  Xe: "xenônio", Rn: "radônio", As: "arsênio", Se: "selênio", Sb: "antimônio",
  Bi: "bismuto", Cd: "cádmio", Mo: "molibdênio", W: "tungstênio", Zr: "zircônio",
};

function readFormulaPt(token: string): string | null {
  if (!/^[A-Z]/.test(token)) return null;
  let rest = token;
  const parts: string[] = [];
  let elements = 0;
  let multiLetter = 0;
  let counted = 0;
  while (rest.length > 0) {
    const symbol = /^[A-Z][a-z]?/.exec(rest)?.[0];
    if (!symbol || !(symbol in ELEMENT_WORDS_PT)) return null;
    rest = rest.slice(symbol.length);
    const digits = /^\d+/.exec(rest)?.[0] ?? "";
    if (digits) {
      rest = rest.slice(digits.length);
      counted += 1;
    }
    const count = digits ? Number(digits) : 1;
    if (symbol.length > 1) multiLetter += 1;
    parts.push(ELEMENT_WORDS_PT[symbol] + (count !== 1 ? ` ${count}` : ""));
    elements += 1;
  }
  if (elements === 0) return null;
  if (elements === 1) return counted > 0 ? parts[0] : null;
  if (counted === 0 && multiLetter === 0) return null;
  return parts.join(" ");
}

function replaceFormulaTokensPt(text: string): string {
  return text.replace(/[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g, (token) => {
    const read = readFormulaPt(token);
    return read === null ? token : ` ${read} `;
  });
}

const FORMULA_NAMES_PT: Readonly<Record<string, { name: string; de: string; count: string }>> = {
  "H₂O₂": { name: "peróxido de hidrogênio", de: "de peróxido de hidrogênio", count: "de peróxido de hidrogênio" },
  "H₂O": { name: "água", de: "de água", count: "de água" },
  "CO₂": { name: "dióxido de carbono", de: "de dióxido de carbono", count: "de dióxido de carbono" },
  "O₂": { name: "oxigênio", de: "de oxigênio", count: "de oxigênio" },
  "H₂": { name: "hidrogênio", de: "de hidrogênio", count: "de hidrogênio" },
  "N₂": { name: "nitrogênio", de: "de nitrogênio", count: "de nitrogênio" },
  "CH₄": { name: "metano", de: "de metano", count: "de metano" },
  "C₃H₈": { name: "propano", de: "de propano", count: "de propano" },
  "C₆H₁₂O₆": { name: "glicose", de: "de glicose", count: "de glicose" },
  "HCl": { name: "cloreto de hidrogênio", de: "de cloreto de hidrogênio", count: "de cloreto de hidrogênio" },
  "NH₃": { name: "amônia", de: "de amônia", count: "de amônia" },
  "Cl₂": { name: "cloro", de: "de cloro", count: "de cloro" },
  "NaOH": { name: "hidróxido de sódio", de: "de hidróxido de sódio", count: "de hidróxido de sódio" },
  "CaCO₃": { name: "carbonato de cálcio", de: "de carbonato de cálcio", count: "de carbonato de cálcio" },
  "CuSO₄": { name: "sulfato de cobre", de: "de sulfato de cobre", count: "de sulfato de cobre" },
};

const FORMULA_PATTERN_PT = "H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄";

/** A counted formula is a count of molecules: "2 O₂" is "duas moléculas de
 *  oxigênio", not "dois oxigênio". The count may be a digit or a word. */
function countedFormulaPt(text: string): string {
  const pattern = new RegExp(
    `(^|[^A-Za-zÀ-ÿ0-9])((?:um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|\\d+)\\s*)(${FORMULA_PATTERN_PT})(?![₀-₉A-Za-z])`,
    "gi",
  );
  return text.replace(pattern, (match, lead: string, countRaw: string, formula: string) => {
    const entry = FORMULA_NAMES_PT[formula];
    if (!entry) return match;
    const count = countRaw.trim().toLowerCase();
    if (count === "1" || count === "um" || count === "uma") return `${lead}uma molécula ${entry.count}`;
    if (count === "2" || count === "dois" || count === "duas") return `${lead}duas moléculas ${entry.count}`;
    return `${lead}${count} moléculas ${entry.count}`;
  });
}

const unitPt = (count: string, singular: string, plural: string): string =>
  Number(count) === 1 ? `um ${singular}` : `${count} ${plural}`;

const currencyPt = (count: string, singular: string, plural: string, feminine: boolean): string =>
  Number(count.replace(",", ".")) === 1 ? `${feminine ? "uma" : "um"} ${singular}` : `${count} ${plural}`;

/** Portuguese spoken form for the Portuguese audio renderer and the device voice.
 *  It reads symbols, charges, formulae and units as Brazilian Portuguese words,
 *  while leaving digits and fractions for the renderer's number-to-words pass. */
export function spokenTextPt(text: string): string {
  if (!text) return "";
  let out = stripUnspoken(text);
  out = out
    .replace(/2H₂\s*\+\s*O₂\s*→\s*2H₂O/g, " duas moléculas de hidrogênio mais uma molécula de oxigênio dão duas moléculas de água ")
    .replace(/CH₄\s*\+\s*2O₂\s*→\s*CO₂\s*\+\s*2H₂O/g, " uma molécula de metano mais duas moléculas de oxigênio dão uma molécula de dióxido de carbono mais duas moléculas de água ")
    .replace(/C₃H₈\s*\+\s*5O₂\s*→\s*3CO₂\s*\+\s*4H₂O/g, " uma molécula de propano mais cinco moléculas de oxigênio dão três moléculas de dióxido de carbono mais quatro moléculas de água ")
    .replace(/6CO₂\s*\+\s*6H₂O\s*→\s*C₆H₁₂O₆\s*\+\s*6O₂/g, " seis moléculas de dióxido de carbono mais seis moléculas de água dão uma molécula de glicose mais seis moléculas de oxigênio ")
    .replace(/H₂\s*\+\s*Cl₂\s*→\s*2HCl/g, " uma molécula de hidrogênio mais uma molécula de cloro dão duas moléculas de cloreto de hidrogênio ");
  // A formula already named in words is not read twice.
  out = out.replace(
    /\b(peróxido de hidrogênio|dióxido de carbono|cloreto de hidrogênio|hidróxido de sódio|carbonato de cálcio|sulfato de cobre|oxigênio|hidrogênio|nitrogênio|metano|propano|glicose|amônia|cloro|água)\s*\((?:H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)\)/gi,
    "$1",
  );
  out = out.replace(
    /\b(peróxido de hidrogênio|dióxido de carbono|cloreto de hidrogênio|hidróxido de sódio|carbonato de cálcio|sulfato de cobre|oxigênio|hidrogênio|nitrogênio|metano|propano|glicose|amônia|cloro|água)\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![A-Za-z0-9₀-₉])/gi,
    "$1",
  );
  out = countedFormulaPt(out);
  out = out.replace(/\bde\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![A-Za-z0-9₀-₉])/g, (_m, formula: string) => {
    const entry = FORMULA_NAMES_PT[formula];
    return entry ? ` ${entry.de} ` : ` ${formula} `;
  });
  out = out.replace(/H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄/g, (formula) => ` ${FORMULA_NAMES_PT[formula]?.name ?? formula} `);
  // Named equations, ions and chemistry symbols.
  out = out
    .replace(/n\s*=\s*m\s*÷\s*M/g, " n igual a m dividido por M ")
    .replace(/m\s*=\s*n\s*×\s*M/g, " m igual a n vezes M ")
    .replace(/n\s*=\s*c\s*×\s*V/g, " n igual a c vezes V ")
    .replace(/c\s*=\s*n\s*÷\s*V/g, " c igual a n dividido por V ")
    .replace(/V\s*=\s*I\s*×?\s*R/g, " V igual a I vezes R ")
    .replace(/R\s*=\s*V\s*÷\s*I/g, " R igual a V dividido por I ")
    .replace(/I\s*=\s*V\s*÷\s*R/g, " I igual a V dividido por R ")
    .replace(/q\s*=\s*m\s*×\s*c\s*×\s*ΔT/g, " q igual a m vezes c vezes delta T ")
    .replace(/CO₃²⁻/g, " íon carbonato ")
    .replace(/SO₄²⁻/g, " íon sulfato ")
    .replace(/OH⁻/g, " íon hidróxido ")
    .replace(/H⁺/g, " íon hidrogênio ")
    .replace(/Mg²⁺/g, " íon magnésio ")
    .replace(/Ca²⁺/g, " íon cálcio ")
    .replace(/Na⁺/g, " íon sódio ")
    .replace(/Cl⁻/g, " íon cloro ")
    .replace(/Mᵣ/g, " massa molar relativa ")
    .replace(/(^|[^A-Za-zÀ-ÿ])Mr(?=$|[^A-Za-zÀ-ÿ])/g, "$1 massa molar relativa ")
    .replace(/ΔH/g, " delta agá ")
    .replace(/ΔT/g, " delta tê ")
    .replace(/pH/g, " pê agá ");
  // Units and symbols before the general symbol pass.
  out = out
    .replace(/kJ\s*mol⁻¹/g, " quilojoules por mol ")
    .replace(/kJ\s*\/\s*mol/g, " quilojoules por mol ")
    .replace(/g\s*mol⁻¹/g, " gramas por mol ")
    .replace(/g\s*\/\s*mol/g, " gramas por mol ")
    .replace(/mol\s*dm⁻³/g, " mols por decímetro cúbico ")
    .replace(/mol\s*\/\s*dm³/g, " mols por decímetro cúbico ")
    .replace(/mol\s*\/\s*L/g, " mols por litro ")
    .replace(/J\s*\/\s*\(\s*g\s*°C\s*\)/g, " joules por grama e grau Celsius ")
    .replace(/J\s*\/\s*g\s*°C/g, " joules por grama e grau Celsius ")
    .replace(/(\d+)\s*°C/g, (_m, n: string) => ` ${unitPt(n, "grau Celsius", "graus Celsius")} `)
    .replace(/(\d+)\s*°F/g, (_m, n: string) => ` ${unitPt(n, "grau Fahrenheit", "graus Fahrenheit")} `)
    .replace(/°C/g, " graus Celsius ")
    .replace(/°F/g, " graus Fahrenheit ")
    .replace(/(\d+)\s*cm³/g, (_m, n: string) => ` ${unitPt(n, "centímetro cúbico", "centímetros cúbicos")} `)
    .replace(/(\d+)\s*dm³/g, (_m, n: string) => ` ${unitPt(n, "decímetro cúbico", "decímetros cúbicos")} `)
    .replace(/(\d+)\s*m³/g, (_m, n: string) => ` ${unitPt(n, "metro cúbico", "metros cúbicos")} `)
    .replace(/(\d+)\s*cm²/g, (_m, n: string) => ` ${unitPt(n, "centímetro quadrado", "centímetros quadrados")} `)
    .replace(/(\d+)\s*m²/g, (_m, n: string) => ` ${unitPt(n, "metro quadrado", "metros quadrados")} `)
    .replace(/(\d+)\s*kJ(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "quilojoule", "quilojoules")} `)
    .replace(/(\d+)\s*J(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "joule", "joules")} `)
    .replace(/(\d+)\s*kg(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "quilograma", "quilogramas")} `)
    .replace(/(\d+)\s*g(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "grama", "gramas")} `)
    .replace(/(\d+)\s*mol(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "mol", "mols")} `)
    .replace(/(\d+)\s*cm(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "centímetro", "centímetros")} `)
    .replace(/(\d+)\s*mm(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "milímetro", "milímetros")} `)
    .replace(/(\d+)\s*m(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "metro", "metros")} `)
    .replace(/(\d+)\s*L(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "litro", "litros")} `)
    .replace(/(\d+)\s*Ω/g, (_m, n: string) => ` ${unitPt(n, "ohm", "ohms")} `)
    .replace(/(\d+)\s*V(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "volt", "volts")} `)
    .replace(/(\d+)\s*A(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "ampère", "ampères")} `)
    .replace(/(\d+)\s*M(?![A-Za-zÀ-ÿ])/g, (_m, n: string) => ` ${unitPt(n, "molar", "molares")} `)
    .replace(/\bdm³(?![A-Za-zÀ-ÿ0-9])/g, " decímetros cúbicos ")
    .replace(/\bcm³(?![A-Za-zÀ-ÿ0-9])/g, " centímetros cúbicos ")
    .replace(/\bm³(?![A-Za-zÀ-ÿ0-9])/g, " metros cúbicos ")
    .replace(/\bcm²(?![A-Za-zÀ-ÿ0-9])/g, " centímetros quadrados ")
    .replace(/\bm²(?![A-Za-zÀ-ÿ0-9])/g, " metros quadrados ");
  // Charges, subscripts and superscripts.
  out = out.replace(/([a-zA-Z0-9)\]])\s*⁻\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_match, base: string, run: string) => `${base} elevado a menos ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/(^|[^A-Za-zÀ-ÿ])(\d+)e\s*[⁻−]/g, (_match, lead: string, count: string) => `${lead}${count} ${Number(count) === 1 ? "elétron" : "elétrons"}`);
  out = out.replace(/(^|[^A-Za-zÀ-ÿ])e⁻/g, "$1um elétron");
  out = out.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*([⁺⁻])/g, (_match, digits: string, sign: string) => ` ${digits} ${sign === "⁺" ? "positivo" : "negativo"} `);
  out = out.replace(/⁺/g, " positivo ").replace(/⁻/g, " negativo ");
  out = out.replace(/(\d)([₀-₉])/g, (_match, before: string, d: string) => `${before} ${SUBSCRIPTS[d] ?? d}`);
  out = out.replace(/([₀-₉])(?=[a-zà-ÿ])/g, (d) => ` ${SUBSCRIPTS[d] ?? d} `);
  out = out.replace(/[₀-₉]/g, (d) => SUBSCRIPTS[d] ?? d);
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]{2,})/g, (_match, base: string, run: string) => `${base} elevado a ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")}`);
  out = out.replace(/([a-zA-Z0-9)\]])\s*²/g, "$1 ao quadrado");
  out = out.replace(/([a-zA-Z0-9)\]])\s*³/g, "$1 ao cubo");
  out = out.replace(/([a-zA-Z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (_match, base: string, run: string) => `${base} elevado a ${SUPERSCRIPTS[run] ?? ""}`);
  out = out.replace(/ⁿ/g, " elevado a n ").replace(/ᵐ/g, " elevado a m ");
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => ` elevado a ${[...run].map((d) => SUPERSCRIPTS[d] ?? "").join("")} `);
  out = replaceFormulaTokensPt(out);
  out = out
    .replace(/→/g, " dá ")
    .replace(/⇌/g, " está em equilíbrio com ")
    .replace(/−/g, " menos ")
    .replace(/(\d)\s*–\s*(\d)/g, "$1 a $2")
    .replace(/[–—]/g, " ")
    .replace(/±/g, " mais ou menos ")
    .replace(/×/g, " vezes ")
    .replace(/·/g, " vezes ")
    .replace(/÷/g, " dividido por ")
    .replace(/≈/g, " aproximadamente ")
    .replace(/</g, " menor que ")
    .replace(/>/g, " maior que ")
    .replace(/≤/g, " menor ou igual a ")
    .replace(/≥/g, " maior ou igual a ")
    .replace(/≠/g, " diferente de ")
    .replace(/Δ/g, " delta ")
    .replace(/Σ/g, " soma de ")
    .replace(/π/g, " pi ")
    .replace(/μ/g, " micro ")
    .replace(/°/g, " graus ")
    .replace(/%/g, " por cento ")
    .replace(/&/g, " e ")
    .replace(/•/g, " ")
    .replace(/R\$\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyPt(n, "real", "reais", false)} `)
    .replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyPt(n, "libra", "libras", true)} `)
    .replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyPt(n, "euro", "euros", false)} `)
    .replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, n: string) => ` ${currencyPt(n, "dólar", "dólares", false)} `)
    .replace(/£/g, " libras ")
    .replace(/€/g, " euros ")
    .replace(/\$/g, " dólares ")
    .replace(/√/g, " raiz quadrada de ")
    .replace(/=/g, " igual a ")
    .replace(/\+/g, " mais ")
    .replace(/\^/g, " elevado a ")
    .replace(/∞/g, " infinito ")
    .replace(/∈/g, " pertence a ")
    .replace(/∠/g, " ângulo ")
    .replace(/△/g, " triângulo ")
    .replace(/⊥/g, " perpendicular ")
    .replace(/∥/g, " paralelo ")
    .replace(/⇒/g, " implica ")
    .replace(/⇔/g, " se e somente se ")
    .replace(/½/g, " um meio ")
    .replace(/¼/g, " um quarto ")
    .replace(/¾/g, " três quartos ")
    .replace(/[“”]/g, " ")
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

const ELEMENT_WORDS_SW: Readonly<Record<string, string>> = {
  H: "H", He: "heli", Li: "lithi", Be: "berili", B: "B", C: "C", N: "N", O: "O",
  F: "F", Ne: "neoni", Na: "sodiamu", Mg: "magnesiamu", Al: "alumini", Si: "silikoni",
  P: "P", S: "S", Cl: "klorini", Ar: "arugoni", K: "K", Ca: "kalisi", Fe: "chuma",
  Cu: "kupri", Zn: "zinki", Ag: "fedha", Ba: "bariamu", Pb: "plamu", I: "I",
  Br: "bromini", Mn: "manganisi", Ni: "nikeli", Cr: "kromi", Co: "kobalti",
  Sn: "stani", Au: "dhahabu", Hg: "paa", Pt: "platini", U: "urani", Ra: "radi",
  Ti: "titani", Sr: "stronti", Cs: "sesi", Rb: "rubidi", Kr: "kriptoni",
  Xe: "zenoni", Rn: "radoni", As: "aseni", Se: "seleni", Sb: "antimoni",
  Bi: "bismuthi", Cd: "kadmiumu", Mo: "molibdeni", W: "tungsten", Zr: "zirkoni",
};

function readFormulaSw(token: string): string | null {
  if (!/^[A-Z]/.test(token)) return null;
  let rest = token;
  const parts: string[] = [];
  let elements = 0;
  let multiLetter = 0;
  let counted = 0;
  while (rest.length > 0) {
    const symbol = /^[A-Z][a-z]?/.exec(rest)?.[0];
    if (!symbol || !(symbol in ELEMENT_WORDS_SW)) return null;
    rest = rest.slice(symbol.length);
    const digits = /^\d+/.exec(rest)?.[0] ?? "";
    if (digits) {
      rest = rest.slice(digits.length);
      counted += 1;
    }
    const count = digits ? Number(digits) : 1;
    if (symbol.length > 1) multiLetter += 1;
    parts.push(ELEMENT_WORDS_SW[symbol] + (count !== 1 ? ` ${count}` : ""));
    elements += 1;
  }
  if (elements === 0) return null;
  if (elements === 1) return counted > 0 ? parts[0] : null;
  if (counted === 0 && multiLetter === 0) return null;
  return parts.join(" ");
}

function replaceFormulaTokensSw(text: string): string {
  return text.replace(/[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g, (token) => {
    const read = readFormulaSw(token);
    return read === null ? token : ` ${read} `;
  });
}

const FORMULA_NAMES_SW: Readonly<Record<string, string>> = {
  "H₂O₂": "hidrojeni peroksidi",
  "H₂O": "maji",
  "CO₂": "kaboni dioksidi",
  "O₂": "oksijeni",
  "H₂": "hidrojeni",
  "N₂": "nitrojeni",
  "CH₄": "methani",
  "C₃H₈": "propani",
  "C₆H₁₂O₆": "glukosi",
  "HCl": "hidrojeni kloridi",
  "NH₃": "amonia",
  "Cl₂": "klorini",
  "NaOH": "sodiamu hidroksidi",
  "CaCO₃": "kalisi kabonati",
  "CuSO₄": "kupri salfeti",
};

const FORMULA_PATTERN_SW = "H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄";

function swCountIsOne(count: string): boolean {
  const c = count.trim().toLowerCase();
  return c === "1" || c === "moja";
}

/** A counted formula is a count of molecules: "2 O₂" or "O₂ mbili" is
 *  "molekuli mbili za oksijeni", never "oksijeni mbili". */
function countedFormulaSw(text: string): string {
  const lead = new RegExp(
    `(^|[^A-Za-z0-9])((?:\\d+|moja|mbili|tatu|nne|tano|sita|saba|nane|tisa|kumi)\\s*)(${FORMULA_PATTERN_SW})(?![₀-₉A-Za-z])`,
    "gi",
  );
  let out = text.replace(lead, (match, pre: string, rawCount: string, formula: string) => {
    const name = FORMULA_NAMES_SW[formula];
    if (!name) return match;
    const count = rawCount.trim();
    return swCountIsOne(count) ? `${pre}molekuli moja ya ${name}` : `${pre}molekuli ${count} za ${name}`;
  });
  const trail = new RegExp(
    `(${FORMULA_PATTERN_SW})(?![₀-₉A-Za-z])\\s+(moja|mbili|tatu|nne|tano|sita|saba|nane|tisa|kumi|\\d+)(?![A-Za-z])`,
    "g",
  );
  out = out.replace(trail, (match, formula: string, count: string) => {
    const name = FORMULA_NAMES_SW[formula];
    if (!name) return match;
    return swCountIsOne(count) ? `molekuli moja ya ${name}` : `molekuli ${count} za ${name}`;
  });
  return out;
}

const SUPERSCRIPT_DIGIT_SW = (d: string): string => SUPERSCRIPTS[d] ?? "";
const ROOTS_SW: Readonly<Record<number, string>> = {
  2: "pili", 3: "tatu", 4: "nne", 5: "tano", 6: "sita", 7: "saba", 8: "nane", 9: "tisa", 10: "kumi",
};

/** Swahili spoken form for the Swahili audio renderer and the device voice.
 *  It reads symbols, charges, formulae and units as Swahili school words,
 *  while leaving digits and fractions for the renderer's number-to-words pass. */
export function spokenTextSw(text: string): string {
  if (!text) return "";
  let out = stripUnspoken(text);
  out = out
    .replace(/2H₂\s*\+\s*O₂\s*→\s*2H₂O/g, " molekuli mbili za hidrojeni pamoja na molekuli moja ya oksijeni hutoa molekuli mbili za maji ")
    .replace(/CH₄\s*\+\s*2O₂\s*→\s*CO₂\s*\+\s*2H₂O/g, " molekuli moja ya methani pamoja na molekuli mbili za oksijeni hutoa molekuli moja ya kaboni dioksidi pamoja na molekuli mbili za maji ")
    .replace(/C₃H₈\s*\+\s*5O₂\s*→\s*3CO₂\s*\+\s*4H₂O/g, " molekuli moja ya propani pamoja na molekuli tano za oksijeni hutoa molekuli tatu za kaboni dioksidi pamoja na molekuli nne za maji ")
    .replace(/6CO₂\s*\+\s*6H₂O\s*→\s*C₆H₁₂O₆\s*\+\s*6O₂/g, " molekuli sita za kaboni dioksidi pamoja na molekuli sita za maji hutoa molekuli moja ya glukosi pamoja na molekuli sita za oksijeni ")
    .replace(/H₂\s*\+\s*Cl₂\s*→\s*2HCl/g, " molekuli moja ya hidrojeni pamoja na molekuli moja ya klorini hutoa molekuli mbili za hidrojeni kloridi ");
  // A formula already named in words is not read twice.
  out = out.replace(
    /\b(hidrojeni peroksidi|kaboni dioksidi|hidrojeni kloridi|sodiamu hidroksidi|kalisi kabonati|kupri salfeti|oksijeni|hidrojeni|nitrojeni|methani|propani|glukosi|klorini|maji|amonia)\s*[,(]?\s*(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![₀-₉A-Za-z])/gi,
    "$1",
  );
  out = countedFormulaSw(out);
  out = out.replace(
    /\b(ya|za)\s+(H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄)(?![A-Za-z0-9₀-₉])/g,
    (_m, link: string, formula: string) => {
      const name = FORMULA_NAMES_SW[formula];
      return name ? ` ${link} ${name} ` : ` ${link} ${formula} `;
    },
  );
  out = out.replace(/H₂O₂|H₂O|CO₂|O₂|H₂|N₂|CH₄|C₃H₈|C₆H₁₂O₆|HCl|NH₃|Cl₂|NaOH|CaCO₃|CuSO₄/g, (formula) => ` ${FORMULA_NAMES_SW[formula] ?? formula} `);
  // Named equations, ions and chemistry symbols.
  out = out
    .replace(/n\s*=\s*m\s*÷\s*M/g, " n sawa na m gawanya kwa M ")
    .replace(/m\s*=\s*n\s*×\s*M/g, " m sawa na n mara M ")
    .replace(/n\s*=\s*c\s*×\s*V/g, " n sawa na c mara V ")
    .replace(/c\s*=\s*n\s*÷\s*V/g, " c sawa na n gawanya kwa V ")
    .replace(/V\s*=\s*I\s*×?\s*R/g, " V sawa na I mara R ")
    .replace(/R\s*=\s*V\s*÷\s*I/g, " R sawa na V gawanya kwa I ")
    .replace(/I\s*=\s*V\s*÷\s*R/g, " I sawa na V gawanya kwa R ")
    .replace(/q\s*=\s*m\s*×\s*c\s*×\s*ΔT/g, " q sawa na m mara c mara mabadiliko ya halijoto ")
    .replace(/CO₃²⁻/g, " ioni kabonati ")
    .replace(/SO₄²⁻/g, " ioni salfeti ")
    .replace(/OH⁻/g, " ioni hidroksidi ")
    .replace(/H⁺/g, " ioni hidrojeni ")
    .replace(/Mg²⁺/g, " ioni magnesiamu ")
    .replace(/Ca²⁺/g, " ioni kalisi ")
    .replace(/Na⁺/g, " ioni sodiamu ")
    .replace(/Cl⁻/g, " ioni klorini ")
    .replace(/Mᵣ/g, " uzito wa formula kwa uwiano ")
    .replace(/(^|[^A-Za-z])Mr(?=$|[^A-Za-z])/g, "$1 uzito wa formula kwa uwiano ")
    .replace(/ΔH/g, " mabadiliko ya enthalpi ")
    .replace(/ΔT/g, " mabadiliko ya halijoto ")
    .replace(/pH/g, " p H ");
  // Units and symbols before the general symbol pass.
  const countPattern = "(\\d+(?:\\.\\d+)?)";
  const unit = (source: string, one: string, many: string) => {
    out = out.replace(new RegExp(`${countPattern}\\s*${source}(?![A-Za-z])`, "g"), (_m, n: string) =>
      Number(n) === 1 ? ` ${one} ` : ` ${many} ${n} `,
    );
  };
  out = out
    .replace(/kJ\s*mol⁻¹/g, " kilojuli kwa moli ")
    .replace(/kJ\s*\/\s*mol/g, " kilojuli kwa moli ")
    .replace(/g\s*mol⁻¹/g, " gramu kwa moli ")
    .replace(/g\s*\/\s*mol/g, " gramu kwa moli ")
    .replace(/mol\s*dm⁻³/g, " moli kwa desimita ya ujazo ")
    .replace(/mol\s*\/\s*dm³/g, " moli kwa desimita ya ujazo ")
    .replace(/mol\s*\/\s*L/g, " moli kwa lita ")
    .replace(/J\s*\/\s*\(\s*g\s*°C\s*\)/g, " juli kwa gramu na digrii Selsiasi ")
    .replace(/J\s*\/\s*g\s*°C/g, " juli kwa gramu na digrii Selsiasi ");
  unit("°C", "digrii moja Selsiasi", "digrii");
  out = out.replace(/(\d+(?:\.\d+)?)\s*\)\s*Selsiasi/g, " $1 Selsiasi");
  out = out.replace(/digrii\s+(\d+(?:\.\d+)?)\s+digrii\s+Selsiasi/g, "digrii $1 Selsiasi");
  unit("°F", "digrii moja Fahrenheiti", "digrii");
  out = out.replace(/°C/g, " digrii Selsiasi ").replace(/°F/g, " digrii Fahrenheiti ");
  unit("cm³", "sentimita moja ya ujazo", "sentimita za ujazo");
  unit("dm³", "desimita moja ya ujazo", "desimita za ujazo");
  unit("m³", "mita moja ya ujazo", "mita za ujazo");
  unit("cm²", "sentimita moja ya mraba", "sentimita za mraba");
  unit("m²", "mita moja ya mraba", "mita za mraba");
  unit("kJ", "kilojuli moja", "kilojuli");
  unit("kg", "kilo moja", "kilo");
  unit("cm", "sentimita moja", "sentimita");
  unit("mm", "milimita moja", "milimita");
  unit("mol", "moli moja", "moli");
  unit("Ω", "ohm moja", "ohm");
  unit("V", "volti moja", "volti");
  unit("A", "ampea moja", "ampea");
  unit("W", "wati moja", "wati");
  unit("J", "juli moja", "juli");
  unit("g", "gramu moja", "gramu");
  unit("L", "lita moja", "lita");
  unit("m", "mita moja", "mita");
  out = out
    .replace(/\bdm³(?![A-Za-z0-9])/g, " desimita za ujazo ")
    .replace(/\bcm³(?![A-Za-z0-9])/g, " sentimita za ujazo ")
    .replace(/\bm³(?![A-Za-z0-9])/g, " mita za ujazo ")
    .replace(/\bcm²(?![A-Za-z0-9])/g, " sentimita za mraba ")
    .replace(/\bm²(?![A-Za-z0-9])/g, " mita za mraba ");
  // Roots before the generic superscript pass.
  out = out.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*√\s*/g, (_m, sup: string) => {
    const value = Number([...sup].map((d) => SUPERSCRIPT_DIGIT_SW(d)).join(""));
    return ` mzizi wa ${ROOTS_SW[value] ?? String(value)} wa `;
  });
  out = out.replace(/ⁿ\s*√/g, " mzizi wa n wa ").replace(/√/g, " mzizi wa mraba wa ");
  // Superscript fractions and letter powers.
  out = out.replace(
    /([A-Za-z0-9)])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*⁄\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,
    (_m, base: string, a: string, b: string) =>
      `${base} kipeo cha ${[...a].map((d) => SUPERSCRIPT_DIGIT_SW(d)).join("")} juu ya ${[...b].map((d) => SUPERSCRIPT_DIGIT_SW(d)).join("")}`,
  );
  out = out.replace(
    /([A-Za-z])([ᵐⁿ])\s*⁄\s*([ᵐⁿ])/g,
    (_m, base: string, a: string, b: string) =>
      `${base} kipeo cha ${a === "ᵐ" ? "m" : "n"} juu ya ${b === "ᵐ" ? "m" : "n"}`,
  );
  out = out.replace(/ᵐ/g, " kipeo cha m ").replace(/ⁿ/g, " kipeo cha n ");
  // Charges, subscripts and superscripts.
  out = out.replace(/(^|[^A-Za-z])(\d+)\s*e\s*[⁻−]/g, (_m, lead: string, count: string) => `${lead}elektroni ${count}`);
  out = out.replace(/(^|[^A-Za-z])e\s*[⁻−]/g, "$1elektroni moja");
  out = out.replace(/([A-Za-z0-9)])\s*⁻\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base: string, run: string) => `${base} kipeo cha hasi ${[...run].map((d) => SUPERSCRIPT_DIGIT_SW(d)).join("")}`);
  out = out.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*([⁺⁻])/g, (_m, digits: string, sign: string) => ` ${digits} ${sign === "⁺" ? "chanya" : "hasi"} `);
  out = out.replace(/⁺/g, " chanya ").replace(/⁻/g, " hasi ");
  out = out.replace(/(\d)([₀-₉])/g, (_m, before: string, d: string) => `${before} ${SUBSCRIPTS[d] ?? d}`);
  out = out.replace(/([₀-₉])(?=[a-z])/g, (d) => ` ${SUBSCRIPTS[d] ?? d} `);
  out = out.replace(/[₀-₉]/g, (d) => SUBSCRIPTS[d] ?? d);
  out = out.replace(/([A-Za-z0-9)])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]{2,})/g, (_m, base: string, run: string) => `${base} kipeo cha ${[...run].map((d) => SUPERSCRIPT_DIGIT_SW(d)).join("")}`);
  out = out.replace(/([A-Za-z0-9)])\s*²/g, "$1 kipeo cha pili");
  out = out.replace(/([A-Za-z0-9)])\s*³/g, "$1 kipeo cha tatu");
  out = out.replace(/([A-Za-z0-9)])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (_m, base: string, d: string) => `${base} kipeo cha ${SUPERSCRIPT_DIGIT_SW(d)}`);
  out = replaceFormulaTokensSw(out);
  // Minus: an operator between operands is toa, a sign is hasi.
  out = out.replace(/([\dA-Za-z)])\s*−\s*(?=[\dA-Za-z(])/g, "$1 toa ");
  out = out.replace(/−/g, " hasi ");
  out = out
    .replace(/→/g, " hutoa ")
    .replace(/⇌/g, " iko katika usawa na ")
    .replace(/(\d)\s*[–—]\s*(\d)/g, "$1 hadi $2")
    .replace(/[–—]/g, " ")
    .replace(/±/g, " pamoja au toa ")
    .replace(/×/g, " mara ")
    .replace(/(\d)\s*·\s*(\d)/g, "$1 mara ")
    .replace(/·/g, ". ")
    .replace(/\bof\b/gi, " ya ")
    .replace(/÷/g, " gawanya kwa ")
    .replace(/≈/g, " takriban ")
    .replace(/</g, " ni ndogo kuliko ")
    .replace(/>/g, " ni kubwa kuliko ")
    .replace(/≤/g, " ni ndogo kuliko au sawa na ")
    .replace(/≥/g, " ni kubwa kuliko au sawa na ")
    .replace(/≠/g, " si sawa na ")
    .replace(/Δ/g, " delta ")
    .replace(/Σ/g, " jumla ya ")
    .replace(/π/g, " pai ")
    .replace(/μ/g, " mikro ")
    .replace(/°/g, " digrii ")
    .replace(/%/g, " asilimia ")
    .replace(/&/g, " na ")
    .replace(/•/g, " ")
    .replace(/£\s*(\d+(?:[.,]\d+)?)/g, " pauni $1 ")
    .replace(/€\s*(\d+(?:[.,]\d+)?)/g, " euro $1 ")
    .replace(/\$\s*(\d+(?:[.,]\d+)?)/g, " dola $1 ")
    .replace(/£/g, " pauni ")
    .replace(/€/g, " euro ")
    .replace(/\$/g, " dola ")
    .replace(/=/g, " sawa na ")
    .replace(/\+/g, " pamoja na ")
    .replace(/\^/g, " kipeo cha ")
    .replace(/∞/g, " isiyo na kikomo ")
    .replace(/∈/g, " iko ndani ya ")
    .replace(/∠/g, " pembe ")
    .replace(/△/g, " pembetatu ")
    .replace(/⊥/g, " pembeni ")
    .replace(/∥/g, " sambamba ")
    .replace(/⇒/g, " inaashiria ")
    .replace(/⇔/g, " ikimaanisha ")
    .replace(/½/g, " nusu ")
    .replace(/¼/g, " robo ")
    .replace(/¾/g, " robo tatu ")
    .replace(/[“”«»"]/g, " ")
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

// ── Arabic spoken form ──────────────────────────────────────────────────────
// Arabic prose uses Western digits and maths symbols. The voice must say the
// Arabic words for every number, unit, formula and Latin variable, so this
// pass writes them out before the audio is rendered. Symbols and English
// letters never survive into the voice.
const AR_UNITS = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
const AR_TEENS = [
  "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر",
  "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر",
];
const AR_TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const AR_HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

function arUnder100(n: number): string {
  if (n < 10) return AR_UNITS[n];
  if (n < 20) return AR_TEENS[n - 10];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u === 0 ? AR_TENS[t] : `${AR_UNITS[u]} و${AR_TENS[t]}`;
}

function arUnder1000(n: number): string {
  if (n < 100) return arUnder100(n);
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return rest ? `${AR_HUNDREDS[h]} و${arUnder100(rest)}` : AR_HUNDREDS[h];
}

function arJoin(a: string, b: string): string {
  if (!a) return b;
  if (!b) return a;
  return `${a} و${b}`;
}

function arThousands(t: number): string {
  if (t === 1) return "ألف";
  if (t === 2) return "ألفان";
  if (t <= 10) return `${AR_UNITS[t]} آلاف`;
  return `${arIntegerWords(t)} ألف`;
}

function arMillions(m: number): string {
  if (m === 1) return "مليون";
  if (m === 2) return "مليونان";
  if (m <= 10) return `${AR_UNITS[m]} ملايين`;
  return `${arIntegerWords(m)} مليون`;
}

function arIntegerWords(value: number): string {
  const n = Math.floor(Number(value) || 0);
  if (n === 0) return "صفر";
  if (n < 0) return `سالب ${arIntegerWords(-n)}`;
  if (n < 1000) return arUnder1000(n);
  if (n < 1_000_000) {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    return arJoin(arThousands(thousands), rest ? arUnder1000(rest) : "");
  }
  if (n < 1_000_000_000) {
    const millions = Math.floor(n / 1_000_000);
    const rest = n % 1_000_000;
    return arJoin(arMillions(millions), rest ? arIntegerWords(rest) : "");
  }
  return String(n);
}

function arNumberWords(value: string): string {
  if (!value.includes(".")) return arIntegerWords(Number(value));
  const [whole, frac] = value.split(".");
  const fracWords = [...frac].map((d) => AR_UNITS[Number(d)] ?? "صفر").join(" ");
  return `${arIntegerWords(Number(whole || "0"))} فاصلة ${fracWords}`;
}

const AR_FORMULAS: readonly (readonly [string, string])[] = [
  ["H₂O₂", "فوق أكسيد الهيدروجين"],
  ["H₂SO₄", "حمض الكبريتيك"],
  ["CaCO₃", "كربونات الكالسيوم"],
  ["CuSO₄", "كبريتات النحاس"],
  ["C₆H₁₂O₆", "غلوكوز"],
  ["C₃H₈", "بروبان"],
  ["NaOH", "هيدروكسيد الصوديوم"],
  ["H₂O", "ماء"],
  ["CO₂", "ثاني أكسيد الكربون"],
  ["O₂", "أكسجين"],
  ["H₂", "هيدروجين"],
  ["N₂", "نيتروجين"],
  ["CH₄", "ميثان"],
  ["HCl", "حمض الهيدروكلوريك"],
  ["NH₃", "أمونيا"],
  ["Cl₂", "كلور"],
];

const AR_LATIN_LETTERS: Readonly<Record<string, string>> = {
  a: "إيه", b: "بي", c: "سي", d: "دي", e: "إي", f: "إف", g: "جي", h: "إتش",
  i: "آي", j: "جاي", k: "كاي", l: "إل", m: "إم", n: "إن", o: "أو", p: "بي",
  q: "كيو", r: "آر", s: "إس", t: "تي", u: "يو", v: "في", w: "دبليو", x: "إكس",
  y: "واي", z: "زد",
};

export function spokenTextAr(text: string): string {
  let s = String(text ?? "");
  s = s.replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e\u061c]/g, "");
  s = s.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  s = s.replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  s = s.replace(/[\u066b]/g, ".").replace(/[\u066c]/g, "").replace(/[\u066a]/g, "%");
  for (const [formula, name] of AR_FORMULAS) s = s.split(formula).join(` ${name} `);
  s = s.replace(/°C/g, " درجة مئوية ");
  s = s.replace(/dm³/g, " ديسيمتر مكعب ").replace(/cm³/g, " سنتيمتر مكعب ");
  s = s.replace(/dm²/g, " ديسيمتر مربع ").replace(/cm²/g, " سنتيمتر مربع ");
  s = s.replace(/m\/s²/g, " متر لكل ثانية مربعة ").replace(/m\/s/g, " متر لكل ثانية ");
  s = s.replace(/\bkJ\b/g, " كيلو جول ").replace(/\bkg\b/g, " كيلوغرام ");
  s = s.replace(/\bcm\b/g, " سنتيمتر ").replace(/\bdm\b/g, " ديسيمتر ");
  s = s.replace(/\bmm\b/g, " مليمتر ").replace(/\bkm\b/g, " كيلومتر ");
  s = s.replace(/\bmol\b/g, " مول ").replace(/\bHz\b/g, " هرتز ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*V\b/g, "$1 فولت ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*A\b/g, "$1 أمبير ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*Ω/g, "$1 أوم ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*J\b/g, "$1 جول ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*N\b/g, "$1 نيوتن ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*S\b/g, "$1 ثانية ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*L\b/g, "$1 لتر ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*g\b/g, "$1 غرام ");
  const SUP: Readonly<Record<string, string>> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB: Readonly<Record<string, string>> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/([A-Za-z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base: string, run: string) => {
    const digits = [...run].map((c) => SUP[c] ?? "").join("");
    return `${base} أس ${digits} `;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP[c] ?? "");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUB[c] ?? "");
  s = s.replace(/ₐ/g, "");
  s = s.replace(/⁄/g, "/");
  s = s.replace(/√/g, " جذر ");
  s = s.replace(/[×·⋅*]/g, " ضرب ");
  s = s.replace(/÷/g, " قسمة على ");
  s = s.replace(/[−–—]/g, " ناقص ");
  s = s.replace(/-/g, " ناقص ");
  s = s.replace(/\+/g, " زائد ");
  s = s.replace(/±/g, " زائد أو ناقص ");
  s = s.replace(/=/g, " يساوي ");
  s = s.replace(/≈/g, " تقريبًا يساوي ");
  s = s.replace(/≠/g, " لا يساوي ");
  s = s.replace(/≤/g, " أصغر من أو يساوي ");
  s = s.replace(/≥/g, " أكبر من أو يساوي ");
  s = s.replace(/</g, " أصغر من ");
  s = s.replace(/>/g, " أكبر من ");
  s = s.replace(/[→⇒]/g, " يعطي ");
  s = s.replace(/%/g, " بالمائة ");
  s = s.replace(/°/g, " درجة ");
  s = s.replace(/£/g, " جنيه ");
  s = s.replace(/\$/g, " دولار ");
  s = s.replace(/€/g, " يورو ");
  s = s.replace(/π/g, " باي ");
  s = s.replace(/∞/g, " ما لا نهاية ");
  s = s.replace(/Δ/g, " دلتا ");
  s = s.replace(/Ω/g, " أوم ");
  s = s.replace(/μ/g, " ميكرو ");
  s = s.replace(/[“”"'«»()\[\]{}]/g, " ");
  s = s.replace(/[_^]/g, " ");
  s = s.replace(/\//g, " على ");
  s = s.replace(/\b(\d{1,3})(?:,(\d{3}))+(?!\d)/g, (m) => m.replace(/,/g, ""));
  s = s.replace(/[A-Za-z]/g, (letter) => ` ${AR_LATIN_LETTERS[letter.toLowerCase()] ?? " "} `);
  s = s.replace(/\d+(?:\.\d+)?/g, (v) => ` ${arNumberWords(v)} `);
  s = s.replace(/[^\u0600-\u06FF\s.,;:?!،؛؟]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!،؛؟])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const HI_UNITS = ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ"];
const HI_UNDER100 = [
  "शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ",
  "दस", "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस",
  "बीस", "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस",
  "तीस", "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस",
  "चालीस", "इकतालीस", "बयालीस", "तैंतालीस", "चवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास",
  "पचास", "इक्यावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ",
  "साठ", "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर",
  "सत्तर", "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उन्यासी",
  "अस्सी", "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी",
  "नब्बे", "इक्यानवे", "बानवे", "तिरानवे", "चौरानवे", "पंचानवे", "छियानवे", "सत्तानवे", "अट्ठानवे", "निन्यानवे",
];

function hiUnder100(n: number): string {
  return HI_UNDER100[n] ?? "";
}

function hiUnder1000(n: number): string {
  if (n < 100) return hiUnder100(n);
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const head = h === 1 ? "एक सौ" : `${HI_UNITS[h]} सौ`;
  return rest ? `${head} ${hiUnder100(rest)}` : head;
}

function hiIntegerWords(value: number): string {
  let n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return "शून्य";
  const parts: string[] = [];
  const crore = Math.floor(n / 10_000_000);
  n %= 10_000_000;
  const lakh = Math.floor(n / 100_000);
  n %= 100_000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(`${hiIntegerWords(crore)} करोड़`);
  if (lakh) parts.push(`${hiIntegerWords(lakh)} लाख`);
  if (thousand) parts.push(`${hiIntegerWords(thousand)} हज़ार`);
  if (n) parts.push(hiUnder1000(n));
  const words = parts.join(" ");
  return Number(value) < 0 ? `ऋण ${words}` : words;
}

function hiNumberWords(value: string): string {
  const s = String(value);
  if (!s.includes(".")) return hiIntegerWords(Number(s));
  const [whole, frac] = s.split(".");
  const fracWords = [...frac].map((d) => HI_UNITS[Number(d)] ?? "शून्य").join(" ");
  return `${hiIntegerWords(Number(whole || "0"))} दशमलव ${fracWords}`;
}

const HI_FORMULAS: readonly (readonly [string, string])[] = [
  ["H₂O₂", "हाइड्रोजन परॉक्साइड"],
  ["H₂SO₄", "सल्फ्यूरिक अम्ल"],
  ["CaCO₃", "कैल्शियम कार्बोनेट"],
  ["CuSO₄", "कॉपर सल्फेट"],
  ["C₆H₁₂O₆", "ग्लूकोज़"],
  ["C₃H₈", "प्रोपेन"],
  ["NaOH", "सोडियम हाइड्रॉक्साइड"],
  ["H₂O", "पानी"],
  ["CO₂", "कार्बन डाइऑक्साइड"],
  ["O₂", "ऑक्सीजन"],
  ["H₂", "हाइड्रोजन"],
  ["N₂", "नाइट्रोजन"],
  ["CH₄", "मीथेन"],
  ["HCl", "हाइड्रोक्लोरिक अम्ल"],
  ["NH₃", "अमोनिया"],
  ["Cl₂", "क्लोरीन"],
];

const HI_LATIN_LETTERS: Readonly<Record<string, string>> = {
  a: "ए", b: "बी", c: "सी", d: "डी", e: "ई", f: "एफ", g: "जी", h: "एच",
  i: "आई", j: "जे", k: "के", l: "एल", m: "एम", n: "एन", o: "ओ", p: "पी",
  q: "क्यू", r: "आर", s: "एस", t: "टी", u: "यू", v: "वी", w: "डब्ल्यू", x: "एक्स",
  y: "वाई", z: "ज़ेड",
};

/** The sentence a Hindi voice says for an authored string. Devanagari digits are
 *  read as Western digits first, then every number, symbol, unit, formula and
 *  Latin letter becomes a spoken Hindi word; only Devanagari text and sentence
 *  punctuation survive. Pure, like the other spoken-text formatters. */
export function spokenTextHi(text: string): string {
  let s = String(text ?? "");
  s = s.replace(/[\u0966-\u096F]/g, (d) => String(d.charCodeAt(0) - 0x0966));
  s = s.replace(/\u0970/g, "%");
  for (const [formula, name] of HI_FORMULAS) s = s.split(formula).join(` ${name} `);
  s = s.replace(/°C/g, " डिग्री सेल्सियस ");
  s = s.replace(/dm³/g, " घन डेसीमीटर ").replace(/cm³/g, " घन सेंटीमीटर ");
  s = s.replace(/dm²/g, " वर्ग डेसीमीटर ").replace(/cm²/g, " वर्ग सेंटीमीटर ");
  s = s.replace(/m\/s²/g, " मीटर प्रति वर्ग सेकंड ").replace(/m\/s/g, " मीटर प्रति सेकंड ");
  s = s.replace(/\bkJ\b/g, " किलोजूल ").replace(/\bkg\b/g, " किलोग्राम ");
  s = s.replace(/\bcm\b/g, " सेंटीमीटर ").replace(/\bdm\b/g, " डेसीमीटर ");
  s = s.replace(/\bmm\b/g, " मिलीमीटर ").replace(/\bkm\b/g, " किलोमीटर ");
  s = s.replace(/\bmol\b/g, " मोल ").replace(/\bHz\b/g, " हर्ट्ज़ ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*V\b/g, "$1 वोल्ट ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*A\b/g, "$1 एम्पियर ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*Ω/g, "$1 ओम ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*J\b/g, "$1 जूल ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*N\b/g, "$1 न्यूटन ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*S\b/g, "$1 सेकंड ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*L\b/g, "$1 लीटर ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*g\b/g, "$1 ग्राम ");
  const SUP: Readonly<Record<string, string>> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB: Readonly<Record<string, string>> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/([A-Za-z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base: string, run: string) => {
    const digits = [...run].map((c) => SUP[c] ?? "").join("");
    return `${base} की घात ${hiNumberWords(digits)} `;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP[c] ?? "");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUB[c] ?? "");
  s = s.replace(/ₐ/g, "");
  s = s.replace(/⁄/g, "/");
  s = s.replace(/√/g, " वर्गमूल ");
  s = s.replace(/[×·⋅*]/g, " गुणा ");
  s = s.replace(/÷/g, " भाग ");
  s = s.replace(/[−–—]/g, " माइनस ");
  s = s.replace(/-/g, " माइनस ");
  s = s.replace(/\+/g, " जोड़ ");
  s = s.replace(/±/g, " धन या ऋण ");
  s = s.replace(/=/g, " बराबर ");
  s = s.replace(/≈/g, " लगभग बराबर ");
  s = s.replace(/≠/g, " बराबर नहीं ");
  s = s.replace(/≤/g, " छोटा या बराबर ");
  s = s.replace(/≥/g, " बड़ा या बराबर ");
  s = s.replace(/</g, " छोटा ");
  s = s.replace(/>/g, " बड़ा ");
  s = s.replace(/[→⇒]/g, " से ");
  s = s.replace(/%/g, " प्रतिशत ");
  s = s.replace(/°/g, " डिग्री ");
  s = s.replace(/£/g, " पाउंड ");
  s = s.replace(/\$/g, " डॉलर ");
  s = s.replace(/€/g, " यूरो ");
  s = s.replace(/π/g, " पाई ");
  s = s.replace(/∞/g, " अनंत ");
  s = s.replace(/Δ/g, " डेल्टा ");
  s = s.replace(/Ω/g, " ओम ");
  s = s.replace(/μ/g, " माइक्रो ");
  s = s.replace(/[“”"'«»()\[\]{}]/g, " ");
  s = s.replace(/[_^]/g, " ");
  s = s.replace(/\//g, " बटा ");
  s = s.replace(/\b(\d{1,3})(?:,(\d{3}))+(?!\d)/g, (m) => m.replace(/,/g, ""));
  s = s.replace(/[A-Za-z]/g, (letter) => ` ${HI_LATIN_LETTERS[letter.toLowerCase()] ?? " "} `);
  s = s.replace(/\d+(?:\.\d+)?/g, (v) => ` ${hiNumberWords(v)} `);
  s = s.replace(/[^\u0900-\u097F\s.,;:?!।]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!।])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const BN_UNITS = ["শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়"];
const BN_UNDER100 = [
  "শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়",
  "দশ", "এগারো", "বারো", "তেরো", "চৌদ্দ", "পনেরো", "ষোলো", "সতেরো", "আঠারো", "উনিশ",
  "বিশ", "একুশ", "বাইশ", "তেইশ", "চব্বিশ", "পঁচিশ", "ছাব্বিশ", "সাতাশ", "আটাশ", "ঊনত্রিশ",
  "ত্রিশ", "একত্রিশ", "বত্রিশ", "তেত্রিশ", "চৌত্রিশ", "পঁয়ত্রিশ", "ছত্রিশ", "সাঁইত্রিশ", "আটত্রিশ", "ঊনচল্লিশ",
  "চল্লিশ", "একচল্লিশ", "বিয়াল্লিশ", "তেতাল্লিশ", "চুয়াল্লিশ", "পঁয়তাল্লিশ", "ছেচল্লিশ", "সাতচল্লিশ", "আটচল্লিশ", "ঊনপঞ্চাশ",
  "পঞ্চাশ", "একান্ন", "বায়ান্ন", "তিপ্পান্ন", "চুয়ান্ন", "পঞ্চান্ন", "ছাপ্পান্ন", "সাতান্ন", "আটান্ন", "ঊনষাট",
  "ষাট", "একষট্টি", "বাষট্টি", "তেষট্টি", "চৌষট্টি", "পঁয়ষট্টি", "ছেষট্টি", "সাতষট্টি", "আটষট্টি", "ঊনসত্তর",
  "সত্তর", "একাত্তর", "বাহাত্তর", "তিয়াত্তর", "চুয়াত্তর", "পঁচাত্তর", "ছিয়াত্তর", "সাতাত্তর", "আটাত্তর", "ঊনআশি",
  "আশি", "একাশি", "বিরাশি", "তিরাশি", "চুরাশি", "পঁচাশি", "ছিয়াশি", "সাতাশি", "আটাশি", "ঊননব্বই",
  "নব্বই", "একানব্বই", "বিরানব্বই", "তিরানব্বই", "চুরানব্বই", "পঁচানব্বই", "ছিয়ানব্বই", "সাতানব্বই", "আটানব্বই", "নিরানব্বই",
];

function bnUnder100(n: number): string {
  return BN_UNDER100[n] ?? "";
}

function bnUnder1000(n: number): string {
  if (n < 100) return bnUnder100(n);
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const head = `${BN_UNITS[h]}শ`;
  return rest ? `${head} ${bnUnder100(rest)}` : head;
}

function bnIntegerWords(value: number): string {
  let n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return "শূন্য";
  const parts: string[] = [];
  const crore = Math.floor(n / 10_000_000);
  n %= 10_000_000;
  const lakh = Math.floor(n / 100_000);
  n %= 100_000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(`${bnIntegerWords(crore)} কোটি`);
  if (lakh) parts.push(`${bnIntegerWords(lakh)} লক্ষ`);
  if (thousand) parts.push(`${bnIntegerWords(thousand)} হাজার`);
  if (n) parts.push(bnUnder1000(n));
  const words = parts.join(" ");
  return Number(value) < 0 ? `ঋণাত্মক ${words}` : words;
}

function bnNumberWords(value: string): string {
  const s = String(value);
  if (!s.includes(".")) return bnIntegerWords(Number(s));
  const [whole, frac] = s.split(".");
  const fracWords = [...frac].map((d) => BN_UNITS[Number(d)] ?? "শূন্য").join(" ");
  return `${bnIntegerWords(Number(whole || "0"))} দশমিক ${fracWords}`;
}

const BN_FORMULAS: readonly (readonly [string, string])[] = [
  ["H₂O₂", "হাইড্রোজেন পারক্সাইড"],
  ["H₂SO₄", "সালফিউরিক অ্যাসিড"],
  ["CaCO₃", "ক্যালসিয়াম কার্বনেট"],
  ["CuSO₄", "কপার সালফেট"],
  ["C₆H₁₂O₆", "গ্লুকোজ"],
  ["C₃H₈", "প্রোপেন"],
  ["NaOH", "সোডিয়াম হাইড্রোক্সাইড"],
  ["H₂O", "পানি"],
  ["CO₂", "কার্বন ডাইঅক্সাইড"],
  ["O₂", "অক্সিজেন"],
  ["H₂", "হাইড্রোজেন"],
  ["N₂", "নাইট্রোজেন"],
  ["CH₄", "মিথেন"],
  ["HCl", "হাইড্রোক্লোরিক অ্যাসিড"],
  ["NH₃", "অ্যামোনিয়া"],
  ["Cl₂", "ক্লোরিন"],
];

const BN_LATIN_LETTERS: Readonly<Record<string, string>> = {
  a: "এ", b: "বি", c: "সি", d: "ডি", e: "ই", f: "এফ", g: "জি", h: "এইচ",
  i: "আই", j: "জে", k: "কে", l: "এল", m: "এম", n: "এন", o: "ও", p: "পি",
  q: "কিউ", r: "আর", s: "এস", t: "টি", u: "ইউ", v: "ভি", w: "ডব্লিউ", x: "এক্স",
  y: "ওয়াই", z: "জেড",
};

/** The sentence a Bengali voice says for an authored string. Bengali digits are
 *  read as Western digits first, then every number, symbol, unit, formula and
 *  Latin letter becomes a spoken Bengali word; only Bengali text and sentence
 *  punctuation survive. Pure, like the other spoken-text formatters. */
export function spokenTextBn(text: string): string {
  let s = String(text ?? "");
  s = s.replace(/[\u09E6-\u09EF]/g, (d) => String(d.charCodeAt(0) - 0x09E6));
  s = s.replace(/৳/g, " টাকা ");
  for (const [formula, name] of BN_FORMULAS) s = s.split(formula).join(` ${name} `);
  s = s.replace(/°C/g, " ডিগ্রি সেলসিয়াস ");
  s = s.replace(/dm³/g, " ঘন ডেসিমিটার ").replace(/cm³/g, " ঘন সেন্টিমিটার ");
  s = s.replace(/dm²/g, " বর্গ ডেসিমিটার ").replace(/cm²/g, " বর্গ সেন্টিমিটার ");
  s = s.replace(/m\/s²/g, " মিটার প্রতি বর্গ সেকেন্ড ").replace(/m\/s/g, " মিটার প্রতি সেকেন্ড ");
  s = s.replace(/\bkJ\b/g, " কিলোজুল ").replace(/\bkg\b/g, " কিলোগ্রাম ");
  s = s.replace(/\bcm\b/g, " সেন্টিমিটার ").replace(/\bdm\b/g, " ডেসিমিটার ");
  s = s.replace(/\bmm\b/g, " মিলিমিটার ").replace(/\bkm\b/g, " কিলোমিটার ");
  s = s.replace(/\bmol\b/g, " মোল ").replace(/\bHz\b/g, " হার্টজ ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*V\b/g, "$1 ভোল্ট ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*A\b/g, "$1 অ্যাম্পিয়ার ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*Ω/g, "$1 ওহম ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*J\b/g, "$1 জুল ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*N\b/g, "$1 নিউটন ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*S\b/g, "$1 সেকেন্ড ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*L\b/g, "$1 লিটার ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*g\b/g, "$1 গ্রাম ");
  const SUP: Readonly<Record<string, string>> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB: Readonly<Record<string, string>> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/([A-Za-z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base: string, run: string) => {
    const digits = [...run].map((c) => SUP[c] ?? "").join("");
    return `${base}-এর ঘাত ${bnNumberWords(digits)} `;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP[c] ?? "");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUB[c] ?? "");
  s = s.replace(/ₐ/g, "");
  s = s.replace(/⁄/g, "/");
  s = s.replace(/√/g, " বর্গমূল ");
  s = s.replace(/[×·⋅*]/g, " গুণ ");
  s = s.replace(/÷/g, " ভাগ ");
  // A hyphen inside a Bengali word or before a genitive suffix is a joiner,
  // not a minus sign (Bengali writes 40-এর, দশ-ভিত্তিক, চার-পাঁচ).
  s = s.replace(/(\d)\s*-\s*([\u0980-\u09FF])/g, "$1 $2");
  s = s.replace(/([\u0980-\u09FF])\s*-\s*([\u0980-\u09FF])/g, "$1 $2");
  s = s.replace(/[−–—]/g, " মাইনাস ");
  s = s.replace(/-/g, " মাইনাস ");
  s = s.replace(/\+/g, " যোগ ");
  s = s.replace(/±/g, " যোগ বা বিয়োগ ");
  s = s.replace(/=/g, " সমান ");
  s = s.replace(/≈/g, " প্রায় সমান ");
  s = s.replace(/≠/g, " সমান নয় ");
  s = s.replace(/≤/g, " ছোট বা সমান ");
  s = s.replace(/≥/g, " বড় বা সমান ");
  s = s.replace(/</g, " ছোট ");
  s = s.replace(/>/g, " বড় ");
  s = s.replace(/[→⇒]/g, " থেকে ");
  s = s.replace(/%/g, " শতকরা ");
  s = s.replace(/°/g, " ডিগ্রি ");
  s = s.replace(/£/g, " পাউন্ড ");
  s = s.replace(/\$/g, " ডলার ");
  s = s.replace(/€/g, " ইউরো ");
  s = s.replace(/π/g, " পাই ");
  s = s.replace(/∞/g, " অসীম ");
  s = s.replace(/Δ/g, " ডেল্টা ");
  s = s.replace(/Ω/g, " ওহম ");
  s = s.replace(/μ/g, " মাইক্রো ");
  s = s.replace(/[“”"'«»()\[\]{}]/g, " ");
  s = s.replace(/[_^]/g, " ");
  s = s.replace(/\//g, " বটা ");
  s = s.replace(/\b(\d{1,3})(?:,(\d{3}))+(?!\d)/g, (m) => m.replace(/,/g, ""));
  s = s.replace(/[A-Za-z]/g, (letter) => ` ${BN_LATIN_LETTERS[letter.toLowerCase()] ?? " "} `);
  s = s.replace(/\d+(?:\.\d+)?/g, (v) => ` ${bnNumberWords(v)} `);
  s = s.replace(/।/g, " ");
  s = s.replace(/[^\u0980-\u09FF\s.,;:?!]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const HA_ONES = ["sifili", "ɗaya", "biyu", "uku", "huɗu", "biyar", "shida", "bakwai", "takwas", "tara"];
const HA_TENS: Readonly<Record<number, string>> = {
  20: "ashirin", 30: "talatin", 40: "arba'in", 50: "hamsin",
  60: "sittin", 70: "saba'in", 80: "tamanin", 90: "casa'in",
};

function haUnder100(n: number): string {
  if (n < 10) return HA_ONES[n] ?? "";
  if (n < 20) return n === 10 ? "goma" : `goma sha ${HA_ONES[n - 10] ?? ""}`;
  const t = Math.floor(n / 10) * 10;
  const r = n % 10;
  return `${HA_TENS[t] ?? ""}${r ? ` da ${HA_ONES[r] ?? ""}` : ""}`;
}

function haIntegerWords(value: number): string {
  let n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return "sifili";
  const parts: string[] = [];
  if (n >= 1_000_000) {
    const m = Math.floor(n / 1_000_000);
    parts.push(`${haIntegerWords(m)} miliyan`);
    n %= 1_000_000;
  }
  if (n >= 1_000) {
    const th = Math.floor(n / 1_000);
    parts.push(th === 1 ? "dubu" : `dubu ${haIntegerWords(th)}`);
    n %= 1_000;
  }
  if (n >= 100) {
    const h = Math.floor(n / 100);
    parts.push(h === 1 ? "ɗari" : `ɗari ${HA_ONES[h] ?? ""}`);
    n %= 100;
  }
  if (n > 0) parts.push(haUnder100(n));
  const words = parts.join(" da ");
  return Number(value) < 0 ? `mara ${words}` : words;
}

function haNumberWords(value: string): string {
  const s = String(value);
  if (!s.includes(".")) return haIntegerWords(Number(s));
  const [whole, frac] = s.split(".");
  const digits = [...frac].map((d) => HA_ONES[Number(d)] ?? "sifili").join(" ");
  return `${haIntegerWords(Number(whole || "0"))} digo ${digits}`;
}

const HA_SYMBOLS: readonly (readonly [string, string])[] = [
  ["°C", " digiri celsius "], ["dm³", " kubik desimita "], ["cm³", " kubik santimita "],
  ["dm²", " murabba'in desimita "], ["cm²", " murabba'in santimita "],
  ["m/s²", " mitoci a kowane murabba'in dakika "], ["m/s", " mitoci a kowane dakika "],
  ["kJ", " kilojoule "], ["kg", " kilogiram "], ["cm", " santimita "], ["dm", " desimita "],
  ["mm", " milimita "], ["km", " kilomita "], ["mol", " mol "], ["Hz", " hertz "],
  ["×", " sau "], ["·", " sau "], ["÷", " raba "], ["/", " bisa "],
  ["+", " da "], ["=", " daidai da "], ["≈", " kusan daidai da "],
  ["≤", " ƙasa da ko daidai da "], ["≥", " sama da ko daidai da "],
  ["<", " ƙasa da "], [">", " sama da "], ["%", " kashi "],
  ["→", " zuwa "], ["←", " daga "], ["⇒", " yana nufin "], ["⇌", " daidai da "],
  ["↔", " daidai da "], ["±", " fiye ko ƙasa da "], ["√", " tushen "],
  ["π", " pi "], ["°", " digiri "], ["Δ", " canjin "], ["∞", " mara iyaka "],
  ["≠", " ba daidai ba "], ["∴", " saboda haka "], ["∵", " domin "],
  ["∈", " na cikin "], ["∪", " haɗe da "], ["∩", " da "], ["∝", " daidai gwargwado "],
  ["Σ", " jimlar "], ["λ", " lambda "], ["θ", " theta "], ["Ω", " ohm "],
  ["μ", " micro "], ["α", " alpha "], ["β", " beta "], ["½", " rabin "],
  ["¼", " rubu'in "], ["¾", " uku bisa huɗu "], ["&", " da "], ["@", " a "],
  ["−", " mara "], ["–", " mara "], ["—", " mara "], ["“", " "], ["”", " "],
  ["‘", " "], ["’", "'"],
];

/** The sentence a Hausa voice says for an authored string. Mirrors the
 *  normalisation used by scripts/render-hausa-audio.mjs for the piper model:
 *  lowercase boko, numbers as Hausa words, symbols as spoken Hausa, and only
 *  letters and sentence punctuation survive. */
export function spokenTextHa(text: string): string {
  let s = String(text ?? "").replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - (d.charCodeAt(0) >= 0x06F0 ? 0x06F0 : 0x0660)));
  s = s.normalize("NFC").toLowerCase();
  const SUP: Readonly<Record<string, string>> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB: Readonly<Record<string, string>> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, (ch) => SUP[ch] ?? " ");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUB[ch] ?? " ");
  for (const [from, to] of HA_SYMBOLS) s = s.split(from).join(to);
  s = s.replace(/([a-zɓɗƙƴ])-([a-zɓɗƙƴ])/g, "$1 $2");
  s = s.replace(/-/g, " mara ");
  s = s.replace(/\d+(?:\.\d+)?/g, (m) => ` ${haNumberWords(m)} `);
  s = s.replace(/[^a-zɓɗƙƴ\s.,?!:;']/g, " ");
  return s.replace(/\s+/g, " ").replace(/\s+([.,?!:;])/g, "$1").trim();
}

const AM_ONES = ["ዜሮ", "አንድ", "ሁለት", "ሶስት", "አራት", "አምስት", "ስድስት", "ሰባት", "ስምንት", "ዘጠኝ"];
const AM_TENS: Readonly<Record<number, string>> = {
  20: "ሃያ", 30: "ሰላሳ", 40: "አርባ", 50: "ሃምሳ",
  60: "ስልሳ", 70: "ሰባ", 80: "ሰማንያ", 90: "ዘጠና",
};

function amUnder100(n: number): string {
  if (n < 10) return AM_ONES[n] ?? "";
  if (n < 20) return n === 10 ? "አስር" : `አስር ${AM_ONES[n - 10] ?? ""}`;
  const t = Math.floor(n / 10) * 10;
  const r = n % 10;
  return `${AM_TENS[t] ?? ""}${r ? ` ${AM_ONES[r] ?? ""}` : ""}`;
}

function amIntegerWords(value: number): string {
  let n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return AM_ONES[0];
  const parts: string[] = [];
  if (n >= 1_000_000) {
    const m = Math.floor(n / 1_000_000);
    parts.push(`${amIntegerWords(m)} ሚሊዮን`);
    n %= 1_000_000;
  }
  if (n >= 1_000) {
    const th = Math.floor(n / 1_000);
    parts.push(th === 1 ? "ሺህ" : `${amUnder100(th)} ሺህ`);
    n %= 1_000;
  }
  if (n >= 100) {
    const h = Math.floor(n / 100);
    parts.push(h === 1 ? "መቶ" : `${AM_ONES[h] ?? ""} መቶ`);
    n %= 100;
  }
  if (n > 0) parts.push(amUnder100(n));
  const words = parts.join(" ");
  return Number(value) < 0 ? `አሉታዊ ${words}` : words;
}

function amNumberWords(value: string): string {
  const s = String(value);
  if (!s.includes(".")) return amIntegerWords(Number(s));
  const [whole, frac] = s.split(".");
  const digits = [...frac].map((d) => AM_ONES[Number(d)] ?? AM_ONES[0]).join(" ");
  return `${amIntegerWords(Number(whole || "0"))} ነጥብ ${digits}`;
}

const AM_LETTERS: Readonly<Record<string, string>> = {
  a: "ኤ", b: "ቢ", c: "ሲ", d: "ዲ", e: "ኢ", f: "ኤፍ", g: "ጂ", h: "ኤች",
  i: "አይ", j: "ጄ", k: "ኬ", l: "ኤል", m: "ኤም", n: "ኤን", o: "ኦ",
  p: "ፒ", q: "ኪው", r: "አር", s: "ኤስ", t: "ቲ", u: "ዩ", v: "ቪ",
  w: "ደብልዩ", x: "ኤክስ", y: "ዋይ", z: "ዜድ",
};

const AM_SPOKEN_SYMBOLS: readonly (readonly [string, string])[] = [
  ["×", " ጊዜ "], ["·", " ጊዜ "], ["÷", " ተካፈል "], ["+", " ጨምር "],
  ["=", " እኩል ነው "], ["≈", " በግምት "], ["≤", " ትንሽ ወይም እኩል "], ["≥", " ትልቅ ወይም እኩል "],
  ["≠", " እኩል አይደለም "], ["−", " ሲቀንስ "], ["–", " ሲቀንስ "], ["—", " ሲቀንስ "],
  ["±", " ጨምር ወይም ሲቀንስ "], ["→", " ወደ "], ["⇒", " ማለት "], ["↔", " እኩል "],
  ["√", " ሥር "], ["π", " ፓይ "], ["°", " ዲግሪ "], ["Δ", " ዴልታ "], ["Ω", " ኦም "],
  ["μ", " ማይክሮ "], ["%", " በመቶ "], ["½", " ግማሽ "], ["¼", " ሩብ "], ["¾", " ሶስት አራተኛ "],
  ["&", " እና "], ["<", " ትንሽ "], [">", " ትልቅ "],
];

/** Spell a formula-only line in Amharic words and letter names, for MMS-TTS.
 *  The page text is untouched; this only stops the voice reading Latin symbols
 *  and digits as noise. */
function amFormulaSpeech(text: string): string {
  let s = String(text ?? "");
  const SUP: Readonly<Record<string, string>> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB: Readonly<Record<string, string>> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (ch) => SUP[ch] ?? " ");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUB[ch] ?? " ");
  s = s.replace(/[−–—]/g, "-");
  for (const [from, to] of AM_SPOKEN_SYMBOLS) s = s.split(from).join(to);
  s = s.replace(/-/g, " ሲቀንስ ");
  s = s.replace(/\/\s*/g, " በ ");
  s = s.replace(/\b(\d{1,3})(?:,(\d{3}))+(?!\d)/g, (m) => m.replace(/,/g, ""));
  s = s.replace(/\d+(?:\.\d+)?/g, (m) => ` ${amNumberWords(m)} `);
  s = s.replace(/[A-Za-z]/g, (letter) => ` ${AM_LETTERS[letter.toLowerCase()] ?? " "} `);
  s = s.replace(/[^\u1200-\u137F\s.,;:?!]/g, " ");
  return s.replace(/\s+/g, " ").replace(/\s+([.,;:?!])/g, "$1").trim();
}

/** The sentence an Amharic voice says. Prose stays in Ethiopic script; symbols
 *  become Amharic words instead of English ones. A frame that is only a formula
 *  is spelled out in Amharic words and letter names so it never reaches the
 *  MMS-TTS model as bare Latin symbols and digits. */
export function spokenTextAm(text: string): string {
  // MMS-TTS for Amharic reads Ethiopic script best: digits, Latin variables
  // and mathematics symbols are spoken as Amharic words in every frame, not
  // only in formula-only frames, so a short formula can never become noise.
  return amFormulaSpeech(String(text ?? ""));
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
    if (char !== "." && char !== "!" && char !== "?" && char !== "؟" && char !== "।") continue;
    const next = clean[i + 1];
    if (next !== undefined && !/\s/.test(next)) continue;
    const after = clean.slice(i + 1).trimStart()[0] ?? "";
    if (after && !/[A-Z0-9([“‘"'\u0600-\u06FF\u0900-\u097F\u0980-\u09FF\u1200-\u137F\u0181\u0189\u0198\u01B4]/.test(after)) continue;
    count += 1;
  }
  return count || 1;
}
