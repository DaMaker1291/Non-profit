// ─────────────────────────────────────────────────────────────────────────────
// WHAT COUNTS AS RIGHT — one module, so a typed number and a picked option
// cannot be graded by two different rules.
//
// Before this existed the whole platform had exactly one answer type: an index
// into a four-item array, compared with `choiceIndex === q.answer`. That is a
// fine rule and a bad monopoly. A learner who can compute 0.75 from first
// principles was being asked to recognise it among four printed strings, which
// measures recognition of a value, never production of it — and the audit
// (§4.3) recorded the consequence: the entire brief's response-type list was
// unimplemented.
//
// The rule here is deliberately small and PURE (no I/O, no clock, no state) for
// the same reason lib/proof.ts is: this is the sentence "you were right", and it
// is the one thing that must never be computed twice by two callers that could
// disagree. The server grades with it; the static twin grades with it; a
// verification run asserts a typed answer and its equivalent option agree.
//
// THREE HONESTY RULES, each of which a plausible implementation gets wrong:
//
//   1. A TOLERANCE IS PART OF THE QUESTION, not a global constant. 3.14 must be
//      accepted against π and rejected against 3.14 exactly; only the item's
//      author knows which. `tolerance` is required on a numeric item and is
//      never invented by the grader.
//   2. AN UNPARSEABLE ENTRY IS NOT A WRONG ANSWER — it is no answer. `NaN` never
//      reaches the comparison, so "x + 3" is refused as input rather than
//      silently marked incorrect, which would record evidence about a learner's
//      mathematics for a keystroke.
//   3. THE SAME VALUE IS THE SAME ANSWER whichever way it was given. A learner
//      who types 0.75 and one who picks the option "0.75" produce the same
//      verdict and the same identity, so the ledger and the anti-repetition
//      rotation cannot treat them as different work.
// ─────────────────────────────────────────────────────────────────────────────

import type { NumericTolerance, Question } from "./types";

/** Is this item answered by typing a number? Absent `responseKind` = choice. */
export function isNumericQuestion(q: Pick<Question, "responseKind">): boolean {
  return q.responseKind === "numeric";
}

/** Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩), Extended Arabic-Indic digits (۰۱۲۳۴۵۶۷۸۹),
 *  Devanagari digits (०१२३४५६७८९), Bengali digits (০১২৩৪৫৬৭৮৯) and the Arabic
 *  decimal/thousands marks, folded to ASCII digits and marks. A learner typing
 *  ২ or २ or ٢ or 2 has given the same number; the lesson's accepted answers
 *  stay in Western digits. */
export function foldDigits(raw: string): string {
  return String(raw ?? "")
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[\u0966-\u096F]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/[\u09E6-\u09EF]/g, (d) => String(d.charCodeAt(0) - 0x09E6))
    .replace(/\u066B/g, ".")
    .replace(/\u066C/g, ",")
    .replace(/\u066A/g, "%");
}

/** Unicode minus, en dash and a few lookalikes a keyboard or a paste can
 *  produce, folded to ASCII so parsing never depends on the glyph. */
function foldSigns(s: string): string {
  return s.replace(/[\u2212\u2013\u2014\u2010\u2011\uFE63\uFF0D]/g, "-");
}

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
};

/** One plain-keyboard spelling for the notation a learner can type.
 *
 *  The marked check for "Write 0.00000082 in standard form" accepted the
 *  unicode form "8.2 × 10⁻⁷" but refused the same value typed as
 *  "8.2 × 10^-7" on an ordinary keyboard. Superscript runs are rewritten to
 *  carets BEFORE NFKC, because NFKC turns "10⁻⁷" into "10−7" and loses the
 *  exponent marker. A multiplication letter becomes `*` only between a digit
 *  and a digit or 10, so algebra such as "x² + 3x" is not read as a product.
 *  Genuinely different values stay different: "8.2 x 10^7" has exponent 7,
 *  not -7. */
