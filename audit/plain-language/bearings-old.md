# bearings — before

## Objectives
- Measure and state a bearing as a three-digit angle measured clockwise from north.
- Find the reverse bearing by adding or subtracting 180° and explain why the result is the opposite direction.
- Use a bearing with the sine or cosine rule to solve a navigation problem.
## Why this builds on what you know
- **When would you use the cosine rule rather than the sine rule?**
  When two sides and the included angle are known, or when all three sides are known and an angle is required.
- **In a triangle, two sides are 8 cm and 5 cm and the angle between them is 60°. Which rule finds the third side, and why?**
  The cosine rule: c² = a² + b² − 2ab cos C, because two sides and the included angle are known.
## Where it starts
A ship leaves port on a bearing of 060°. To return, it cannot simply steer 060° again; that would take it further away. The return bearing is 240°, the opposite direction. A bearing is not a slope or an angle from the horizontal; it is a clockwise turn from north, written with three digits so there is no ambiguity.
Bearings combine a convention with geometry. The convention is easy to state but easy to break: clockwise, from north, three digits. The geometry is the part that transfers: a there-and-back journey reverses direction by 180°, and a navigation triangle can be solved with the sine or cosine rule. This lesson keeps the convention visible at every step so a correct triangle is not reported with the wrong heading.
## The idea
### North is the reference, and clockwise is the direction
A bearing is measured clockwise from north. East is 090°, south is 180° and west is 270°. The three-digit format is not decoration: 045° and 45° mean the same angle, but the leading zero makes clear that the measurement is a bearing rather than an angle from some other line. A bearing is always between 000° and 360°.
To measure a bearing on a diagram, draw a north line at the point and measure clockwise from it. If the angle given is anticlockwise or measured from another line, convert it before using it. A common error is to measure from the horizontal because the page is wide; the north line, not the page, is the reference.
### The reverse bearing differs by 180°
If B is on a bearing of θ from A, then A is on the bearing θ + 180° from B, subtracting 360° if the result exceeds it. The two directions are opposite, so the line between them is the same line traversed in the other direction. For 060°, the reverse is 240°; for 310°, the reverse is 130°.
The reverse bearing is not always the sum of the two headings in a multi-leg journey. Each leg has its own bearing, and the return bearing applies to that leg. Drawing the north lines at each point prevents the error of carrying one bearing across a turn.
### Bearings become triangle problems
A navigation problem often gives two distances from a point and the angle between them, or two bearings and a distance. Convert the bearings into the interior angle of the triangle: the angle between two bearings from the same point is the difference between them. Then use the cosine rule for two sides and the included angle, or the sine rule when a matching pair is available.
The final bearing must be converted back from the triangle's angle. A triangle may give an interior angle of 40°, but the bearing could be 040°, 140° or 220° depending on which side of north the direction lies. Sketch the north lines and the direction before writing the three-digit answer. The sketch is the check that the triangle's geometry and the compass direction describe the same journey.
## See it
**maths.expression**
The reverse bearing is the opposite direction, so it differs by a half turn.
_For θ = 060°, the reverse is 240°. For θ = 310°, adding 180° gives 490°, and subtracting 360° gives 130°._
**maths.graph**
The angle between two bearings from the same point is the difference between them. That difference is the included angle in the navigation triangle.
_Subtract the smaller bearing from the larger when both are measured from the same north line. The triangle uses the interior angle, not the bearings themselves._
**maths.expression**
The cosine rule finds the distance between two positions when the two sides from the starting point and the included angle are known.
_For sides 8 km and 5 km with an included angle of 60°, c² = 64 + 25 − 40 = 49, so the distance is 7 km._
**maths.expression**
Measuring a bearing is a physical sequence. The north line is the reference, and the protractor is placed so that its zero is on north.
_A is at the origin and B is the point 5 km away on a bearing of 035°. The ray from A to B makes 35° with the north axis, turning clockwise toward east. The plotted point is approximately (2.87 east, 4.10 north); the positive ray is the bearing direction, not the whole infinite line._
## Worked examples
**A ship sails from A on a bearing of 060° to B. What is the bearing of A from B?**
- The reverse direction is a half turn from the original bearing. Travelling from B back to A means facing the opposite way along the same line, so the bearing changes by 180°.
- Add 180° to 060° to get 240°. The result is between 000° and 360°, so no adjustment is needed. It points southwest, opposite the original northeast direction.
- Write the answer with three digits: 240°. The three-digit convention distinguishes a bearing from an ordinary angle and keeps the format consistent.
Answer: The bearing of A from B is 240°.
**Two ships leave a port. One sails 8 km on a bearing of 030° and the other 5 km on a bearing of 090°. How far apart are they?**
- Find the angle between the two bearings: 090° − 030° = 60°. Both bearings are measured clockwise from the same north line, so their difference is the included angle at the port.
- Use the cosine rule with sides 8 and 5 and included angle 60°: c² = 64 + 25 − 2 × 8 × 5 × 0.5. The two routes form two sides of a triangle from the port, and the angle between them is known. The cosine rule gives the third side.
- c² = 89 − 40 = 49, so c = 7 km. The distance is the positive square root. It lies between the difference and the sum of the two sides, as the triangle inequality requires.
Answer: The ships are 7 km apart.
## Wrong moves
**"The reverse of a bearing of 060° is 120°, because you add 60° twice."**
Doubling the bearing does not reverse the direction. The opposite direction is a half turn, 180°, so 060° becomes 240°. Adding 60° gives a direction that is only 60° further around, not the way back.
Fix: Add or subtract 180° and adjust into the range 000° to 360°. Sketch both north lines to see that the return journey faces the opposite way.
**"A bearing can be measured anticlockwise from north if that is the smaller angle."**
The convention fixes the direction: clockwise from north. An anticlockwise angle describes a different point unless it is converted. Two people using different conventions can draw the same number in opposite directions.
Fix: Always measure clockwise from the north line. If an angle is given anticlockwise, subtract it from 360° before treating it as a bearing.
## Keep this
- A bearing is measured clockwise from north and written with three digits.
- The reverse bearing differs by 180°, adjusted into the range 000° to 360°.
- The angle between two routes from one point is the difference of their bearings.
- After solving the triangle, convert the interior angle back to a bearing using a north-line sketch.
