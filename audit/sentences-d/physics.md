# Physics instruction sentences — before and after

The audit `scripts/lesson-full-audit.mjs` flags every imperative sentence over 12
words in a lesson's marked items, guided practice, transfer items and plan
objective. This is the physics list: 60 faults in 18 lessons. 58 prompts were rewritten (59
flagged sentences: `energy-conservation` a1 held two of them in one prompt). One
fault is left, the objective that lives in `lib/lesson-plans.ts`. No answer,
accepted string, mark scheme, option, gap key, diagram spec or item id changed.

A newline inside a prompt is a deliberate break, not a space: the prompt is
rendered with `pre-wrap`, so one instruction now sits on its own line.

| Lesson | Where | Before | After |
|---|---|---|---|
| forces-basics | assessment a1 | Explain, in terms of the forces on the skydiver, why the speed becomes steady and why it does not fall back to zero. | Use the forces on the skydiver. Explain why the speed is steady and never falls to zero. |
| forces-basics | assessment a3 | Explain why stating that a force is 12, without a unit, is not a complete answer. | Explain why a force of 12 without a unit is incomplete. |
| forces-basics | transfer t1 | Explain this using the forces on a small parcel of water at the surface. | Explain this with the forces on a parcel of surface water. |
| motion-graphs | assessment a1 | Describe what the gradient and the area represent in each stage, and calculate the total displacement. | Describe what the gradient and area represent in each stage. Calculate the total displacement. |
| motion-graphs | assessment a3 | Explain why the average speed is 5 m/s but the average velocity is zero. | Explain why average speed is 5 m/s but average velocity is zero. |
| motion-graphs | assessment a4 | Give the line on the grid, then read the velocity at 3 s from the line you have drawn. | Give the line on the grid. Read the velocity at 3 s from your line. |
| motion-graphs | assessment a5 | Calculate the displacement over the whole 5 s and the total distance travelled. | Calculate the displacement and the total distance over 5 s. |
| motion-graphs | assessment a6 | Explain what each flat line means and whether the object is moving in each case. | Explain what each flat line means, and whether the object moves. |
| motion-graphs | practice g1 | Calculate the speed in each stage and the average speed over the whole 8 s. | Calculate each stage's speed. Then find the average speed over the whole 8 s. |
| motion-graphs | transfer t1 | Explain what the gradient represents, why the line crosses the time axis, and why the displacement over the whole flight is zero. | State what the gradient represents. Say why the line crosses the time axis. Explain why the whole flight has zero displacement. |
| newton-laws | assessment a2 | Calculate the weight of an 8 kg mass on Earth, where g = 9.8 N/kg. | Calculate the weight of 8 kg on Earth. Use g = 9.8 N/kg. |
| newton-laws | assessment a4 | Name the Newton's third-law pair to that push, state which body each force acts on, and explain why the pair does not cancel on the swimmer. | Name the Newton's third-law pair to that push. State which body each force acts on. Explain why the pair does not cancel on the swimmer. |
| newton-laws | assessment a3 | Explain the difference between mass and weight, and explain why the forces in a Newton's third-law pair do not cancel. | Explain how mass and weight differ. Explain why a third-law pair does not cancel. |
| newton-laws | practice p3 | Name the third-law pair to the book's weight and say which body each force acts on. | Name the pair to the book's weight. Say which body each force acts on. |
| newton-laws | transfer t1 | Explain, using all three laws, why the rocket accelerates upwards even though the gas and the rocket exert equal and opposite forces on each other. | Explain, using all three laws, why the rocket accelerates up. The gas and rocket exert equal and opposite forces. |
| momentum | assessment a4 | Calculate the velocity of the 0.30 kg trolley after the collision, giving its direction. | Calculate the 0.30 kg trolley's velocity after the collision. Give its direction. |
| momentum | assessment a3 | Explain conservation of momentum in a collision and use the impulse relationship to explain why a crumple zone reduces the force on passengers. | Explain momentum conservation in a collision. Use the impulse relationship. Explain why a crumple zone cuts the force on passengers. |
| momentum | transfer t1 | Find the rifle's recoil velocity and explain why the rifle's speed is much smaller than the bullet's. | Find the rifle's recoil velocity. Explain why the rifle moves much slower than the bullet. |
| energy-conservation | assessment a1 | Describe the energy transfers during the whole motion, including what happens when air resistance is not ignored. | Describe the energy transfers during the whole motion. Say what changes when air resistance is not ignored. |
| energy-conservation | assessment a1 | Explain why the ball's speed when it returns is lower than its speed when it was thrown. | Explain why the ball returns slower than it was thrown. |
| energy-conservation | assessment a3 | Explain whether it has energy while it is stationary, and name the store. | Explain whether it has energy while stationary. Name the store. |
| energy-conservation | transfer t1 | Trace the energy stores and transfers from the water in the reservoir to the electrical output, and explain why the height of the reservoir and the mass of water matter. | Trace the energy from the reservoir water to the electrical output. Explain why the reservoir height and the water mass matter. |
| work-power | assessment a1 | Calculate the work done in lifting a 5 kg mass by 2.0 m, taking g = 9.8 N/kg. | Calculate the work done lifting 5 kg by 2.0 m. Use g = 9.8 N/kg. |
| work-power | assessment a3 | Explain why carrying a box horizontally does no work against gravity, and why a machine's efficiency cannot be greater than 1. | Explain why carrying a box level does no work against gravity. Explain why efficiency cannot exceed 1. |
| work-power | transfer t1 | Calculate the work done per second and the pump's useful power, then find its efficiency if it draws 200 W. | Calculate the work done each second and the pump's useful power. Find the efficiency if it draws 200 W. |
| waves-basics | assessment a1 | Describe the motion of the air particles, explain why the sound can travel to a listener but the air does not travel with it, and state what happens to the pitch and loudness if the amplitude is increased while the frequency is unchanged. | Describe the motion of the air particles. Explain why the sound reaches a listener but the air does not. The amplitude rises while the frequency is unchanged. State what happens to the pitch and the loudness. |
| waves-basics | assessment a3 | Explain why a sound wave cannot travel through a vacuum, while a light wave can. | Explain why sound cannot cross a vacuum but light can. |
| waves-basics | assessment a5 | State the new frequency, the new speed and the new wavelength, and explain why the speed does not double. | State the new frequency, speed and wavelength. Explain why the speed does not double. |
| waves-basics | transfer t1 | Explain how the wave equation and the different speeds in rock help a scientist use the time gap to estimate the distance to the earthquake. | Explain how the two speeds in rock make a time gap. Use the wave equation to turn that gap into a distance. |
| light-optics | assessment a1 | Calculate the critical angle for glass with refractive index 1.50, giving your answer in degrees. | Calculate the critical angle for glass of refractive index 1.50. Give the answer in degrees. |
| light-optics | assessment a4 | State the angle of reflection for the first ray and state whether the second ray bends towards or away from the normal. | State the angle of reflection for the first ray. Say whether the second ray bends towards or away from the normal. |
| light-optics | assessment a3 | Explain why light bends when it enters water, why total internal reflection cannot occur when light enters water from air, and what the critical angle represents. | Explain why light bends when it enters water. Explain why total internal reflection cannot occur from air. Say what the critical angle represents. |
| light-optics | transfer t1 | Explain why light can be trapped in the core, calculate the critical angle at the core–cladding boundary, and explain why a smaller cladding index would make the fibre more confining. | Explain why light can be trapped in the core. Calculate the critical angle at the core–cladding boundary. Explain why a smaller cladding index confines light better. |
| sound-acoustics | assessment a4 | State which wave quantity has increased, which quantity has stayed the same, and what happens to the sound's wavelength if the speed in the air is unchanged. | State which wave quantity has increased and which has stayed the same. Say what happens to the wavelength. The speed in the air is unchanged. |
| sound-acoustics | assessment a3 | Explain why sound cannot travel through a vacuum, how an echo can be used to measure a distance, and why the measured time must be halved. | Explain why sound cannot travel through a vacuum. Explain how an echo measures a distance. Say why the measured time must be halved. |
| sound-acoustics | transfer t1 | Find the fundamental frequency and explain why the pipe produces a note even though the air is not being blown across a string. | Find the fundamental frequency. Explain why the pipe sounds a note without a string. |
| electricity-circuits | assessment a1 | Explain why adding a second identical bulb in parallel does not make the first bulb dimmer, while adding it in series does. | Explain why a second parallel bulb does not dim the first. Explain why a second series bulb does. |
| electricity-circuits | practice p3 | Find the current in each branch and the total current from the supply. | Find the current in each branch. Then find the total current from the supply. |
| electricity-circuits | transfer t1 | Use the parallel rules to explain what is actually happening and why the first bulb is unaffected. | Use the parallel rules to explain what happens. Explain why the first bulb is unaffected. |
| magnetism | assessment a4 | Describe the direction of the magnetic field lines around a bar magnet and explain how a compass needle aligns with the field. | Describe the field lines around a bar magnet. Explain how a compass needle aligns with the field. |
| magnetism | assessment a5 | Use Fleming's left-hand rule to state the direction of the force on the wire. | Use Fleming's left-hand rule to find the force direction. |
| magnetism | assessment a3 | Explain how a current produces a magnetic field, how an electromagnet can be made stronger, and why a motor needs a commutator. | Explain how a current produces a magnetic field. Explain how to make an electromagnet stronger. Explain why a motor needs a commutator. |
| magnetism | transfer t1 | Explain how an alternating current makes the cone vibrate, and calculate the force on a 0.02 m length of coil carrying 1.5 A in a 0.8 T field. | Explain how an alternating current makes the cone vibrate. Calculate the force on 0.02 m of coil. The current is 1.5 A in a 0.8 T field. |
| em-induction | assessment a3 | Explain why a changing magnetic flux induces a voltage, why a transformer does not work with direct current, and why a step-up transformer does not increase power. | Explain why a changing magnetic flux induces a voltage. Explain why a transformer fails on direct current. Explain why a step-up transformer does not add power. |
| em-induction | transfer t1 | Find the power transmitted, the current at 25 kV before the transformer, and explain why high-voltage transmission reduces heating losses. | Find the power transmitted. Find the current at 25 kV before the transformer. Explain why high voltage reduces heating losses. |
| thermal-physics | assessment a1 | Calculate the energy needed to heat 3 kg of water from 18 °C to 28 °C. | Calculate the energy needed to heat 3 kg of water. It is heated from 18 °C to 28 °C. |
| thermal-physics | assessment a2 | Calculate the energy needed to melt 0.25 kg of ice at 0 °C. | Calculate the energy needed to melt 0.25 kg of ice. The ice is at 0 °C. |
| thermal-physics | assessment a3 | Explain the difference between specific heat capacity and specific latent heat, and explain why the temperature stays constant during a state change. | Explain how specific heat capacity and specific latent heat differ. Explain why temperature stays constant during a state change. |
| pressure-fluids | assessment a3 | Explain why a stiletto heel can dent a floor while a flat shoe does not, and why the pressure at the bottom of a dam depends on depth rather than on the total volume of water. | Explain why a stiletto heel dents the floor. A flat shoe does not dent it. Explain why dam pressure depends on depth, not on total volume. |
| pressure-fluids | transfer t1 | Find the output force and the distance the output piston moves if the input piston moves 0.4 m. | Find the output force. Find the distance the output piston moves. The input piston moves 0.4 m. |
| radioactivity | assessment a3 | Explain why alpha radiation is more ionising but less penetrating than gamma radiation, and why a half-life can be used to date a sample. | Explain why alpha is more ionising but less penetrating than gamma. Explain why a half-life can date a sample. |
| astrophysics | assessment a3 | Explain how redshift provides evidence for an expanding universe, and why the expansion does not imply that Earth is at the centre. | Explain how redshift provides evidence for an expanding universe. Explain why expansion does not put Earth at the centre. |
| astrophysics | assessment a5 | Explain the end states of a Sun-like star and a star twenty times more massive than the Sun. | Explain the end states of a Sun-like star. Explain the end state of a star twenty times heavier. |
| astrophysics | transfer t1 | Explain why this estimate is uncertain for very distant galaxies and state an assumption. | Explain why this estimate is uncertain for very distant galaxies. State an assumption. |
| atoms-nucleus | assessment a3 | Explain how the gold-foil experiment supports the nuclear model, and why isotopes of an element have the same chemical properties. | Explain how the gold-foil experiment supports the nuclear model. Explain why isotopes share chemical properties. |
| atoms-nucleus | transfer t1 | Calculate its relative atomic mass and explain why the answer is not a whole number. | Calculate its relative atomic mass. Explain why the answer is not a whole number. |
| gravity-fields | assessment a1 | Calculate the gravitational force between Earth (6.0 × 10²⁴ kg) and the Moon (7.4 × 10²² kg) when their centres are 3.8 × 10⁸ m apart. | Calculate the gravitational force between Earth and the Moon. Earth is 6.0 × 10²⁴ kg, the Moon is 7.4 × 10²² kg, and their centres are 3.8 × 10⁸ m apart. |
| gravity-fields | assessment a3 | Explain why the gravitational field strength decreases with distance, why an astronaut in orbit appears weightless, and why a geostationary satellite stays above the same point. | Explain why field strength falls with distance. Explain why an orbiting astronaut seems weightless. Explain why a geostationary satellite stays overhead. |
| gravity-fields | transfer t1 | Explain why the force does not change the satellite's speed in a circular orbit. | Explain why the force does not change the satellite's speed. The orbit is circular. |

