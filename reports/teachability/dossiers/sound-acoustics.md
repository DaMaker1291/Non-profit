# Sound (`sound-acoustics`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `waves-basics`
- Curriculum: GCSE Physics, waves: sound, echoes, frequency and resonance
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 388
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Explain that sound is a longitudinal wave that needs a medium and cannot travel through a vacuum.**
   - Evidence of success: The learner explains that particles vibrate parallel to the direction of travel and that no particles means no sound.
2. **Use the echo relationship to find a distance from a measured time.**
   - Evidence of success: For a 0.6 s echo delay and a speed of 340 m/s, the learner divides by two and finds the wall is 102 m away.
3. **Use v = fλ to relate the speed, frequency and wavelength of a sound wave.**
   - Evidence of success: For a 170 Hz sound travelling at 340 m/s, the learner finds a wavelength of 2 m.

## Declared prior knowledge and check

Concept ids: `waves-basics`

- **d1:** What is the difference between a transverse and a longitudinal wave?
  - Expected answer: In a transverse wave the oscillation is perpendicular to the direction of travel; in a longitudinal wave it is parallel.
  - Targets: waves-basics
- **d2:** What does wave frequency measure?
  - Expected answer: The number of complete oscillations per second, in hertz.
  - Targets: waves-basics

## Introduction

**Hook:** A bell ringing inside a glass jar fades as the air is pumped out. The bell is still moving, but there is nothing to carry the vibration to your ear. Sound is a pressure wave in a medium, not a substance that travels on its own. In air it moves at about 340 m/s, fast enough that an echo from a wall 100 m away returns in roughly half a second.

**Why it matters:** Sound is the wave topic where the medium matters most. Frequency sets pitch, amplitude sets loudness and the medium sets speed. Echoes turn the speed into a distance measurement, provided the round trip is halved. Standing waves in pipes and strings explain musical notes. This lesson connects the particle picture to the measurements so the formulas are not detached facts.

## Explanation

### Sound is a longitudinal pressure wave

A vibrating source pushes and pulls on the surrounding particles. The particles oscillate parallel to the direction the wave travels, creating regions of compression and rarefaction. The particles themselves do not travel from the source to the ear; they pass the disturbance along. That is why a sound can travel across a room without the air arriving at your ear.

A medium is required because the disturbance is carried by particle interactions. In a vacuum there are no particles to compress, so sound cannot travel. Light can, which is why a spacecraft explosion would be silent to an observer in space. The model assumes a continuous medium and small pressure variations; a very low pressure or a very high intensity would need a more careful treatment.

### Frequency is pitch, amplitude is loudness

The frequency of a sound is the number of oscillations per second, measured in hertz. A higher frequency is heard as a higher pitch. Human hearing spans roughly 20 Hz to 20 kHz, although the upper limit falls with age. Infrasound is below the audible range and ultrasound is above it; both are still sound waves, just outside human perception.

Amplitude is the maximum displacement or pressure variation and determines loudness. Loudness is often measured on a decibel scale, which is logarithmic, so a small increase in decibels can mean a large increase in intensity. Doubling the amplitude does not double the decibel reading. The medium and temperature affect the speed; in air at room temperature, sound travels at about 340 m/s.

### Echoes and standing waves

An echo is a reflection of sound. If a pulse returns after a time t, it has travelled to the reflector and back, so the distance is d = vt/2. For a 0.6 s round trip at 340 m/s, the total distance is 204 m and the wall is 102 m away. Forgetting the factor of two is the standard error and doubles the answer.

In a pipe or string, waves reflect at the ends and can form a standing wave. The fundamental frequency has a node at a closed end and an antinode at an open end. For a pipe open at both ends, the fundamental wavelength is twice the pipe length, so f = v/(2L). The model assumes a uniform pipe, a known speed and negligible end corrections; real instruments have complicated shapes and the end correction shifts the note.

## Representations

### r1 — `physics.equation`

For an echo, the sound travels to the reflector and back. The one-way distance is half the total distance.

```text
d = vt/2
```

