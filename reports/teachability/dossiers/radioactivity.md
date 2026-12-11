# Radioactivity (`radioactivity`)

- Subject: **physics**
- Genome stage: **3**
- Genome prereqs: `atoms-nucleus`, `growth-decay`
- Curriculum: GCSE Physics, atomic structure: radioactive decay, nuclear radiation and half-life
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 399
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Describe alpha, beta and gamma radiation in terms of what they are and how they penetrate matter.**
   - Evidence of success: The learner states that alpha is stopped by paper, beta by a few millimetres of aluminium and gamma is reduced by thick lead.
2. **Use half-life to find the mass or activity remaining after a number of half-lives.**
   - Evidence of success: For 80 g with a 5-day half-life, the learner finds 10 g remains after 15 days.
3. **Explain why radioactive decay is random and why a large sample still shows a predictable pattern.**
   - Evidence of success: The learner distinguishes the unpredictable decay of one nucleus from the statistical regularity of a large population.

## Declared prior knowledge and check

Concept ids: `atoms-nucleus`, `growth-decay`

- **d1:** What is an isotope?
  - Expected answer: An atom of the same element with a different number of neutrons.
  - Targets: atoms-nucleus
- **d2:** What does exponential decay mean?
  - Expected answer: A quantity falls by a constant factor in each equal time interval.
  - Targets: growth-decay

## Introduction

**Hook:** A radioactive source cannot be switched off, and no one can predict when a particular nucleus will decay. Yet a sample of thousands of nuclei follows a reliable pattern: after one half-life, half of them have decayed. The randomness of the individual event and the regularity of the crowd are both true, and the half-life is the bridge between them.

**Why it matters:** Radioactivity is often taught as a list of three radiations and a formula. The deeper idea is that unstable nuclei decay randomly, releasing energy and changing into different nuclei. Alpha and beta decay change the proton number, so they change the element; gamma decay changes only the energy. Half-life turns the random process into a measurable clock, which is why it is used in dating, medicine and safety.

## Explanation

### Three radiations with different penetration

An alpha particle is two protons and two neutrons, identical to a helium nucleus. It is relatively heavy and strongly ionising, so it loses energy quickly and is stopped by a sheet of paper or a few centimetres of air. A beta particle is a fast electron emitted when a neutron changes into a proton; it is lighter and less ionising, stopped by a few millimetres of aluminium. Gamma radiation is a high-energy electromagnetic wave, weakly ionising and needing thick lead or concrete to reduce it.

The penetration and ionisation are inversely related: the more strongly a radiation ionises, the faster it loses energy and the shorter its range. Alpha is the most ionising and least penetrating; gamma is the least ionising and most penetrating. The model treats the radiations as distinct, but a real source may emit more than one type and the shielding depends on energy.

### Decay changes the nucleus

Alpha decay reduces the mass number by 4 and the atomic number by 2, producing a nucleus of a different element. Beta decay leaves the mass number unchanged but increases the atomic number by 1, because a neutron becomes a proton and an electron. Gamma emission does not change the mass or atomic number; it removes excess energy from an excited nucleus.

These changes are conservation laws in action: charge and nucleon number are conserved across the decay. In beta decay, the electron carries away negative charge while the nucleus gains a positive charge, so the total charge is unchanged. The model assumes the decay happens at rest and ignores the neutrino, which is a useful simplification at GCSE but not a complete description.

### Half-life and the statistics of large samples

Half-life is the time for half the nuclei in a sample to decay. After one half-life, half remain; after two, one quarter; after three, one eighth. For 80 g with a 5-day half-life, 15 days is three half-lives, so 80 → 40 → 20 → 10 g remains. The activity in becquerels follows the same halving pattern.

Individual decays are random: a nucleus does not age or become more likely to decay as time passes. The half-life is a statistical property of a large sample. A sample of a few atoms would show large fluctuations, and the smooth curve only emerges when many nuclei are present. The model assumes a large sample and no new source or loss of material; a short half-life source becomes noticeably weaker during a measurement.

## Representations

### r1 — `physics.equation`

After n half-lives, the remaining amount is the original amount multiplied by one half n times.

