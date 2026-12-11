# Loci & constructions (`loci-constructions`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `area-perimeter`, `angles-lines`
- Curriculum: GCSE Mathematics, geometry: loci and standard compass-and-straight-edge constructions
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 376
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Describe the locus of points at a fixed distance from a point, a line or two points.**
   - Evidence of success: The learner states that a fixed distance from a point gives a circle and a fixed distance from a line gives a pair of parallel lines, and draws the boundary accurately.
2. **Construct the perpendicular bisector of a segment and the angle bisector of an angle with compasses and a straight edge.**
   - Evidence of success: The learner describes the equal-radius arcs from both endpoints and the line through their intersections, and verifies that points on it are equidistant.
3. **Combine two loci to solve a region problem and describe the boundary of the solution.**
   - Evidence of success: For a point 5 m from a hedge and 3 m from a tap, the learner intersects the parallel line and circle and describes the feasible region.

## Declared prior knowledge and check

Concept ids: `area-perimeter`, `angles-lines`

- **d1:** A rectangular garden is 8 m long and 5 m wide. What is its area, and what is its perimeter?
  - Expected answer: Area = 8 × 5 = 40 m². Perimeter = 2(8 + 5) = 26 m.
  - Targets: area-perimeter
- **d2:** Two straight lines cross. One of the four angles is 40°. What are the other three angles, and why?
  - Expected answer: The vertically opposite angle is 40°. The other two are 140° each, because angles on a straight line add to 180°.
  - Targets: angles-lines

## Introduction

**Hook:** A gardener can plant a tree anywhere that is exactly 5 metres from a wall and 3 metres from a tap. The first condition alone gives two parallel lines, one on each side of the wall. The second gives a circle around the tap. The possible positions are where the circle crosses those lines, not the whole shaded area. A locus is the boundary described by a rule, and combining rules means intersecting boundaries.

**Why it matters:** Loci are often reduced to a list of shapes to recognise. The list is useful, but the reasoning is what transfers: a fixed distance from a point is a circle because every radius is equal; a fixed distance from two points is a perpendicular bisector because every point on it is equidistant. The constructions produce those loci exactly, which is why compasses are used rather than measuring with a ruler.

## Explanation

### A locus is a set defined by a condition

A locus is every point that satisfies a stated rule, not a single point and not the region inside the boundary. “Exactly 4 cm from A” is a circle of radius 4 cm. “No more than 4 cm from A” is the filled disc, including its boundary. The word “exactly” gives a curve; “at most” gives a region. Read the inequality before drawing.

The distance from a line is measured perpendicularly. Points a fixed distance from a straight line form two parallel lines, one on each side. If the line is a segment rather than an infinite line, the ends also produce semicircles, because a point beyond the end can be closest to the endpoint rather than to the segment. The shape changes at the ends, and a complete locus accounts for that.

### Equal distances produce bisectors

The perpendicular bisector of AB is the set of points equidistant from A and B. Every point on it forms an isosceles triangle with A and B, so the two distances are equal. The construction uses arcs of the same radius from A and B; the two intersections define the line. A point not on the line is closer to one endpoint, which is why the boundary is exact.

The angle bisector is the set of points equidistant from the two arms of an angle. A point on the bisector has the same perpendicular distance to each arm. The compass construction marks equal distances along the arms and intersects arcs from those marks, producing a line that splits the angle equally.

### Combine loci by intersecting their boundaries

When a point must satisfy two conditions, each condition gives a locus and the solution is their intersection. “5 m from the wall and 3 m from the tap” means the circle around the tap meets the parallel lines at particular points. If the conditions are inequalities, the solution is the overlap of regions, and the boundary is made of pieces of each locus.

A region problem needs a clear final description: which boundary arcs and line segments enclose it, and which side of each boundary is included. Shading the wrong side is a common error even when the construction is accurate. Testing one point inside the proposed region against both conditions is a quick check that the shading matches the rule.

## Representations

### r1 — `maths.expression`

The locus of points at a fixed distance r from a point O is a circle. The distance condition is the definition of the radius.

```text
locus = {P : OP = r}
```

Caption: For r = 3 cm, every point on the circle is exactly 3 cm from O. The interior is not part of the locus unless the condition says “at most”.

### r2 — `maths.expression`

The perpendicular bisector is defined by equal distances to the two endpoints. The construction creates that equality with equal-radius arcs.

```text
locus = {P : PA = PB}
```

Caption: Every point on the perpendicular bisector of AB is equidistant from A and B. The line crosses AB at its midpoint at a right angle.

### r3 — `maths.graph`

Combining a circle and a parallel-line locus gives intersection points or arcs. The solution is the overlap, not the union, when both conditions must hold.

```text
5 m from a wall: two parallel lines; 3 m from a tap: a circle; solution = intersections
```

Caption: The circle may meet each parallel line twice, once or not at all. The number of intersections is part of the answer.

### r4 — `maths.expression`

