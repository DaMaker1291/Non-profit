# Light & optics (`light-optics`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `waves-basics`, `trig-ratios`
- Curriculum: GCSE Physics, waves: reflection, refraction, lenses and total internal reflection
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 382
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Apply the law of reflection and explain refraction in terms of a change of wave speed.**
   - Evidence of success: The learner states that the angle of incidence equals the angle of reflection and explains that light bends towards the normal when it slows down.
2. **Calculate the critical angle for a water–air boundary using sin C = 1/n.**
   - Evidence of success: For water with refractive index 1.33, the learner calculates a critical angle of about 48.8°.
3. **Use the lens equation to find an image distance and interpret the result.**
   - Evidence of success: For an object 30 cm from a converging lens of focal length 10 cm, the learner finds an image 15 cm beyond the lens.

## Declared prior knowledge and check

Concept ids: `waves-basics`, `trig-ratios`

- **d1:** What is the relationship between wave speed, frequency and wavelength?
  - Expected answer: v = fλ; speed equals frequency times wavelength.
  - Targets: waves-basics
- **d2:** What is the sine of 30°?
  - Expected answer: The sine of 30° is 0.5, because the opposite side is half the hypotenuse in a 30–60–90 triangle.
  - Targets: trig-ratios

## Introduction

**Hook:** A straw in a glass of water looks broken at the surface. A mirror reverses left and right along the line of sight. An optical fibre keeps light inside a bend by reflecting it repeatedly. These are three behaviours of the same wave: reflection at a surface, refraction when the speed changes, and total internal reflection when the angle is large enough.

**Why it matters:** Ray diagrams are often drawn as geometry without the physics. The geometry is a consequence of the wave speed changing between media. Reflection keeps the speed and changes the direction; refraction changes both the speed and the direction; total internal reflection happens when light tries to leave a denser medium at too shallow an angle. This lesson connects the rays to the speeds, then uses the lens equation to put a number on an image.

## Explanation

### Reflection keeps the speed and reverses the normal component

At a flat mirror, the angle of incidence equals the angle of reflection, both measured from the normal. The reflected ray stays in the same medium, so its speed and wavelength are unchanged; only its direction changes. A plane mirror forms a virtual image behind the mirror, the same distance behind as the object is in front, and laterally inverted.

The normal is perpendicular to the surface, not the surface itself. Measuring angles from the mirror rather than the normal is a common error and gives a wrong ray diagram. For a curved mirror, the normal changes from point to point, so the law is applied locally at each point of incidence.

### Refraction happens because the wave speed changes

When light enters a denser medium such as glass or water, it slows down. If it enters at an angle, the change in speed bends the ray towards the normal. Leaving the denser medium, it speeds up and bends away from the normal. The frequency stays the same across the boundary; the wavelength changes because v = fλ and the speed changes.

The refractive index n compares the speed in vacuum with the speed in the medium: n = c/v. A larger n means a slower speed and a stronger bend. The model assumes a flat boundary between two uniform media and a single frequency; a curved surface or a mixture of colours would bend different rays by different amounts.

### Total internal reflection and lenses

Light travelling from a denser medium towards a less dense one bends away from the normal. As the angle of incidence increases, the refracted ray approaches the boundary. At the critical angle it runs along the surface; beyond it, total internal reflection occurs and no light escapes. For water into air, sin C = 1/n = 1/1.33, so C is about 48.8°. Optical fibres use this to keep light inside a bend.

A converging lens brings parallel rays to a focal point. The lens equation 1/f = 1/u + 1/v relates the focal length f, object distance u and image distance v. For u = 30 cm and f = 10 cm, 1/v = 1/10 − 1/30 = 1/15, so v = 15 cm. The magnification is v/u = 0.5, so the image is half the size of the object. The thin-lens model assumes a thin lens, rays close to the axis and no aberrations; a real lens blurs colours and distant rays.

## Representations

### r1 — `physics.equation`

At the critical angle, the refracted ray runs along the boundary. The sine of the critical angle is the reciprocal of the refractive index when the second medium is air or vacuum.

```text
sin C = 1/n
```

Caption: For water with n = 1.33, sin C = 0.752, so C ≈ 48.8°. Beyond that angle, total internal reflection replaces refraction.

### r2 — `physics.equation`

The thin-lens equation relates focal length, object distance and image distance. The magnification is the ratio of image distance to object distance.