```text
remaining = initial × (1/2)ⁿ
```

Caption: For 80 g and three half-lives, remaining = 80 × (1/2)³ = 10 g. The exponent counts half-lives, not days.

### r2 — `physics.equation`

Activity follows the same halving rule as the number of undecayed nuclei.

```text
A = A₀ × (1/2)ⁿ
```

Caption: A source of 800 Bq after three half-lives has activity 100 Bq. The becquerel is one decay per second.

### r3 — `physics.units`

Activity is measured in becquerels, time in seconds or the unit given for the half-life, and absorbed dose in grays.

```text
A: Bq · t: s · dose: Gy
```

Caption: A becquerel is one nuclear decay per second. The half-life may be quoted in seconds, days or years; convert the elapsed time to the same unit before counting half-lives.

## Worked examples

### w1: A sample contains 80 g of a radioactive isotope with a half-life of 5 days. How much remains after 15 days?

1. **Move:** Find the number of half-lives: 15 days / 5 days = 3.
   - **Why:** The elapsed time must be divided by the half-life to count how many halvings have occurred.
2. **Move:** Halve the mass three times: 80 g → 40 g → 20 g → 10 g.
   - **Why:** Each half-life leaves half of the previous amount. Three halvings multiply the original by one eighth.
3. **Move:** The remaining mass is 10 g.
   - **Why:** This is the undecayed material. The rest has transformed into other nuclei and radiation.

**Answer:** 10 g remains after 15 days.

### w2: A source has an activity of 800 Bq and a half-life of 2 hours. What is its activity after 6 hours?

1. **Move:** Number of half-lives = 6 h / 2 h = 3.
   - **Why:** The elapsed time is three times the half-life, so the activity halves three times.
2. **Move:** Halve three times: 800 Bq → 400 Bq → 200 Bq → 100 Bq.
   - **Why:** Activity is proportional to the number of undecayed nuclei, so it follows the same halving pattern.
3. **Move:** The activity is 100 Bq.
   - **Why:** One becquerel is one decay per second, so the source now decays 100 times per second.

**Answer:** The activity is 100 Bq after 6 hours.

## Misconceptions taught

### m1

- **Belief:** After two half-lives, all the radioactive material has gone.
- **Why it fails:** Each half-life removes half of what remains, not half of the original total. After two half-lives, one quarter remains; after three, one eighth. The amount approaches zero but never reaches it in a finite number of half-lives.
- **Correction:** Halve the remaining amount at each step. Do not subtract half the original each time.
- **Contrast:** wrong: Two half-lives leave 0 g. · right: Two half-lives leave one quarter of the original mass.

### m2

- **Belief:** A radioactive nucleus becomes more likely to decay as it gets older.
- **Why it fails:** Decay is random and memoryless. A nucleus does not age, and its probability of decaying in the next second is the same regardless of how long it has existed. The half-life describes the population, not the individual.
- **Correction:** Separate the individual from the sample. Any one nucleus may decay at any time; the half-life is the time for half of a large sample to decay.
- **Contrast:** wrong: An old nucleus is due to decay. · right: Each nucleus has the same probability per unit time; the sample follows a half-life.

## Guided practice

### p1

- **Prompt:** A 40 g sample has a half-life of 3 years. How much remains after 9 years?
- **Hint:** Count how many half-lives fit into 9 years, then halve that many times.
- **Answer:** Three half-lives, so 40 → 20 → 10 → 5 g.
- **Feedback:** correct: You counted three half-lives and halved three times. · incorrect: 9 years is three half-lives, so 5 g remains. Subtracting 20 g per half-life would be wrong.

### p2

- **Prompt:** Which radiation is stopped by a sheet of paper?
- **Hint:** Think about which radiation is the most strongly ionising.
- **Answer:** Alpha radiation.
- **Feedback:** correct: You linked strong ionisation to a short range. · incorrect: Alpha particles are the most ionising and are stopped by paper; beta needs aluminium and gamma needs thick lead.

### p3