A compass-and-straight-edge construction is a sequence of equal-distance steps, not a measured guess. The sequence below builds the perpendicular bisector of AB.

```text
1. Open the compass to more than half of AB.
2. With the point on A, draw an arc above and below AB.
3. With the same radius and the point on B, draw arcs cutting the first pair at X and Y.
4. Draw the straight line through X and Y.
5. Check: XA = XB and YA = YB; the line meets AB at its midpoint at 90°.
```

Caption: The equal radius is what guarantees XA = XB and YA = YB. The straight edge only joins the two intersections; it does not measure. A learner who cannot draw with a compass can follow the same equal-distance argument from the written sequence.

## Worked examples

### w1: Describe and construct the locus of points equidistant from two points A and B.

1. **Move:** Open the compass to more than half of AB and draw arcs of the same radius from A and from B, above and below the segment.
   - **Why:** Equal radii guarantee that each intersection is the same distance from A and from B. The radius must be large enough for the arcs to meet.
2. **Move:** Join the two intersection points with a straight line.
   - **Why:** Both intersections satisfy PA = PB, and the line through them is the perpendicular bisector of AB.
3. **Move:** Check a point on the line: its distances to A and B are equal, and the line crosses AB at its midpoint at 90°.
   - **Why:** The construction is exact because it uses equal distances, not measurement. The check confirms both the equidistance and the right angle.

**Answer:** The perpendicular bisector of AB, constructed from equal-radius arcs and checked at the midpoint.

### w2: A point must be 5 m from a straight hedge and 3 m from a tap. Describe the possible positions.

1. **Move:** The hedge condition gives two parallel lines 5 m from the hedge, one on each side.
   - **Why:** Distance from a line is measured perpendicularly, so every point on each parallel line is exactly 5 m away.
2. **Move:** The tap condition gives a circle of radius 3 m centred on the tap.
   - **Why:** A fixed distance from a point is the definition of a circle. The circle is the boundary, not the filled disc.
3. **Move:** The possible positions are the intersections of the circle with the two parallel lines.
   - **Why:** Both conditions must hold, so the solution is the intersection. The circle may meet each line twice, once or not at all.

**Answer:** The intersection points of the 3 m circle with the two lines 5 m from the hedge.

## Misconceptions taught

### m1

- **Belief:** The locus of points 3 cm from a point is a filled circle of radius 3 cm.
- **Why it fails:** “Exactly 3 cm” describes the boundary, not the interior. A point 1 cm from the centre is not 3 cm away, so it does not satisfy the condition. The filled disc answers “at most 3 cm” instead.
- **Correction:** Read the condition as an equality or an inequality. Draw the circle for “exactly” and shade the disc only for “at most” or “within”.
- **Contrast:** wrong: Shade the whole disc for “3 cm from A”. · right: Draw the circle of radius 3 cm for “exactly 3 cm from A”.

### m2

- **Belief:** The perpendicular bisector is any line through the midpoint of AB.
- **Why it fails:** Many lines pass through the midpoint, but only one is perpendicular to AB. A slanted line through the midpoint gives different distances to A and B for most of its points, so it does not satisfy the equidistance condition.
- **Correction:** Construct equal-radius arcs from both endpoints and join their intersections. The resulting line is both perpendicular to AB and through its midpoint.
- **Contrast:** wrong: Draw any line through the midpoint. · right: Draw the line through the two arc intersections, perpendicular to AB.

## Guided practice

### p1

- **Prompt:** What is the locus of points exactly 4 cm from a point P?
- **Hint:** A fixed distance from one point traces a familiar curve.
- **Answer:** A circle of radius 4 cm centred on P.
- **Feedback:** correct: You described the boundary, not the filled region. · incorrect: Every point at the same distance from a centre lies on a circle. The locus is the circle of radius 4 cm.

### p2

- **Prompt:** What is the locus of points equidistant from two intersecting lines?
- **Hint:** Think about the angle between the lines and the line that splits it.
- **Answer:** The two angle bisectors of the angles formed by the lines.
- **Feedback:** correct: You included both bisectors, not only one. · incorrect: Two intersecting lines form four angles; the points equidistant from both lines lie on the two angle bisectors.

### p3

- **Prompt:** A point must be within 2 m of a wall and within 3 m of a post. Describe the region.
- **Hint:** Each “within” gives a region; the answer is their overlap.
- **Answer:** The strip within 2 m of the wall intersected with the disc of radius 3 m around the post.
- **Feedback:** correct: You intersected the two regions rather than adding their boundaries. · incorrect: Both conditions must hold, so the solution is the overlap of the strip and the disc, not the union of the two shapes.

## Assessment

### a1 — `short-answer`

- **Prompt:** A point is exactly 6 cm from a fixed point P. Describe its locus and state whether the point 3 cm from P is included.
- **Model answer:** A circle of radius 6 cm centred on P. The point 3 cm from P is not included, because it is not exactly 6 cm away.
- **Marking criteria:** Names a circle centred on P. · Uses radius 6 cm and distinguishes exactly from within. · Rejects the 3 cm point because it does not satisfy the equality.

