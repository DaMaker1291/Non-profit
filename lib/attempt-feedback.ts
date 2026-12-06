// WHICH AUTHORED FEEDBACK A TYPED ATTEMPT HAS EARNED.
//
// Guided practice is not marked, but it must not lie. The first version showed
// the "correct" and "incorrect" paragraphs together after every attempt, so a
// learner who typed 999 on the place-value item was told they had named the
// column first, and a learner who typed the answer was told they had not. The
// component could not tell the two apart because it never compared anything.
//
// This module is the comparison, kept pure so the browser-free suite can pin
// its limits:
//
//   match       the typed answer is the authored answer, or the same number
//               written as a pure number or an English number word
//   mismatch    the authored answer is unmistakably a number and the typed
//               answer is a different pure number
//   unknowable  prose, a phrase, an expression, a unit, a percentage, or a
//               sentence with reasoning in it. Two differently worded correct
//               answers are common, so claiming a mismatch would mark reasoning
//               wrong. The caller must present both paragraphs as conditional
//               self-check, never as a verdict.
//
// THE UNIT RULE IS THE IMPORTANT ONE. An earlier version extracted "exactly one
// number" from any draft, so `5%`, `5 cm` and `I guessed 5` all matched the
// answer 5 and were shown only the correct coaching. A number with a different
// unit is a different answer; a number inside a guess is not an answer at all.
// Only a draft that is JUST a number (or JUST an English number word/phrase)
// can earn a numeric verdict. Everything else is conditional.
//
// The limits are deliberate. "1, 2" is a list, not the number 12. "y = 5 × 3 +
// 48 = 63" contains four numbers and is UNKNOWABLE even though 63 is in it.
// "7" against "Seven hundred, because..." is UNKNOWABLE, not wrong.

export type AttemptFeedback = "match" | "mismatch" | "unknowable";

function normalized(value: string): string {
  return value
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[.!?。！？]+$/g, "")
    .trim();
}

function numeric(value: string): number | null {
  const cleaned = value.trim().replace(/[,\u00a0\u202f]/g, "").replace(/[−–—]/g, "-");
  return /^-?\d+(?:\.\d+)?$/.test(cleaned) ? Number(cleaned) : null;
}

const WORD_NUMBERS = new Map<string, number>([
  ["zero", 0], ["one", 1], ["two", 2], ["three", 3], ["four", 4],
  ["five", 5], ["six", 6], ["seven", 7], ["eight", 8], ["nine", 9],
  ["ten", 10], ["eleven", 11], ["twelve", 12], ["thirteen", 13],
  ["fourteen", 14], ["fifteen", 15], ["sixteen", 16], ["seventeen", 17],
  ["eighteen", 18], ["nineteen", 19], ["twenty", 20], ["thirty", 30],
  ["forty", 40], ["fifty", 50], ["sixty", 60], ["seventy", 70],
  ["eighty", 80], ["ninety", 90],
]);

/** A draft that is ONLY a number: digits, or an English number word/phrase.
 *  Anything carrying a unit, a percent sign, or another word is not this. */
function pureNumber(value: string): number | null {
  const direct = numeric(value);
  if (direct !== null) return direct;

  const words = value.toLowerCase().replace(/-/g, " ").trim().split(/\s+/);
  if (words.length === 0 || words.some((word) => !/^[a-z]+$/.test(word))) return null;
  if (words.length === 1) return WORD_NUMBERS.get(words[0]) ?? null;
  if (words.length === 2) {
    const tens = WORD_NUMBERS.get(words[0]);
    const ones = WORD_NUMBERS.get(words[1]);
    if (tens !== undefined && tens >= 20 && tens % 10 === 0 && ones !== undefined && ones < 10) {
      return tens + ones;
    }
  }
  return null;
}

export function compareAttempt(draft: string, answer: string): AttemptFeedback {
  const a = normalized(answer);
  const d = normalized(draft);
  if (!a || !d) return "unknowable";
  if (a === d) return "match";

  const answerNumber = numeric(answer);
  if (answerNumber === null) return "unknowable";

  const draftNumber = pureNumber(draft);
  if (draftNumber === null) return "unknowable";

  const tolerance = Math.max(1e-9, Math.abs(answerNumber) * 1e-9);
  return Math.abs(answerNumber - draftNumber) <= tolerance ? "match" : "mismatch";
}
