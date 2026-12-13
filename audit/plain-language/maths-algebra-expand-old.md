# maths-algebra-expand before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Expand a single bracket by multiplying every term inside it, and explain why the term outside cannot be applied only to the first term.
- Expand a pair of brackets by forming all four products, collect the cross terms, and show where the middle coefficient comes from.
- Factorise a quadratic with a leading coefficient of 1 by finding two numbers that satisfy both the product and the sum conditions.
- Recognise and use the difference of two squares, including a coefficient on the squared term.

## Start here

A garden is x + 3 metres long and x + 2 metres wide, with the x part marked off at the same place on each side. The whole area is not one rectangle you can look up, but the garden splits along those marks into four smaller rectangles: a square of area x², two strips of areas 2x and 3x, and a corner of area 6. The total area is x² + 5x + 6, and the 5x is not a rule someone invented; it is the two strips standing next to each other.

## Why it matters

Expanding brackets is often taught as a chant: first, outside, inside, last. The chant can produce the right symbols while leaving a learner unable to explain why the middle term exists, which is why x² + 6 is such a persistent wrong answer. The area model makes the missing pieces visible. Factorising then becomes the reverse search for the side lengths that would produce those four areas. The same picture supports quadratics, completing the square and the difference of two squares, so the effort spent understanding it is repaid several times.

## The idea

### A bracket is one quantity, so every part is multiplied

An expression such as 4(2x − 5) means four copies of the whole bracket. The bracket is a single quantity made of two terms, and multiplying the quantity by four multiplies each of its parts. Four copies of 2x give 8x, and four copies of −5 give −20, so the expansion is 8x − 20. Writing 8x − 5 applies the four only to the first term and leaves the second unchanged, which changes the value of the expression.

The distributive law is the formal name for this, but the area model is the reason it is true. A rectangle of width 4 and length 2x − 5 can be split into a rectangle of area 8x and a rectangle of area −20 only if the negative part is treated as a part of the length. The negative sign is not decoration outside the calculation; it belongs to the term and is multiplied along with its size.

A substitution check makes the rule self-correcting. At x = 3, the original 4(2x − 5) is 4 × 1 = 4. The correct expansion 8x − 20 gives 24 − 20 = 4. The incorrect 8x − 5 gives 24 − 5 = 19. One value of x is enough to expose the error, and the check does not require trusting the expansion you are checking.

### Two brackets make four products, and two of them are cross pieces

(x + 3)(x + 2) is the area of a rectangle whose length and width are each split into two parts. The four smaller rectangles have areas x², 2x, 3x and 6. The first comes from x times x, the next two from the cross products x times 2 and 3 times x, and the last from 3 times 2. Expanding means writing all four areas and then collecting the two that are like terms: 2x + 3x = 5x.

The coefficient 5 is therefore not 3 + 2 chosen arbitrarily. It is the sum of the two numbers that each multiply x once. In (x + 3)(x + 2) those numbers are 3 and 2; in (x + 7)(x + 1) they are 7 and 1, so the middle term is 8x. The constant is always the product of the two numbers, while the middle coefficient is their sum. Seeing both jobs at once is what makes factorising possible later.

A sign belongs to the term it precedes. In (x − 3)(x + 2), the second bracket contributes +2x, while the first contributes −3x and −6. The cross terms are +2x and −3x, whose sum is −x, and the constant is −6. The expansion is x² − x − 6. The minus in front of the 3 does not disappear when the term is multiplied by x; it changes the sign of that whole product.

### Factorising is the same rectangle read from its area

Factorising x² + 5x + 6 asks which two numbers could have produced the constant and the middle coefficient. The constant 6 is the product of the two numbers, and the middle coefficient 5 is their sum. The pair 2 and 3 satisfies both: 2 × 3 = 6 and 2 + 3 = 5, so the expression is (x + 2)(x + 3). The order of the brackets does not matter because multiplication is commutative, but both numbers must satisfy both conditions.

A pair that satisfies only one condition is not a factorisation. The pair 1 and 6 multiplies to 6 but adds to 7, so (x + 1)(x + 6) expands to x² + 7x + 6, not the expression we started with. The middle coefficient is the independent check, and it is the one most often skipped. Expanding the candidate back is the reliable test: if the original expression returns, the factors are correct.

Signs narrow the search. If the constant is positive, the two numbers have the same sign; their sum then has that same sign. If the constant is negative, the two numbers have opposite signs, and the middle coefficient tells you which sign is larger in magnitude. For x² − x − 6, the product is negative and the sum is negative, so the negative number must be larger: −3 and +2 give −6 and −1, hence (x − 3)(x + 2).

### When the cross pieces cancel, the middle term disappears

(x + 5)(x − 5) has cross terms +5x and −5x. They are equal in size and opposite in sign, so they add to zero, leaving x² − 25. This is the difference of two squares: a squared quantity minus another squared quantity. The pattern is not a special exception to expansion; it is what expansion always does when the two brackets differ only in the sign of the same number.

The pattern also works when the squared terms have coefficients. 9x² − 16 is (3x)² − 4², so it factorises as (3x + 4)(3x − 4). The square root of the first term gives the x-part of each bracket, and the square root of the second gives the number. A common error is to write (3x + 4)(3x + 4), which squares the bracket and produces a middle term instead of removing it.

Recognising the pattern saves time, but the expansion check still applies. Multiply the candidate factors back and confirm that the cross terms cancel. If a middle term survives, either the original expression was not a difference of two squares or the factors were chosen incorrectly. The check keeps a useful shortcut from becoming a guess.

## See it

**maths.expression** · `4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12`

