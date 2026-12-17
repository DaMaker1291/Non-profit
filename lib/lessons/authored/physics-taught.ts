import type { TaughtChoice, TaughtQuickGo } from "../../lesson-contract";

export interface TaughtSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly keyTerms?: readonly string[];
  readonly question: string;
  readonly choices?: readonly TaughtChoice[];
  readonly accepted?: readonly string[];
  readonly answer?: string;
  readonly why: string;
  readonly rule: string;
  readonly quickGo: TaughtQuickGo;
  readonly formula?: {
    readonly notation: string;
    readonly meaning: string;
    readonly example?: string;
  };
}

export interface TaughtLesson {
  readonly hook: string;
  readonly why: string;
  readonly sections: readonly TaughtSection[];
  readonly summary?: readonly string[];
}

const c = (text: string, correct: boolean, why: string): TaughtChoice => ({ text, correct, why });
const q = (prompt: string, choices: readonly TaughtChoice[], why = ""): TaughtQuickGo => ({ prompt, choices, why });

export const PHYSICS_TAUGHT: Record<string, TaughtLesson> = {
  "light-optics": {
    hook:
      "A straw in a glass of water looks broken at the surface. A mirror reverses left and right along your line of sight. An optical fibre keeps light inside a bend. All three come from one wave changing direction.",
    why:
      "Ray diagrams are often drawn as geometry, without the physics. The geometry comes from the wave speed changing between media. Reflection keeps the speed and changes only the direction. Refraction changes both the speed and the direction.",
    sections: [
      {
        heading: "Reflection keeps the speed and reverses the normal component",
        paragraphs: [
          "At a plane mirror, light bounces back into the same medium. The angle of incidence equals the angle of reflection. Both angles are measured from the normal, an imaginary line at right angles to the surface.",
          "The incident ray and the reflected ray sit on opposite sides of the normal. They lie in the same plane, and the two angles are equal. The ray model assumes light travels in straight lines between surfaces.",
          "The speed of the light does not change at a mirror. The same medium sits on both sides, so speed and wavelength stay the same. Only the direction changes.",
          "A plane mirror forms a virtual image behind the mirror. The image sits as far behind the mirror as the object sits in front. It is the same size and the same way up, but it is laterally inverted.",
          "A virtual image is one that no ray actually passes through. You cannot catch it on a screen. A real image can be caught on a screen, because rays do meet there.",
          "The normal is perpendicular to the surface, not along it. Measuring the angle from the mirror instead of the normal is a common error. It gives a wrong ray diagram, even when the drawing looks tidy.",
        ],
        keyTerms: ["angle of incidence", "angle of reflection", "normal", "virtual image", "real image"],
        question: "A ray hits a plane mirror at 30° to the normal. What is the angle of reflection?",
        choices: [
          c("30° to the normal", true, "The angle of reflection equals the angle of incidence, and both are measured from the normal."),
          c("60° to the normal", false, "60° is the angle to the mirror surface, not to the normal. The law uses the normal."),
          c("30° to the mirror surface", false, "The angle of reflection is measured from the normal, not from the surface."),
          c("0°", false, "The ray is not along the normal, so the reflected ray is not along it either."),
        ],
        why: "The law of reflection measures both angles from the normal.",
        rule: "Reflection keeps the wave speed and obeys equal angles measured from the normal.",
        quickGo: q("A ray hits a mirror at 50° to the mirror surface. What is the angle of incidence?", [
          c("40°", true, "The normal is at 90° to the surface, so the angle to the normal is 90° − 50° = 40°."),
          c("50°", false, "50° is the angle to the surface. The law measures from the normal."),
          c("90°", false, "The ray is not along the normal. Subtract 50° from 90°."),
          c("100°", false, "The angle to the normal cannot exceed 90° here."),
        ]),
      },
      {
        heading: "Refraction happens because the wave speed changes",
        paragraphs: [
          "Light slows down when it enters a denser medium, such as glass or water. If the ray meets the boundary at an angle, it bends towards the normal. Leaving the denser medium, the light speeds up and bends away from the normal.",
          "The frequency stays the same across the boundary. The wavelength must change, because v = f λ and the speed has changed. The refractive index n compares two speeds. It divides the speed in a vacuum by the speed in the material, so n = c/v.",
          "A larger n means a slower speed and a stronger bend. Water has an index of about 1.33 and glass about 1.50. This boundary model assumes two uniform media and one colour.",
          "Refraction explains the broken straw. Light from the straw leaves the water and bends at the surface. Your eye traces the ray back along a straight line, so the straw seems higher and shifted sideways.",
          "Sine is a number you get from an angle. In a right-angled triangle it is the opposite side divided by the hypotenuse. You meet it in trigonometry, and it is the key to Snell's law.",
          "Snell's law gives the angle: n = sin i / sin r. Take n = 1.33 for water and i = 30° in air. Then sin r = sin 30° / 1.33 = 0.376, so r is about 22°. The ray inside the water lies closer to the normal, as a slower medium predicts.",
        ],
        keyTerms: ["refractive index", "Sine", "Snell's law"],
        question: "Light passes from air into water at 30° to the normal. What happens to its speed and direction?",
        choices: [
          c("It slows down and bends towards the normal", true, "Water has a higher refractive index than air, so light travels slower and bends towards the normal."),
          c("It speeds up and bends away from the normal", false, "That is what happens when light leaves water for air, not when it enters water."),
          c("It slows down and bends away from the normal", false, "Slowing down bends the ray towards the normal, not away from it."),
          c("Its speed stays the same and it bends", false, "A bend happens because the speed changes. If the speed stayed the same, the ray would continue straight."),
        ],
        why: "The bend comes from the change in wave speed, not from the angle alone.",
        rule: "Refraction happens because the wave speed changes; entering a denser medium bends the ray towards the normal.",
        quickGo: q("A ray in air meets water at 30° to the normal. Using n = 1.33, what is the angle in water?", [
          c("About 22°", true, "sin r = sin 30° / 1.33 = 0.376, so r is about 22°."),
          c("About 30°", false, "The ray would stay at 30° only if the speed did not change."),
          c("About 40°", false, "The ray bends towards the normal, so the angle in water is smaller than 30°."),
          c("About 48.8°", false, "48.8° is the critical angle for water into air, not the refracted angle here."),
        ]),
        formula: {
          notation: "n = sin i / sin r",
          meaning: "n is the refractive index, i is the angle in the first medium and r is the angle in the second, both measured from the normal. Sine is a number you get from an angle.",
          example: "For water, n = 1.33 and i = 30°, so sin r = sin 30° / 1.33 = 0.376 and r ≈ 22°.",
        },
      },
      {
        heading: "Total internal reflection and lenses",
        paragraphs: [
          "Light inside a denser medium can meet the boundary at a steep angle. The refracted ray then bends so far that it runs along the surface. The incidence angle that does this is the critical angle.",
          "Beyond the critical angle, no light leaves the denser medium. All of it reflects back inside, and this is total internal reflection. The effect needs two conditions: the light must travel from the denser medium to the less dense one, and the incidence angle must exceed the critical angle.",
          "At the critical angle, the refracted ray runs along the surface, so the refracted angle is 90°. Snell's law then gives n = sin C / sin 90°. Since sin 90° = 1, this becomes sin C = 1/n. Here C is the critical angle in degrees, and n is how many times slower light moves in the denser medium than in air, with no unit.",
          "For water into air, sin C = 1/1.33 = 0.752, so C is about 48.8°. Optical fibres use the effect to keep light inside a bend. The model assumes a smooth boundary, because a rough one scatters light out.",
          "A converging lens brings parallel rays to a focus. The rays meet at the focal point, and its distance from the lens is the focal length. The lens equation links the focal length, the object distance and the image distance: 1/f = 1/u + 1/v.",
          "Take u = 30 cm and f = 10 cm. Then 1/v = 1/10 − 1/30 = 1/15, so v = 15 cm. The image forms 15 cm beyond the lens. The magnification is v/u, which here is 15/30 = 0.5, so the image is half the height of the object.",
          "The thin-lens model assumes a thin lens and rays close to the axis. It also assumes a single colour. A real lens blurs colours and bends distant rays differently.",
        ],
        keyTerms: ["critical angle", "total internal reflection", "sin C = 1/n", "focal point", "focal length", "lens equation", "magnification"],
        question: "Light inside water meets the surface at 60° to the normal. What happens?",
        choices: [
          c("It leaves the water and bends away from the normal", false, "60° is beyond the critical angle of about 48.8°, so the light cannot leave."),
          c("It reflects back inside the water", true, "The angle is greater than the critical angle, so total internal reflection keeps the light inside."),
          c("It travels along the surface", false, "That happens at the critical angle, about 48.8°, not at 60°."),
          c("It bends towards the normal and enters the air", false, "Entering air would bend it away from the normal, but at 60° it cannot leave at all."),
        ],
        why: "The critical angle is the largest angle at which light can still leave the denser medium.",
        rule: "Total internal reflection requires a denser-to-less-dense boundary and an angle above the critical angle.",
        quickGo: q("Why does sin C = 1/n follow from Snell's law?", [
          c("Because at the critical angle the refracted angle is 90° and sin 90° = 1", true, "Snell's law gives n = sin C / sin 90°. Since sin 90° = 1, sin C = 1/n."),
          c("Because the critical angle is always 90°", false, "The critical angle is not 90°. The refracted ray runs along the surface, so the refracted angle is 90°."),
          c("Because sine is always 1", false, "Sine varies with the angle. Only sin 90° is 1."),
          c("Because n is always 1", false, "n is the refractive index, which is greater than 1 for a denser medium."),
        ]),
      },
    ],
    summary: [
      "Can you explain why light bends when it enters water?",
      "Can you use Snell's law to find a refracted angle?",
      "Can you explain why a critical angle exists and derive sin C = 1/n?",
      "Can you use the lens equation to find an image distance?",
    ],
  },
  "forces-basics": {
    hook:
      "A book rests on a table. Two forces act on it: its weight pulls it down and the table pushes it up. The two are equal, so the book does not move. Now imagine the table is in a lift that starts to rise: for a moment the book feels heavier. Nothing about the book changed. The forces on it did.",
    why:
      "Forces explain changes in motion, not motion itself. That single distinction is the one most learners miss: they look for a force to keep something moving, when the force is needed only to change how it moves. A free-body diagram makes that visible, because it shows every force acting on one object and nothing else.",
    sections: [
      {
        heading: "A force is an interaction between two objects",
        paragraphs: [
          "A force is a push or a pull that one object exerts on another, measured in newtons. Forces come in pairs: if you push a wall, the wall pushes back on you with the same size force in the opposite direction. That is why a force is never a property of a single object on its own.",
          "When a diagram shows the forces on a box, it shows the pushes and pulls that other things are exerting on the box. It does not show the forces the box exerts on them. Keeping that direction clear is the first step to a correct free-body diagram.",
          "Forces are either contact forces, which need the objects to touch, or non-contact forces, which act at a distance. Friction, air resistance, tension and the normal contact force from a surface are contact forces. Gravity, magnetism and electrostatic attraction are non-contact.",
          "The weight of a book is the Earth pulling it. That pull acts even though the Earth is not touching it. So weight belongs in the non-contact group.",
        ],
        keyTerms: ["force", "contact forces", "non-contact forces", "weight"],
        question: "A book rests on a table. Which force is a non-contact force acting on the book?",
        choices: [
          c("Its weight, from the Earth", true, "Gravity acts at a distance, so the Earth pulls the book without touching it."),
          c("The normal force from the table", false, "The table touches the book, so the normal force is a contact force."),
          c("Friction from the table", false, "Friction needs surfaces to touch, so it is a contact force."),
          c("The push of the air", false, "Air resistance is a contact force from the air touching the book."),
        ],
        why: "Non-contact forces act at a distance, and gravity is the pull of the Earth on the book.",
        rule: "A force is an interaction between two objects, and every force is either contact or non-contact.",
        quickGo: q("You push a wall with 20 N. What force does the wall exert on you?", [
          c("20 N back on you", true, "Forces come in pairs: the wall pushes back with the same size force in the opposite direction."),
          c("0 N, because the wall does not move", false, "The wall pushes back even when it does not move. The pair is equal and opposite."),
          c("20 N on the wall", false, "That is your force on the wall, not the wall's force on you."),
          c("10 N back on you", false, "The pair has the same size, not half."),
        ]),
      },
      {
        heading: "A free-body diagram strips a situation down to the forces on one object",
        paragraphs: [
          "A free-body diagram shows one object as a point or a simple shape, with an arrow for each force acting on it. The arrow's direction is the force's direction, and its length represents the size. Its label gives the value in newtons.",
          "Everything else is left out: the table, the hand, the rope and the ground appear only through the forces they exert. That stripping is the point, because a diagram of the whole scene hides which force acts on which object.",
          "Once the arrows are drawn, the resultant force is found by adding the forces that point the same way and subtracting the ones that point the opposite way. A resultant of zero means the forces are balanced. A non-zero resultant means the forces are unbalanced, and the object's motion will change in the direction of the resultant.",
          "This is the only rule needed for most Key Stage 3 and GCSE force questions. Draw the arrows first, then do the arithmetic.",
        ],
        keyTerms: ["free-body diagram", "resultant force", "balanced", "unbalanced"],
        question: "A trolley is pushed right with 6.0 N while friction acts left with 2.0 N. What is the resultant force?",
        choices: [
          c("4.0 N to the right", true, "The forces act in opposite directions, so subtract: 6.0 N − 2.0 N = 4.0 N to the right."),
          c("8.0 N to the right", false, "Add only forces that point the same way. These point in opposite directions, so subtract."),
          c("4.0 N to the left", false, "The larger force points right, so the resultant points right."),
          c("6.0 N to the right", false, "Friction also acts, so the resultant is smaller than the push."),
        ],
        why: "Opposite forces subtract, and the resultant points the way of the larger force.",
        rule: "A free-body diagram shows only the forces on one object, and the resultant is found by adding or subtracting them along their line.",
        quickGo: q("A box has 20 N up and 20 N down, and 10 N right and 4 N left. What is the resultant?", [
          c("6 N to the right", true, "The vertical forces cancel, and 10 N − 4 N = 6 N to the right."),
          c("12 N to the right", false, "The left force opposes the right force, so subtract 4 N from 10 N."),
          c("0 N", false, "The vertical forces cancel, but the horizontal forces do not."),
          c("40 N down", false, "The vertical forces are equal and opposite, so they cancel."),
        ]),
      },
      {
        heading: "Balanced forces mean constant velocity, not rest",
        paragraphs: [
          "An object with balanced forces keeps doing what it was already doing. If it is still, it stays still. If it is moving at 5 m/s, it continues at 5 m/s in a straight line.",
          "This is Newton's first law, and it is why a puck sliding on ice travels so far. The ice removes most of the friction, so there is almost no resultant force to slow it down. A moving object does not need a forward force to keep moving; it needs a forward force only to overcome friction or to speed up.",
          "A car travelling at a steady 70 mph on a motorway has a driving force from the engine and a total resistive force from air resistance and friction. Those two are equal, so the resultant is zero and the velocity is constant.",
          "Press the accelerator and the driving force becomes larger than the resistance, so the resultant is forwards and the car accelerates. Release it and the resistance becomes larger, so the resultant is backwards and the car slows. In both cases the change in motion follows the direction of the resultant, not the direction of the largest single force.",
        ],
        keyTerms: ["balanced forces", "Newton's first law"],
        question: "A car travels at a steady 70 mph on a straight motorway. What is the resultant force on it?",
        choices: [
          c("Zero", true, "Steady velocity means the acceleration is zero, so the resultant force is zero."),
          c("Forwards, to keep it moving", false, "Motion does not need a resultant force. A resultant force would change the velocity."),
          c("Backwards, because of air resistance", false, "The driving force balances the resistance, so the resultant is zero."),
          c("Equal to the engine force", false, "The engine force is balanced by resistance, so the resultant is zero."),
        ],
        why: "Constant velocity means zero acceleration, and zero acceleration means zero resultant force.",
        rule: "Balanced forces mean constant velocity, not rest; a change in motion needs an unbalanced resultant.",
        quickGo: q("A puck slides on frictionless ice at 3 m/s. What happens to its speed?", [
          c("It stays at 3 m/s", true, "With no resultant force, the velocity stays constant at 3 m/s."),
          c("It slows down gradually", false, "Slowing down needs a resultant force, and frictionless ice provides none."),
          c("It speeds up", false, "Speeding up needs a forward resultant force."),
          c("It stops at once", false, "An object keeps its velocity when the resultant force is zero."),
        ]),
      },
      {
        heading: "Units are part of the answer",
        paragraphs: [
          "A force is measured in newtons, a mass in kilograms, and an acceleration in metres per second squared. Those units are not labels added at the end: they are how you know which quantity you have calculated.",
          "Weight is a force, so it is in newtons; mass is not a force, so it is in kilograms. A statement that a box weighs 5 is incomplete in a way that no amount of correct arithmetic can fix.",
          "The equation linking them is F = m a, where F is the resultant force in newtons, m is the mass in kilograms and a is the acceleration in metres per second squared. The equation applies to the resultant force, not to any single force, which is why the free-body diagram comes first.",
          "For a falling object near the Earth's surface, the weight is W = m g, where g is about 9.8 N/kg. That value is a field strength, not an acceleration in the equation until you divide the weight by the mass.",
        ],
        keyTerms: ["newtons", "kilograms", "F = m a", "W = m g"],
        question: "A 2 kg object has a resultant force of 6 N. What is its acceleration?",
        choices: [
          c("3 m/s²", true, "a = F ÷ m = 6 N ÷ 2 kg = 3 m/s²."),
          c("12 m/s²", false, "Multiply only when the equation gives force. Here divide force by mass."),
          c("6 m/s²", false, "The mass is 2 kg, so divide 6 N by 2 kg."),
          c("3 N", false, "The unit of acceleration is m/s², not N."),
        ],
        why: "Rearrange F = m a to a = F ÷ m, then divide newtons by kilograms.",
        rule: "F = m a applies to the resultant force, and every answer carries its unit.",
        quickGo: q("What is the weight of a 5 kg mass on Earth, where g = 9.8 N/kg?", [
          c("49 N", true, "W = m g = 5 kg × 9.8 N/kg = 49 N."),
          c("5 N", false, "Weight is mass times field strength, not the mass alone."),
          c("49 kg", false, "Weight is a force, so its unit is newtons."),
          c("9.8 N", false, "That is the field strength for 1 kg, not for 5 kg."),
        ]),
        formula: {
          notation: "F = m a",
          meaning: "F is the resultant force in newtons, m is the mass in kilograms and a is the acceleration in metres per second squared.",
          example: "A 2 kg object with a 6 N resultant accelerates at 3 m/s².",
        },
      },
    ],
    summary: [
      "Can you name the contact and non-contact forces on a book resting on a table?",
      "Can you draw a free-body diagram and find the resultant force?",
      "Can you explain why balanced forces mean constant velocity, not rest?",
      "Can you use F = m a and W = m g with the correct units?",
    ],
  },
  "motion-graphs": {
    hook:
      "A bus leaves a stop, waits at a red light, then travels steadily along a straight road. Its distance–time graph climbs, goes flat, then climbs again. The same journey drawn as velocity against time looks completely different: the bus speeds up, slows to a stop at the light, waits, then speeds up again and travels at a steady velocity.",
    why:
      "A graph is a compact story about motion, but only if you know which question each axis answers. The gradient of a distance–time graph tells you how quickly position changes; the gradient of a velocity–time graph tells you how quickly velocity changes; the area under a velocity–time graph tells you how far the object has moved.",
    sections: [
      {
        heading: "The axes are the first sentence of the graph",
        paragraphs: [
          "Before reading any number, name the quantity on each axis and its unit. A distance–time graph plots position against time, so its vertical axis is in metres and its horizontal axis is in seconds. A velocity–time graph plots velocity against time, so its vertical axis is in metres per second.",
          "The same rising line therefore means different things on the two graphs. On the first it is a fast object, and on the second it is an object whose velocity is increasing.",
          "The shape of the line is read between two points, not at a single point. A straight line means the gradient is constant, so the quantity represented by that gradient stays the same. A curved line means the gradient changes, so speed or acceleration is changing.",
          "A flat line means the vertical quantity is not changing. On a distance–time graph that means the object is stationary. On a velocity–time graph it means the velocity is constant, which is not the same as being at rest.",
        ],
        keyTerms: ["distance–time graph", "velocity–time graph", "gradient"],
        question: "A graph has a flat line at 8 m/s on a velocity–time graph. What is the object doing?",
        choices: [
          c("Moving at a steady 8 m/s", true, "A flat velocity–time line means the velocity is not changing, so it stays at 8 m/s."),
          c("Stopped", false, "Stopped would be a flat line at 0 m/s, on the horizontal axis."),
          c("Accelerating at 8 m/s²", false, "Acceleration is the gradient. A flat line has zero gradient, so acceleration is zero."),
          c("Moving backwards", false, "The line is above the axis, so the velocity is positive."),
        ],
        why: "A flat velocity–time line means zero acceleration, not zero velocity.",
        rule: "Read the axes first: a flat distance–time line means stationary, and a flat velocity–time line means constant velocity.",
        quickGo: q("On a distance–time graph, what does a steep straight line mean?", [
          c("A fast constant speed", true, "The gradient is speed. A steep straight line has a large constant gradient."),
          c("The object is far away", false, "Height is position, not speed. Steepness is the gradient."),
          c("The object is accelerating", false, "A straight line has constant gradient, so speed is constant."),
          c("The object is stationary", false, "A stationary object has a flat line."),
        ]),
      },
      {
        heading: "Distance–time: the gradient is speed",
        paragraphs: [
          "On a distance–time graph, gradient is the change in distance divided by the change in time. Those are the units of speed, metres per second, so the gradient is the speed. A steep line means a large distance is covered in a short time, so the object is fast.",
          "A shallow line means the object is slow, and a flat line means its distance is not changing at all, so it is stationary.",
          "For a journey with several stages, calculate the gradient of each straight section separately rather than joining the ends. A graph that rises, flattens and rises again has three different speeds. The gradient of the whole line from start to finish is only the average velocity, not what happened at any particular moment.",
          "The average speed is a separate calculation: total distance travelled divided by total time taken. A return journey is the case that makes the difference unavoidable, because the distance travelled keeps increasing while the displacement can return to zero.",
        ],
        keyTerms: ["speed", "average speed", "displacement"],
        question: "A distance–time graph rises 8 m in 4 s. What is the speed?",
        choices: [
          c("2 m/s", true, "Speed is the gradient: 8 m ÷ 4 s = 2 m/s."),
          c("4 m/s", false, "Divide distance by time: 8 ÷ 4 = 2, not 4."),
          c("32 m/s", false, "Multiply only if the graph gave speed and time. Here divide distance by time."),
          c("0.5 m/s", false, "That is time divided by distance, the inverse of speed."),
        ],
        why: "The gradient of a distance–time graph is speed, so divide distance by time.",
        rule: "On a distance–time graph, the gradient is speed.",
        quickGo: q("A walker goes 8 m out and 6 m back in 10 s. What is the average speed?", [
          c("1.4 m/s", true, "Total distance is 8 + 6 = 14 m, so average speed = 14 m ÷ 10 s = 1.4 m/s."),
          c("0.2 m/s", false, "0.2 m/s uses the displacement of 2 m, not the total distance of 14 m."),
          c("2 m/s", false, "2 m/s is the speed of the first stage, not the average over the whole trip."),
          c("14 m/s", false, "Divide the total distance by the total time, not leave it as distance."),
        ]),
      },
      {
        heading: "Velocity–time: the gradient is acceleration, the area is displacement",
        paragraphs: [
          "On a velocity–time graph, gradient is the change in velocity divided by the change in time, which is acceleration. A positive gradient means velocity is increasing in the positive direction; a negative gradient means it is decreasing, or becoming more negative.",
          "A flat line means the velocity is constant, so the acceleration is zero and the object is not at rest unless the flat line sits on the horizontal axis.",
          "The area between the line and the time axis gives the displacement. Split the area into rectangles and triangles rather than looking for a single formula. A rectangle of height 8 m/s and width 6 s contributes 48 m; a triangle of height 8 m/s and base 4 s contributes 16 m.",
          "If the line crosses below the time axis, that area is negative displacement. The object is moving back towards its starting point, so the signed areas must be added rather than all counted as distance.",
        ],
        keyTerms: ["acceleration", "displacement", "area"],
        question: "A velocity–time graph rises from 0 to 8 m/s in 4 s. What is the acceleration?",
        choices: [
          c("2 m/s²", true, "Acceleration is the gradient: 8 m/s ÷ 4 s = 2 m/s²."),
          c("4 m/s²", false, "Divide the change in velocity by the time: 8 ÷ 4 = 2."),
          c("32 m/s²", false, "Multiply only if the graph gave acceleration and time. Here divide velocity by time."),
          c("0.5 m/s²", false, "That is time divided by velocity, the inverse of acceleration."),
        ],
        why: "The gradient of a velocity–time graph is acceleration, so divide the velocity change by the time.",
        rule: "On a velocity–time graph, the gradient is acceleration and the area under the line is displacement.",
        quickGo: q("A cyclist accelerates from 0 to 8 m/s in 4 s, then travels at 8 m/s for 6 s. What is the total displacement?", [
          c("64 m", true, "Triangle area = ½ × 4 × 8 = 16 m; rectangle area = 8 × 6 = 48 m; total = 64 m."),
          c("48 m", false, "48 m is only the rectangle. Add the 16 m triangle from the acceleration stage."),
          c("16 m", false, "16 m is only the triangle. Add the 48 m rectangle from the steady stage."),
          c("80 m", false, "The triangle is half of 4 × 8, not the full rectangle."),
        ]),
      },
      {
        heading: "Signs, averages and the assumptions a graph makes",
        paragraphs: [
          "Speed is a scalar: it has size but no direction, so it is never negative. Velocity is a vector: its sign says which way the object moves. That is why a graph can show a negative velocity, and why average speed and average velocity can disagree.",
          "A runner who goes 100 m out and 100 m back in 50 s has an average speed of 4 m/s but an average velocity of zero. The displacement is zero even though the distance travelled is 200 m.",
          "The straight-line model assumes constant acceleration between the marked points, and it treats the motion as one-dimensional. Those assumptions are idealisations: a real car changes acceleration continuously, and a real road bends.",
          "The graph is still useful because it captures the part of the motion we care about. An answer should say when the model is being used outside the range where it is a good approximation.",
        ],
        keyTerms: ["speed", "velocity", "scalar", "vector"],
        question: "A runner goes 100 m out and 100 m back in 50 s. What is the average velocity?",
        choices: [
          c("0 m/s", true, "Displacement is zero because the runner returns to the start, so average velocity is zero."),
          c("4 m/s", false, "4 m/s is the average speed, using total distance 200 m."),
          c("2 m/s", false, "That uses only one 100 m leg, not the whole trip."),
          c("−4 m/s", false, "The runner returns to the start, so the displacement is zero, not negative."),
        ],
        why: "Average velocity uses displacement, and a return trip has zero displacement.",
        rule: "Average speed uses total distance, while average velocity uses displacement.",
        quickGo: q("A car moves at −5 m/s and accelerates at −2 m/s². What happens to its speed?", [
          c("It speeds up", true, "Velocity and acceleration point the same way (both negative), so the speed increases."),
          c("It slows down", false, "Slowing down needs acceleration opposite to velocity. Here both are negative."),
          c("It stays at 5 m/s", false, "A non-zero acceleration changes the velocity."),
          c("It stops at once", false, "The acceleration is −2 m/s², so the speed changes gradually."),
        ]),
      },
    ],
    summary: [
      "Can you read speed from the gradient of a distance–time graph?",
      "Can you read acceleration and displacement from a velocity–time graph?",
      "Can you explain why a flat velocity–time line does not mean the object is stopped?",
      "Can you tell average speed apart from average velocity?",
    ],
  },
  "newton-laws": {
    hook:
      "Push a shopping trolley and it speeds up. Push a loaded one and it speeds up less. A swimmer pushes water backwards and moves forwards. A book on a table pushes down while the table pushes up. These are Newton's three laws at work. Force changes motion. Mass resists the change. Forces come in pairs on different bodies.",
    why:
      "Newton's laws are often cut to three sentences. The sentences are easy to use wrongly. The second law needs the resultant force, not one force alone. Weight is a force, while mass is a property of the object. Third-law pairs act on different bodies, so they never cancel on one body.",
    sections: [
      {
        heading: "The first law: no resultant force means no change in velocity",
        paragraphs: [
          "An object stays at rest, or keeps a constant velocity, unless a resultant force acts. Constant velocity means a steady speed in a straight line. So a car cruising on a straight motorway has no resultant force.",
          "The engine still pushes forward, but friction and air resistance balance it. The forces exist, yet they add up to zero.",
          "The first law does not say that motion needs a force. It says that a change in motion needs a resultant force. A spacecraft far from any star drifts at constant velocity with its engine off.",
          "The law also explains what happens when a bus brakes. Passengers lurch forward because their bodies keep the old velocity. The bus slows down, but the passengers do not.",
          "Motion and force are easy to mix up in words. A moving object can have zero resultant force. A still object can have a resultant force for a moment. Think of a ball at the top of its throw: it is still, yet gravity gives it a resultant force downwards.",
        ],
        keyTerms: ["resultant force", "constant velocity"],
        question: "A spacecraft drifts at constant velocity far from any star. What is the resultant force on it?",
        choices: [
          c("Zero", true, "Constant velocity means no change in motion, so the resultant force is zero."),
          c("Forwards, to keep it moving", false, "Motion does not need a force. A forward resultant would speed it up."),
          c("Backwards, to stop it slowing", false, "There is no friction in deep space, and a backward resultant would change its velocity."),
          c("Equal to its mass", false, "Force is not mass. With constant velocity, the resultant is zero."),
        ],
        why: "Constant velocity means zero acceleration, and zero acceleration means zero resultant force.",
        rule: "No resultant force means no change in velocity, not necessarily no motion.",
        quickGo: q("A ball is at the top of its throw for an instant. What is true?", [
          c("Its velocity is zero but the resultant force is downwards", true, "Gravity still acts, so the resultant is downwards even though the velocity is momentarily zero."),
          c("Its velocity and resultant force are both zero", false, "Gravity acts at the top of the throw, so the resultant is not zero."),
          c("Its velocity is downwards and the force is zero", false, "At the top the velocity is momentarily zero, and gravity gives a downward force."),
          c("Its velocity and force are both upwards", false, "Gravity pulls downwards throughout the throw."),
        ]),
      },
      {
        heading: "The second law: F = ma connects force, mass and acceleration",
        paragraphs: [
          "The resultant force on an object equals its mass times its acceleration. The acceleration points the same way as the resultant force. A bigger mass needs a bigger force for the same acceleration. That is why a loaded trolley is harder to get moving.",
          "If the resultant force is zero, the acceleration is zero. The first law then follows as a special case.",
          "The equation needs the resultant force, not one applied force on its own. Take a 1,200 kg car. It has a 4,000 N driving force and 400 N of resistance. The resultant is 3,600 N, which gives 3 m/s². Using 4,000 N would overstate the acceleration.",
          "The model assumes the mass stays constant and the resultant force stays steady. A real car burns fuel, so its mass falls. Its resistance also changes with speed.",
          "Draw the forces before you use the equation. Mark the driving force and the resistance with arrows. Subtract the smaller from the larger to find the resultant. Then divide the resultant by the mass to get the acceleration. Check the unit at the end: newtons divided by kilograms give metres per second squared.",
        ],
        keyTerms: ["resultant force", "acceleration"],
        question: "A 1,200 kg car has a 4,000 N driving force and 400 N of resistance. What is its acceleration?",
        choices: [
          c("3 m/s²", true, "Resultant = 4,000 − 400 = 3,600 N; a = 3,600 ÷ 1,200 = 3 m/s²."),
          c("3.33 m/s²", false, "That uses the full 4,000 N driving force and ignores resistance."),
          c("0.3 m/s²", false, "Divide 3,600 N by 1,200 kg, not by 12,000."),
          c("3,600 m/s²", false, "That is the resultant force, not the acceleration. Divide by the mass."),
        ],
        why: "Find the resultant force first, then divide by the mass.",
        rule: "F = ma uses the resultant force and gives acceleration in the same direction.",
        quickGo: q("A 2 kg trolley has a resultant force of 6 N. What is its acceleration?", [
          c("3 m/s²", true, "a = F ÷ m = 6 N ÷ 2 kg = 3 m/s²."),
          c("12 m/s²", false, "Multiply only when the equation gives force. Here divide force by mass."),
          c("6 m/s²", false, "The mass is 2 kg, so divide 6 N by 2 kg."),
          c("3 N", false, "The unit of acceleration is m/s², not N."),
        ]),
        formula: {
          notation: "F = ma",
          meaning: "F is the resultant force in newtons, m is mass in kilograms and a is acceleration in metres per second squared.",
          example: "A resultant force of 3,600 N on a 1,200 kg car gives a = 3,600/1,200 = 3 m/s².",
        },
      },
      {
        heading: "The third law: equal and opposite forces on different bodies",
        paragraphs: [
          "When A pushes B, B pushes A back with an equal and opposite force. The two forces are the same kind and act along the same line. They act on two different bodies.",
          "A swimmer pushes water backwards, and the water pushes the swimmer forwards. The pair does not cancel, because each force acts on a different body. Only forces on the same body can be added to give a resultant.",
          "Mass and weight are often confused, because everyday scales report both. Mass is the amount of matter, measured in kilograms. It does not change when you move to another place. Weight is the gravitational force on that mass, measured in newtons.",
          "Weight depends on the gravitational field strength g. On Earth g is about 9.8 N/kg, so a 5 kg mass weighs 49 N. On the Moon g is about 1.6 N/kg. The same mass weighs about 8 N there.",
          "Third-law pairs are always the same type of force. A gravity pull is paired with another gravity pull. A hand pushes an object, and the object pushes the hand back. Never pair a weight with a normal contact force. Those two act on the same body, so they are not a third-law pair.",
        ],
        keyTerms: ["mass", "weight", "gravitational field strength"],
        question: "A book rests on a table. Which force is the third-law pair to the book's weight?",
        choices: [
          c("The book pulls the Earth upwards with the same size force", true, "The Earth pulls the book down, and the book pulls the Earth up. The pair acts on two different bodies."),
          c("The table pushes the book up", false, "The normal force acts on the book, the same body as the weight, so it is not the third-law pair."),
          c("The book pushes the table down", false, "That pairs with the table's normal force, not with the book's weight."),
          c("The Earth pulls the table down", false, "The weight's pair must be a gravity force from the book on the Earth."),
        ],
        why: "Third-law pairs act on different bodies and are the same type of force.",
        rule: "Third-law pairs are equal and opposite but act on different bodies, so they never cancel each other.",
        quickGo: q("A 10 kg mass is on the Moon, where g = 1.6 N/kg. What is its mass and weight?", [
          c("Mass 10 kg, weight 16 N", true, "Mass does not change with location; weight = m g = 10 kg × 1.6 N/kg = 16 N."),
          c("Mass 10 kg, weight 98 N", false, "98 N is the weight on Earth, where g is 9.8 N/kg."),
          c("Mass 16 kg, weight 10 N", false, "Mass stays 10 kg, and weight is the force in newtons."),
          c("Mass 1.6 kg, weight 10 N", false, "Mass is the amount of matter and stays 10 kg."),
        ]),
      },
    ],
    summary: [
      "Can you explain why constant velocity needs zero resultant force?",
      "Can you use F = ma with the resultant force, not one applied force?",
      "Can you tell mass apart from weight and use W = mg?",
      "Can you explain why third-law pairs never cancel?",
    ],
  },
  "momentum": {
    hook:
      "A loaded lorry at 5 m/s is harder to stop than a cyclist. The lorry has more mass at the same speed. Momentum captures that difference: it is mass times velocity. In a collision, total momentum before equals total momentum after. That holds when no outside force acts. An airbag does not change the momentum change. It stretches the time, so the force is smaller.",
    why:
      "Momentum is conserved, so it is a shortcut for collisions. You compare before and after, instead of analysing every force. One object can gain momentum while another loses it. Impulse links momentum to force. That link explains airbags and crumple zones.",
    sections: [
      {
        heading: "Momentum is mass times velocity",
        paragraphs: [
          "Momentum is mass times velocity, written p = mv. Its unit is the kilogram metre per second. A 2 kg trolley moving at 3 m/s carries 6 kg m/s. A 0.5 kg ball moving at 8 m/s carries 4 kg m/s.",
          "The trolley has more momentum, even though the ball is faster. Momentum is not the same thing as speed.",
          "Momentum is a vector, so its direction matters. Choose one direction and call it positive. An object moving the other way then has negative momentum.",
          "Two objects moving towards each other have momenta of opposite sign. Add them and the signs give a difference, not a sum. This sign slip is the most common error in collision questions. Write each velocity with its sign, and keep that choice to the end.",
        ],
        keyTerms: ["momentum", "vector", "velocity"],
        question: "A 2 kg trolley moves right at 3 m/s. What is its momentum?",
        choices: [
          c("6 kg m/s to the right", true, "p = m v = 2 kg × 3 m/s = 6 kg m/s in the direction of motion."),
          c("1.5 kg m/s to the right", false, "That divides mass by velocity. Momentum is mass times velocity."),
          c("6 kg m/s to the left", false, "The trolley moves right, so its momentum points right."),
          c("6 kg", false, "Momentum has units of kg m/s, not kg."),
        ],
        why: "Momentum is mass times velocity, and its direction is the direction of motion.",
        rule: "Momentum is p = mv, a vector measured in kg m/s.",
        quickGo: q("A 0.5 kg ball moves at 8 m/s. What is its momentum?", [
          c("4 kg m/s", true, "p = 0.5 kg × 8 m/s = 4 kg m/s."),
          c("16 kg m/s", false, "Multiply 0.5 by 8, not 2 by 8."),
          c("8.5 kg m/s", false, "Multiply mass and velocity; do not add them."),
          c("0.0625 kg m/s", false, "That divides mass by velocity."),
        ]),
      },
      {
        heading: "Total momentum is conserved in a closed system",
        paragraphs: [
          "In a closed system, the total momentum stays the same during a collision. A closed system means no outside force acts on the objects. So the total momentum before the event equals the total after.",
          "When two trolleys join, they move off at one shared velocity. The equation is m₁u₁ + m₂u₂ = (m₁ + m₂)v. The same total also holds for explosions, when objects push apart.",
          "Take a 2 kg trolley moving at 3 m/s. It hits a 1 kg trolley at rest, and they join. The momentum before is 6 kg m/s. The combined mass is 3 kg, so 6 = 3v. The shared velocity is 2 m/s.",
          "Conservation does not mean each object keeps its own momentum. During the collision the first trolley slows down. The second trolley speeds up from rest. One loses momentum while the other gains it. The total stays the same, because the law is about the whole system.",
          "Friction with the floor is an outside force. It slowly removes momentum from both trolleys. The law holds for the short interaction, before friction matters. The model assumes a closed system, with no net outside force.",
        ],
        keyTerms: ["closed system", "collision"],
        question: "A 2 kg trolley at 3 m/s hits a stationary 1 kg trolley and they join. What is their common velocity?",
        choices: [
          c("2 m/s", true, "Momentum before = 6 kg m/s; combined mass = 3 kg; v = 6 ÷ 3 = 2 m/s."),
          c("3 m/s", false, "The combined mass is larger, so the shared velocity must be smaller than 3 m/s."),
          c("1.5 m/s", false, "Divide 6 kg m/s by 3 kg, not by 4 kg."),
          c("6 m/s", false, "That is the momentum before, not the velocity after."),
        ],
        why: "Total momentum before equals the combined mass times the shared velocity after.",
        rule: "Total momentum is conserved in a closed system; individual momenta can change.",
        quickGo: q("A 3 kg trolley at 4 m/s hits a stationary 1 kg trolley and they join. What is the common velocity?", [
          c("3 m/s", true, "Momentum before = 12 kg m/s; combined mass = 4 kg; v = 12 ÷ 4 = 3 m/s."),
          c("4 m/s", false, "The combined mass is larger, so the shared velocity is smaller."),
          c("1 m/s", false, "Divide 12 kg m/s by 4 kg, not by 12 kg."),
          c("12 m/s", false, "That is the momentum before, not the velocity."),
        ]),
      },
      {
        heading: "Impulse connects force and time",
        paragraphs: [
          "Impulse is force multiplied by the time the force acts. Impulse equals the change in momentum, so FΔt = Δp. A 0.5 kg ball at 8 m/s has 4 kg m/s of momentum. Stopping it changes the momentum by 4 kg m/s.",
          "Suppose the stop takes 0.02 s. The average force is then 4 ÷ 0.02 = 200 N. Suppose instead the stop takes 0.2 s. The average force falls to just 20 N. The momentum change is the same in both cases.",
          "This is why airbags and crumple zones protect people. A crash still has to bring the passenger to rest. That fixes the momentum change, so Δp cannot be reduced. The airbag stretches the stopping time. A longer time in F = Δp/Δt gives a smaller average force.",
          "A smaller force does less damage to the body. The model assumes the force stays constant, and it treats the objects as rigid. Real seat belts and bones stretch a little. The formula gives an average force, not the peak force in the crash.",
          "Impulse also works the other way round. A force acting for a long time gives a large change in momentum. Think of a rocket engine pushing gas out for minutes. The same equation, FΔt = Δp, gives the gain in momentum. A small force acting for a long time can equal a large force acting briefly.",
        ],
        keyTerms: ["impulse", "momentum change", "average force"],
        question: "Why does an airbag reduce injury in a crash?",
        choices: [
          c("It lengthens the stopping time, so the average force is smaller", true, "The momentum change is fixed. A longer time in F = Δp/Δt gives a smaller average force."),
          c("It reduces the passenger's momentum change", false, "The passenger still has to stop, so the momentum change is the same."),
          c("It increases the passenger's mass", false, "An airbag does not change mass. It changes the stopping time."),
          c("It removes the need for a force", false, "Stopping always needs a force. The airbag makes that force smaller."),
        ],
        why: "The momentum change is fixed, so a longer stopping time gives a smaller average force.",
        rule: "Impulse FΔt equals the change in momentum, so a longer collision time reduces the force.",
        quickGo: q("A 0.5 kg ball at 8 m/s is stopped in 0.02 s. What is the average stopping force?", [
          c("200 N", true, "Δp = 4 kg m/s; F = Δp ÷ Δt = 4 ÷ 0.02 = 200 N."),
          c("4 N", false, "That is the momentum change, not the force. Divide by the time."),
          c("0.08 N", false, "Multiply momentum change by time only if the equation asks for impulse; here divide."),
          c("20 N", false, "20 N is the force if the stop takes 0.2 s, not 0.02 s."),
        ]),
        formula: {
          notation: "FΔt = Δp",
          meaning: "F is the average force in newtons, Δt is the time in seconds, and Δp is the change in momentum in kilogram metres per second.",
          example: "Stopping a 0.5 kg ball at 8 m/s in 0.02 s needs 4 ÷ 0.02 = 200 N.",
        },
      },
    ],
    summary: [
      "Can you calculate momentum and keep its direction?",
      "Can you use conservation of momentum for a collision?",
      "Can you explain why an airbag reduces the force?",
      "Can you use FΔt = Δp to find an average force?",
    ],
  },
  "energy-conservation": {
    hook:
      "A roller coaster climbs slowly, pauses at the top, then races down. It is barely moving at the top and fastest at the bottom. Nothing was added to the car on the way. The climb stored something, and the descent spent it.",
    why:
      "Energy is the number physicists use to keep that story honest. It is not a substance inside a moving object. It is a count of energy in different stores, followed through a transfer. The two formulas below are the common ways to count a store.",
    sections: [
      {
        heading: "Energy is stored, not used up",
        paragraphs: [
          "A system has energy when it can cause a change. A moving ball can dent a wall. A raised mass can spin a turbine as it falls. A stretched spring can launch a toy. Physicists call these possibilities stores.",
          "A moving object has energy in its kinetic store. A raised object has energy in its gravitational store. A stretched or squashed spring has energy in its elastic store. Fuel and food hold chemical energy. A hot object holds thermal energy.",
          "A transfer moves energy from one store to another. Lifting a box moves energy from your muscles to the box and the Earth. Dropping it reverses that transfer. The gravitational store empties as the kinetic store fills.",
          "When the box lands, the kinetic store empties and the thermal store fills. The energy has spread out, not vanished. Physicists call that spreading dissipation. Wasted energy is not destroyed. It is simply spread so thinly that we cannot use it again.",
        ],
        keyTerms: ["energy", "stores", "transfer", "dissipation"],
        question: "A moving ball hits a wall and stops. What happens to its kinetic energy?",
        choices: [
          c("It transfers to the thermal store of the ball, wall and air", true, "The kinetic store empties and the energy spreads to the surroundings as heat and sound."),
          c("It is destroyed by the impact", false, "Energy is never destroyed. It moves to other stores, mostly thermal."),
          c("It disappears because the ball stopped", false, "The ball's kinetic store empties, but the energy continues in the surroundings."),
          c("It turns into mass", false, "Everyday impacts do not convert measurable energy into mass."),
        ],
        why: "Energy is conserved: the kinetic store empties into thermal and sound stores.",
        rule: "Energy is counted in stores and transferred between them; it is never used up.",
        quickGo: q("A stretched spring launches a toy. Which transfer happens?", [
          c("Elastic store to kinetic store", true, "The stretched spring stores elastic energy, which becomes motion of the toy."),
          c("Kinetic store to elastic store", false, "That is the reverse: a moving toy stretching a spring."),
          c("Chemical store to thermal store", false, "No fuel is burned here; the spring's elastic store is the source."),
          c("Gravitational store to elastic store", false, "The toy is not lifted; the spring releases stored elastic energy."),
        ]),
      },
      {
        heading: "Gravitational potential energy depends on mass, height and gravity",
        paragraphs: [
          "Lifting an object works against its weight. Weight is mass times gravitational field strength. The energy transferred is weight times the height lifted. So the energy gained is mass times field strength times height.",
          "This equation assumes the field strength stays constant over the lift. Near the Earth's surface it is about 9.8 newtons per kilogram. The equation also assumes no energy goes into other stores. Over hundreds of kilometres the field weakens, and the simple formula stops being exact.",
          "The formula counts a change, not an absolute amount. We must choose a reference level and call it zero. A book resting on a table has zero gravitational energy in that choice. Lifting it one metre adds the same energy wherever the zero sits.",
          "The reference level cancels when the object comes back to its start. Choosing a different zero changes every number equally. It never changes an energy difference.",
        ],
        keyTerms: ["reference level", "weight"],
        question: "A 2.0 kg book is lifted 1.5 m. Taking g = 9.8 N/kg, how much gravitational energy does it gain?",
        choices: [
          c("29.4 J", true, "GPE = m g h = 2.0 × 9.8 × 1.5 = 29.4 J."),
          c("19.6 J", false, "19.6 J is the weight in newtons, not the energy. Multiply by the height."),
          c("2.0 J", false, "Multiply mass, field strength and height, not just use the mass."),
          c("14.7 J", false, "That uses half the mass. The book is 2.0 kg."),
        ],
        why: "Gravitational potential energy gained is mass times field strength times height.",
        rule: "Gravitational potential energy gained is m g h, measured in joules.",
        quickGo: q("A 0.50 kg ball is lifted 2.0 m. Taking g = 9.8 N/kg, what is its GPE gain?", [
          c("9.8 J", true, "GPE = 0.50 × 9.8 × 2.0 = 9.8 J."),
          c("4.9 J", false, "That uses a height of 1.0 m, not 2.0 m."),
          c("19.6 J", false, "That uses a mass of 1.0 kg, not 0.50 kg."),
          c("0.98 J", false, "Multiply 0.50 by 9.8 by 2.0, not divide by 10."),
        ]),
        formula: {
          notation: "GPE = m g h",
          meaning: "GPE is gravitational potential energy in joules, m is mass in kilograms, g is gravitational field strength in newtons per kilogram, and h is height in metres.",
          example: "A 2 kg book lifted 1.5 m gains 2 × 9.8 × 1.5 = 29.4 J.",
        },
      },
      {
        heading: "Kinetic energy depends on mass and the square of speed",
        paragraphs: [
          "Kinetic energy is the energy an object has because it is moving. Doubling the mass doubles the store. Doubling the speed multiplies it by four, because speed is squared. That is why braking distance grows so fast.",
          "At twice the speed the brakes must remove four times the energy. A car at 30 m/s moves twice as fast as at 15 m/s. Its kinetic energy is four times larger.",
          "The formula assumes the speed is much lower than the speed of light. For everyday vehicles that assumption is safe. It also assumes the mass stays the same.",
          "The square also means a light object can carry more energy than a heavy one. A 0.10 kg ball at 20 m/s has 20 J. A 2.0 kg ball at 2 m/s has 4 J. Mass matters, and speed matters more sharply.",
          "The formula counts the motion of the whole object. It assumes the object is not spinning. A spinning ball has extra rotational kinetic energy.",
        ],
        keyTerms: ["kinetic energy"],
        question: "A 0.20 kg ball moves at 5.0 m/s. What is its kinetic energy?",
        choices: [
          c("2.5 J", true, "KE = ½ m v² = ½ × 0.20 × 25 = 2.5 J."),
          c("5.0 J", false, "That forgets the ½ in the kinetic energy formula."),
          c("0.5 J", false, "That uses 5 m/s without squaring it."),
          c("25 J", false, "That uses the speed squared but forgets the mass and the ½."),
        ],
        why: "Kinetic energy is one half times mass times speed squared.",
        rule: "Kinetic energy is ½ m v², so doubling the speed multiplies it by four.",
        quickGo: q("A car's speed doubles. What happens to its kinetic energy?", [
          c("It becomes four times larger", true, "KE depends on v², so doubling v multiplies KE by 2² = 4."),
          c("It doubles", false, "Doubling the speed squares the factor, so the energy grows by four."),
          c("It stays the same", false, "Kinetic energy depends on speed, so it must change."),
          c("It halves", false, "Higher speed means more kinetic energy, not less."),
        ]),
        formula: {
          notation: "KE = ½ m v²",
          meaning: "KE is kinetic energy in joules, m is mass in kilograms, and v is speed in metres per second.",
          example: "A 0.20 kg ball at 5 m/s has ½ × 0.20 × 25 = 2.5 J.",
        },
      },
      {
        heading: "Conservation lets you follow the whole transfer",
        paragraphs: [
          "In a closed system the total energy stays constant. Energy moves between stores, and it can leave the system as heat or sound. It is never created or destroyed.",
          "A falling ball is closed only with the Earth and the air included. With the ball alone, the missing energy sits outside the system. This rule turns a description into a calculation.",
          "With no friction, the gravitational loss equals the kinetic gain. The calculation assumes friction and air resistance are negligible. With heating, the same accounting works and the kinetic gain is smaller.",
          "The difference went to the thermal store of the surroundings. Nothing was lost.",
        ],
        keyTerms: ["closed system", "thermal store"],
        question: "A roller coaster has 20,000 J of GPE at the top and 15,000 J of KE at the bottom. Where did the other 5,000 J go?",
        choices: [
          c("To thermal and sound energy in the track and air", true, "Friction and air resistance transfer the missing energy to the surroundings."),
          c("It was destroyed", false, "Energy is never destroyed. It spreads to other stores."),
          c("It is still stored as GPE at the bottom", false, "The bottom is the reference level, so the GPE is zero there."),
          c("It became extra mass", false, "Everyday energy transfers do not create measurable mass."),
        ],
        why: "The total energy is conserved; the missing energy went to thermal and sound stores.",
        rule: "In a closed system the total energy is constant; friction transfers energy to the surroundings.",
        quickGo: q("A 0.50 kg ball falls 1.8 m from rest. Ignoring air resistance, what is its speed just before landing?", [
          c("About 5.9 m/s", true, "GPE lost = 0.50 × 9.8 × 1.8 = 8.82 J; v = √(2 × 8.82 ÷ 0.50) ≈ 5.9 m/s."),
          c("About 8.8 m/s", false, "8.8 is the energy in joules, not the speed."),
          c("About 3.0 m/s", false, "That uses half the height or forgets the square root."),
          c("About 18 m/s", false, "That is roughly double the correct speed."),
        ]),
      },
    ],
    summary: [
      "Can you name the energy store and the transfer in a falling ball?",
      "Can you calculate GPE with m g h?",
      "Can you calculate KE with ½ m v² and explain why speed matters more?",
      "Can you explain why friction does not destroy energy?",
    ],
  },
  "work-power": {
    hook:
      "Lifting a box onto a shelf and carrying it up a ladder can do the same amount of work against gravity, but the ladder takes longer. Work measures the energy transferred by the force; power measures how quickly that transfer happens. A 60 W lamp transfers 60 J every second, while a 1,200 W kettle transfers the same 60 J in a twentieth of a second.",
    why:
      "Work and power are often treated as synonyms for effort, which hides the physics. Work is force times displacement in the direction of the force, so carrying a box horizontally does no work against gravity even though it is tiring. Power is the rate of energy transfer, and efficiency compares useful output with total input.",
    sections: [
      {
        heading: "Work is force times displacement in the force's direction",
        paragraphs: [
          "A force does work when it moves something along its own line. The equation is W = Fs. F is the force in newtons, and s is the displacement in metres. The displacement must be measured along the force. The unit is the joule, which is one newton metre.",
          "Lift a 2 kg mass by 1.5 m. The weight is 2 × 9.8 = 19.6 N. Then the work is 19.6 × 1.5 = 29.4 J. That work is energy moved into the gravitational store. Lower the mass by the same distance and the store gives the energy back.",
          "Force and displacement must point the same way for the full distance to count. A box carried level across a room gains no height. Its weight pulls straight down, and the motion is sideways. The two are perpendicular, so the weight does no work.",
          "The formula assumes the force stays constant. It also assumes the force points along the motion. When it does not, use only the part of the force along that line. A trolley pushed along a floor is the simple case. The push acts along the motion, so the full push counts. Friction acts the other way, so friction does negative work.",
          "The carrier of the box still gets tired. Muscle fibres do internal work, and that is a different force.",
        ],
        keyTerms: ["work", "displacement", "joule"],
        question: "A force of 50 N moves a crate 4 m in the direction of the force. How much work is done?",
        choices: [
          c("200 J", true, "W = F s = 50 N × 4 m = 200 J."),
          c("54 J", false, "Multiply force by distance; do not add them."),
          c("12.5 J", false, "That divides force by distance instead of multiplying."),
          c("200 N", false, "Work is measured in joules, not newtons."),
        ],
        why: "Work is force times displacement along the force.",
        rule: "Work is W = Fs, measured in joules, and only the displacement along the force counts.",
        quickGo: q("A box is carried horizontally across a room at constant height. How much work does gravity do on it?", [
          c("Zero, because gravity is perpendicular to the motion", true, "The weight points down and the motion is sideways, so there is no displacement along the force."),
          c("m g h, because the box has weight", false, "The height does not change, so the vertical displacement is zero."),
          c("Equal to the force times the room length", false, "The force and displacement are perpendicular, so their product along the force is zero."),
          c("Negative work", false, "Gravity does zero work here, not negative work."),
        ]),
        formula: {
          notation: "W = Fs",
          meaning: "W is work in joules, F is force in newtons, and s is displacement in metres along the force.",
          example: "A 19.6 N weight lifted 1.5 m gives W = 19.6 × 1.5 = 29.4 J.",
        },
      },
      {
        heading: "Power is the rate of doing work",
        paragraphs: [
          "Power is P = W/t, and it is measured in watts. One watt is one joule per second. Do 29.4 J of work in 0.5 s and you need 58.8 W. Do the same work in 2 s and you need only 14.7 W.",
          "The energy transferred is the same. Only the rate changed. A 60 W lamp transfers 60 J every second. A 1,200 W kettle transfers 60 J in a twentieth of a second. A more powerful machine does not always do more work. It does the same work faster.",
          "Total work is power times time, so W = Pt. The idea works for any store or transfer. Electrical power is P = VI. Mechanical power for a steady force is P = Fv. The common idea is energy per second.",
          "This calculation assumes the rate stays constant. A lift climbing at a steady speed has a steady power. A lift starting from rest does not. When the rate changes, use the average power instead. You can also work out the energy for each part and add them.",
        ],
        keyTerms: ["power", "watt", "average power"],
        question: "A machine does 600 J of work in 3 s. What is its power?",
        choices: [
          c("200 W", true, "P = W ÷ t = 600 J ÷ 3 s = 200 W."),
          c("1,800 W", false, "Multiply work by time only if you want energy from power; here divide."),
          c("600 W", false, "Divide by the 3 s as well as using the 600 J."),
          c("200 J", false, "Power is measured in watts, not joules."),
        ],
        why: "Power is work divided by time.",
        rule: "Power is P = W/t, measured in watts, and it measures the rate of energy transfer.",
        quickGo: q("A 2,000 W motor runs for 1 s. A 100 W motor runs for 100 s. Which does more work?", [
          c("The 100 W motor, with 10,000 J", true, "W = P t: 2,000 × 1 = 2,000 J, while 100 × 100 = 10,000 J."),
          c("The 2,000 W motor, because it is more powerful", false, "Power is the rate. The total work also depends on how long it runs."),
          c("They do the same work", false, "2,000 J and 10,000 J are not equal."),
          c("Neither does work", false, "Both transfer energy, so both do work."),
        ]),
        formula: {
          notation: "P = W/t",
          meaning: "P is power in watts, W is work in joules, and t is time in seconds.",
          example: "29.4 J transferred in 0.5 s gives 58.8 W.",
        },
      },
      {
        heading: "Efficiency compares useful output with total input",
        paragraphs: [
          "Efficiency compares the useful output with the total input. Divide the useful energy by the energy supplied. A motor draws 200 J and delivers 150 J of useful work. Its efficiency is 150/200 = 0.75. Multiply by 100 to write 75%.",
          "The other 50 J is not lost. It is transferred to the surroundings, mostly by heating and sound. A real machine cannot do better than 1.",
          "The model assumes the input and output cover the same time. It also assumes we counted every store. Charge a phone and the charger warms up. So the useful share of the input is under 1.",
          "Energy can also sit inside a machine for a while. Then a short measurement can look better than 1, which seems impossible. It is not a broken law. The missing energy is in a store we left out. Measure over a long enough time, and the sum balances again.",
        ],
        keyTerms: ["efficiency", "useful output", "total input"],
        question: "A motor uses 200 J and delivers 150 J of useful work. What is its efficiency?",
        choices: [
          c("75%", true, "Efficiency = 150 ÷ 200 = 0.75, or 75%."),
          c("50%", false, "That uses the 50 J wasted, not the 150 J useful output."),
          c("133%", false, "Efficiency cannot exceed 100%; divide useful by total input."),
          c("150%", false, "Divide by the total input of 200 J, not leave the useful output as a percentage."),
        ],
        why: "Efficiency is useful output divided by total input.",
        rule: "Efficiency compares useful output with total input and cannot exceed 1.",
        quickGo: q("A lamp uses 100 J of electrical energy and produces 20 J of useful light. What is its efficiency?", [
          c("20%", true, "20 ÷ 100 = 0.2, or 20%."),
          c("80%", false, "80% is the share transferred to the surroundings, not the useful share."),
          c("5%", false, "That divides total input by useful output, the wrong way round."),
          c("100%", false, "Only 20 J of the 100 J is useful light."),
        ]),
      },
    ],
    summary: [
      "Can you calculate work with W = Fs and explain why a horizontal carry does no work against gravity?",
      "Can you calculate power with P = W/t?",
      "Can you explain why a more powerful machine does not always do more work?",
      "Can you calculate efficiency and say where the wasted energy goes?",
    ],
  },
  "waves-basics": {
    hook:
      "A stadium crowd does a wave. Each person stands up and sits down. Nobody walks around the stands. The wave travels while the people stay near their seats. A rope shaken at one end does the same. The disturbance moves along the rope. The rope's own particles move in place.",
    why:
      "That split is the idea the whole topic rests on. A wave carries energy from place to place. It does not carry the material with it. The oscillation and the travel are two separate things. Then amplitude, wavelength and frequency stop being a list. They become measurements of one moving pattern, and the wave equation joins them.",
    sections: [
      {
        heading: "The oscillation and the travel are two different motions",
        paragraphs: [
          "The particles oscillate around a resting position. The disturbance moves through the material. The particles do not travel with the wave. They pass the disturbance to their neighbours.",
          "A rope's particles move up and down, and the wave moves along the rope. Sound's particles move back and forth, and the compression moves through the air. Watch a single mark on the rope. It rises and falls in one place. The wave leaves it behind.",
          "A wave carries energy through a material without carrying the material away. The energy arrives at the far end. The same particles are still there.",
          "A leaf on a pond bobs up and down as a wave passes. It is not carried to the far bank. That is the everyday version of this split. The crowd wave shows the same thing. Each person stands and sits in one spot. The ripple of standing people runs round the stands. Energy travels round the ground. People do not.",
        ],
        keyTerms: ["wave", "energy"],
        question: "A leaf floats on a pond as a wave passes. What happens to the leaf?",
        choices: [
          c("It bobs up and down near the same place", true, "The water particles oscillate in place and pass the disturbance on; the leaf is not carried across the pond."),
          c("It travels to the far bank with the wave", false, "A wave carries energy, not the material of the medium."),
          c("It moves in a straight line with the wave", false, "The water particles oscillate around their resting positions, not along the wave."),
          c("It stays completely still", false, "The passing wave makes the leaf bob up and down."),
        ],
        why: "The wave carries energy while the particles of the medium oscillate in place.",
        rule: "A wave transfers energy through a medium while the particles oscillate around their resting positions.",
        quickGo: q("In a stadium wave, what travels round the stands?", [
          c("The disturbance and its energy", true, "Each person stands and sits in place, while the pattern of standing people moves round."),
          c("The people themselves", false, "Nobody walks around the stands; the people stay near their seats."),
          c("The seats", false, "The seats do not move; only the people's motion carries the pattern."),
          c("Nothing at all", false, "The disturbance clearly moves round the stadium."),
        ]),
      },
      {
        heading: "Transverse and longitudinal describe the direction of oscillation",
        paragraphs: [
          "A transverse wave oscillates across the direction of travel. Light is transverse. So is a rope wave. The rope moves up and down while the wave moves along it.",
          "A longitudinal wave oscillates along the direction of travel. Sound is longitudinal. Its air particles move back and forth along the line the wave takes. That motion makes compressions and rarefactions.",
          "A compression is a patch of squeezed air. A rarefaction is a patch of spread-out air. The two patches travel forward together.",
          "The two labels describe the geometry, not the material. Water surface waves are mostly transverse. Sound in air is longitudinal. An earthquake makes both kinds at once.",
          "A learner may label a wave by what it travels through. That learner will misclassify the wave after it changes medium. The label belongs to the motion. Ask which way the oscillation points. Then compare that with the way the wave travels.",
        ],
        keyTerms: ["transverse wave", "longitudinal wave", "compression", "rarefaction"],
        question: "Sound travels through air. Which description is correct?",
        choices: [
          c("Longitudinal, because air particles oscillate along the direction of travel", true, "Sound is longitudinal: the particles move back and forth along the line the wave takes."),
          c("Transverse, because air particles move up and down", false, "Air particles in a sound wave move back and forth along the travel direction, not up and down."),
          c("Transverse, because light is transverse", false, "Light is transverse, but sound is a different kind of wave."),
          c("Neither, because sound is not a wave", false, "Sound is a longitudinal pressure wave."),
        ],
        why: "The direction of oscillation compared with the direction of travel decides the label.",
        rule: "Transverse waves oscillate perpendicular to travel; longitudinal waves oscillate parallel to it.",
        quickGo: q("A rope wave moves along the rope while the rope moves up and down. What kind of wave is it?", [
          c("Transverse", true, "The rope oscillates up and down, perpendicular to the wave's travel along the rope."),
          c("Longitudinal", false, "Longitudinal would mean the rope moves along its own length, not up and down."),
          c("A compression wave", false, "Compressions are a feature of longitudinal waves, not a rope moving up and down."),
          c("An echo", false, "An echo is a reflection, not a type of wave motion."),
        ]),
      },
      {
        heading: "Amplitude, wavelength and frequency measure different features",
        paragraphs: [
          "Amplitude is the largest displacement from the resting position. It is a distance in metres, and it carries the energy. A larger amplitude means more energy, so a louder sound has a larger amplitude.",
          "Wavelength is the distance between two neighbouring crests, also in metres. Frequency counts the complete oscillations each second, and it is measured in hertz. One hertz is one oscillation each second.",
          "Frequency and period are reciprocals. A wave at 4 Hz has a period of a quarter of a second. The source sets the frequency. A speaker driven at 170 Hz makes 170 compressions each second in the air.",
          "The medium sets the speed. Those two facts then fix the wavelength. The same speaker on the same air gives the same frequency. Move it to a different gas and the speed changes. Then the wavelength changes too.",
        ],
        keyTerms: ["amplitude", "wavelength", "frequency", "period", "hertz"],
        question: "A wave completes 20 oscillations in 5.0 s. What is its frequency?",
        choices: [
          c("4.0 Hz", true, "Frequency = 20 ÷ 5.0 s = 4.0 Hz."),
          c("0.25 Hz", false, "That is the period, not the frequency."),
          c("100 Hz", false, "Multiply only if you want the total count from frequency and time; here divide."),
          c("20 Hz", false, "Divide the 20 oscillations by the 5.0 s."),
        ],
        why: "Frequency is the number of complete oscillations each second.",
        rule: "Amplitude sets energy, frequency sets pitch, and period is 1 divided by frequency.",
        quickGo: q("A wave has frequency 4.0 Hz. What is its period?", [
          c("0.25 s", true, "Period = 1 ÷ frequency = 1 ÷ 4.0 Hz = 0.25 s."),
          c("4.0 s", false, "That is the frequency value, not the period."),
          c("2.0 s", false, "Divide 1 by 4.0, not by 2."),
          c("0.5 s", false, "0.5 s is the period of a 2 Hz wave."),
        ]),
      },
      {
        heading: "The wave equation is a consistency check, not a fourth definition",
        paragraphs: [
          "Wave speed is frequency times wavelength. The units show why. Hertz counts oscillations per second. Wavelength counts metres per oscillation. Their product is metres per second.",
          "The equation does not say a higher frequency always gives a higher speed. In one medium the speed is fixed, so a higher frequency means a shorter wavelength. Doubling the frequency halves the wavelength.",
          "The formula assumes a uniform medium and a steady speed. That assumption matters at a boundary. The speed can change where the material changes. Then the wave bends, which we call refraction.",
          "The frequency stays the same across the boundary, because the source drives it. Only the speed and wavelength change. A wave in a new medium keeps its frequency. Those are extensions of the same relationship. A good answer names the assumption it uses.",
        ],
        keyTerms: ["wave speed", "refraction"],
        question: "A wave has frequency 4.0 Hz and wavelength 0.75 m. What is its speed?",
        choices: [
          c("3.0 m/s", true, "v = f λ = 4.0 Hz × 0.75 m = 3.0 m/s."),
          c("4.75 m/s", false, "Multiply frequency and wavelength; do not add them."),
          c("0.19 m/s", false, "That divides wavelength by frequency instead of multiplying."),
          c("3.0 Hz", false, "Wave speed is in metres per second, not hertz."),
        ],
        why: "Wave speed is frequency times wavelength.",
        rule: "Wave speed = frequency × wavelength; in one medium a higher frequency means a shorter wavelength.",
        quickGo: q("A sound wave passes from air into water, where it travels faster. What happens to its frequency and wavelength?", [
          c("Frequency stays the same; wavelength increases", true, "The source sets frequency, and a higher speed with the same frequency needs a longer wavelength."),
          c("Frequency increases; wavelength stays the same", false, "The frequency is set by the source and does not change at the boundary."),
          c("Both decrease", false, "The speed increases, so the wavelength must increase, not decrease."),
          c("Both increase", false, "The frequency stays the same; only the wavelength changes."),
        ]),
        formula: {
          notation: "v = f λ",
          meaning: "v is wave speed in metres per second, f is frequency in hertz, and λ is wavelength in metres.",
          example: "A 4.0 Hz wave with wavelength 0.75 m travels at 4.0 × 0.75 = 3.0 m/s.",
        },
      },
    ],
    summary: [
      "Can you explain why a wave carries energy but not the medium?",
      "Can you tell transverse and longitudinal waves apart?",
      "Can you read amplitude, wavelength, frequency and period from a wave?",
      "Can you use v = f λ and explain what happens at a boundary?",
    ],
  },
  "sound-acoustics": {
    hook:
      "A bell ringing inside a glass jar fades as the air is pumped out. The bell is still moving, but there is nothing to carry the vibration to your ear. Sound is a pressure wave in a medium, not a substance that travels on its own. In air it moves at about 340 m/s. An echo from a wall 100 m away returns in about half a second.",
    why:
      "Sound is the wave topic where the medium matters most. Frequency sets pitch, amplitude sets loudness and the medium sets speed. An echo turns that speed into a measurement of distance. Standing waves in pipes and strings explain musical notes. This lesson links the particle picture to the measurements.",
    sections: [
      {
        heading: "Sound is a longitudinal pressure wave",
        paragraphs: [
          "A vibrating source pushes and pulls on the air around it. The air particles move back and forth along the same line the sound travels. Scientists call this a longitudinal wave.",
          "The moving particles crowd together in some places and spread out in others. The crowded parts are called compressions. The spread-out parts are called rarefactions.",
          "The particles do not travel from the bell to your ear. They pass the push along to their neighbours instead. That is why sound crosses a room without the air arriving at your ear.",
          "A sound needs a material to travel through. That material is called a medium. In a vacuum there are no particles to squeeze. So a bell in an empty jar makes no sound at all.",
          "The bell still vibrates, but nothing carries the vibration away. Light can cross a vacuum, which is why films show silent explosions in space. The simple model assumes the air is continuous and the pressure changes are small. A very thin gas or a very loud sound would need a more careful model.",
        ],
        keyTerms: ["longitudinal wave", "compression", "rarefaction", "medium"],
        question: "Why can sound not travel through a vacuum?",
        choices: [
          c("There are no particles to carry the vibration", true, "Sound is a mechanical wave; a vacuum has no medium to compress and pass the disturbance on."),
          c("Because sound is not a wave", false, "Sound is a longitudinal pressure wave."),
          c("Because light travels faster", false, "Light's speed is irrelevant; sound needs a medium regardless."),
          c("Because the vacuum is too cold", false, "Temperature is not the reason; the absence of particles is."),
        ],
        why: "Sound needs a medium because it is carried by particle vibrations.",
        rule: "Sound is a longitudinal pressure wave and needs a medium to travel through.",
        quickGo: q("In a sound wave in air, how do the air particles move?", [
          c("Back and forth along the direction of travel", true, "Sound is longitudinal, so the particles oscillate along the line the wave takes."),
          c("Up and down across the direction of travel", false, "That describes a transverse wave, not sound in air."),
          c("From the source all the way to your ear", false, "The particles pass the push along; they do not travel the whole distance."),
          c("They do not move at all", false, "The particles vibrate around their resting positions."),
        ]),
      },
      {
        heading: "Frequency is pitch, amplitude is loudness",
        paragraphs: [
          "Frequency is the number of times the air vibrates each second. We measure it in hertz, which means times per second. A high frequency is heard as a high pitch. A low frequency is heard as a low pitch.",
          "Most people hear from about 20 Hz to 20 kHz. The top of that range falls as people get older. Infrasound sits below the range we can hear. Ultrasound sits above it. Both are still sound waves, and both can be measured.",
          "Amplitude is the size of the pressure change. A bigger amplitude is heard as a louder sound. Loudness is measured in decibels, on a scale that grows quickly. A small rise in decibels can mean a large rise in energy. Doubling the amplitude does not double the decibel reading.",
          "The medium and its temperature set the speed of sound. In air at room temperature, sound travels at about 340 m/s. Sound travels faster in water and faster still in steel.",
        ],
        keyTerms: ["frequency", "pitch", "amplitude", "loudness", "decibel"],
        question: "A sound becomes louder but keeps the same pitch. What changed?",
        choices: [
          c("The amplitude increased", true, "Loudness is set by amplitude, so a louder sound has a larger amplitude."),
          c("The frequency increased", false, "Frequency sets pitch. The pitch stayed the same, so the frequency did not change."),
          c("The speed of sound increased", false, "The medium sets the speed, not the loudness."),
          c("The wavelength doubled", false, "A change in loudness is an amplitude change, not a wavelength change."),
        ],
        why: "Loudness is set by amplitude, while pitch is set by frequency.",
        rule: "Frequency sets pitch, amplitude sets loudness, and the medium sets speed.",
        quickGo: q("A sound wave has frequency 170 Hz and travels at 340 m/s. What is its wavelength?", [
          c("2 m", true, "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m."),
          c("170 m", false, "Divide speed by frequency, not leave the frequency as the answer."),
          c("340 m", false, "That is the speed, not the wavelength."),
          c("0.5 m", false, "That divides frequency by speed, the wrong way round."),
        ]),
      },
      {
        heading: "Echoes and standing waves",
        paragraphs: [
          "An echo is a reflection of sound from a hard surface. The sound travels to the wall and back again. If the round trip takes t seconds, the total path is vt metres. The wall is half of that away, so d = vt/2.",
          "A clap that returns after 0.6 s has travelled 204 m. The wall is 102 m away. Forgetting the factor of two is the usual mistake. It doubles the answer and puts the wall too far away.",
          "Sound reflects at the ends of a pipe or a string. The reflected waves can add together to make a standing wave. A standing wave has points that stay still, called nodes. It also has points that move most, called antinodes.",
          "A pipe open at both ends fits half a wavelength at its lowest note. So the wavelength is twice the pipe length, and f = v/(2L). A pipe closed at one end fits a quarter wavelength instead. Real instruments are not simple pipes. Their shape and the open end shift the note a little.",
        ],
        keyTerms: ["echo", "standing wave", "node", "antinode"],
        question: "An echo returns after 0.4 s. If sound travels at 340 m/s, how far away is the reflector?",
        choices: [
          c("68 m", true, "d = v t / 2 = 340 × 0.4 / 2 = 68 m."),
          c("136 m", false, "That is the round-trip distance. The reflector is half of that away."),
          c("340 m", false, "Multiply speed by time and divide by two."),
          c("34 m", false, "That divides by 4 instead of 2."),
        ],
        why: "The echo time is a round trip, so the one-way distance is half the total path.",
        rule: "An echo distance is d = vt/2 because the sound travels to the reflector and back.",
        quickGo: q("A sound has frequency 500 Hz and wavelength 0.68 m. What is its speed?", [
          c("340 m/s", true, "v = f λ = 500 Hz × 0.68 m = 340 m/s."),
          c("500 m/s", false, "Multiply frequency by wavelength; do not leave the frequency as the speed."),
          c("0.68 m/s", false, "That is the wavelength, not the speed."),
          c("735 m/s", false, "Divide frequency by wavelength, not multiply."),
        ]),
        formula: {
          notation: "d = vt/2",
          meaning: "d is the one-way echo distance in metres, v is sound speed in metres per second, and t is the round-trip time in seconds.",
          example: "At 340 m/s with a 0.6 s round trip, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    ],
    summary: [
      "Can you explain why sound needs a medium?",
      "Can you tell pitch from loudness using frequency and amplitude?",
      "Can you calculate an echo distance with d = vt/2?",
      "Can you use v = f λ to find a wavelength or speed?",
    ],
  },
  "electricity-circuits": {
    hook:
      "Two identical bulbs. One battery. Wire them one after the other. Both look dim. Now wire them side by side. Give each bulb its own path back to the battery. Both look as bright as one bulb alone.",
    why:
      "The bulbs did not change. The battery did not change. So the difference must be in what each bulb gets. A circuit is an energy story told in two currencies. Charge flows, and is never used up. Energy per charge is handed over, and is used up. Keep those two apart, and this topic is simple.",
    sections: [
      {
        heading: "Current is charge passing, not charge used up",
        paragraphs: [
          "A circuit is a closed path for charge. Current is the rate at which charge passes a point. We measure it in amperes. One ampere is one coulomb each second.",
          "A coulomb is a large amount of charge. Charge is never made and never lost. So in one loop, the same charge passes every point. The current is the same before the bulb as after it.",
          "A bulb does not use up current. It takes energy from the charge that passes through. That is why an ammeter reads the same anywhere in a series loop.",
          "An ammeter is the meter that measures current. The two readings either side of a component are not a before and an after. If current were used up, charge would pile up inside the bulb. Nothing in the physics allows that.",
        ],
        keyTerms: ["current", "charge", "ampere", "ammeter"],
        question: "A bulb is in a series loop. How does the current after the bulb compare with the current before it?",
        choices: [
          c("It is the same", true, "Charge is conserved, so the same charge passes every point in a series loop."),
          c("It is smaller, because the bulb uses some up", false, "The bulb transfers energy, not charge. Current is not used up."),
          c("It is larger, because the bulb adds charge", false, "A bulb does not create charge; charge is conserved."),
          c("It is zero after the bulb", false, "The loop is closed, so current continues after the bulb."),
        ],
        why: "Charge is conserved, so current is the same all round a series loop.",
        rule: "Current is the rate of charge flow, and charge is never used up in a circuit.",
        quickGo: q("What does a bulb take from the charge passing through it?", [
          c("Energy", true, "The bulb transfers energy from the charge into light and heat."),
          c("Charge", false, "Charge is not used up; the same charge continues round the loop."),
          c("Current", false, "Current is the rate of charge flow and stays the same in series."),
          c("Resistance", false, "Resistance is a property of the bulb, not something the charge gives up."),
        ]),
      },
      {
        heading: "Potential difference is energy per charge, and it is what gets shared",
        paragraphs: [
          "The battery gives each coulomb a certain amount of energy. As charge passes through a component, some energy leaves as light and heat. The potential difference across that component counts the energy.",
          "It is the energy transferred for each coulomb that passes. Its unit is the volt. One volt is one joule per coulomb. So the number and its unit are both part of the answer.",
          "In a series loop, charge passes every component in turn. The energy per coulomb is handed out in stages. So the potential differences add to the supply voltage.",
          "In a parallel circuit, each branch sits straight across the supply. Every branch gets the whole energy per coulomb. So each branch has the full supply voltage. The current then splits, because the charge has more than one route.",
          "A voltmeter measures potential difference. It is connected across a component, not in line with it.",
        ],
        keyTerms: ["potential difference", "volt", "voltmeter"],
        question: "Two identical bulbs are in series across a 12 V supply. What is the potential difference across each bulb?",
        choices: [
          c("6 V", true, "The supply voltage is shared equally, so each bulb gets 12 ÷ 2 = 6 V."),
          c("12 V", false, "In series the voltage is shared; each bulb does not get the full supply."),
          c("24 V", false, "The voltages add to the supply, so each is smaller than 12 V, not larger."),
          c("0 V", false, "Both bulbs are across the supply and each takes some voltage."),
        ],
        why: "In series the potential differences add to the supply voltage.",
        rule: "Potential difference is energy per coulomb; in series it is shared, and in parallel each branch gets the full supply.",
        quickGo: q("Two bulbs are in parallel across a 6 V supply. What is the potential difference across each bulb?", [
          c("6 V", true, "Each parallel branch sits straight across the supply, so each gets the full 6 V."),
          c("3 V", false, "That would be true in series with identical bulbs, not in parallel."),
          c("12 V", false, "Parallel branches do not add voltages; each gets the supply voltage."),
          c("0 V", false, "Each branch is connected across the supply."),
        ]),
      },
      {
        heading: "Resistance is the opposition that sets the current",
        paragraphs: [
          "Resistance measures how much a component opposes the current. Its unit is the ohm. For a component at a steady temperature, the current is proportional to the potential difference.",
          "Proportional means one doubles when the other doubles. The constant in that link is the resistance. So potential difference equals current times resistance.",
          "Rearranging is the everyday skill. Resistance is voltage divided by current. Current is voltage divided by resistance.",
          "That rule assumes the temperature stays the same. A filament bulb heats up as it glows. Its resistance rises as it gets hotter. So its graph of current against voltage curves. The line is not straight.",
          "Naming the assumption is part of using the equation honestly. Some components break the assumption on purpose. A thermistor changes resistance with temperature. A diode lets current pass one way only.",
        ],
        keyTerms: ["resistance", "ohm", "thermistor", "diode"],
        question: "A 12 V supply drives 3 A through a resistor. What is its resistance?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c("36 Ω", false, "Multiply only if you want voltage from current and resistance; here divide."),
          c("0.25 Ω", false, "That divides current by voltage, the wrong way round."),
          c("4 V", false, "Resistance is measured in ohms, not volts."),
        ],
        why: "Rearrange V = I R to R = V ÷ I.",
        rule: "V = I R holds for a component at constant temperature, and resistance is measured in ohms.",
        quickGo: q("Why does a filament bulb's current–voltage graph curve?", [
          c("Its resistance rises as it heats up", true, "The filament gets hotter, so its resistance increases and the graph is not a straight line."),
          c("Its resistance stays constant", false, "A constant resistance would give a straight line through the origin."),
          c("Its voltage is always zero", false, "The bulb has a voltage across it; the curve is due to heating."),
          c("It stops obeying charge conservation", false, "Charge is still conserved; only the constant-temperature assumption fails."),
        ]),
        formula: {
          notation: "V = I R",
          meaning: "V is potential difference in volts, I is current in amperes, and R is resistance in ohms.",
          example: "A 12 V supply driving 3 A through a resistor gives R = 12 ÷ 3 = 4 Ω.",
        },
      },
      {
        heading: "Series and parallel are consequences, not conventions",
        paragraphs: [
          "In series there is one path. The current has nowhere else to go. So it is the same all round the loop. The resistances add, because charge is pushed through each obstacle in turn.",
          "In parallel there are several paths. The current splits between them. The total resistance falls. A new path makes it easier for charge to flow. So a parallel circuit draws more current from the same supply.",
          "Both rules come from the same two facts. Charge is conserved at a junction. Energy per coulomb is conserved around a loop.",
          "A learner who can derive the rules can start a new question. That question may be one they have never seen. A learner who memorised 'series adds' has nothing to fall back on. A combination circuit needs both rules at once.",
        ],
        keyTerms: ["series", "parallel", "total resistance"],
        question: "Two 6 Ω resistors are in series across a 12 V supply. What is the current?",
        choices: [
          c("1 A", true, "Total resistance = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "That uses only one 6 Ω resistor instead of the total 12 Ω."),
          c("0.5 A", false, "That uses 24 Ω, but the series resistances add to 12 Ω."),
          c("12 A", false, "Divide 12 V by 12 Ω, not leave the voltage as the current."),
        ],
        why: "In series the resistances add, then use I = V ÷ R.",
        rule: "In series current is the same and resistances add; in parallel voltage is the same and currents add.",
        quickGo: q("Two 3 Ω bulbs are in parallel across a 6 V supply. What is the total current from the supply?", [
          c("4 A", true, "Each branch takes 6 ÷ 3 = 2 A, so the total is 2 + 2 = 4 A."),
          c("1 A", false, "That uses a total resistance of 6 Ω, but parallel resistance is lower."),
          c("2 A", false, "That is the current in one branch, not the total."),
          c("12 A", false, "Divide each branch voltage by its resistance before adding."),
        ]),
      },
    ],
    summary: [
      "Can you explain why current is not used up in a bulb?",
      "Can you explain what potential difference measures?",
      "Can you use V = I R and name its assumption?",
      "Can you work out series and parallel currents and voltages?",
    ],
  },
  "magnetism": {
    hook:
      "A compass needle turns to line up with the Earth's field. Switch on a wire near it, and the needle jumps. The current has made its own field. Put that wire between two magnets, and the field pushes it sideways. That push is the motor effect. A loudspeaker and a relay switch use it.",
    why:
      "Magnetism is not just a list of facts about poles. Moving charge makes a magnetic field. A magnetic field pushes moving charge. Field lines map the force a north pole would feel at each point. The motor effect joins electricity to motion. F = BIL gives the size of that force. It holds when the wire is perpendicular to the field.",
    sections: [
      {
        heading: "Poles and field lines",
        paragraphs: [
          "A magnet has a north pole and a south pole. Like poles repel, and unlike poles attract. The force acts at a distance, through the magnetic field.",
          "We draw that field as lines. Outside the magnet, the lines leave the north pole and enter the south pole. Where the lines are close together, the field is strong. Where they spread out, the field is weak.",
          "A compass needle is a small magnet. Its north pole turns to point along the local field line. That is why a compass points north.",
          "A field line is a model, not a thing you can touch. It shows the direction a small north pole would be pushed. The lines never cross, because the field has one direction at each point. If two lines crossed, a compass there would need two directions at once.",
          "The Earth has a magnetic field too. Its magnetic poles are not exactly at the geographic poles. So magnetic north and true north differ, by a small angle in Britain. Stroke a steel pin with a magnet, and it becomes an induced magnet. Its tiny domains line up.",
        ],
        keyTerms: ["magnetic field", "induced magnet"],
        question: "Where is a magnetic field strongest?",
        choices: [
          c("Where the field lines are closest together", true, "Crowded field lines mean a stronger field."),
          c("Where the field lines are farthest apart", false, "Spreading lines mean a weaker field."),
          c("Where two field lines cross", false, "Field lines never cross; the field has one direction at each point."),
          c("At the centre of the magnet only", false, "The field strength varies around the magnet; crowded lines show where it is strong."),
        ],
        why: "The spacing of field lines represents the strength of the field.",
        rule: "Magnetic field lines leave north and enter south, never cross, and crowd where the field is strong.",
        quickGo: q("What happens when you stroke a steel pin with a magnet?", [
          c("It becomes an induced magnet", true, "The pin's magnetic domains line up with the magnet's field."),
          c("It loses all its magnetism", false, "Stroking with a magnet aligns domains and magnetises the pin."),
          c("It becomes a south pole only", false, "The pin gains both a north and a south pole."),
          c("Nothing happens to the pin", false, "Steel can be magnetised by stroking it with a magnet."),
        ]),
      },
      {
        heading: "Current creates a magnetic field",
        paragraphs: [
          "A current is moving charge. Moving charge makes a magnetic field. Around a straight wire, the field forms circles. Reverse the current, and the field reverses too.",
          "Wind the wire into a solenoid. A solenoid is a coil, and inside it the fields add up. The field there is much stronger than around one wire.",
          "Put a soft iron core inside the coil. The core becomes an induced magnet and adds its own field. The result is an electromagnet. Stop the current and the field goes.",
          "Three things make an electromagnet stronger. More current gives a stronger field. More turns of wire do the same. A core that magnetises easily, such as soft iron, helps most. There is a limit. Past a point, extra turns or extra current add little. The core cannot hold more.",
          "Electromagnets are useful because they switch off. A crane lifts scrap steel, then drops it. A relay lets a small current switch a large one. A door lock holds while current flows.",
        ],
        keyTerms: ["solenoid", "electromagnet", "soft iron core"],
        question: "Which change makes an electromagnet stronger?",
        choices: [
          c("Increasing the current", true, "More current gives a stronger magnetic field around the coil."),
          c("Removing the iron core", false, "A soft iron core adds its own field and makes the electromagnet stronger."),
          c("Using fewer turns of wire", false, "More turns add their fields together and make it stronger."),
          c("Switching the current off", false, "Switching off removes the field; an electromagnet only works while current flows."),
        ],
        why: "More current, more turns and a soft iron core each strengthen the field.",
        rule: "A current creates a magnetic field; a coil with a soft iron core makes a switchable electromagnet.",
        quickGo: q("What happens to the field around a straight wire if the current is reversed?", [
          c("The field reverses direction", true, "Reversing the current reverses the direction of the circular magnetic field."),
          c("The field disappears", false, "The current still flows, so the field still exists, just in the opposite direction."),
          c("The field becomes stronger", false, "Reversing the current changes direction, not strength."),
          c("The field becomes a uniform field", false, "A straight wire still has circular field lines."),
        ]),
      },
      {
        heading: "The motor effect and F = BIL",
        paragraphs: [
          "A wire carrying a current can feel a force in a magnetic field. This is the motor effect. The wire must not be parallel to the field. The force is perpendicular to the current and to the field.",
          "Its size comes from F = BIL. B is the flux density, in tesla. I is the current, in amperes. L is the length, in metres. Take B = 0.5 T, I = 2 A and L = 0.3 m. Then F = 0.5 × 2 × 0.3 = 0.3 N.",
          "At an angle, only part of the field counts, so the force is smaller. The formula assumes a uniform field. It also assumes the wire cuts the field at right angles.",
          "A motor uses a coil of wire in a magnetic field. The current goes one way on one side. On the other side it goes the other way. So the two forces point in opposite directions. Two opposite forces on the coil make it turn.",
          "A commutator reverses the current every half turn. Then the coil keeps turning the same way. Fleming's left-hand rule gives the force direction. Point the first finger along the field, from north to south. Point the second finger along the current. The thumb then shows the force.",
        ],
        keyTerms: ["motor effect", "flux density", "tesla", "commutator", "Fleming's left-hand rule"],
        question: "A 0.3 m wire carries 2 A perpendicular to a 0.5 T field. What is the force?",
        choices: [
          c("0.3 N", true, "F = B I L = 0.5 × 2 × 0.3 = 0.3 N."),
          c("0.8 N", false, "Multiply the three values; do not add them."),
          c("3.0 N", false, "That uses 0.5 × 2 × 3, not 0.3 m."),
          c("0.3 T", false, "Force is measured in newtons, not tesla."),
        ],
        why: "The force on a perpendicular wire is flux density times current times length.",
        rule: "A current-carrying wire perpendicular to a field experiences F = BIL.",
        quickGo: q("Why does a current-carrying coil rotate in a magnetic field?", [
          c("The two sides carry current in opposite directions, so the forces are opposite", true, "Opposite forces on the two sides make a turning effect on the coil."),
          c("The coil has no current in it", false, "A motor coil needs current to feel the motor effect."),
          c("The magnetic field is uniform everywhere", false, "A uniform field still gives opposite forces on opposite sides of the coil."),
          c("The commutator pushes the coil", false, "The commutator reverses the current; the magnetic force turns the coil."),
        ]),
        formula: {
          notation: "F = BIL",
          meaning: "F is force in newtons, B is magnetic flux density in tesla, I is current in amperes, and L is wire length in metres.",
          example: "For B = 0.5 T, I = 2 A and L = 0.3 m, F = 0.5 × 2 × 0.3 = 0.3 N.",
        },
      },
    ],
    summary: [
      "Can you describe magnetic field lines and where the field is strongest?",
      "Can you explain how a current makes an electromagnet?",
      "Can you use F = BIL for a wire perpendicular to a field?",
      "Can you explain why a motor coil turns and why it needs a commutator?",
    ],
  },
  "em-induction": {
    hook:
      "Push a magnet into a coil and its meter needle jumps. Hold the magnet still and the needle falls back. The meter reacts to a changing flux, not to a steady magnet. This effect is electromagnetic induction. Generators use it, and so do transformers.",
    why:
      "Induction is the motor effect turned around. A current in a field feels a force. A moving field beside a coil makes a voltage. Generators turn motion into electricity this way. Transformers change voltage because the flux keeps changing. Direct current gives a steady flux, so it does nothing in a transformer.",
    sections: [
      {
        heading: "Induction needs a change, not just a field",
        paragraphs: [
          "Place a bar magnet beside a coil and leave it still. The meter shows nothing at all. Its field crosses the coil, yet no voltage appears. Move the magnet inward instead. The needle twitches at once.",
          "What matters is that the flux through the coil has altered. Electromagnetic induction is the name for this effect. A voltage is pushed across the ends of the wire. Pull the magnet back out and the needle swings the other way. Stop moving the magnet and the effect dies away.",
          "Three things make the induced voltage larger. Push the magnet faster. A quicker move squeezes the same change into less time, so the push is harder. Wind more turns on the coil. Every extra turn adds its own small voltage. Use a stronger magnet, which carries more flux through the coil.",
          "Wind a thousand turns and a hand-driven magnet can light a small lamp. Five turns will not do it. The induced current also sets up its own magnetic field. That new field opposes the motion that caused it. So the coil feels a drag against the magnet.",
        ],
        keyTerms: ["electromagnetic induction", "flux", "induced voltage"],
        question: "A magnet is held still beside a coil. What does the meter show?",
        choices: [
          c("Zero voltage, because the flux is not changing", true, "Induction needs a changing flux; a steady magnet gives no induced voltage."),
          c("A steady voltage", false, "A steady flux does not induce a voltage; the flux must change."),
          c("A voltage that keeps growing", false, "Nothing changes while the magnet is still, so there is no induced voltage."),
          c("A voltage only if the magnet is strong", false, "Even a strong magnet gives no voltage if it is not moving."),
        ],
        why: "Induction needs a changing magnetic flux through the coil.",
        rule: "A changing magnetic flux induces a voltage; a steady field does not.",
        quickGo: q("How can you increase the induced voltage in a coil?", [
          c("Move the magnet faster", true, "A faster change of flux induces a larger voltage."),
          c("Hold the magnet still", false, "A still magnet gives no changing flux and no induced voltage."),
          c("Use fewer turns of wire", false, "More turns add their voltages together; fewer turns reduce the voltage."),
          c("Use a weaker magnet", false, "A stronger magnet carries more flux and induces a larger voltage."),
        ]),
      },
      {
        heading: "Generators turn motion into alternating voltage",
        paragraphs: [
          "A generator is a coil spun between the poles of a magnet. As it rotates, the amount of flux threading the coil rises and falls. The induced voltage rises and falls with it. Twice in each full turn the voltage reverses direction.",
          "Slip rings take the current out while the coil keeps spinning. The wires do not twist up, because each ring turns with its own brush. Power stations build machines like this. The grid needs alternating current, and spinning coils supply it.",
          "Fleming's right-hand rule predicts the direction of the induced current. Point the first finger with the field. Point the thumb along the motion. The second finger then shows the current.",
          "A dynamo for a bicycle lamp is a generator too, but it has a commutator. This split ring swaps the connections at every half turn. So the output current leaves in one direction only. That makes it direct current.",
          "Give the coil a faster spin. The voltage rises, and the alternations come more often. More turns or a stronger magnet raise the voltage as well. Spin it faster still and the lamp burns brighter.",
        ],
        keyTerms: ["generator", "alternating current", "slip rings", "commutator", "Fleming's right-hand rule"],
        question: "What does a commutator do in a dynamo?",
        choices: [
          c("It reverses the connections every half turn so the current leaves in one direction", true, "The split ring swaps connections at each half turn, producing direct current."),
          c("It increases the number of turns", false, "The commutator changes connections; it does not add turns."),
          c("It makes the coil spin faster", false, "The commutator does not drive the coil; it changes the output connections."),
          c("It stores the voltage for later", false, "A commutator is a switch, not a store of energy."),
        ],
        why: "The commutator swaps connections each half turn to give direct current.",
        rule: "A generator induces voltage by changing flux; slip rings give alternating current and a commutator gives direct current.",
        quickGo: q("A generator coil spins faster. What happens to the induced voltage?", [
          c("It rises and alternates more often", true, "Faster spinning changes the flux more quickly and repeats the cycle more often."),
          c("It falls to zero", false, "Faster motion changes the flux more quickly, so the voltage rises."),
          c("It stays exactly the same", false, "A faster change of flux induces a larger voltage."),
          c("It becomes direct current", false, "A faster spin does not change alternating to direct; the connections decide that."),
        ]),
      },
      {
        heading: "Transformers change voltage by the turns ratio",
        paragraphs: [
          "A transformer is two separate coils sharing one iron core. Feed alternating current into the primary coil. Its field in the core keeps growing, collapsing and reversing. The iron carries that changing flux to the secondary coil. There the shifting flux induces a voltage across the ends.",
          "The size of the secondary voltage follows the turns. In a simple formula, primary voltage over secondary voltage equals primary turns over secondary turns. This formula assumes an ideal transformer. It assumes the iron core traps nearly all the flux. It also assumes there is negligible heating in the coils. A real transformer lets a little energy escape as heat.",
          "When the secondary has fewer turns than the primary, the device steps voltage down. When it has more turns, the voltage steps up. In an ideal transformer the power leaving equals the power entering. So reducing the voltage raises the current by the same factor.",
          "That is why a phone charger's lead is thin. It carries a larger current at low volts. A steady direct current will not work. It makes a constant field in the core. There is nothing there to induce a secondary voltage. That is why transformers run on alternating current.",
        ],
        keyTerms: ["transformer", "primary coil", "secondary coil"],
        question: "A transformer has 1,200 primary turns and 100 secondary turns. The primary voltage is 240 V. What is the secondary voltage?",
        choices: [
          c("20 V", true, "Vs = Vp × Ns/Np = 240 × 100/1,200 = 20 V."),
          c("2,880 V", false, "That multiplies by the turns ratio upside down; this is a step-down transformer."),
          c("240 V", false, "The turns ratio changes the voltage; it is not 1:1 here."),
          c("12 V", false, "Divide 240 by 20, not by 12."),
        ],
        why: "The secondary voltage is the primary voltage times the turns ratio.",
        rule: "A transformer changes voltage by the turns ratio and needs alternating current.",
        quickGo: q("Why does a transformer not work with steady direct current?", [
          c("The flux does not change, so no voltage is induced", true, "A steady current gives a steady field, and induction needs a changing flux."),
          c("Direct current has no voltage", false, "Direct current has voltage; the problem is that its flux is steady."),
          c("The iron core blocks direct current", false, "The core carries flux; the issue is that the flux is not changing."),
          c("The secondary coil has too many turns", false, "The turns ratio is not the reason; the steady flux is."),
        ]),
        formula: {
          notation: "Vp/Vs = Np/Ns",
          meaning: "V is voltage in volts, N is the number of turns, and p and s label the primary and secondary coils.",
          example: "With 240 V across 1,200 primary turns and 100 secondary turns, Vs = 240 × 100/1,200 = 20 V.",
        },
      },
    ],
    summary: [
      "Can you explain why a steady magnet induces no voltage?",
      "Can you describe how a generator makes alternating voltage?",
      "Can you use the turns ratio to find a secondary voltage?",
      "Can you explain why transformers need alternating current?",
    ],
  },
  "thermal-physics": {
    hook:
      "A metal spoon in hot soup gets hot fast. A wooden handle stays cool. The metal moves energy through its lattice quickly. A radiator warms a room by convection. The Sun warms the Earth by radiation through empty space. Three mechanisms move the same thing: thermal energy.",
    why:
      "Thermal physics blurs words that must stay apart. Temperature is not heat. Specific heat is not latent heat. Conduction is not convection. The equations look simple, but each answers a different question. E = mcΔT is for a temperature change. E = mL is for a state change. This lesson keeps the store and the transfer separate.",
    sections: [
      {
        heading: "Temperature, heat and the three transfer mechanisms",
        paragraphs: [
          "Temperature measures the average kinetic energy of the particles in a substance. Heat is energy transferred from a hotter body to a cooler one. The transfer happens because of the temperature difference.",
          "A spark can be hotter than a bath. The bath holds far more thermal energy, because it has more particles. Temperature and total thermal energy are different quantities. A thermometer reads temperature, not stored energy.",
          "Conduction passes energy along by particle collisions. Metals conduct well, because free electrons carry energy quickly. Convection moves energy by the flow of a fluid. Warm fluid is less dense, so it rises. Cooler fluid sinks and takes its place.",
          "Radiation carries energy as infrared waves. It needs no medium, so sunlight crosses empty space. Every object above absolute zero radiates. A hot object radiates more than a cool one.",
          "The three mechanisms often work together in one object. A radiator warms the air near it by conduction and radiation. That warm air then rises and carries energy across the room. A vacuum flask slows all three at once. Its silvered walls reflect radiation. Its vacuum stops conduction and convection. The stopper closes the last path.",
        ],
        keyTerms: ["temperature", "heat", "conduction", "convection", "radiation"],
        question: "A metal spoon heats up faster than a wooden spoon in hot soup. Why?",
        choices: [
          c("Metal conducts energy quickly through free electrons", true, "Metals are good conductors because free electrons carry energy rapidly."),
          c("Metal has a higher temperature than the soup", false, "Both start at the soup's temperature; the difference is how quickly energy moves."),
          c("Wood is a better conductor than metal", false, "Wood conducts poorly, which is why it stays cooler."),
          c("Metal radiates more infrared than wood", false, "The main difference here is conduction through the spoon, not radiation."),
        ],
        why: "Conduction moves energy through particle collisions, and metals conduct well.",
        rule: "Temperature measures average particle kinetic energy; heat is energy transferred from hot to cold.",
        quickGo: q("How does a radiator warm the far side of a room?", [
          c("By convection, as warm air rises and circulates", true, "Warm air near the radiator rises and cooler air sinks, carrying energy across the room."),
          c("By conduction through the air", false, "Air is a poor conductor; convection does most of the room heating."),
          c("By radiation only", false, "Radiation helps near the radiator, but convection carries energy across the room."),
          c("By the vacuum between the radiator and the room", false, "There is no vacuum; air fills the room and circulates."),
        ]),
      },
      {
        heading: "Specific heat capacity: energy for a temperature change",
        paragraphs: [
          "Specific heat capacity is the energy to raise one kilogram by one degree Celsius. Water has a high value, about 4,200 J/kg°C. The energy for a temperature change is E = mcΔT.",
          "Take 2 kg of water heated by 10 °C. Then E = 2 × 4,200 × 10 = 84,000 J. Water's high value explains slow kettles and mild coastal climates. Sand has a low value, so it heats and cools quickly. A sea breeze follows from that difference.",
          "The equation assumes no state change during the heating. It also assumes no energy is lost to the surroundings. A third assumption is that c stays constant over the range. In reality c changes slightly with temperature.",
          "A well-insulated container and a small rise keep the model close. The unit of c shows what the energy depends on. Joules per kilogram per degree means energy scales with mass. It also scales with the temperature change.",
        ],
        keyTerms: ["specific heat capacity", "E = mcΔT"],
        question: "How much energy heats 2 kg of water by 10 °C? Take c = 4,200 J/kg°C.",
        choices: [
          c("84,000 J", true, "E = m c ΔT = 2 × 4,200 × 10 = 84,000 J."),
          c("8,400 J", false, "That is ten times too small; multiply by the full 10 °C."),
          c("42,000 J", false, "That uses 1 kg, not 2 kg."),
          c("840,000 J", false, "That uses 100 °C instead of 10 °C."),
        ],
        why: "Energy for a temperature change is mass times specific heat capacity times temperature change.",
        rule: "E = mcΔT applies to a temperature change within one state.",
        quickGo: q("Why does sand heat up faster than water in the Sun?", [
          c("Sand has a lower specific heat capacity", true, "A lower c means less energy is needed for the same temperature rise."),
          c("Sand has a higher specific heat capacity", false, "A higher c would make it heat more slowly, like water."),
          c("Sand receives more sunlight", false, "Both receive similar sunlight; the difference is how much energy each needs to warm up."),
          c("Sand has no thermal energy", false, "Sand has thermal energy; it simply warms with less energy input."),
        ]),
        formula: {
          notation: "E = mcΔT",
          meaning: "E is energy in joules, m is mass in kilograms, c is specific heat capacity in joules per kilogram per degree Celsius, and ΔT is temperature change in degrees Celsius.",
          example: "For 2 kg of water with c = 4,200 J/kg°C and ΔT = 10 °C, E = 84,000 J.",
        },
      },
      {
        heading: "Latent heat: energy for a state change",
        paragraphs: [
          "Melting and boiling happen at a fixed temperature. Energy still goes in, but the reading does not rise. The energy breaks the attractions between particles. It does not raise their average kinetic energy.",
          "The energy per kilogram is the specific latent heat L. The equation is E = mL. For 0.5 kg of ice with L = 334,000 J/kg, melting needs 167,000 J. The temperature stays at 0 °C throughout.",
          "Latent heat of fusion covers solid to liquid changes. Latent heat of vaporisation covers liquid to gas. The second is much larger, because the particles must separate completely.",
          "The model assumes a pure sample at constant pressure. Impurities lower the melting point and change the measured value. A pure sample is part of the idealisation. Boiling point also depends on pressure, so water boils lower on a mountain.",
          "Heating a cold solid to hot gas takes three stages. The temperature rises within the solid. Then it holds steady through melting. It rises again in the liquid, then holds through boiling. Then it rises in the gas. Each steady stage costs latent heat. Each rising stage costs specific heat. A graph of temperature against energy shows the flat steps. That shape tells you which equation applies.",
        ],
        keyTerms: ["latent heat", "fusion", "vaporisation", "E = mL"],
        question: "How much energy melts 0.5 kg of ice at 0 °C? Take L = 334,000 J/kg.",
        choices: [
          c("167,000 J", true, "E = m L = 0.5 × 334,000 = 167,000 J."),
          c("334,000 J", false, "That is the energy for 1 kg, not 0.5 kg."),
          c("668,000 J", false, "That doubles the mass instead of halving it."),
          c("16,700 J", false, "That divides by 20 instead of multiplying by 0.5."),
        ],
        why: "During melting the temperature is constant, so use E = mL.",
        rule: "E = mL applies to a state change at constant temperature.",
        quickGo: q("Why does the temperature stay at 100 °C while water boils?", [
          c("The energy breaks attractions between particles instead of raising their kinetic energy", true, "Latent heat changes the arrangement of particles, not their average kinetic energy."),
          c("The water stops absorbing energy", false, "Energy is still going in; it is used for the state change."),
          c("The water has no specific heat capacity", false, "Water has a high specific heat capacity; boiling is a different process."),
          c("The thermometer is broken", false, "The temperature really does stay constant during a pure state change."),
        ]),
        formula: {
          notation: "E = mL",
          meaning: "E is energy in joules, m is mass in kilograms, and L is specific latent heat in joules per kilogram.",
          example: "For 0.5 kg of ice with L = 334,000 J/kg, E = 0.5 × 334,000 = 167,000 J.",
        },
      },
    ],
    summary: [
      "Can you tell temperature apart from heat?",
      "Can you describe conduction, convection and radiation?",
      "Can you use E = mcΔT for a temperature change?",
      "Can you use E = mL for a state change and explain why the temperature stays constant?",
    ],
  },
  "pressure-fluids": {
    hook:
      "A stiletto heel and a flat shoe push on a floor with the same force. The heel dents wood. The flat shoe does not. The heel presses on a smaller area. In water, pressure grows with depth. A dam is thicker at the bottom for that reason. Hydraulic brakes turn a small force into a large one.",
    why:
      "Pressure links force to area. In a fluid it links depth to density. The two formulas share one idea: a force spread over an area. P = F/A is the direct form. P = ρgh comes from the weight of the fluid above. Hydraulics uses equal pressure to trade force for area.",
    sections: [
      {
        heading: "Pressure is force spread over area",
        paragraphs: [
          "Pressure is force divided by area, so P = F/A. The unit is the pascal, one newton per square metre. A 600 N person on a heel of 0.02 m² presses with 30,000 Pa. The same person on a flat sole of 0.2 m² presses with 3,000 Pa.",
          "The force is unchanged, but the small area concentrates it. Sharp knives cut for the same reason. Wide tyres spread the load on soft ground. A drawing pin works the same way in reverse. The sharp point presses hard, and the wide head stays kind to a thumb.",
          "Only the force perpendicular to the surface counts as pressure. A force along the surface produces shear instead. The area is the contact area, not the whole surface of the object.",
          "The model assumes the force is spread evenly over that area. Real contact can have small points of high pressure. A rough surface may scratch even when the average pressure is low. So the average is a guide, not a guarantee.",
        ],
        keyTerms: ["pressure", "pascal", "contact area"],
        question: "A 600 N person stands on a heel of area 0.02 m². What pressure does the heel exert?",
        choices: [
          c("30,000 Pa", true, "P = F ÷ A = 600 N ÷ 0.02 m² = 30,000 Pa."),
          c("12 Pa", false, "That multiplies force by area instead of dividing."),
          c("3,000 Pa", false, "That uses the flat sole area of 0.2 m², not the heel."),
          c("30,000 N", false, "Pressure is measured in pascals, not newtons."),
        ],
        why: "Pressure is force divided by contact area.",
        rule: "Pressure is force per unit area, measured in pascals.",
        quickGo: q("Why does a sharp knife cut more easily than a blunt one?", [
          c("The same force acts on a much smaller area, so the pressure is larger", true, "A smaller contact area concentrates the force and raises the pressure."),
          c("A sharp knife has more force", false, "The hand supplies the same force; the area is what changes."),
          c("A sharp knife has a larger area", false, "A sharp edge has a smaller contact area, not larger."),
          c("Pressure does not depend on area", false, "Pressure is force divided by area, so area matters."),
        ]),
        formula: {
          notation: "P = F/A",
          meaning: "P is pressure in pascals, F is force in newtons, and A is contact area in square metres.",
          example: "A 600 N force on 0.02 m² gives P = 600 ÷ 0.02 = 30,000 Pa.",
        },
      },
      {
        heading: "Pressure in a fluid increases with depth",
        paragraphs: [
          "In a still fluid, the pressure at depth h is P = ρgh. The pressure comes from the weight of the fluid column above. Density is mass per unit volume, measured in kg/m³.",
          "Take water of 1,000 kg/m³ at 5 m depth, with g = 9.8 N/kg. Then P = 1,000 × 9.8 × 5 = 49,000 Pa. That is the pressure from the water alone. The total also includes atmospheric pressure at the surface.",
          "At one depth, the pressure pushes equally in all directions. A diver feels it on the ears. A hole in a tank sprays sideways as well as down.",
          "The formula assumes a fluid of constant density. It also assumes the fluid is not moving. Water is nearly incompressible, so it fits well. A tall column of gas does not, because gas density falls with height. For a gas, P = ρgh is only a rough guide.",
        ],
        keyTerms: ["density", "depth"],
        question: "What is the water pressure at a depth of 5 m? Take ρ = 1,000 kg/m³ and g = 9.8 N/kg.",
        choices: [
          c("49,000 Pa", true, "P = ρ g h = 1,000 × 9.8 × 5 = 49,000 Pa."),
          c("9,800 Pa", false, "That uses a depth of 1 m, not 5 m."),
          c("490 Pa", false, "That divides by 100 instead of multiplying."),
          c("49,000 N", false, "Pressure is measured in pascals, not newtons."),
        ],
        why: "Fluid pressure is density times field strength times depth.",
        rule: "In a static fluid, pressure increases with depth according to P = ρgh.",
        quickGo: q("A wider tank and a narrow tube are filled to the same depth with water. How do the pressures at the bottom compare?", [
          c("They are the same", true, "Pressure depends on depth, density and g, not on the total volume or shape."),
          c("The wider tank has more pressure", false, "The extra water is spread over a larger area, so the pressure is the same."),
          c("The narrow tube has more pressure", false, "The shape does not change the pressure at a given depth."),
          c("The wider tank has less pressure", false, "Both have the same depth and density, so the pressures match."),
        ]),
        formula: {
          notation: "P = ρgh",
          meaning: "P is fluid pressure in pascals, ρ is density in kilograms per cubic metre, g is gravitational field strength in newtons per kilogram, and h is depth in metres.",
          example: "Water of density 1,000 kg/m³ at 5 m depth gives P = 1,000 × 9.8 × 5 = 49,000 Pa.",
        },
      },
      {
        heading: "Hydraulics uses equal pressure to multiply force",
        paragraphs: [
          "A sealed hydraulic system carries pressure from one piston to another. The pressure is the same at both ends. If the second piston has a larger area, it feels a larger force. The rule is F₂ = F₁ × A₂/A₁.",
          "Push 20 N on 0.01 m² and the pressure is 2,000 Pa. On 0.05 m², that pressure gives 100 N. The force grows by the ratio of the two areas.",
          "The multiplication is not free energy. The small piston must move farther than the large one. Work in equals work out in an ideal system.",
          "The model assumes an incompressible fluid and a sealed system. It also assumes friction is negligible. Real fluid leaks, hoses stretch and friction loses energy. So the real output force is lower than the ideal value. A car lift trades a long slow push for a short strong one.",
          "Pressure also explains floating and sinking. A fluid pushes up on any object placed in it. That upward push is upthrust. It equals the weight of the fluid pushed aside. A block floats when its weight is less than that displaced weight. A steel ship floats because its hull displaces a large volume of water. The same steel block sinks, because it displaces less.",
        ],
        keyTerms: ["hydraulic system", "upthrust"],
        question: "A 30 N force acts on a 0.01 m² piston. What force acts on a 0.06 m² piston?",
        choices: [
          c("180 N", true, "Pressure = 30 ÷ 0.01 = 3,000 Pa; F = 3,000 × 0.06 = 180 N."),
          c("5 N", false, "That divides by the area ratio instead of multiplying."),
          c("30 N", false, "The larger piston feels a larger force because its area is larger."),
          c("3,000 N", false, "That is the pressure in pascals, not the force."),
        ],
        why: "The pressure is the same at both pistons, so the larger area gives a larger force.",
        rule: "Hydraulic systems transmit equal pressure and trade distance for force.",
        quickGo: q("Why does a steel ship float while a steel block sinks?", [
          c("The ship's hull displaces more water, giving more upthrust", true, "Upthrust equals the weight of displaced water; the hollow hull displaces enough to balance the ship's weight."),
          c("Steel is lighter than water", false, "Steel is denser than water; the shape is what matters."),
          c("The ship has no weight", false, "The ship has weight, but it is balanced by upthrust."),
          c("Water pushes only on flat surfaces", false, "Water pushes on all submerged surfaces; the displaced volume sets the upthrust."),
        ]),
      },
    ],
    summary: [
      "Can you use P = F/A and explain why a small area gives a large pressure?",
      "Can you use P = ρgh for pressure in a fluid?",
      "Can you explain why pressure at a depth does not depend on the tank's width?",
      "Can you use equal pressure in a hydraulic system to find a force?",
    ],
  },
  "radioactivity": {
    hook:
      "A radioactive source cannot be switched off. No one can say when a given nucleus will decay. Yet a sample of thousands of nuclei follows a reliable pattern. After one half-life, half of them have decayed. One event is random. A large sample is predictable. Half-life links the two.",
    why:
      "Radioactivity is often taught as three radiations and a formula. The deeper idea is that unstable nuclei decay at random. They release energy and become different nuclei. Alpha and beta decay change the number of protons, so the element changes. Gamma decay changes only the energy. Half-life turns a random process into a clock.",
    sections: [
      {
        heading: "Three radiations with different penetration",
        paragraphs: [
          "An alpha particle is two protons and two neutrons. That is the same as a helium nucleus. It is heavy and it has a double positive charge. It pulls electrons off the atoms it passes, so it loses energy fast. A sheet of paper stops it. So does a few centimetres of air.",
          "That short range is why alpha is safe outside the body and harmful inside it. A beta particle is a fast electron. A neutron in the nucleus turns into a proton and gives off that electron.",
          "Beta is much lighter than alpha. It knocks electrons off atoms far less often, so it keeps going for longer. A few millimetres of aluminium stop it. A thick block of plastic also works.",
          "Gamma radiation is a high-energy electromagnetic wave. It has no charge and no mass. It passes through most matter and weakly ionises what it meets. Thick lead or concrete reduces it. A thin sheet of paper or aluminium does almost nothing to it. The intensity falls as the beam spreads and as the material absorbs it.",
        ],
        keyTerms: ["alpha particle", "beta particle", "gamma radiation"],
        question: "Which radiation is stopped by a sheet of paper?",
        choices: [
          c("Alpha", true, "Alpha particles are heavy and strongly ionising, so a sheet of paper stops them."),
          c("Beta", false, "Beta particles need a few millimetres of aluminium or thick plastic."),
          c("Gamma", false, "Gamma rays need thick lead or concrete; paper does almost nothing."),
          c("None of them", false, "Alpha is stopped by paper, so at least one is."),
        ],
        why: "Alpha particles lose energy quickly and are stopped by paper.",
        rule: "Alpha, beta and gamma differ in charge, mass, ionisation and penetration.",
        quickGo: q("Which radiation has no charge and no mass?", [
          c("Gamma", true, "Gamma is a high-energy electromagnetic wave with no charge and no mass."),
          c("Alpha", false, "Alpha is a helium nucleus with positive charge and mass."),
          c("Beta", false, "Beta is a fast electron with negative charge and small mass."),
          c("All three", false, "Only gamma has no charge and no mass."),
        ]),
      },
      {
        heading: "Decay changes the nucleus",
        paragraphs: [
          "Alpha decay removes two protons and two neutrons from the nucleus. The mass number falls by 4. The atomic number falls by 2. The atom becomes a different element.",
          "Beta decay keeps the mass number the same and raises the atomic number by 1. Gamma emission changes neither number. It only removes extra energy from an excited nucleus.",
          "Charge and nucleon number are conserved in every decay. In beta decay the electron carries away a negative charge. The nucleus is left with one more positive charge. The total charge before and after is the same.",
          "A neutrino also leaves in beta decay. GCSE courses often leave that particle out, so this picture is simplified rather than complete.",
        ],
        keyTerms: ["alpha decay", "beta decay", "gamma emission", "atomic number", "mass number"],
        question: "A nucleus emits an alpha particle. What happens to its mass number and atomic number?",
        choices: [
          c("Mass number falls by 4, atomic number falls by 2", true, "An alpha particle is two protons and two neutrons, so both numbers fall."),
          c("Mass number falls by 2, atomic number falls by 4", false, "That swaps the changes; alpha removes 4 nucleons and 2 protons."),
          c("Mass number stays the same, atomic number rises by 1", false, "That describes beta decay, not alpha decay."),
          c("Both numbers stay the same", false, "Gamma emission leaves both numbers unchanged, not alpha decay."),
        ],
        why: "An alpha particle carries away two protons and two neutrons.",
        rule: "Alpha decay lowers A by 4 and Z by 2; beta decay raises Z by 1; gamma changes neither.",
        quickGo: q("What happens to the atomic number in beta decay?", [
          c("It rises by 1", true, "A neutron turns into a proton, so the nucleus has one more proton."),
          c("It falls by 2", false, "That is alpha decay, not beta decay."),
          c("It stays the same", false, "The proton count increases by one in beta decay."),
          c("It falls by 1", false, "Beta decay adds a proton, so the atomic number rises."),
        ]),
      },
      {
        heading: "Half-life and the statistics of large samples",
        paragraphs: [
          "Half-life is the time for half the nuclei in a sample to decay. After one half-life, half remain. After two, one quarter remain. After three, one eighth remain.",
          "Take 80 g with a half-life of 5 days. Fifteen days is three half-lives. The mass goes 80 g, then 40 g, then 20 g, then 10 g. Activity in becquerels halves in the same way.",
          "A single decay cannot be predicted. A nucleus does not age. It is not more likely to decay tomorrow than today. The half-life describes a large group of nuclei, not one of them.",
          "With only a few atoms the count jumps about. The smooth halving curve appears only when many nuclei are present. The pattern also assumes no new source and nothing lost.",
        ],
        keyTerms: ["half-life", "becquerel", "activity"],
        question: "A 40 g sample has a half-life of 3 years. How much remains after 9 years?",
        choices: [
          c("5 g", true, "9 years is three half-lives: 40 → 20 → 10 → 5 g."),
          c("10 g", false, "That is after two half-lives, not three."),
          c("20 g", false, "That is after one half-life."),
          c("0 g", false, "Half-life halves what remains; it never reaches zero in a finite number of steps."),
        ],
        why: "Count the half-lives, then halve the remaining mass that many times.",
        rule: "Half-life is the time for half a sample to decay; each half-life leaves half of what remains.",
        quickGo: q("A source has 800 Bq and a half-life of 2 hours. What is its activity after 6 hours?", [
          c("100 Bq", true, "6 hours is three half-lives: 800 → 400 → 200 → 100 Bq."),
          c("400 Bq", false, "That is after one half-life, not three."),
          c("200 Bq", false, "That is after two half-lives."),
          c("0 Bq", false, "Activity halves each time and never reaches zero in a finite number of half-lives."),
        ]),
        formula: {
          notation: "remaining = initial × (1/2)ⁿ",
          meaning: "n is the number of half-lives, a count with no unit; remaining and initial are amounts in grams.",
          example: "For 80 g and three half-lives, remaining = 80 × (1/2)³ = 10 g.",
        },
      },
      {
        heading: "Measuring activity and staying safe",
        paragraphs: [
          "Activity is measured in becquerels. One becquerel is one decay each second. A detector reading always includes background radiation. Background comes from rocks, cosmic rays, food and radon gas. That is why a reading is compared with a background count first.",
          "Absorbed dose is measured in grays. It says how much energy the body takes in.",
          "Distance, shielding and time are the three controls. Hold a source with tongs. Keep it away from the body. Put lead or concrete between you and it. Do not stay near it longer than the task needs.",
          "A weak source is safe if it is shielded. Hold it only for a short time. A source that cannot be switched off is still safe. Use it with care.",
        ],
        keyTerms: ["activity", "background radiation", "absorbed dose", "gray"],
        question: "Why is a background count taken before measuring a source?",
        choices: [
          c("To subtract radiation that comes from the surroundings", true, "A detector also picks up background radiation, so the source's count is the reading minus the background."),
          c("To make the source stronger", false, "A background count does not change the source."),
          c("To stop the source decaying", false, "Decay cannot be switched off by a measurement."),
          c("To measure the mass of the source", false, "A background count measures radiation, not mass."),
        ],
        why: "The detector counts background radiation as well as the source, so subtract the background.",
        rule: "Activity is measured in becquerels, and safety uses distance, shielding and time.",
        quickGo: q("Which is the best way to reduce exposure to a radioactive source?", [
          c("Use tongs, keep it away from the body, and shield it", true, "Distance, shielding and short time reduce exposure."),
          c("Hold it close to the body", false, "Closer distance increases exposure."),
          c("Stay near it for a long time", false, "Longer time increases exposure."),
          c("Remove the shielding", false, "Shielding absorbs radiation and reduces exposure."),
        ]),
      },
    ],
    summary: [
      "Can you compare alpha, beta and gamma in charge, mass and penetration?",
      "Can you work out how alpha and beta decay change A and Z?",
      "Can you calculate the amount remaining after a number of half-lives?",
      "Can you explain why one decay is random but a large sample is predictable?",
    ],
  },
  "astrophysics": {
    hook:
      "Light from far galaxies is shifted towards the red end. The farther the galaxy, the bigger the shift. That pattern is Hubble's law. It is the main evidence that the universe is expanding. The same gravity that holds a satellite in orbit also builds stars. It decides whether a star ends as a white dwarf, a neutron star or a black hole.",
    why:
      "Astrophysics uses familiar physics on a huge scale. Orbits use gravity and circular motion. Stars use gravity, pressure and nuclear fusion. Redshift uses wave properties. These topics look separate, but they share one question: how do we know? The evidence for expansion is a link between distance and speed. It is not a picture of the Big Bang.",
    sections: [
      {
        heading: "Orbits are governed by gravity",
        paragraphs: [
          "A planet orbits a star because gravity pulls it inward. That pull is the centripetal force. It changes the planet's direction, not its speed. A smaller orbit needs a faster speed for the same star. That is why Mercury orbits faster than Neptune.",
          "The orbital period is the time for one complete orbit. In a circular orbit, speed is the circumference divided by the period. The model assumes a circular orbit. It also assumes the star is much heavier than the planet. An elliptical orbit has a speed that changes along the path.",
          "The same rule explains a satellite around the Earth. Gravity supplies the inward force. A higher orbit is farther from the mass. The pull there is weaker, so the orbit is slower. That is why the Space Station circles the Earth in about 90 minutes. The Moon takes about 27 days.",
        ],
        keyTerms: ["orbit", "centripetal force", "orbital period"],
        question: "Why does a satellite in a lower orbit travel faster than one in a higher orbit?",
        choices: [
          c("It is closer to the Earth, so gravity is stronger and supplies a larger centripetal force", true, "A stronger inward pull is needed for a smaller orbit, so the satellite moves faster."),
          c("It has less mass", false, "Orbital speed does not depend on the satellite's mass."),
          c("There is no gravity in a higher orbit", false, "Gravity is weaker at higher altitude, not absent."),
          c("It is pushed by the atmosphere", false, "Atmospheric drag slows satellites; it does not speed them up."),
        ],
        why: "A smaller orbit sits in a stronger gravitational field and needs a faster speed.",
        rule: "Gravity provides the centripetal force for orbits, and smaller orbits require faster speeds.",
        quickGo: q("A satellite orbits at radius 4.22 × 10⁷ m with period 86,400 s. What is its orbital speed?", [
          c("About 3.1 × 10³ m/s", true, "v = 2πr/T ≈ 2π × 4.22 × 10⁷ ÷ 86,400 ≈ 3.1 × 10³ m/s."),
          c("About 3.1 × 10⁷ m/s", false, "That is off by a factor of 10,000; divide circumference by period."),
          c("About 4.22 × 10⁷ m/s", false, "That is the radius, not the speed."),
          c("About 86,400 m/s", false, "That is the period in seconds, not the speed."),
        ]),
        formula: {
          notation: "v = 2πr/T",
          meaning: "v is orbital speed in metres per second, r is orbit radius in metres, T is orbital period in seconds, and π is pi.",
          example: "For r = 4.22 × 10⁷ m and T = 86,400 s, v ≈ 3.1 × 10³ m/s.",
        },
      },
      {
        heading: "Stars form, fuse and die",
        paragraphs: [
          "Stars form from clouds of gas and dust. Gravity pulls the cloud inward. The core heats up as it compresses. Hydrogen nuclei then fuse into helium. The energy released pushes outward and balances gravity.",
          "A star spends most of its life fusing hydrogen in its core. That long stage is the main sequence.",
          "When the core runs out of hydrogen, it contracts. The outer layers expand, and a Sun-like star becomes a red giant. It later sheds those layers and leaves a white dwarf. A much heavier star can fuse heavier elements. It may explode as a supernova. What is left can be a neutron star or a black hole. Mass decides the ending.",
          "The colour of a star tells us its surface temperature. Blue-white stars are hotter than orange stars. A star's mass sets its temperature and its brightness. Heavier stars burn their fuel much faster. They live for a few million years. A star like the Sun lasts about ten billion years.",
        ],
        keyTerms: ["main sequence", "red giant", "white dwarf", "supernova", "neutron star", "black hole"],
        question: "What happens to a Sun-like star after its main-sequence stage?",
        choices: [
          c("It becomes a red giant, then leaves a white dwarf", true, "A Sun-like star expands into a red giant, sheds its outer layers and leaves a dense white dwarf."),
          c("It becomes a black hole", false, "Only the most massive stars can become black holes."),
          c("It explodes as a supernova immediately", false, "A Sun-like star does not end in a supernova; it sheds its layers more gently."),
          c("It stops fusing and becomes a planet", false, "Stars do not become planets; the core becomes a white dwarf."),
        ],
        why: "The end of a star depends on its mass, and a Sun-like star leaves a white dwarf.",
        rule: "Stars form from collapsing gas, fuse hydrogen, and end according to their mass.",
        quickGo: q("Why do heavier stars live for a shorter time?", [
          c("They burn their fuel much faster", true, "A heavier star is hotter and brighter, so it uses its hydrogen far more quickly."),
          c("They have less fuel", false, "Heavier stars have more mass and more fuel, but they burn it faster."),
          c("They are farther from Earth", false, "Distance from Earth does not affect a star's lifetime."),
          c("They do not fuse hydrogen", false, "Heavier stars do fuse hydrogen, just much faster."),
        ]),
      },
      {
        heading: "Redshift and the expanding universe",
        paragraphs: [
          "Light from a source moving away has a longer wavelength. The spectrum shifts towards the red end. We call this redshift. For speeds well below light speed, the size of the shift gives the recession speed.",
          "Hubble found a simple pattern. Recession speed is proportional to distance, so v = H₀d. At 100 Mpc with H₀ = 70 km/s/Mpc, v is 7,000 km/s.",
          "This relation is evidence that the universe is expanding. The farther a galaxy is, the faster it moves away. It does not mean Earth is at the centre. The same pattern would be seen from any galaxy.",
          "The model assumes H₀ is the same everywhere. It also assumes each galaxy's own motion is small. At very large distances, the straight-line law needs correction.",
          "The shift is measured with dark lines in the spectrum. Each line sits at a known wavelength in the laboratory. In a galaxy's light, the same lines sit at longer wavelengths. The ratio of the change to the rest wavelength gives the redshift. That is how recession speed is found without visiting the galaxy.",
        ],
        keyTerms: ["redshift", "recession speed"],
        question: "A galaxy is 100 Mpc away. Using H₀ = 70 km/s/Mpc, what is its recession speed?",
        choices: [
          c("7,000 km/s", true, "v = H₀ d = 70 × 100 = 7,000 km/s."),
          c("70 km/s", false, "That is the Hubble constant, not the speed for 100 Mpc."),
          c("1.4 km/s", false, "That divides by 100 instead of multiplying."),
          c("7,000 Mpc", false, "Recession speed is in km/s, not Mpc."),
        ],
        why: "Hubble's law says recession speed is the Hubble constant times distance.",
        rule: "Hubble's law v = H₀d relates recession speed to distance, with no galaxy at a privileged centre.",
        quickGo: q("What does redshift of distant galaxies tell us?", [
          c("The universe is expanding", true, "The farther a galaxy is, the larger its redshift, which is evidence of expansion."),
          c("Earth is at the centre of the universe", false, "The same pattern would be seen from any galaxy; there is no privileged centre."),
          c("The galaxies are moving towards us", false, "Redshift means the light is stretched as the galaxy moves away."),
          c("Light slows down in space", false, "Redshift is a wavelength change, not a change in the speed of light."),
        ]),
        formula: {
          notation: "v = H₀d",
          meaning: "v is recession speed in kilometres per second, d is galaxy distance in megaparsecs, and H₀ is the Hubble constant in km/s per megaparsec.",
          example: "With H₀ = 70 km/s/Mpc and d = 100 Mpc, v = 7,000 km/s.",
        },
      },
    ],
    summary: [
      "Can you explain why a lower orbit needs a faster satellite?",
      "Can you describe how a star like the Sun forms, fuses and ends?",
      "Can you explain what redshift tells us about the universe?",
      "Can you use Hubble's law v = H₀d?",
    ],
  },
  "atoms-nucleus": {
    hook:
      "Most of an atom is empty space. A tiny core holds almost all its mass. That core is the nucleus. Its protons decide which element the atom is. Its neutrons can vary in number. A different neutron count gives a different isotope of the same element.",
    why:
      "The nuclear model came from evidence, not from guesswork. Rutherford fired alpha particles at thin gold foil. Most passed straight through, and a few bounced back. That pattern points to a small, dense, positive centre. Atomic number and mass number track the particles in that centre. Isotopes show how the neutron count can change while the element stays the same.",
    sections: [
      {
        heading: "The nucleus and the shells",
        paragraphs: [
          "Every atom holds a small, heavy core called the nucleus. Protons and neutrons sit inside it. A proton carries a charge of +1, and a neutron carries no charge. Electrons carry a charge of −1, and they move in shells around the nucleus.",
          "In a neutral atom the counts of protons and electrons match. That balance keeps the whole atom uncharged.",
          "The nucleus packs almost all the mass into a tiny space. It is roughly a hundred thousand times narrower than the whole atom. Electrons fill the rest of the atom, and they weigh very little. Because of this, most of the atom is empty space.",
          "The positive protons in the core pull the negative electrons inward. This hold is why the shells stay around the nucleus.",
          "Rutherford's gold-foil experiment changed the model of the atom. Alpha particles were aimed at very thin gold foil. Most went straight through with no bend. A few were pushed off course, and some came back. A spread-out charge could not turn a heavy particle around. So the evidence pointed to a small, dense, positive core.",
        ],
        keyTerms: ["nucleus", "proton", "neutron", "electron", "shells"],
        question: "Why did Rutherford conclude that the atom has a small, dense, positive nucleus?",
        choices: [
          c("A few alpha particles bounced back, which a spread-out charge could not do", true, "The rare large deflections pointed to a tiny, dense, positive centre."),
          c("All alpha particles passed straight through", false, "Most passed through, but the few that bounced back were the key evidence."),
          c("The gold foil was negatively charged", false, "The foil is neutral; the alpha particles were deflected by the positive nucleus."),
          c("Electrons are heavier than alpha particles", false, "Electrons are much lighter than alpha particles and could not bounce them back."),
        ],
        why: "Large deflections require a small, dense, positive centre.",
        rule: "The nucleus is tiny and dense, holds the protons and neutrons, and is surrounded by electron shells.",
        quickGo: q("Why are atoms mostly empty space?", [
          c("The nucleus is tiny compared with the whole atom", true, "The nucleus is about a hundred thousand times narrower than the atom, with electrons occupying the rest."),
          c("Electrons have no mass", false, "Electrons have small mass, but the main reason is the tiny nucleus."),
          c("Protons are spread throughout the atom", false, "Protons are packed into the tiny nucleus."),
          c("Neutrons fill the whole atom", false, "Neutrons sit in the nucleus, not throughout the atom."),
        ]),
      },
      {
        heading: "Atomic number and mass number",
        paragraphs: [
          "Two numbers describe the nucleus of an element. The atomic number, Z, counts the protons. It names the element: six protons always means carbon. The mass number, A, counts protons and neutrons together. The neutron count is the difference, A − Z.",
          "Take carbon-14. Here Z = 6 and A = 14. It has 6 protons and 8 neutrons. In a neutral atom it also has 6 electrons. The mass number is a count of nucleons, so it has no unit.",
          "A nuclide symbol shows A at the top and Z at the bottom. Carbon-14 is written as 14 over 6 beside C.",
          "The mass number is an integer count for one atom. It is not the same as the relative atomic mass in the periodic table. A periodic-table value averages the isotopes in a natural sample. That average is a weighted mean, so it is rarely a whole number. Chlorine is a familiar case, with an average near 35.5.",
          "The average calculation assumes the sample is a plain mix of its isotopes. It also assumes each isotope has the same chemistry, which is nearly true. A single atom, by contrast, has one exact mass number.",
        ],
        keyTerms: ["atomic number", "mass number", "nucleon", "relative atomic mass"],
        question: "A neutral carbon-14 atom has Z = 6 and A = 14. How many neutrons does it have?",
        choices: [
          c("8", true, "Neutrons = A − Z = 14 − 6 = 8."),
          c("6", false, "6 is the number of protons, not neutrons."),
          c("14", false, "14 is the mass number, the total number of nucleons."),
          c("20", false, "Add only if you want the total nucleons; neutrons are A − Z."),
        ],
        why: "The mass number counts protons and neutrons, so subtract the protons to find the neutrons.",
        rule: "Atomic number counts protons; mass number counts protons plus neutrons.",
        quickGo: q("An atom has 11 protons and 12 neutrons. What is its mass number?", [
          c("23", true, "A = Z + N = 11 + 12 = 23."),
          c("11", false, "11 is the atomic number, not the mass number."),
          c("12", false, "12 is the neutron count, not the mass number."),
          c("1", false, "That subtracts the counts instead of adding them."),
        ]),
        formula: {
          notation: "A = Z + N",
          meaning: "A is mass number, Z is atomic number and N is neutron number, all counts with no unit.",
          example: "For carbon-14, Z = 6 and A = 14, so N = 14 − 6 = 8.",
        },
      },
      {
        heading: "Isotopes and why they matter",
        paragraphs: [
          "Isotopes are atoms of one element with different neutron counts. Hydrogen has three isotopes, and each keeps one proton. Adding neutrons changes the mass and the stability of the nucleus. It does not change the charge or the electron shells.",
          "Chemical reactions depend on the electrons. So isotopes of an element behave in the same way. Carbon gives a clear example. Carbon-12 has six protons and six neutrons. Carbon-14 has six protons and eight neutrons. Both atoms form the same bonds with oxygen and hydrogen.",
          "Only the heavier one decays over time, so it can act as a clock. That is why carbon dating uses carbon-14 in old material. Calculations with mass numbers assume the nucleus holds together as one unit. They also assume the stated isotope is pure in the problem.",
          "Numbers of particles inside an atom follow simple rules. The proton count is the atomic number, and the mass number adds the neutrons. Nucleon is the word for either kind of particle in the core. Nuclear charge comes from the protons alone, so each proton adds +e.",
          "An ion forms when electrons are gained or lost. The proton count stays the same. That is why ions of one element still have the same atomic number. These steps assume a single isolated atom. For a sample, you must name the isotope you mean.",
        ],
        keyTerms: ["isotopes", "carbon dating", "ion", "nuclear charge"],
        question: "Why do carbon-12 and carbon-14 behave the same chemically?",
        choices: [
          c("They have the same number of protons and electrons", true, "Chemical behaviour depends on the electron arrangement, which is the same for both isotopes."),
          c("They have the same number of neutrons", false, "Carbon-12 has 6 neutrons and carbon-14 has 8."),
          c("They have the same mass", false, "Their masses differ because their neutron counts differ."),
          c("Neither has a nucleus", false, "Both have a nucleus with 6 protons."),
        ],
        why: "Isotopes of an element have the same electron arrangement, so their chemistry is the same.",
        rule: "Isotopes differ in neutrons, so they have different masses but the same chemistry.",
        quickGo: q("An atom has atomic number 17 and mass number 35. How many neutrons does it have?", [
          c("18", true, "N = A − Z = 35 − 17 = 18."),
          c("17", false, "17 is the proton count, not the neutron count."),
          c("35", false, "35 is the mass number, the total nucleons."),
          c("52", false, "Add only if you want a wrong total; neutrons are A − Z."),
        ]),
      },
    ],
    summary: [
      "Can you describe the nucleus and the electron shells?",
      "Can you use A = Z + N to find protons, neutrons and electrons?",
      "Can you explain why isotopes have the same chemistry?",
      "Can you explain why the mass number is not the relative atomic mass?",
    ],
  },
  "gravity-fields": {
    hook:
      "The Moon does not fall into the Earth. The Space Station does not float free of gravity. Both are falling all the time. They move sideways fast enough to keep missing the ground. Gravity is the force that holds them in orbit. Its strength falls with the square of the distance.",
    why:
      "Gravity is the first force a learner meets that acts at a distance. Nothing touches. The inverse-square law explains why weight changes with height. It also explains why distant planets move more slowly. The orbit part corrects a common belief. Astronauts are not weightless because gravity has gone. This lesson connects the force law to field strength, then to circular motion.",
    sections: [
      {
        heading: "Every mass attracts every other mass",
        paragraphs: [
          "Every mass pulls on every other mass. Newton's law of gravitation gives the size of that pull. The force is proportional to both masses. It is inversely proportional to the square of the distance. The constant G is the gravitational constant. The pull always attracts, and it acts along the line between the centres.",
          "Weight and mass are not the same thing. Mass is the amount of matter, in kilograms. Weight is the pull of gravity on that mass, in newtons. Your mass would not change on the Moon. Your weight would be about one sixth as large. Each kilogram there is pulled by a weaker field.",
          "A uniform sphere behaves as if all its mass sat at the centre. That is why we can treat the Earth as a point mass. Satellite sums use the distance from the centre, not the surface. The model assumes point masses or uniform spheres. It ignores the Earth's spin. The spin makes weight slightly less at the equator than at the poles.",
        ],
        keyTerms: ["gravitational constant", "mass", "weight"],
        question: "What happens to the gravitational force between two masses if the distance between them is doubled?",
        choices: [
          c("It becomes one quarter as large", true, "The force follows an inverse-square law, so doubling r divides the force by 2² = 4."),
          c("It becomes half as large", false, "The force depends on the square of the distance, not the distance itself."),
          c("It doubles", false, "A larger distance weakens the force, not strengthens it."),
          c("It stays the same", false, "The force changes with distance."),
        ],
        why: "Gravitational force is inversely proportional to the square of the distance.",
        rule: "Every mass attracts every other mass with F = G m₁ m₂ / r².",
        quickGo: q("What is the weight of a 60 kg person where g = 9.8 N/kg?", [
          c("588 N", true, "W = m g = 60 × 9.8 = 588 N."),
          c("60 N", false, "Weight is mass times field strength, not mass alone."),
          c("588 kg", false, "Weight is a force, so its unit is newtons."),
          c("9.8 N", false, "That is the field strength for 1 kg, not for 60 kg."),
        ]),
        formula: {
          notation: "F = G m₁ m₂ / r²",
          meaning: "F is gravitational force in newtons, G is the gravitational constant, m₁ and m₂ are masses in kilograms, and r is distance in metres.",
          example: "Doubling either mass doubles the force; doubling the separation makes the force one quarter as large.",
        },
      },
      {
        heading: "Field strength is force per unit mass",
        paragraphs: [
          "Gravitational field strength g is the force on each kilogram. Near the Earth's surface it is about 9.8 N/kg. A 1 kg mass therefore weighs 9.8 N. The field is weaker far from Earth. For a spherical mass, g = GM/r². That is the force law divided by the test mass.",
          "The inverse-square law is a ratio you can use. Double the distance from the centre and the field falls to one quarter. At twice the Earth's radius, g is about 2.45 N/kg. A 100 kg astronaut weighs 245 N there, not 980 N. The mass is still 100 kg. Only the weight changes. Distance is always measured from the centre.",
          "A field diagram shows the pull with arrows. The arrows point towards the mass that makes the field. They sit closer together where the field is stronger. Near the surface the arrows are almost parallel. That is why g is nearly constant across a classroom. Across a whole planet the arrows spread out.",
        ],
        keyTerms: ["gravitational field strength", "inverse-square law"],
        question: "At twice Earth's radius from the centre, what is the gravitational field strength? Take the surface value as 9.8 N/kg.",
        choices: [
          c("2.45 N/kg", true, "Doubling the distance divides g by 2² = 4, so 9.8 ÷ 4 = 2.45 N/kg."),
          c("4.9 N/kg", false, "That halves the field; the inverse-square law divides by four."),
          c("19.6 N/kg", false, "That doubles the field; a larger distance weakens it."),
          c("9.8 N/kg", false, "The field is weaker at twice the radius."),
        ],
        why: "Field strength follows an inverse-square law with distance from the centre.",
        rule: "Gravitational field strength is force per unit mass and follows an inverse-square law.",
        quickGo: q("If the distance between two masses is tripled, what happens to the gravitational force?", [
          c("It becomes one ninth of its original value", true, "Tripling r divides the force by 3² = 9."),
          c("It becomes one third", false, "The force depends on r², so the factor is 9, not 3."),
          c("It triples", false, "A larger distance weakens the force."),
          c("It stays the same", false, "The force changes with distance."),
        ]),
        formula: {
          notation: "g = GM/r²",
          meaning: "g is gravitational field strength in newtons per kilogram, G is the gravitational constant, M is the mass of the planet in kilograms, and r is distance from the centre in metres.",
          example: "At twice Earth's radius, g = 9.8 ÷ 4 = 2.45 N/kg.",
        },
      },
      {
        heading: "Orbits are continuous free fall",
        paragraphs: [
          "A satellite moves sideways very fast. The Earth's surface curves away beneath it. Gravity pulls it down by about the same amount each second. So the satellite keeps missing the ground. Gravity supplies the centripetal force. It changes the direction of the velocity, not its size. This is free fall, and it is why objects seem to float.",
          "A geostationary satellite takes 24 hours for one orbit. It sits above the equator and moves with the Earth's spin. So it stays above one point on the ground. A lower orbit sits in a stronger field. It needs a higher speed, and its period is shorter. The model assumes a circular orbit and a spherical Earth. Real orbits are slightly elliptical.",
          "An orbit can also be elliptical. Then the distance from the centre keeps changing. The satellite moves fastest when it is closest. It moves slowest when it is farthest away. Energy is conserved along the path. A launch needs a high enough sideways speed, or the payload falls back.",
        ],
        keyTerms: ["orbit", "free fall", "geostationary satellite"],
        question: "Why do astronauts on the International Space Station appear to float?",
        choices: [
          c("They and the station are falling around Earth together", true, "They are in free fall, so they seem weightless relative to the station even though gravity is still strong."),
          c("There is no gravity in orbit", false, "Gravity at the station's altitude is still almost as strong as at the surface."),
          c("The station is outside Earth's gravitational field", false, "Earth's field extends far beyond the station."),
          c("They are moving too fast to feel gravity", false, "Speed does not remove gravity; free fall makes them appear weightless."),
        ],
        why: "The station and everything in it are in continuous free fall around Earth.",
        rule: "Orbiting objects are in continuous free fall; gravity provides the centripetal force.",
        quickGo: q("Why does a satellite not fall straight down?", [
          c("Its sideways velocity carries it around Earth as it falls", true, "It has enough sideways speed to keep missing the surface as it falls."),
          c("Gravity does not act on it", false, "Gravity acts on the satellite and provides the centripetal force."),
          c("It is too far from Earth for gravity", false, "Satellites are still well inside Earth's gravitational field."),
          c("It is held up by the atmosphere", false, "There is almost no atmosphere in orbit to hold it up."),
        ]),
      },
    ],
    summary: [
      "Can you use F = G m₁ m₂ / r² and explain the inverse-square law?",
      "Can you calculate weight with W = mg and use g = GM/r²?",
      "Can you explain why astronauts appear weightless in orbit?",
      "Can you describe a geostationary orbit and an elliptical orbit?",
    ],
  },
};
