import type { AuthoredLesson } from "../../lesson-contract";

// A WAVE IS A WAY OF MOVING ENERGY WITHOUT MOVING THE STUFF.
//
// `waves-basics` is the last critical stage-1 physics gap. The genome's summary
// is a list of properties; the lesson has to make the central idea visible
// before the vocabulary: the rope's particles oscillate around a resting
// position while the disturbance travels along it. Once that separation is
// clear, amplitude, wavelength, frequency and speed are four measurements of
// one moving pattern rather than four definitions to memorise.
export const PHYSICS_WAVES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "waves-basics",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference:
      "GCSE Physics, waves: transverse and longitudinal waves, amplitude, wavelength, frequency and wave speed",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content. All explanations, examples and questions are original; no specification text or examination question is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Distinguish a transverse wave from a longitudinal wave by the direction of the oscillation relative to the direction the wave travels.",
      evidence:
        "The learner says that in a transverse wave the oscillation is perpendicular to the travel direction, as on a rope or for light, while in a longitudinal wave the oscillation is parallel to it, as for sound, and identifies the compressions and rarefactions in the longitudinal case.",
    },
    {
      statement:
        "Read amplitude, wavelength and frequency from a wave description, and calculate wave speed using frequency times wavelength.",
      evidence:
        "For a wave with frequency 4.0 Hz and wavelength 0.75 m, the learner calculates 3.0 m/s, and for a wave that completes 12 oscillations in 6 s, the learner states a frequency of 2 Hz and a period of 0.5 s.",
    },
    {
      statement:
        "Explain why the speed of a wave is set by the medium while the frequency is set by the source, and why changing frequency changes wavelength rather than speed in the same medium.",
      evidence:
        "The learner says a sound wave's speed in air is fixed by the air, so a higher-frequency note must have a shorter wavelength, and uses the relationship to show that doubling the frequency halves the wavelength when the speed is unchanged.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division"],
    check: [
      {
        id: "d1",
        question: "What does it mean to say that something oscillates?",
        answer:
          "It moves back and forth about a resting position. If this is unfamiliar, the first explanation gives the rope example before the wave vocabulary is introduced.",
        targets: [],
      },
      {
        id: "d2",
        question:
          "A car travels 120 m in 4 s. What is its speed, and what does the number mean?",
        answer:
          "The speed is 120 ÷ 4 = 30 m/s, which means the car covers 30 m every second if its speed is steady.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "A stadium crowd does a wave. Each person stands up and sits down. Nobody walks around the stands. The wave travels while the people stay near their seats. A rope shaken at one end does the same. The disturbance moves along the rope. The rope's own particles move in place.",
    why:
      "That split is the idea the whole topic rests on. A wave carries energy from place to place. It does not carry the material with it. The oscillation and the travel are two separate things. Then amplitude, wavelength and frequency stop being a list. They become measurements of one moving pattern, and the wave equation joins them.",
  },

  explanation: [
    {
      heading: "The oscillation and the travel are two different motions",
      paragraphs: [
        "The particles oscillate around a resting position. The disturbance moves through the material. The particles do not travel with the wave. They pass the disturbance to their neighbours. A rope's particles move up and down, and the wave moves along the rope. Sound's particles move back and forth, and the compression moves through the air. Watch a single mark on the rope. It rises and falls in one place. The wave leaves it behind.",
        "A wave carries energy through a material without carrying the material away. The energy arrives at the far end. The same particles are still there. A leaf on a pond bobs up and down as a wave passes. It is not carried to the far bank. That is the everyday version of this split. The crowd wave shows the same thing. Each person stands and sits in one spot. The ripple of standing people runs round the stands. Energy travels round the ground. People do not.",
      ],
    },
    {
      heading: "Transverse and longitudinal describe the direction of oscillation",
      paragraphs: [
        "A transverse wave oscillates across the direction of travel. Light is transverse. So is a rope wave. The rope moves up and down while the wave moves along it. A longitudinal wave oscillates along the direction of travel. Sound is longitudinal. Its air particles move back and forth along the line the wave takes. That motion makes compressions and rarefactions. A compression is a patch of squeezed air. A rarefaction is a patch of spread-out air. The two patches travel forward together.",
        "The two labels describe the geometry, not the material. Water surface waves are mostly transverse. Sound in air is longitudinal. An earthquake makes both kinds at once. A learner may label a wave by what it travels through. That learner will misclassify the wave after it changes medium. The label belongs to the motion. Ask which way the oscillation points. Then compare that with the way the wave travels. Sound also needs a medium. It travels by making particles oscillate, and a vacuum has no particles. Light is an electromagnetic wave and needs no medium, so light crosses a vacuum.",
      ],
    },
    {
      heading: "Amplitude, wavelength and frequency measure different features",
      paragraphs: [
        "Amplitude is the largest displacement from the resting position. It is a distance in metres, and it carries the energy. A larger amplitude means more energy, so a louder sound has a larger amplitude. Wavelength is the distance between two neighbouring crests, also in metres. Frequency counts the complete oscillations each second, and it is measured in hertz. One hertz is one oscillation each second.",
        "Frequency and period are reciprocals. A wave at 4 Hz has a period of a quarter of a second. The source sets the frequency. A speaker driven at 170 Hz makes 170 compressions each second in the air. The medium sets the speed. Those two facts then fix the wavelength. The same speaker on the same air gives the same frequency. Move it to a different gas and the speed changes. Then the wavelength changes too.",
      ],
    },
    {
      heading: "The wave equation is a consistency check, not a fourth definition",
      paragraphs: [
        "Wave speed is frequency times wavelength. The units show why. Hertz counts oscillations per second. Wavelength counts metres per oscillation. Their product is metres per second. The equation does not say a higher frequency always gives a higher speed. In one medium the speed is fixed, so a higher frequency means a shorter wavelength. Doubling the frequency halves the wavelength.",
        "The formula assumes a uniform medium and a steady speed. That assumption matters at a boundary. The speed can change where the material changes. Then the wave bends, which we call refraction. The frequency stays the same across the boundary, because the source drives it. Only the speed and wavelength change. A wave in a new medium keeps its frequency. Those are extensions of the same relationship. A good answer names the assumption it uses.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "Wave speed is the distance one oscillation travels in a second; frequency is oscillations per second (hertz); wavelength is the length of one oscillation (metres). The equation says wave speed equals frequency times wavelength.",
      notation: "wave speed = frequency × wavelength",
      caption:
        "A wave with frequency 4.0 hertz and wavelength 0.75 metres travels 4.0 × 0.75 = 3.0 metres per second. Hertz counts per second and wavelength counts metres, so the product is metres per second.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "The period is the time for one complete oscillation, in seconds. The equation says period equals 1 divided by frequency, so a higher frequency gives a shorter period.",
      notation: "period = 1 / frequency",
      caption:
        "A frequency of 2 Hz means two oscillations each second, so one oscillation takes 0.5 s. A frequency of 10 Hz means ten each second, which gives a period of 0.1 s. The period is a time, so it is measured in seconds.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "Each wave quantity has its own unit: frequency in hertz, period in seconds, wavelength and amplitude in metres, and wave speed in metres per second. The units show that multiplying hertz by metres gives metres per second.",
      notation:
        "frequency: Hz · period: s · wavelength: m · amplitude: m · wave speed: m/s",
      caption:
        "Hertz means per second. Multiplying hertz by metres gives metres per second. If the unit is not a speed, the order is wrong. The frequency and the wavelength have not been multiplied.",
    },
    {
      id: "r4",
      kind: "physics.model",
      body:
        "The diagram shows transverse waves (oscillation perpendicular to travel) and longitudinal waves (oscillation parallel to travel). A wave repeats every wavelength in space and every period in time, so speed = wavelength ÷ period.",
      notation:
        "transverse: oscillation perpendicular to travel\nlongitudinal: oscillation parallel to travel\none wavelength per period → speed = wavelength / period",
      caption:
        "A wave repeats every 1.5 m. It completes one oscillation every 0.5 s, so it travels 1.5 m in that time. That is 3.0 m/s. The two descriptions are two views of the same motion.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A rope wave has a wavelength of 1.5 m. Twelve complete waves pass a fixed point in 6.0 s. Calculate the frequency, the period and the wave speed.",
      steps: [
        {
          move:
            "Frequency is the count divided by the time. 12 / 6.0 s = 2.0 Hz.",
          why:
            "Frequency counts complete oscillations each second. Twelve oscillations in six seconds is two each second.",
        },
        {
          move:
            "Period = 1 / frequency = 1 / 2.0 Hz = 0.5 s.",
          why:
            "The period is the time for one oscillation. It is the reciprocal of the frequency.",
        },
        {
          move:
            "Wave speed = frequency × wavelength = 2.0 Hz × 1.5 m = 3.0 m/s.",
          why:
            "Each second the wave makes two oscillations. Each one takes 1.5 m, so the disturbance moves 3.0 m each second.",
        },
      ],
      answer:
        "The frequency is 2.0 Hz, the period is 0.5 s and the wave speed is 3.0 m/s.",
    },
    {
      id: "w2",
      prompt:
        "A sound wave in air has a frequency of 170 Hz and a wavelength of 2.0 m. Calculate its speed and the time it takes to travel 680 m.",
      steps: [
        {
          move:
            "Wave speed = frequency × wavelength = 170 Hz × 2.0 m = 340 m/s.",
          why:
            "Multiplying the oscillations each second by the length of one gives the distance each second.",
        },
        {
          move:
            "Time = distance / speed = 680 m / 340 m/s = 2.0 s.",
          why:
            "The sound covers 340 m each second. So 680 m takes two seconds at that speed.",
        },
      ],
      answer:
        "The sound speed is 340 m/s and the travel time is 2.0 s.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A louder sound must have a higher frequency than a quieter one.",
      whyItFails:
        "Loudness and pitch are separate measurements. Amplitude sets how much energy the wave carries, so it sets loudness. Frequency sets how many oscillations happen each second, so it sets pitch. A loud low note and a quiet high note are both possible. So loudness cannot tell you the frequency.",
      correction:
        "Read loudness from the amplitude and pitch from the frequency. They are independent features of one wave. Changing one does not require changing the other.",
      contrast: {
        wrong: "the sound is louder, so its frequency must have increased",
        right: "the amplitude increased, so the sound is louder while the pitch stays the same",
      },
    },
    {
      id: "m2",
      belief: "A wave carries the material of the medium along with it.",
      whyItFails:
        "The particles oscillate around their resting positions and pass the disturbance on. They do not travel with the wave. A leaf bobs as a water wave passes. It is not carried across the pond. What moves forward is the disturbance and its energy.",
      correction:
        "Separate the oscillation from the travel. The particles oscillate locally while the pattern and its energy move through the material.",
      contrast: {
        wrong: "the wave carries the water across the pond",
        right: "the wave carries energy across the pond while the water oscillates in place",
      },
    },
    {
      id: "m3",
      belief: "Increasing a wave's frequency always increases its speed.",
      whyItFails:
        "In one uniform medium, the medium sets the speed and the source sets the frequency. If frequency rises while speed stays the same, the wavelength must shorten. The wave still fits one oscillation into the distance it covers in one period.",
      correction:
        "Use the wave equation as a link between three quantities. In the same medium, a change in frequency changes the wavelength, not the speed.",
      contrast: {
        wrong: "the frequency doubled, so the wave must travel twice as fast",
        right: "the frequency doubled and the speed stayed the same, so the wavelength halved",
      },
    },
  ],

  guidedPractice: [
    {
      id: "g1",
      prompt:
        "A wave completes 20 oscillations in 5.0 s and has a wavelength of 0.50 m. Calculate its frequency, period and speed.",
      hint:
        "Divide the count by the time to get frequency. The period is its reciprocal, and speed is frequency times wavelength.",
      answer:
        "Frequency = 20 / 5.0 s = 4.0 Hz. Period = 1 / 4.0 Hz = 0.25 s. Speed = 4.0 Hz × 0.50 m = 2.0 m/s.",
      feedback: {
        correct:
          "You kept the three quantities apart. Frequency came from the count, period from its reciprocal, and speed from frequency times wavelength.",
        incorrect:
          "A common slip is to divide wavelength by frequency. The equation multiplies them, because hertz is per second and wavelength is metres per oscillation.",
      },
    },
    {
      id: "g2",
      prompt:
        "Light travels at 3.0 × 10⁸ m/s in a vacuum and has a frequency of 6.0 × 10¹⁴ Hz. Calculate its wavelength.",
      hint:
        "Rearrange the wave equation to make wavelength the subject. Then divide the speed by the frequency.",
      answer:
        "Wavelength = speed / frequency = 3.0 × 10⁸ m/s / 6.0 × 10¹⁴ Hz = 5.0 × 10⁻⁷ m, or 500 nm.",
      feedback: {
        correct:
          "You rearranged the equation before substituting. The powers of ten give 5.0 × 10⁻⁷ m, which is 500 nanometres.",
        incorrect:
          "If you multiplied speed by frequency, the units would not come out as metres. Rearrange to wavelength = speed / frequency first.",
      },
    },
    {
      id: "g3",
      prompt:
        "A sound wave passes from air into water, where it travels faster. State what happens to its frequency and its wavelength, and explain why.",
      hint:
        "The source sets the frequency at the boundary, and the medium sets the speed. Use the equation to see what adjusts.",
      answer:
        "The frequency stays the same because it is set by the source. The speed increases in water, so the wavelength must increase, because speed = frequency × wavelength and the frequency is unchanged.",
      feedback: {
        correct:
          "You held the source's frequency fixed and let the medium change the speed. The wavelength then adjusted to keep the equation true.",
        incorrect:
          "The frequency does not change at a boundary. The same source still drives the wave. It is the speed and the wavelength that change with the medium.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A loudspeaker produces a sound wave in air. Describe the motion of the air particles.\nExplain why the sound reaches a listener but the air does not. The amplitude rises while the frequency is unchanged.\nState what happens to the pitch and the loudness.",
      modelAnswer:
        "The loudspeaker makes the air particles oscillate back and forth along the direction the sound travels, producing compressions and rarefactions. The particles pass the disturbance to their neighbours but do not travel all the way to the listener; the wave transfers energy while the air stays in place. Increasing the amplitude makes the oscillations larger, so the sound is louder, while the unchanged frequency keeps the pitch the same.",
      marking: [
        "Describes the air particles oscillating along the direction of travel and names compressions and rarefactions.",
        "Distinguishes the travelling disturbance and energy from the local oscillation of the air.",
        "States that a larger amplitude makes the sound louder while an unchanged frequency keeps the pitch the same.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A wave has a frequency of 4.0 Hz and a wavelength of 0.75 m. Calculate its speed, stating the unit.",
      modelAnswer: "3.0 m/s",
      marking: [
        "Uses wave speed = frequency × wavelength rather than dividing the two quantities.",
        "Substitutes 4.0 Hz and 0.75 m and gives 3.0 m/s with the unit.",
      ],
      check: {
        accepted: ["3.0 m/s", "3 m/s", "3.0m/s", "3m/s"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why sound cannot cross a vacuum but light can.",
      modelAnswer:
        "Sound is a mechanical wave: it needs particles to oscillate and pass the disturbance on, and a vacuum has no particles. Light is an electromagnetic wave and does not need a medium, so it can travel through a vacuum.",
      marking: [
        "Identifies sound as a mechanical wave that needs a medium.",
        "Identifies light as an electromagnetic wave that does not need a medium.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A wave on a rope oscillates up and down while travelling horizontally. A sound wave's particles oscillate back and forth along the direction the sound travels. Classify each wave as transverse or longitudinal.",
      modelAnswer: "Rope wave: transverse; sound wave: longitudinal",
      marking: [
        "Classifies the rope wave as transverse because its oscillation is perpendicular to travel.",
        "Classifies the sound wave as longitudinal because its oscillation is parallel to travel.",
      ],
      check: {
        accepted: [
          "Rope wave: transverse; sound wave: longitudinal",
          "rope wave: transverse, sound wave: longitudinal",
          "rope wave transverse; sound wave longitudinal",
          "rope: transverse, sound: longitudinal",
          "rope transverse, sound longitudinal",
          "rope wave is transverse and the sound wave is longitudinal",
          "the rope wave is transverse and the sound wave is longitudinal",
          "transverse; longitudinal",
          "transverse, longitudinal",
          "transverse and longitudinal",
          "transverse / longitudinal",
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "A sound wave in air travels at 340 m/s with a frequency of 170 Hz and a wavelength of 2.0 m. The source frequency is doubled to 340 Hz while the air temperature stays the same. State the new frequency, speed and wavelength.\nExplain why the speed does not double.",
      modelAnswer:
        "The new frequency is 340 Hz. The speed remains 340 m/s because the medium is unchanged; speed is set by the air, not by the source. Since v = fλ, the new wavelength is 340/340 = 1.0 m, so doubling the frequency halved the wavelength.",
      marking: [
        "States the new frequency as 340 Hz.",
        "States that the speed remains 340 m/s because the medium is unchanged.",
        "Calculates the new wavelength as 1.0 m and explains that wavelength halves when frequency doubles at constant speed.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "An earthquake produces both longitudinal P waves and transverse S waves. A seismometer records the P wave arriving before the S wave. Explain how the two speeds in rock make a time gap.\nUse the wave equation to turn that gap into a distance.",
      whyItTransfers:
        "The lesson used a rope and a sound wave in air. Here the same wave quantities are applied to two wave types travelling through the same rock at different speeds, and the learner must use the time difference rather than a single travel time.",
      answer:
        "Both waves leave the earthquake together, but the P wave travels faster through rock, so it arrives first. The time gap between the arrivals grows with distance because the faster wave gains more time on the slower one over a longer journey. If the speeds are known, the gap gives the travel time, and distance = speed × time; the scientist can also compare the two arrival times to estimate the distance without knowing the exact start time. The wave equation is used for each wave's speed, while the gap between them carries the distance information.",
      marking: [
        "Identifies the P wave as faster and explains why it arrives first.",
        "Uses the time gap as evidence of distance rather than treating the gap as a speed.",
        "Applies distance = speed × time, or compares the two arrival times, with the different wave speeds in the same medium.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "State what frequency measures and what unit it is measured in.",
      answer:
        "Frequency is the number of complete oscillations each second, measured in hertz.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "A wave has a frequency of 50 Hz and a wavelength of 4.0 m. Calculate its speed.",
      answer:
        "Wave speed = 50 Hz × 4.0 m = 200 m/s.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain why a sound wave cannot travel through space, while light from the Sun can reach Earth.",
      answer:
        "Sound needs a medium because it is a mechanical oscillation of particles, and space is effectively a vacuum. Light is an electromagnetic wave and does not need a medium, so it can cross the vacuum.",
      when: "month-later",
    },
  ],

  summary: [
    "A wave transfers energy through a medium while the particles oscillate around their resting positions rather than travelling with the wave.",
    "Transverse waves oscillate perpendicular to the direction of travel; longitudinal waves oscillate parallel to it.",
    "Amplitude measures the maximum displacement and carries the wave's energy; wavelength is the distance between corresponding points; frequency is the number of oscillations each second.",
    "Wave speed = frequency × wavelength. In the same medium the speed is set by the medium, so a higher frequency means a shorter wavelength.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every wave is described in words as a sequence of oscillations, with the direction of oscillation and the direction of travel stated separately; no meaning depends on seeing a diagram.",
    },
    {
      need: "colour-vision",
      alternative:
        "Transverse and longitudinal waves are named and described by their geometry, not by colour; the compression and rarefaction regions are labelled in text.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each calculation follows the same pattern: write the relationship, rearrange if needed, substitute with units, then state the answer with its unit.",
    },
    {
      need: "motor",
      alternative:
        "All assessment answers are typed; no wave diagram has to be drawn, dragged or resized to complete the lesson.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All explanations, examples, practice items and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE physics subject content for waves.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