```text
1/f = 1/u + 1/v; magnification = v/u
```

Caption: For f = 10 cm and u = 30 cm, 1/v = 1/10 − 1/30 = 1/15, so v = 15 cm and the magnification is 0.5.

### r3 — `physics.units`

Angles are measured in degrees and distances in the same length unit throughout a lens calculation. Refractive index and magnification are dimensionless.

```text
C: ° · f, u, v: cm or m · n: no unit · magnification: no unit
```

Caption: The lens equation requires f, u and v in the same unit; the unit cancels. A magnification of 0.5 means the image is half the object's height, not 0.5 cm.

## Worked examples

### w1: Calculate the critical angle for light travelling from water, refractive index 1.33, into air.

1. **Move:** Use sin C = 1/n.
   - **Why:** At the critical angle the refracted ray grazes the boundary, which gives this relationship between the critical angle and the refractive index.
2. **Move:** Substitute sin C = 1/1.33 = 0.752.
   - **Why:** The refractive index is dimensionless, so the sine is also dimensionless and must be between 0 and 1.
3. **Move:** Take the inverse sine: C ≈ 48.8°.
   - **Why:** The inverse sine returns the angle whose sine is 0.752. The result is measured from the normal, not from the water surface.

**Answer:** The critical angle is approximately 48.8°.

### w2: An object is 30 cm from a converging lens of focal length 10 cm. Find the image distance and the magnification.

1. **Move:** Rearrange the lens equation to 1/v = 1/f − 1/u.
   - **Why:** The image distance is the unknown. Rearranging before substituting keeps the reciprocal relationship clear and avoids adding distances directly.
2. **Move:** Substitute 1/v = 1/10 − 1/30 = 3/30 − 1/30 = 2/30.
   - **Why:** The fractions need a common denominator. The result is 1/15, so v = 15 cm.
3. **Move:** Magnification = v/u = 15 cm / 30 cm = 0.5.
   - **Why:** The image is half the object's height. The ratio is dimensionless because the centimetres cancel.

**Answer:** The image is 15 cm beyond the lens, with magnification 0.5.

## Misconceptions taught

### m1

- **Belief:** Light bends because it hits the boundary at an angle, regardless of the media.
- **Why it fails:** A ray hitting a boundary at an angle only bends if its speed changes. If two media had the same refractive index, the ray would continue straight. The bend is caused by the speed difference, not by the angle alone.
- **Correction:** Compare the refractive indices. Entering a higher index slows the light and bends it towards the normal; entering a lower index speeds it up and bends it away.
- **Contrast:** wrong: Any slanted ray bends at a boundary. · right: A slanted ray bends only when the wave speed changes across the boundary.

### m2

- **Belief:** Total internal reflection can happen when light enters a denser medium.
- **Why it fails:** Total internal reflection requires light travelling from a denser medium towards a less dense one. Entering a denser medium, the ray bends towards the normal and cannot exceed the critical angle in the way the effect requires.
- **Correction:** Check the direction: the light must be inside the higher-index medium heading towards the lower-index one, and the incidence angle must exceed the critical angle.
- **Contrast:** wrong: Light entering glass from air can be totally internally reflected at the surface. · right: Light inside glass heading towards air can be totally internally reflected if the angle is large enough.

## Guided practice

### p1

- **Prompt:** A ray hits a plane mirror at 30° to the normal. What is the angle of reflection?
- **Hint:** The law of reflection measures both angles from the normal.
- **Answer:** 30° to the normal, on the opposite side.
- **Feedback:** correct: You used the normal as the reference and kept the angle equal. · incorrect: The angle of reflection equals the angle of incidence, both measured from the normal. It is 30°, not 60°.

### p2

- **Prompt:** Light passes from air into glass. Does it bend towards or away from the normal?
- **Hint:** Glass is denser than air, so the light slows down.
- **Answer:** Towards the normal, because the light slows down.
- **Feedback:** correct: You linked the bend to the decrease in speed. · incorrect: Entering a denser medium slows the light, so the ray bends towards the normal.

### p3

- **Prompt:** An object is 20 cm from a converging lens of focal length 10 cm. Find the image distance.
- **Hint:** Use 1/f = 1/u + 1/v and take reciprocals carefully.
- **Answer:** 1/v = 1/10 − 1/20 = 1/20, so v = 20 cm.
- **Feedback:** correct: You rearranged the lens equation and found the reciprocal. · incorrect: The equation gives 1/v = 0.1 − 0.05 = 0.05, so v = 20 cm. Do not add 10 and 20 directly.

