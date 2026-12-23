import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 15: bounds, loci, bearings, proportion and quadratic items. */
export const ASSESSMENT_FEEDBACK_15: Record<string, FeedbackPair> = {
  "bounds:a4": [
    "Upper bounds are 6.5 cm and 3.5 cm, so the upper bound of the area is 6.5 × 3.5 = 22.75 cm².",
    "Add half a centimetre to each length (6.5 and 3.5), then multiply: 22.75 cm². Using 6 × 3 = 18 gives the stated area, not the upper bound; adding only 0.5 to one side gives too small a value.",
  ],
  "loci-constructions:a1": [
    "The locus is a circle of radius 6 cm centred on P. The point 3 cm from P is not on it, because the distance must be exactly 6 cm, not within 6 cm.",
    "A fixed distance from a point gives a circle centred on P with radius 6 cm. The 3 cm point is inside the disc but not on the circle, so it fails the 'exactly' condition; confusing the locus with the region inside it is the usual error.",
  ],
  "loci-constructions:a2": [
    "There are two locus lines, both angle bisectors: one for each pair of vertically opposite angles formed by the intersecting lines.",
    "A point equidistant from two intersecting lines lies on an angle bisector. The lines form two pairs of vertically opposite angles, so there are two bisectors. Naming one bisector or a single line misses the second locus.",
  ],
  "loci-constructions:a4": [
    "Within 3 m of the wall is a strip bounded by two parallel lines, each 3 m from the wall. Within 4 m of the post is a disc bounded by a circle of radius 4 m. The region is the overlap; its boundary is the parts of the two parallel lines inside the disc plus the arc of the circle inside the strip.",
    "Each condition gives its own region: a strip for the wall and a disc for the post, and the required region is their intersection. Name both boundaries (two parallel lines, one circle of radius 4 m) and keep the parts that lie in the overlap. Confusing 'within' with a locus circle, or ignoring the overlap, describes the wrong region.",
  ],
  "loci-constructions:a6": [
    "A fixed distance from a fixed point Q gives a circle of radius 4 cm centred on Q.",
    "The condition 'exactly 4 cm from Q' traces a circle of radius 4 cm. A disc would be 'within 4 cm', and a square or line does not keep a constant distance from Q.",
  ],
  "bearings:a1": [
    "Bearing is measured clockwise from north with three digits: 045°.",
    "Write the angle clockwise from north as a three-figure bearing: 045°. Writing 45 or measuring anticlockwise gives an incorrect bearing, even if the direction looks the same.",
  ],
  "bearings:a2": [
    "The reverse bearing adds 180°: 130° + 180° = 310°.",
    "Going back along the same line reverses the direction, so add (or subtract) 180°: 130 + 180 = 310°. Subtracting 180 gives −50, which is not a valid bearing; the answer must lie between 000° and 360°.",
  ],
  "bearings:a4": [
    "The angle between the bearings is 100° − 40° = 60°. Cosine rule: c² = 10² + 7² − 2 × 10 × 7 × cos 60° = 100 + 49 − 70 = 79, so c = √79 ≈ 8.89 km.",
    "Find the included angle between the routes (100° − 40° = 60°), then use the cosine rule: 100 + 49 − 70 = 79, c ≈ 8.89 km. Adding the bearings, or using the sine rule without the right known angle, gives the wrong distance.",
  ],
  "proportional-graphs:a1": [
    "Direct proportion means y = kx, so k = y ÷ x = 8 ÷ 5 = 1.6.",
    "For direct proportion, find k from k = y/x = 8 ÷ 5 = 1.6. Multiplying 8 × 5 = 40 gives xy rather than y/x, which would belong to inverse proportion.",
  ],
  "proportional-graphs:a2": [
    "Inverse proportion means xy is constant: k = 10 × 3 = 30. When x = 5, y = 30 ÷ 5 = 6.",
    "Find the constant product 3 × 10 = 30, then divide by the new x: 30 ÷ 5 = 6. Treating it as direct proportion and multiplying by 5/3 gives about 16.7, but for inverse proportion y must fall as x rises.",
  ],
  "quadratic-graphs:a1": [
    "Factorise x² − 7x + 12 = (x − 3)(x − 4), so the roots are x = 3 and x = 4.",
    "Roots are where y = 0: factorise to (x − 3)(x − 4) and solve each factor, giving 3 and 4. Giving −3 and −4 confuses the factors with the roots; giving 7 and 12 uses the coefficients directly.",
  ],
  "quadratic-graphs:a2": [
    "The vertex form y = (x + 4)² − 3 has its vertex at (−4, −3): the bracket is zero at x = −4 and the minimum y is −3.",
    "Set the squared bracket to zero: x + 4 = 0 gives x = −4; the constant outside is y = −3. Writing (4, −3) forgets that the x-coordinate has the opposite sign to the number in the bracket.",
  ],
  "quadratic-graphs:a4": [
    "Discriminant = b² − 4ac = (−6)² − 4 × 1 × 11 = 36 − 44 = −8. Negative means no real roots, so the graph never crosses the x-axis.",
    "Compute 36 − 44 = −8. A negative discriminant means no real solutions to y = 0, so the graph does not cross the x-axis. A positive value would give two crossings and zero would give one touch; assuming a negative value gives two roots misreads the sign rule.",
  ],
  "algebraic-fractions:a1": [
    "x² − 16 = (x − 4)(x + 4), so the fraction cancels to x − 4, with x ≠ −4 because the original denominator would be zero.",
    "Factorise the difference of squares to (x − 4)(x + 4), cancel the common (x + 4), and state x ≠ −4. Forgetting the restriction leaves a value where the original fraction is undefined; cancelling to x + 4 gets the sign wrong.",
  ],
};
