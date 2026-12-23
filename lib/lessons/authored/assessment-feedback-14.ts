import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 14: mechanics, proof, matrices, sets, finance and bounds items. */
export const ASSESSMENT_FEEDBACK_14: Record<string, FeedbackPair> = {
  "kinematics:a2": [
    "s = ut + ½at² = 12 × 6 + ½ × 2.5 × 6² = 72 + 45 = 117 m.",
    "Use s = ut + ½at²: 12 × 6 = 72 and ½ × 2.5 × 36 = 45, total 117 m. Forgetting to square t, or using v × t with v = 27 to get 162, gives the wrong distance because the speed is not constant.",
  ],
  "proof:a1": [
    "An even integer is a multiple of 2, so it has the form 2n, where n is an integer.",
    "By definition even means divisible by 2, so write 2n. Writing n + 2 adds 2 instead of doubling, and 2n + 1 is odd, not even.",
  ],
  "proof:a2": [
    "n = 1 is a counterexample: 1² = 1 is odd, not even, so the claim fails.",
    "One exception disproves a universal claim. Pick any integer whose square is odd, such as 1 (1² = 1), 3 or −1. Picking an even number like 2 or 4 satisfies the claim and cannot be a counterexample.",
  ],
  "matrices-intro:a1": [
    "Top-left entry of AB = (row 1 of A) · (column 1 of B) = 3 × 1 + 1 × 5 = 8.",
    "Multiply row 1 of A by column 1 of B and add: 3 × 1 + 1 × 5 = 8. Multiplying matching positions (3 × 1 + 1 × 2) uses the wrong column; matrix multiplication is row times column.",
  ],
  "matrices-intro:a2": [
    "Determinant = ad − bc = 4 × 5 − 2 × 3 = 20 − 6 = 14.",
    "For a 2 × 2 matrix, det = ad − bc: 4 × 5 − 2 × 3 = 14. Adding the off-diagonal product (20 + 6 = 26) forgets the minus sign in the formula.",
  ],
  "sets-venn:a1": [
    "A ∪ B = {2, 4, 6, 8, 10}: combine the sets and list 6 and 8 once, giving 5 elements.",
    "The union contains everything in either set, with no repeats: 2, 4, 6, 8, 10, so 5 elements. Adding 4 + 3 = 7 double-counts 6 and 8, which appear in both; that overlap is the intersection.",
  ],
  "sets-venn:a2": [
    "Union = 17 + 14 − 6 = 25 like at least one drink. Neither = 30 − 25 = 5.",
    "Subtract the overlap when adding the two groups: 17 + 14 − 6 = 25. Then 30 − 25 = 5 like neither. Forgetting to subtract the 6 who like both gives 30 − 31 = −1, which is impossible.",
  ],
  "financial-maths:a1": [
    "Simple interest = 5% of £1,200 = £60 per year; over 3 years £180; total £1,380.",
    "Simple interest is on the original amount only: 0.05 × 1,200 = 60 each year, × 3 = 180, added to 1,200 gives £1,380. Compounding gives £1,389.15, which is the next item's answer, not simple interest.",
  ],
  "financial-maths:a2": [
    "Amount = 1,200 × 1.05³ = £1,389.15 (to the nearest penny).",
    "Compound interest multiplies by 1.05 each year: 1,200 × 1.05³ ≈ 1,389.15. Adding simple interest gives £1,380, which ignores interest earned on earlier interest; using 1.5 or raising to the wrong power is also wrong.",
  ],
  "financial-maths:a4": [
    "Each year the car keeps 85% of its value: 12,000 × 0.85² = £8,670.",
    "A 15% loss leaves a multiplier of 0.85 each year, so 12,000 × 0.85² = £8,670. Subtracting 2 × 15% of 12,000 (2,400) gives £8,400, which treats depreciation as simple interest on the original value; using 0.15 as the multiplier is also wrong.",
  ],
  "bounds:a1": [
    "Half of 0.1 is 0.05, so the upper bound is 7.4 + 0.05 = 7.45. (7.45 itself would round up to 7.5, so it is the exclusive bound.)",
    "Add half the rounding unit to the value: 7.4 + 0.05 = 7.45. Subtracting gives the lower bound 7.35; using 0.1 instead of half of it gives 7.5, which is too far.",
  ],
  "bounds:a2": [
    "Max difference = upper bound of the first − lower bound of the second = 8.65 − 3.15 = 5.50 cm.",
    "To maximise a difference, take the largest possible first value (8.65) and the smallest possible second (3.15): 5.50 cm. Using 8.65 − 3.25 or the rounded values 8.6 − 3.2 = 5.4 gives a smaller value than is possible.",
  ],
};
