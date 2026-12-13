# maths-straight-lines before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Find the gradient of a line from its equation or from two points, and explain what the gradient measures.
- Identify the gradient and y-intercept from y = mx + c, and distinguish the y-intercept from the x-intercept.
- Find the equation of a straight line through two points or through one point with a given gradient.
- Recognise parallel and perpendicular gradients and use them to solve a simple geometric or modelling problem.

## Start here

A taxi charges £3 to start the journey and £2 for each kilometre. The fare for d kilometres is 3 + 2d. For 1 km it is £5, for 2 km £7, for 3 km £9, and those points lie on a straight line. The £3 is where the line starts when d = 0; the £2 is how much the fare climbs for each extra kilometre. Every straight-line equation carries those two pieces of information, even when the situation is not a taxi.

## Why it matters

A graph is a compact record of a relationship, and the equation is the rule that produced it. Learners who only plot points can describe what a line looks like but cannot answer why it crosses the axis where it does or how two lines meet. Separating the gradient from the intercept gives a line two independent dials: one changes its steepness, the other lifts or lowers it without tilting it. That separation is used whenever a rate is compared, a cost is modelled or a graph in science is interpreted.

## The idea

### The gradient is a rate, not a slant to describe by eye

The gradient measures how much the vertical coordinate changes when the horizontal coordinate increases by one. It is calculated as the change in y divided by the change in x, often called rise over run. Through the points (2, 5) and (6, 13), the change in y is 13 − 5 = 8 and the change in x is 6 − 2 = 4, so the gradient is 8 ÷ 4 = 2. The line rises two units for every one unit it moves right.

The order of subtraction matters. Using the first point first in both differences gives the same result as using the second point first in both; reversing only one difference changes the sign. The gradient is negative when the line falls from left to right, zero when it is horizontal, and undefined when it is vertical because the run is zero. A vertical line is not a function of x and cannot be written in the form y = mx + c.

Because the gradient is a rate, its units come from the axes. A distance–time graph with distance in metres and time in seconds has a gradient in metres per second. A cost–quantity graph has a gradient in pounds per item. Reading the gradient as a number without its units hides what the line actually claims about the situation.

### The intercept says where the line starts, not where it crosses the other axis

In y = mx + c, the value c is the y-coordinate when x = 0, so the line crosses the vertical axis at (0, c). For y = 3x − 4, the line crosses the vertical axis at −4. The horizontal crossing is a different question: it is where y = 0, so solve 3x − 4 = 0 to get x = 4/3. The two intercepts are usually different numbers, and calling both of them c is a reliable source of error.

The value m is the gradient, and it is the coefficient of x because each increase of one in x adds one more copy of m to y. If m is positive the line climbs; if m is negative it falls. Changing c moves the whole line up or down without changing its steepness, while changing m tilts the line about its intercept. Two lines with the same m and different values of c are parallel because they rise at the same rate and never meet. If m and c are both the same, the equations describe the same line, so every point is shared; that is a coincident pair, not a parallel pair.

A horizontal line has equation y = c, which is the same as y = 0x + c. Its gradient is zero because the vertical coordinate does not change. A vertical line has equation x = a; it has no gradient in the y = mx + c sense, and its slope is described as undefined rather than as infinite. Keeping those two special cases separate prevents a formula from being applied where it does not exist.

### Two points determine the line, and one point plus a gradient does too

If two points are known, the gradient is found first and then substituted into y = mx + c using either point. For (1, 3) and (4, 9), the gradient is (9 − 3) ÷ (4 − 1) = 2. Substituting x = 1 and y = 3 into y = 2x + c gives 3 = 2 + c, so c = 1. The equation is y = 2x + 1, and checking the other point gives 2 × 4 + 1 = 9.

If one point and the gradient are known, only the intercept remains unknown. A line with gradient −3 through (2, 7) satisfies 7 = −3 × 2 + c, so c = 13 and the equation is y = −3x + 13. The same substitution works whichever point is chosen; if the two points give different values of c, the gradient was calculated incorrectly.

Parallel lines share the same gradient because they rise at the same rate. Perpendicular lines have gradients whose product is −1, so a line perpendicular to y = 2x + 1 has gradient −1/2. The negative sign turns the climb into a fall, and the reciprocal makes the angle turn by a right angle rather than merely becoming less steep. This relationship is a fact about the geometry, not a convention to memorise separately.

### A graph is a comparison you can read

Two straight lines can be compared by their equations. If one tariff is 5 + 0.2d and another is 2 + 0.5d, the first has a higher starting charge but a lower rate per kilometre. Setting the expressions equal gives 5 + 0.2d = 2 + 0.5d, so 3 = 0.3d and d = 10. At 10 km the tariffs are equal; below 10 km the second is cheaper, and above 10 km the first is cheaper. The intersection point is the answer to a real question, not just a coordinate.

The same reading applies to scientific graphs. A distance–time graph's gradient is speed, and a flat section means the object is stationary. A velocity–time graph's gradient is acceleration, and the area under it is displacement. The straight-line equation is the bridge between the picture and the quantities, which is why the gradient and intercept must be read with their units and their meaning.

A graph can mislead if its axes are not read carefully. A line that looks steep may have a small gradient if the vertical scale is compressed, and a line that looks flat may have a large gradient if the horizontal scale is stretched. The numbers on the axes are part of the evidence. The equation is independent of the drawing, so it is the more reliable description when the two disagree.

## See it

**maths.expression** · `y = 2x + 1   ·   gradient 2   ·   y-intercept 1   ·   through (0, 1)`