Caption: At 340 m/s with a 0.6 s round trip, the total distance is 204 m, so the reflector is 102 m away.

### r2 — `physics.equation`

The wave equation relates speed, frequency and wavelength for any wave, including sound.

```text
v = fλ
```

Caption: A 170 Hz sound at 340 m/s has wavelength 2 m. Doubling the frequency halves the wavelength if the speed is unchanged.

### r3 — `physics.units`

Speed is in metres per second, frequency in hertz, wavelength in metres and time in seconds.

```text
v: m/s · f: Hz · λ: m · t: s · d: m
```

Caption: Hertz means per second. Multiplying hertz by metres gives metres per second, which is why the wave equation is unit-consistent.

## Worked examples

### w1: A clap returns as an echo after 0.6 s. If sound travels at 340 m/s, how far away is the wall?

1. **Move:** Use distance = speed × time for the round trip: 340 m/s × 0.6 s = 204 m.
   - **Why:** The sound travels to the wall and back in the measured time, so the total path is the speed times the time.
2. **Move:** Halve the total distance: 204 m / 2 = 102 m.
   - **Why:** The wall is at the turning point of the round trip, so the one-way distance is half the total path.
3. **Move:** The wall is 102 m away.
   - **Why:** The result is a distance, so it is in metres. The time measured was the round trip, not the one-way trip.

**Answer:** The wall is 102 m away.

### w2: A sound wave has frequency 170 Hz and travels at 340 m/s. Calculate its wavelength.

1. **Move:** Rearrange v = fλ to λ = v/f.
   - **Why:** The wavelength is the unknown. Dividing speed by frequency isolates it.
2. **Move:** Substitute λ = 340 m/s / 170 Hz.
   - **Why:** Hertz is per second, so metres per second divided by per second leaves metres.
3. **Move:** λ = 2 m.
   - **Why:** The wavelength is the distance between successive compressions. A lower frequency would give a longer wavelength at the same speed.

**Answer:** The wavelength is 2 m.

## Misconceptions taught

### m1

- **Belief:** Sound can travel through a vacuum because it is a wave.
- **Why it fails:** Sound is a mechanical wave carried by particle interactions. A vacuum has no particles to compress, so there is no medium to carry the disturbance. Being a wave is not enough; the wave type matters.
- **Correction:** Ask whether the wave needs a medium. Sound and water waves do; electromagnetic waves such as light do not.
- **Contrast:** wrong: Sound is a wave, so it travels through space. · right: Sound needs a medium; in a vacuum there is nothing to carry the vibration.

### m2

- **Belief:** An echo time can be multiplied by the speed directly to give the distance to the wall.
- **Why it fails:** The echo time is the round trip, so the sound has travelled twice the distance to the wall. Using the full time gives twice the correct distance.
- **Correction:** Halve the round-trip distance or halve the time before multiplying. Write d = vt/2 and keep the factor of two visible.
- **Contrast:** wrong: 340 × 0.6 = 204 m to the wall · right: 340 × 0.6 / 2 = 102 m to the wall

## Guided practice

### p1

- **Prompt:** Why can't sound travel from a bell to your ear through a vacuum?
- **Hint:** Think about what the sound wave needs in order to pass energy along.
- **Answer:** Sound is carried by particle vibrations, and a vacuum has no particles to vibrate.
- **Feedback:** correct: You linked the medium requirement to the particle picture. · incorrect: A vacuum has no particles, so there is no medium to carry the compressions and rarefactions of a sound wave.

### p2

- **Prompt:** An echo returns after 0.4 s. If sound travels at 340 m/s, how far away is the reflector?
- **Hint:** The sound makes a round trip, so divide the total distance by two.
- **Answer:** 340 × 0.4 / 2 = 68 m.
- **Feedback:** correct: You halved the round-trip distance. · incorrect: The total path is 136 m, so the reflector is 68 m away. Forgetting to halve gives double the distance.

### p3

