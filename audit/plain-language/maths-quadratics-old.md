# maths-quadratics before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Solve a quadratic equation by factorising, and explain why a product equal to zero lets you split the equation into two simpler equations.
- Decide whether a quadratic has two, one or no real solutions by using the discriminant, and connect that number to the graph.
- Translate a geometric or everyday situation into a quadratic and reject a solution that the situation cannot allow.

## Start here

A rectangular garden is five metres longer than it is wide, and its area is twenty-four square metres. You could guess the width and keep checking, but there is a better way: call the width x, write the area as x times x plus five, and set it equal to twenty-four. The equation you get is a quadratic, and solving it gives the one width that works.

## Why it matters

A quadratic is not a formula to memorise. It is a relationship in which one quantity depends on the square of another, so its graph is a curve rather than a straight line. The curve can cross the x-axis twice, once, or not at all, and those crossings are the solutions. The factorised form, the completed square and the discriminant are three ways of reading the same curve. This lesson teaches what each one tells you, so a method you have not seen is still a problem you can start.

## The idea

### A quadratic describes a curve, and its roots are where the curve meets the axis

A quadratic expression has an x squared term as its highest power, such as x squared plus five x plus six. Its graph is a parabola: a smooth U-shape that opens upwards when the x squared coefficient is positive and downwards when it is negative. The solutions of the equation are the x-values where the curve crosses the x-axis, because those are the points where the expression equals zero. A curve can cross twice, just touch the axis once, or miss it entirely, so a quadratic can have two, one or no real solutions.

That geometric picture is the check on every algebraic answer. If factorising gives two roots, the parabola should cross the axis at those two values. If the discriminant says there are no real roots, the curve should sit entirely above or entirely below the axis. An answer that disagrees with the picture is not a small slip; one of the two representations is wrong, and the disagreement is the information you need.

### Factorising works because a product can be zero only when a factor is zero

The zero product property is the engine of this method: if two numbers multiply to zero, at least one of them must be zero. So if x plus two times x plus three equals zero, then either x plus two is zero or x plus three is zero. That gives x equals negative two or x equals negative three. The step is not a trick for moving numbers across the equals sign; it is a fact about multiplication that turns one quadratic equation into two linear equations.

Factorising reverses expansion. Expanding x plus two times x plus three gives x squared plus five x plus six, so a quadratic whose constant and middle coefficient come from the same pair can be written back as a product. The pair must multiply to the constant term and add to the x coefficient. When the x squared coefficient is not one, the pair has to account for that coefficient as well, which is why checking by expanding is not optional: it is how you know the factors are right before you rely on them.

### Completing the square and the discriminant answer different questions

Completing the square rewrites the quadratic around its turning point. Half the x coefficient, square it, and add and subtract it so the value is unchanged: x squared plus six x plus five becomes x plus three squared minus four. The bracket shows that the smallest value is negative four, reached at x equals negative three, which is the vertex. That form is useful when the question asks for a maximum, a minimum or a turning point rather than a crossing.

The discriminant, b squared minus four a c, answers how many real roots exist before you find them. A positive value gives two roots, zero gives one repeated root, and a negative value gives no real roots. It is a check on the graph and on the factorisation, not a substitute for them. A learner who knows all three forms can choose the one that fits the question instead of applying the only procedure they remember.

## See it

**maths.expression** · `x² + 5x + 6 = (x + 2)(x + 3)`

The same quadratic in expanded and factorised form. The factors are the two numbers that multiply to six and add to five.

*Expanding the right-hand side returns the left-hand side exactly. The roots are the values that make a bracket zero, so they are negative two and negative three, not positive two and positive three.*

**maths.expression** · `(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6`

Expanding multiplies every term in one bracket by every term in the other. The four products are x squared, two x, three x and six; the two x-terms combine into the middle term.

*Every term in the first bracket meets every term in the second. The two x-terms are different products that happen to add, which is why the middle coefficient is five.*

**maths.expression** · `x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac`

The discriminant is the part under the square root in the quadratic formula. Its sign decides how many times the parabola meets the x-axis.

*A positive discriminant gives two real roots, zero gives one repeated root, and a negative discriminant gives no real roots. The formula still works, but the square root of a negative number is not real.*

