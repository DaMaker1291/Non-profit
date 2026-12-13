# maths-indices-intro before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Explain an index as a count of repeated factors, and evaluate a power without treating the index as a multiplier.
- Use the multiplication, division and power-of-a-power laws on expressions with the same base, and state why each law is true.
- Explain and evaluate zero, negative and fractional indices from the division law and the reverse of the multiplication law.

## Start here

A sheet of paper is about 0.1 mm thick. Fold it in half ten times, in principle, and the stack is 0.1 × 2¹⁰ = 102.4 mm thick — about the width of an adult hand. The number of layers is 1024, not 10 × 2 = 20. An index counts how many times the base is multiplied by itself, so a repeated doubling grows far faster than a repeated addition. The same shorthand makes 2⁵ × 2³ equal to 2⁸, while 2⁵ + 2³ is 40: the multiplication law combines copies, and addition does not.

## Why it matters

An index is not a new operation; it is shorthand for repeated multiplication. That is why the laws are simple: a² × a³ has five copies of a written down, a⁵ ÷ a² cancels two of them, and (a²)³ is three groups of two copies. The laws hold only when the base is the same, because copies of different numbers cannot be counted together. Zero, negative and fractional indices are not three exceptions bolted onto the rules: a⁰ follows from dividing a power by itself, a⁻² follows from continuing the subtraction below zero, and a¹⁄² follows from asking what number multiplied by itself gives a. The lesson ends with one check that works on any doubtful claim: substitute a small number and evaluate both sides.

## The idea

### An index counts copies, it does not multiply

aⁿ means n copies of a multiplied together: a⁵ = a × a × a × a × a. The a is the base and the 5 is the index, or exponent. The index counts copies; it is not a multiplier. 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4 = 12, and 2¹⁰ = 1024, not 20. This is why powers grow so much faster than multiples: doubling the index squares the value, because a²ⁿ = (aⁿ)², while doubling a multiplier only doubles the result.

The notation is already present in the units used for area and volume. A square of side 5 cm has area 5² = 25 cm², because the area is 5 × 5 squares of 1 cm²; a cube of side 5 cm has volume 5³ = 125 cm³. In algebra the same shorthand keeps expressions short: x · x · x is x³. The power binds to what it is written on, so 2x³ means 2 × x³, with the coefficient 2 outside the power. A bracket changes the base: (2x)³ = 8x³, while 2x³ = 2 × x³.

### Multiplying adds the counts, dividing subtracts them

a² × a³ = (a × a)(a × a × a) = a⁵. Multiplication needs no new rule: the two groups of copies are written one after the other, so their counts add. In general aᵐ × aⁿ = aᵐ⁺ⁿ, provided the base is the same. That condition is not decoration: 2³ × 2² = 2⁵, but 2³ × 3² cannot be written as one power, because the copies are of different numbers. Its value is 8 × 9 = 72, not 6⁵.

Division cancels copies: a⁵ ÷ a² = (a × a × a × a × a)/(a × a) = a³, so aᵐ ÷ aⁿ = aᵐ⁻ⁿ for a ≠ 0. Coefficients are handled separately because they are not powers of the base: 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵, and 8x⁵ ÷ 2x² = 4x³. A power raised to a power multiplies the indices, because (a²)³ means three copies of a², which is six copies of a: (aᵐ)ⁿ = aᵐⁿ. That is a different law from multiplication, and confusing the two is the commonest index error.

### Zero and negative indices continue the pattern

a⁰ = 1 for any non-zero base. It is not a definition invented to fill a gap: aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰, and any non-zero quantity divided by itself is 1. For example 5³ ÷ 5³ = 125 ÷ 125 = 1, so 5⁰ = 1. The base must not be zero, because 0ⁿ ÷ 0ⁿ would divide by zero; 0⁰ is undefined, and so is 0 raised to a negative power.