export function normaliseNotation(raw: string): string {
  let s = foldDigits(String(raw ?? ""));
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (run) =>
    "^" + Array.from(run, (ch) => (ch === "⁻" ? "-" : ch === "⁺" ? "+" : SUPERSCRIPT_DIGITS[ch] ?? ch)).join(""));
  s = s.normalize("NFKC");
  s = foldSigns(s);
  s = s.replace(/[×✕✖·⋅∙∗]/g, "*");
  s = s.replace(/(\d)\s*[xX]\s*(?=10\b|\d)/g, "$1*");
  s = s.replace(/\s*\*\s*/g, "*");
  s = s.replace(/\^\(\s*([+-]?\d+)\s*\)/g, "^$1");
  s = s.replace(/\s*\^\s*([+-]?)\s*(\d+)/g, (_, sign: string, digits: string) =>
    `^${sign === "+" ? "" : sign}${digits.replace(/^0+(?=\d)/, "")}`);
  return s.replace(/[ \t\u00a0\u202f]+/g, " ").trim();
}

/**
 * Parse a learner's typed answer into a number, or null when it is not a number.
 *
 * Null is a real outcome and the caller must treat it as "not an answer", never
 * as zero: an empty box, a stray letter, two numbers in one box. Accepting
 * MORE than a bare literal is deliberate — a learner who types "1/2" for a half,
 * "1,000" for a thousand or "0.75 cm" when the unit is already shown has done
 * the mathematics and is not wrong about the keyboard.
 */