### a2 — `short-answer`

- **Prompt:** A point is equidistant from two intersecting lines. How many locus lines are there, and what are they called?
- **Model answer:** Two angle bisectors: one for each pair of vertically opposite angles formed by the lines.
- **Marking criteria:** States that there are two locus lines. · Names them as angle bisectors. · Connects each bisector to equal perpendicular distances from the two lines.

### a3 — `constructed-response`

- **Prompt:** Explain why every point on the perpendicular bisector of AB is equidistant from A and B, and why the construction with equal-radius arcs produces that line.
- **Model answer:** A point on the perpendicular bisector forms two right triangles with the midpoint of AB; the triangles have equal legs and share the perpendicular, so their hypotenuses are equal. The compass construction draws equal-radius arcs from A and B, so each intersection is the same distance from both endpoints. Joining the two intersections gives the line of all such points.
- **Marking criteria:** Explains the equal distances using the midpoint and right triangles. · Describes the equal-radius arcs from both endpoints. · Connects the two arc intersections to the perpendicular bisector.

### a4 — `short-answer`

- **Prompt:** A point must be within 3 m of a straight wall and within 4 m of a post. Describe the region and name both boundary loci.
- **Model answer:** The wall condition gives the strip within 3 m of the wall, bounded by two parallel lines. The post condition gives the disc of radius 4 m around the post, bounded by a circle. The region is the overlap of the strip and the disc. Its boundary is the parts of the two parallel lines that lie inside the disc, together with the circle arc that lies inside the strip.
- **Marking criteria:** Names the two parallel lines for the wall condition. · Names the circle of radius 4 m as the boundary of the post condition. · Intersects the strip with the disc and describes which boundary pieces remain.

### a5 — `constructed-response`

- **Prompt:** Describe, step by step, how to construct the angle bisector of ∠ABC with compasses and a straight edge. Explain why the same radius must be used from D and E, and why the ray BF bisects the angle.
- **Model answer:** Step 1: place the compass point at B and draw an arc that cuts BA at D and BC at E. Step 2: with the compass point at D, draw an arc inside the angle; with the same radius and the compass point at E, draw a second arc that cuts the first at F. Step 3: draw the ray BF. The same radius from D and E makes DF = EF, while BD = BE because they are radii of the first arc. Triangles BDF and BEF therefore have three pairs of equal sides, so they are congruent and the angles at B are equal. BF is the angle bisector. Every point on BF is equidistant from the two arms of the angle.
- **Marking criteria:** Draws an arc from B cutting both arms at D and E. · Draws equal-radius arcs from D and E intersecting at F. · Draws BF and states that it is the bisector. · Explains congruence or equal distances to justify why the angles are equal.

## Transfer

### t1

- **Prompt:** A drone must stay at least 50 m from a building and at most 120 m from its controller. Describe the feasible region, name the two boundary loci, and explain how you would test whether a proposed point is allowed.
- **Why it transfers:** The lesson combines exact-distance loci. The drone uses inequalities and a safety region, so the learner must distinguish boundaries from shaded areas and test a point against both conditions.
- **Answer:** The building condition gives the region outside a 50 m boundary around the building; the controller condition gives the disc of radius 120 m around the controller. The feasible region is the overlap: inside the controller's circle but outside the building's exclusion zone. Test a point by measuring its shortest distance to the building (at least 50 m) and its distance to the controller (at most 120 m); both must hold.
- **Marking:** Names the exclusion boundary around the building and the circle around the controller. · Intersects the two regions rather than adding them. · Tests a point against both inequalities, including the boundary conditions.

## Retrieval

- **x1 (next-day):** What is the locus of points 5 cm from a straight line? — answer: Two parallel lines, one on each side, 5 cm from the line.
- **x2 (week-later):** What does the perpendicular bisector of AB contain? — answer: Every point equidistant from A and B; it crosses AB at its midpoint at a right angle.
- **x3 (month-later):** How do you combine two loci when both conditions must hold? — answer: Intersect them; the solution is the set of points satisfying both conditions.

## Summary

- A locus is the set of points satisfying a rule; an equality gives a boundary, an inequality gives a region.
- A fixed distance from a point is a circle; from a line it is two parallel lines.
- Equidistance from two points gives the perpendicular bisector; from two lines, the angle bisectors.
- Combine loci by intersecting them and test a point to confirm the shading.

## Accessibility alternatives

- **screen-reader:** Every expression, table and trace is also stated in words, so a reader who cannot see the layout still hears what each part represents.
- **motor:** Answers are typed into ordinary fields or selected with standard buttons; no dragging, drawing or timed pointer movement is required.
- **dyslexia:** Working is split into short labelled lines, and a new term is defined where it first appears rather than in a separate glossary.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- curriculum-citation: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