A negative index means a reciprocal, not a negative value. The subtraction law continues below zero: 2² ÷ 2⁵ = 2⁻³, and the same division is 4 ÷ 32 = 1/8, so 2⁻³ = 1/8. In general a⁻ⁿ = 1/aⁿ for a ≠ 0, and the result is positive whenever a is positive. The descending powers of 2 show the pattern without any algebra: 32, 16, 8, 4, 2, 1, 1/2, 1/4, each term half the one before. A negative index moves the power across the fraction bar; it does not change the sign of the answer.

### Fractional indices, and the two traps that remain

A fractional index is a root. If a¹⁄² × a¹⁄² = a¹ by the multiplication law, then a¹⁄² must be the number that squares to a, which is √a for a ≥ 0. The denominator of the fraction is the root and the numerator is the power: aᵐ⁄ⁿ = (ⁿ√a)ᵐ. So 16³⁄⁴ = (⁴√16)³ = 2³ = 8, and 27²⁄³ = (³√27)² = 3² = 9. A fractional index does not mean multiply by the fraction: 16³⁄⁴ is 8, not 12.

Two traps survive every rule above. The first is where the power binds: 2x³ means 2 × x³, while (2x)³ means (2x)(2x)(2x) = 8x³. With x = 2 the first is 16 and the second is 64, so a missing bracket is not a cosmetic difference. The second is applying a law to the wrong operation: a² × a³ = a⁵, but a² + a³ is not a⁵ — with a = 2 it is 4 + 8 = 12, while a⁵ is 32. When a claimed law is in doubt, substitute a small number and evaluate both sides. A rule that fails for a = 2 is not a rule.

## See it

**maths.expression** · `a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵`

Every law is visible when the copies are written out. The multiplication law joins two groups, the division law cancels copies, and the power law counts groups of copies.

*The first line has two copies then three copies, five in total, so the indices add. The second cancels two of five, leaving three, so they subtract. The third is three groups of two copies, six in total, so they multiply. The coefficient 3 × 4 is separate because it counts whole terms, not copies of a.*

**maths.expression** · `2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   each term is the one before divided by 2`

A descending list of powers shows zero and negative indices as the continuation of the same pattern, not as new definitions.

*Every step divides by 2. Continuing past 2¹ forces 2⁰ = 1, then 2⁻¹ = 1/2 and 2⁻² = 1/4. The values stay positive; only the index becomes negative, because a negative index records a division rather than a negative number.*

**maths.expression** · `16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ`

A fractional index is read in two parts: the denominator takes the root, then the numerator raises the result to a power.

*The order is a choice, not a rule: the root can be taken before or after the power. Taking the root first keeps the numbers small — the fourth root of 16 is 2, then 2³ is 8 — while raising first would give the fourth root of 4096, which is the same 8 but harder to see.*

## Worked examples

**Simplify 3a² × 4a³, and check the result with a = 2.**

- Multiply the coefficients: 3 × 4 = 12. — The coefficient counts how many whole copies of a² and a³ there are. It is not a power of a, so the index law does not apply to it; it multiplies separately.
- Add the indices of the same base: a² × a³ = a²⁺³ = a⁵. — Writing the copies gives (a × a)(a × a × a), which is five copies of a. The multiplication sign has already combined the groups, so the counts add rather than multiply.
- Combine the two parts: 3a² × 4a³ = 12a⁵. — The expression is a product of a number and a power, so the coefficient and the power are multiplied, not added. Writing 12a⁵ keeps the coefficient outside the power, which is what the original expression meant.
- Check with a = 2: the original is 3 × 4 × 4 × 8 = 384, and 12a⁵ is 12 × 32 = 384. The coefficient 12 and the index 5 both survive the substitution. — A substitution evaluates the original and the simplified form independently. If either the coefficient or the index were wrong, the two numbers would differ, and no amount of tidiness in the working would hide it.

Answer: 12a⁵

**Simplify (2x³)² × x⁴, and check the result with x = 2.**

