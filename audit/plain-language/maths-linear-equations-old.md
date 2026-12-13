# maths-linear-equations before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Solve a two-step linear equation by undoing operations in reverse order, and explain why each operation is applied to both sides.
- Solve an equation with unknowns on both sides by collecting the unknown terms on one side and the numbers on the other.
- Form a linear equation from a situation, solve it, and interpret the solution in the original context.

## Start here

A shop sells identical notebooks and a £5 pen. Maya buys three notebooks and the pen, and pays £20. How much is one notebook? You could try prices until the total works, but algebra gives a direct route: let the notebook cost x, write 3x + 5 = 20, and undo the two operations that built the left-hand side. Subtract the 5, divide by 3, and the notebook costs £5. The same two moves solve every equation of this shape.

## Why it matters

An equation is a claim that two expressions have the same value. The equals sign is a balance: if you change one side without changing the other, the claim is no longer the one you started with. Solving means performing the same operation on both sides until the unknown is alone. The operations are undone in reverse order because the expression was built in a certain order: x was multiplied by 3, then 5 was added, so the addition is undone first. This lesson also covers unknowns on both sides, brackets, and the substitution check that catches a mistake before it becomes an answer.

## The idea

### An equation is a balance, and every move must preserve it

The expression 3x + 5 is built from x by multiplying by 3 and then adding 5. The equation 3x + 5 = 20 says that the result of those operations is 20. To find x, we reverse the construction: remove the 5 that was added, then undo the multiplication by 3. Each move is an operation on a whole side, not a symbol crossing the equals sign. Subtracting 5 from the left alone would change the value of that side and destroy the equality.

This is why the same operation is applied to both sides. Adding 7 to both sides of 4x − 7 = 17 gives 4x = 24, and the two sides are still equal because the same amount was added to each. Dividing both sides by 4 gives x = 6. The logic is not a set of rules imposed on algebra; it is the behaviour of a balance, and it remains true whether the operation is addition, subtraction, multiplication or division by a non-zero number.

### Undo the operations in reverse order

Order matters. In 2x + 9 = 21, x was multiplied by 2 and then 9 was added. The last operation performed was the addition, so it is the first one undone: subtract 9 from both sides to get 2x = 12, then divide by 2 to get x = 6. If you divide by 2 first, you get x + 4.5 = 10.5, which is still true but has not isolated x; you then have to subtract 4.5, and the arithmetic is harder.

The same principle handles subtraction and negative coefficients. In 5 − 2x = 11, the x term is subtracted, so adding 2x to both sides is often the clearest first move: 5 = 11 + 2x. Subtract 11, divide by 2, and x = −3. There is more than one valid route, but every route must keep the equality and must end with the unknown alone. A route that produces a true statement about x is finished; a route that produces a number with x still in it is not.

### Unknowns on both sides: collect the unknown terms first

When x appears on both sides, the aim is to gather the unknown terms on one side and the numbers on the other. For 5x + 3 = 2x + 18, subtract 2x from both sides: 3x + 3 = 18. Then subtract 3: 3x = 15. Divide by 3: x = 5. The choice to subtract 2x rather than 5x is a judgement: subtracting the smaller coefficient leaves a positive x term, which is usually easier to work with, but either choice is valid if the arithmetic is correct.

Brackets add a step, but not a new principle. In 3(x + 2) = 15, you can expand first to get 3x + 6 = 15 and then solve, or divide both sides by 3 first to get x + 2 = 5. Both routes are correct. Expanding is safer when the bracket is more complicated or when there are brackets on both sides; dividing first is quicker when the bracket is multiplied by a factor that divides the other side exactly. The choice should be made by looking at the numbers, not by applying one routine to every equation.

### Substitute back: the check is part of the solution

A solution is a value that makes the original equation true. After finding x = 5 for 3x + 5 = 20, substitute 5 into the original left-hand side: 3 × 5 + 5 = 15 + 5 = 20, which matches the right-hand side. The check takes seconds and catches sign errors, arithmetic slips and mistakes made when collecting terms. It is especially important when the equation came from a word problem, because the algebra may be correct while the equation itself misrepresents the situation.