- **Prompt:** A sound has frequency 500 Hz and wavelength 0.68 m. What is its speed?
- **Hint:** Rearrange the wave equation so speed is frequency multiplied by wavelength, then substitute the two values.
- **Answer:** v = 500 Hz × 0.68 m = 340 m/s.
- **Feedback:** correct: You used v = fλ and kept the units. · incorrect: The speed is 500 × 0.68 = 340 m/s. Dividing would give a wavelength or a period, not a speed.

## Assessment

### a1 — `short-answer`

- **Prompt:** An echo returns after 0.8 s. If sound travels at 340 m/s, how far away is the wall? Give the unit.
- **Model answer:** 136 m
- **Marking criteria:** Calculates the round-trip distance as 340 × 0.8 = 272 m. · Halves it to get 136 m with the unit.
- **Accepted answers:** 136 m · 136m

### a2 — `short-answer`

- **Prompt:** A 250 Hz sound travels at 340 m/s. What is its wavelength? Give the unit.
- **Model answer:** 1.36 m
- **Marking criteria:** Rearranges v = fλ to λ = v/f. · Divides 340 by 250 to get 1.36 m with the unit.
- **Accepted answers:** 1.36 m · 1.36m

### a4 — `constructed-response`

- **Prompt:** A note is made louder without changing its pitch. State which wave quantity has increased, which quantity has stayed the same, and what happens to the sound's wavelength if the speed in the air is unchanged.
- **Model answer:** The amplitude has increased, which makes the sound louder. The frequency has stayed the same, so the pitch is unchanged. Since the speed in the same air is unchanged and v = fλ, the wavelength is also unchanged.
- **Marking criteria:** Identifies amplitude as the quantity that increased. · Identifies frequency as unchanged, so pitch is unchanged. · States that wavelength stays the same when frequency and speed are unchanged.

### a3 — `constructed-response`

- **Prompt:** Explain why sound cannot travel through a vacuum, how an echo can be used to measure a distance, and why the measured time must be halved.
- **Model answer:** Sound is a longitudinal wave carried by particle vibrations, so it needs a medium; a vacuum has no particles. An echo is a reflection, and the time measured is for the sound to travel to the reflector and back. The one-way distance is therefore the speed times half the time, d = vt/2.
- **Marking criteria:** Explains that sound requires a medium of particles. · Describes the echo as a reflected sound wave. · Uses the round-trip reasoning to justify halving the time.

## Transfer

### t1

- **Prompt:** A pipe open at both ends is 0.5 m long. The speed of sound in the pipe is 340 m/s. Find the fundamental frequency and explain why the pipe produces a note even though the air is not being blown across a string. State an assumption.
- **Why it transfers:** The lesson uses echo timing and the wave equation. The pipe introduces a standing wave with a boundary condition, so the learner must connect wavelength to pipe length before using v = fλ.
- **Answer:** For a pipe open at both ends, the fundamental standing wave has an antinode at each open end and one node in the middle, so the pipe length is half a wavelength. Thus λ = 2L = 1.0 m. Then f = v/λ = 340/1.0 = 340 Hz. The air column resonates because reflections at the open ends reinforce certain frequencies. The calculation assumes the speed is 340 m/s throughout, the pipe is uniform, and end corrections are negligible.
- **Marking:** Relates the fundamental wavelength to twice the pipe length. · Uses v = fλ to get 340 Hz. · Explains resonance and states an assumption about the pipe or speed.

## Retrieval

- **x1 (next-day):** Why does sound need a medium? — answer: It is carried by particle vibrations, so without particles there is nothing to pass the disturbance along.
- **x2 (week-later):** What does the frequency of a sound determine? — answer: Its pitch; a higher frequency is heard as a higher note.
- **x3 (month-later):** How do you calculate the distance to a reflector from an echo time? — answer: Use d = vt/2, because the sound travels there and back.

## Summary

- Sound is a longitudinal pressure wave and needs a medium.
- Frequency determines pitch, amplitude determines loudness, and the medium determines speed.
- An echo is a reflection; the one-way distance is half the round-trip distance.
- Standing waves in pipes and strings explain musical notes through resonance.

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