A single bracket multiplies every term inside it. The number outside is a multiplier of the whole quantity, not a label attached to the first term.

*The 4 multiplies both 2x and −5. Checking at x = 3 gives 4 × 1 = 4 for the bracket and 24 − 20 = 4 for the expansion, so the two forms agree.*

**maths.area-model** · `(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6`

A product of two brackets is a rectangle split into four smaller rectangles. Every term of the first bracket meets every term of the second, and the two cross rectangles are collected into the middle term.

*The four areas are x², 2x, 3x and 6. The middle coefficient 5 is the sum of the two cross coefficients, not a separate number chosen to make the answer look tidy.*

**maths.expression** · `x² + 7x + 12 = (x + 3)(x + 4)   because 3 × 4 = 12 and 3 + 4 = 7`

Factorising reverses the area model. The constant gives the product of the two numbers and the middle coefficient gives their sum, so both clues must hold at once.

*The pair 2 and 6 also multiplies to 12, but it adds to 8, so (x + 2)(x + 6) is rejected. Expanding the candidate back is the check that both conditions were met.*

**maths.proof** · `(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25`

The difference of two squares is the case where the cross products are equal and opposite. Their cancellation is a consequence of expansion, not a separate rule.

*The +5x and −5x cancel because they are the same size with opposite signs. The surviving terms are the square of the first term and the negative square of the second.*

## Worked examples

**Expand and simplify (2x + 3)(x − 4).**

- Multiply 2x by x and by −4 to get 2x² and −8x. — The first term of the first bracket must meet both terms of the second, so it produces two products rather than one.
- Multiply 3 by x and by −4 to get 3x and −12. — The second term of the first bracket also meets both terms of the second, completing the four rectangles of the area model.
- Collect the like terms: −8x + 3x = −5x. — The two x terms are the cross pieces and have the same letter part, so their coefficients add; the x² and constant terms are different kinds and stay separate.
- The expansion is 2x² − 5x − 12. Check at x = 1: the brackets give 5 × (−3) = −15, and the expansion gives 2 − 5 − 12 = −15. — One substitution tests the whole expansion, including the signs, without relying on the same steps that produced it.

Answer: 2x² − 5x − 12

**Factorise x² + 9x + 20.**

- List factor pairs of the constant 20: 1 and 20, 2 and 10, 4 and 5. — The constant is the product of the two numbers in the brackets, so only pairs that multiply to 20 can be candidates.
- Add each pair: 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9. — The middle coefficient is the sum of the same two numbers, so the pair must also produce 9.
- Choose 4 and 5, giving (x + 4)(x + 5). — This is the only pair that satisfies both the product and the sum conditions, so it is the factorisation rather than a near miss.
- Expand (x + 4)(x + 5) to check: x² + 5x + 4x + 20 = x² + 9x + 20. — Expanding the candidate recovers the original expression, which proves the factors are correct for every value of x.

Answer: (x + 4)(x + 5)

**Factorise 16x² − 25.**

- Recognise 16x² as the square of 4x and 25 as the square of 5. — The difference-of-two-squares pattern needs both terms to be perfect squares before the factors can be written.
- Write the factors with the same two terms, one using a plus and one using a minus: (4x + 5)(4x − 5). — The opposite signs make the cross products +20x and −20x, which cancel and leave no middle term.
- Expand (4x + 5)(4x − 5) to check: 16x² − 20x + 20x − 25 = 16x² − 25. — The cancellation of the cross terms is the defining feature of the pattern, so seeing it in the expansion confirms the factors rather than merely matching the first term.

Answer: (4x + 5)(4x − 5)

## Wrong moves

**"(x + 3)(x + 2) expands to x² + 6 because the only product that matters is the two numbers."**

The two brackets contain four products, not one. Besides x times x and 3 times 2, there are the cross products x times 2 and 3 times x, which add to 5x. Dropping them changes the value: at x = 10 the brackets give 13 × 12 = 156, while x² + 6 gives 106. The missing 50 is exactly the two cross pieces.

Fix: Write all four products before collecting anything: x², 2x, 3x and 6. Then combine the two x terms. The area model is the reminder that the cross pieces are real rectangles, not optional extras.

**"A minus sign in front of a bracket only changes the first term inside it."**

The minus belongs to every term that follows it inside the bracket. In (x − 3)(x + 2), the −3 multiplies both x and +2, producing −3x and −6. Applying it only to the first product leaves the constant positive and changes the value of the expansion. A substitution at x = 4 exposes the difference immediately.

Fix: Treat the sign as part of the term. Write the four products with their signs attached, then collect. If it helps, rewrite subtraction as addition of a negative before expanding.

**"Any pair of numbers that multiplies to the constant is a valid factorisation."**

The constant and the middle coefficient are two independent clues. For x² + 5x + 6, the pair 1 and 6 multiplies to 6 but adds to 7, so (x + 1)(x + 6) expands to x² + 7x + 6. The candidate has the right constant and the wrong middle term, which means it is a different expression. Both conditions must hold.

Fix: Check the sum as well as the product, then expand the candidate back. A factorisation is correct only when the expansion returns the original expression exactly.

## Keep this

- Expanding a single bracket multiplies every term inside it; a multiplier outside applies to the whole bracket.
- Two brackets produce four products, and the middle coefficient is the sum of the two cross coefficients.
- Factorising a quadratic with leading coefficient 1 requires two numbers that multiply to the constant and add to the middle coefficient.
- A minus sign belongs to the term it precedes and must travel into every product that term joins.
- The difference of two squares is the case where the cross products cancel; check any factorisation by expanding it back.