## Worked examples

**Solve x² + 5x + 6 = 0 by factorising.**

- Look for two numbers that multiply to six and add to five: two and three. — The constant term is the product of the two numbers in the brackets, and the x coefficient is their sum. Checking both conditions before writing the brackets prevents a pair that fits one but not the other.
- Write the quadratic as (x + 2)(x + 3) = 0. — Expanding gives back x squared plus five x plus six, so the factorised form is equivalent. The equation has not changed; only the way it is written has.
- Use the zero product property: x + 2 = 0 or x + 3 = 0, so x = −2 or x = −3. — A product is zero only when one of its factors is zero. Each bracket therefore gives a linear equation, and solving both gives both roots. The signs are negative because each bracket is set to zero, not to the number inside it.

Answer: x = −2 or x = −3

**A rectangle is five centimetres longer than it is wide and has an area of 24 square centimetres. Find its width.**

- Let the width be x, so the length is x + 5, and write the area equation x(x + 5) = 24. — Area is width times length. Naming the width first means the length can be written from the same variable, so the equation has one unknown rather than two.
- Expand and rearrange: x² + 5x − 24 = 0, then factorise as (x + 8)(x − 3) = 0. — The equation must equal zero before the zero product property can be used. The pair eight and negative three multiplies to negative twenty-four and adds to five, which matches the expanded form.
- Solve the factors: x = −8 or x = 3. Reject −8 because a width cannot be negative, so the width is 3 cm. — Both values solve the algebra, but only one describes the rectangle. Checking the answer against the situation is part of solving a modelled problem, not an optional extra.

Answer: The width is 3 cm, so the length is 8 cm.

**For x² − 6x + 10 = 0, use the discriminant. Say how many real roots it has. Explain what that means on the graph.**

- Write down a = 1, b = −6 and c = 10, then substitute into b² − 4ac. — The discriminant only works when the equation is in the form ax² + bx + c = 0. Reading the coefficients first, with their signs, prevents substituting +6 for b and changing the sign of the whole expression.
- Calculate Δ = (−6)² − 4(1)(10) = 36 − 40 = −4. — A negative discriminant is the square root of a negative number in the quadratic formula. No real number squares to −4, so the formula cannot produce a real root.
- The discriminant is −4, so there are no real roots and the parabola does not cross the x-axis; its vertex is above the axis. — The sign of the discriminant counts the crossings: positive gives two, zero gives one, negative gives none. The completed square x² − 6x + 10 = (x − 3)² + 1 makes the same fact visible, because the smallest value is 1 at x = 3.

Answer: The discriminant is −4, so there are no real roots and the parabola does not cross the x-axis.

## Wrong moves

**"If (x + 2)(x + 3) = 6, then x + 2 = 6 or x + 3 = 6."**

The zero product property works only when the product is zero. Six has many factor pairs, so a product of six does not force either bracket to equal six. The equation must be rearranged so one side is zero before the factors can be split.

Fix: Move every term to one side first, expand and simplify, then factorise the expression that equals zero. Only then set each factor to zero.

**"The roots of (x + 2)(x + 3) = 0 are positive two and positive three."**

The roots are the values that make each bracket zero. The bracket x plus two is zero when x is negative two, not positive two. Reading the numbers inside the brackets as the roots reverses every sign.

Fix: Set each bracket equal to zero and solve the resulting small equation. The sign of the root is the opposite of the number in the bracket.

**"A quadratic always has two solutions, so an answer with one root must be incomplete."**

A repeated root is still one value, and a negative discriminant gives no real roots at all. The number of real solutions is a property of the curve, not a rule that every quadratic must produce two different numbers.

Fix: Use the discriminant or the graph to decide how many real roots exist before solving. If the discriminant is zero, say there is one repeated root; if it is negative, say there are no real roots.

## Keep this

- A quadratic's roots are where its parabola meets the x-axis; it can have two, one or no real roots.
- Factorising turns a product equal to zero into two linear equations, because a product is zero only when a factor is zero.
- Completing the square reveals the turning point; the discriminant tells you how many real roots exist.
- In a modelled problem, solve the algebra and then reject any root the situation cannot allow.
