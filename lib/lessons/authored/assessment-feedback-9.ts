import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 9: functions, trigonometry, geometry and probability items. */
export const ASSESSMENT_FEEDBACK_9: Record<string, FeedbackPair> = {
  "functions:a1": [
    "Substitute each input: f(3) = 4 × 3 − 1 = 11 and f(−1) = 4 × (−1) − 1 = −5.",
    "Replace x with the input each time: 4 × 3 − 1 = 11 and 4 × (−1) − 1 = −5. Forgetting that 4 × (−1) is negative, or squaring the input, gives the wrong value for f(−1).",
  ],
  "functions:a3": [
    "(a) A denominator cannot be zero, so x ≠ 5. (b) A square root needs a non-negative expression, so x + 3 ≥ 0 and x ≥ −3.",
    "For (a) solve x − 5 = 0 to find the excluded value x = 5. For (b) require the inside of the root to be at least zero: x + 3 ≥ 0, so x ≥ −3. Saying x ≤ −3 reverses the inequality; ignoring the restriction leaves the domain wrong.",
  ],
  "trig-ratios:a1": [
    "With hypotenuse 20 cm: opposite = 20 sin 28° ≈ 9.39 cm and adjacent = 20 cos 28° ≈ 17.66 cm.",
    "Use SOH and CAH with the hypotenuse: opposite = 20 sin 28° ≈ 9.39 cm, adjacent = 20 cos 28° ≈ 17.66 cm. Swapping sine and cosine, or using tangent without the hypotenuse, gives the wrong sides; check that opposite is the shorter side here.",
  ],
  "trig-ratios:a3": [
    "tan θ = opposite ÷ adjacent = 9/40 = 0.225, so θ = tan⁻¹(0.225) ≈ 12.68°.",
    "TOA gives tan θ = 9/40 = 0.225. To find the angle, take the inverse tangent in degree mode: θ ≈ 12.68°. Dividing 40 by 9 or forgetting the inverse gives 79.7° or 0.225, not the angle.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, so cos θ = 24/25 (positive because θ is acute). Then tan θ = sin ÷ cos = (7/25) ÷ (24/25) = 7/24.",
    "Use sin²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, so cos θ = 24/25 for an acute angle. Then tan θ = sin θ ÷ cos θ = 7/24. A negative cosine or tan θ = 24/7 comes from the wrong quadrant or from dividing cosine by sine.",
  ],
  "trig-identity:a3": [
    "The reference angle is 60°. Cosine is negative in quadrants II and III, so θ = 180° − 60° = 120° or 180° + 60° = 240°.",
    "Find the reference angle from cos 60° = 1/2. Cosine is negative in the second and third quadrants, giving 180° − 60° = 120° and 180° + 60° = 240°. Giving only 60° or 300° uses the wrong sign; giving 120° only omits the second solution.",
  ],
  "circle-theorems:a1": [
    "The angle at the centre is twice the angle at the circumference on the same arc: 146° = 2∠ACB, so ∠ACB = 73°.",
    "∠AOB (centre) = 2 × ∠ACB (circumference), so divide 146° by 2 to get 73°. Doubling to 292° applies the theorem backwards; the circumference angle is the smaller one.",
  ],
  "circle-theorems:a3": [
    "Opposite angles of a cyclic quadrilateral add to 180°: 4x + 2x + 30 = 180, so 6x = 150, x = 25. The angles are 4 × 25 = 100° and 2 × 25 + 30 = 80°.",
    "Opposite angles in a cyclic quadrilateral sum to 180: 4x + (2x + 30) = 180. Solve 6x = 150, x = 25, then substitute: 100° and 80°, which add to 180°. Setting the sum to 360 or dropping the +30 gives the wrong x.",
  ],
  "pythagoras:a1": [
    "The hypotenuse is the unknown: c² = 7² + 24² = 49 + 576 = 625, so c = 25 cm.",
    "Add the squares of the two legs: 49 + 576 = 625, then take the square root: 25 cm. Subtracting the squares gives √527 ≈ 22.96, which is only right when the hypotenuse is already known and you are finding a leg.",
  ],
  "pythagoras:a3": [
    "The ladder is the hypotenuse: h² = 6.5² − 2.5² = 42.25 − 6.25 = 36, so h = 6.0 m.",
    "The ladder is opposite the right angle, so it is the hypotenuse. Subtract the leg's square: 42.25 − 6.25 = 36, then h = 6.0 m. Adding the squares gives √48.5 ≈ 6.96 m, which would make the height longer than the ladder is plausible only if you confused which side is the hypotenuse.",
  ],
  "volume:a1": [
    "Volume of a cuboid = length × width × height = 6 × 4 × 2.5 = 60 cm³.",
    "Multiply the three dimensions: 6 × 4 × 2.5 = 60, with unit cm³. Adding the dimensions gives a length, not a volume; the cube of the unit shows three lengths are multiplied.",
  ],
  "volume:a3": [
    "Convert 2.5 L to 2,500 cm³. Base area = 25 × 10 = 250 cm², so height = 2,500 ÷ 250 = 10 cm.",
    "1 litre = 1,000 cm³, so 2.5 L = 2,500 cm³. Divide by the base area 250 cm² to get height 10 cm. Using 2.5 directly as cm³ gives 0.01 cm, and multiplying by the area gives the wrong dimension.",
  ],
  "volume:a4": [
    "Volume = 5³ = 125 cm³. Surface area = 6 × 5² = 6 × 25 = 150 cm².",
    "A cube has six square faces: volume is s³ = 125 cm³ and surface area is 6s² = 150 cm². Giving s² or 6s³ confuses volume with surface area; remember the units cm³ against cm².",
  ],
  "transformations:a1": [
    "Add the vector components: (1 + (−3), −2 + 5) = (−2, 3).",
    "A translation adds the vector to the point: 1 + (−3) = −2 and −2 + 5 = 3, so (−2, 3). Subtracting the vector or swapping coordinates gives the wrong image.",
  ],
  "transformations:a3": [
    "Original area = 3 × 2 = 6 cm². Area scales by k² = 3² = 9, so image area = 6 × 9 = 54 cm².",
    "Lengths scale by 3, so area scales by 3² = 9: 6 × 9 = 54 cm². Multiplying the area by 3 gives 18 cm², which is the area factor for lengths, not areas; check the new side lengths 9 and 6, whose product is 54.",
  ],
  "transformations:a4": [
    "Reflection in y = x swaps coordinates: (3, −4) becomes (−4, 3).",
    "Reflecting in y = x swaps x and y and keeps the signs: (3, −4) → (−4, 3). Negating both coordinates is a rotation of 180°, and negating only y reflects in the x-axis.",
  ],
  "vectors:a1": [
    "Add matching components: (−2 + 5, 3 + (−4)) = (3, −1).",
    "Add horizontal components and vertical components separately: −2 + 5 = 3 and 3 − 4 = −1, giving (3, −1). Multiplying the components or subtracting them treats the vector sum as a product.",
  ],
  "vectors:a3": [
    "Multiply each component by 2: (2 × 3, 2 × (−2)) = (6, −4).",
    "Scalar multiplication doubles both components: (6, −4). Doubling only one component, or changing the sign of the vertical one, gives a different vector; the scalar stretches the whole arrow.",
  ],
  "vectors:a5": [
    "Vector AB = B − A = (5 − 2, −2 − 3) = (3, −5).",
    "Subtract the start from the end: 5 − 2 = 3 and −2 − 3 = −5, so (3, −5). Doing A − B gives (−3, 5), the vector from B to A; forgetting the sign on −2 − 3 gives (3, 1).",
  ],
  "tree-diagrams:a1": [
    "Independent spins keep the same probabilities: P(blue) = 2/3 each time, so P(blue then blue) = 2/3 × 2/3 = 4/9.",
    "The spinner does not remember the first spin, so both branches are 2/3. Multiply along the path: 2/3 × 2/3 = 4/9. Adding gives 4/3, which is impossible; changing the second probability assumes the spins are not independent.",
  ],
  "tree-diagrams:a3": [
    "Exactly two heads occurs in HHT, HTH and THH. Each has probability 1/8, so the total is 3/8.",
    "List the three orders with two heads: HHT, HTH, THH. Each has probability (1/2)³ = 1/8, so add 3 × 1/8 = 3/8. Counting only one order gives 1/8; treating two heads as 2/3 ignores that each sequence is equally likely.",
  ],
  "tree-diagrams:a5": [
    "Multiply the first branch red (1/3) by the second branch blue (2/3): 1/3 × 2/3 = 2/9.",
    "Follow the path red then blue: 1/3 × 2/3 = 2/9. Using the blue-first path or adding the branches gives the wrong value or an impossible one; the order matters on the tree.",
  ],
  "scatter-correlation:a1": [
    "Gradient = (70 − 50) ÷ (5 − 1) = 20 ÷ 4 = 5.",
    "Use change in y over change in x: (70 − 50) ÷ (5 − 1) = 20 ÷ 4 = 5. Dividing x by y gives 0.2, and mixing the order of subtraction flips the sign.",
  ],
  "scatter-correlation:a3": [
    "Substitute x = 6: y = 4 × 6 + 10 = 24 + 10 = 34.",
    "Put 6 in place of x: 4 × 6 = 24, then add the intercept 10 to get 34. Forgetting the +10 gives 24, which is only the 4x term; multiplying 4 by 10 then adding 6 gives the wrong part.",
  ],
};
