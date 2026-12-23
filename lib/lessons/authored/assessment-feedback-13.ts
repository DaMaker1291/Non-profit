import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 13: algebra, growth, logs, calculus and kinematics items. */
export const ASSESSMENT_FEEDBACK_13: Record<string, FeedbackPair> = {
  "mixture-problems:a2": [
    "Let the number be x: 4x − 7 = 29, so 4x = 36 and x = 9.",
    "Translate the sentence in order: multiply by 4 first, then subtract 7, giving 4x − 7 = 29. Add 7 and divide by 4: x = 9. Writing 4(x − 7) subtracts before multiplying, which reverses the order of the operations.",
  ],
  "growth-decay:a1": [
    "Amount = 750 × 1.035⁴ = £860.64 (to the nearest penny).",
    "Use the multiplier 1 + 0.035 = 1.035 raised to the power 4: 750 × 1.035⁴ ≈ 860.642 → £860.64. Using 1.35, or simple interest of 3.5% × 4, ignores compounding and the correct multiplier.",
  ],
  "growth-decay:a2": [
    "21 years is 21 ÷ 7 = 3 half-lives, so 64 × (1/2)³ = 64 ÷ 8 = 8 g.",
    "Count the half-lives: 21 ÷ 7 = 3. Halve three times: 64 → 32 → 16 → 8 g. Dividing 64 by 3, or halving only once or twice, misreads the number of half-lives.",
  ],
  "logs:a1": [
    "5³ = 125, so log₅ 125 = 3.",
    "A logarithm asks 'what power of the base gives this number?'. Since 125 = 5³, log₅ 125 = 3. Giving 125 or 25 confuses the number with its exponent; finding the exponent is the whole task.",
  ],
  "logs:a2": [
    "1/9 = 3⁻², so log₃(1/9) = −2.",
    "A reciprocal gives a negative exponent: 3⁻² = 1/9, so log₃(1/9) = −2. Answering 2 forgets the minus sign that the fraction introduces.",
  ],
  "logs:a4": [
    "Take logs: x log 5 = log 80, so x = log 80 ÷ log 5 ≈ 2.72 (3 s.f.).",
    "Take logs of both sides and divide: x = log 80 ÷ log 5 ≈ 2.7227, which rounds to 2.72. Computing log(80/5) or log 80 − log 5 uses the wrong log law and gives about 0.48.",
  ],
  "calculus-diff:a1": [
    "dy/dx = 6x² − 10x + 1. At x = 2: 24 − 20 + 1 = 5.",
    "Differentiate term by term: 6x² − 10x + 1, then substitute x = 2 to get 24 − 20 + 1 = 5. Differentiating x to x instead of 1, or dropping a term, gives the wrong gradient.",
  ],
  "calculus-diff:a2": [
    "dy/dx = 2x − 8. Set it to zero: 2x − 8 = 0, so x = 4.",
    "At a stationary point the gradient is zero: solve 2x − 8 = 0 for x = 4. Using the constant 3 (the y-intercept) or setting y = 0 to find the x-intercept answers a different question.",
  ],
  "calculus-diff:a4": [
    "With perimeter 16, sides are x and 8 − x, so A = x(8 − x) = 8x − x². dA/dx = 8 − 2x = 0 gives x = 4, so sides 4 cm and 4 cm: maximum area 16 cm².",
    "Write the second side as 8 − x from the half-perimeter, so area = x(8 − x). Differentiate to 8 − 2x, set to zero for x = 4, then compute 4 × 4 = 16 cm². Using x + y = 16 instead of 2(x + y) = 16 makes the area twice too large.",
  ],
  "calculus-int:a1": [
    "The antiderivative of 4x is 2x². Evaluate from 1 to 2: 2(2²) − 2(1²) = 8 − 2 = 6.",
    "Integrate to 2x², then subtract the value at the lower limit from the upper: 8 − 2 = 6. Evaluating only at x = 2 gives 8 and forgets the lower limit.",
  ],
  "calculus-int:a2": [
    "Integrate term by term: 6x² → 2x³ and −2x → −x², and add + C: 2x³ − x² + C.",
    "Raise each power by 1 and divide by the new power: 6x² ÷ 3 = 2x³, −2x ÷ 2 = −x², and add the constant + C. Differentiating instead, or omitting + C, gives an incomplete answer.",
  ],
  "kinematics:a1": [
    "v = u + at = 12 + 2.5 × 6 = 12 + 15 = 27 m/s.",
    "Use v = u + at with u = 12, a = 2.5 and t = 6: v = 12 + 15 = 27 m/s. Multiplying 12 × 6 or forgetting the initial velocity gives the wrong final speed.",
  ],
};
