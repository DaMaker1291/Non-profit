import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 6: maths and biology items. */
export const ASSESSMENT_FEEDBACK_6: Record<string, FeedbackPair> = {
  "angles-lines:a2": [
    "Angles on a straight line add to 180°: 3x + 15 + 2x + 35 = 180, so 5x + 50 = 180, 5x = 130 and x = 26. Check: 93° + 87° = 180°.",
    "The two angles form a straight line, so their sum is 180: 3x + 15 + 2x + 35 = 180. Collect to 5x + 50 = 180, then 5x = 130 and x = 26. Setting the sum to 90 or forgetting to subtract 50 gives the wrong x.",
  ],
  "angles-lines:a3": [
    "Exterior angles of any convex polygon add to 360°, so the number of sides is 360 ÷ 24 = 15. Check: 15 × 24 = 360.",
    "The exterior angles total 360°, so divide 360 by one exterior angle: 360 ÷ 24 = 15 sides. Using the interior-angle sum (n − 2) × 180 for an exterior angle mixes the two rules.",
  ],
  "area-perimeter:a2": [
    "Area of a rectangle is length × width: 2.4 × 1.5 = 3.6 m².",
    "Multiply length by width for area: 2.4 × 1.5 = 3.6 m². Adding the sides gives the perimeter, 7.8 m, not the area; the unit m² tells you it is a product of two lengths.",
  ],
  "area-perimeter:a3": [
    "Area of a trapezium = ½(a + b)h = ½(5 + 9) × 4 = 7 × 4 = 28 cm².",
    "Average the parallel sides, then multiply by the perpendicular height: ½(5 + 9) × 4 = 7 × 4 = 28 cm². Multiplying 5 × 9 × 4 or forgetting the ½ gives a value in cm³ or twice too large.",
  ],
  "averages:a2": [
    "Total = 1×2 + 2×5 + 3×3 = 2 + 10 + 9 = 21; total frequency = 10; mean = 21 ÷ 10 = 2.1.",
    "Multiply each value by its frequency to get the total (21), then divide by the total frequency (10), not the number of rows: 2.1. Dividing by 3 rows gives 7, which ignores how many times each value occurs.",
  ],
  "averages:a3": [
    "The total of eight values is 8 × 15 = 120, so the eighth value is 120 − 103 = 17.",
    "Rebuild the total from the mean: 8 × 15 = 120. The missing value is 120 − 103 = 17. Dividing 103 by 7 gives the mean of those seven, not the eighth value.",
  ],
  "coordinates:a2": [
    "Right 3 gives x = 3, down 4 gives y = −4: (3, −4).",
    "Coordinates list the horizontal move first, then the vertical: 3 right is x = 3, 4 down is y = −4, so (3, −4). Writing (−4, 3) swaps the axes; writing (3, 4) drops the downward sign.",
  ],
  "coordinates:a3": [
    "The line x = −2 is vertical, and the x-axis has y = 0, so the crossing is (−2, 0).",
    "A vertical line x = −2 meets the x-axis where y = 0, giving (−2, 0). Putting the 0 first, (0, −2), finds the crossing with the y-axis instead.",
  ],
  "data-charts:a2": [
    "25% = 0.25, so 0.25 × 80 = 20 learners walk.",
    "Find the share as a decimal or fraction (25% = 0.25), then multiply by the total: 0.25 × 80 = 20. Dividing 80 by 25 gives 3.2, which is not a number of learners.",
  ],
  "data-charts:a3": [
    "The true difference is the difference between the values: 116 − 108 = 8. (The bar heights look different only because the axis starts at 100.)",
    "Subtract the printed values, not the drawn heights: 116 − 108 = 8. Starting the axis at 100 makes the bars look like 16 and 8, but that is only the height above the false zero; the data difference is still 8.",
  ],
  "indices-intro:a2": [
    "Multiply the coefficients (4 × 3 = 12) and add the indices (2 + 5 = 7): 12x⁷.",
    "For a product, multiply the numbers and add the powers of the same base: 4 × 3 = 12, x² × x⁵ = x⁷. Multiplying the indices to get x¹⁰ or multiplying the coefficients twice is the common slip.",
  ],
  "indices-intro:a3": [
    "27^(2/3) means cube-root then square: 27^(1/3) = 3, then 3² = 9.",
    "The denominator 3 is the cube root and the numerator 2 is the square: 27^(1/3) = 3, then 3² = 9. Squaring 27 first and then taking a cube root of 729 gives the same 9, but multiplying 27 by 2/3 or computing 27² = 729 is wrong.",
  ],
  "probability-basics:a2": [
    "There are 11 counters, 4 red and 7 green, so P(not red) = 7/11 (or 1 − 4/11).",
    "There are 4 + 7 = 11 counters. Not red means green, so P(not red) = 7/11. Giving 4/11 is P(red); dividing by 7 gives the wrong denominator.",
  ],
  "probability-basics:a3": [
    "For independent events, multiply: P(A and B) = 0.4 × 0.5 = 0.2.",
    "Independent events multiply: 0.4 × 0.5 = 0.2. Adding to get 0.9 is for mutually exclusive events; independence means one does not change the other's probability, so the joint probability is the product.",
  ],
  "probability-basics:a4": [
    "Mutually exclusive means they cannot both happen, so add: P(A or B) = 0.3 + 0.5 = 0.8.",
    "For mutually exclusive events there is no overlap, so P(A or B) = 0.3 + 0.5 = 0.8. Multiplying to get 0.15 is the rule for independent events, which would mean both can happen together.",
  ],
  "probability-basics:a5": [
    "Union = 30 + 22 − 10 = 42 like at least one drink. So 50 − 42 = 8 like neither, and 8/50 = 4/25.",
    "Subtract the overlap once: 30 + 22 − 10 = 42 like tea or coffee. Then 50 − 42 = 8 like neither, so the probability is 8/50 = 4/25. Forgetting to subtract the 10 who like both counts them twice and gives 2/50.",
  ],
  "ratio:a1": [
    "Divide both parts by 15: 45 ÷ 15 = 3 and 60 ÷ 15 = 4, so 3 : 4.",
    "Simplify by dividing both parts by the same number, here 15: 45 : 60 = 3 : 4. Subtracting one part from another changes the ratio; dividing only one part also changes the value.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 parts, so one part is 72 ÷ 9 = 8. Then 5 × 8 = 40 and 4 × 8 = 32.",
    "Add the ratio parts to get 9, divide 72 by 9 to find one part (8), then multiply: 40 and 32. Dividing 72 by 5 or 4 directly gives unequal parts that do not share the whole 72.",
  ],
  "proportion:a1": [
    "Direct proportion has a constant ratio: k = 18 ÷ 6 = 3, so y = 3 × 10 = 30.",
    "Find the multiplier from the given pair: 18 ÷ 6 = 3, so y = 3x and when x = 10, y = 30. Adding the difference (10 − 6 = 4) to 18 gives 22, which assumes a fixed addition rather than a fixed ratio.",
  ],
  "proportion:a3": [
    "Inverse proportion has a constant product: k = 3 × 4 = 12, so y = 12 ÷ 6 = 2.",
    "For inverse proportion the product xy is constant: 3 × 4 = 12, so when x = 6, y = 12 ÷ 6 = 2. Treating it as direct proportion and doubling y to 8 ignores that y must fall as x rises.",
  ],
  "sequences:a1": [
    "Put n = 12 into 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "The 12th term uses n = 12, not n = 10: 5 × 12 − 2 = 58. Multiplying 5 by 10 and subtracting 2 gives 48, the 10th term.",
  ],
  "sequences:a3": [
    "Each term is half the previous one: ratio 1/2, so 10 × 1/2 = 5.",
    "The sequence is geometric with common ratio 1/2, not arithmetic: did the terms subtract a fixed amount? 80 → 40 → 20 → 10 each halves, so the next term is 10 ÷ 2 = 5, not 0 (from subtracting 10).",
  ],
  "biodiversity:a2": [
    "Divide the count by the quadrat area: 18 ÷ 0.25 = 72 daisies per square metre.",
    "The quadrat covers 0.25 m², so divide the count by the area: 18 ÷ 0.25 = 72 per m². Multiplying 18 by 0.25 gives 4.5, a number smaller than the 18 daisies counted in the quadrat, so that cannot be the density.",
  ],
  "biodiversity:a3": [
    "Both woodlands have the same richness (six species). Woodland X is more diverse because its individuals are distributed more evenly, while Woodland Y is dominated by one species.",
    "Richness is equal (six species each), so the answer depends on evenness. Woodland X has similar numbers of each species, so it has greater species diversity; Woodland Y is dominated by one species. Choosing Y, or citing richness, gets the reasoning wrong.",
  ],
};