Substitution also shows why 'moving across and changing the sign' is incomplete advice. It happens to work for a term that is added or subtracted, because subtracting a term from both sides is equivalent to moving it across with the opposite sign. It does not describe what happens when the unknown is multiplied or divided, and it gives no reason for the operation. If you can name the operation and say why it is applied to both sides, you can solve equations that the shortcut was never designed for.

## See it

**maths.expression** · `3x + 5 = 20  →  3x = 15  →  x = 5`

Start with three bags and five weights balancing twenty weights. Take five weights from each pan, then share the remaining fifteen weights equally among the three bags.

*Each arrow is an operation applied to both sides. The balance is preserved at every step, so the final equation describes the same value of x as the first.*

**maths.expression** · `5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5`

With unknowns on both sides, subtract the smaller x term first. The unknown terms are then on one side and the constants on the other.

*Subtracting 2x from both sides removes the x term from the right without changing the equality. The remaining equation is a two-step equation.*

**maths.expression** · `3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   or   x + 2 = 5  →  x = 3`

A bracket can be expanded or divided away. Both routes reach the same value because both apply a valid operation to the whole equation.

*The two routes look different but use the same balance. Choosing the shorter route is a judgement about the numbers, not a different rule.*

## Worked examples

**Solve 4x − 7 = 17.**

- Add 7 to both sides: 4x = 24. — The expression was built by multiplying by 4 and then subtracting 7. Addition undoes the subtraction, and doing it to both sides preserves the balance.
- Divide both sides by 4: x = 6. — Dividing by 4 undoes the multiplication by 4. The unknown is now alone, so the value is 6.
- Check by substitution: 4 × 6 − 7 = 24 − 7 = 17. — The original right-hand side is 17, so the value satisfies the original equation. A check that reproduces the other side confirms the solution rather than merely repeating the working.

Answer: x = 6

**Solve 5x + 3 = 2x + 18.**

- Subtract 2x from both sides: 3x + 3 = 18. — Collecting the unknown terms on one side turns the equation into the two-step form already solved. Subtracting 2x from both sides is a valid operation on the whole of each side.
- Subtract 3 from both sides: 3x = 15. — The constant 3 is now the only operation left on the x term, so subtraction isolates 3x.
- Divide both sides by 3: x = 5. — Dividing by the coefficient leaves x alone. The solution is 5.
- Check: 5 × 5 + 3 = 28 and 2 × 5 + 18 = 28. — Both sides of the original equation give 28, so x = 5 satisfies the equation and the working is consistent.

Answer: x = 5

## Wrong moves

**"You can subtract a number from one side of an equation as long as you do the same thing later."**

The equals sign asserts that the two sides have the same value at every step. Changing one side alone makes that assertion false, so the equation you solve afterwards is a different equation. The answer may look tidy, but it does not satisfy the original.

Fix: Perform each operation on the whole of both sides, and record it on both sides in your working. The substitution check will expose a one-sided operation immediately.

**"When a term moves across the equals sign, it always changes sign; that is the rule for solving."**

Changing sides is not an operation. The rule is that the same operation is applied to both sides. For an added term, subtracting it from both sides happens to look like moving it across with the opposite sign, which is why the shortcut survives. It does not explain division, multiplication or brackets, and it gives no reason to check.

Fix: Name the inverse operation and apply it to both sides. 'Subtract 5 from both sides' is a reason; 'move the 5 across' is a description of the result.

**"3(x + 2) means 3x + 2, because the 3 only multiplies the x."**

The bracket groups x + 2 as a single quantity, and the 3 multiplies that whole quantity. Expanding gives 3x + 6. Missing the 6 changes the equation and produces an answer that fails the check.

Fix: Multiply every term inside the bracket by the factor outside it. A quick numerical test with x = 1 shows the difference: 3(1 + 2) = 9, while 3 × 1 + 2 = 5.

## Keep this

- An equation is a balance: every operation must be applied to the whole of both sides.
- Undo operations in reverse order, so for 3x + 5 = 20 subtract 5 before dividing by 3.
- With unknowns on both sides, collect the unknown terms on one side and the constants on the other, then solve the resulting two-step equation.
- Substitute the answer into the original equation; the check is part of solving, not an optional extra.