- Square the coefficient and double the index inside the bracket: (2x³)² = 2² × x⁶ = 4x⁶. — The bracket makes 2x³ the base, so the power applies to both factors: (2x³)(2x³). The coefficient is squared and the index is multiplied, because three copies squared is six copies.
- Multiply by x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰. — The bases are now both x, so the multiplication law adds the counts: six copies and four copies make ten. The coefficient 4 is unchanged because x⁴ has no coefficient of its own beyond 1.
- Check with x = 2: (2 × 8)² = 256, then 256 × 16 = 4096, and 4 × 2¹⁰ = 4 × 1024 = 4096. The coefficient 4 and the index 10 agree. — The check runs the original operations in their original order, including the bracket, so it catches a power applied to the wrong base as well as an index added instead of multiplied.

Answer: 4x¹⁰

**Evaluate 27²⁄³ without a calculator.**

- Read the denominator as a root: 27¹⁄³ = ∛27 = 3, because 3³ = 27. — The denominator 3 asks which number, multiplied by itself three times, gives 27. That is the cube root, and finding it first keeps the numbers small.
- Read the numerator as a power: raise the root to the power 2, so 3² = 9. — The numerator counts how many copies of the root are multiplied. Taking the root first and then squaring is the same as raising first and taking the root, but the arithmetic is easier.
- Check by reversing the index: 9³⁄² = (√9)³ = 3³ = 27, which returns the original base, so 27²⁄³ = 9 is consistent. — The two fractional indices 2/3 and 3/2 multiply to 1, so applying one and then the other must return the base. A wrong root or a wrong power would not come back to 27.
- State the result: 27²⁄³ = 9, with the denominator 3 giving the root 3 and the numerator 2 giving the square 9. — Naming which part of the index produced which number makes the method reusable. The answer 9 is not a coincidence of 27; it is the cube root squared.

Answer: 9

## Wrong moves

**"a² × a³ = a⁶, because multiplying powers means multiplying the indices."**

The multiplication sign has already combined the two groups of copies, so the counts add: (a × a)(a × a × a) is five copies, not six. Multiplying the indices is the rule for a power of a power, (a²)³ = a⁶, which is a different expression. With a = 2, a² × a³ is 4 × 8 = 32, which is 2⁵, not 2⁶ = 64.

Fix: Add the indices when multiplying powers of the same base, subtract them when dividing, and multiply them only when a power is raised to a power. Check with a small base if the three rules are being confused.

**"a⁻² is a negative number, because the index is negative."**

The sign of the index records a division, not the sign of the value. Continuing the descending powers of 2 gives 2⁰ = 1, 2⁻¹ = 1/2 and 2⁻² = 1/4, all positive. The negative index moves the power below the fraction bar: a⁻² = 1/a², and for a positive base that is positive.

Fix: Rewrite a negative index as a reciprocal before evaluating: a⁻ⁿ = 1/aⁿ. Then decide the sign from the base, not from the index. A negative base raised to an even power is positive, but that is a separate rule about the base.

**"2a³ = (2a)³, because the power applies to the whole term."**

A power binds only to what it is written on. In 2a³ the base is a, and the coefficient 2 is outside the power; in (2a)³ the bracket makes 2a the base, so the 2 is cubed too. With a = 2, 2a³ is 2 × 8 = 16, while (2a)³ is 4³ = 64.

Fix: Write the bracket whenever the coefficient is meant to be included in the power. Read 2a³ as 2 × a³, and (2a)³ as 2³ × a³ = 8a³. Substituting a value distinguishes the two immediately.

## Keep this

- aⁿ means n copies of a multiplied together; the index counts copies and is not a multiplier, so 3⁴ = 81, not 12.
- Multiplying powers of the same base adds the indices, dividing subtracts them, and a power of a power multiplies them; different bases cannot be combined.
- a⁰ = 1 for a ≠ 0 follows from aⁿ ÷ aⁿ, and a⁻ⁿ = 1/aⁿ continues the subtraction below zero; a negative index means a reciprocal, not a negative value.
- aᵐ⁄ⁿ = (ⁿ√a)ᵐ: the denominator is the root and the numerator is the power, so 27²⁄³ = 9.
- A power binds only to its base, so 2x³ = 2 × x³ while (2x)³ = 8x³; when a law is in doubt, substitute a small number and evaluate both sides.
