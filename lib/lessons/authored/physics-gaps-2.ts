import { defineGapLesson } from "./_gap-lesson";

// PHYSICS GAP BATCH 2 — light, sound and magnetism.

export const PHYSICS_LIGHT_OPTICS = defineGapLesson({
  conceptId: "light-optics",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, waves: reflection, refraction, lenses and total internal reflection",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for light and optics. The ray examples and calculations are original.",
  },
  objectives: [
    {
      statement:
        "Apply the law of reflection and explain refraction in terms of a change of wave speed.",
      evidence:
        "The learner states that the angle of incidence equals the angle of reflection and explains that light bends towards the normal when it slows down.",
    },
    {
      statement:
        "Calculate the critical angle for a water–air boundary using sin C = 1/n.",
      evidence:
        "For water with refractive index 1.33, the learner calculates a critical angle of about 48.8°.",
    },
    {
      statement:
        "Use the lens equation to find an image distance and interpret the result.",
      evidence:
        "For an object 30 cm from a converging lens of focal length 10 cm, the learner finds an image 15 cm beyond the lens.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["waves-basics", "trig-ratios"],
    check: [
      {
        id: "d1",
        question: "What is the relationship between wave speed, frequency and wavelength?",
        answer: "v = fλ; speed equals frequency times wavelength.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "What is the sine of 30°?",
        answer: "The sine of 30° is 0.5, because the opposite side is half the hypotenuse in a 30–60–90 triangle.",
        targets: ["trig-ratios"],
      },
    ],
  },
  introduction: {
    hook:
      "A straw in a glass of water looks broken at the surface. A mirror reverses left and right along your line of sight. An optical fibre keeps light inside a bend. All three come from one wave. The wave reflects at a surface. It refracts when its speed changes. It can also be trapped inside a medium when the angle is large enough.",
    why:
      "Ray diagrams are often drawn as geometry, without the physics. The geometry comes from the wave speed changing between media. Reflection keeps the speed and changes only the direction. Refraction changes both the speed and the direction. Total internal reflection happens when light tries to leave a denser medium too shallowly. This lesson links the rays to the speeds. It then uses the lens equation to put a number on an image.",
  },
  explanation: [
    {
      heading: "Reflection keeps the speed and reverses the normal component",
      paragraphs: [
        "At a plane mirror, light bounces back into the same medium. The angle of incidence equals the angle of reflection. Both angles are measured from the normal. The normal is an imaginary line at right angles to the surface. The incident ray and the reflected ray sit on opposite sides of it. They lie in the same plane, and the two angles are equal. The ray model assumes light travels in straight lines between surfaces. It also assumes the mirror is flat and smooth. A rough wall scatters rays in many directions, so it shows no clear image.",
        "The speed of the light does not change at a mirror. The same medium sits on both sides, so speed and wavelength stay the same. Only the direction changes. A plane mirror forms a virtual image behind the mirror. The image sits as far behind the mirror as the object sits in front. It is the same size and the same way up, but it is laterally inverted. So the rings on your left hand appear on the right in the image. A virtual image is one that no ray actually passes through. You cannot catch it on a screen. A real image can be caught on a screen, because rays do meet there.",
        "The normal is perpendicular to the surface, not along it. Measuring the angle from the mirror instead of the normal is a common error. It gives a wrong ray diagram, even when the drawing looks tidy. On a curved mirror the normal changes from point to point. The law is then applied locally, at each point where a ray lands.",
      ],
    },
    {
      heading: "Refraction happens because the wave speed changes",
      paragraphs: [
        "Light slows down when it enters a denser medium, such as glass or water. If the ray meets the boundary at an angle, it bends towards the normal. Leaving the denser medium, the light speeds up and bends away from the normal. The frequency stays the same across the boundary. The wavelength must change, because v = fλ and the speed has changed. The refractive index n compares two speeds. It divides the speed in a vacuum by the speed in the material. That is n = c/v. A larger n means a slower speed and a stronger bend. Water has an index of about 1.33 and glass about 1.50. This boundary model assumes two uniform media and one colour. A curved surface, or a mix of colours, bends rays by different amounts.",
        "Refraction explains the broken straw. Light from the straw leaves the water and bends at the surface. Your eye traces the ray back along a straight line. So the straw seems higher and shifted sideways. That picture assumes you trace the ray backwards in a straight line. Sine is a number you get from an angle: in a right-angled triangle it is the opposite side divided by the hypotenuse, and you meet it in trigonometry. Snell's law gives the angle: n = sin i / sin r. Take n = 1.33 for water and i = 30° in air. Then sin r = sin 30° / 1.33 = 0.376, so r is about 22°. The ray inside the water lies closer to the normal, as a slower medium predicts.",
      ],
    },
    {
      heading: "Total internal reflection and lenses",
      paragraphs: [
        "Light inside a denser medium can meet the boundary at a steep angle. The refracted ray then bends so far that it runs along the surface. The incidence angle that does this is the critical angle. Beyond it, no light leaves the denser medium. All of it reflects back inside, and this is total internal reflection. The effect needs two conditions. The light must travel from the denser medium to the less dense one. The incidence angle must also exceed the critical angle. At the critical angle, sin C = 1/n. Here C is the critical angle in degrees, and n is how many times slower light moves in water than in air, with no unit. For water into air, sin C = 1/1.33 = 0.752, so C is about 48.8°. Optical fibres use the effect to keep light inside a bend. The model assumes a smooth boundary, because a rough one scatters light out.",
        "A converging lens brings parallel rays to a focus. The rays meet at the focal point. Its distance from the lens is the focal length. The lens equation links the focal length, the object distance and the image distance. It is written 1/f = 1/u + 1/v. Take u = 30 cm and f = 10 cm. Then 1/v = 1/10 − 1/30 = 1/15. So v = 15 cm, and the image forms 15 cm beyond the lens. The magnification is v/u, which here is 15/30 = 0.5. The image is half the height of the object. The thin-lens model assumes a thin lens and rays close to the axis. It also assumes a single colour. A real lens blurs colours and bends distant rays differently.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "C is the critical angle in degrees; n is how much slower light is in water than air, no unit. Sine is a number from an angle (trigonometry); sin C = 1/n says C's sine is 1 divided by n.",
      notation: "sin C = 1/n",
      caption:
        "For water, n is 1.33. Then sin C = 1/1.33 = 0.752, so C is about 48.8°. Past this angle, light cannot get out and reflects back inside.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "f, u and v are distances from lens to focus, object and image, all in cm or m. The lens equation says 1/f = 1/u + 1/v; magnification = v/u is image distance ÷ object distance.",
      notation: "1/f = 1/u + 1/v; magnification = v/u",
      caption:
        "For f = 10 cm and u = 30 cm, 1/v = 1/10 − 1/30 = 1/15, so v = 15 cm and the magnification is 0.5.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "C is the critical angle in degrees (°); f, u and v are lens distances in cm or m; n is the light slow-down factor, no unit. The key shows the units; magnification is a ratio with no unit.",
      notation: "C: ° · f, u, v: cm or m · n: no unit · magnification: no unit",
      caption:
        "The lens equation requires f, u and v in the same unit; the unit cancels. A magnification of 0.5 means the image is half the object's height, not 0.5 cm.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calculate the critical angle for light travelling from water, refractive index 1.33, into air.",
      steps: [
        {
          move: "Use sin C = 1/n.",
          why:
            "At the critical angle the refracted ray grazes the boundary, which gives this relationship between the critical angle and the refractive index.",
        },
        {
          move: "Substitute sin C = 1/1.33 = 0.752.",
          why:
            "The refractive index is dimensionless, so the sine is also dimensionless and must be between 0 and 1.",
        },
        {
          move: "Take the inverse sine: C ≈ 48.8°.",
          why:
            "The inverse sine returns the angle whose sine is 0.752. The result is measured from the normal, not from the water surface.",
        },
      ],
      answer: "The critical angle is approximately 48.8°.",
    },
    {
      id: "w2",
      prompt:
        "An object is 30 cm from a converging lens of focal length 10 cm. Find the image distance and the magnification.",
      steps: [
        {
          move: "Rearrange the lens equation to 1/v = 1/f − 1/u.",
          why:
            "The image distance is the unknown. Rearranging before substituting keeps the reciprocal relationship clear and avoids adding distances directly.",
        },
        {
          move: "Substitute 1/v = 1/10 − 1/30 = 3/30 − 1/30 = 2/30.",
          why:
            "The fractions need a common denominator. The result is 1/15, so v = 15 cm.",
        },
        {
          move: "Magnification = v/u = 15 cm / 30 cm = 0.5.",
          why:
            "The image is half the object's height. The ratio is dimensionless because the centimetres cancel.",
        },
      ],
      answer: "The image is 15 cm beyond the lens, with magnification 0.5.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Light bends because it hits the boundary at an angle, regardless of the media.",
      whyItFails:
        "A ray hitting a boundary at an angle only bends if its speed changes. If two media had the same refractive index, the ray would continue straight. The bend is caused by the speed difference, not by the angle alone.",
      correction:
        "Compare the refractive indices. Entering a higher index slows the light and bends it towards the normal; entering a lower index speeds it up and bends it away.",
      contrast: {
        wrong: "Any slanted ray bends at a boundary.",
        right: "A slanted ray bends only when the wave speed changes across the boundary.",
      },
    },
    {
      id: "m2",
      belief: "Total internal reflection can happen when light enters a denser medium.",
      whyItFails:
        "Total internal reflection requires light travelling from a denser medium towards a less dense one. Entering a denser medium, the ray bends towards the normal and cannot exceed the critical angle in the way the effect requires.",
      correction:
        "Check the direction: the light must be inside the higher-index medium heading towards the lower-index one, and the incidence angle must exceed the critical angle.",
      contrast: {
        wrong: "Light entering glass from air can be totally internally reflected at the surface.",
        right: "Light inside glass heading towards air can be totally internally reflected if the angle is large enough.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A ray hits a plane mirror at 30° to the normal. What is the angle of reflection?",
      hint: "The law of reflection measures both angles from the normal.",
      answer: "30° to the normal, on the opposite side.",
      feedback: {
        correct: "You used the normal as the reference and kept the angle equal.",
        incorrect:
          "The angle of reflection equals the angle of incidence, both measured from the normal. It is 30°, not 60°.",
      },
    },
    {
      id: "p2",
      prompt:
        "Light passes from air into glass. Does it bend towards or away from the normal?",
      hint: "Glass is denser than air, so the light slows down.",
      answer: "Towards the normal, because the light slows down.",
      feedback: {
        correct: "You linked the bend to the decrease in speed.",
        incorrect:
          "Entering a denser medium slows the light, so the ray bends towards the normal.",
      },
    },
    {
      id: "p3",
      prompt:
        "An object is 20 cm from a converging lens of focal length 10 cm. Find the image distance.",
      hint: "Use 1/f = 1/u + 1/v and take reciprocals carefully.",
      answer: "1/v = 1/10 − 1/20 = 1/20, so v = 20 cm.",
      feedback: {
        correct: "You rearranged the lens equation and found the reciprocal.",
        incorrect:
          "The equation gives 1/v = 0.1 − 0.05 = 0.05, so v = 20 cm. Do not add 10 and 20 directly.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calculate the critical angle for glass of refractive index 1.50. Give the answer in degrees.",
      modelAnswer: "41.8°",
      marking: [
        "Uses sin C = 1/n and substitutes 1/1.50 = 0.667.",
        "Takes the inverse sine of 0.667 to get about 41.8° with the degree unit.",
      ],
      check: { accepted: ["41.8°", "41.8 degrees", "41.8", "41.81°", "41.81 degrees", "41.81", "41.8 deg", "42°", "42 degrees", "42"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "An object is 15 cm from a converging lens of focal length 10 cm. Find the image distance, giving the unit.",
      modelAnswer: "30 cm",
      marking: [
        "Rearranges the lens equation to 1/v = 1/f − 1/u.",
        "Computes 1/10 − 1/15 = 1/30, so v = 30 cm with the unit.",
      ],
      check: { accepted: ["30 cm", "30cm"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A ray of light hits a plane mirror at 35° to the normal and reflects. A second ray passes from air into glass at 40° to the normal and slows down. State the angle of reflection for the first ray.\nSay whether the second ray bends towards or away from the normal. Explain each answer in one sentence.",
      modelAnswer:
        "The angle of reflection is 35°, because the angle of reflection equals the angle of incidence and both are measured from the normal. The ray entering glass bends towards the normal because it slows down in the denser medium; a change of speed at an angled boundary causes the bend.",
      marking: [
        "States 35° for the angle of reflection.",
        "States that the ray entering glass bends towards the normal.",
        "Explains the mirror result by equal angles from the normal.",
        "Explains the refraction by the decrease in wave speed.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why light bends when it enters water. Explain why total internal reflection cannot occur from air.\nSay what the critical angle represents.",
      modelAnswer:
        "Light slows down in water, and a change in speed at an angled boundary bends the ray towards the normal. Entering water from air, the ray is going into the denser medium and bends towards the normal, so it cannot undergo total internal reflection, which requires travel from the denser to the less dense medium. The critical angle is the incidence angle at which the refracted ray grazes the boundary; beyond it, total internal reflection occurs.",
      marking: [
        "Links the bend to the change in wave speed.",
        "States that total internal reflection requires travel from denser to less dense.",
        "Defines the critical angle as the angle where the refracted ray runs along the boundary.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "An optical fibre has a core of refractive index 1.50 surrounded by cladding of refractive index 1.45. Explain why light can be trapped in the core.\nCalculate the critical angle at the core–cladding boundary. Explain why a smaller cladding index confines light better.",
      whyItTransfers:
        "The lesson calculates a water–air critical angle. The fibre uses two transparent media with a small index difference, so the learner must apply the same relationship to a less familiar pair and interpret the result physically.",
      answer:
        "Light in the core can be totally internally reflected at the core–cladding boundary if it strikes at more than the critical angle. The relevant ratio is n₂/n₁ = 1.45/1.50 = 0.967, so sin C = 0.967 and C ≈ 75.2°. A smaller cladding index makes the ratio smaller, which lowers the critical angle; more rays then exceed it and are reflected, so the fibre confines light more strongly.",
      marking: [
        "Explains that light must travel from the higher-index core towards the lower-index cladding.",
        "Uses sin C = n₂/n₁ and obtains about 75°.",
        "Explains that a lower cladding index lowers the critical angle and improves confinement.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "State the law of reflection.",
      answer:
        "The angle of incidence equals the angle of reflection, both measured from the normal.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the lens equation?",
      answer: "1/f = 1/u + 1/v, with distances in the same unit.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "When does total internal reflection occur?",
      answer:
        "When light travels from a denser to a less dense medium and the angle of incidence exceeds the critical angle.",
      when: "month-later",
    },
  ],
  summary: [
    "Reflection keeps the wave speed and obeys equal angles measured from the normal.",
    "Refraction occurs because the wave speed changes; entering a denser medium bends the ray towards the normal.",
    "Total internal reflection requires a denser-to-less-dense boundary and an angle above the critical angle.",
    "The lens equation and magnification relate object distance, image distance and size.",
  ],
});

export const PHYSICS_SOUND_ACOUSTICS = defineGapLesson({
  conceptId: "sound-acoustics",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, waves: sound, echoes, frequency and resonance",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for sound waves and echoes. The echo and pipe examples are original.",
  },
  objectives: [
    {
      statement:
        "Explain that sound is a longitudinal wave and needs a medium.",
      evidence:
        "The learner explains that particles vibrate parallel to the direction of travel and that no particles means no sound.",
    },
    {
      statement:
        "Use the echo relationship to find a distance from a measured time.",
      evidence:
        "For a 0.6 s echo delay and a speed of 340 m/s, the learner divides by two and finds the wall is 102 m away.",
    },
    {
      statement:
        "Use v = fλ to link the speed, frequency and wavelength of a sound.",
      evidence:
        "For a 170 Hz sound travelling at 340 m/s, the learner finds a wavelength of 2 m.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question: "What is the difference between a transverse and a longitudinal wave?",
        answer:
          "In a transverse wave the oscillation is at right angles to the travel. In a longitudinal wave it is along the travel.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "What does wave frequency measure?",
        answer: "The number of complete oscillations per second, in hertz.",
        targets: ["waves-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "A bell ringing inside a glass jar fades as the air is pumped out. The bell is still moving, but there is nothing to carry the vibration to your ear. Sound is a pressure wave in a medium, not a substance that travels on its own. In air it moves at about 340 m/s. An echo from a wall 100 m away returns in about half a second.",
    why:
      "Sound is the wave topic where the medium matters most. Frequency sets pitch, amplitude sets loudness and the medium sets speed. An echo turns that speed into a measurement of distance. Standing waves in pipes and strings explain musical notes. This lesson links the particle picture to the measurements. The formulas then have a reason behind them.",
  },
  explanation: [
    {
      heading: "Sound is a longitudinal pressure wave",
      paragraphs: [
        "A vibrating source pushes and pulls on the air around it. The air particles move back and forth along the same line the sound travels. Scientists call this a longitudinal wave. The moving particles crowd together in some places and spread out in others. The crowded parts are called compressions. The spread-out parts are called rarefactions. The particles do not travel from the bell to your ear. They pass the push along to their neighbours instead. That is why sound crosses a room without the air arriving at your ear.",
        "A sound needs a material to travel through. That material is called a medium. In a vacuum there are no particles to squeeze. So a bell in an empty jar makes no sound at all. The bell still vibrates, but nothing carries the vibration away. Light can cross a vacuum, which is why films show silent explosions in space. The simple model assumes the air is continuous and the pressure changes are small. A very thin gas or a very loud sound would need a more careful model.",
      ],
    },
    {
      heading: "Frequency is pitch, amplitude is loudness",
      paragraphs: [
        "Frequency is the number of times the air vibrates each second. We measure it in hertz, which means times per second. A high frequency is heard as a high pitch. A low frequency is heard as a low pitch. Most people hear from about 20 Hz to 20 kHz. The top of that range falls as people get older. Infrasound sits below the range we can hear. Ultrasound sits above it. Both are still sound waves, and both can be measured.",
        "Amplitude is the size of the pressure change. A bigger amplitude is heard as a louder sound. Loudness is measured in decibels, on a scale that grows quickly. A small rise in decibels can mean a large rise in energy. Doubling the amplitude does not double the decibel reading. The medium and its temperature set the speed of sound. In air at room temperature, sound travels at about 340 m/s. Sound travels faster in water and faster still in steel.",
      ],
    },
    {
      heading: "Echoes and standing waves",
      paragraphs: [
        "An echo is a reflection of sound from a hard surface. The sound travels to the wall and back again. If the round trip takes t seconds, the total path is vt metres. The wall is half of that away, so d = vt/2. A clap that returns after 0.6 s has travelled 204 m. The wall is 102 m away. Forgetting the factor of two is the usual mistake. It doubles the answer and puts the wall too far away.",
        "Sound reflects at the ends of a pipe or a string. The reflected waves can add together to make a standing wave. A standing wave has points that stay still, called nodes. It also has points that move most, called antinodes. A pipe open at both ends fits half a wavelength at its lowest note. So the wavelength is twice the pipe length, and f = v/(2L). A pipe closed at one end fits a quarter wavelength instead. Real instruments are not simple pipes. Their shape and the open end shift the note a little.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "d is the one-way echo distance in metres; v is sound speed in metres per second; t is the round-trip time in seconds. The formula d = vt/2 says distance equals speed times total time divided by two.",
      notation: "d = vt/2",
      caption:
        "At 340 m/s with a 0.6 s round trip, the total distance is 204 m, so the reflector is 102 m away.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "v is wave speed in metres per second; f is frequency in hertz; λ is wavelength in metres. The wave equation says speed equals frequency times wavelength for any wave, including sound.",
      notation: "v = fλ",
      caption:
        "A 170 Hz sound at 340 m/s has wavelength 2 m. Doubling the frequency halves the wavelength if the speed is unchanged.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "v is speed in metres per second; f is frequency in hertz; λ and d are wavelength and distance in metres; t and s are time and seconds; m is metres. The key shows the units for the formulas.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Hertz means per second. Multiplying hertz by metres gives metres per second, so the wave equation's units match.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A clap returns as an echo after 0.6 s. If sound travels at 340 m/s, how far away is the wall?",
      steps: [
        {
          move: "Use distance = speed × time for the round trip: 340 m/s × 0.6 s = 204 m.",
          why:
            "The sound travels to the wall and back in the measured time, so the total path is the speed times the time.",
        },
        {
          move: "Halve the total distance: 204 m / 2 = 102 m.",
          why:
            "The wall is at the turning point of the round trip, so the one-way distance is half the total path.",
        },
        {
          move: "The wall is 102 m away.",
          why:
            "The result is a distance, so it is in metres. The time measured was the round trip, not the one-way trip.",
        },
      ],
      answer: "The wall is 102 m away.",
    },
    {
      id: "w2",
      prompt:
        "A sound wave has frequency 170 Hz and travels at 340 m/s. Calculate its wavelength.",
      steps: [
        {
          move: "Rearrange v = fλ to λ = v/f.",
          why:
            "The wavelength is the unknown. Dividing speed by frequency isolates it.",
        },
        {
          move: "Substitute λ = 340 m/s / 170 Hz.",
          why:
            "Hertz is per second, so metres per second divided by per second leaves metres.",
        },
        {
          move: "λ = 2 m.",
          why:
            "The wavelength is the distance between successive compressions. A lower frequency would give a longer wavelength at the same speed.",
        },
      ],
      answer: "The wavelength is 2 m.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Sound can travel through a vacuum because it is a wave.",
      whyItFails:
        "Sound is a mechanical wave carried by particle interactions. A vacuum has no particles to compress, so there is no medium to carry the disturbance. Being a wave is not enough; the wave type matters.",
      correction:
        "Ask whether the wave needs a medium. Sound and water waves do; electromagnetic waves such as light do not.",
      contrast: {
        wrong: "Sound is a wave, so it travels through space.",
        right: "Sound needs a medium; in a vacuum there is nothing to carry the vibration.",
      },
    },
    {
      id: "m2",
      belief: "An echo time can be multiplied by the speed directly to give the distance to the wall.",
      whyItFails:
        "The echo time is the round trip, so the sound has travelled twice the distance to the wall. Using the full time gives twice the correct distance.",
      correction:
        "Halve the round-trip distance or halve the time before multiplying. Write d = vt/2 and keep the factor of two visible.",
      contrast: {
        wrong: "340 × 0.6 = 204 m to the wall",
        right: "340 × 0.6 / 2 = 102 m to the wall",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Why can't sound travel from a bell to your ear through a vacuum?",
      hint: "Think about what the sound wave needs in order to pass energy along.",
      answer:
        "Sound is carried by particle vibrations, and a vacuum has no particles to vibrate.",
      feedback: {
        correct: "You linked the medium requirement to the particle picture.",
        incorrect:
          "A vacuum has no particles, so there is no medium to carry the compressions and rarefactions of a sound wave.",
      },
    },
    {
      id: "p2",
      prompt:
        "An echo returns after 0.4 s. If sound travels at 340 m/s, how far away is the reflector?",
      hint: "The sound makes a round trip, so divide the total distance by two.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "You halved the round-trip distance.",
        incorrect:
          "The total path is 136 m, so the reflector is 68 m away. Forgetting to halve gives double the distance.",
      },
    },
    {
      id: "p3",
      prompt:
        "A sound has frequency 500 Hz and wavelength 0.68 m. What is its speed?",
      hint: "Rearrange the wave equation so speed is frequency multiplied by wavelength, then substitute the two values.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "You used v = fλ and kept the units.",
        incorrect:
          "The speed is 500 × 0.68 = 340 m/s. Dividing would give a wavelength or a period, not a speed.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "An echo returns after 0.8 s. If sound travels at 340 m/s, how far away is the wall? Give the unit.",
      modelAnswer: "136 m",
      marking: [
        "Calculates the round-trip distance as 340 × 0.8 = 272 m.",
        "Halves it to get 136 m with the unit.",
      ],
      check: { accepted: ["136 m", "136m"] },
      feedback: {
        correct:
          "The sound travels to the wall and back, so 340 × 0.8 = 272 m is the round trip; the wall is half of that, 136 m.",
        incorrect:
          "0.8 s is the time to go to the wall and return, so halve the distance: 340 × 0.8 = 272 m, then 272 ÷ 2 = 136 m. Stopping at 272 m gives twice the distance to the wall.",
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A 250 Hz sound travels at 340 m/s. What is its wavelength? Give the unit.",
      modelAnswer: "1.36 m",
      marking: [
        "Rearranges v = fλ to λ = v/f.",
        "Divides 340 by 250 to get 1.36 m with the unit.",
      ],
      check: { accepted: ["1.36 m", "1.36m"] },
      feedback: {
        correct: "Rearranging v = fλ gives λ = v ÷ f = 340 ÷ 250 = 1.36 m.",
        incorrect:
          "Wave speed is v = fλ, so divide speed by frequency: λ = 340 ÷ 250 = 1.36 m. Multiplying 340 by 250 gives a much too large number.",
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A note is made louder without changing its pitch. State which wave quantity has increased and which has stayed the same.\nSay what happens to the wavelength. The speed in the air is unchanged.",
      modelAnswer:
        "The amplitude has increased, which makes the sound louder. The frequency has stayed the same, so the pitch is unchanged. Since the speed in the same air is unchanged and v = fλ, the wavelength is also unchanged.",
      marking: [
        "Identifies amplitude as the quantity that increased.",
        "Identifies frequency as unchanged, so pitch is unchanged.",
        "States that wavelength stays the same when frequency and speed are unchanged.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why sound cannot travel through a vacuum. Explain how an echo measures a distance.\nSay why the measured time must be halved.",
      modelAnswer:
        "Sound is a longitudinal wave carried by particle vibrations, so it needs a medium; a vacuum has no particles. An echo is a reflection, and the time measured is for the sound to travel to the reflector and back. The one-way distance is therefore the speed times half the time, d = vt/2.",
      marking: [
        "Explains that sound requires a medium of particles.",
        "Describes the echo as a reflected sound wave.",
        "Uses the round-trip reasoning to justify halving the time.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A pipe open at both ends is 0.5 m long. The speed of sound in the pipe is 340 m/s. Find the fundamental frequency. Explain why the pipe sounds a note without a string. State an assumption.",
      whyItTransfers:
        "The lesson uses echo timing and the wave equation. The pipe introduces a standing wave with a boundary condition, so the learner must connect wavelength to pipe length before using v = fλ.",
      answer:
        "For a pipe open at both ends, the lowest note has an antinode at each end. It has one node in the middle. So the pipe length is half a wavelength. Thus λ = 2L = 1.0 m. Then f = v/λ = 340/1.0 = 340 Hz. The air column resonates because reflections at the open ends reinforce certain frequencies. The calculation assumes the speed is 340 m/s throughout, the pipe is uniform, and end corrections are negligible.",
      marking: [
        "Relates the fundamental wavelength to twice the pipe length.",
        "Uses v = fλ to get 340 Hz.",
        "Explains resonance and states an assumption about the pipe or speed.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Why does sound need a medium?",
      answer:
        "It is carried by particle vibrations, so without particles there is nothing to pass the disturbance along.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the frequency of a sound determine?",
      answer: "Its pitch; a higher frequency is heard as a higher note.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "How do you calculate the distance to a reflector from an echo time?",
      answer: "Use d = vt/2, because the sound travels there and back.",
      when: "month-later",
    },
  ],
  summary: [
    "Sound is a longitudinal pressure wave and needs a medium.",
    "Frequency determines pitch, amplitude determines loudness, and the medium determines speed.",
    "An echo is a reflection; the one-way distance is half the round-trip distance.",
    "Standing waves in pipes and strings explain musical notes through resonance.",
  ],
});

export const PHYSICS_MAGNETISM = defineGapLesson({
  conceptId: "magnetism",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, electromagnetism: magnetic fields, electromagnets and the motor effect",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for magnetism and the motor effect. The wire calculations are original.",
  },
  objectives: [
    {
      statement:
        "Describe magnetic poles and field lines and explain how a compass aligns with a field.",
      evidence:
        "The learner states that field lines leave north and enter south, and that like poles repel while unlike poles attract.",
    },
    {
      statement:
        "Calculate the force on a current-carrying wire in a magnetic field using F = BIL.",
      evidence:
        "For B = 0.5 T, I = 2 A and L = 0.3 m, the learner calculates 0.3 N.",
    },
    {
      statement:
        "Explain how a current creates a magnetic field and how a motor uses the force on a coil, including the direction of the force predicted by Fleming's left-hand rule.",
      evidence:
        "The learner describes the field around a straight wire, uses Fleming's left-hand rule to predict the force direction, and describes the pair of forces that turns a coil in a motor.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["forces-basics"],
    check: [
      {
        id: "d1",
        question: "What happens when two north poles are brought together?",
        answer: "They repel; like poles repel and unlike poles attract.",
        targets: ["forces-basics"],
      },
      {
        id: "d2",
        question: "What is a force measured in?",
        answer: "Force is measured in newtons, where one newton is the force needed to accelerate one kilogram at one metre per second squared.",
        targets: ["forces-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "A compass needle turns to line up with the Earth's field. Switch on a wire near it, and the needle jumps. The current has made its own field. Put that wire between two magnets, and the field pushes it sideways. That push is the motor effect. A loudspeaker and a relay switch use it.",
    why:
      "Magnetism is not just a list of facts about poles. Moving charge makes a magnetic field. A magnetic field pushes moving charge. Field lines map the force a north pole would feel at each point. The motor effect joins electricity to motion. F = BIL gives the size of that force. It holds when the wire is perpendicular to the field.",
  },
  explanation: [
    {
      heading: "Poles and field lines",
      paragraphs: [
        "A magnet has a north pole and a south pole. Like poles repel, and unlike poles attract. The force acts at a distance, through the magnetic field. We draw that field as lines. Outside the magnet, the lines leave the north pole and enter the south pole. Where the lines are close together, the field is strong. Where they spread out, the field is weak. A compass needle is a small magnet. Its north pole turns to point along the local field line. That is why a compass points north.",
        "A field line is a model, not a thing you can touch. It shows the direction a small north pole would be pushed. The lines never cross, because the field has one direction at each point. If two lines crossed, a compass there would need two directions at once. The Earth has a magnetic field too. Its magnetic poles are not exactly at the geographic poles. So magnetic north and true north differ, by a small angle in Britain. Stroke a steel pin with a magnet, and it becomes an induced magnet. Its tiny domains line up.",
      ],
    },
    {
      heading: "Current creates a magnetic field",
      paragraphs: [
        "A current is moving charge. Moving charge makes a magnetic field. Around a straight wire, the field forms circles. Reverse the current, and the field reverses too. Wind the wire into a solenoid. A solenoid is a coil, and inside it the fields add up. The field there is much stronger than around one wire. Put a soft iron core inside the coil. The core becomes an induced magnet and adds its own field. The result is an electromagnet. Stop the current and the field goes.",
        "Three things make an electromagnet stronger. More current gives a stronger field. More turns of wire do the same. A core that magnetises easily, such as soft iron, helps most. There is a limit. Past a point, extra turns or extra current add little. The core cannot hold more. Electromagnets are useful because they switch off. A crane lifts scrap steel, then drops it. A relay lets a small current switch a large one. A door lock holds while current flows.",
      ],
    },
    {
      heading: "The motor effect and F = BIL",
      paragraphs: [
        "A wire carrying a current can feel a force in a magnetic field. This is the motor effect. The wire must not be parallel to the field. The force is perpendicular to the current and to the field. Its size comes from F = BIL. B is the flux density, in tesla. I is the current, in amperes. L is the length, in metres. Take B = 0.5 T, I = 2 A and L = 0.3 m. Then F = 0.5 × 2 × 0.3 = 0.3 N. At an angle, only part of the field counts, so the force is smaller. The formula assumes a uniform field. It also assumes the wire cuts the field at right angles.",
        "A motor uses a coil of wire in a magnetic field. The current goes one way on one side. On the other side it goes the other way. So the two forces point in opposite directions. Two opposite forces on the coil make it turn. A commutator reverses the current every half turn. Then the coil keeps turning the same way. Fleming's left-hand rule gives the force direction. Point the first finger along the field, from north to south. Point the second finger along the current. The thumb then shows the force.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "F is force in newtons; B is magnetic flux density in tesla units; I is current in amperes; L is wire length in metres. The formula F = BIL says force equals flux density times current times length.",
      notation: "F = BIL",
      caption:
        "For B = 0.5 tesla, I = 2 amperes and L = 0.3 metres, F = 0.3 newtons when the wire is perpendicular to the field. The force is perpendicular to both the wire and the field.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "F is force in newtons; B is magnetic flux density in tesla units; L is length in metres; I is current in amperes. The formula says current is force divided by the product of flux density and length.",
      notation: "I = F/(BL)",
      caption:
        "A force of 0.6 newtons in a 0.4 tesla field on 0.5 metres of wire needs I = 0.6/(0.4 × 0.5) = 3 amperes.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "B is magnetic flux density in tesla units (T); I is current in amperes (A); L is length in metres (m); F is force in newtons (N). The key shows the units used in F = BIL.",
      notation: "B: T · I: A · L: m · F: N",
      caption:
        "One tesla is one newton per ampere metre. A tesla is a large unit; a strong permanent magnet may have a field of about 1 T.",
    },
    {
      id: "r4",
      kind: "physics.model",
      body:
        "Fleming's left-hand rule gives the direction of the force on a current-carrying wire. Point the first finger in the direction of the magnetic field (north to south), the second finger in the direction of the conventional current, and the thumb gives the direction of the force. The three directions are mutually perpendicular.",
      notation: "first finger: field · second finger: current · thumb: force",
      caption:
        "For a wire carrying current from left to right in a field pointing away from you, the thumb points upwards. Reversing the current or reversing the field reverses the force. The rule gives direction only; the force formula gives the size.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A 0.3 m wire carrying 2 A sits perpendicular to a uniform magnetic field of flux density 0.5 T. Calculate the force on the wire.",
      steps: [
        {
          move: "Use F = BIL.",
          why:
            "The wire is perpendicular to the field, so the full formula applies without a sine factor.",
        },
        {
          move: "Substitute F = 0.5 T × 2 A × 0.3 m.",
          why:
            "The tesla, ampere and metre units combine to give newtons. The length is the part of the wire inside the field.",
        },
        {
          move: "F = 0.3 N.",
          why:
            "The force is perpendicular to both the current and the field. Its direction is given by Fleming's left-hand rule.",
        },
      ],
      answer: "The force is 0.3 N.",
    },
    {
      id: "w2",
      prompt:
        "A wire of length 0.5 m in a 0.4 T field experiences a force of 0.6 N. Calculate the current.",
      steps: [
        {
          move: "Rearrange F = BIL to I = F/(BL).",
          why:
            "The current is the unknown, so the equation is rearranged before substituting.",
        },
        {
          move: "Substitute I = 0.6 N / (0.4 T × 0.5 m).",
          why:
            "The denominator is the force per ampere for this wire and field. Dividing the total force by it gives the current.",
        },
        {
          move: "I = 0.6 / 0.2 = 3 A.",
          why:
            "The result is in amperes. The wire must be perpendicular to the field for this value to apply.",
        },
      ],
      answer: "The current is 3 A.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A magnetic field exerts a force on any wire, whether or not it carries a current.",
      whyItFails:
        "The motor effect requires moving charge. A wire with no current has no net movement of charge, so the magnetic force on it is zero. A permanent magnet can attract iron, but that is a different effect involving alignment of domains.",
      correction:
        "Check for a current. The F = BIL force acts on a current-carrying wire; a stationary charge or an unpowered wire does not experience this force in the same way.",
      contrast: {
        wrong: "Any wire in a magnetic field is pushed.",
        right: "A current-carrying wire perpendicular to the field is pushed.",
      },
    },
    {
      id: "m2",
      belief: "Magnetic field lines can cross, and the force is strongest where lines are farthest apart.",
      whyItFails:
        "Field lines never cross, because a compass at a crossing point would have two directions at once. The field is strongest where the lines are closest together, not farthest apart. The spacing represents strength.",
      correction:
        "Draw field lines so they do not cross and crowd them where the field is strong. Near a pole, the lines are dense; far away, they spread out.",
      contrast: {
        wrong: "Lines crossing means a stronger field.",
        right: "Crowded lines mean a stronger field; lines never cross.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A 0.2 m wire carries 3 A perpendicular to a 0.4 T field. Calculate the force.",
      hint: "Multiply flux density, current and length.",
      answer: "F = 0.4 × 3 × 0.2 = 0.24 N.",
      feedback: {
        correct: "You applied F = BIL with the perpendicular length.",
        incorrect:
          "The force is 0.4 × 3 × 0.2 = 0.24 N. Adding the values would not give a force.",
      },
    },
    {
      id: "p2",
      prompt: "What happens to the force if the current is doubled?",
      hint: "Look at the relationship between F and I in F = BIL.",
      answer: "The force doubles, because F is directly proportional to I.",
      feedback: {
        correct: "You used the direct proportionality in the formula.",
        incorrect:
          "F = BIL is linear in I, so doubling the current doubles the force if B and L stay the same.",
      },
    },
    {
      id: "p3",
      prompt:
        "Why does a current-carrying coil rotate in a magnetic field?",
      hint: "The two sides of the coil carry current in opposite directions.",
      answer:
        "The forces on the two sides are opposite, creating a turning effect; a commutator reverses the current to keep it turning.",
      feedback: {
        correct: "You identified the couple and the role of the commutator.",
        incorrect:
          "The opposite sides experience opposite forces, which produces rotation. The commutator reverses the current every half turn so the rotation continues.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A 0.20 m wire carries 4 A perpendicular to a 0.25 T field. Calculate the force, giving the unit.",
      modelAnswer: "0.20 N",
      marking: [
        "Uses F = BIL.",
        "Multiplies 0.25, 4 and 0.20 to get 0.20 N with the unit.",
      ],
      check: { accepted: ["0.20 N", "0.2 N", "0.20N", "0.2N"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A 0.30 m wire in a 0.6 T field experiences a force of 0.9 N. Calculate the current, giving the unit.",
      modelAnswer: "5 A",
      marking: [
        "Rearranges F = BIL to I = F/(BL).",
        "Divides 0.9 by (0.6 × 0.30) = 0.18 to get 5 A with the unit.",
      ],
      check: { accepted: ["5 A", "5A"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Describe the field lines around a bar magnet. Explain how a compass needle aligns with the field.\nState why field lines never cross.",
      modelAnswer:
        "Field lines leave the north pole and enter the south pole outside the magnet. A compass needle is a small magnet, so its north pole points along the field line in the direction the field acts. Field lines never cross because a compass at a crossing would have to point in two directions at once; the field has one direction at each point.",
      marking: [
        "States that field lines leave north and enter south outside the magnet.",
        "Explains that the compass needle aligns with the local field direction.",
        "Explains that crossing lines would require two field directions at one point.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A wire carries conventional current from left to right. The magnetic field points away from the viewer, into the page. Use Fleming's left-hand rule to find the force direction.",
      modelAnswer: "Vertically upwards",
      marking: [
        "Places the first finger into the page for the field and the second finger to the right for the current.",
        "Reads the thumb as pointing vertically upwards.",
      ],
      check: { accepted: ["upwards", "upward", "vertically upwards", "up"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how a current produces a magnetic field. Explain how to make an electromagnet stronger.\nExplain why a motor needs a commutator.",
      modelAnswer:
        "A current is moving charge, and moving charge produces a magnetic field around it; a coil concentrates the field. An electromagnet is strengthened by increasing the current, adding turns or using a magnetic core. In a motor, the forces on opposite sides of the coil are opposite, producing rotation; the commutator reverses the current every half turn so the forces continue to turn the coil in the same direction.",
      marking: [
        "Links current to moving charge and a magnetic field.",
        "Names current, turns or core as ways to strengthen an electromagnet.",
        "Explains the commutator's role in maintaining rotation.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A loudspeaker has a coil in a permanent magnetic field. Explain how an alternating current makes the cone vibrate.\nCalculate the force on 0.02 m of coil. The current is 1.5 A in a 0.8 T field. State an assumption.",
      whyItTransfers:
        "The lesson applies F = BIL to a straight wire and a motor. The loudspeaker uses the same force on a coil, but the current alternates, so the learner must connect the changing force direction to sound production.",
      answer:
        "The alternating current reverses direction, so the force on the coil reverses, making the cone move back and forth and producing sound waves. F = BIL = 0.8 × 1.5 × 0.02 = 0.024 N. The calculation assumes the coil is perpendicular to the field, the field is uniform over the coil, and the current is at its stated value at that instant.",
      marking: [
        "Explains that the alternating current reverses the force direction.",
        "Calculates 0.024 N using F = BIL.",
        "States an assumption about the field or coil orientation.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Which poles attract and which repel?",
      answer: "Unlike poles attract; like poles repel.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the motor effect?",
      answer:
        "A current-carrying wire in a magnetic field experiences a force perpendicular to both the current and the field.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does the commutator do in a motor?",
      answer:
        "It reverses the current every half turn so the coil continues to rotate in the same direction.",
      when: "month-later",
    },
  ],
  summary: [
    "Magnetic field lines leave north and enter south, and crowd where the field is strong.",
    "A current creates a magnetic field; a coil and core make an electromagnet.",
    "A current-carrying wire perpendicular to a field experiences F = BIL.",
    "A motor turns a coil with opposite forces on its two sides. A commutator keeps it turning.",
  ],
});
