# maths-surds before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Explain what a surd is and why an exact root can be more useful than a decimal approximation.
- Simplify a square root by extracting the largest square factor, using the product rule for roots.
- Add or multiply surds only when the operation is valid, collecting like surds and using the product rule correctly.
- Rationalise a denominator containing a surd, including a two-term denominator using its conjugate.

## Start here

A square has area 2 square metres. Its side length is the square root of 2 metres, but no fraction can write that length exactly: the decimal 1.414 goes on forever without repeating. If a builder rounds the side to 1.4, the area becomes 1.96 square metres, and the error grows when several such lengths are multiplied. Keeping the side as √2 preserves the exact relationship. A surd is the number itself, written in the form that remains exact.

## Why it matters

Surds appear whenever a calculation reverses a square: Pythagoras, the quadratic formula, trigonometry and exact areas. Rounding early can turn an exact cancellation into a small error and hide the structure of an answer. Simplifying surds also makes them comparable: √50 and 5√2 are the same number, and seeing that fact lets a learner add or cancel terms correctly. The rules are not a separate algebra to memorise; they follow from squaring and from the product rule for roots.

## The idea

### An exact root is a number, not a decimal approximation

The square root of a number is the value that produces it when squared. The square root of 9 is 3 because 3 × 3 = 9, and the square root of 2 is the positive value whose square is 2. That value cannot be written as a fraction of two integers, so its decimal expansion never terminates or repeats. Writing √2 keeps the exact value; writing 1.414 keeps only four decimal places and is therefore an approximation, not the same number.

The difference matters when an answer is squared or cancelled. If a side is √2, the area is exactly 2. If the side is rounded to 1.414, the area is 1.999396, and a calculation that should produce a whole number produces something slightly below it. The error is small in this example, but it can grow when several rounded values are multiplied or when a large number of terms is added. Exact forms are a way of postponing rounding until the end, when it can be chosen deliberately.

A surd can still be simplified without being approximated. √72 is the square root of 72, but 72 is 36 × 2 and √36 = 6, so √72 = 6√2. The simplified form is exact and easier to compare with other surds. Simplifying does not change the value; it changes the way the value is written so that its structure is visible.

### The product rule lets a square factor come out of a root

The product rule says that the square root of a product is the product of the square roots, so √(a × b) = √a × √b for non-negative a and b. The rule follows from squaring: the square of the right-hand side is √a × √b × √a × √b, which rearranges to a × b. Since both sides are non-negative, having the same square makes them equal. This is why a perfect-square factor can be extracted from a root.

For √72, find the largest square factor of 72. The factors 36 and 2 work because 36 is a square and 36 × 2 = 72. Then √72 = √36 × √2 = 6√2. Choosing 9 × 8 would give 3√8, which is correct but not fully simplified because 8 still contains the square factor 4. The largest square factor gives the simplest form, and checking that no square factor remains is part of the method.

The same rule works in reverse for multiplication. √3 × √12 = √36 = 6, which is a whole number. √5 × √5 = 5 because the two identical roots multiply to the number under the root. A coefficient multiplies separately: 2√3 × 4√5 = 8√15. The numbers outside the roots multiply together and the numbers inside multiply together; they do not cross over.

### Only like surds can be added

Addition follows the same logic as collecting like terms. 3√2 + 4√2 = 7√2 because there are seven copies of the same surd. But √2 + √3 cannot be combined into √5: the two roots are different numbers, and their sum is not the root of the sum. A quick decimal check shows the error: √2 + √3 is about 3.146, while √5 is about 2.236. The expressions are not close, so the proposed rule fails.

Surds that look different may become like surds after simplification. √18 = 3√2 and √8 = 2√2, so √18 + √8 = 5√2. The first step is always to simplify each root, because the common surd may be hidden inside a larger number. Multiplying or dividing the coefficient does not change the surd part; only the number under the root does.

A sum such as √2 + √8 can be simplified because the second term contains √2, but √2 + √3 cannot. The test is whether the numbers under the roots have a common square-free part. If they do, extract it and collect; if they do not, leave the sum as it is. Leaving an exact sum uncombined is not a failure to finish; it is the correct exact form.

### Rationalising changes the form without changing the value

A denominator containing a surd is not wrong, but it is often inconvenient: comparing fractions or adding them is easier when the denominator is rational. Rationalising multiplies the fraction by a form of one chosen to remove the root from the denominator. For 6/√3, multiply top and bottom by √3: the numerator becomes 6√3 and the denominator becomes 3, so the result is 2√3. The value is unchanged because the multiplier is √3/√3 = 1.

For a denominator such as 3 + √2, multiplying by √2 alone will not remove the root because the denominator is a sum. The conjugate 3 − √2 is the useful multiplier: (3 + √2)(3 − √2) = 9 − 2 = 7, a rational number, because the cross terms cancel. The numerator must be multiplied by the same conjugate, so 1/(3 + √2) becomes (3 − √2)/7. The denominator is now rational and the value is the same.

The conjugate is found by changing the sign between the two terms, not by changing the sign of the whole denominator. For 5 − √3 the conjugate is 5 + √3, and their product is 25 − 3 = 22. Multiplying by the wrong sign leaves a surd in the denominator and usually changes the value, so the result should be checked by substituting a decimal approximation before and after. A correct rationalisation gives the same decimal, only in a different form.

## See it

**maths.expression** · `√72 = √(36 × 2) = √36 × √2 = 6√2`

