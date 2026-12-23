import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 16: fractions, iteration, circle geometry, bases and logic items. */
export const ASSESSMENT_FEEDBACK_16: Record<string, FeedbackPair> = {
  "algebraic-fractions:a2": [
    "Common denominator x(x − 2): 1/x + 1/(x − 2) = ((x − 2) + x) / (x(x − 2)) = (2x − 2)/(x(x − 2)), with x ≠ 0 and x ≠ 2.",
    "Use the common denominator x(x − 2) and scale each numerator: (x − 2) + x = 2x − 2. State both excluded values, x = 0 and x = 2. Adding numerators without scaling (giving 2/(x(x − 2))) or omitting the restrictions is the usual slip.",
  ],
  "iteration:a1": [
    "Substitute x₀ = 1: x₁ = (1 + 7)/2 = 4.",
    "Put x₀ = 1 into the formula: (1 + 7) ÷ 2 = 4. Using x₁ on the right-hand side, or adding before dividing incorrectly (1 + 3.5), gives the wrong value.",
  ],
  "iteration:a2": [
    "Use x₁ = 4 in the next step: x₂ = (4 + 7)/2 = 11/2 = 5.5.",
    "Each step feeds the previous output back in: (4 + 7)/2 = 5.5. Reusing x₀ = 1 repeats x₁ = 4 instead of moving to the next term.",
  ],
  "circle-geometry-adv:a1": [
    "Intersecting chords: PA × PB = PC × PD, so 5 × 8 = 4 × PD, giving PD = 40 ÷ 4 = 10 cm.",
    "The intersecting-chords theorem multiplies the two parts of each chord: 5 × 8 = 40 = 4 × PD, so PD = 10 cm. Adding the parts (5 + 8) or pairing PA × PC misapplies the theorem.",
  ],
  "circle-geometry-adv:a2": [
    "Tangent–secant theorem: t² = external part × whole secant = 5 × 20 = 100, so t = 10 cm.",
    "t² equals the external part times the whole secant: 5 × 20 = 100, and t = √100 = 10 cm. Using only the internal part (20 − 5 = 15) to get 5 × 15, or forgetting the square root, gives the wrong length.",
  ],
  "circle-geometry-adv:a4": [
    "Tangents from P are equal, so PA = PB and triangle APB is isosceles. Base angle PAB = (180° − 50°)/2 = 65°, and by the alternate segment theorem the angle in the alternate segment is also 65°.",
    "Equal tangents make APB isosceles, so each base angle is (180° − 50°) ÷ 2 = 65°. The tangent–chord angle PAB equals the angle in the alternate segment, so both are 65°. Taking the base angles as 50° or using the alternate segment theorem on the wrong angle breaks the chain.",
  ],
  "number-bases:a1": [
    "1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = 8 + 4 + 0 + 1 = 13.",
    "Use place values 8, 4, 2, 1 from the left: 8 + 4 + 0 + 1 = 13. Reading the digits as denary (1101) or using powers of 10 ignores that binary is base 2.",
  ],
  "number-bases:a2": [
    "3B₁₆ = 3 × 16 + 11 = 48 + 11 = 59.",
    "In hex, B is 11. So 3B₁₆ = 3 × 16 + 11 = 59. Treating B as 12, or multiplying by 10 instead of 16, gives the wrong value.",
  ],
  "number-bases:a4": [
    "50 ÷ 4 = 12 r 2; 12 ÷ 4 = 3 r 0; 3 ÷ 4 = 0 r 3. Read remainders upward: 302₄. Check: 3×16 + 0×4 + 2 = 50.",
    "Divide by 4 repeatedly and record each remainder: 2, 0, 3. Read them from last to first to get 302₄, and check 3×16 + 0×4 + 2 = 50. Reading remainders in the order produced (203₄ = 35) is the classic digit-order slip.",
  ],
  "logic-maths:a1": [
    "P → Q is false only when P is true and Q is false. Here P is false, so the implication is true.",
    "An implication is only false when the premise is true and the conclusion is false. With a false premise, P → Q is vacuously true. Saying false because Q is true or because P is false misreads the truth table.",
  ],
  "logic-maths:a2": [
    "The contrapositive of 'if P then Q' is 'if not Q then not P': negate both parts and swap them.",
    "Swap and negate: 'if not Q then not P'. The converse just swaps ('if Q then P') and the inverse just negates ('if not P then not Q'); giving either names the wrong form.",
  ],
  "logic-maths:a4": [
    "Converse: 'if it is a rectangle, then it is a square'. It is false, because a non-square rectangle (for example 4 cm by 2 cm) is a counterexample.",
    "The converse swaps premise and conclusion, so it is 'rectangle → square'. That is false: a rectangle that is not a square disproves it. Giving the contrapositive ('not rectangle → not square') or saying the converse is true confuses the forms or tests the original statement.",
  ],
};
