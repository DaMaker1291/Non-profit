import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 3 — accumulation, motion, proof and matrices.

export const MATHS_CALCULUS_INT = defineGapLesson({
  conceptId: "calculus-int",
  subject: "maths",
  curriculum: {
    reference: "A-level Mathematics, calculus: integration and areas under curves",
    level: "Key Stage 5",
    note:
      "Scope cites the A-level mathematics subject content for integration and the fundamental theorem, not GCSE Mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Integrate a polynomial using the reverse power rule and include the constant of integration.",
      evidence:
        "The learner integrates 3x² + 2x to x³ + x² + C and explains why the constant cannot be recovered from the derivative alone.",
    },
    {
      statement:
        "Evaluate a definite integral by subtracting the antiderivative at the lower limit from its value at the upper limit.",
      evidence:
        "The learner evaluates the integral of 3x² from 1 to 3 as 26, showing the substitution at both limits.",
    },
    {
      statement:
        "Interpret a definite integral as accumulated change and distinguish it from the gradient found by differentiation.",
      evidence:
        "For a velocity function, the learner explains that the area under the graph gives displacement while the gradient gives acceleration.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["calculus-diff"],
    check: [
      {
        id: "d1",
        question: "Differentiate x³ + x² + 7.",
        answer:
          "3x² + 2x; the constant 7 disappears because it does not change the gradient.",
        targets: ["calculus-diff"],
      },
      {
        id: "d2",
        question: "What is the gradient of y = x² at x = 3?",
        answer:
          "Differentiate to get 2x, then substitute x = 3: the gradient is 6.",
        targets: ["calculus-diff"],
      },
    ],
  },
  introduction: {
    hook:
      "A speedometer shows how fast a car goes at each moment. Distance travelled needs something else. It needs the velocity added up over the whole trip. Integration does that adding. It slices time into very thin strips and sums them. Differentiation runs the other way: it turns a total into a rate. The two ideas are partners.",
    why:
      "Many lessons teach integration as a rule: add one to the power, then divide. That rule works, but it hides the meaning. The meaning is accumulation. Multiply a rate by a tiny interval and you get a tiny amount. Add those amounts as the interval shrinks. The constant of integration appears because many functions share one derivative. A definite integral removes that ambiguity by subtracting two values.",
  },
  explanation: [
    {
      heading: "Integration reverses the power rule",
      paragraphs: [
        "Differentiation reduces the power of x by one and multiplies by the old power. Integration runs that process backwards. Raise the power by one, then divide by the new power. So the integral of xⁿ is xⁿ⁺¹ over n + 1. This holds as long as n is not −1. Check it by differentiating the answer: you get the original expression back. A constant factor stays outside the integral. A sum of terms is dealt with one term at a time. The answer is called an antiderivative, or an indefinite integral. This rule is a search, not a guess. You look for a function whose derivative matches the integrand. Look at 6x². Raising the power gives x³. Dividing by 3 gives x³ over 3 times 6, which is 2x³. Differentiate 2x³ to get 6x². That check assumes the power rule for differentiation holds. It does for every polynomial.",
        "The reverse is not unique. The functions x², x² + 3 and x² − 100 all differentiate to 2x. A constant disappears under differentiation, so its value cannot be recovered. The indefinite integral therefore carries + C. That letter stands for any fixed number. It marks a whole family of curves that are vertical shifts of one another. Each member of the family has the very same gradient at the same x. An initial condition picks one member out. If a curve passes through (0, 5), substitute to find C. A definite integral cancels C instead. The same unknown is subtracted at both ends, so it drops out. That is why a definite answer is a single number.",
      ],
    },
    {
      heading: "A definite integral is a difference of boundary values",
      paragraphs: [
        "To evaluate a definite integral, find any antiderivative F. Then work out F at the upper limit, and F at the lower limit. Subtract the second from the first. The notation with a and b at the ends is an instruction to subtract. It is not a multiplication. The result is a number, not a function. Multiply the units of the integrand by the units of x. That gives the units of the answer. Velocity in metres per second over seconds gives metres. Try the integral of 2x from 1 to 3. An antiderivative is x². At x = 3 that is 9. At x = 1 it is 1. The difference is 8. Try also x² from 0 to 2. Its antiderivative is x³ over 3. At 2 that is 8/3, about 2.667. At 0 it is 0. The integral is about 2.667.",
        "The fundamental theorem explains why area and antiderivatives agree. Let A(x) be the accumulated area from a to x. Increase x by a tiny amount h. That adds a thin strip, of height about f(x) and width h. So A changes by roughly f(x) times h. Divide by h, then let h shrink towards zero. The gradient of A becomes f(x). In other words, the accumulation function is an antiderivative of the height. The area from a to b is therefore F(b) − F(a). The whole area is the change in the antiderivative across the interval. This bridge connects the two halves of calculus. It is a theorem, not a coincidence of notation. The argument assumes f is smooth enough for that limit to exist. For the curves met here, that is safe.",
      ],
    },
    {
      heading: "Signed area and context need interpretation",
      paragraphs: [
        "A definite integral counts area below the x-axis as negative. That habit suits displacement, because moving back cancels moving forward. It does not equal total distance travelled. For distance, split the interval where the curve crosses the axis. Integrate each piece, then make every piece positive. Then add them. Take the integral of 2x from −2 to 2. By symmetry the two signed areas cancel. The result is 0. The total area is not 0. It is 4 plus 4, which is 8. A sign that cancels can hide real travel. Read the question before trusting the number. Area under a curve is always positive. A definite integral is a signed quantity.",
        "In modelling, the constant and the limits answer different questions. An initial condition selects one curve from the family. Suppose a tank holds 500 litres at time zero. Substituting that pair fixes C. A definite integral instead answers a question about one stretch of time. Adding + C to a definite answer shows the roles are mixed up. The trapezium rule offers a numerical check when the function is awkward. It slices the area into strips and treats each as a trapezium. With two strips, take the average of the end heights. Add the middle height, then multiply by the strip width. More strips give a closer estimate. The rule assumes the curve is close to a straight line on each strip. Narrow strips make that assumption more reasonable. Always compare the estimate with the graph.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x and n are variable and power index, no unit; C is the integration constant, no unit; d in dx means integrate over x, no unit. The rule says the integral of xⁿ is xⁿ⁺¹/(n + 1) plus C.",
      notation: "∫ xⁿ dx = x^(n+1)/(n+1) + C, for n ≠ −1",
      caption:
        "The integral of 3x² is x³ + C because the derivative of x³ is 3x². The constant can be any real number.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the variable, with no unit; d in dx means integrate over x, with no unit. The rule shows ∫₀² 3x² dx = [x³]₀² = 8: squared means times itself, giving 8.",
      notation: "∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8",
      caption:
        "The square brackets mean evaluate at 2 and at 0, then subtract. The constant cancels, so a definite integral is a single number.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "v and t are velocity in m/s and time in s; d in dt means integrate over t, with no unit. The rule shows ∫₀⁴ 3t² dt = 64: t squared means t × t.",
      notation: "velocity v = 3t²; displacement from t = 0 to 4 is ∫₀⁴ 3t² dt = 64",
      caption:
        "The area under the velocity graph is 64 metres. The gradient of the velocity graph at a point would instead give acceleration.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "time t (s)",
          yLabel: "velocity v (m/s)",
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: 50,
          points: [
            { x: 0, y: 0 },
            { x: 1, y: 3 },
            { x: 2, y: 12 },
            { x: 3, y: 27 },
            { x: 4, y: 48 },
          ],
        },
        caption:
          "The points lie on v = 3t². The area beneath them from t = 0 to 4 is the displacement, 64 m; the gradient at a point is the acceleration, not the distance.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Find the indefinite integral of 3x² + 2x with respect to x.",
      steps: [
        {
          move: "Integrate 3x²: raise the power to 3 and divide by 3, giving x³.",
          why:
            "The reverse power rule must produce a function whose derivative is 3x². The derivative of x³ is 3x², so the coefficient cancels.",
        },
        {
          move: "Integrate 2x: raise the power to 2 and divide by 2, giving x².",
          why:
            "The same rule applies term by term. The derivative of x² is 2x, which recovers the original term.",
        },
        {
          move: "Add the constant: x³ + x² + C.",
          why:
            "Every constant has zero derivative, so the antiderivative is a family. The C records the information differentiation removed.",
        },
      ],
      answer: "x³ + x² + C.",
    },
    {
      id: "w2",
      prompt: "Evaluate the definite integral of 3x² from x = 1 to x = 3.",
      steps: [
        {
          move: "Find an antiderivative: x³.",
          why:
            "The derivative of x³ is 3x², so x³ is the function whose accumulated change we need.",
        },
        {
          move: "Evaluate at the upper limit: 3³ = 27.",
          why:
            "The upper limit gives the accumulation up to x = 3, measured from the same fixed starting point used below.",
        },
        {
          move: "Evaluate at the lower limit: 1³ = 1, then subtract to get 26.",
          why:
            "Subtracting removes the accumulation before x = 1. A lower limit of zero would hide this subtraction because its antiderivative is also zero.",
        },
      ],
      answer: "The definite integral is 26.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The integral of x² is x³, because you add one to the power.",
      whyItFails:
        "Raising the power is only half the rule. The derivative of x³ is 3x², which is three times too large, so the antiderivative must be divided by 3. Differentiating the candidate is the check that catches the missing denominator.",
      correction:
        "Raise the power and divide by the new power. Differentiate the result to confirm it returns the integrand, and include C for an indefinite integral.",
      contrast: {
        wrong: "∫ x² dx = x³ + C",
        right: "∫ x² dx = x³/3 + C",
      },
    },
    {
      id: "m2",
      belief: "A definite integral and an indefinite integral are the same calculation with extra numbers.",
      whyItFails:
        "An indefinite integral is a family of functions and needs + C. A definite integral is a single number obtained by subtracting boundary values, and the constant cancels. Adding C to a definite answer is meaningless because the result is not a function.",
      correction:
        "Decide which question is being asked: a family of antiderivatives or an accumulated amount over an interval. Use + C only for the family.",
      contrast: {
        wrong: "∫₀² 2x dx = x² + C = 4 + C",
        right: "∫₀² 2x dx = [x²]₀² = 4",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the indefinite integral of 4x³.",
      hint: "Raise the power to 4 and divide by 4, then add C.",
      answer: "x⁴ + C.",
      feedback: {
        correct: "You reversed the power rule and included the constant.",
        incorrect:
          "The new power is 4 and the coefficient 4 divides by 4, leaving x⁴. Do not forget + C.",
      },
    },
    {
      id: "p2",
      prompt: "Evaluate the definite integral of 2x from x = 1 to x = 3.",
      hint: "An antiderivative is x²; evaluate at 3 and at 1 and subtract.",
      answer: "3² − 1² = 9 − 1 = 8.",
      feedback: {
        correct: "You subtracted the lower-limit value from the upper-limit value.",
        incorrect:
          "The antiderivative is x², so the value is 9 − 1 = 8. Subtracting in the wrong order gives −8, which would reverse the interval.",
      },
    },
    {
      id: "p3",
      prompt: "A velocity is v = 3t² m/s. What is the displacement from t = 0 to t = 4?",
      hint: "Integrate 3t² to get t³, then evaluate from 0 to 4.",
      answer: "∫₀⁴ 3t² dt = [t³]₀⁴ = 64 m.",
      feedback: {
        correct: "You integrated the rate and attached the unit of displacement.",
        incorrect:
          "The antiderivative of 3t² is t³. Evaluating from 0 to 4 gives 64, and the unit is metres because velocity times time is displacement.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is the definite integral of 4x from x = 1 to x = 2?",
      modelAnswer: "6",
      marking: [
        "Uses 2x² as the antiderivative.",
        "Evaluates 2(2²) − 2(1²) = 8 − 2 = 6.",
      ],
      check: { accepted: ["6", "six"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the indefinite integral of 6x² − 2x? Include the constant.",
      modelAnswer: "2x³ − x² + C",
      marking: [
        "Raises each power by one and divides by the new power.",
        "Includes the constant of integration.",
      ],
      check: { accepted: ["2x³ - x² + C", "2x^3 - x^2 + C", "2x³−x²+C", "2x^3-x^2+c"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why an indefinite integral needs a constant of integration. Explain why a definite integral does not need one. Use one example of each.",
      modelAnswer:
        "Differentiating x², x² + 3 and x² − 10 all give 2x, so the antiderivative is a family x² + C. A definite integral subtracts the antiderivative at the lower limit from its value at the upper limit, so the same C appears in both terms and cancels. For example, the integral of 2x from 0 to 3 is 9, not 9 + C.",
      marking: [
        "Explains that many functions share the same derivative because constants vanish.",
        "Shows the same constant cancelling in a definite integral.",
        "Gives a correct numerical example of the definite integral.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A velocity v(t) is measured in metres per second. Explain what ∫₀⁴ v(t) dt represents, and its units. Explain why differentiating v gives a different quantity.",
      modelAnswer:
        "The definite integral accumulates velocity over the interval from t = 0 to t = 4. Velocity multiplied by time gives displacement, so the integral is the displacement in metres; if the velocity is negative, the integral counts that part as negative displacement. Differentiating v gives the rate of change of velocity, which is acceleration in metres per second squared. Integration accumulates a rate into a total over an interval, while differentiation turns a quantity into its instantaneous rate of change.",
      marking: [
        "Identifies the integral as accumulated displacement, not velocity at one instant.",
        "States the unit as metres and distinguishes signed displacement from total distance.",
        "Explains that differentiating velocity gives acceleration, with the correct unit.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A factory's rate of production is modelled by r(t) = 120 − 6t items per hour for 0 ≤ t ≤ 15. Find the total production in the first 10 hours. Explain why the integral answers the question. Say why the rate at t = 10 does not.",
      whyItTransfers:
        "The lesson integrates polynomial rates. The factory adds a linear decreasing rate and a time interval, so the learner must interpret the integral as accumulated output and evaluate a definite integral rather than substitute one time.",
      answer:
        "Total production = ∫₀¹⁰ (120 − 6t) dt = [120t − 3t²]₀¹⁰ = 1200 − 300 = 900 items. The rate at t = 10 is 60 items per hour, which is an instantaneous speed, not a total. The integral adds the varying rate over the whole interval.",
      marking: [
        "Sets up the definite integral of the rate over 0 to 10.",
        "Evaluates the antiderivative at both limits to get 900 items.",
        "Distinguishes an instantaneous rate from accumulated production.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the integral of x³?",
      answer: "x⁴/4 + C.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does a definite integral compute?",
      answer:
        "The accumulated change, or signed area, between the two limits; it is a number, not a family of functions.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can the constant of integration not be recovered from a derivative?",
      answer:
        "A constant has zero derivative, so every vertical shift of an antiderivative has the same derivative.",
      when: "month-later",
    },
  ],
  summary: [
    "Integration reverses differentiation; the reverse power rule raises the exponent and divides by the new one.",
    "An indefinite integral is a family and needs + C; a definite integral is a number and the constant cancels.",
    "A definite integral accumulates a rate over an interval and counts area below the axis as negative.",
    "Differentiate an antiderivative to check it, and attach the units of rate times the input.",
  ],
});

export const MATHS_KINEMATICS = defineGapLesson({
  conceptId: "kinematics",
  subject: "maths",
  curriculum: {
    reference: "A-level Mathematics/Physics, mechanics: kinematics with constant acceleration",
    level: "Key Stage 5",
    note:
      "Scope cites the A-level mathematics and physics subject content for motion with constant acceleration, not GCSE Mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Select and rearrange a constant-acceleration equation from the quantities given and required.",
      evidence:
        "Given initial velocity, acceleration and time, the learner uses v = u + at; given distance instead of final velocity, the learner uses s = ut + ½at².",
    },
    {
      statement:
        "Interpret the gradient and area of a velocity-time graph as acceleration and displacement.",
      evidence:
        "The learner explains that the gradient of a velocity-time graph is acceleration and the area under it is displacement.",
    },
    {
      statement:
        "Check a kinematic answer against the physical situation, including the sign of the acceleration and the reasonableness of the speed.",
      evidence:
        "For braking from 20 m/s at 5 m/s², the learner obtains a stopping distance of 40 m and explains why the negative acceleration reduces the speed.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["straight-lines", "area-perimeter"],
    check: [
      {
        id: "d1",
        question: "What does the gradient of a straight-line graph represent?",
        answer:
          "The rate of change of the vertical quantity with respect to the horizontal quantity.",
        targets: ["straight-lines"],
      },
      {
        id: "d2",
        question: "How do you find the area of a trapezium?",
        answer:
          "Average the two parallel sides and multiply by the perpendicular height: ½(a + b)h.",
        targets: ["area-perimeter"],
      },
    ],
  },
  introduction: {
    hook:
      "A train speeds up from 10 m/s to 26 m/s in 4 seconds. How far does it go? The average speed is 18 m/s, so in 4 seconds it covers 72 m. The formula s = ut + ½at² agrees. A velocity-time graph shows why. The area under the line is a trapezium, and that area is the distance.",
    why:
      "The five equations are often memorised as letters with no link to a graph. The graph explains the formulas and their limits. The gradient is acceleration. The area is displacement. The equations hold only while the acceleration stays constant. This lesson picks the equation from the information given. It then checks the answer against the graph and the direction. That check catches an arithmetic slip before it becomes a reported distance.",
  },
  explanation: [
    {
      heading: "Five quantities, four equations",
      paragraphs: [
        "Five quantities describe motion with a steady acceleration. They are displacement s, starting velocity u, final velocity v, acceleration a and time t. Each equation in the list leaves one of the five out. The first equation is v = u + at, and it has no s. The second is s = ut + ½at², and it has no v. The third is v² = u² + 2as, and it has no t. The fourth is s = ½(u + v)t, and it has no a. Four equations, and each one omits a different letter.",
        "Choosing an equation starts with a list. Write the three values the question gives. Mark the value it asks for. Then pick the equation that does not use the fourth detail. That single rule removes most wrong choices. Reading a formula from memory can add a quantity that never appeared. The letters you were given decide the equation, not the order you learned them in.",
        "These equations assume a constant acceleration along a straight line. They also assume the motion starts at the moment you time from. When a car speeds up, cruises and then brakes, no single value of a fits. Cut the trip into stages and treat each stage alone. Or read the story off a velocity-time graph, which shows every change. A graph assumes the same straight-line motion between the points you plot. Set a positive direction before any numbers go in. A sign that disagrees with that choice returns an answer with the wrong meaning.",
      ],
    },
    {
      heading: "The velocity-time graph is the model",
      paragraphs: [
        "On a velocity-time graph the gradient gives the acceleration. Gradient means rise over run, so metres per second over seconds. Run the eye along the line: a flat stretch means no acceleration. A rising line means a positive acceleration and a falling line a negative one. The space between the line and the time axis gives the displacement. Turn that idea around and the graph becomes a calculator. A trapezium under a straight line has parallel sides u and v and height t. Its area is ½(u + v)t, which is one of the four equations.",
        "The other equations come from the same picture. Substitute v = u + at into the trapezium area. Out drops s = ut + ½at². Square the first equation and tidy the algebra. That gives v² = u² + 2as. So the graph is not a rival method. It is the source of the algebra and a check on it. When a formula gives a strange number, sketch the graph and compare. A negative area below the axis counts as negative displacement.",
      ],
    },
    {
      heading: "Signs and stopping distances",
      paragraphs: [
        "Braking is ordinary motion with the acceleration pointing backwards. Choose the direction of travel as positive, then write the acceleration as a negative number. A car slows from 20 m/s at 5 m/s². Its stopping time is 4 s. Its stopping distance is 40 m. Take the same car at 30 m/s and the distance is 90 m. Doubling a speed can quadruple the distance, because v² is in the formula. That is why speed limits matter so much on a wet road.",
        "Units catch other mistakes. Velocity is metres per second, acceleration metres per second squared, and time seconds. Then ut is a distance and so is ½at². Suppose an answer arrives in metres per second. The question wanted metres. Then the wrong equation was used. Check the size too. A bicycle braking gently needs a few metres, not a few hundred. A result that seems impossible usually means a sign or a unit slipped in.",
        "One check ties everything together. List u, v, a, s and t with their signs. Pick the equation that skips the unused letter. Work it out. Then look at the velocity-time graph in your head. Does the area look like the distance? Does the gradient look like the acceleration? If the two agree, the answer is ready.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "s is distance in m; v and u are final and initial speed in m/s; a is acceleration in m/s²; t is time in s. Squared means times itself; the equations link speed, acceleration, time and distance.",
      notation: "v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t",
      caption:
        "For u = 10, a = 4 and t = 4, v = 10 + 16 = 26 m/s. The distance is 40 + 32 = 72 m. Both answers use the same acceleration. Each is in the units the question asked for.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "u and v are starting and final speed in m/s; t is time in s. The graph shows acceleration as gradient and distance as area, here ½(10 + 26) × 4 = 72 m.",
      notation: "u = 10 m/s, v = 26 m/s, t = 4 s; area = ½(10 + 26) × 4 = 72 m",
      caption:
        "The parallel sides of the trapezium are the initial and final velocities. The area is the distance travelled. It is not the average velocity on its own.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "time t (s)",
          yLabel: "velocity v (m/s)",
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: 30,
          points: [
            { x: 0, y: 10 },
            { x: 1, y: 14 },
            { x: 2, y: 18 },
            { x: 3, y: 22 },
            { x: 4, y: 26 },
          ],
        },
        caption:
          "The velocity rises by 4 m/s each second, so the gradient of the straight line is the acceleration, 4 m/s². The area under the line from 0 to 4 s is the trapezium ½(10 + 26) × 4 = 72 m, so the distance travelled is 72 m.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "s is braking distance in metres. The equation sets final speed to zero; 20 squared is 400, and 400 ÷ 10 gives s = 40 m.",
      notation: "0 = 20² + 2(−5)s ⇒ s = 400/10 = 40 m",
      caption:
        "The car travels 40 m before it stops. Stopping takes 4 s, which fits a uniform deceleration from 20 m/s. A negative distance would mean the sign convention was broken.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A cyclist starts at 10 m/s and accelerates at 4 m/s² for 4 s. Find the final velocity and the distance travelled.",
      steps: [
        {
          move: "List the knowns with signs: u = 10 m/s, a = 4 m/s² and t = 4 s. The unknowns are v and s.",
          why:
            "A sign convention and a list of quantities help. They stop you choosing an equation with two unknowns.",
        },
        {
          move: "Use v = u + at = 10 + 4 × 4 = 26 m/s.",
          why:
            "This equation links the four quantities and leaves distance out. The velocity rises because the acceleration points the same way.",
        },
        {
          move: "Use s = ut + ½at² = 10 × 4 + ½ × 4 × 16 = 40 + 32 = 72 m. The final velocity is 26 m/s and the distance is 72 m.",
          why:
            "The distance splits into two parts. One part comes from the initial speed, and the other from the acceleration. The units are metres.",
        },
      ],
      answer: "v = 26 m/s and s = 72 m.",
    },
    {
      id: "w2",
      prompt:
        "A car travelling at 20 m/s brakes uniformly at 5 m/s². Find its stopping distance.",
      steps: [
        {
          move: "Take forward as positive: u = 20 m/s, v = 0 and a = −5 m/s².",
          why:
            "The acceleration opposes the motion, so it takes a minus sign. Setting v = 0 is the stopping condition.",
        },
        {
          move: "Use v² = u² + 2as, which gives 0 = 400 + 2(−5)s.",
          why:
            "This equation links the two velocities, the acceleration and the distance. It needs no time. The negative term lowers the square of the speed.",
        },
        {
          move: "Solve: 0 = 400 − 10s, so s = 40 m.",
          why:
            "The distance is positive and plausible for a car at 20 m/s. A negative distance would signal a sign error.",
        },
      ],
      answer: "The stopping distance is 40 m.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A negative acceleration always means the object is slowing down.",
      whyItFails:
        "The sign of the acceleration is measured against the positive direction you chose. An object moving in the negative direction with a negative acceleration is speeding up. Deceleration means the acceleration opposes the velocity. It does not mean the number is negative.",
      correction:
        "Compare the signs of velocity and acceleration. The same sign means the speed grows, and opposite signs mean it falls. State the positive direction before you read either sign.",
      contrast: {
        wrong: "a = −3 m/s², so the object must be slowing.",
        right: "a = −3 m/s² slows a positive velocity but speeds up a negative one.",
      },
    },
    {
      id: "m2",
      belief: "The area under a velocity-time graph is the acceleration.",
      whyItFails:
        "The gradient of a velocity-time graph is acceleration, and the area is displacement. Units settle it. Velocity in m/s times time in s gives metres, and metres are not m/s². Reading the area as acceleration swaps the two operations.",
      correction:
        "Use the gradient for a rate of change and the area for an accumulated total. On a velocity-time graph that means gradient for acceleration and area for displacement.",
      contrast: {
        wrong: "The area under the graph is the acceleration.",
        right: "The gradient is acceleration; the area is displacement.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "A car accelerates from 8 m/s at 3 m/s² for 5 s. Find its final velocity.",
      hint: "Use the equation that links final velocity, initial velocity, acceleration and time.",
      answer: "v = 8 + 3 × 5 = 23 m/s.",
      feedback: {
        correct: "You picked the equation that links the four quantities you were given.",
        incorrect:
          "The final velocity is the start plus the change, so 8 + 15 = 23 m/s. The change is 3 × 5.",
      },
    },
    {
      id: "p2",
      prompt: "A train decelerates from 30 m/s to rest at 2 m/s². How far does it travel?",
      hint: "Use v² = u² + 2as with v = 0 and a = −2.",
      answer: "0 = 900 − 4s, so s = 225 m.",
      feedback: {
        correct: "You set the final velocity to zero and kept the negative acceleration.",
        incorrect:
          "With v = 0, 0 = 900 + 2(−2)s, so 4s = 900 and s = 225 m. Dropping the minus sign gives a negative distance.",
      },
    },
    {
      id: "p3",
      prompt: "What does the area under a velocity-time graph represent, and what does its gradient represent?",
      hint: "Check the units of each operation.",
      answer: "Area is displacement; gradient is acceleration.",
      feedback: {
        correct: "You matched each graphical operation to its quantity and its units.",
        incorrect:
          "Velocity times time gives displacement. Change in velocity divided by time gives acceleration. The two operations are not interchangeable.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A car starts at 12 m/s and accelerates at 2.5 m/s² for 6 s. What is its final velocity in m/s?",
      modelAnswer: "27",
      marking: [
        "Uses v = u + at.",
        "Adds 12 and 15 to get 27 m/s.",
      ],
      check: { accepted: ["27", "27 m/s", "twenty seven"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "For the same car, what distance is travelled in the 6 s?",
      modelAnswer: "117",
      marking: [
        "Uses s = ut + ½at².",
        "Computes 72 + 45 = 117 m.",
      ],
      check: { accepted: ["117", "117 m", "one hundred and seventeen"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why negative acceleration does not always mean slowing down. Say how a velocity-time graph shows the difference.",
      modelAnswer:
        "The sign of acceleration is relative to the chosen positive direction. If velocity and acceleration have the same sign, the speed increases; if they have opposite signs, it decreases. On a velocity-time graph, acceleration is the gradient: a line moving away from zero shows increasing speed, while a line moving toward zero shows decreasing speed, regardless of whether the gradient is positive or negative.",
      marking: [
        "Explains that the sign depends on the chosen positive direction.",
        "Compares the signs of velocity and acceleration.",
        "Uses the gradient of a velocity-time graph to distinguish speeding up from slowing down.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A driver travelling at 30 m/s sees a hazard and brakes at 6 m/s² after a reaction time of 0.8 s. Calculate the total stopping distance. Explain why reaction distance is added to braking distance.",
      whyItTransfers:
        "The lesson computes a single braking phase. The driver adds a constant-speed reaction phase before braking, so the learner must split the motion into two intervals and apply different equations to each.",
      answer:
        "During the 0.8 s reaction, the car travels 30 × 0.8 = 24 m at constant speed. Braking from 30 m/s at 6 m/s² gives 0 = 900 − 12s, so s = 75 m. The total is 99 m. The reaction distance is added because the car has not started braking yet; the two phases have different accelerations and cannot be combined in one constant-acceleration equation.",
      marking: [
        "Computes the reaction distance at constant velocity.",
        "Computes the braking distance with v = 0 and a negative acceleration.",
        "Adds the two phases and explains why one equation cannot cover both.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does the gradient of a velocity-time graph represent?",
      answer: "Acceleration, the rate of change of velocity.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Which equation links v, u, a and s without t?",
      answer: "v² = u² + 2as.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What assumption do the constant-acceleration equations make?",
      answer:
        "Acceleration is constant and motion is in a straight line; the equations do not describe a changing acceleration.",
      when: "month-later",
    },
  ],
  summary: [
    "The constant-acceleration equations link s, u, v, a and t, each omitting one quantity.",
    "On a velocity-time graph, gradient is acceleration and area is displacement.",
    "Fix a positive direction and give velocity and acceleration consistent signs.",
    "Split a journey when the acceleration changes; one SUVAT equation cannot describe both phases.",
  ],
});

export const MATHS_PROOF = defineGapLesson({
  conceptId: "proof",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: algebraic proof and reasoning",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for proof, counterexample and algebraic argument. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Represent odd and even integers algebraically and use the representations to prove a general statement.",
      evidence:
        "The learner proves that the sum of two odd numbers is even by writing 2m + 1 and 2n + 1 and simplifying to 2(m + n + 1).",
    },
    {
      statement:
        "Disprove a universal statement with a single counterexample and explain why one is enough.",
      evidence:
        "The learner disproves “n² is odd for every integer n” with n = 2 and states that the universal claim requires every case.",
    },
    {
      statement:
        "Distinguish proof by exhaustion, direct algebraic proof and disproof by counterexample, and choose the appropriate method.",
      evidence:
        "The learner chooses exhaustion for a statement about digits, algebra for a statement about all integers, and a counterexample for a false universal claim.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algebra-expressions", "inequalities"],
    check: [
      {
        id: "d1",
        question: "How would you write an even integer in algebra?",
        answer: "2n for an integer n, because it is a multiple of 2.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "What does it mean for a statement to hold for all integers?",
        answer:
          "Every integer must satisfy it; one exception is enough to disprove the universal claim.",
        targets: ["inequalities"],
      },
    ],
  },
  introduction: {
    hook:
      "Someone says every odd square is one more than a multiple of eight. Checking 3, 5 and 7 works, and that is not a proof. The next odd number might fail. A proof must cover every case, and a sample cannot. One counterexample disproves a universal claim, and any number of examples cannot prove one.",
    why:
      "Proof is where mathematics stops being a set of calculations and becomes an argument. This lesson separates three methods that are often blurred. Direct algebra covers all integers. Exhaustion covers a finite list. A counterexample ends a false claim. Notation is part of the reasoning too. An odd number is 2n + 1, and not an odd-looking number. The algebra has to end in the form the claim needs.",
  },
  explanation: [
    {
      heading: "Algebra turns a pattern into a general statement",
      paragraphs: [
        "An even integer has the form 2n. An odd integer has the form 2n + 1. Here n stands for any integer you like. That form covers every odd number, not a chosen few. Two odd numbers can be written 2m + 1 and 2n + 1. Two consecutive integers are n and n + 1. Consecutive odd integers are 2n + 1 and 2n + 3. The algebra assumes each letter is a whole number. Once the letters are in place, the working covers all cases at once. A conjecture is a claim you suspect is true. A proof is the argument that settles it.",
        "A direct proof begins from definitions such as these. A proof of this kind is also called an algebraic proof. Each step follows by valid algebra. The last line must show the structure the claim names. A sum is even when it is written as 2 times an integer. A product is divisible by 3 when it ends as 3 times an integer. Ending with a phrase like it looks even is not enough. The required form has to be visible on the page. That final line is the conclusion of the argument. A short chain of clear steps is better than a long leap. Each step should be one you could explain to a friend. If a step needs a reason, write that reason down.",
      ],
    },
    {
      heading: "One counterexample defeats a universal claim",
      paragraphs: [
        "A universal statement says that something holds for every case. One valid exception is enough to disprove it. That exception is called a counterexample. The counterexample must satisfy the conditions of the statement. Testing n = 0 against a claim about positive integers proves nothing. Testing an integer squarely where it belongs does prove something. Every odd square is one more than a multiple of eight. That claim survives many tests. Testing 1, 3 and 5 is still not a proof. The next odd number might be the one that fails.",
        "A counterexample also has a limit. It proves the general claim is false. It does not show the property fails for every value. The square of 2 is 4, which is even. That one case ends the claim that all squares are odd. Other squares such as 9 and 25 are still odd. So the careful conclusion is narrow. The claim is not true for all integers. Saying odd squares never occur would be a different claim. The converse of a statement may also be false. A proof of one direction says nothing about the other.",
      ],
    },
    {
      heading: "Exhaustion is for a finite set of cases",
      paragraphs: [
        "Proof by exhaustion checks every case that could occur. It only works when the list of cases is finite. Modulo 4 gives four cases, namely remainders 0, 1, 2 and 3. A square modulo 4 is never 3. Check each remainder and the claim is settled. The same idea works for the last digit of a square. A square can only end in 0, 1, 4, 5, 6 or 9. Those six endings cover every possible integer. Four cases is small enough to list one by one. The list is short, and the case split is complete.",
        "Exhaustion fails when the set is infinite. Integers go on with no end, so no checklist reaches them. Checking 1, 2 and 3 only proves those three cases. That is a sample, not a proof. State why the case split covers every possibility. Without that reason the work is only evidence. A finite list needs a reason for its completeness. The last digit works because there are ten digits and no more. A remainder list works because division by k has exactly k remainders. Write that reason beside the cases, and the argument is complete.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "n is a whole number, with no unit. The forms show an odd number as 2n + 1, an even number as 2n, and consecutive numbers as n and n + 1.",
      notation: "odd: 2n + 1; even: 2n; consecutive: n and n + 1",
      caption:
        "Adding two odd numbers gives (2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1). The bracket is a whole number, so the sum is even; one line covers every pair.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "n is a whole number, with no unit; squared means times itself. The expansion shows n² + (n + 1)² = 2(n² + n) + 1, which is odd for every integer n.",
      notation: "n² + (n + 1)² = 2n² + 2n + 1 = 2(n² + n) + 1",
      caption:
        "The expansion ends at 2(n² + n) + 1. That is one more than twice a whole number. So the sum is odd for every integer n. The last line is the proof, because it matches the definition of odd.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "n is an integer, with no unit; squared means times itself. The counterexample n = 2 shows the claim 'n² is odd' is false, because 2 squared is 4, which is even.",
      notation: "Claim: n² is odd for every integer n. Counterexample: n = 2, n² = 4, which is even.",
      caption:
        "The claim says every square is odd. The value n = 2 gives 4, which is even, so the claim is false. The exception does not show that squares are always even.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Prove that the sum of two odd integers is even.",
      steps: [
        {
          move: "Let the odd integers be 2m + 1 and 2n + 1, for integers m and n.",
          why:
            "The form 2m + 1 covers every odd integer. Two letters allow the two numbers to differ.",
        },
        {
          move: "Add them: (2m + 1) + (2n + 1) = 2m + 2n + 2.",
          why:
            "The two 1s combine to 2, and the m and n terms stay. Nothing has been assumed about the values.",
        },
        {
          move: "Factor out 2: 2(m + n + 1). The bracket is an integer, so the sum is even.",
          why:
            "Even means exactly 2 times an integer. The factor 2 is the proof, and not a lucky property of one example.",
        },
      ],
      answer: "The sum is 2(m + n + 1), which is even for all integers m and n.",
    },
    {
      id: "w2",
      prompt:
        "Prove that the sum of the squares of two consecutive integers is odd.",
      steps: [
        {
          move: "Let the consecutive integers be n and n + 1.",
          why:
            "Consecutive integers differ by one, so one letter and a shift cover every pair.",
        },
        {
          move: "Expand: n² + (n + 1)² = n² + n² + 2n + 1 = 2n² + 2n + 1.",
          why:
            "The middle term 2n comes from the bracket. Collecting like terms is valid for every n.",
        },
        {
          move: "Factor: 2(n² + n) + 1, which is one more than an even number and therefore odd.",
          why:
            "The form 2k + 1 is the definition of odd. The proof ends with that structure, and not with a checked example.",
        },
      ],
      answer: "The sum is 2(n² + n) + 1, which is odd for every integer n.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Checking several examples proves a statement for all integers.",
      whyItFails:
        "Examples show only that the statement holds for those values. They cannot rule out a later exception. A universal claim needs an argument that covers every integer. It could be the form 2n + 1, or a complete case split.",
      correction:
        "Use algebra for an infinite set, and exhaustion only for a finite set. Say why the form covers every case, and not only the cases you tried.",
      contrast: {
        wrong: "It works for 1, 2 and 3, so it works for all n.",
        right: "Write the general forms and prove the result for arbitrary n.",
      },
    },
    {
      id: "m2",
      belief: "One counterexample proves the statement is false for every value.",
      whyItFails:
        "A counterexample disproves the universal claim, and it says nothing about other values. The claim is false. P may still hold for many values of n. The conclusion has to match what the example establishes.",
      correction:
        "Say the statement is not true for all n, because n = 2 fails. Do not claim the property never holds without a proof of that.",
      contrast: {
        wrong: "n = 2 fails, so n² is never odd.",
        right: "n = 2 fails, so the claim that n² is always odd is false.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Write an expression for an odd integer. Explain why it covers every odd integer.",
      hint: "An odd integer is one more than a multiple of two.",
      answer: "2n + 1 for an integer n; every odd integer is one more than an even integer.",
      feedback: {
        correct: "You used the definition of odd, and not an example.",
        incorrect:
          "The form 2n + 1 covers every odd integer. Every odd number is one more than a multiple of 2.",
      },
    },
    {
      id: "p2",
      prompt: "Disprove the claim “n² is odd for every integer n”.",
      hint: "Find an integer whose square is even.",
      answer: "n = 2 gives n² = 4, which is even, so the universal claim is false.",
      feedback: {
        correct: "You gave a valid counterexample and drew the precise conclusion.",
        incorrect:
          "n = 2 is a valid integer, and 2² = 4 is even. One valid exception is enough to disprove the universal claim.",
      },
    },
    {
      id: "p3",
      prompt: "Prove that the product of two odd integers is odd.",
      hint: "Write both as 2m + 1 and 2n + 1, expand, then take out a factor of 2 and leave 1.",
      answer:
        "(2m + 1)(2n + 1) = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1, which is odd.",
      feedback: {
        correct: "You expanded and ended with the 2k + 1 structure.",
        incorrect:
          "The product is 4mn + 2m + 2n + 1. Taking 2 from the first three terms leaves 2(2mn + m + n) + 1, which is odd.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Write an expression for an even integer. Use the integer n.",
      modelAnswer: "2n",
      marking: [
        "Uses the definition of even as a multiple of 2.",
        "States that n is an integer.",
      ],
      check: { accepted: ["2n", "2 n", "2n where n is an integer"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Give a counterexample to “n² is even for every integer n”.",
      modelAnswer: "1",
      marking: [
        "Chooses an integer whose square is odd.",
        "Recognises that one valid exception disproves the universal claim.",
      ],
      check: { accepted: ["1", "n = 1", "one"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Prove that the product of two even integers is divisible by 4. State clearly why your algebra covers every pair of even integers.",
      modelAnswer:
        "Let the even integers be 2m and 2n for integers m and n. Their product is (2m)(2n) = 4mn. Since mn is an integer, the product is 4 times an integer, which is exactly the definition of divisible by 4. The letters m and n represent arbitrary integers, so the argument covers every pair of even integers.",
      marking: [
        "Represents the two even integers as 2m and 2n.",
        "Multiplies to 4mn and identifies 4 as a factor.",
        "Explains why the representation covers every pair of even integers.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "For each statement, choose direct algebraic proof, proof by exhaustion, or disproof by counterexample. Justify the choice and carry it out. (i) n² + n is even for every integer n. (ii) Every odd integer from 3 to 7 is prime. (iii) Every prime number is odd.",
      modelAnswer:
        "(i) Direct algebraic proof: n² + n = n(n + 1), the product of consecutive integers. One of them is even, so the product is even for every integer n. (ii) Exhaustion: the odd integers from 3 to 7 are 3, 5 and 7, and each is prime. The list is finite and complete, so checking all three proves the statement. (iii) Counterexample: 2 is prime and is not odd, so the universal statement is false. One valid counterexample is enough. The method must match the shape of the claim: algebra for all integers, exhaustion only for a finite complete list, and a counterexample to disprove a universal claim.",
      marking: [
        "Chooses direct algebraic proof for (i) and factorises n(n + 1), explaining why one factor is even (1 mark).",
        "Chooses exhaustion for (ii) and checks the complete finite list 3, 5, 7 (1 mark).",
        "Chooses counterexample for (iii) and gives 2 as a prime that is not odd (1 mark).",
        "Explains why each method is appropriate rather than only giving the answers (1 mark).",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A student claims that every odd number can be written as the sum of two prime numbers. Test the claim for 9, 11 and 15. Say whether the tests prove or disprove it. If you find a counterexample, state exactly what it establishes.",
      whyItTransfers:
        "The lesson proves algebraic statements about all integers. The prime-sum claim is a universal statement about odd numbers where examples and a counterexample play different roles, so the learner must apply the logic of disproof rather than algebra.",
      answer:
        "9 = 2 + 7 works, and 15 = 2 + 13 works, but 11 cannot be written as the sum of two primes: the only decompositions are 2 + 9, 3 + 8, 5 + 6 and 7 + 4, and each pair contains a composite number. So 11 is a counterexample and the universal claim is false. The successful cases for 9 and 15 do not prove the claim, because a universal statement needs an argument covering every odd number; one valid exception is enough to disprove it.",
      marking: [
        "Tests the stated values correctly and distinguishes a prime from a composite summand.",
        "Explains that successful examples do not prove a universal claim.",
        "States that one valid counterexample would disprove it and no conclusion beyond the tested cases follows.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "How do you write an even integer algebraically?",
      answer: "2n for an integer n.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is disproof by counterexample?",
      answer:
        "Finding one valid case that makes a universal statement false, which is enough to disprove the statement.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "When is proof by exhaustion appropriate?",
      answer:
        "When the statement concerns a finite, complete set of cases that can each be checked.",
      when: "month-later",
    },
  ],
  summary: [
    "Represent even and odd integers as 2n and 2n + 1 so an argument covers every case.",
    "A direct proof ends in the structure the claim requires, such as 2k for even or 2k + 1 for odd.",
    "One valid counterexample disproves a universal statement; examples cannot prove one.",
    "Exhaustion is valid only when the case list is genuinely complete and finite.",
  ],
});

export const MATHS_MATRICES_INTRO = defineGapLesson({
  conceptId: "matrices-intro",
  subject: "maths",
  curriculum: {
    reference: "A-level/Further Mathematics, matrices and transformations",
    level: "Key Stage 5",
    note:
      "Scope cites the A-level and Further Mathematics subject content for matrices, determinants and transformations, not GCSE Mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Multiply compatible matrices and explain why the order of multiplication matters.",
      evidence:
        "The learner multiplies a 2×2 by a 2×2 matrix by taking row-by-column dot products, and shows that reversing the order can change the result.",
    },
    {
      statement:
        "Compute a 2×2 determinant and interpret its sign and magnitude as area scaling and orientation.",
      evidence:
        "For the matrix with rows (2, 3) and (1, 4), the learner computes determinant 5 and explains that areas are scaled by 5.",
    },
    {
      statement:
        "Explain why a zero determinant means no inverse and a collapse of the plane.",
      evidence:
        "The learner states that a zero determinant sends a 2D region to a line or point, so distinct inputs can map to the same output and no inverse can recover them.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["simultaneous", "vectors"],
    check: [
      {
        id: "d1",
        question: "How does a vector represent a translation?",
        answer:
          "By its components: the horizontal and vertical displacements applied to every point.",
        targets: ["vectors"],
      },
      {
        id: "d2",
        question: "What does it mean for two equations to be solved simultaneously?",
        answer:
          "The solution values satisfy both equations at the same time, usually the point where their graphs meet.",
        targets: ["simultaneous"],
      },
    ],
  },
  introduction: {
    hook:
      "A computer rotates an image by 90°, then reflects it. Applying the transformations in the other order gives a different picture. Matrices make that order explicit: each transformation is an array, and multiplying the arrays composes the operations. The product is not commutative, which is why “rotate then reflect” is not the same instruction as “reflect then rotate”.",
    why:
      "A matrix is often introduced as a grid of numbers to multiply by a rule. The rule is row-by-column because each output component is a dot product of a row with the input vector. Once that is clear, the determinant and inverse have geometric meanings: area scaling and undoing a transformation. This lesson keeps the geometry beside the arithmetic so the formulas are not arbitrary.",
  },
  explanation: [
    {
      heading: "Matrix multiplication composes transformations",
      paragraphs: [
        "A matrix is a rectangular array of numbers. Its order tells you how many rows and columns it has. The numbers inside are called elements. A 2×3 matrix has two rows and three columns. Multiplying matrices needs the columns of one to match the rows of the other. A 2×3 times a 3×2 gives a 2×2 answer. Write that order first, because it rules out impossible products. The transpose swaps rows and columns, which reverses its order. Addition and subtraction work entry by entry, but only for matrices of the same order.",
        "Each entry of the product comes from one row and one column. Multiply matching entries and add the results. Take the left matrix with rows (2, 1) and (0, 3). The right matrix has rows (1, 4) and (2, 0). The product has rows (4, 8) and (6, 0). Check one entry: 2 × 1 + 1 × 2 = 4. Reversing the order of those two matrices gives rows (2, 13) and (4, 2) instead. So the product changes when the order changes. Matrix multiplication is associative, though; the brackets in a product can be moved. The identity matrix has 1s along the main diagonal and 0s elsewhere. Multiplying by it leaves any matrix unchanged. This rule assumes the inner dimensions match.",
      ],
    },
    {
      heading: "The determinant measures area scaling",
      paragraphs: [
        "For a 2×2 matrix the determinant is quick to work out. With rows (a, b) and (c, d), it is ad − bc. Subtract the two cross products in that order. Take the matrix with rows (2, 3) and (1, 4). Its determinant is 2 × 4 − 3 × 1 = 5. The size of the number is the area scale factor. A unit square gains an area of five under this map. A determinant of 0.5 halves every area instead. The sum of the diagonal entries is called the trace. The sign of the determinant is the second piece of information. It says whether orientation has been kept or reversed. A negative determinant means a reflection has flipped the plane. Clockwise and anticlockwise swap over in that case. This method assumes you read the rows in the given order.",
        "A determinant of zero is a special alarm. The whole plane is squashed onto one line or one point. Areas shrink to nothing. Two different inputs can land on the same output. No inverse can pull them apart again. That is why a zero determinant rules out an inverse. Dividing by zero is the arithmetic face of the same problem. The formula for the inverse divides by the determinant. When the determinant hits zero, that formula breaks. The transformation has lost information, and no undo can recover it. A matrix with zero determinant is called singular.",
        "Determinants behave nicely when maps are chained together. The determinant of a product equals the product of the determinants. One map doubles area, and the next triples it. Together the pair scales area by six. A rotation has determinant 1, because area and orientation both survive. A reflection has determinant −1; area survives while orientation flips. A rotation after a reflection therefore has determinant −1. The product rule follows directly from composing the two maps. It is not a separate fact to memorise.",
      ],
    },
    {
      heading: "Inverses undo a transformation",
      paragraphs: [
        "The inverse of a 2×2 matrix undoes its map. Swap the two diagonal entries and negate the other two. Divide every entry by the determinant. Multiply a matrix by its inverse and you get the identity matrix. That product leaves every vector exactly as it started. So an inverse exists only when the determinant is not zero. The matrix with rows (2, 3) and (1, 4) has determinant 5. Swapping the diagonal entries gives (4, 2), and negating gives (−3, −1). Dividing by 5 gives rows (4/5, −3/5) and (−1/5, 2/5).",
        "Inverse matrices solve simultaneous equations written as a matrix equation. If A times x equals b, then x equals A inverse times b. That step needs A to be invertible. This is the same elimination method in compact form. The determinant condition is the matrix version of independent equations. When the determinant is zero, the two equations share a dependency. The system then has either no solution or infinitely many. That is the singular case again, seen from algebra rather than geometry.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a, b, c, d, e, f, g and h are matrix entries: numbers with no unit, not masses in grams. The rule says multiply rows by columns and add, giving ae + bg for the top left entry.",
      notation:
        "[[a, b], [c, d]] × [[e, f], [g, h]] = [[ae + bg, af + bh], [ce + dg, cf + dh]]",
      caption:
        "The top-left entry uses the first row and first column; the top-right uses the first row and second column. The pattern is row-by-column throughout.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "a, b, c and d are the entries of a 2 by 2 matrix, with no unit. The determinant det is ad − bc: it says multiply the diagonals and subtract, scaling area by its absolute value.",
      notation: "det [[a, b], [c, d]] = ad − bc",
      caption:
        "For [[2, 3], [1, 4]], det = 8 − 3 = 5, so areas are multiplied by 5 and orientation is preserved.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "A, a, b, c and d are a matrix and its four entries, all with no unit. The rule says A⁻¹ is the inverse: swap a and d, negate b and c, and divide by ad − bc.",
      notation: "A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]",
      caption:
        "For A = [[2, 3], [1, 4]], A⁻¹ = (1/5)[[4, −3], [−1, 2]]. Multiplying A by A⁻¹ gives the identity matrix, which leaves any matrix unchanged.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Multiply A = [[1, 2], [3, 4]] by B = [[2, 0], [1, 1]].",
      steps: [
        {
          move: "Compute the top-left entry: 1×2 + 2×1 = 4.",
          why:
            "The first row of A dots the first column of B. Both products use the same inner index, which is why the dimensions must match.",
        },
        {
          move: "Compute the top-right: 1×0 + 2×1 = 2. The bottom-left is 3×2 + 4×1 = 10.",
          why:
            "Each output entry pairs a row of A with a column of B. The positions come from the row and column indices, not from the order of the numbers.",
        },
        {
          move: "Compute the bottom-right: 3×0 + 4×1 = 4. The product is [[4, 2], [10, 4]].",
          why:
            "All four entries follow the same rule. Reversing the order would generally produce a different matrix.",
        },
      ],
      answer: "AB = [[4, 2], [10, 4]].",
    },
    {
      id: "w2",
      prompt:
        "Find the determinant of A = [[2, 3], [1, 4]] and explain what it says about the transformation.",
      steps: [
        {
          move: "Compute ad − bc = 2×4 − 3×1 = 8 − 3 = 5.",
          why:
            "The determinant is the difference of the diagonal products. The subtraction is what makes a zero determinant possible when the rows are dependent.",
        },
        {
          move: "The absolute value 5 means areas are scaled by 5.",
          why:
            "A unit square maps to a parallelogram whose area is the determinant. A factor larger than one enlarges areas.",
        },
        {
          move: "The determinant is 5; the positive sign means orientation is preserved, and the non-zero value means an inverse exists.",
          why:
            "A negative determinant would reverse orientation; zero would collapse area and make the matrix non-invertible.",
        },
      ],
      answer: "det A = 5; areas scale by 5, orientation is preserved, and A is invertible.",
    },
    {
      id: "w3",
      prompt: "Find the inverse of A = [[2, 3], [1, 4]] and check one entry of the product A A⁻¹.",
      steps: [
        {
          move: "Compute the determinant: 2×4 − 3×1 = 5.",
          why:
            "The determinant is non-zero, so the inverse exists. If it were zero, the formula would divide by zero and the transformation would not be reversible.",
        },
        {
          move: "Swap the diagonal entries and negate the off-diagonal entries: [[4, −3], [−1, 2]].",
          why:
            "This rearrangement is the cofactor pattern for a 2×2 matrix. It is derived from solving the two simultaneous equations that undo the transformation.",
        },
        {
          move: "Divide every entry by the determinant: A⁻¹ = (1/5)[[4, −3], [−1, 2]] = [[4/5, −3/5], [−1/5, 2/5]].",
          why:
            "Scaling by the reciprocal determinant makes the product with A the identity. The inverse must undo both the rotation and the area scaling.",
        },
        {
          move: "Check the top-left entry of A A⁻¹: 2(4/5) + 3(−1/5) = 8/5 − 3/5 = 1. The top-right is 2(−3/5) + 3(2/5) = 0, as the identity requires.",
          why:
            "A check against the identity catches a sign or division error in the inverse. The calculation confirms the formula before it is used to solve a system.",
        },
      ],
      answer: "A⁻¹ = [[4/5, −3/5], [−1/5, 2/5]], and A A⁻¹ = I.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Matrix multiplication is commutative because multiplication of numbers is commutative.",
      whyItFails:
        "Matrix multiplication composes transformations, and transformations do not generally commute. Rotating then reflecting is not the same as reflecting then rotating. Even when both AB and BA are defined, the entries usually differ, so the order is part of the operation.",
      correction:
        "Read AB as “apply B, then A” under the column-vector convention. Check the order in the problem and do not swap matrices to make the arithmetic easier.",
      contrast: {
        wrong: "AB = BA for any matrices of the same size.",
        right: "AB and BA can differ; matrix multiplication is not commutative.",
      },
    },
    {
      id: "m2",
      belief: "Every 2×2 matrix has an inverse.",
      whyItFails:
        "The inverse formula divides by the determinant. If the determinant is zero, the division is undefined and the transformation collapses the plane, so information is lost. Distinct vectors can map to the same output, and no inverse can recover which input was used.",
      correction:
        "Compute the determinant first. A non-zero determinant means an inverse exists; zero means the matrix is singular and the transformation is not reversible.",
      contrast: {
        wrong: "Use the inverse formula for any matrix.",
        right: "Check det A ≠ 0 before using A⁻¹.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Compute the determinant of [[3, 1], [2, 5]].",
      hint: "Use ad − bc with the diagonals.",
      answer: "3×5 − 1×2 = 15 − 2 = 13.",
      feedback: {
        correct: "You subtracted the off-diagonal product from the main diagonal product.",
        incorrect:
          "The determinant is 3×5 − 1×2 = 13, not the sum of the diagonal products.",
      },
    },
    {
      id: "p2",
      prompt: "What does a determinant of zero mean geometrically?",
      hint: "Think about the area of the image of a unit square.",
      answer:
        "The transformation collapses the plane to a line or a point, so area becomes zero and no inverse exists.",
      feedback: {
        correct: "You connected zero area scaling to the loss of invertibility.",
        incorrect:
          "A zero determinant makes the image degenerate: a 2D region loses area, distinct points can collide, and the matrix has no inverse.",
      },
    },
    {
      id: "p3",
      prompt: "If A has determinant 4, what is the determinant of A⁻¹?",
      hint: "The inverse undoes the area scaling.",
      answer: "1/4, because the inverse scales areas by the reciprocal.",
      feedback: {
        correct: "You treated the determinant as an area factor and reversed it.",
        incorrect:
          "The inverse must undo the scaling, so its determinant is the reciprocal of 4, namely 1/4.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "For A = [[3, 1], [2, 4]] and B = [[1, 2], [5, 0]], what is the top-left entry of AB?",
      modelAnswer: "8",
      marking: [
        "Dots the first row of A with the first column of B.",
        "Computes 3×1 + 1×5 = 8.",
      ],
      check: { accepted: ["8", "eight"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the determinant of [[4, 2], [3, 5]]?",
      modelAnswer: "14",
      marking: [
        "Computes 4×5 − 2×3.",
        "Subtracts the off-diagonal product rather than adding it.",
      ],
      check: { accepted: ["14", "fourteen"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why a 2×2 matrix with determinant zero has no inverse. Use the idea of area and distinct inputs.",
      modelAnswer:
        "The determinant is the factor by which the transformation scales area. If it is zero, a 2D region collapses to a line or a point, so its area becomes zero. Distinct input vectors can then map to the same output, which means the transformation loses information. An inverse would have to recover the original input, but that information is no longer present, so no inverse exists.",
      marking: [
        "Identifies the determinant as an area-scaling factor.",
        "Explains that zero area means a collapse to a line or point.",
        "Connects the lost information to the impossibility of an inverse.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "For A = [[3, 1], [2, 4]] and B = [[1, 2], [5, 0]], compute the full products AB and BA. Show one row-by-column calculation for each. Explain why the two results differ.",
      modelAnswer:
        "AB = [[8, 6], [22, 4]]. The top-left entry is 3×1 + 1×5 = 8; the top-right is 3×2 + 1×0 = 6; the bottom-left is 2×1 + 4×5 = 22; the bottom-right is 2×2 + 4×0 = 4. BA = [[7, 9], [15, 5]], because 1×3 + 2×2 = 7 and so on. The products differ because matrix multiplication composes transformations, and applying A then B is not the same as applying B then A. The row of the left matrix is paired with the column of the right matrix, so changing the order changes which entries are combined.",
      marking: [
        "Computes AB = [[8, 6], [22, 4]] correctly.",
        "Computes BA = [[7, 9], [15, 5]] correctly.",
        "Shows at least one row-by-column calculation rather than only the final matrices.",
        "Explains non-commutativity by the order of transformations or the row-column pairing.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Matrix P = [[2, 0], [0, 3]] and matrix Q = [[0, 1], [1, 0]]. Compute each determinant. Interpret the magnitude as an area scale factor and the sign as orientation, and explain what Q does to the plane.",
      modelAnswer:
        "det(P) = 2×3 − 0×0 = 6. The transformation multiplies areas by 6 and keeps orientation because the determinant is positive. det(Q) = 0×0 − 1×1 = −1. The magnitude 1 means areas are unchanged, while the negative sign means orientation is reversed: Q swaps the axes, which is a reflection in the line y = x. A determinant of −1 therefore describes a reflection, not an enlargement.",
      marking: [
        "Computes det(P) = 6 and det(Q) = −1.",
        "Interprets 6 as an area scale factor for P and 1 as unchanged area for Q.",
        "Interprets the negative sign of det(Q) as reversed orientation or a reflection.",
        "Names what Q does geometrically, such as swapping the axes or reflecting in y = x.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A graphics pipeline applies a rotation matrix R and a reflection matrix F to every point. Explain why RF and FR can give different images. Say what each determinant says about area and orientation.",
      whyItTransfers:
        "The lesson multiplies numerical matrices. The graphics pipeline asks the learner to interpret non-commutativity geometrically and to use determinant multiplicativity without recomputing every entry.",
      answer:
        "RF means reflect first and then rotate, while FR means rotate first and then reflect; the operations do not generally commute, so the final positions differ. The determinant of a product is the product of the determinants. A rotation has determinant 1 and preserves orientation; a reflection has determinant −1 and reverses it. Both products have determinant −1, so both preserve area but reverse orientation, even though the images differ.",
      marking: [
        "Explains the order convention and why the transformations do not commute.",
        "Uses det(AB) = det(A)det(B) to find the determinant of each product.",
        "Distinguishes area scaling from orientation reversal.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "How is the determinant of a 2×2 matrix calculated?",
      answer: "ad − bc for the matrix with rows (a, b) and (c, d).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the identity matrix do to a vector?",
      answer: "It leaves the vector unchanged.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why is matrix multiplication not commutative?",
      answer:
        "It composes transformations, and applying two transformations in the opposite order generally gives a different result.",
      when: "month-later",
    },
  ],
  summary: [
    "Matrix multiplication is row-by-column and composes transformations; order matters.",
    "The determinant ad − bc scales area, and its sign records orientation.",
    "A zero determinant collapses area and means no inverse exists.",
    "The inverse undoes a transformation and exists only when the determinant is non-zero.",
  ],
});