The gravity-fields transfer prompt also held "Using g = GM/r² with GM = 3.98 ×
10¹⁴ m³/s², find the field strength and the gravitational force on the
satellite." That sentence opens with "Using", so the audit did not flag it, but
it carried two instructions in 19 words. It is now "Use g = GM/r² with GM = 3.98
× 10¹⁴ m³/s². Find the field strength and the gravitational force."

## Left alone

- `electricity-circuits` **objective** (21 words: "Use V = IR to calculate
  current, voltage or resistance, and apply the series and parallel rules to a
  simple circuit.") lives in `lib/lesson-plans.ts:1501`, which this pass may not
  edit. It is in the plan-level list (`audit/sentences-d/plan.json`) for the
  owner of that file.

## Found but out of scope

The audit scans marked items, guided practice, transfer items and the plan
objective — not the retrieval questions or the prompts inside `representations`.
A source sweep of all nine files finds 14 imperative sentences over 12 words in
those unscanned fields, e.g. `physics-motion.ts` retrieval x1 ("State what the
gradient of a distance–time graph represents, and what a flat section means.",
15 words) and `physics-energy.ts:147` ("Calculate the gravitational potential
energy lost and the speed of the ball just before it lands.", 16 words). They
read the same to a learner and are worth the same shortening; they are not in
this list, so they were not changed.

## Check

`node .freebuff/physics-sentence-check.mjs` extracts every prompt in these nine
files (529 sentences) and applies the audit's own rule. After the rewrites it
reports 14 long imperative sentences, all of them in the unscanned retrieval and
representation fields above, and none in a prompt from this list.
