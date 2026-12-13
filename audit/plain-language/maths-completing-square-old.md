# maths-completing-square before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Rewrite a quadratic of the form x² + bx + c as (x + p)² + q by halving the x coefficient and adjusting the constant, and explain why the value is unchanged.
- Read the turning point and the minimum or maximum value directly from completed-square form, including when the sign inside the bracket is negative.
- Solve a quadratic equation by isolating a perfect square and taking both roots, and check the result by substitution.

## Start here

A patio is a square x metres by x metres. Two identical strips, each 3 metres wide, are added along two neighbouring sides to make the patio bigger. The new shape is almost a square, but there is a square notch at the corner where the strips fail to meet: the strips are 3 metres wide, so the missing corner is 3 metres by 3 metres. The area so far is x² + 3x + 3x = x² + 6x, and the notch is the 9 that would finish the square.

## Why it matters

Completing the square is usually taught as a sequence of symbols: halve the coefficient, square it, add it, subtract it. That sequence is easy to recite and easy to apply to the wrong number. The patio makes the sequence answer a question the learner can see. Halving 6 gives the width of each strip; squaring 3 gives the missing corner; adding and subtracting the same 9 changes the way the expression is written without changing its value. Once the shape is understood, the turning point and the roots are consequences of the same picture rather than two more rules.

## The idea

### A square plus two equal strips leaves a notch

The expression x² + 6x is not a perfect square. The x² is a square of side x, and the 6x is two equal strips of area 3x, one along each of two neighbouring sides. Splitting 6 into 3 + 3 is not a trick: the strips are equal because the original shape is a square, so each strip takes half of the x coefficient. The shape is a square with two strips attached and a corner missing, which is exactly why it cannot yet be written as one bracket squared.

The missing corner is 3 metres by 3 metres, so its area is 9. Adding that corner produces x² + 6x + 9, a square of side x + 3. Expanding (x + 3)² gives x² + 3x + 3x + 9, which is the same four pieces: the original square, the two strips and the corner. The picture and the expansion are two descriptions of one object, and either can be used to check the other. The coefficient 6 was halved because there are two equal strips, not because 6 is a convenient number.

### Add the corner and take it straight back out

If the expression already contains a constant, the missing corner may not be there. In x² + 6x + 5 the constant is 5, not 9. Add 9 to create the completed square, then subtract 9 immediately: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5. The two changes cancel, so the expression has the same value for every x; the bracket is now a perfect square and the remaining numbers can be combined.

The result is (x + 3)² − 4. The bracket is the completed square, and −4 is what remains after the added 9 has been removed and the original 5 has been included. The rule can be stated in one line: halve the coefficient of x, square that half, write the bracket with the half inside, and subtract the square from the original constant. For x² + 6x + 5 the half is 3, its square is 9, and 5 − 9 = −4, so the form is (x + 3)² − 4.

The sign of the half follows the sign of the x term. For x² − 6x the half is −3, so the bracket is (x − 3)² and the square being subtracted is still 9. Writing (x + 3)² for x² − 6x is not a small slip: expanding it gives a middle term of +6x, which is the wrong sign, so the expression has changed. The expansion check catches that error in one line, and it is the reason the method should end with a check rather than with a memorised answer.

### The completed square shows the turning point without a table

A square cannot be negative. (x + 3)² is zero when x = −3 and positive for every other value, so (x + 3)² − 4 is at least −4. It reaches −4 exactly when the bracket is zero, which happens at x = −3. That gives the turning point (−3, −4) and tells you it is a minimum, without substituting a table of values or drawing the whole parabola. The number after the bracket is the minimum value; the number that makes the bracket zero is the x-coordinate, with its sign reversed from the bracket.

If the completed square is subtracted, the conclusion reverses. 5 − (x − 2)² has a maximum of 5 at x = 2, because the square is at least zero and is being taken away. The sign in front of the bracket decides whether the turning point is a minimum or a maximum. The sign inside the bracket decides the x-coordinate, and it is always the value that makes the bracket zero. Keeping those two signs separate is most of the skill.

### The same move solves equations and derives the formula

Completing the square also solves equations that do not factorise. Starting with x² + 4x + 1 = 0, write the left side as (x + 2)² − 3. Moving the −3 across gives (x + 2)² = 3. A square equal to 3 has two square roots, +√3 and −√3, so x + 2 = √3 or x + 2 = −√3, and therefore x = −2 + √3 or x = −2 − √3. Taking only the positive root loses one of the two solutions, just as forgetting the ± in the quadratic formula does.

The quadratic formula is this same process applied to ax² + bx + c = 0 once and for all. Divide by a, complete the square on the general coefficients, and the formula appears with its ± because a square has two roots. That is why the formula never needs a separate derivation to be believed: it is the completed-square method with letters instead of numbers. The discriminant under the root is the part that decides whether the two roots are real, repeated or absent, which is the same information the graph gives.

## See it

**maths.area-model** · `x² + 6x + 9 = (x + 3)²`

The patio is a square of side x with two 3-by-x strips attached. The missing corner is 3 by 3, so its area is 9. The marked corner below is the piece that turns the notched shape into a square.

*The x² square and the two 3x strips account for x² + 6x. The marked 9 is the corner that closes the square, so the completed square has side x + 3 and area (x + 3)².*

**maths.expression** · `x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4`

When the expression already has a constant, add the missing corner and subtract it again. The two changes cancel, so the value is unchanged and the bracket becomes a perfect square.