A square factor can be extracted from a root because the root of a product is the product of the roots. The largest square factor gives the simplest surd.

*The factor 36 is a perfect square, so its root is the whole number 6. The remaining factor 2 has no square factor other than 1, so 6√2 is fully simplified.*

**maths.expression** · `√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 cannot be combined`

Like surds add by collecting coefficients; unlike surds stay separate. Simplifying first can reveal a common surd that was hidden.

*The first sum has five copies of the same surd. The second has two different surds, and their sum is not the root of the sum of the radicands.*

**maths.proof** · `1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7`

Rationalising multiplies by a form of one. For a two-term denominator, the conjugate removes the cross terms and leaves a difference of squares.

*The denominator becomes 7 because the surd terms cancel. The numerator changes, but the fraction's value does not because it was multiplied by one.*

**maths.expression** · `(√2 + √3)² = 5 + 2√6 ≈ 9.899   ·   (√5)² = 5`

Squaring is the test for comparing surd expressions. If two positive expressions have different squares, they are different numbers.

*The square of √2 + √3 is much larger than 5, so √2 + √3 is not √5. The cross term 2√6 is the reason the sum cannot be combined into one root.*

## Worked examples

**Simplify √72.**

- Find the largest perfect-square factor of 72: 36 × 2 = 72, and 36 is a square. — Extracting a square factor is what turns part of the root into a whole number; the largest one gives the simplest result.
- Use the product rule: √72 = √36 × √2. — The root of a product is the product of the roots, so the square factor can be separated from the remaining factor.
- Replace √36 with 6 to get 6√2. — The square root of 36 is exactly 6, leaving the irreducible root of 2 as the surd part.
- Check that 2 has no square factor greater than 1, so 6√2 is fully simplified. — A remaining square factor would mean the surd could be simplified further, so the check establishes that the form is complete.

Answer: 6√2

**Simplify √18 + √8.**

- Simplify each root: √18 = √(9 × 2) = 3√2, and √8 = √(4 × 2) = 2√2. — Simplifying first exposes the common surd; without it the two terms look unlike and might be left uncombined.
- Both terms now contain √2, so collect the coefficients: 3√2 + 2√2 = 5√2. — The coefficient counts how many copies of the same surd are present, exactly as it does for like algebraic terms.
- Check with decimals: 3√2 is about 4.243 and 2√2 is about 2.828, whose sum is about 7.071, and 5√2 is about 7.071. — A decimal check confirms that the combined form has the same value as the original sum.

Answer: 5√2

**Rationalise the denominator of 1/(3 + √2).**

- Multiply the numerator and denominator by the conjugate 3 − √2. — The conjugate is chosen so that the surd terms cancel when the two brackets are multiplied, leaving a rational denominator.
- Expand the denominator: (3 + √2)(3 − √2) = 9 − 2 = 7. — The expression is a difference of two squares, so the cross terms cancel and only the squares remain.
- The numerator is 3 − √2, so the fraction becomes (3 − √2)/7. — The numerator is multiplied by the same conjugate, which keeps the value unchanged while moving the surd out of the denominator.
- Check numerically: 1/(3 + 1.414) is about 0.2265, and (3 − 1.414)/7 is also about 0.2265. — A decimal comparison confirms that rationalising changed only the form, not the value of the expression.

Answer: (3 − √2)/7

## Wrong moves

**"The square root of a sum is the sum of the square roots, so √2 + √3 = √5."**

Squaring the two sides shows the error. The square of √5 is 5. The square of √2 + √3 is 2 + 3 + 2√6, which is 5 + 2√6, about 9.899. The cross term is missing from the proposed rule. The two expressions are not equal, and the decimal values confirm that √2 + √3 is about 3.146 while √5 is about 2.236.

Fix: The product rule applies to multiplication, not addition. Add surds only when they are like surds, and leave unlike sums in exact form rather than inventing a combined root.

**"A coefficient outside a surd can be moved inside by adding it to the number under the root."**

2√5 means 2 × √5, not √(5 + 2). Moving the coefficient inside requires squaring it: 2√5 = √(4 × 5) = √20. Adding the 2 to the 5 gives √7, which is a different and much smaller number. To bring a square factor back out, take its square root: √20 = √(4 × 5) = 2√5. The coefficient is a multiplier, so squaring and square-rooting are the operations that preserve the value; adding, subtracting or dividing the coefficient does not.

Fix: To move a coefficient inside a square root, square it first. To bring a square factor out, take its square root and write it as the coefficient.

**"Rationalising a denominator only requires multiplying by the surd, even when the denominator has two terms."**

For 3 + √2, multiplying by √2 gives 3√2 + 2, which still contains a surd. The denominator is a sum, so the surd cannot be removed by a single factor. The conjugate 3 − √2 is needed because the cross terms then cancel through the difference of two squares.

Fix: Use the surd itself for a one-term denominator such as √3, and use the conjugate for a two-term denominator such as 3 + √2. Multiply both numerator and denominator by the chosen form of one.

## Keep this

- A surd is an exact irrational root; a decimal is an approximation, even when it has many places.
- Simplify a root by extracting the largest square factor: √72 = 6√2 and √50 = 5√2.
- Add only like surds; simplify first to reveal a common surd, and never add the numbers under the roots.
- Multiply surds using the product rule, keeping coefficients outside and radicands inside.
- Rationalise a one-term denominator with the surd itself and a two-term denominator with its conjugate; both are multiplications by one.