- **Prompt:** Why can the decay of a single nucleus not be predicted, even though the half-life is known?
- **Hint:** The half-life describes a large sample, not one nucleus.
- **Answer:** Decay is random for each nucleus; the half-life is a statistical property of a large population.
- **Feedback:** correct: You separated the random individual event from the statistical sample. · incorrect: The half-life does not schedule a particular nucleus. It describes the fraction of a large sample that decays in a given time.

## Assessment

### a1 — `short-answer`

- **Prompt:** A 120 g sample has a half-life of 8 days. How much remains after 32 days?
- **Model answer:** 7.5 g
- **Marking criteria:** Counts 32/8 = 4 half-lives. · Halves 120 g four times to get 7.5 g.
- **Accepted answers:** 7.5 g · 7.5g · 7.5

### a2 — `short-answer`

- **Prompt:** A source has an activity of 2,400 Bq and a half-life of 3 hours. What is its activity after 12 hours?
- **Model answer:** 150 Bq
- **Marking criteria:** Counts 12/3 = 4 half-lives. · Halves 2,400 Bq four times to get 150 Bq.
- **Accepted answers:** 150 Bq · 150Bq · 150

### a3 — `constructed-response`

- **Prompt:** Explain why alpha radiation is more ionising but less penetrating than gamma radiation, and why a half-life can be used to date a sample.
- **Model answer:** Alpha particles are heavy and carry a double positive charge, so they interact strongly with matter and lose energy quickly, giving high ionisation and a short range. Gamma rays are electromagnetic waves with no charge and interact weakly, so they penetrate farther but ionise less. A half-life is a fixed time for half of a sample to decay, so measuring the remaining fraction gives the elapsed time.
- **Marking criteria:** Links alpha's charge and mass to strong ionisation and short range. · Contrasts gamma's weak interaction with its greater penetration. · Explains that the remaining fraction encodes the number of half-lives elapsed.

### a4 — `short-answer`

- **Prompt:** A source starts with an activity of 640 Bq and has a half-life of 6 hours. How long does it take for the activity to fall to 40 Bq?
- **Model answer:** 24 hours
- **Marking criteria:** Counts the halvings: 640 → 320 → 160 → 80 → 40, which is four half-lives. · Multiplies 4 by 6 hours to get 24 hours.
- **Accepted answers:** 24 hours · 24 h · 24h · 24

## Transfer

### t1

- **Prompt:** A bone sample contains 12 g of carbon-14 when a living organism dies. The half-life of carbon-14 is 5,700 years. After how many years will 1.5 g remain, and why is the method unreliable for a sample older than about 50,000 years? State an assumption.
- **Why it transfers:** The lesson halves a mass over a known number of half-lives. The dating problem asks for the time rather than the remaining mass, and the reliability question requires reasoning about measurable amounts.
- **Answer:** 1.5 g is one eighth of 12 g, so three half-lives have passed. The time is 3 × 5,700 = 17,100 years. After about 50,000 years, roughly nine half-lives have passed and the remaining carbon-14 is a tiny fraction of the original, so contamination and measurement uncertainty dominate. The calculation assumes the initial amount is known, the half-life is constant, and no carbon has entered or left the sample.
- **Marking:** Recognises 1.5 g as one eighth and counts three half-lives. · Multiplies by 5,700 to get 17,100 years. · Explains the small remaining fraction and states an assumption about contamination or closure.

## Retrieval

- **x1 (next-day):** What are alpha, beta and gamma radiation? — answer: Alpha is a helium nucleus, beta is a fast electron, and gamma is a high-energy electromagnetic wave.
- **x2 (week-later):** What is half-life? — answer: The time for half the nuclei in a sample to decay, or for the activity to halve.
- **x3 (month-later):** Why is radioactive decay described as random? — answer: The time at which an individual nucleus decays cannot be predicted; only the behaviour of a large sample is statistical.

## Summary

- Alpha, beta and gamma radiations differ in charge, mass, ionisation and penetration.
- Alpha decay changes the nucleus by 4 in mass number and 2 in atomic number; beta decay changes the atomic number by 1.
- Half-life is the time for half a sample to decay; each half-life leaves half of what remains.
- Individual decays are random, but a large sample follows a predictable statistical pattern.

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