export function parseNumericInput(raw: string, unit?: string): number | null {
  if (typeof raw !== "string") return null;
  let s = normaliseNotation(raw);
  if (!s) return null;

  // A trailing unit the item already declares ("12 cm" → 12, "12m" → 12). Only
  // the declared unit is stripped, so "12 s" is not silently read as 12 metres.
  if (unit) {
    const u = normaliseNotation(unit);
    if (u) {
      const tail = new RegExp(`\\s*${escapeRe(u)}\\.?$`, "i");
      s = s.replace(tail, "");
    }
  }
  // Thousands separators: "1,000" and "1 000" are the number a learner meant.
  // Removed only BETWEEN digits, so a lone comma is still an error.
  //
  // A PLAIN SPACE IS NOT A SEPARATOR, deliberately. It is the most common way
  // to write two numbers, so treating "3 4" as 34 would silently invent an
  // answer the learner never gave. The narrow no-break space and the non-break
  // space ARE separators — they are what a locale formatter emits — and a
  // comma is, because "3,4" as a decimal is not the convention this bank uses.
  s = s.replace(/(?<=\d)[,\u00A0\u202F](?=\d)/g, "");
  s = s.replace(/^\+/, "").trim();
  if (!s) return null;

  // A simple fraction: 1/2, -3/4. Two integers, no nesting — enough for the
  // answers the bank expresses as fractions, and nothing that could hide an
  // expression the learner has not actually evaluated.
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (frac) {
    const den = Number(frac[2]);
    if (den === 0) return null;
    return Number(frac[1]) / den;
  }

  // A power of ten written on a plain keyboard: 8.2 × 10^-7, 8.2 x 10^-7,
  // 8.2*10^-7 and 8.2 × 10⁻⁷ all reach here as 8.2*10^-7. The exponent sign is
  // part of the value: 8.2*10^7 is 82,000,000, a different number.
  const sci = s.match(/^(-?\d+(?:\.\d+)?)\*10\^([+-]?\d+)$/);
  if (sci) {
    const n = Number(`${sci[1]}e${sci[2]}`);
    return Number.isFinite(n) ? n : null;
  }

  // A plain decimal or integer. Anything else (letters, operators, a second
  // number) is NOT an answer.
  if (!/^-?\d+(?:\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Is a typed value the answer, within the item's own tolerance?
 *
 * Absolute slack is checked when given; relative slack when given. An item may
 * carry both (a measurement is "±0.05 or 0.5%, whichever is larger"). With
 * neither, the comparison is exact to floating point, which is the correct
 * meaning for a count.
 */
export function gradeNumeric(given: number, answer: number, tolerance?: NumericTolerance): boolean {
  if (!Number.isFinite(given) || !Number.isFinite(answer)) return false;
  const abs = tolerance?.abs;
  const rel = tolerance?.rel;
  if (abs === undefined && rel === undefined) return given === answer;
  const diff = Math.abs(given - answer);
  const slack = Math.max(abs ?? 0, rel !== undefined ? rel * Math.abs(answer) : 0);
  return diff <= slack;
}

/** ── A FRACTION IS TWO INTEGERS, NOT A DECIMAL ─────────────────────────────
 *
 *  A learner asked for 1/3 must be able to write 1/3. Parsing it into 0.333…
 *  and comparing within a tolerance would accept 0.333 as the same answer and
 *  reject 2/6 for looking different, when 2/6 IS the same number. So a fraction
 *  answer is marked by CROSS-MULTIPLICATION: a/b = c/d exactly when ad = bc.
 *
 *  Both fields must be whole numbers. A decimal in a fraction box is refused as
 *  input rather than silently read as another fraction, the same rule that
 *  keeps "x + 3" out of the number box.
 */
export function parseFractionText(text: string): { numerator: number; denominator: number } | null {
  const m = foldSigns(foldDigits(String(text ?? ""))).trim().match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!m) return null;
  const numerator = Number(m[1]);
  const denominator = Number(m[2]);
  if (!Number.isInteger(numerator) || !Number.isInteger(denominator) || denominator === 0) return null;
  return { numerator, denominator };
}

export function parseFractionParts(numerator: string, denominator: string): { numerator: number; denominator: number } | null {
  const n = foldSigns(foldDigits(String(numerator ?? ""))).trim();
  const d = foldSigns(foldDigits(String(denominator ?? ""))).trim();
  if (!/^-?\d+$/.test(n) || !/^-?\d+$/.test(d)) return null;
  const parts = { numerator: Number(n), denominator: Number(d) };
  if (!Number.isInteger(parts.numerator) || !Number.isInteger(parts.denominator) || parts.denominator === 0) return null;
  return parts;
}

/** 1/2 and 2/4 are the same answer; an unsimplified fraction is not a mistake. */
export function gradeFraction(
  given: { numerator: number; denominator: number },
  answer: { numerator: number; denominator: number },
): boolean {
  if (!given.denominator || !answer.denominator) return false;
  return given.numerator * answer.denominator === answer.numerator * given.denominator;
}

/** ── A COORDINATE PAIR IS ORDERED ────────────────────────────────────────────
 *  (3, 5) and (5, 3) are different points, so this is never sorted the way a
 *  pair of roots is. Decimals are allowed (a point at (2.5, −1)) and compared to
 *  a hairline tolerance, because both sides are parsed from text. */
export function parsePairText(text: string): { x: number; y: number } | null {
  const m = foldSigns(foldDigits(String(text ?? ""))).trim().match(/^\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)$/);
  if (!m) return null;
  const x = Number(m[1]);
  const y = Number(m[2]);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

export function parsePairParts(xRaw: string, yRaw: string): { x: number; y: number } | null {
  const xs = foldSigns(foldDigits(String(xRaw ?? ""))).trim();
  const ys = foldSigns(foldDigits(String(yRaw ?? ""))).trim();
  if (!/^-?\d+(?:\.\d+)?$/.test(xs) || !/^-?\d+(?:\.\d+)?$/.test(ys)) return null;
  const x = Number(xs);
  const y = Number(ys);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

export function gradePair(
  given: { x: number; y: number },
  answer: { x: number; y: number },
): boolean {
  return Math.abs(given.x - answer.x) < 1e-9 && Math.abs(given.y - answer.y) < 1e-9;
}

/**
 * A number as a learner should read it: no floating-point noise, no trailing
 * zeros. `0.30000000000000004` is a bug report about our arithmetic, not an
 * answer, and `3.140` claims three decimal places of precision the item never
 * stated.
 */
export function formatNumeric(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Number.isInteger(n)) return String(n);
  // Twelve significant digits removes IEEE noise; trailing zeros are dropped.
  const s = n.toPrecision(12);
  return String(Number(s));
}

/** The display form of an answer — the item's stated form when it has one. */
export function answerDisplay(q: Question): string {
  return q.tolerance?.display ?? q.choices[q.answer] ?? "";
}

/**
 * A KEY for "are these two OPTIONS the same answer?" — or null when the text is
 * not a plain value and must not be compared by value at all.
 *
 * A four-option question whose options include the right answer twice is not a
 * hard question, it is a broken one: whichever of the two a learner picks, the
 * other is recorded as one of their mistakes. The comparison cannot be textual —
 * `45/360` and `1/8`, `11.00` and `11.0`, `2/3` and `4/6` are the same thing
 * written differently, and the string check that has always existed here cannot
 * see any of them. It cannot be numeric either: the bank asks for fractions,
 * coordinate pairs and text.
 *
 * So the rule is small and stated once, in ONE place, because three callers must
 * agree about it: the assembler (which drops a colliding distractor), the
 * question audit (`npm run verify:q`, which fails the build when a served item
 * still has two equal options) and any future authoring tool.
 *
 * The one asymmetry, and it is the whole subtlety: an UNORDERED pair of ROOTS is
 * one answer — `x = 1 and x = -2` says the same thing as `x = -2 and x = 1`,
 * because roots are a set — while a pair of bare numbers is an ORDERED tuple,
 * because `Balance: __ Fe + O₂ → __ Fe₂O₃` with the options `4 and 2` and `2 and
 * 4` is asking about 4 Fe + 2 Fe₂O₃ versus 2 Fe + 4 Fe₂O₃, which are different
 * (and only one of them balances). Sorting every pair would delete a good distractor;
 * sorting none would keep a correct option beside the key.
 *
 * Null means "not a value" (prose, a unit-bearing measurement, an expression)
 * and the caller falls back to comparing the text itself. A miss here costs a
 * missed check, never a false failure.
 */
export function optionValueKey(text: string): string | null {
  if (typeof text !== "string") return null;
  const parts = foldSigns(text).trim().split(/\s+and\s+/i);
  const parse = (raw: string): number | null => {
    let s = raw.trim().replace(/\s+only$/i, "");
    const assign = s.match(/^[A-Za-z]\s*=\s*(.+)$/);
    if (assign) s = assign[1].trim();
    const fr = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (fr) return Number(fr[2]) === 0 ? null : Number(fr[1]) / Number(fr[2]);
    return /^-?\d+(?:\.\d+)?$/.test(s) ? Number(s) : null;
  };
  const values = parts.map(parse);
  if (values.some((v) => v === null)) return null;
  const roots = parts.length > 1 && parts.every((p) => /^[A-Za-z]\s*=/.test(p.trim()));
  const rendered = values.map((v) => String(v));
  return (roots ? [...rendered].sort() : rendered).join("&");
}

/**
 * THE IDENTITY OF AN ITEM FOR ONE LEARNER: what "the same question again" means.
 *
 * The serve search (lib/questions.ts#generateQuestionNear) uses this to know
 * which items a sitting has already spent, so the prompt is the first half. The
 * second half is the ANSWER, not the option text: an item re-drawn with the
 * options in a different order is the same question and must not be served as
 * new, and a numeric item and its choice-form twin are the same question too.
 * Reading the answer through this one function is what stops two call sites
 * disagreeing about whether a re-draw counts as fresh.
 */
export function answerKey(q: Pick<Question, "prompt" | "answerValue" | "choices" | "answer">): string {
  if (typeof q.answerValue === "number") return `${q.prompt}|${formatNumeric(q.answerValue)}`;
  return `${q.prompt}|${q.choices[q.answer] ?? ""}`;
}

/**
 * Grade a picked option. A numeric item's options carry VALUES, so picking the
 * option "0.75" and typing 0.75 give the same verdict — the rule above, applied
 * in the other direction.
 */
export function gradeChoice(q: Question, choiceIndex: number): boolean {
  if (q.responseKind === "numeric" && Array.isArray(q.choiceValues)) {
    const picked = q.choiceValues[choiceIndex];
    if (typeof picked !== "number") return false;
    const truth = typeof q.answerValue === "number" ? q.answerValue : NaN;
    return gradeNumeric(picked, truth, q.tolerance);
  }
  return choiceIndex === q.answer;
}