The equation names the starting value and the rate. The coefficient of x is the gradient, and the constant is the value at x = 0.

*The line rises two units for every one unit across and crosses the vertical axis at 1. The horizontal crossing is found separately by solving 2x + 1 = 0, which gives x = −1/2.*

**maths.graph** · `points (1, 3) and (4, 9)   ·   rise 6   ·   run 3   ·   gradient 6 ÷ 3 = 2`

The rise/run triangle is the definition of gradient drawn on the line. The vertical leg is the change in y and the horizontal leg is the change in x.

*The triangle does not change the line; it makes the division visible. A line that climbs six units over three has the same gradient as one that climbs two over one.*

**maths.expression** · `y = 2x + 1   ·   perpendicular gradient = −1/2   ·   2 × (−1/2) = −1`

A perpendicular gradient is the negative reciprocal. The product of the two gradients is −1, which is the algebraic signature of a right angle.

*The perpendicular line falls half a unit for every unit across. Its negative sign and reciprocal size are both necessary; changing only one of them does not produce a right angle.*

**maths.expression** · `5 + 0.2d = 2 + 0.5d   →   3 = 0.3d   →   d = 10`

Two lines meet where their y-values are equal. Solving that equation gives the x-coordinate of the intersection, and either original equation gives the y-coordinate.

*At 10 km both tariffs charge the same amount. The equation of each line is a claim about cost, and the intersection is the distance at which the claims agree.*

## Worked examples

**Find the equation of the straight line through the points (1, 3) and (4, 9).**

- Find the gradient: (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2. — The gradient is the change in y divided by the change in x, using the points in the same order in both differences.
- Substitute the gradient and one point into y = 2x + c. Using (1, 3): 3 = 2 × 1 + c, so c = 1. — The point lies on the line, so its coordinates must satisfy the equation. Substituting them leaves only the intercept unknown.
- Write the equation y = 2x + 1 and check the other point: 2 × 4 + 1 = 9. — The second point was not used to find c, so it is an independent check that the equation describes the same line.

Answer: y = 2x + 1

**For the line y = −3x + 12, state the gradient and both intercepts, and describe where the line crosses each axis.**

- Read the gradient from the coefficient of x: the gradient is −3. — In y = mx + c the number multiplying x is the gradient, including its negative sign, which means the line falls from left to right.
- The y-intercept is 12, so the line crosses the vertical axis at (0, 12). — The constant is the value of y when x is zero, which is exactly the vertical-axis crossing.
- Solve −3x + 12 = 0 to find the x-intercept: −3x = −12, so x = 4, and the line crosses the horizontal axis at (4, 0). — The horizontal crossing is where y is zero, so the equation must be solved rather than read from the constant.

Answer: gradient −3; y-intercept (0, 12); x-intercept (4, 0)

**A phone contract costs £12 per month plus £0.10 per gigabyte. A second costs £20 per month with no data charge. Find the equation for each total monthly cost for g gigabytes and determine when the first is cheaper.**

- Write the first cost as 12 + 0.10g and the second as 20. — The fixed monthly charge is the intercept and the per-gigabyte charge is the gradient; the second contract has zero gradient because its cost does not change with data.
- Set the expressions equal: 12 + 0.10g = 20, so 0.10g = 8 and g = 80. — The equality gives the usage at which the two total costs are the same, which is the boundary between one being cheaper and the other being cheaper.
- Test a value below 80, such as 50: the first costs 17 and the second 20, so the first is cheaper below 80 gigabytes. Above 80 the first is more expensive. — The comparison either side of the intersection confirms the direction; testing only the intersection does not say which side is cheaper.

Answer: First: 12 + 0.10g; second: 20; the first is cheaper for g < 80 gigabytes.

## Wrong moves

**"The gradient is run divided by rise."**

Reversing the division inverts every gradient, so a steep line is reported as shallow. A line through (0, 0) and (2, 6) rises six for a run of two, so its gradient is 3. Run divided by rise gives 1/3, which would describe a much shallower line. The vertical change must be on top because gradient measures change in y per unit change in x.

Fix: Write rise over run, then substitute the two differences. Check with one step: moving one unit right should change y by the gradient, so a line that climbs six over two climbs three over one.

**"The number c in y = mx + c is the x-intercept."**

The constant c is the value of y when x = 0, so it is the vertical-axis crossing. For y = 2x + 4, the line crosses the vertical axis at 4, not the horizontal axis. The horizontal crossing is where y = 0, which solves to x = −2. Confusing the two puts the intercept on the wrong axis and changes every sketch.

Fix: Substitute x = 0 to find the y-intercept, and substitute y = 0 to find the x-intercept. The two questions produce different equations and usually different numbers.

**"A perpendicular line has the reciprocal gradient, without changing the sign."**

A reciprocal alone keeps the line climbing when it should fall, so the angle is not a right angle. The gradients of perpendicular lines multiply to −1, which requires both the reciprocal and the sign change. A line perpendicular to y = 3x has gradient −1/3, not 1/3.

Fix: Flip the gradient and change its sign, then check the product: 3 × (−1/3) = −1. If the product is not −1, the lines are not perpendicular.

## Keep this

- A straight line is a starting value plus a constant rate: y = mx + c, where m is the gradient and c is the y-intercept.
- Gradient is the change in y divided by the change in x; it is a rate and carries the units of the axes.
- The y-intercept is the value at x = 0; the x-intercept is found by solving y = 0 and is usually a different point.
- Two points determine a line: find the gradient first, then substitute one point to find the intercept.
- Parallel lines share a gradient; perpendicular gradients multiply to −1; an intersection is where two equations give the same y.