## Assessment

### a1 — `short-answer`

- **Prompt:** Calculate the critical angle for glass with refractive index 1.50, giving your answer in degrees.
- **Model answer:** 41.8°
- **Marking criteria:** Uses sin C = 1/n and substitutes 1/1.50 = 0.667. · Takes the inverse sine of 0.667 to get about 41.8° with the degree unit.
- **Accepted answers:** 41.8° · 41.8 degrees · 42°

### a2 — `short-answer`

- **Prompt:** An object is 15 cm from a converging lens of focal length 10 cm. Find the image distance, giving the unit.
- **Model answer:** 30 cm
- **Marking criteria:** Rearranges the lens equation to 1/v = 1/f − 1/u. · Computes 1/10 − 1/15 = 1/30, so v = 30 cm with the unit.
- **Accepted answers:** 30 cm · 30cm

### a4 — `constructed-response`

- **Prompt:** A ray of light hits a plane mirror at 35° to the normal and reflects. A second ray passes from air into glass at 40° to the normal and slows down. State the angle of reflection for the first ray and state whether the second ray bends towards or away from the normal. Explain each answer in one sentence.
- **Model answer:** The angle of reflection is 35°, because the angle of reflection equals the angle of incidence and both are measured from the normal. The ray entering glass bends towards the normal because it slows down in the denser medium; a change of speed at an angled boundary causes the bend.
- **Marking criteria:** States 35° for the angle of reflection. · States that the ray entering glass bends towards the normal. · Explains the mirror result by equal angles from the normal. · Explains the refraction by the decrease in wave speed.

### a3 — `constructed-response`

- **Prompt:** Explain why light bends when it enters water, why total internal reflection cannot occur when light enters water from air, and what the critical angle represents.
- **Model answer:** Light slows down in water, and a change in speed at an angled boundary bends the ray towards the normal. Entering water from air, the ray is going into the denser medium and bends towards the normal, so it cannot undergo total internal reflection, which requires travel from the denser to the less dense medium. The critical angle is the incidence angle at which the refracted ray grazes the boundary; beyond it, total internal reflection occurs.
- **Marking criteria:** Links the bend to the change in wave speed. · States that total internal reflection requires travel from denser to less dense. · Defines the critical angle as the angle where the refracted ray runs along the boundary.

## Transfer

### t1

- **Prompt:** An optical fibre has a core of refractive index 1.50 surrounded by cladding of refractive index 1.45. Explain why light can be trapped in the core, calculate the critical angle at the core–cladding boundary, and explain why a smaller cladding index would make the fibre more confining.
- **Why it transfers:** The lesson calculates a water–air critical angle. The fibre uses two transparent media with a small index difference, so the learner must apply the same relationship to a less familiar pair and interpret the result physically.
- **Answer:** Light in the core can be totally internally reflected at the core–cladding boundary if it strikes at more than the critical angle. The relevant ratio is n₂/n₁ = 1.45/1.50 = 0.967, so sin C = 0.967 and C ≈ 75.2°. A smaller cladding index makes the ratio smaller, which lowers the critical angle; more rays then exceed it and are reflected, so the fibre confines light more strongly.
- **Marking:** Explains that light must travel from the higher-index core towards the lower-index cladding. · Uses sin C = n₂/n₁ and obtains about 75°. · Explains that a lower cladding index lowers the critical angle and improves confinement.

## Retrieval

- **x1 (next-day):** State the law of reflection. — answer: The angle of incidence equals the angle of reflection, both measured from the normal.
- **x2 (week-later):** What is the lens equation? — answer: 1/f = 1/u + 1/v, with distances in the same unit.
- **x3 (month-later):** When does total internal reflection occur? — answer: When light travels from a denser to a less dense medium and the angle of incidence exceeds the critical angle.

## Summary

- Reflection keeps the wave speed and obeys equal angles measured from the normal.
- Refraction occurs because the wave speed changes; entering a denser medium bends the ray towards the normal.
- Total internal reflection requires a denser-to-less-dense boundary and an angle above the critical angle.
- The lens equation and magnification relate object distance, image distance and size.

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