*The 9 is added inside the completed square and taken straight back out. At x = 0 both forms give 5, which is the check that the rewriting preserved the expression.*

**maths.graph** · `y = (x + 3)² − 4   ·   turning point (−3, −4)`

The completed-square form is a translation of y = x². The bracket moves the curve horizontally and the constant moves it vertically, so the turning point can be read from the numbers.

*The square is zero at x = −3, so the lowest point is there. The −4 after the bracket lowers the whole curve by 4, making −4 the minimum value.*

## Worked examples

**Write x² + 6x + 5 in the form (x + p)² + q, and state the turning point.**

- Halve the coefficient of x: half of 6 is 3, so the bracket is (x + 3). — The 6x is two equal 3x strips, so half the coefficient gives the side length added to x. The bracket must use that half, not the whole coefficient.
- Square the half: 3² = 9. Add 9 inside the completed square and subtract 9 outside. — Adding the missing corner completes the square, while subtracting the same 9 keeps the expression equal to its original value.
- Replace x² + 6x + 9 by (x + 3)² and combine the constants: (x + 3)² − 9 + 5 = (x + 3)² − 4. — The bracket is now a perfect square. The remaining constants combine to −4, which is the number left after the added corner is removed and the original 5 is included.
- The square is zero at x = −3, so the minimum is −4 and the turning point is (−3, −4). — A square cannot be negative, so the smallest value of the expression is the constant after the bracket. The x-coordinate is the value that makes the bracket zero.

Answer: (x + 3)² − 4; turning point (−3, −4), a minimum.

**Write x² − 8x + 11 in completed-square form and state its minimum value.**

- Halve −8 to get −4, so the bracket is (x − 4). — The sign of the half follows the sign of the x term. A bracket of (x + 4) would expand to a middle term of +8x, which is the wrong sign.
- Square −4 to get 16, then add 16 and subtract 16. — The square of a negative half is positive, so the missing corner has area 16. Adding and subtracting the same number preserves the value.
- Write (x − 4)² − 16 + 11 = (x − 4)² − 5. — The first three terms form the completed square, and the remaining constants combine to −5.
- The bracket is zero at x = 4, so the minimum is −5 at the point (4, −5). — The square contributes zero at x = 4 and is positive elsewhere, so the whole expression is smallest there.

Answer: (x − 4)² − 5; minimum −5 at x = 4, turning point (4, −5).

**Solve x² + 4x + 1 = 0 by completing the square.**

- Half of 4 is 2, so begin with (x + 2)². — The coefficient 4 splits into two equal 2x strips, which is why the bracket uses 2 rather than 4.
- Add 4 and subtract 4: x² + 4x + 1 = (x + 2)² − 4 + 1 = (x + 2)² − 3. — The 4 completes the square and the same 4 is removed, leaving the original constant included in the −3.
- Set the completed square equal to zero: (x + 2)² − 3 = 0, so (x + 2)² = 3. — Moving the constant to the other side isolates the square, which is the form from which both roots can be taken.
- Take both roots: x + 2 = √3 or x + 2 = −√3, so x = −2 + √3 or x = −2 − √3. — Both a positive and a negative number square to 3, so taking only the positive root would lose one of the two solutions.

Answer: x = −2 + √3 or x = −2 − √3.

## Wrong moves

**"(x + 3)² is x² + 9, because squaring the bracket squares each part."**

Squaring a bracket means multiplying the whole bracket by itself: (x + 3)(x + 3) = x² + 3x + 3x + 9. The two 3x terms are the strips in the patio, and dropping them removes the entire middle term. At x = 1 the correct square is 16, while x² + 9 is 10, so the proposed rule already fails at a value the learner can check.

Fix: Write the bracket twice and multiply every term in the first by every term in the second. The result always has a middle term unless the cross products cancel, as they do in a difference of two squares.

**"x² + 6x + 5 becomes (x + 3)² − 9, because the 9 is the number subtracted."**

The subtraction removes the corner that was added, but the original +5 has been left out, so the expression is no longer equal to the one you started with. Substituting x = 0 exposes it: the original is 5, while (x + 3)² − 9 is 0. The remaining constant must include the original 5 as well as the subtracted 9.

Fix: After completing the square, combine every remaining constant. Here −9 + 5 = −4, so the form is (x + 3)² − 4, and substituting x = 0 gives 9 − 4 = 5 as required.

**"The bracket for x² − 6x + 5 is (x + 3)², because half of 6 is 3."**

The half of −6 is −3, not +3. The sign belongs to the x term, so it must travel into the bracket. Expanding (x + 3)² gives x² + 6x + 9, whose middle term has the wrong sign; the original expression has −6x. The expansion check catches this before the wrong form is used.

Fix: Halve the signed coefficient: −6 ÷ 2 = −3, so the bracket is (x − 3)². Expand the candidate to confirm that the middle term returns with the original sign.

## Keep this

- x² + bx is a square of side x with two equal strips; half of b is the strip width, and squaring that half gives the missing corner.
- To complete the square, add the corner inside the bracket and subtract the same number outside, then combine the remaining constants.
- The completed square (x + p)² + q has its turning point at (−p, q); the square cannot be negative, so q is a minimum when the bracket is added and a maximum when it is subtracted.
- Solving by completing the square isolates a perfect square and takes both roots, because a positive number has a positive and a negative square root.
