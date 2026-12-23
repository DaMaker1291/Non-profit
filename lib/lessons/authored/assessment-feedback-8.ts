import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 8: chemistry and algebra items. */
export const ASSESSMENT_FEEDBACK_8: Record<string, FeedbackPair> = {
  "ionic-bonding:a2": [
    "Oxygen has 8 protons and 8 electrons; O²⁻ has gained 2 electrons, so it has 8 + 2 = 10 electrons.",
    "Start from the neutral atom (atomic number 8 gives 8 electrons), then add the 2 electrons gained for the 2− charge: 10. Giving 8 is the neutral oxygen atom; giving 6 would be losing electrons.",
  ],
  "metallic-bonding:a1": [
    "Carbon atoms are much smaller than iron atoms. They fit between the iron layers and distort them, so the layers cannot slide over each other easily, which makes steel harder.",
    "Explain with the layer model: small carbon atoms sit between the iron layers and distort the regular arrangement, so the layers cannot slide. Saying carbon is simply strong does not explain the metallic structure; steel is a mixture, not a compound.",
  ],
  "metallic-bonding:a2": [
    "Aluminium is in group 3 (configuration 2, 8, 3), so one atom contributes 3 outer electrons to the delocalised sea.",
    "Count outer-shell electrons from group 3: aluminium has 3. Giving 13 counts all the atom's electrons, not just the outer ones that join the sea.",
  ],
  "moles-calcs:a1": [
    "n = mass ÷ molar mass = 5.0 ÷ 100 = 0.050 mol.",
    "Divide the mass by the molar mass: 5.0 g ÷ 100 g/mol = 0.050 mol. Multiplying instead gives 500, and the unit mol tells you the molar mass must be divided.",
  ],
  "moles-calcs:a2": [
    "40.0 cm³ = 0.0400 dm³. Then n = cV = 0.250 × 0.0400 = 0.0100 mol.",
    "Convert the volume to dm³ first: 40.0 ÷ 1,000 = 0.0400 dm³. Then n = cV = 0.250 × 0.0400 = 0.0100 mol. Using 40.0 directly makes the answer 1,000 times too large.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0.25 × 44 = 11 g.",
    "Mass is moles × molar mass: 0.25 × 44 = 11 g. Dividing 0.25 by 44 gives a tiny number with the wrong unit; 44 g/mol × 0.25 mol gives g.",
  ],
  "organic-intro:a1": [
    "Alkanes are CₙH₂ₙ₊₂. For n = 5, hydrogen = 2 × 5 + 2 = 12, so C₅H₁₂.",
    "Use the alkane formula CₙH₂ₙ₊₂: substituting n = 5 gives 2(5) + 2 = 12 hydrogens, so C₅H₁₂. Writing C₅H₁₀ uses the alkene rule; counting 5 hydrogens forgets that each carbon forms four bonds.",
  ],
  "organic-intro:a2": [
    "Three carbons with a double bond is propene: C₃H₆ (alkene formula CₙH₂ₙ).",
    "Alkenes are CₙH₂ₙ; for n = 3 that is C₃H₆, and the three-carbon alkene is propene. Naming propane (C₃H₈) or using the alkane formula gives a saturated compound with no double bond.",
  ],
  "equilibria:a2": [
    "Kc = [PCl₃][Cl₂] ÷ [PCl₅] = (0.10 × 0.10) ÷ 0.50 = 0.020 mol/dm³.",
    "Write the equilibrium expression with products on top and reactant below, then substitute: (0.10 × 0.10) ÷ 0.50 = 0.020. Two gas molecules form from one, so the units work out as mol/dm³; inverting the expression gives 50.",
  ],
  "rates-reaction:a1": [
    "Mean rate = mass change ÷ time = 0.100 ÷ 25 = 0.0040 g/s.",
    "Rate is the change divided by the time: 0.100 ÷ 25 = 0.0040 g/s. Multiplying, or using the 1.5 g initial mass rather than the 0.100 g change, gives the wrong rate; keep g/s as the unit.",
  ],
  "standard-form:a1": [
    "Move the point 7 places to get 8.2, so 0.00000082 = 8.2 × 10⁻⁷.",
    "The first significant digit is 8.2 and the decimal point moves 7 places, giving 10⁻⁷. A positive exponent would make a large number; counting 8 places gives the wrong power.",
  ],
  "standard-form:a3": [
    "Multiply coefficients: 2.4 × 5 = 12. Add indices: 10³ × 10⁴ = 10⁷. Then 12 × 10⁷ = 1.2 × 10⁸.",
    "Multiply the numbers (12) and add the powers (10⁷), then adjust so the coefficient is between 1 and 10: 1.2 × 10⁸. Leaving 12 × 10⁷ is not standard form; multiplying the indices instead of adding gives 10¹².",
  ],
  "algebra-expand:a1": [
    "Expand all four products: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Multiply every term in the first bracket by every term in the second: x² − 3x + 7x − 21. Combine the cross terms to +4x and keep −21. Giving x² − 21 drops the cross terms; x² + 21 gets the sign of 7 × (−3) wrong.",
  ],
  "algebra-expand:a3": [
    "25x² − 49 is a difference of squares: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Both terms are squares: (5x)² and 7². A difference of squares factorises as (5x + 7)(5x − 7), which has no x term when expanded. Writing (5x − 7)² gives a middle term −70x, so it is not equivalent.",
  ],
  "straight-lines:a1": [
    "Gradient = change in y ÷ change in x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Subtract in a consistent order: Δy = 12 − 4 = 8, Δx = 3 − (−1) = 4, so gradient = 8 ÷ 4 = 2. Dividing Δx by Δy gives 0.5, and forgetting the double negative in 3 − (−1) gives the wrong denominator.",
  ],
  "straight-lines:a3": [
    "Parallel lines have the same gradient, −2. Use (1, 1): 1 = −2(1) + c gives c = 3, so y = −2x + 3.",
    "Parallel means the same gradient −2. Substitute the point (1, 1): 1 = −2 + c, so c = 3 and y = −2x + 3. Using the reciprocal gradient or the +5 intercept from the other line gives a parallel copy that misses (1, 1).",
  ],
  "inequalities:a1": [
    "Divide by −5 and reverse the sign: −5x ≥ 20 becomes x ≤ −4.",
    "Dividing an inequality by a negative number reverses the sign: −5x ≥ 20 gives x ≤ −4. Keeping ≥ gives x ≥ −4, but check x = −5: 25 ≥ 20 is true, so the solution must include values below −4.",
  ],
  "inequalities:a3": [
    "Solve the chain: subtract 3 to get −4 ≤ 2x < 6, divide by 2 to get −2 ≤ x < 3. Integers −2, −1, 0, 1, 2 give 5 values.",
    "Work on all parts: −1 − 3 = −4 and 9 − 3 = 6, so −4 ≤ 2x < 6, then −2 ≤ x < 3. Count integers from −2 up to but not including 3: 5 values. Including 3 or starting at −1 gives the wrong count.",
  ],
  "surds:a1": [
    "98 = 49 × 2, and √49 = 7, so √98 = 7√2.",
    "Find the largest square factor: 98 = 49 × 2, so √98 = √49 × √2 = 7√2. Splitting as 2 × 49 works, but leaving √49 unsimplified is incomplete; 98 is not a perfect square.",
  ],
  "surds:a3": [
    "Multiply top and bottom by √5: 10√5 ÷ 5 = 2√5.",
    "To remove √5 from the denominator, multiply numerator and denominator by √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5. Squaring the 10 or leaving the surd in the denominator does not rationalise it.",
  ],
  "simultaneous:a1": [
    "Add the equations: 2x = 14, so x = 7. Then 7 + y = 12 gives y = 5.",
    "Adding eliminates y because +y and −y cancel: 2x = 14, x = 7. Substitute back to get y = 5 and check both equations. Subtracting instead eliminates x and can still work, but gives 2y = 10, y = 5, which must then be substituted for x = 7; sign slips in eliminating are the usual error.",
  ],
  "simultaneous:a3": [
    "Substitute y = x + 2 into 2x + y = 11: 3x + 2 = 11, so 3x = 9, x = 3 and y = 5.",
    "Replace y in the second equation with x + 2: 2x + x + 2 = 11, so 3x = 9 and x = 3. Then y = 3 + 2 = 5. Substituting into the wrong equation, or forgetting to add the 2, gives a different x.",
  ],
  "sim-equations-quad:a1": [
    "Set x + 6 = x², rearrange to x² − x − 6 = 0, factorise (x − 3)(x + 2) = 0, so x = 3 or −2. The line gives y = 9 and 4: (3, 9) and (−2, 4).",
    "At an intersection both expressions give the same y: x + 6 = x², so x² − x − 6 = 0. Factorise to (x − 3)(x + 2) = 0 for x = 3 and −2, then use y = x + 6 to get (3, 9) and (−2, 4). Forgetting to pair each x with its y from the line is the usual slip.",
  ],
  "sim-equations-quad:a3": [
    "The y-values must be found from the line y = x + 1: x = 1 gives y = 2 and x = 4 gives y = 5, so (1, 2) and (4, 5).",
    "The learner copied x into y. Substitute each x into y = x + 1: 1 + 1 = 2 and 4 + 1 = 5, giving (1, 2) and (4, 5). Check both pairs in the curve too; (1, 1) is not on the line.",
  ],
};
