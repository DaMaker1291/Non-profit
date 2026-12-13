# order-ops before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Evaluate an expression with several operations, explaining why the multiplication is carried out before the addition.
- Apply the rank order including brackets, and treat multiplication and division as equal rank evaluated from left to right.
- Insert brackets into an expression so that it takes a required value.

## Start here

Two people read the same three numbers and get different answers: one says two plus three times four is twenty, the other says it is fourteen. Neither has made an arithmetic slip. They disagree about which operation happens first, and a written expression has no tone of voice to settle it.

## Why it matters

So the order of operations is a convention, published and shared, and it exists to make an expression mean exactly one thing. The convention is not arbitrary: multiplication is kept as a single amount because that is what it already describes, and brackets are the way a problem says which amount it means. Learn the reasons and the rule stops needing to be memorised.

## The idea

### A convention, because an expression must mean one thing

An expression with more than one operation has to mean the same thing to everybody, so the order in which the operations are carried out is an agreed convention rather than a personal preference. Without it, two people could read two plus three times four and honestly disagree: one gets twenty by working left to right, the other gets fourteen by multiplying first. An agreed order removes that ambiguity, and every calculator and spreadsheet obeys the same one.

The reason multiplication binds more tightly is not arbitrary. Three times four is a single amount — twelve, made of four groups of three — and the two in front of it is added to that amount once. Reading left to right treats the three as something to add rather than as part of a group, which is why it overcounts. The convention protects the grouping the multiplication already expresses.

### Brackets first, then powers, then multiplying and dividing

The order is brackets, then powers, then multiplication and division, then addition and subtraction. Work inside the innermost brackets first, because a bracket exists to say that this part is one amount. Powers come next, since a power is a multiplication of equal factors written compactly. Multiplication and division then share the same rank, and addition and subtraction share the rank below them; where two operations share a rank, work from left to right.

A power is a shorthand for repeated multiplication: 2³ means 2 × 2 × 2, which is 8. Because the power is one amount, it is evaluated before the multiplication around it. In 3 + 2³ × 2, the 2³ is 8, then 8 × 2 is 16, and the 3 is added once to give 19. The exponent applies only to the base immediately below it, not to the whole expression.

Sharing a rank matters more than it looks. Twelve divided by three times two is eight, not two, because the division runs first and the multiplication second: the two is not underneath the division sign. Subtraction behaves the same way — ten minus three minus two is five, since the first subtraction leaves seven and the second takes two from it. Read the expression as a sequence of steps at each rank rather than as a list of symbols.

### Brackets are a tool you can add, not only a rule you obey

Brackets do not merely have to be respected; they can be written. The numbers two, three and four give fourteen when the multiplication runs first and twenty when the addition is bracketed, so the same numbers carry different values depending on the grouping. Writing a bracket is how a problem states which quantity it means, and substituting the numbers back after bracketing is how a learner confirms the value was not changed by accident.

That makes brackets a tool for solving rather than a rule to survive. Given a target value, a learner can ask which grouping produces it: if three plus four times five must equal thirty-five, the addition has to be bracketed, because only the bracketed form adds first. Working backwards from the target is exactly the reasoning used when a question asks where a bracket belongs, and it is the step most often skipped.

## See it

**maths.expression** · `2 + 3 × 4 = 14`

Two plus three times four, unbracketed: the multiplication is one amount of twelve.

*The product is a single quantity, so the two is added once to twelve rather than to the three.*

**maths.expression** · `(2 + 3) × 4 = 20`

The same three numbers with the addition bracketed: five is now the single amount.

*The bracket changes which quantity is a group, and the value changes with it. Neither form is wrong; they answer different questions.*

**maths.expression** · `12 ÷ 3 × 2 = 8`

Equal rank, read left to right: divide first, then multiply what is left.

*Four is produced by the division, and the two multiplies that four. Reading the two as part of the divisor would give two instead.*

## Worked examples

**Work out 2 + 3 × 4.**

- Find the multiplication first: 3 × 4 = 12, because it is one grouped amount. — Multiplication binds tighter than addition, so the product is a single quantity rather than two numbers to be handled in turn.
- Add the 2 to that amount: 2 + 12 = 14. — Only one addition remains, and it applies to the whole product rather than to the three on its own.
- Compare the other reading: (2 + 3) × 4 = 20, which is why a bracket has to be written when that value is meant. Unbracketed, the value is 14. — Seeing both values shows that a bracket is a claim about grouping, not decoration added for tidiness.

Answer: 14

**Work out 36 ÷ (2 + 4) × 3.**

- Evaluate the bracket first: 2 + 4 = 6. — The bracket states that the sum is a single amount, and it is that amount which gets divided.
- Divide: 36 ÷ 6 = 6. — Division and multiplication share a rank, so the division standing on the left runs before the multiplication on the right.
- Multiply the result by 3: 6 × 3 = 18, and check by reversing: 18 ÷ 3 × 6 = 36. — The reverse returns the starting number, which confirms both the rank order and the bracket together.

Answer: 18

**Work out 3 + 2³ × 2.**

- Evaluate the power first: 2³ = 2 × 2 × 2 = 8. — A power is a compact multiplication, so it is one amount and outranks the multiplication and addition around it.
- Multiply the 8 by 2: 8 × 2 = 16. — Multiplication outranks addition, so the product is completed before the 3 is added.
- Add the 3 to the product: 3 + 16 = 19. — The 3 is outside the product, so it is added once to the whole amount, not to the base of the power.

Answer: 19

## Wrong moves

**"Work left to right through any expression, so 2 + 3 × 4 = 20."**

Left to right is only the tie-break between operations of the same rank. Multiplication outranks addition because the product is already a grouped amount of twelve, and the two is added to that amount once. Applying the tie-break too early adds the two to the three, which is a different expression from the one written.

Fix: Scan the expression for the highest rank present before doing anything: brackets, then powers, then multiplication and division. Only use left to right when two operations share that rank.

**"Division outranks multiplication, so 12 ÷ 3 × 2 = 2."**

Division and multiplication have the same rank; neither is stronger. Twelve divided by three is four, and multiplying that four by two gives eight. Reading the two as part of the divisor turns the expression into twelve divided by six, which is a different question with a different answer.

Fix: Treat multiplication and division as one rank and work along the expression from left to right within it. A division sign applies only to the number immediately after it, never to a following multiplication.

## Keep this

- An expression has one agreed reading, so everyone who evaluates it gets the same value.
- Brackets come first, then powers, then multiplication and division, then addition and subtraction.
- Multiplication and division share a rank, and so do addition and subtraction: within a rank, work left to right.
- Brackets can be added to say which amount you mean, and working back from a target value shows where they belong.
