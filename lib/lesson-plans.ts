// ─────────────────────────────────────────────────────────────────────────────
// STRUCTURED LESSONS — a concept's teaching, as a SEQUENCE rather than a
// paragraph.
//
// The genome gives every concept a `lesson` field of two to four sentences. That
// is enough to remind someone, and not enough to teach someone who has never met
// the idea — which is the learner this product exists for. The read stage was
// therefore a paragraph followed by a question, and the first item a learner met
// was also the first they had to do unaided.
//
// This module is the missing half: an authored plan per concept that the lesson
// page renders in the order a classroom uses.
//
//   1. objective   — what you will be able to DO by the end (not a topic name)
//   2. intuition   — a concrete situation the idea already lives in, before any
//                    terminology, so the words have something to attach to
//   3. idea        — the formal teaching, one paragraph per idea, several of
//                    them: this is the part that was one sentence long
//   4. worked      — a real item from the concept's own generator, solved (the
//                    page composes this from the live bank; see
//                    app/api/worked-example/route.ts, so it can never drift
//                    from what the practice serves)
//   5. together    — the same, faded: the first step is shown, the learner
//                    supplies the rest, then checks
//   6. traps       — the wrong moves a learner actually makes here, each with
//                    WHY it fails, because "don't do that" teaches nothing
//   7. your turn   — the door into practice
//
// WHY THIS IS A SEPARATE FILE AND NOT A GENOME FIELD. The genome's rows are a
// compact tuple table with 135 entries; a structured lesson does not fit in a
// tuple, and reshaping that table to carry one would have touched every row and
// every gate that reads it. Keeping plans keyed by concept id also makes the
// coverage honest and countable: the 19 pilot-candidate plans are authored in
// this module, and `planFor` serves a supplemental plan for every other concept
// from `lesson-plans-supplemental.ts`. Those supplemental plans are composed from
// the concept's genome note and its own concept-specific lens, and are marked
// `provenance: "supplemental"` / `review: "unreviewed"`; they are not presented
// as reviewed teaching. A concept with no lens still answers null, so a genome
// addition cannot silently inherit another concept's lesson.
//
// PROVENANCE IS PART OF THE CONTENT (§3 of the strategy note: authored ≠
// reviewed ≠ pilot-tested). Every plan states its review state, and the page
// PRINTS it. A lesson written by the team and never read by a subject teacher
// must say so on the screen, not just in a document.
// ─────────────────────────────────────────────────────────────────────────────
import { CONCEPTS } from "./genome";
import type { FigureSpec, InstructionalStageId, LessonAudience } from "./types";
import { completeLanguages, translatedPlanFor } from "./lesson-plans-intl";
import { LESSON_FIGURES, SUPPLEMENTAL_LESSON_PLANS } from "./lesson-plans-supplemental";
import type { InteractiveModelId } from "./interactive-models";

/** One wrong move, and why it does not work. */
export interface LessonTrap {
  /** What the learner does — written as they would say it. */
  readonly move: string;
  /** Why it fails. Never "that's just the rule": a trap a learner cannot see
   *  through is a rule to memorise, and rules to memorise are what they came
   *  here to escape. */
  readonly why: string;
}

/** How far a plan has been checked. The strategy note's review ladder starts
 *  here and climbs; a plan may not claim a rung it has not reached. */
export type PlanReview =
  /** Stage 0-1: only metadata (title + blurb), no lesson plan yet */
  | "metadata_only"
  /** Stage 2: lesson plan outline exists (structure, objectives) */
  | "outline"
  /** Stage 3: authored draft present (full teaching plan) */
  | "draft"
  /** Stage 4: reviewed by a subject teacher */
  | "educator_reviewed"
  /** Stage 5: tested with learners, data exists */
  | "learner_tested"
  /** Stage 6: fully published and deployed */
  | "published"
  /** Written by the project team. No subject teacher has read it. */
  | "unreviewed"
  /** A qualified teacher of the subject has read the mathematics and the
   *  explanations. */
  | "subject-reviewed";
/** ONE STRUCTURED SECTION OF A LESSON, for a topic whose teaching is a
 *  sequence rather than a set of paragraphs. `body` is still prose; the
 *  structure is the point. A calculation lesson needs a formula and a method
 *  beside the explanation, and a comparison needs a table — putting all three
 *  into one undifferentiated card is how a lesson becomes a wall of text. */
export interface LessonSection {
  readonly heading: string;
  /** A dictionary key for a STRUCTURAL heading (not authored prose). The
   *  renderer translates this at the last moment; authored sections leave it
   *  absent and keep their own heading. */
  readonly headingKey?: string;
  readonly body: readonly string[];
  /** One display formula for this section, e.g. "n = m / Mᵣ". */
  readonly formula?: string;
  /** An ordered method, when the section is a procedure. */
  readonly steps?: readonly string[];
  /** A small data table the learner must read across. */
  readonly table?: {
    readonly columns: readonly string[];
    readonly rows: readonly (readonly string[])[];
    readonly caption?: string;
  };
}

export interface LessonPlan {
  /** The genome id this teaches. Checked against the genome by `npm run
   *  verify` — a plan filed under a typo'd id would render for nobody. */
  readonly conceptId: string;
  /** One sentence, action-first: what the learner will be able to do. */
  readonly objective: string;
  /** A concrete situation, before terminology. */
  readonly intuition: string;
  /** The formal teaching — one paragraph per idea, in the order it must land. */
  readonly idea: readonly string[];
  /** A STRUCTURED ROUTE through the same teaching. When present, the page
   *  renders these sections instead of the bare idea paragraphs: a heading, a
   *  formula, a method and a table are content, not decoration. The flat `idea`
   *  remains for translation, word counts and the fallback renderer. */
  readonly sections?: readonly LessonSection[];
  /** Wrong moves, each with the reason it fails. */
  readonly traps: readonly LessonTrap[];
  /** Where this idea is used next, in plain words, so the concept is not an
   *  island: the read stage prints it under the practice door. */
  readonly usedFor: string;
  readonly review: PlanReview;
  /** Where this plan came from. The 19 pilot plans are the authored review
   *  candidates; supplemental plans cover the rest of the genome from the
   *  concept's own teaching note and are never presented as pilot-reviewed. */
  readonly provenance?: "pilot" | "authored" | "supplemental";
  /** THE INSTRUCTIONAL STAGE THIS LESSON WAS AUTHORED FOR.
   *
   *  Absent means `general`: a base lesson, not validated for any particular
   *  stage. That is the truthful default for every lesson in this registry, not
   *  a claim that it suits every age. A stage-specific lesson is a SEPARATE
   *  complete plan in `LESSON_VARIANTS`, never a relabelled base. */
  readonly audience?: LessonAudience;
  /** THE WORDS THE LESSON USES, defined where they are first needed. A learner
   *  who meets "limiting factor" in a paragraph and nowhere else has to infer
   *  it from context; a short glossary is the difference between reading and
   *  guessing. Optional because the older plans teach their vocabulary inside
   *  the prose already. */
  readonly terms?: readonly { readonly term: string; readonly meaning: string }[];
  /** FULLY WORKED EXAMPLES AUTHORED WITH THE LESSON, for concepts whose live
   *  generated item is not enough on its own. Each step says WHY, not only what
   *  to write. The page still shows a live item from the bank as well. */
  readonly workedExamples?: readonly {
    readonly prompt: string;
    readonly steps: readonly string[];
    readonly answer: string;
  }[];
  /** THE LAST RETRIEVAL BEFORE PRACTICE: three sentences a learner should be
   *  able to say without looking back. Optional for the older plans. */
  readonly recap?: readonly string[];
  /** An INTERACTIVE model the page renders beside the figure, where a static
   *  picture cannot answer the question the lesson raises. Optional and named by
   *  a small union (lib/interactive-models.ts): a plan that carries no model
   *  renders exactly what it did.
   *
   *  A MODEL IS ONLY HERE WHEN IT ANSWERS A QUESTION THE PROSE CANNOT. The
   *  fraction bar exists because "a bigger bottom means a smaller piece" is a
   *  claim a stuck learner needs to see happen; the circuit exists because "the
   *  current is the same everywhere" is a claim learners disbelieve even after
   *  reading it (see lib/learning-research.ts for the studies). Neither is
   *  decoration, and neither is present because its subject has a model. */
  readonly interactive?: InteractiveModelId;
  /** A WORKED-OUT VIDEO, where a real one exists.
   *
   *  Some ideas need to be watched being done before the prose lands — a
   *  column method, an order of operations, a decimal place-value table — and
   *  the static figure vocabulary cannot draw those honestly. This is a LINK,
   *  not an embed: a third-party player inside the lesson can fail silently or
   *  be blocked entirely, leaving a blank rectangle where teaching was promised.
   *  The card says whose video it is and how long it runs, so the learner knows
   *  what will open before they tap it.
   *
   *  Every URL here was resolved and its title confirmed at the source. A video
   *  link is a claim about the world, so an invented or unverified one is worse
   *  than no card at all. */
  readonly video?: {
    readonly url: string;
    readonly title: string;
    readonly source: string;
    /** The running time the source states ("4:33"), not an estimate. */
    readonly length?: string;
    /** The language of the AUDIO, as a BCP-47 tag. A video is not a
     *  translation of the lesson and this field is how the card says so. */
    readonly language: string;
    /** Whether the source is known to provide captions. `unknown` is an honest
     *  answer, not a missing one: a caption claim that has not been checked is
     *  worse than telling the learner to look for the CC control. */
    readonly captions: "human" | "auto" | "none" | "unknown";
    /** WHAT THE VIDEO SHOWS, in the lesson's own words. This is the fallback:
     *  a learner on a blocked network, a slow connection or a different
     *  language still gets the teaching from the text, and the card is useful
     *  before the video opens. */
    readonly summary: string;
    /** Whether this video teaches THIS concept. There is no subject fallback
     *  any more: `videoFor` supplies `"concept"` and returns null otherwise. */
    readonly scope?: "concept" | "subject";
  };
  /** THE PICTURE THIS IDEA NEEDS, when it needs one.
   *
   *  A figure belongs to a plan only when the picture makes a relationship
   *  visible that prose has to assert — the direction of a negative jump, what
   *  "both sides" looks like, the term an incomplete expansion leaves out. A
   *  diagram drawn beside every lesson is decoration, and decoration teaches a
   *  learner to skip pictures.
   *
   *  The caption is the teaching, in words, and is required: the SVG itself is
   *  `aria-hidden` (see components/question-figure.tsx), so a learner using a
   *  screen reader — or printing in greyscale, or on a phone — must be able to
   *  get the whole point from the sentence under it. */
  readonly figure?: { readonly spec: FigureSpec; readonly caption: string };
  /** A SECOND ROUTE THROUGH THE SAME IDEA, for a learner whose own evidence
   *  says the default route has not landed.
   *
   *  The mandate asks for multiple explanations and for the engine to choose one
   *  from the learner's evidence. A generator cannot write that choice: an
   *  explanation that has not been thought through is worse than the one that
   *  has, so a route exists ONLY where an author wrote it, and a plan with no
   *  routes answers exactly what it always did. This is the same rule as
   *  `planFor` answering null for an unwritten concept — no template, no prose
   *  invented to fill a slot.
   *
   *  `idea` REPLACES the base `idea`; it does not add to it. A struggling
   *  learner handed both routes reads the same six paragraphs twice with a
   *  different opening, which is the padding the mandate forbids. The advanced
   *  route is for a learner whose evidence shows mastery, and it must go
   *  FURTHER (generalise, prove, connect), not merely faster. */
  readonly routes?: readonly {
    readonly when: "struggling" | "advanced";
    readonly idea: readonly string[];
  }[];
}

/** Which route through the idea a learner is reading, and the paragraphs of it. */
export interface LessonRouteChoice {
  readonly route: "default" | "struggling" | "advanced";
  readonly idea: readonly string[];
}

/** The evidence the route is chosen from — the same fields `ConceptProgress`
 *  carries, as an optional bag so a caller with only part of the record (a
 *  learner who has answered twice) still gets a defensible answer. */
export interface LessonRouteEvidence {
  readonly attempts?: number;
  readonly correct?: number;
  readonly mastery?: number;
}

/**
 * THE AUTHORED PLANS.
 *
 * Deliberately a small set, and deliberately the START of the GCSE pilot
 * cluster rather than its end: these are the stage 0–1 concepts (negatives,
 * order of operations, expressions, coordinates, indices, equations) that every
 * later concept in the pathway stands on, and they are the concepts whose
 * one-paragraph lessons were thinnest. `algebra-expand`, `straight-lines`,
 * `completing-square`, `quadratics` and `surds` complete that pathway, so ALL
 * ELEVEN concepts of the reviewed pilot now teach as a sequence.
 *
 * THEN THE FRONT OF THE PATHWAY WAS CLOSED. `fractions` and `percentages` are
 * the two concepts the pilot assumed and did not teach — the first prerequisite
 * of the data-and-ratio work every science course leans on. They are authored
 * here as a SEQUENCE (fractions → percentages, with `decimals` between them in
 * the genome and still on the prose), which makes THIRTEEN. The other 122
 * concepts still render the prose: this is a pathway with both ends closed, not
 * the curriculum, and saying otherwise is the exact claim this format exists to
 * avoid. `npm run verify` measures the count rather than trusting this
 * paragraph, and `audit/pilot-pack.json` is regenerated from it.
 */
const PILOT_LESSON_PLANS: Readonly<Record<string, LessonPlan>> = {
  // ── THE FOUNDATIONS RING, ADDED AFTER THE PILOT WAS VERIFIED ────────────────
  //
  // The pilot is a pathway through stage 0–3 algebra and number. A learner who
  // wants to START that pathway cannot: `fractions` is a prerequisite of
  // `percentages`, which is a prerequisite of the ratio and proportion work every
  // science course assumes, and all of them still rendered the genome paragraph.
  //
  // These two are the smallest sequence that closes the FRONT of the pathway
  // rather than extending its tail: `fractions` is where a learner who cannot
  // order 1/4 and 1/8 is stuck, and `percentages` is the one concept the whole of
  // data, finance and science teaching leans on. Both are in the served bank (so
  // the worked example and the practice are real items, not prose), and both name
  // a misconception the catalog already holds — which is what lets the read stage
  // open on a learner's own slip instead of a generic paragraph.
  // ── decimals · the first concept in the pilot pathway ───────────────────
  //
  // The entry point of the pathway and the one concept with no teaching at all:
  // a learner arriving at the start of the course met a paragraph and then a
  // question. It is deliberately placed here, before `fractions`, because that
  // is the order a learner meets them — the same quantity written two ways.
  //
  // NO FIGURE, on purpose. The relationship this lesson turns on is PLACE VALUE —
  // the column a digit sits in — and no kind the union declares draws a
  // place-value table: a pie of 0.45 would show that almost half is shaded and
  // say nothing about why 0.45 < 0.5, which is the thing being taught. A drawing
  // that teaches nothing is decoration, and decoration teaches a learner to skip
  // pictures.
  decimals: {
    conceptId: "decimals",
    objective:
      "Read a decimal aloud by its place value. Order decimals, multiply them and change a recurring decimal into a fraction.",
    intuition:
      "Two prices on a shelf: £0.50 and £0.45. The second one has MORE digits, and the first is worth more — 50p beats 45p. That is the whole difficulty of decimals in one comparison: the digits are not the amount, their position is. A decimal continues the place-value system whole numbers already use, past a point and into tenths, hundredths and thousandths, so the column a digit sits in decides what it counts.",
    idea: [
      "Read the point as the word \"and\": 0.45 is 4 tenths and 5 hundredths, which is 45/100. Everything to the right of the point is a fraction whose denominator is a power of ten, and each step further right divides the value by ten again — tenths, then hundredths, then thousandths. A digit's position is doing exactly the work it does in 452, where the 4 means 400, except now it continues into amounts smaller than one.",
      "Comparing decimals is decided column by column, not by how long the number is. Write them with the same number of places — 0.5 becomes 0.50 — and compare from the left: the tenths decide it, and only if they tie do you look at the hundredths. That is why 0.09 is smaller than 0.1 despite 9 being bigger than 1: 0.09 has no tenths at all, and 0.1 has one.",
      "To add or subtract, put the points in a line — one number under the other with the points in the same column — fill any gaps with zeros, and add the columns exactly as you would whole numbers. 0.3 + 0.4 is three tenths plus four tenths: seven tenths, 0.7. The point stays in its column while you add; lining the points up is what makes each column mean tenths, hundredths or thousandths.",
      "Multiplying needs a different routine, because the columns no longer have to match. Multiply the digits as if the points were not there, then count the decimal places in BOTH factors and put that many back into the answer: 3 × 2 = 6, and 0.3 and 0.2 have one place each, so the answer needs two — 0.06. That count is not a trick; tenths times tenths really is hundredths, which is the same fact as 1/10 × 1/10 = 1/100.",
      "A decimal is one quantity written in another notation, so converting costs nothing: 0.45 = 45/100 = 45%. The same number can be a price, a length, a probability or a percentage, and none of those changes its size. What does change is the precision a written decimal claims — 2.4 said to one decimal place means \"between 2.35 and 2.45\" — which is why rounding is a decision about which column matters rather than a tidy-up.",
      "Multiplying or dividing by ten shifts the digits, not the quantity: 0.45 × 10 = 4.5 and 0.45 ÷ 10 = 0.045, with the point moving one place each time because every digit has moved one column. That is the one legitimate use of \"move the point\", and saying the operation out loud — \"divide by ten\" — keeps it attached to something true.",
      "Some divisions never reach a remainder of zero. 1 ÷ 3 gives 3 tenths and leaves 1, then the same 1 brings down a zero and gives another 3, forever: 0.333... . The ellipsis, or a dot over the 3, records a block that repeats without end, not a calculation that was left unfinished. 1/6 = 0.1666..., and 1/7 = 0.142857142857..., where the six-digit block 142857 cycles. Whether a fraction in simplest form terminates is decided by its denominator: a terminating decimal is a fraction over 10, 100, 1000, ..., and those denominators are built only from 2s and 5s. So 3/8 terminates (0.375), while 5/12 recurs (0.41666...) because 12 = 2² × 3 and no power of ten is divisible by 3.",
      "A repeating decimal can be turned back into a fraction by subtracting away its tail. For x = 0.272727..., multiply by 100 to move the point past one whole block: 100x = 27.272727... . Subtracting x removes the identical tails and leaves 99x = 27, so x = 27/99 = 3/11. If only part of the decimal repeats, shift by the length of the repeating section first: for 0.41666..., 100x = 41.666... and 10x = 4.1666..., so 90x = 37.5 and x = 5/12. The same argument shows 0.999... = 1: 10x = 9.999..., so 9x = 9. A decimal that repeats is still a rational number — going on forever does not mean having no fraction.",
    ],
    traps: [
      {
        move: "\"0.45 is bigger than 0.5, because 45 is bigger than 5.\"",
        why: "Comparing the digits as if the point were not there ignores the column each one is in. Give both numbers the same number of places — 0.50 against 0.45 — and the tenths decide: five tenths beat four tenths. A longer decimal is not a bigger amount; 0.09 is smaller than 0.1.",
      },
      {
        move: "\"0.3 × 0.2 = 0.6.\"",
        why: "That is 0.3 × 2 — the point moved one place when the two factors had two decimal places between them. 3 × 2 = 6, so two places back gives 0.06. The check that catches it: multiplying two numbers smaller than 1 must give an answer smaller than either of them, and 0.6 is bigger than 0.3.",
      },
      {
        move: "\"0.3 + 0.4 = 7, because 3 + 4 = 7.\"",
        why: "Dropping the points multiplied both numbers by ten, so the answer is ten times too big. Three tenths plus four tenths is seven tenths, 0.7. Write the numbers one under the other with the points in a column: the digits you are adding are then the ones in the same place value.",
      },
      {
        move: "\"0.999... is less than 1, because it starts with 0 and never gets there.\"",
        why: "The notation names one number, not a process that stops just short. Let x = 0.999...; then 10x = 9.999..., and subtracting gives 9x = 9, so x = 1. There is no number between them. The 0 before the point describes the first digit, not a value below 1.",
      },
      {
        move: "\"0.333... is only an approximation of 1/3.\"",
        why: "The ellipsis means the 3s continue without end, which is exactly 1/3. Dividing 1 by 3 leaves remainder 1 at every step, so the digit 3 repeats forever. Rounding to 0.33 would be an approximation, but the recurring decimal is exact.",
      },
    ],
    usedFor:
      "Percentages read decimals: 0.45 is 45%. Measurement to a stated precision, ratio and standard form read decimals too. Rounding an answer to one decimal place is a choice about the column. Recurring decimals decide whether a fraction can be written exactly as a terminating decimal. That matters in measurement and in algebra.",
    review: "unreviewed",
    // THE WORKED-ON-SCREEN ROUTE. This plan deliberately draws no static figure
    // because the figure vocabulary has no place-value table; a real video is
    // the honest alternative, linked rather than embedded.
    video: {
      url: "https://www.khanacademy.org/v/decimal-place-value",
      title: "Decimal place value",
      source: "Khan Academy",
      length: "4:00",
      language: "en",
      captions: "unknown",
      summary:
        "A short walkthrough of decimal place value. Watch how each column is named and how the decimal point fixes which column a digit occupies; the lesson below teaches the same columns without needing the video.",
    },
  },

  fractions: {
    conceptId: "fractions",
    objective: "Read a fraction as a number. Compare two fractions. Say why 1/8 is smaller than 1/4, although 8 is bigger.",
    intuition:
      "Two chocolate bars, identical. One is broken into four pieces, the other into eight, and you are handed one piece of each. The eight-piece bar gave you the SMALLER piece even though 8 is the bigger number — because the number underneath the fraction is not how much you get, it is how many pieces the bar was cut into. Every fraction question starts by asking which of those two things the number is doing.",
    idea: [
      "A fraction counts equal pieces of one whole. In 3/4 the bottom number, 4, says the whole was cut into four equal pieces; the top number, 3, says how many of them you have. Say it out loud that way — \"three pieces, each a quarter\" — and the notation stops being two numbers stacked up.",
      "The bottom number is a SIZE, not a quantity. Cutting a bar into more pieces makes each piece smaller, so a bigger denominator means a smaller slice: 1/8 < 1/4. This is the single most common wrong answer in the whole of fractions, and it is not carelessness — it is reading the denominator as an amount, which is exactly what the top number is for.",
      "Equivalent fractions say the same amount in different pieces. 1/2 = 2/4 = 3/6 because multiplying the top and the bottom by the same number doubles the count AND halves the slice size, so the amount of chocolate is unchanged. That is why you may scale a fraction up or down as long as you scale both parts: you are renaming the pieces, not changing the amount.",
      "To compare fractions with different bottoms, make the pieces the same size — a common denominator. 2/3 and 3/4 become 8/12 and 9/12, and now the tops can be compared directly. The other reliable method needs no arithmetic: compare each fraction with 1/2. A fraction whose top is less than half its bottom (3/8) is below 1/2, and one whose top is more than half its bottom (5/8) is above it, so 3/8 < 5/8 and you never had to compute anything.",
      "A fraction is ONE number, not a division you have not finished. 3/4 sits at a definite place on the number line, between 0 and 1, closer to 1 than to 0 — and once you can see it there, adding, comparing and scaling it are operations on a number rather than rules about two integers that happen to be written on top of each other.",
      "Decimals and percentages are the same idea in other notation: 3/4 = 0.75 = 75%. Nothing about the quantity changes when the notation does, and a learner who knows where 3/4 sits on the line already knows most of what the next two concepts teach.",
    ],
    traps: [
      {
        move: "\"1/8 is bigger than 1/4 because 8 is bigger than 4.\"",
        why: "The bottom number counts the pieces, so a bigger bottom means each piece is smaller. Cut the same bar into eight and every piece is half the size of the quarter you had before. Compare the slices, not the numbers.",
      },
      {
        move: "\"2/3 is bigger than 3/4 because 2 and 3 are bigger than 3 and 4 in the other one.\"",
        why: "Comparing tops alone only works when the bottoms match. Here the pieces are different sizes, so 2 of one size and 3 of another cannot be counted against each other until the sizes are made equal: 8/12 against 9/12.",
      },
      {
        move: "\"3/4 + 1/4 = 4/8.\"",
        why: "Adding the bottoms together changes the size of every piece in the answer, so the addition is no longer about the same wholes. Quarters and quarters are the same size, so the tops simply add: 3/4 + 1/4 = 1. (Different bottoms are next concept, and they need a common denominator first.)",
      },
      // FROM AN INSPECTED LESSON, NOT INVENTED: Oak's fractions video asks which is
      // larger, 1/5 or 3/5, and answers it with 1/5 of a long bar beside 3/5 of a
      // short one (07:00 in `oak-fractions-numbers-video`). The larger fraction has
      // the smaller piece unless the whole is the same, and this model cannot show
      // that because its whole is fixed at 1 — so the trap is taught in prose here
      // and recorded in the model's limitations rather than pretended away.
      {
        move: "\"3/5 is bigger than 1/5, so 3/5 of anything is bigger than 1/5 of anything.\"",
        why: "That holds only while both fractions are taken from the SAME whole. 3/5 of a short bar can be a shorter piece than 1/5 of a long one — cut two bars of different lengths and check. A fraction describes a share of a particular whole, so the first question is always what the whole is; a comparison that never names its whole is not yet a comparison.",
      },
    ],
    usedFor:
      "Percentages and decimals are fractions in another notation. Ratio compares two fractions. Probability is a fraction too: the chance of a six is 1/6. That is a fraction before it is ever a percentage.",
    review: "unreviewed",
    // THE SECOND ROUTE FOR A LEARNER THE FIRST ROUTE DID NOT REACH. Measured
    // need, not a hunch: `fractions` is a stage-0 concept and the first
    // prerequisite of the data-and-ratio work every science course leans on, so
    // a learner arriving here having failed it is common. The base route opens
    // with notation ("in 3/4 the bottom number, 4…"); a pupil who does not yet
    // believe the bottom is a SIZE cannot start there. This route builds the
    // picture first and does not write a fraction until paragraph three, then
    // proves the comparison rule by drawing before naming it.
    routes: [
      {
        when: "struggling",
        idea: [
          "Start with one bar of chocolate and no symbols at all. Break it into two equal pieces and you have two halves. Break a SECOND identical bar into four equal pieces and you have four quarters. Hold up one piece from each: the quarter is the smaller piece, even though 4 is the bigger number — because the number underneath a fraction counts how many pieces the bar was cut into, not how many you get.",
          "So when you meet 3/4, read the bottom first: the bar was cut into 4 equal pieces. Then read the top: you have 3 of them. Say the whole thing out loud as \"three quarters\" and check it against the picture — three pieces, each one a quarter of the bar. If the words and the picture ever disagree, the picture is right; the two numbers are a shorthand for it.",
          "Now compare 1/8 and 1/4 the slow way, by drawing. Draw two identical bars. Cut the first into 8 and shade 1 piece; cut the second into 4 and shade 1 piece. The shaded eighth is visibly the smaller piece, so 1/8 is less than 1/4. You have just proved the rule by looking at it, which is why you will not need to memorise which way round it goes.",
          "Only when that is comfortable, use the shortcut. To compare fractions with different bottoms, cut both bars into the same number of pieces and count: 2/3 and 3/4 both become twelfths, 8/12 and 9/12, so 3/4 is bigger by one twelfth. If the shortcut will not come in an exam, draw the bars instead — slower, and always right.",
        ],
      },
    ],
    // THE LINE, NOT THE BAR. The research on this concept found that part-whole
    // shading did not predict fewer whole-number ordering errors once number-line
    // estimation was controlled (lib/learning-research.ts), so the authored plan
    // names the model that teaches a position. The bar is still inside it.
    interactive: "fraction-line-model",
    // THE PICTURE THE IDEA NEEDS. "A bigger bottom means smaller pieces" is a
    // claim about SHAPE — the same circle, cut more ways — so the drawing shows
    // three quarters of one whole and the caption says what to notice: four of
    // these slices fill it.
    figure: {
      spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
      caption:
        "Three quarters of one whole. The circle is the 1. The shaded part is three of its four equal slices. A quarter is one slice. Three of them make 3/4. Four of them would fill the circle.",
    },
  },

  // ── THE LINK BETWEEN THE TWO, AND THE MOST-HIT BELIEF IN THE BANK ────────
  //
  // `denom-add` is the misconception this concept exists for, and until now it
  // had a name, a pattern, a coaching paragraph and NO REPAIR — a learner who
  // added the bottoms was told what they had done and given nowhere to go. The
  // concept sits between `fractions` (what a fraction IS) and `percentages`
  // (what a proportion OF something is), so the pathway now runs front to back
  // without a hole in the middle.
  "fraction-ops": {
    conceptId: "fraction-ops",
    objective:
      "Add and subtract two fractions whose bottoms differ, by making the pieces the same size first — and say why the bottoms are never added.",
    intuition:
      "Two people both eat some pizza. One eats half of a pizza, the other eats a third of a pizza the same size. Together they have not eaten two fifths of anything: a half and a third are counts of DIFFERENT-SIZED pieces, and until both are counted in the same size, there is no number to add. That is the whole method, and the only reason a common denominator appears at all — it is the unit you agree to count in.",
    idea: [
      "The bottom number names the size of the piece being counted. 3/4 is \"three quarters\"; 2/3 is \"two thirds\". Adding them is asking for a count of pieces you have not yet chosen a size for, which is why the rule that follows is about converting and not about arithmetic.",
      "Any two fractions can be counted in the same size of piece, because multiplying the top and the bottom of a fraction by the same number renames the pieces without changing the amount: 1/2 = 3/6 = 50/100. The smallest shared size is convenient, not compulsory — the product of the two bottoms always works, and is what to do when the smallest is not obvious. For 2/3 and 5/6 the shared size is sixths: 2/3 = 4/6.",
      "Once the pieces match, the addition is the tops: 4/6 + 5/6 = 9/6. Nine sixths, which simplifies to 3/2, or 1 1/2. The bottom is not part of the addition because it is not a quantity — it is the name of the piece, and adding names is how 2/3 + 5/6 becomes 7/9, an answer smaller than 5/6, one of the numbers being added.",
      "That size check is what makes the wrong answer visible instead of plausible. Adding two positive fractions must give MORE than either one: 1/3 + 1/4 is more than 1/3, so 2/7 cannot be right — 2/7 is smaller than 1/3. Before writing an answer down, ask whether it is the right sort of size; it catches the denominator slip without any arithmetic at all.",
      "Subtraction uses the same method, and the same check in reverse: 3/4 − 2/3 = 9/12 − 8/12 = 1/12, which is less than 3/4 and more than nothing. A difference bigger than the number you started with is a sign that the pieces were never made the same size.",
      "Mixed numbers are added in two parts — the wholes, then the fractions — and the fraction part still needs a common denominator: 2 1/2 + 1 1/3 = 3 + (3/6 + 2/6) = 3 5/6. The answer is then simplified if it can be, and only at the end: 9/6 was 3/2 all along, and simplifying mid-calculation is how a learner loses a factor they needed.",
    ],
    traps: [
      {
        move: "\"2/3 + 5/6 = 7/9 — add the tops, add the bottoms.\"",
        why: "Adding the bottoms changes the size of the piece in the answer, so the sum is no longer about the same whole. The size check settles it without argument: 7/9 is smaller than 5/6, and adding 2/3 to 5/6 cannot make it smaller. Convert to sixths first: 4/6 + 5/6 = 9/6.",
      },
      {
        move: "\"2/3 + 5/6 = 7/6 — keep the bigger bottom and add the tops.\"",
        why: "Sixths is the right unit, but 2/3 was never converted into it: two thirds is four sixths, not two sixths. Keeping the denominator without rescaling the fraction quietly adds a smaller number than the question asked for. Nine sixths is the answer, and it is 1 1/2 rather than 1 1/6.",
      },
      {
        move: "\"2 1/2 + 1 1/3 = 3 2/5 — add the wholes, then the fractions.\"",
        why: "The whole parts may be added directly, but the fraction parts are counted in halves and thirds, so they need a shared size first: 3/6 + 2/6 = 5/6, giving 3 5/6. The 2/5 comes from adding halves to thirds as if the bottoms were quantities — the same slip as 1/2 + 1/3 = 2/5.",
      },
    ],
    usedFor:
      "Percentages use it. A percentage is a fraction with 100 on the bottom. Ratio and proportion use it. So does probability, when you add along a tree's branches. Algebra uses it too. You solve x/2 + x/3 with exactly this shared-denominator move, with letters in place of numbers.",
    review: "unreviewed",
    // THE PICTURE STATES THE MOVE THE METHOD ASKS FOR. A shaded sector says "this
    // much"; the same shading with the circle cut into six says "four of six",
    // which is the fact a learner has to see before 5/6 can be added to it. The
    // sector is 240° of 360° = four of six slices, so the picture, the label and
    // the caption are one claim (and `npm run verify` drives that arithmetic).
    figure: {
      spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
      caption:
        "Two thirds, cut into sixths: the same shaded amount is four of the six equal slices, because cutting each third in half doubles the count and halves the size. So 2/3 = 4/6 — and now 5/6 can be added to it directly, because both are counted in sixths.",
    },
  },

  "factors-primes": {
    conceptId: "factors-primes",
    objective:
      "Decide whether a number is a factor or a multiple. Write a whole number as a product of primes. Use both prime factorisations to find the HCF and LCM.",
    intuition:
      "A tiler has 36 identical square tiles and arranges them as a rectangle with no gaps. She can make 1 row of 36, 2 rows of 18, 3 rows of 12, 4 rows of 9, or 6 rows of 6. Nothing about the tiles changed; each arrangement is a factor pair. Turn the same multiplication around and 36 is a multiple of 6 — the two words describe the two directions of one fact.",
    idea: [
      "A factor of a number divides it exactly, leaving no remainder. The factors of 36 are 1, 2, 3, 4, 6, 9, 12, 18 and 36. They come in pairs because a multiplication fact and a division fact say the same thing: 4 × 9 = 36, so 4 and 9 are both factors. The pair 6 × 6 appears once because the two factors are the same. A multiple of 6 is made by multiplying 6 by a whole number: 6, 12, 18, 24, 30, and so on. 36 is a multiple of 6; 6 is a factor of 36. The relationship has a direction, and swapping the words changes the truth.",
      "A prime number has exactly two different factors: 1 and itself. 2, 3, 5, 7, 11 and 13 are prime. 1 is not prime because it has only one factor, not two. 4 is not prime because 2 × 2 = 4 gives it a third factor. 2 is the only even prime, since every larger even number is divisible by 2. These are not labels to memorise: they are consequences of how many exact divisions a number allows.",
      "Prime factorisation breaks a number into factors until every factor is prime. For 36, split into 4 × 9, then 4 into 2 × 2 and 9 into 3 × 3, giving 2 × 2 × 3 × 3. A different first split, 6 × 6, ends at the same four primes because 6 = 2 × 3. The order changes; the set of primes does not. Index notation counts repeats: 2 × 2 × 3 × 3 = 2² × 3². A factorisation is finished only when no composite factor is left, so 2 × 2 × 9 is not finished.",
      "The uniqueness of prime factorisation is the reason the method is reliable, not a separate fact to chant. If the same number had two genuinely different prime products, dividing out the primes they share would leave two different products of primes with no common factor — impossible, because a prime cannot be built by multiplying other primes. That is why every factor tree for 36 ends at two 2s and two 3s, whatever the first split.",
      "The HCF is the largest number dividing both numbers. Write both as prime products and take the shared primes at the LOWER power: 24 = 2³ × 3 and 36 = 2² × 3², so HCF = 2² × 3 = 12. The LCM is the smallest number both divide into. It needs every prime present at its HIGHEST power: 2³ × 3² = 72. The product 24 × 36 = 864 is also a common multiple, but it counts the shared primes twice and is not the lowest. For two numbers, HCF × LCM = the product of the numbers, which is a useful check.",
      "A context tells you which one is wanted. Identical groups or boxes use the HCF: the group size must divide both quantities, and 'greatest' asks for the highest such divisor. Repeated events that next coincide use the LCM: the waiting time must be a multiple of both intervals, and 'next' asks for the lowest such multiple. In both cases check the answer against the definition. An HCF must divide both originals and cannot exceed either; an LCM must be at least as large as both and both must divide it.",
    ],
    traps: [
      {
        move: "\"1 is prime because only 1 divides it.\"",
        why: "A prime needs exactly two DIFFERENT factors, 1 and the number itself. For 1 those are the same factor, so it has one factor, not two. Counting 1 as prime also destroys uniqueness: 36 could be 2² × 3² or 1 × 2² × 3² or 1 × 1 × 2² × 3², and there would be no single prime factorisation. The primes start at 2.",
      },
      {
        move: "\"9 is a multiple of 36 because 36 is bigger.\"",
        why: "A multiple of 36 is 36 times a whole number, so it is at least 36: 36, 72, 108, and so on. 9 is a FACTOR of 36, because 9 × 4 = 36. The direction matters: 9 divides 36, so 9 is the factor and 36 is the multiple of 9 — not the other way round.",
      },
      {
        move: "\"The HCF of 24 and 36 is 6 because 6 is a common factor.\"",
        why: "6 does divide both, but the question asks for the HIGHEST common factor. 12 also divides both (24 ÷ 12 = 2, 36 ÷ 12 = 3), and 12 > 6, so 6 cannot be the highest. Stopping at the first common factor is a search that has not finished. The prime-factor method gives 2² × 3 = 12 and makes the highest power explicit.",
      },
      {
        move: "\"The LCM of 24 and 36 is 24 × 36 = 864.\"",
        why: "864 is a common multiple, since both numbers divide it, but it is not the LOWEST. The product counts the shared primes twice. Taking each prime at its highest power gives 2³ × 3² = 72, and 72 ÷ 24 = 3 and 72 ÷ 36 = 2. The product is an upper bound, not the answer to 'lowest'.",
      },
    ],
    usedFor:
      "Simplifying fractions uses the highest common factor of the numerator and the denominator. Adding fractions uses the lowest common multiple of the denominators. Ratio uses it. Probability uses it. So does algebra with whole-number factors. Every later factorising skill depends on seeing a number as a product of primes.",
    review: "unreviewed",
    provenance: "pilot",
    terms: [
      { term: "factor", meaning: "A whole number that divides another exactly, with no remainder." },
      { term: "multiple", meaning: "The result of multiplying a number by a whole number." },
      { term: "prime", meaning: "A whole number greater than 1 with exactly two different factors: 1 and itself." },
      { term: "HCF", meaning: "Highest common factor: the largest number that divides two or more numbers exactly." },
      { term: "LCM", meaning: "Lowest common multiple: the smallest number that two or more numbers divide into exactly." },
      { term: "prime factorisation", meaning: "A number written as a product in which every factor is prime." },
    ],
    recap: [
      "A factor divides; a multiple is made by multiplying. The direction is the difference.",
      "A prime has exactly two different factors, and 1 is not prime.",
      "The HCF takes shared primes at lower powers; the LCM takes every prime at its highest power.",
    ],
  },

  percentages: {
    conceptId: "percentages",
    objective: "Find a percentage of an amount. Work out a percentage change. Explain why a 20% rise then a 20% fall changes the amount.",
    intuition:
      "A shop raises a £100 jacket by 20%, and the price tag now reads £120. A month later it takes 20% off — and the tag reads £96, not £100. Nobody made a mistake and nothing was hidden: the second 20% was taken off a bigger number, because the first one had already changed what \"the price\" is. Percentages always act on whatever the amount is NOW, and almost every percentage error is a question about which amount that is.",
    idea: [
      "Per cent means \"per hundred\", so a percentage is a fraction with 100 on the bottom. 45% = 45/100 = 0.45, and 7% = 0.07. Writing the percentage as a decimal is not a shortcut, it is the definition: it is the number you can multiply by.",
      "\"Of\" is multiplication. 15% of 60 is 0.15 × 60 = 9. Two reliable ways to get there: build 10% by dividing by 10 (6), then take half of that for 5% (3) and add them for 15% (9); or multiply by the decimal in one step. The first is what people do in a shop without a calculator, and the second is what generalises.",
      "Percentage CHANGE always divides by the ORIGINAL amount. If a price goes from 80 to 92, the change is 12 and the original is 80, so the change is 12/80 = 15%. Dividing by the new amount would give 12/92 ≈ 13% — a number that is not the change at all, because the change was measured against what you started with.",
      "One multiplication can do a whole percentage change, and this is the tool that makes the jacket obvious. A 20% rise multiplies by 1.2; a 20% fall multiplies by 0.8. Doing both is ×1.2 then ×0.8 = ×0.96 — a 4% LOSS, because 0.96 is less than 1. The two percentages do not cancel: the second multiplies a bigger base, which is why the fall takes more money than the rise added.",
      "Reversing a percentage change is division, not subtraction. If £96 is the price AFTER a 20% rise, the original is 96 ÷ 1.2 = £80. Subtracting 20% of £96 gives £76.80 and is wrong, because the 20% was taken of the original — the very number the question is asking for.",
      "Percentages of different wholes cannot be compared directly. 30% of a small class and 20% of a large one can be the same number of learners, so a percentage on its own says how much of a whole, never how many. Say what the whole is before you compare two percentages — that is the same discipline the percentage-change rule enforces, applied to two quantities at once.",
    ],
    traps: [
      {
        move: "\"A 20% rise then a 20% fall returns to the starting price.\"",
        why: "The second percentage acts on the raised price, so 20% of it is a bigger amount of money than the first 20% added. In multipliers: 1.2 × 0.8 = 0.96, a 4% net loss — and the gap grows with the percentage, which is why 50% up then 50% down loses a quarter.",
      },
      {
        move: "\"The original price is the new price minus the percentage.\"",
        why: "The percentage was taken of the ORIGINAL, so removing it from the NEW price removes the wrong amount. £96 after a 20% rise came from £80, and 96 ÷ 1.2 = 80; 96 − 19.2 = 76.80 is not an original, it is a number produced by taking 20% of the wrong base.",
      },
      {
        move: "\"The change is 12 out of 92, so it went up by about 13%.\"",
        why: "The change is measured against the amount before it happened, which was 80: 12/80 = 15%. Dividing by the new value understates every increase and overstates every decrease, and the error is largest exactly where percentages matter most — big changes.",
      },
    ],
    usedFor:
      "Interest and depreciation use percentages. So does every statistic in a news report. So do concentration in chemistry and efficiency in physics. So does the ratio and proportion work that comes next.",
    review: "unreviewed",
    video: {
      url: "https://www.khanacademy.org/math/pre-algebra/xb4832e56:percentages/xb4832e56:equivalent-representations-of-percent-problems/v/taking-a-percentage-example",
      title: "Percent of a whole number",
      source: "Khan Academy",
      length: "2:07",
      language: "en",
      captions: "unknown",
      summary:
        "A worked example of finding a percentage of a whole number. Watch how the percentage becomes a decimal before it multiplies; the lesson below applies the same move to a percentage change, where the base matters.",
    },
    // NO FIGURE, and that is a decision rather than an omission. Every kind the
    // figure union declares draws ONE scale — an area model, a pie, an axis. The
    // belief this lesson exists to break is that there are TWO bases, and a
    // drawing of one whole cannot show a base changing. A picture here would be
    // decoration beside the one claim it cannot make.
  },

  negatives: {
    conceptId: "negatives",
    objective:
      "Read, compare and calculate with numbers below zero. Include negative fractions, and know which way the answer goes.",
    intuition:
      "An underground car park already uses this idea. You are parked on level −2 and you drive up four floors. You do not arrive at 5: you arrive at 3, because you started below street level and passing zero changes nothing about the counting. Every rule about negatives is that one picture — a number line where zero is not a wall you stop at, but a line you can walk straight past.",
    idea: [
      "A negative number is an amount below zero. −4 sits the same distance from zero as 4 does, on the other side, which is why the sign is the only thing separating them: the distance of −4 from zero is 4, exactly as it is for 4. The sign says direction, not size.",
      "Adding and subtracting are moves along the line. Adding a negative moves left: 6 + (−4) = 2. Subtracting a negative needs a second look, because it takes away a leftward move, which leaves you further right: 5 − (−3) = 5 + 3 = 8. You do not have to memorise that. 5 − (−3) asks \"what number added to −3 gives 5?\", and only 8 does.",
      "Multiplying is repeated addition, so signs follow the moves. (−3) × 4 is four jumps of three to the left: −12. (−3) × (−4) reverses direction twice — taking away four debts of 3 leaves you 12 better off — so the answer is positive. One negative gives a negative answer; two negatives give a positive one.",
      "Comparing catches people out because the line runs the other way from the numbers: −2 is greater than −5, even though 5 is greater than 2. Rightwards is larger. That single fact is also why an inequality flips sign the moment you multiply or divide by a negative.",
      "A fraction can sit below zero on the same line. −2/3 is two thirds of a step to the left, and −3/4 is three quarters of a step to the left. Write both over 12: −8/12 and −9/12. Since −9/12 is further left, −3/4 is smaller. The negative sign changes the side of zero, not the way fractions are compared.",
      "The four operations keep the same sign rules. Find a common denominator before adding or subtracting: −2/3 + 1/4 = −8/12 + 3/12 = −5/12. For multiplication and division, decide the sign first and then work with the sizes: −3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8. Dividing by a fraction multiplies by its reciprocal, and one negative value makes the quotient negative.",
    ],
    traps: [
      {
        move: "Turning 5 − (−3) into 5 − 3 = 2.",
        why: "The minus in front acts on a value that is already negative; it does not cancel the subtraction. On the line, subtracting a leftward move of three has to take you further right, and 5 + 3 = 8 is the only value for which 8 + (−3) comes back to 5.",
      },
      {
        move: "Saying −8 is bigger than −3 because 8 is bigger than 3.",
        why: "Distance from zero is not size. −3 sits three steps to the RIGHT of −8, and rightwards is larger, so −3 > −8. Learners who reorder numbers this way later read inequalities backwards, which is why this one is worth fixing now.",
      },
      {
        move: "Working out (−2) × (−3) as −6.",
        why: "Both signs reverse the direction, so the result points back to the positive side. Test it against the rule you already trust: (−2) × 3 = −6, so (−2) × (−3) must be the opposite of that, which is 6.",
      },
      {
        move: "Working out −2/3 + 1/4 as −1/7 by adding the tops and the bottoms.",
        why: "Thirds and quarters are different-sized pieces, so their numerators cannot be added directly. Rewrite both over 12 first: −8/12 + 3/12 = −5/12. Adding the denominators invents a unit that neither fraction uses.",
      },
      {
        move: "Changing −3/4 ÷ 2/5 into −3/4 × 2/5.",
        why: "Dividing by two fifths asks how many two-fifths fit, so the second fraction is inverted: −3/4 × 5/2 = −15/8. Multiplying by 2/5 instead would make the result smaller and would reverse the operation.",
      },
    ],
    usedFor:
      "Coordinates, gradients and inequalities stand on this. A point below the axis. A line falling to the right. Any inequality you multiply by −1. Negative fractions carry the same reading into ratio, probability and algebraic fractions.",
    review: "unreviewed",
    // THE ADVANCED ROUTE. A learner whose evidence shows mastery of the moves is
    // handed the same picture as an ALGEBRA (numbers are positions, operations are
    // transformations) and the two results the default route can only assert:
    // why two reflections cancel, and where the inequality flip comes from. It
    // replaces the base paragraphs rather than adding to them, so nothing is
    // read twice.
    routes: [
      {
        when: "advanced",
        idea: [
          "Treat every number as a POSITION on the line and every operation as a transformation, and the sign rules stop being rules to remember. Adding a number slides the whole line; multiplying by −1 reflects it through zero; subtracting b is adding the reflection of b. That is the whole algebra, and 5 − (−3) = 8 is one sentence in it: reflect −3 to 3, then slide right by 3.",
          "This framing answers what the default route can only assert. Why is (−2) × (−3) positive? Multiplication by a negative is a reflection through zero, and reflecting twice returns you to where you began — two half-turns make a full turn. The product of two negatives is positive because the two reversals cancel, not because \"two minuses make a plus\" is something to chant.",
          "Two results worth deriving now, because both are used later. Distance between two numbers is |a − b|, so the distance from −4 to 3 is 7, and the midpoint is their mean, (−4 + 3)/2 = −0.5 — check on the line that −0.5 is equally far from −4 and from 3. Then the inequality flip follows from the same picture: multiplying by −1 MIRRORS the line, so every point that was to the left is now to the right, and a \"less than\" becomes a \"greater than\" because the order reversed, not because of a separate rule.",
          "Fractions are positions on the same line, so none of this depends on the values being whole numbers. −2/3 is the point two thirds of the way from 0 to −1, and −3/4 is three quarters of the way; a common denominator turns both into counts of the same-sized step, which is why −9/12 is further left than −8/12. The sign rules are transformations, not integer rules: multiplying two negative fractions reflects twice, so the product is positive, and dividing by 2/5 multiplies by 5/2 whether the values are fractions or integers.",
        ],
      },
    ],
    // THE PICTURE IS THE RULE. 5 − (−3) is the one move in this concept that a
    // learner reliably gets backwards, and it is backwards because they picture
    // it as "take away", which travels left. Drawn, the journey travels right
    // and the sentence in the plan describes what the picture already shows.
    figure: {
      spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
      caption:
        "Start at 5. Taking away −3 is removing a leftward move, so the journey goes RIGHT to 8 — the arrow does not turn round because the sign does.",
    },
  },

  // ── THE TWO IDEAS EVERY LATER NUMBER TOPIC ASSUMES ────────────────────────
  // These were supplemental: a genome paragraph plus a lens. That is enough to
  // remind someone and not enough to teach someone who has never met the idea,
  // which is who the catch-up path sends here. Written to the pilot format:
  // objective, intuition before terminology, several idea paragraphs in the
  // order they must land, traps that say WHY the wrong move fails.
  "place-value": {
    conceptId: "place-value",
    objective:
      "Read and write any number by what each digit is worth. Explain what multiplying or dividing by ten does to it.",
    intuition:
      "A bus goes past with the number 45 on the front. A price tag reads £45. The digits are the same, but each digit's value comes from its column, not from its shape: move the 4 one place to the left and it is worth ten times as much. That is why 405 and 45 are not the same amount of anything.",
    idea: [
      "Every column is ten times the column on its right. So 452 is not \"four, five, two\": it is 4 hundreds + 5 tens + 2 ones = 400 + 50 + 2. The digit 4 is worth 400 here, 40 in 45, and 4 in 4 — the same symbol, three different amounts.",
      "Zero is a placeholder, not decoration. 405 has no tens, and the zero is what holds the hundreds column in its place. Drop it and you have written 45, a different number. This is also why you cannot \"cancel\" a zero off the end of a number unless you are dividing by ten.",
      "Multiplying by 10 moves every digit one column LEFT, because each digit becomes ten times bigger: 35 × 10 = 350. Dividing by 10 moves them right, which is why 350 ÷ 10 = 35. The decimal point never moves — the digits do, and the point stays where it is to mark the ones column.",
      "Decimals continue the same pattern to the right. The column after the point is tenths, then hundredths: 0.1 is one tenth, 0.45 is four tenths and five hundredths. Nothing new starts at the point; the tens pattern simply keeps halving in the other direction.",
      "Comparing numbers means comparing the leftmost column where they differ, not counting digits. 0.45 and 0.5 look like 45 against 5, but line up the columns: 0.45 is 45 hundredths and 0.5 is 50 hundredths, so 0.5 is larger. The same rule settles 4,099 against 4,100.",
      "This is the machinery under every written method you will meet. Column addition lines up the columns so ones meet ones; long multiplication splits a number into its place-value parts; standard form writes a number as a digit string times a power of ten. A learner who cannot say what a digit is worth cannot check any of them.",
    ],
    traps: [
      {
        move: "Saying the 4 in 452 is worth 4.",
        why: "The value comes from the column, not the symbol. That 4 sits in the hundreds column, so it contributes 400; the number would be 52 without it. Ask \"which column is it in?\" before \"what is the digit?\".",
      },
      {
        move: "Deciding 0.45 is bigger than 0.5 because 45 is bigger than 5.",
        why: "They are not in the same column. 0.45 is 45 hundredths and 0.5 is 5 tenths, which is 50 hundredths — so 0.5 is bigger. Compare by place, and pad with zeros if it helps: 0.45 against 0.50.",
      },
      {
        move: "Multiplying by 10 by writing a zero on the end.",
        why: "That happens to work for whole numbers and quietly fails for decimals: 3.5 × 10 is 35, not 3.50. The digits move one column left; writing a zero does not move anything, it just adds a placeholder.",
      },
    ],
    terms: [
      { term: "digit", meaning: "One of the ten symbols 0–9. On its own it has no value; its column gives it one." },
      { term: "place value", meaning: "What a digit is worth because of the column it sits in — 4 means 400 in 452." },
      { term: "placeholder", meaning: "A zero that keeps the other digits in their columns, as in 405." },
    ],
    recap: [
      "Each column is ten times the one on its right, so 452 = 400 + 50 + 2.",
      "Zero holds a column open; 405 is not 45.",
      "Multiplying by 10 moves the digits one column left; the decimal point stays put.",
    ],
    usedFor:
      "Column addition and subtraction read the columns this way. So do long multiplication and division. So do decimals, rounding and standard form.",
    review: "unreviewed",
    video: {
      url: "https://www.youtube.com/watch?v=wx2gI8iwMCA",
      title: "Introduction to place value",
      source: "Khan Academy",
      language: "en",
      captions: "unknown",
      summary:
        "An introduction to place value. Watch how a digit's value comes from its column rather than from the digit alone; the lesson below uses the same columns for whole numbers and decimals.",
    },
  },

  "multiplication": {
    conceptId: "multiplication",
    objective:
      "Multiply any two whole numbers without a calculator, and explain why the column method works rather than just following it.",
    intuition:
      "A hall has 4 rows of 3 chairs. You do not count twelve chairs one at a time; you see four equal groups and know the total. That is what multiplication is — repeated addition of equal groups — and 4 × 3 and 3 × 4 give the same twelve because a 4-by-3 rectangle is the same rectangle turned on its side.",
    idea: [
      "4 × 3 means four groups of three: 3 + 3 + 3 + 3 = 12. The two numbers have names that matter later — factors — and the answer is the product. Multiplication is commutative (4 × 3 = 3 × 4) and associative ((2 × 3) × 4 = 2 × (3 × 4)), which is what lets you regroup a hard product into two easy ones.",
      "Split a number by its place value and the hard product becomes two easy ones: 23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92. This is not a trick; it is the distributive law, and it is the reason every written method looks the way it does.",
      "The column method is that split written down. For 23 × 14 you multiply by the 4 ones first (92), then by the 1 ten — which gives 23 tens, not 23 ones — and add: 230 + 92 = 322. The shifted second row is the tens row, which is why the zero appears at its end.",
      "Times tables are retrieval, not the idea. Knowing 6 × 7 by heart frees working memory, but if it slips, derive it: 6 × 7 = 6 × 5 + 6 × 2 = 30 + 12 = 42. A learner with two anchor facts and the distributive law can rebuild the rest.",
      "Always estimate before and after. 23 × 14 is about 20 × 14 = 280, so 322 is plausible and 115 is not. Estimation is not a second method; it is the check that catches a missing shifted row.",
    ],
    traps: [
      {
        move: "Writing 23 × 4 = 812 by putting 8 and 12 side by side.",
        why: "12 ones is one ten and two ones, so the ten has to be carried into the tens column: 80 + 12 = 92. Writing the digits in sequence treats a two-digit column result as if it were two separate columns.",
      },
      {
        move: "Forgetting the shift when multiplying by the tens digit.",
        why: "The 1 in 14 is one ten, so 23 × 1 gives 23 TENS — 230, not 23. Adding 23 + 92 = 115 instead of 322 is the classic missing-zero error, and estimating first catches it immediately.",
      },
      {
        move: "Multiplying a decimal by 10 by appending a zero.",
        why: "0.4 × 10 is 4, not 0.40. The digits move one column left; appending a zero leaves the value unchanged. (Place value is the idea doing the work here.)",
      },
      {
        move: "Treating multiplication as addition when the numbers are small.",
        why: "3 × 4 is 12, while 3 + 4 is 7. The sign tells you which structure you have: equal groups means multiply, combining unequal amounts means add.",
      },
    ],
    terms: [
      { term: "factor", meaning: "One of the numbers being multiplied; in 23 × 4, both 23 and 4 are factors." },
      { term: "product", meaning: "The result of a multiplication." },
      { term: "partition", meaning: "Splitting a number into place-value parts, as 23 becomes 20 + 3." },
    ],
    recap: [
      "Multiplication is repeated addition of equal groups, and 4 × 3 = 3 × 4.",
      "Partition by place value: 23 × 4 = 80 + 12 = 92.",
      "The second row of a long multiplication is TENS, so it is shifted; estimate to check.",
    ],
    usedFor:
      "Division and fractions use it. So do ratio and proportion, and area. So does algebra, where 3x means 3 times x. So does every formula that multiplies a rate by a time.",
    review: "unreviewed",
    // THE ARRAY IS THE IDEA. Four rows of three is the picture the intuition
    // opens with, and the same rectangle on its side is why 4 × 3 = 3 × 4 — a
    // fact the prose asserts and this drawing shows. The column method has its
    // own worked example and is not what a rectangle can teach.
    figure: {
      spec: {
        kind: "rectangle",
        widthParts: [{ units: 3, label: "3" }],
        heightParts: [{ units: 4, label: "4" }],
        emphasis: ["12"],
      },
      caption:
        "Four rows of three chairs, drawn as a rectangle. Its area is 3 × 4 = 12, and turning the same rectangle on its side gives 4 × 3 — the same twelve chairs, which is why the order of the factors does not change the product.",
    },
  },

  "order-ops": {
    conceptId: "order-ops",
    objective: "Evaluate any arithmetic expression the way the rest of the world does, and explain why that order is the one.",
    intuition:
      "3 + 4 × 2 is 11, not 14 — and the reason is not that 11 is the more pleasing answer. Multiplication is repeated addition, so 4 × 2 is a single quantity: eight. The expression reads \"three, plus the object eight\". It never says \"three plus four, and then double it\".",
    idea: [
      "Brackets are a request to act early. They do not change the rules; they say \"work this out first\": 3 × (4 + 2) = 18, where 3 × 4 + 2 = 14.",
      "Indices come next because a power is already a finished multiplication: 3² means 3 × 3. So 2 + 3² is 2 + 9 = 11, and someone who reads it left to right gets 25 from squaring (2 + 3).",
      "Multiplication and division have the SAME rank, as do addition and subtraction. Equal ranks are worked left to right: 12 ÷ 4 × 3 = 9, because 12 ÷ 4 = 3 and 3 × 3 = 9. Reading it right to left gives 1, which is a different sum.",
      "The order is a shared convention, not a law of mathematics — without it, one written expression would have several values and nobody could check anybody's work. It is also what makes formulae predictable later: in 3x² with x = 4, the power belongs to x, so the value is 3 × 16 = 48.",
    ],
    traps: [
      {
        move: "Working straight through from left to right.",
        why: "That gives 14 for 3 + 4 × 2. The 4 × 2 is one quantity — eight — and quantities are finished before they are joined to anything.",
      },
      {
        move: "Doing multiplication before division because M comes first in BIDMAS.",
        why: "They share a rank, so 12 ÷ 4 × 3 is 9. Taking the multiplication first makes 12 ÷ 12 = 1. The letters are a memory aid, not three separate ranks.",
      },
      {
        move: "Reading −3² as 9.",
        why: "The power binds to 3 alone and the minus is applied afterwards: −(3²) = −9. If the negative is meant to be squared, it has to be bracketed as (−3)², which is why that bracket gets written.",
      },
    ],
    usedFor:
      "Every formula you meet later uses this order. That includes substituting into 3x² + 2. It includes evaluating a physics equation. It includes simplifying an expression. Letters replace the numbers, and the order stays the same.",
    review: "unreviewed",
    video: {
      url: "https://www.youtube.com/watch?v=eoYThjIAhOc",
      title: "Order of operations introduction",
      source: "Khan Academy",
      length: "4:33",
      language: "en",
      captions: "unknown",
      summary:
        "A worked introduction to the order of operations. Watch how brackets and powers are handled before multiplication and addition; the lesson below uses the same order on expressions with letters.",
    },
  },

  "algebra-expressions": {
    conceptId: "algebra-expressions",
    objective: "Write an expression for a situation. Simplify it by collecting like terms. Evaluate it for a given value.",
    intuition:
      "A letter is a label on a box you have not opened. \"3x + 2\" says: three boxes of the same size, and two loose counters. You can merge boxes with boxes — 2x + 3x is five boxes — but a box cannot be added to a counter, which is exactly why 3x + 2y stays as it is.",
    idea: [
      "A term is built from a coefficient and a letter part: in 5x the 5 multiplies the x. 5x means x + x + x + x + x. It does not mean 5 followed by x, and it does not mean 5 + x.",
      "Like terms have exactly the same letter part. 3x + 2x = 5x, and 7x − 4x = 3x. 3x + 2x² does not simplify: x and x² are different sizes of thing, a box and a square of boxes, so their counts cannot be added.",
      "Multiplying is not adding. 3x × 2x = 6x², because the coefficients multiply (3 × 2) and the letter parts multiply as well (x × x = x²). The commonest error in this topic is doing the multiplying rule on an adding question.",
      "Substituting means replacing the letter with a number, and a negative value goes in BRACKETS so the sign travels with it: x = −2 in 3x + 2 gives 3(−2) + 2 = −6 + 2 = −4.",
      "Expanding reverses the brackets: 3(x + 4) = 3x + 12, because the whole bracket is one quantity being tripled, so every term inside is tripled. Missing the second term is what leaves 3x + 4.",
    ],
    traps: [
      {
        move: "3x + 2y = 5xy.",
        why: "Adding counts how many of one thing you have; x and y are different things, so their counts cannot merge. 5xy is a product — five times x times y — which is a different quantity altogether, and you can see it: with x = y = 2, the left side is 10 and 5xy is 20.",
      },
      {
        move: "3 + 2x = 5x.",
        why: "The 3 is a number and the 2x is a count of boxes; joining them invents a box that was never there. Substitute to check: with x = 3, 3 + 2x = 9 while 5x = 15.",
      },
      {
        move: "Reading 2x² as (2x)².",
        why: "The power belongs to x alone. With x = 3, 2x² = 2 × 9 = 18, while (2x)² = 36. Whenever the coefficient is meant to be squared too, the bracket has to be written.",
      },
    ],
    usedFor:
      "Solving equations uses this. So do expanding and factorising. So does every formula in science. Read 3x + 2 as one quantity, and the rest of algebra uses the same language.",
    review: "unreviewed",
    // THE AREA MODEL OF EXPANSION. "Every term inside is multiplied" is a rule a
    // learner can recite and still not apply; a rectangle whose corner cell is
    // 12 is the same statement as a count. The `x` band is one unit wide so the
    // 4-band is visibly four times it.
    figure: {
      spec: {
        kind: "rectangle",
        widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
        heightParts: [{ units: 3, label: "3" }],
      },
      caption:
        "3(x + 4) as an area: three rows, each holding an x and a 4. The cells read 3x and 12 — the 12 is the term left out when someone writes 3x + 4.",
    },
  },

  coordinates: {
    conceptId: "coordinates",
    objective: "Plot and read points on a grid, and read an equation as the shape it draws.",
    intuition:
      "A map reference works like this: go along the corridor, then up the stairs. Coordinates always give the horizontal move first. (3, 2) and (2, 3) are two different places, which is why the order is not a detail you can shrug at.",
    idea: [
      "The axes cross at the origin (0, 0). x counts to the right, with negatives to the left; y counts upwards, with negatives downwards. The grid is four regions — the quadrants — and each is defined by the signs of its points.",
      "A point is written (x, y) — along, then up. So (3, −2) is three right and two down, which puts it in the bottom-right quadrant. (−3, 2) is a different point on the other side.",
      "An equation is a rule for which points belong. y = 2x + 1 says: pick an x, double it, add one, and that is the y. Choosing x = 0, 1, 2 gives (0, 1), (1, 3), (2, 5).",
      "Joining those points gives a straight line, and the straightness is information: a constant step in x producing a constant step in y is what \"linear\" means. A curve on a linear equation is evidence of an arithmetic slip in the table, not a discovery.",
      "Reading a graph and solving an equation are the same fact in two languages. Where two lines cross, that point's coordinates satisfy both equations at once — which is what solving a pair of equations simultaneously is.",
    ],
    traps: [
      {
        move: "Plotting (3, −2) as three up and two left.",
        why: "The pair is x then y, the same order as the alphabet. Swapping them puts the point in a different place entirely — it reflects the point in the line y = x — and every gradient and distance read from that point then comes out wrong.",
      },
      {
        move: "Reading a y-value off the horizontal axis.",
        why: "The horizontal axis is x. A point that sits ON the x-axis has y = 0, which is why its coordinates look like (4, 0) and why an intercept on that axis is where the graph crosses zero.",
      },
      {
        move: "Freehand-joining plotted points into a wobbly curve.",
        why: "Two points are enough to fix a straight line, so a curve on a linear equation means a mistake in the table. Checking one plotted point by substituting its x into the equation catches it before the line is drawn.",
      },
    ],
    usedFor:
      "Straight-line graphs use this. So do gradients and quadratics. So does every graph in science. Here algebra becomes something you can see.",
    review: "unreviewed",
    // THE POINTS AND THE LINE THEY MAKE. A table of values plus a rule is how
    // the idea is taught; the picture is what makes "constant step in x, constant
    // step in y" visible, and the line is drawn from the same rule the plan
    // quotes (y = 2x + 1) rather than from the counts.
    figure: {
      spec: {
        kind: "axes",
        xMin: -1, xMax: 4, yMin: -1, yMax: 6,
        points: [{ at: [0, 1] }, { at: [1, 3] }, { at: [2, 5] }],
        lines: [{ from: [-1, -1], to: [2.5, 6] }],
      },
      caption:
        "y = 2x + 1 plotted: from (0, 1) each step of 1 across goes 2 up, so the points sit on one straight line. A wobble in the line would be an arithmetic slip in the table, not a discovery.",
    },
  },

  "algebra-expand": {
    conceptId: "algebra-expand",
    objective: "Multiply out a pair of brackets, say where each of the four terms came from, and factorise a simple quadratic back again.",
    intuition:
      "A garden is x + 3 metres long and x + 2 metres wide, with the x part cut off at a fixed place on each side. Its area is not one number you can look up — but the garden splits into four rectangular beds, and each bed has an area you can write down. Expanding brackets is that split written out, which is why nothing is ever dropped.",
    idea: [
      "One bracket is one quantity multiplied. 3(x + 4) says: the whole quantity x + 4 is tripled, so both parts are tripled — 3x + 12. The 4 is a length inside the bracket, not a separate add-on, which is why 3x + 4 is too small.",
      "Two brackets multiply every term of the first by every term of the second, because each side is a length and the area model needs a rectangle for each pair. (x + 3)(x + 2) gives four pieces: x², 2x, 3x and 6.",
      "The middle term is made of the two CROSS pieces. 2x and 3x are different rectangles, and they add to 5x — so x² + 5x + 6. The 5 is not 3 + 2 arrived at separately; it is what the two crossings come to, which is also why x² + 6 is a real answer to a different question.",
      "A sign belongs to the term it sits in front of, and it travels into every product that term takes part in. (x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6: the −3 changes both of its products, which is what turns +2x into 2x − 3x = −x.",
      "Factorising reverses the multiplication, so it is a search with two clues. In x² + 5x + 6 the two numbers must multiply to 6 (the constant) and add to 5 (the middle), which only 2 and 3 do. The sign of the constant tells you whether the two numbers share a sign; the sign of the middle tells you which sign they share when they do.",
      "(x + 3)(x − 3) = x² − 9: the cross pieces are +3x and −3x, equal and opposite, so they cancel and no middle term survives. That is the difference of two squares, and it is a pattern you can recognise rather than a separate rule to memorise.",
    ],
    traps: [
      {
        move: "Writing (x + 3)(x + 2) = x² + 6.",
        why: "The two cross pieces have been dropped. With x = 10 the brackets give 13 × 12 = 156, while x² + 6 gives 106 — the missing 50 is 2x + 3x. Any expansion can be checked the same way, by substituting a value into the brackets and into the answer.",
      },
      {
        move: "Expanding 3(x + 4) as 3x + 4.",
        why: "Only the first term was multiplied. The bracket is one length tripled: with x = 2 the true value is 3 × 6 = 18, and 3x + 4 gives 10. One substitution at the end catches this every time.",
      },
      {
        move: "Writing (x − 3)(x + 2) = x² + 5x − 6.",
        why: "The −3 was multiplied by x but its sign was not carried into the second product: the pieces are −3 × 2 = −6 AND −3 × x = −3x. Adding the middle terms honestly gives 2x − 3x = −x, so the answer is x² − x − 6.",
      },
      {
        move: "Factorising x² + 5x + 6 as (x + 1)(x + 6).",
        why: "Those numbers multiply to 6 but add to 7, and the middle term says 5. Both clues have to hold at once; check by expanding the pair back and seeing whether you recover the expression you started with.",
      },
    ],
    usedFor:
      "Quadratics use this. So do completing the square and the quadratic formula. So does any area problem with an unknown side. All of them build on this multiplication.",
    review: "unreviewed",
    // THE FOUR BEDS OF THE GARDEN. "Every term meets every term" is a rule a
    // learner can recite and still leave a cross piece out; the grid makes the
    // two crossings two separate rectangles whose labels sum to the middle term.
    // The cell labels are COMPUTED (`areaTerm`), so a grid can never print a
    // product that is not the product of its own bands.
    figure: {
      spec: {
        kind: "rectangle",
        heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
        widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
      },
      caption:
        "(x + 3)(x + 2) drawn as four beds: x², 2x, 3x and 6. The middle term of the answer is the two cross beds added together, and leaving one of them out is exactly how x² + 6 appears instead.",
    },
  },

  "straight-lines": {
    conceptId: "straight-lines",
    objective: "Find a line's gradient and intercept from its equation or two points. Say what each number does to the picture.",
    intuition:
      "A taxi fare is a fixed charge to get in plus a price per mile: 3 + 2d. Change d and the fare changes at a steady rate; that rate is the whole line. Every straight line is a starting value plus a rate — and a graph is the fare chart you could read without doing the arithmetic again.",
    idea: [
      "y = mx + c carries two numbers. m is the gradient — how much y changes for each 1 across — and c is the value of y when x is 0, which is where the line crosses the vertical axis.",
      "The gradient is rise ÷ run, and rise is vertical while run is horizontal: a line that climbs 3 for every 2 across has m = 3/2. Between two points it is (y₂ − y₁) ÷ (x₂ − x₁) — the SAME point first on top and bottom, because swapping one and not the other flips the sign.",
      "Direction matters as much as steepness. A line falling from left to right has a negative gradient; a horizontal line has m = 0; a vertical line has no gradient at all, because the run is zero and division by zero is not a number.",
      "c is the y-intercept, at the point (0, c) — not the x-intercept. Where the line crosses the horizontal axis is where y = 0, so it is found by solving mx + c = 0. Those two intercepts are usually different numbers, and reading one off as the other is a reliable way to lose marks.",
      "Parallel lines share the same m and differ only in c. Perpendicular lines have gradients that multiply to −1, so a line perpendicular to y = 2x has gradient −1/2: it falls while the first climbs, and by the reciprocal amount.",
      "A gradient is a rate, which is why this idea leaves maths: speed on a distance–time graph, cost per item, degrees per minute. Given a table, the gradient is the change in the second column per ONE unit of the first — divide the difference by however many units the step covered.",
    ],
    traps: [
      {
        move: "Computing run ÷ rise instead of rise ÷ run.",
        why: "That inverts every answer, so a steep line reads as shallow. Check with one step: going 1 across should move the line up by m, and if the picture moves up 3 while your gradient says 2, the fraction is upside down.",
      },
      {
        move: "Working out (y₂ − y₁) ÷ (x₁ − x₂).",
        why: "One difference has been reversed and the other not, which flips the sign of the gradient — so a climbing line comes out falling. Pick which point is 'first' and use it first in both differences.",
      },
      {
        move: "Reading c as the x-intercept — saying y = 2x + 4 crosses the horizontal axis at 4.",
        why: "c is the value at x = 0, so 4 is where it crosses the VERTICAL axis. The horizontal crossing solves 2x + 4 = 0, which is x = −2. Substituting 0 for x, and separately 0 for y, tells you which is which without memorising anything.",
      },
    ],
    usedFor:
      "Distance–time graphs use this. So do velocity–time graphs. So does every rate in science. So do simultaneous equations solved by graphs, and the equation of a line through two points.",
    review: "unreviewed",
    // THE TRIANGLE IS THE DEFINITION. `m = rise ÷ run` is a sentence a learner can
    // recite while reading a steep line as shallow; drawn on the line, the two
    // legs are lengths they can count, and the division is the thing they do with
    // them. The quotient is deliberately NOT printed — the picture raises the
    // question the lesson answers, and the intercept is marked with the SYMBOL c
    // rather than its value for the same reason.
    figure: {
      spec: {
        kind: "axes",
        xMin: -1, xMax: 4, yMin: -3, yMax: 6,
        lines: [{ from: [-1, -3], to: [3, 5] }],
        points: [{ at: [0, -1], label: "c" }],
        gradient: { from: [1, 1], to: [3, 5] },
      },
      caption:
        "y = 2x − 1 with the rise/run triangle drawn on it: 2 across and 4 up, so the gradient is 4 ÷ 2 = 2. The line meets the vertical axis at c, one step below zero — that is the number after the x, not the place it crosses the other axis.",
    },
  },

  "completing-square": {
    conceptId: "completing-square",
    objective: "Rewrite x² + bx + c in the form (x + p)² + q, and read the turning point straight off the result.",
    intuition:
      "Lay a patio x metres by x metres, then add two strips along two sides to make it bigger. The shape you now have is not a square: there is a notch where the two strips fail to meet. x² + 6x is exactly that shape — a square plus two 3-by-x strips — and the only thing missing to make it a square again is the little corner where the strips would cross.",
    idea: [
      "x² + 6x is not a perfect square, and the reason is visible: a square of side x has area x², and adding 6x is adding two equal strips, 3x each. Splitting the 6 in half is where the 3 comes from, which is why the method starts by halving the coefficient of x.",
      "Completing the square means adding the missing corner. The strips are 3 wide, so the corner is 3 × 3 = 9. Adding it gives x² + 6x + 9, which is a square of side (x + 3), because (x + 3)² = x² + 6x + 9.",
      "If the expression does not already contain that 9, you add it and take it straight back out, so the value never changes: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. The bracket is the completed square; the number after it is whatever is left over.",
      "The rule, once and for all: halve the coefficient of x, square it, write (x + half)², then subtract the square you added. For x² − 6x the half is −3, so the form is (x − 3)² − 9 plus whatever constant the expression already had. The sign of the half follows the sign of the x term — it is never chosen for tidiness.",
      "WHY anyone bothers: a square cannot be negative. (x + 3)² is 0 at least, so (x + 3)² − 4 is −4 at least, and it reaches −4 exactly when x = −3. That is the turning point read off with no table of values and no calculus: the minimum is −4, at x = −3. With the sign outside different — a −(x + 3)² − 4 — it would be a maximum instead.",
      "It also solves equations that factorising cannot reach. (x + 3)² − 4 = 0 gives (x + 3)² = 4, and a square equal to 4 has TWO roots, x + 3 = 2 or x + 3 = −2, so x = −1 or x = −5. Taking only the positive branch is the same error as forgetting a ± in the quadratic formula, because it is literally the same step.",
    ],
    traps: [
      {
        move: "Writing (x + 3)² = x² + 9.",
        why: "The square of a bracket is not the sum of the squares of its parts: (x + 3)² = (x + 3)(x + 3) = x² + 3x + 3x + 9. The two 3x strips are the whole point of the shape, so dropping them removes exactly the term the method is trying to explain.",
      },
      {
        move: "Turning x² + 6x + 5 into (x + 3)² − 9 and stopping.",
        why: "The 9 has been taken away but the original +5 has gone missing, so the expression is no longer equal to the one you started with. Substitute x = 0 to see it: the original is 5, while (x + 3)² − 9 is 0. The form must be (x + 3)² − 4, and the check is that both sides agree at any value of x.",
      },
      {
        move: "Solving (x + 3)² = 4 by taking the positive root only.",
        why: "Both 2 and −2 square to 4, so the equation has two solutions, x = −1 and x = −5. A sketch of the parabola shows two crossings of the axis, which is the independent check that a root has not been lost.",
      },
      {
        move: "Completing the square on x² − 6x + 5 as (x + 3)² − 4.",
        why: "The half of −6 is −3, not +3, so the bracket is (x − 3)². Expanding your answer is the test: (x + 3)² − 4 gives x² + 6x + 5 — the wrong sign on the middle term, which the expansion makes obvious in one line.",
      },
    ],
    usedFor:
      "Curve sketching uses this. So do turning points. So do maximum and minimum problems. So does solving a quadratic that will not factorise. So does the derivation of the quadratic formula.",
    review: "unreviewed",
    // THE MISSING CORNER, DRAWN. x² + 6x is a square with two strips and a notch;
    // the 9 is the piece that closes it, and it has to READ as the added piece
    // rather than as one of four equal cells. The grid is the same verified area
    // model as the expansion lesson — (x + 3)² is four cells whose areas are the
    // terms — with the corner marked.
    figure: {
      spec: {
        kind: "rectangle",
        heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
        widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
        emphasis: ["9"],
      },
      caption:
        "x² + 6x drawn as a shape: the x-by-x square plus two 3-by-x strips (3x each), with a notch where they fail to meet. The marked 9 is the corner that closes it, so x² + 6x + 9 = (x + 3)².",
    },
  },

  quadratics: {
    conceptId: "quadratics",
    objective: "Solve a quadratic equation by factorising. Know from the equation itself when to use the formula.",
    intuition:
      "A ball thrown upwards is at 6 metres on the way up and again on the way down. \"When is it 6 metres high?\" has two answers, and that is not a quirk of the ball — it is what a quadratic equation is: the same value reached twice, before and after the turning point. A quadratic can have two solutions, one, or none, and the equation itself tells you which.",
    idea: [
      "Put it in standard form first: everything on one side, zero on the other. x² + 5x = −6 becomes x² + 5x + 6 = 0. Factorising only works against zero, because the whole method rests on a product being zero — so this rearrangement is the first step, not tidying up.",
      "Factorising is a search with two clues: two numbers that multiply to the constant (+6) and add to the coefficient of x (+5). Here +2 and +3, so (x + 2)(x + 3) = 0. Check by expanding — that is the one habit that catches a wrong pair before it becomes a wrong answer.",
      "The zero product rule finishes it: if two things multiply to zero, at least one of them is zero. So x + 2 = 0 or x + 3 = 0, giving x = −2 or x = −3. Both are solutions; the equation is satisfied by either, not by both at once.",
      "When no pair of whole numbers fits, the formula does the same job without guessing: x = (−b ± √(b² − 4ac)) ÷ 2a, with a, b and c read off standard form INCLUDING their signs. It is not a different method — it is the same equation solved by completing the square once and for all, which is why it never fails.",
      "The discriminant b² − 4ac decides how many answers to expect before you compute anything: positive gives two real roots, zero gives one repeated root (the curve just touches the axis), negative gives none (the curve never reaches it). Negative is an answer about the curve, not a mistake in the arithmetic.",
      "The two roots are where the parabola crosses the x-axis, and the turning point sits exactly halfway between them. So a sketch is a check on the algebra: if your answers are −2 and −3, the curve must cross at −2 and −3 and turn at −2.5 — an answer of 2 and 8 for a curve whose sketch crosses close together means the factorising went wrong.",
    ],
    traps: [
      {
        move: "Solving x² = 3x by dividing both sides by x.",
        why: "Dividing by x throws away the case x = 0, and x = 0 really is a solution. Move everything to one side and factorise instead: x² − 3x = 0, so x(x − 3) = 0, giving x = 0 or x = 3. Do not divide by a variable unless you have first checked that it cannot be zero; factorise it out instead.",
      },
      {
        move: "Reading (x + 2)(x + 3) = 0 as x = +2 or x = +3.",
        why: "Each bracket is set to zero and solved, which reverses its sign: x + 2 = 0 gives x = −2. Substituting back settles it in seconds — putting x = −2 into the original makes the first bracket zero, which is exactly what the equation claims.",
      },
      {
        move: "Using the formula with c taken as positive from 2x² + 3x − 5.",
        why: "The signs belong to the terms: a = 2, b = 3, c = −5. Dropping the minus changes the discriminant from 9 + 40 = 49 to 9 − 40 = −31 and turns two real roots into none — a wrong answer that looks like a legitimate \"no solutions\" conclusion.",
      },
      {
        move: "Reporting a negative discriminant as an error.",
        why: "It is information: the parabola sits entirely above or below the axis, so there is no real x making the expression zero. Say so, and support it with the sign of a — that is a complete answer, not a failed one.",
      },
    ],
    usedFor:
      "Curve sketching uses this. So does a line meeting a curve. So do maximum-area and optimisation problems. So does any \"when does it reach\" question in physics. The two roots are the two times.",
    review: "unreviewed",
    // THE CROSSINGS ARE THE ROOTS, DRAWN. The plan's last idea says a sketch is a
    // check on the algebra; this is that sketch, computed from the same
    // coefficients the plan solves (x² + 5x + 6), with the axis of symmetry
    // dashed in. A pair of answers that does not sit either side of that line
    // cannot be the roots of this curve.
    figure: {
      spec: {
        kind: "axes",
        xMin: -6, xMax: 1, yMin: -2, yMax: 8,
        curve: { a: 1, b: 5, c: 6 },
        points: [{ at: [-2, 0] }, { at: [-3, 0] }],
        lines: [{ from: [-2.5, -2], to: [-2.5, 8], dashed: true }],
      },
      caption:
        "y = x² + 5x + 6 drawn from its own coefficients: it crosses the horizontal axis at −2 and −3, the two roots the factorising gives, and it turns on the dashed line exactly halfway between them. A pair of answers with no such crossing is a pair the algebra got wrong.",
    },
  },

  surds: {
    conceptId: "surds",
    objective: "Simplify, combine and rationalise surds. Say why an exact root can beat a decimal answer.",
    intuition:
      "Draw a square one metre by one metre and measure its diagonal. The length is real — you can cut a piece of string for it — but no fraction names it exactly. That length is √2, and a surd is how mathematics writes a number it can point at precisely but cannot write as a decimal that stops.",
    idea: [
      "A surd is a root of a number that is not a perfect square, kept in root form. √2 is about 1.41421356, and the digits never end and never repeat, so any decimal you write is an approximation — while √2 is the number itself. That is the whole reason surds are kept rather than evaluated.",
      "Simplify by pulling out the largest square factor. √50 = √(25 × 2) = √25 × √2 = 5√2, using √(ab) = √a × √b — a rule about MULTIPLICATION only, which is why it cannot be applied to a sum. The largest square matters: pulling out 1 leaves the surd unchanged and looks like working without being any.",
      "Surds add like algebraic terms, because that is exactly what they are. 3√2 + 5√2 = 8√2, the same way 3x + 5x = 8x. √2 + √3 does not combine, the same way x + y does not: the roots are different sizes of thing.",
      "Rationalising removes a root from a denominator by multiplying top and bottom by something that squares it away. 1/√2 becomes √2/2, because √2 × √2 = 2 — and multiplying both parts by the same thing does not change the value, only its form. For 1/(1 + √2) the multiplier is the conjugate 1 − √2, chosen so the denominator becomes 1 − 2 by the difference of two squares.",
      "The check that catches the commonest error in the topic: √(a + b) is NOT √a + √b. With 9 and 16, √25 = 5 while √9 + √16 = 7. Roots distribute over multiplication and division only, and testing one pair of numbers is enough to see it.",
      "Exactness has a practical pay-off. (5√2)² is 25 × 2 = 50 exactly, while squaring 7.0710678 gives something that only rounds to 50. In a multi-step problem the rounding error grows at every step, which is why the exact form is kept until the final line.",
    ],
    traps: [
      {
        move: "Writing √(a + b) = √a + √b.",
        why: "Test it: √(9 + 16) = √25 = 5, but √9 + √16 = 3 + 4 = 7. The rule that lets you split a root is about a PRODUCT — √(ab) = √a × √b — and using it on a sum is the single most common surd error.",
      },
      {
        move: "Simplifying √50 as 25√2.",
        why: "25 is the square, not the root: √50 = √25 × √2 = 5√2. The answer must be checked by squaring it back — (5√2)² = 50, while (25√2)² = 1250, which is not the number you started with.",
      },
      {
        move: "Rationalising by multiplying only the numerator by √2.",
        why: "That changes the value: 1/√2 does not equal √2/√2. Top AND bottom must be multiplied by the same thing, so the fraction is unchanged in value — 1/√2 becomes √2/2, and the check is that both still equal about 0.707.",
      },
      {
        move: "Adding √2 + √3 as √5.",
        why: "The roots are different sizes, so they do not combine — the same reason 3x + 5y is not 8xy. Numerically √2 + √3 ≈ 3.146 while √5 ≈ 2.236, and one decimal place of checking shows the sum is not the root of the sum.",
      },
    ],
    usedFor:
      "Pythagoras and trig questions that need exact lengths use this. So does the quadratic formula, whose answers are often surds. So does circle geometry. So does any calculation where rounding early would compound the error.",
    review: "unreviewed",
    // THE SIMPLIFICATION IS A TILING. "Pull out the largest square factor" is a
    // procedure; a square of area 50 that is exactly 25 squares of area 2, five
    // along each edge, is WHY the edge is 5√2 — and why the answer is exact
    // rather than a decimal that nearly works. The grid comes from the two
    // numbers (50, 25), so it cannot label an edge the tiling does not have.
    figure: {
      spec: { kind: "surd-square", total: 50, parts: 25 },
      caption:
        "A square of area 50 cut into 25 equal squares: each small square has area 2, so its side is √2, and the big square is five of them along each edge. That is why √50 = 5√2 — the root is the edge of the square, drawn.",
    },
  },

  "indices-intro": {
    conceptId: "indices-intro",
    objective: "Use the index laws to multiply, divide and simplify powers. Say why each law is true.",
    intuition:
      "a³ is shorthand, not a new operation: it is a × a × a. Almost every index law is just counting how many copies of a you have written down, which is why the laws are simple — multiplying two powers does not need a rule so much as a tally.",
    idea: [
      "aᵐ means m copies of a multiplied together, so a⁵ = a × a × a × a × a. The base is the a; the index is the 5. The index counts copies, and it is not a value — a⁵ is not 5a.",
      "Multiplying adds the counts: a² × a³ = (a × a)(a × a × a) = a⁵. Dividing subtracts them: a⁵ ÷ a² cancels two copies and leaves a³. Neither law needs memorising if you are willing to write the copies out once.",
      "a⁰ = 1 follows from the subtraction law for a non-zero base: aⁿ ÷ aⁿ = a⁰, and a non-zero quantity divided by itself is 1. It is not a special case bolted on — it is what the pattern forces. (0⁰ is undefined; the base must not be zero.)",
      "Negative indices carry the same pattern downwards for a non-zero base: a² ÷ a⁴ = a⁻², and that division is 1/a². So a⁻² means the reciprocal of a².",
      "Fractional indices are roots, and the reason is the multiplication law turned around: a^(1/2) × a^(1/2) = a¹, so a^(1/2) must be the number that squares to a — the square root.",
      "The laws hold only for the SAME base. 2³ × 2² = 2⁵, but 2³ × 3² stays as it is, because the copies are of different things.",
    ],
    traps: [
      {
        move: "a² × a³ = a⁶.",
        why: "That multiplies the indices, but multiplying powers ADDS how many copies you have. The multiplication sign has already done the combining; squaring the index would count every copy twice.",
      },
      {
        move: "a² + a³ = a⁵.",
        why: "The laws are for multiplying and dividing only. Adding powers means adding their VALUES: with a = 2, that is 4 + 8 = 12, not 32.",
      },
      {
        move: "Reading 2a³ as (2a)³.",
        why: "The power binds to the a alone, and the 2 is not inside it. With a = 2, 2a³ is 2 × 8 = 16, while (2a)³ is 2 × 2 × 2 × 8 = 64 — so a bracket has to be written whenever the coefficient was meant to be cubed too.",
      },
    ],
    usedFor:
      "Standard form rests on these laws. So do growth and decay. So do surds. So do quadratic formulae. These laws are the difference between working with algebra and guessing at it.",
    review: "unreviewed",
    video: {
      url: "https://www.youtube.com/watch?v=XZRQhkii0h0",
      title: "Introduction to exponents",
      source: "Khan Academy",
      length: "3:02",
      language: "en",
      captions: "unknown",
      summary:
        "An introduction to exponents. Watch how a power counts repeated factors and why a² × a³ adds the indices; the lesson below uses the same laws on algebraic expressions.",
    },
  },

  "linear-equations": {
    conceptId: "linear-equations",
    objective: "Solve one- and two-step equations, including with unknowns on both sides. Check the answer.",
    intuition:
      "The equals sign is a balance beam. 3x + 5 = 20 says: three identical bags plus five weights balance twenty weights. Whatever you take off one pan you must take off the other, or the beam tips and the two sides are no longer equal — which is the whole reason the rules of solving work.",
    idea: [
      "An equation is a claim: these two expressions are equal. Solving means finding the value of x that makes the claim true. A value that breaks the balance is not a solution, however tidy the working looked.",
      "Undo the operations in the reverse order to the one that built the expression. x was multiplied by 3 and then had 5 added; undo the addition first. Subtract 5 from both sides: 3x = 15. Then divide both sides by 3: x = 5.",
      "Both sides, always. Subtracting 5 from the left only breaks the balance, and the value you end up with will not satisfy the original equation — which is what the check at the end is for.",
      "Unknowns on both sides reduce to the same discipline: 5x = 2x + 9. Subtract 2x from both sides — that is a move performed on the whole of each side — leaving 3x = 9, so x = 3.",
      "Brackets can be expanded (3(x + 2) = 15 → 3x + 6 = 15 → x = 3) or divided away first (x + 2 = 5 → x = 3). Both routes are correct; picking the shorter one is a judgement, not a rule.",
      "Finish by substituting your answer back into the ORIGINAL equation: with x = 5, the left side is 3(5) + 5 = 20, which is what the right side says. The check takes five seconds and it is the one step that catches the sign slip the algebra hid — an answer that came from broken working still has to survive being put back.",
    ],
    traps: [
      {
        move: "Subtracting 5 from only the left-hand side.",
        why: "That tips the balance, so the two sides stop being equal and any x you read off afterwards is answering a different question. Every operation is applied to a whole side — which is also why dividing \"the 3x by 3\" and leaving the +5 alone is the same mistake in a different disguise.",
      },
      {
        move: "Moving 2x across the equals sign to get 7x = 9 on 5x = 2x + 9.",
        why: "Changing sides is not an operation; subtracting is. Subtract 2x from both sides and 5x − 2x = 9 gives 3x = 9. \"Moves across and changes sign\" happens to give the same result for added terms, which is why it survives — but it stops being true for multiplication, and it hides what is actually being done.",
      },
      {
        move: "Reporting x = 3 from 3(x + 2) = 15 without expanding correctly.",
        why: "The 3 multiplies both terms inside the bracket, so the left side is 3x + 6, not 3x + 2. Missing it gives 3x + 2 = 15, x = 13/3 — an answer that a single check by substitution would have refused.",
      },
    ],
    usedFor:
      "Formulae use this. So does rearranging. So do simultaneous equations. So does every \"find the value of\" question in maths and science. It also teaches the habit of checking an answer by substituting it back.",
    review: "unreviewed",
    // THE BALANCE, AS COUNTS. 3x + 5 = 20 drawn as three bags and five weights
    // against twenty weights: the picture supplies the reason the operation is
    // applied to both sides, which the prose can only assert. The units are
    // drawn as single circles so the five can be taken off by counting.
    figure: {
      spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
      caption:
        "3x + 5 = 20 as a balance: three bags and five weights against twenty weights. Take the same five off both pans, and the three bags are left holding fifteen — so one bag is 5.",
    },
  },
  // ── SCIENCE · CELLS ───────────────────────────────────────────────────────
  // The first science lesson in the pilot pack. It is a Class 9 prerequisite
  // that the Class 10 life-processes work assumes, and it is included because a
  // learner who cannot say what a cell membrane, a chloroplast or a vacuole does
  // cannot explain photosynthesis or gas exchange. The lesson is written for
  // the CBSE English-medium classroom, not translated from a UK worksheet.
  cells: {
    conceptId: "cells",
    objective:
      "Name the parts of an animal and a plant cell. Explain how each part's structure helps it do its job.",
    intuition:
      "A brick wall and a living factory look equally solid from a distance, and only one of them is doing anything. A cell is the smallest piece of a living thing that can carry out all the processes of life: it takes in materials, releases energy, makes what it needs and gets rid of waste. Most cells are too small to see without a microscope, which is why the idea feels abstract until you look at one.",
    idea: [
      "A cell is the basic structural and functional unit of life. Every living organism is made of one cell (a bacterium) or many cells (a plant, an animal, you). The cell is not a container with parts floating in it by accident: each part, or organelle, has a job, and the shape of the part is tied to that job.",
      "An animal cell has a cell membrane around the outside, cytoplasm inside, a nucleus, and mitochondria. The membrane is a thin, flexible boundary that controls what enters and leaves. The cytoplasm is where many reactions happen. The nucleus holds the genetic material (DNA) and controls the cell's activities. Mitochondria are where aerobic respiration releases energy from glucose.",
      "A plant cell has the same four parts and three more that matter here: a cellulose cell wall outside the membrane, chloroplasts, and a large permanent vacuole. The wall is strong and gives the cell its shape; it is freely permeable to water and small dissolved substances, but it is not the selective barrier — the membrane underneath is. Chloroplasts contain chlorophyll and carry out photosynthesis. The vacuole is filled with cell sap and helps keep the cell firm.",
      "Specialised cells show the same rule at a larger scale: structure serves function. A red blood cell has no nucleus and is packed with haemoglobin, leaving more room to carry oxygen. A root hair cell has a long, thin extension that increases the surface area for absorbing water and minerals. A sperm cell has many mitochondria to power its journey. A nerve cell is long so it can carry an electrical impulse from one part of the body to another.",
      "Cells are not all the same size, and the units matter. Most plant and animal cells are measured in micrometres (μm): one micrometre is one-thousandth of a millimetre, or 10⁻⁶ m. A typical cheek cell is about 50–100 μm across. Magnification tells you how many times larger the image is than the object; it does not, by itself, tell you how much detail you can resolve.",
      "Similar cells group into tissues, tissues into organs, and organs into organ systems. This hierarchy is why a single cell does not need to do everything in a large organism: specialised cells do one job well, and the system coordinates them. It also explains why a large organism cannot simply be one giant cell — the surface area available for exchange grows more slowly than the volume that needs supplying.",
    ],
    terms: [
      { term: "cell membrane", meaning: "The thin, flexible boundary that controls which substances enter and leave the cell." },
      { term: "nucleus", meaning: "The organelle that contains DNA and controls the cell's activities." },
      { term: "chloroplast", meaning: "A plant-cell organelle containing chlorophyll, where photosynthesis takes place." },
      { term: "vacuole", meaning: "A fluid-filled space; the large permanent vacuole in a plant cell helps keep the cell firm." },
      { term: "mitochondrion", meaning: "The organelle where aerobic respiration releases energy from glucose." },
    ],
    workedExamples: [
      {
        prompt:
          "A root hair cell has a long, narrow extension into the soil. Explain one way this shape helps the cell do its job.",
        steps: [
          "Identify the job: the root hair cell absorbs water and dissolved mineral ions from the soil.",
          "Connect shape to job: absorption happens across the cell membrane, so a larger membrane surface allows more water and ions to enter in a given time.",
          "Name the principle: the long extension increases the surface area to volume ratio; it does not increase the volume of soil the root reaches by magic.",
        ],
        answer:
          "The extension increases the surface area of membrane available for absorbing water and minerals, so the cell can take them in faster.",
      },
      {
        prompt:
          "A palisade cell from a leaf and a human cheek cell are compared. Which organelles would you expect in the palisade cell but not in the cheek cell, and why?",
        steps: [
          "Recall the plant-cell additions: a cellulose cell wall, chloroplasts and a large permanent vacuole.",
          "Check the job: palisade cells are packed with chloroplasts because they are the main photosynthetic cells of the leaf.",
          "Do not overclaim: a cheek cell is an animal cell, so it has no chloroplasts and no cellulose wall; both cell types still have mitochondria and a nucleus.",
        ],
        answer:
          "Chloroplasts (and a cellulose cell wall and large permanent vacuole). The palisade cell photosynthesises, so it needs chlorophyll; the cheek cell does not.",
      },
    ],
    traps: [
      {
        move: "\"Plant cells have no mitochondria because they get energy from sunlight.\"",
        why:
          "Photosynthesis makes glucose; respiration releases energy from glucose, and plant cells carry out respiration day and night. Mitochondria are therefore present in plant cells too. Sunlight is the energy source for making the glucose, not a replacement for respiring it.",
      },
      {
        move: "\"The cell wall controls what enters the cell.\"",
        why:
          "The cellulose wall is strong and freely permeable to water and small dissolved substances: it gives shape and support, but it is not the cell's selective barrier. The cell membrane underneath is the selectively permeable boundary that controls what enters and leaves.",
      },
      {
        move: "\"A red blood cell has a nucleus like every other cell.\"",
        why:
          "A mature human red blood cell loses its nucleus during development. That leaves more space for haemoglobin, so each cell can carry more oxygen. The absence is a specialisation, not a mistake in the diagram.",
      },
    ],
    usedFor:
      "Photosynthesis and respiration depend on cell structure. So do gas exchange and transport. Chloroplasts, mitochondria, membranes and surface area come back in every later biology lesson.",
    recap: [
      "A cell is the smallest unit that carries out all the processes of life; its parts are organelles with specific jobs.",
      "Animal and plant cells share a membrane, cytoplasm, nucleus and mitochondria; plant cells also have a wall, chloroplasts and a large vacuole.",
      "Specialised cells have shapes that increase the surface area or machinery needed for their particular job.",
    ],
    review: "unreviewed",
    // THE PICTURE THE LESSON NEEDS. The numbered shapes are language-neutral;
    // the caption maps every number to its name, so a translated plan can
    // translate the teaching without the SVG growing an English label layer.
    figure: {
      spec: { kind: "cell", variant: "plant" },
      caption:
        "A plant cell, schematic and not to scale. 1 nucleus, holding the DNA; 2 cytoplasm, where many reactions happen; 3 large permanent vacuole, filled with cell sap; 4 chloroplast, containing chlorophyll; 5 mitochondrion, where aerobic respiration releases energy; 6 cellulose cell wall, outside the membrane. The wall gives shape and support; the membrane just inside it is the selectively permeable barrier that controls what enters and leaves.",
    },
  },
  // ── SCIENCE · PHOTOSYNTHESIS ──────────────────────────────────────────────
  // CBSE Class X, Life Processes (nutrition in plants). The lesson teaches the
  // equation, the leaf as the organ, and the limiting-factor graph — the three
  // things a learner is asked to use, not merely recall.
  photosynthesis: {
    conceptId: "photosynthesis",
    objective:
      "Write the balanced equation for photosynthesis. Explain what limits its rate. Interpret a rate-versus-light graph.",
    intuition:
      "A leaf is a solar-powered factory with no chimney. It takes carbon dioxide in through tiny pores, draws water up from the roots, and uses light energy to build glucose — while releasing oxygen that every animal, including you, needs. The mass of a tree does not come mostly from the soil; it comes mostly from carbon dioxide in the air. That is the surprising idea this lesson makes visible.",
    idea: [
      "Photosynthesis is the process by which plants, algae and some bacteria use light energy to convert carbon dioxide and water into glucose and oxygen. The balanced symbol equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Read it as six carbon dioxide molecules plus six water molecules, using light energy and chlorophyll, forming one glucose molecule and six oxygen molecules.",
      "The reaction happens in chloroplasts, which contain the green pigment chlorophyll. Chlorophyll absorbs mainly red and blue-violet light and reflects green, which is why leaves look green. Light energy is used to split water and drive the reactions that fix carbon dioxide into glucose; the oxygen released comes from water, not from carbon dioxide.",
      "A leaf is shaped for the job. It is broad and thin, so light reaches the palisade cells near the upper surface and gases do not have far to diffuse. The epidermis is transparent, and stomata — usually on the lower surface — let carbon dioxide in and oxygen out, while a network of veins brings water and carries away sucrose. The palisade cells are packed with chloroplasts; the spongy layer has air spaces that connect to the stomata.",
      "The rate of photosynthesis is not unlimited. Light intensity, carbon dioxide concentration and temperature are limiting factors: at any moment the factor in shortest supply sets the ceiling. Increase light and the rate rises, but only until another factor becomes limiting; the graph then flattens into a plateau. A plateau is not a failure of the plant — it is evidence that light is no longer the bottleneck.",
      "Temperature affects the enzymes that control the reactions. The rate rises with temperature up to an optimum and then falls sharply as the enzymes denature. That is a different shape from the light curve: a peak, not a plateau. A learner who can tell the two shapes apart can explain the biology rather than recite a list.",
      "The glucose made is not all used immediately. Some is respired to release energy, some is converted to starch for storage, some becomes cellulose for cell walls, and some is transported as sucrose to growing parts. The oxygen is released as a by-product. Photosynthesis and respiration both run in a plant; in daylight photosynthesis usually exceeds respiration, so there is a net release of oxygen, while at night only respiration continues and carbon dioxide is released.",
    ],
    terms: [
      { term: "chlorophyll", meaning: "The green pigment in chloroplasts that absorbs light energy for photosynthesis." },
      { term: "chloroplast", meaning: "The plant-cell organelle where photosynthesis takes place." },
      { term: "stomata", meaning: "Small pores in the leaf surface that let carbon dioxide in and oxygen and water vapour out." },
      { term: "limiting factor", meaning: "The factor in shortest supply that sets the maximum rate of a process at that moment." },
    ],
    workedExamples: [
      {
        prompt:
          "A plant is given brighter and brighter light, but its rate of photosynthesis stops increasing after a point. Explain what is happening.",
        steps: [
          "Start from the graph's shape: the rate rises with light at first, then levels off.",
          "Identify what a plateau means: light is no longer the factor in shortest supply, so adding more cannot help.",
          "Name a plausible limiting factor: carbon dioxide concentration or temperature. If the plant is warm and well lit but in still air, CO₂ is the usual candidate.",
          "State the conclusion carefully: the rate is now limited by another factor, not by the plant refusing to photosynthesise.",
        ],
        answer:
          "Light has stopped being the limiting factor. Another factor — most often carbon dioxide concentration or temperature — now sets the maximum rate, so the graph flattens.",
      },
      {
        prompt:
          "A leafy plant is kept in complete darkness for 24 hours. Explain why it still releases carbon dioxide.",
        steps: [
          "Separate the two processes: photosynthesis needs light; respiration does not.",
          "In darkness, photosynthesis stops, so no new glucose and no oxygen are produced.",
          "Respiration continues in every living cell, using glucose and oxygen and releasing carbon dioxide and water.",
        ],
        answer:
          "Respiration continues in the dark, releasing carbon dioxide, while photosynthesis has stopped because there is no light.",
      },
    ],
    traps: [
      {
        move: "\"Plants take their food from the soil.\"",
        why:
          "The soil supplies water and mineral ions, not the carbon and energy that make up most of the plant's dry mass. The carbon comes from carbon dioxide in the air and the energy from sunlight; the glucose is made in the leaves.",
      },
      {
        move: "\"More light always means a faster rate of photosynthesis.\"",
        why:
          "Only while light is the limiting factor. Once another factor — carbon dioxide or temperature — is in shortest supply, extra light cannot increase the rate, and the graph plateaus. The plateau is the evidence that the limiting factor has changed.",
      },
      {
        move: "\"Photosynthesis is the same thing as respiration, just in reverse.\"",
        why:
          "The equations look like reverses, but the processes are not interchangeable. Photosynthesis stores energy in glucose using light; respiration releases that energy in a controlled series of reactions. They happen in different organelles and are active at different times.",
      },
    ],
    usedFor:
      "Every food chain starts with photosynthesis. The carbon cycle and the oxygen cycle are its large effects. Respiration, ecosystems and climate change all depend on how fast plants fix carbon.",
    recap: [
      "Photosynthesis uses light energy to turn carbon dioxide and water into glucose and oxygen: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
      "Chloroplasts contain chlorophyll; the leaf's broad, thin shape and stomata make gas exchange and light capture efficient.",
      "Light, carbon dioxide and temperature can each limit the rate; a plateau means the limiting factor has changed, not that the plant has stopped working.",
    ],
    review: "unreviewed",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 10,
        yMin: 0,
        yMax: 8,
        xLabel: "light intensity",
        yLabel: "rate of photosynthesis",
        points: [
          { at: [0, 0] },
          { at: [2, 3] },
          { at: [4, 5] },
          { at: [6, 6] },
          { at: [8, 6] },
          { at: [10, 6] },
        ],
      },
      caption:
        "Rate of photosynthesis against light intensity. The points rise while light is limiting, then flatten at a plateau: beyond that point another factor, such as carbon dioxide or temperature, is setting the ceiling.",
    },
  },
  // ── SCIENCE · CHEMICAL EQUATIONS ─────────────────────────────────────────
  // CBSE Class X, Chemical Reactions and Equations. Balancing is taught as
  // atom accounting, because that is the idea a learner can check — not as a
  // set of coefficients to memorise.
  "equations-stoich": {
    conceptId: "equations-stoich",
    objective:
      "Balance a chemical equation by counting atoms, add state symbols correctly, and explain why balancing does not change the substances.",
    intuition:
      "A chemical equation is a recipe written in symbols, and the recipe has a strict rule: atoms are not created or destroyed. You can rearrange the same atoms into new groups, but you cannot make a new atom appear. That is why the number of each kind of atom on the left must equal the number on the right — not approximately, exactly.",
    idea: [
      "A chemical reaction rearranges atoms. The starting substances are reactants, written on the left; the new substances are products, written on the right. A word equation names them, and a symbol equation replaces names with formulas: methane + oxygen → carbon dioxide + water becomes CH₄ + O₂ → CO₂ + H₂O.",
      "The law of conservation of mass says the total mass of reactants equals the total mass of products in a closed system, because atoms are only rearranged. Balancing an equation is how that law is written down. Count each element on both sides; if the counts differ, adjust the coefficient in front of a formula, never the subscript inside it.",
      "A coefficient multiplies the whole formula. 2H₂O means two water molecules, so it contains four hydrogen atoms and two oxygen atoms. Changing H₂O to H₂O₂ changes the substance itself — that is hydrogen peroxide, not water — so subscript editing is not a balancing move. This is the single most damaging shortcut in the topic, because the equation then balances a reaction that did not happen.",
      "Balance by inspection, one element at a time, leaving hydrogen and oxygen until late. For CH₄ + O₂ → CO₂ + H₂O: carbon is already one on each side; hydrogen needs two water molecules on the right, giving four hydrogen; that makes four oxygen on the right, so put a 2 in front of O₂ on the left. The balanced equation is CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "State symbols record the physical form: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water. They are not decoration. A reaction between aqueous solutions and one that produces a gas look different in the laboratory, and the symbol is how the equation says so. Ionic equations go further and remove spectator ions, leaving only the species that actually change.",
      "Recognise the common reaction types so a name can be attached to the equation: combination (two or more reactants form one product), decomposition (one reactant breaks into two or more), displacement (a more reactive element takes the place of a less reactive one), double displacement (ions swap partners, often making a precipitate), and redox (oxidation and reduction happen together). Exothermic reactions release energy and endothermic reactions absorb it; that is a separate fact from whether the equation balances.",
    ],
    terms: [
      { term: "reactant", meaning: "A starting substance in a chemical reaction, written on the left of the arrow." },
      { term: "product", meaning: "A new substance formed in a chemical reaction, written on the right of the arrow." },
      { term: "coefficient", meaning: "The number in front of a formula; it multiplies the whole formula and is the only thing changed when balancing." },
      { term: "state symbol", meaning: "(s), (l), (g) or (aq), recording the physical state of a substance in the equation." },
    ],
    workedExamples: [
      {
        prompt: "Balance: Fe + O₂ → Fe₂O₃.",
        steps: [
          "Count oxygen: two on the left, three on the right. The lowest common multiple is six, so use 3O₂ and 2Fe₂O₃.",
          "That gives six oxygen on each side and four iron on the right.",
          "Balance iron: put a 4 in front of Fe on the left.",
          "Check every element: 4 Fe and 6 O on both sides.",
        ],
        answer: "4Fe + 3O₂ → 2Fe₂O₃.",
      },
      {
        prompt: "Balance: Al + HCl → AlCl₃ + H₂.",
        steps: [
          "Chlorine appears as HCl on the left and AlCl₃ on the right; the lowest common multiple of 1 and 3 is 3, so use 3HCl and 1AlCl₃.",
          "That gives three chlorine on each side and one aluminium on the right, so put a 2 in front of Al on the left? No — check hydrogen first: 3HCl gives three hydrogen, and H₂ needs two.",
          "Use 6HCl instead: six chlorine and six hydrogen on the left. Then 2AlCl₃ gives six chlorine, and 3H₂ gives six hydrogen.",
          "Balance aluminium: 2Al on the left. Check: 2 Al, 6 H, 6 Cl on both sides.",
        ],
        answer: "2Al + 6HCl → 2AlCl₃ + 3H₂.",
      },
    ],
    traps: [
      {
        move: "Changing H₂O to H₂O₂ to make the oxygen count match.",
        why:
          "The subscript is part of the substance's identity: H₂O is water and H₂O₂ is hydrogen peroxide. Changing it balances a reaction that did not happen. Only coefficients may change.",
      },
      {
        move: "Counting molecules instead of atoms.",
        why:
          "One O₂ molecule contains two oxygen atoms, and one H₂O molecule contains one. A count of 'two molecules on the left' says nothing about the number of atoms; the conservation law is about atoms.",
      },
      {
        move: "Writing 2H₂ + O₂ → 2H₂O and then saying the mass has doubled.",
        why:
          "The coefficients describe the ratio in which the substances react; they do not create extra mass. Four hydrogen atoms and two oxygen atoms are rearranged into two water molecules, and the total mass is unchanged.",
      },
    ],
    usedFor:
      "Every later chemistry calculation starts from a balanced equation. That covers moles and concentrations. It covers limiting reagents. It covers electrolysis and energy changes. The coefficients are the ratio in which particles react.",
    recap: [
      "A balanced equation has the same number of each kind of atom on both sides; only coefficients may be changed.",
      "State symbols record solid, liquid, gas or aqueous form and are part of the chemistry, not decoration.",
      "Reaction types describe how atoms are rearranged; exothermic and endothermic describe the energy change, which is a separate question.",
    ],
    review: "unreviewed",
    // THE PICTURE THE LESSON NEEDS. Coefficients are the thing learners read as
    // atom counts, so the molecules are drawn: four H and two O before the
    // arrow, four H and two O after it. The layout computes those counts, so
    // the drawing and the conservation claim cannot drift apart.
    figure: {
      spec: {
        kind: "particles",
        left: [
          { atoms: ["H", "H"], count: 2 },
          { atoms: ["O", "O"], count: 1 },
        ],
        right: [{ atoms: ["O", "H", "H"], count: 2 }],
      },
      caption:
        "2H₂ + O₂ → 2H₂O as particles. Left: two hydrogen molecules (four H atoms) and one oxygen molecule (two O atoms). Right: two water molecules, each with one O and two H — four H and two O again. The atoms are rearranged, not created; the coefficient 2 doubles the MOLECULE count, and that is why the atom count is unchanged.",
    },
  },
  // ── SCIENCE · ELECTRIC CIRCUITS ──────────────────────────────────────────
  // CBSE Class X, Electricity. The lesson keeps the water analogy only as an
  // opening picture, then replaces it with the quantities and the rules a
  // learner must actually calculate with.
  "electricity-circuits": {
    conceptId: "electricity-circuits",
    objective:
      "Use V = IR to calculate current, voltage or resistance. Apply the series and parallel rules to a simple circuit.",
    intuition:
      "A circuit is a closed path with a pump, a flow and a narrow place. The battery is the pump that gives charge energy; current is the rate at which charge flows; resistance is the narrowness that turns some of that energy into heat. The analogy is useful only up to a point — charge is not water, and it is not used up as it goes round — so the lesson replaces the picture with the quantities as soon as they are defined.",
    idea: [
      "Electric current is the rate of flow of electric charge: I = Q/t, measured in amperes (A), where one ampere is one coulomb per second. Conventional current is drawn from the positive terminal to the negative terminal, even though electrons move the other way. An ammeter measures current and is connected in series, because the same current must pass through it and the component.",
      "Potential difference, or voltage, is the energy transferred per unit charge between two points: V = W/Q, measured in volts (V). One volt is one joule per coulomb. A voltmeter measures the difference across a component and is connected in parallel with it, because it must compare the two sides without interrupting the current.",
      "Ohm's law says that, at constant temperature, the current through a metallic conductor is directly proportional to the potential difference across it: V = IR. Resistance R is measured in ohms (Ω) and depends on the material, length, cross-sectional area and temperature. A longer wire has more resistance; a thicker wire has less; a hotter metal usually has more.",
      "In a series circuit there is one path, so the current is the same through every component. The potential differences add to the supply voltage, and the total resistance is the sum: R = R₁ + R₂ + … . Adding a resistor in series always increases the total resistance and reduces the current.",
      "In a parallel circuit the components are connected across the same two points, so the potential difference is the same across each branch. The currents add to the total, and the total resistance is found from 1/R = 1/R₁ + 1/R₂ + … . The total resistance is less than the smallest branch resistance, because the extra branch gives charge another path.",
      "Electrical power is the rate of energy transfer: P = VI = I²R = V²/R. A resistor converts electrical energy to heat, which is the heating effect used in a filament lamp, a kettle and a fuse. The same power can be delivered at a lower current by using a higher voltage, which is why electricity is transmitted at high voltage and low current: less energy is lost as heat in the cables.",
    ],
    // THE MODEL THE PROSE CANNOT REPLACE. Every sentence below is true and a
    // learner who believes current is "used up" reads them and keeps the belief;
    // the two ammeters on the model's own loop are what make it visible.
    interactive: "circuit-model",
    terms: [
      { term: "current", meaning: "The rate of flow of electric charge, measured in amperes; I = Q/t." },
      { term: "potential difference", meaning: "The energy transferred per unit charge between two points, measured in volts." },
      { term: "resistance", meaning: "The opposition to current in a component, measured in ohms; V = IR at constant temperature." },
      { term: "series", meaning: "A circuit with one path, so the same current flows through every component." },
      { term: "parallel", meaning: "A circuit with branches across the same two points, so the voltage is the same across each branch." },
    ],
    workedExamples: [
      {
        prompt: "A 12 V battery is connected across a 4 Ω resistor. Calculate the current and the power dissipated.",
        steps: [
          "Write the rule: V = IR, so I = V/R.",
          "Substitute: I = 12 V ÷ 4 Ω = 3 A.",
          "Use P = VI: P = 12 V × 3 A = 36 W. Check with P = I²R = 9 × 4 = 36 W.",
        ],
        answer: "Current = 3 A; power = 36 W.",
      },
      {
        prompt:
          "Two 6 Ω resistors are connected first in series and then in parallel across a 12 V supply. Find the total resistance and the total current in each case.",
        steps: [
          "Series: R = 6 + 6 = 12 Ω. Current I = V/R = 12/12 = 1 A.",
          "Parallel: 1/R = 1/6 + 1/6 = 2/6, so R = 3 Ω. Current I = 12/3 = 4 A.",
          "Check the direction: the parallel combination has less resistance, so it draws more current from the same supply.",
        ],
        answer: "Series: 12 Ω, 1 A. Parallel: 3 Ω, 4 A.",
      },
    ],
    traps: [
      {
        move: "\"The current is used up as it goes round the circuit.\"",
        why:
          "Charge is conserved: the same current enters and leaves a component in series. What is transferred is energy, not charge. A bulb does not consume current; it transfers electrical energy to light and heat, and the current continues.",
      },
      {
        move: "\"Two resistors in parallel have a total resistance of R₁ + R₂.\"",
        why:
          "The series rule adds resistances because the same current passes through both. In parallel, each branch has the same voltage and the currents add, so the total resistance is smaller than either branch — for two 6 Ω resistors it is 3 Ω, not 12 Ω. Adding a branch makes it easier for charge to flow.",
      },
      {
        move: "\"A voltmeter goes in series with the component.\"",
        why:
          "A voltmeter has a very high resistance and is connected in parallel, so it measures the potential difference across the component without diverting much current. An ammeter has a very low resistance and goes in series. Swapping them gives a reading that is not the quantity asked for.",
      },
    ],
    usedFor:
      "Household wiring uses these rules. So do fuses and the heating effect. So do power bills and the transmission of electricity. Later electromagnetism and electronics depend on them too.",
    recap: [
      "Current is charge flow per second, voltage is energy per unit charge, and resistance is the opposition that links them: V = IR.",
      "Series: same current, voltages add, resistances add. Parallel: same voltage, currents add, total resistance is less than the smallest branch.",
      "Power is P = VI; a higher voltage can deliver the same power at a lower current, which reduces heating losses in transmission.",
    ],
    review: "unreviewed",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 5,
        yMin: 0,
        yMax: 12,
        // The caption says the line passes through the origin and is straight;
        // without this the renderer drew only the dashed rise/run triangle.
        lines: [{ from: [0, 0], to: [4, 8] }],
        gradient: { from: [0, 0], to: [4, 8] },
      },
      caption:
        "A current–voltage graph for a fixed resistor: the line passes through the origin and is straight, so V is proportional to I. The gradient of this line is the resistance (8 V ÷ 4 A = 2 Ω).",
    },
  },
};

// ── CHEMISTRY · THE QUANTITATIVE CORE ───────────────────────────────────────
//
// These two lessons are AUTHORED but deliberately not added to the pilot
// sequence: the pilot is a CBSE Class X pathway, and adding concepts to it
// would change a scope a teacher is being asked to review. They are still
// authored teaching, so they go into LESSON_PLANS ahead of the generated
// fallback. `provenance: "authored"` is the honest label: written here, not
// reviewed, and not claimed as part of the pilot.
//
// Moles and energy changes are the two topics the comparison found every
// serious chemistry product teaches as a CALCULATION WITH A METHOD. A paragraph
// that states n = m/Mr is not a lesson; a learner needs the quantity triangle,
// a worked substitution, the unit check and the traps that produce the wrong
// answer. The `sections` field is what lets those sit beside the prose instead
// of being flattened into it.
const MOLES_SECTIONS: readonly LessonSection[] = [
  {
    heading: "Start here: calculate the moles in a mass",
    body: [
      "Most mole questions give you a mass and ask for an amount. Use n = m ÷ Mᵣ. Work it through with 8.0 g of sodium hydroxide: Mᵣ(NaOH) = 23 + 16 + 1 = 40 g/mol, so n = 8.0 g ÷ 40 g/mol = 0.20 mol. The unit check is g ÷ (g/mol) = mol. To go back to mass, multiply: m = n × Mᵣ, so 0.20 mol × 40 g/mol = 8.0 g.",
      "If the question gives a solution, convert the volume to dm³ first: 25.0 cm³ = 0.0250 dm³, then use n = c × V. If it gives a balanced equation, reach moles before using the coefficients. The four moves below are the same method every time; the rest of this lesson explains why each one is allowed.",
    ],
    formula: "n = m / M_r        m = n × M_r        n = c × V",
    steps: [
      "Write the balanced equation and its mole ratio, if the question gives one.",
      "Convert what you are given into moles: mass ÷ Mᵣ, or concentration × volume in dm³.",
      "Multiply by the mole ratio from the equation.",
      "Convert the moles back to the unit asked for — grams, mol/dm³ or dm³ — and check the unit.",
    ],
  },
  {
    heading: "A mole is a count, not a mass",
    body: [
      "A mole is a fixed number of particles: 6.02 × 10²³ of them. That number is Avogadro's constant, and it is chosen so that one mole of a substance has a mass in grams equal to its relative formula mass. The mole is the bridge between a count too large to see and a mass you can weigh.",
      "The size is not arbitrary. Atoms are so small that a visible sample contains an enormous number of them; counting in moles keeps the numbers human-sized. One mole of carbon-12 has a mass of exactly 12 g, one mole of water has a mass of about 18 g, and both contain the same number of formula units.",
    ],
    formula: "n = N / N_A",
    table: {
      columns: ["Symbol", "Meaning", "Unit"],
      rows: [
        ["n", "amount of substance", "mol"],
        ["N", "number of particles", "count"],
        ["N_A", "Avogadro's constant", "6.02 × 10²³ mol⁻¹"],
      ],
      caption: "The unit of n is mol; N is a pure count, so N/N_A is mol.",
    },
  },
  {
    heading: "Relative formula mass: the number you divide by",
    body: [
      "The relative formula mass, Mᵣ, is the mass of one mole in grams. For water, add the relative atomic masses: 2(1) + 16 = 18, so Mᵣ = 18 g/mol. For sodium hydroxide: 23 + 16 + 1 = 40 g/mol. The subscript belongs to the atom before it, so H₂O has two hydrogens, not one.",
      "Calculate Mᵣ before you substitute. Adding every atom in the formula is the step learners skip, and it is why a correct division can still produce the wrong amount: the number on the bottom must be the mass of one mole of the substance named in the question.",
    ],
    formula: "M_r = sum of the relative atomic masses in the formula",
  },
  {
    heading: "Concentration: moles per cubic decimetre",
    body: [
      "Concentration is the amount of solute in a given volume of solution. It is measured in mol/dm³ (the same as mol L⁻¹). A 0.100 mol/dm³ solution contains 0.100 mol of solute in every cubic decimetre of solution.",
      "The volume must be in dm³ before you substitute. 1 dm³ is 1000 cm³, so 25.0 cm³ is 0.0250 dm³, not 25. Worked: 25.0 cm³ of 0.100 mol/dm³ sodium hydroxide contains n = c × V = 0.100 × 0.0250 = 0.00250 mol. Dividing by the volume in cm³ gives an answer a thousand times too large — the most common unit error in the topic.",
    ],
    formula: "c = n / V        n = c × V",
    steps: [
      "Convert the volume from cm³ to dm³: divide by 1000.",
      "Substitute into n = c × V and keep the units.",
      "Check the result is in mol before using it in a mole ratio.",
    ],
    table: {
      columns: ["You are given", "Use", "Result"],
      rows: [
        ["mass (g)", "n = m ÷ Mᵣ", "moles"],
        ["moles", "m = n × Mᵣ", "mass (g)"],
        ["concentration and volume", "n = c × V", "moles"],
        ["moles and volume", "c = n ÷ V", "concentration (mol/dm³)"],
      ],
      caption: "Convert to moles before using an equation's ratio; the ratio is a ratio of amounts, not of masses or volumes.",
    },
  },
  {
    heading: "The balanced equation supplies the ratio",
    body: [
      "The coefficients in a balanced equation are the ratio in which particles react. In 2H₂ + O₂ → 2H₂O, two moles of hydrogen react with one mole of oxygen to make two moles of water. The coefficient 2 in front of H₂ doubles the number of hydrogen MOLECULES; it does not mean 2 g.",
      "Worked: 4.4 g of propane (Mᵣ = 44) is 4.4 ÷ 44 = 0.10 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives four moles of water per mole of propane, so 0.10 mol gives 0.40 mol of water. Its mass is 0.40 × 18 = 7.2 g. Convert a mass to moles first, apply the ratio, then convert the answer to the requested unit.",
    ],
    formula: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O     ratio 1 : 5 : 3 : 4",
  },
  {
    heading: "Limiting reagent: the reactant that runs out first",
    body: [
      "When the reactants are not in the exact ratio, one of them is used up first. That reactant limits the amount of product; the other is in excess and some of it will remain. The limiting reactant is not necessarily the one with the smaller mass — it is the one whose amount divided by its coefficient is smallest.",
      "For 2H₂ + O₂ → 2H₂O with 4 mol H₂ and 1 mol O₂: hydrogen needs 2 mol O₂ to react completely, but only 1 mol is present. Oxygen runs out first, so oxygen is limiting and 2 mol of water forms. The 2 mol of hydrogen left over is the excess.",
    ],
  },
];

const ENERGY_SECTIONS: readonly LessonSection[] = [
  {
    heading: "Start here: calculate the energy change for a reaction",
    body: [
      "Hydrogen and chlorine react to make hydrogen chloride: H₂ + Cl₂ → 2HCl. The question is whether the mixture gets hotter or colder, and by how much per mole. Answer it with two ledgers: the energy needed to break the bonds in the reactants, and the energy released when the new bonds form in the products.",
      "One H–H bond and one Cl–Cl bond are broken, which costs 436 + 243 = 679 kJ per mole of reactions. Two H–Cl bonds are made, because the equation produces two HCl molecules, which releases 2 × 432 = 864 kJ per mole. The difference is 679 − 864 = −185 kJ/mol. More energy leaves than enters, so the surroundings warm up: the reaction is exothermic.",
      "Before trusting the number, check it against the two things you already know: the sign must agree with the temperature change you would feel, and the bond count must agree with the equation's coefficients. A sign that contradicts the observation, or a count that ignores a coefficient, means the two ledgers have been mixed up.",
    ],
    table: {
      columns: ["Bond", "Bond energy / kJ mol⁻¹"],
      rows: [
        ["H–H", "436"],
        ["Cl–Cl", "243"],
        ["H–Cl", "432"],
      ],
      caption: "Average bond enthalpies. The values apply to gaseous bonds; they are not the same as the enthalpy of formation of the compound.",
    },
    formula: "energy in = 436 + 243 = 679 kJ/mol; energy out = 2 × 432 = 864 kJ/mol; ΔH = 679 − 864 = −185 kJ/mol",
    steps: [
      "Count the bonds broken in the reactants and add their energies.",
      "Count the bonds made in the products, including the coefficient, and add their energies.",
      "Subtract the energy released from the energy absorbed.",
      "Read the sign: negative means exothermic, positive means endothermic.",
    ],
  },
  {
    heading: "Why breaking costs and making pays",
    body: [
      "A chemical reaction breaks the bonds in the reactants and makes new bonds in the products. Breaking a bond always requires energy; making a bond always releases energy. The overall energy change is the difference between the two ledgers, which is why the calculation above ends in a subtraction rather than a sum.",
      "Use average bond enthalpies when the question supplies them. They are averages over similar compounds and are defined for gaseous species, so a calculation using them is an estimate. A negative ΔH means the energy released in making bonds is greater than the energy absorbed in breaking bonds, so the reaction is exothermic.",
    ],
    formula: "ΔH = Σ(bonds broken) − Σ(bonds formed)",
  },
  {
    heading: "What the sign of ΔH means, once you have a number",
    body: [
      "Every reaction exchanges energy with its surroundings. Enthalpy, H, is the energy stored in the chemical system at constant pressure. We cannot measure the absolute value, so we measure the change: ΔH = H(products) − H(reactants).",
      "If the products have less enthalpy than the reactants, the difference has been transferred to the surroundings, usually as heat. That reaction is exothermic and ΔH is negative. If the products have more enthalpy, energy has been absorbed; the reaction is endothermic and ΔH is positive. The sign is a direction, not a size.",
    ],
    formula: "ΔH = H(products) − H(reactants)",
    table: {
      columns: ["Reaction", "ΔH", "Surroundings"],
      rows: [
        ["exothermic", "negative", "temperature rises"],
        ["endothermic", "positive", "temperature falls"],
      ],
      caption: "A sign tells you the direction of energy transfer; the magnitude tells you how much per mole.",
    },
  },
  {
    heading: "Reading a reaction profile",
    body: [
      "A reaction profile plots energy against reaction progress. The reactants sit on the left and the products on the right. The peak between them is the transition state, and the height from the reactants to that peak is the activation energy, Eₐ — the barrier a collision must clear before the reaction can happen.",
      "The height from the reactants to the products is ΔH. On an exothermic profile the product level is lower; on an endothermic profile it is higher. A catalyst lowers the peak, so Eₐ falls, but it does not move the reactant or product levels — the overall ΔH is unchanged.",
    ],
  },
  {
    heading: "Calorimetry: measuring the heat",
    body: [
      "A calorimetry experiment measures the temperature change of a known mass of water or solution. The heat gained or lost is q = m c ΔT, where m is the mass of the liquid being heated, c is its specific heat capacity, and ΔT is the temperature change. For water, c is about 4.18 J g⁻¹ °C⁻¹.",
      "That q is the heat for the amount you actually used, not per mole. Divide by the number of moles of the limiting reactant to get ΔH per mole. If the temperature rises, the reaction released heat to the water, so the reaction's ΔH is negative; the negative sign is the direction, not a mistake in the arithmetic.",
    ],
    formula: "q = m c ΔT        ΔH = −q / n",
    steps: [
      "Find ΔT = final temperature − initial temperature.",
      "Calculate q in joules with the mass of the solution in grams.",
      "Convert q to kJ by dividing by 1000.",
      "Divide by the moles that reacted and attach the sign.",
    ],
  },
  {
    heading: "Signs and units: the check before you move on",
    body: [
      "A number without a sign is not an enthalpy change, and a value per mole without per mole in the unit is incomplete. Check three things before writing the answer: the sign agrees with the temperature change, the unit is kJ/mol, and the magnitude is plausible for the bonds involved.",
      "Bond energies are quoted per mole of bonds. If the equation makes two H–Cl bonds, multiply by two. If it makes one, do not. The coefficient in the equation is the multiplier; the subscript inside a formula is already part of that formula's identity.",
    ],
  },
];

const CHEMISTRY_AUTHORED_PLANS: Readonly<Record<string, LessonPlan>> = {
  "moles-calcs": {
    conceptId: "moles-calcs",
    objective:
      "Convert between mass, moles and concentration. Use a balanced equation's mole ratio. Identify the limiting reagent.",
    intuition:
      "A recipe for one cake uses two eggs for every 200 g of flour. If you have 400 g of flour but only two eggs, the eggs limit how many cakes you can make — the flour is in excess. Chemistry has the same arithmetic: a balanced equation gives the ratio, and the reactant that runs out first decides how much product forms. The mole is the unit that makes the recipe countable.",
    idea: MOLES_SECTIONS.flatMap((section) => section.body),
    sections: MOLES_SECTIONS,
    terms: [
      { term: "mole", meaning: "The amount of substance containing 6.02 × 10²³ particles; its mass in grams equals the relative formula mass." },
      { term: "relative formula mass (Mᵣ)", meaning: "The sum of the relative atomic masses in a formula, in g/mol." },
      { term: "concentration", meaning: "The amount of solute per cubic decimetre of solution, in mol/dm³." },
      { term: "limiting reagent", meaning: "The reactant that is used up first and therefore limits the amount of product formed." },
      { term: "mole ratio", meaning: "The ratio of coefficients in a balanced equation, which tells you how many moles of each substance react or form." },
    ],
    workedExamples: [
      {
        prompt: "Calculate the amount, in moles, in 8.0 g of sodium hydroxide, NaOH. (Mᵣ = 40)",
        steps: [
          "Write the formula: n = m ÷ Mᵣ.",
          "Substitute: n = 8.0 g ÷ 40 g/mol.",
          "Check the unit: g ÷ g/mol = mol.",
        ],
        answer: "0.20 mol",
      },
      {
        prompt:
          "25.0 cm³ of 0.100 mol/dm³ sodium hydroxide is neutralised by hydrochloric acid of concentration 0.0500 mol/dm³. The reaction is 1:1. Calculate the volume of acid needed.",
        steps: [
          "Convert the volume to dm³: 25.0 cm³ ÷ 1000 = 0.0250 dm³.",
          "Find the moles of NaOH: n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
          "The ratio is 1:1, so the acid also needs 0.00250 mol.",
          "Rearrange c = n ÷ V: V = n ÷ c = 0.00250 ÷ 0.0500 = 0.0500 dm³ = 50.0 cm³.",
        ],
        answer: "50.0 cm³ of hydrochloric acid",
      },
      {
        prompt:
          "10.0 g of calcium carbonate, CaCO₃, decomposes completely: CaCO₃ → CaO + CO₂. Calculate the mass of calcium oxide formed. (Mᵣ: CaCO₃ = 100, CaO = 56)",
        steps: [
          "Convert the reactant to moles: n = 10.0 ÷ 100 = 0.100 mol.",
          "The ratio CaCO₃ : CaO is 1:1, so 0.100 mol of CaO forms.",
          "Convert back to mass: m = n × Mᵣ = 0.100 × 56 = 5.60 g.",
        ],
        answer: "5.60 g of calcium oxide",
      },
    ],
    traps: [
      {
        move: "Multiplies the mass by Mᵣ to find the number of moles.",
        why:
          "The unit check exposes it: g × g/mol gives g²/mol, which is not a count. Dividing mass by Mᵣ makes the number smaller, as it should — a mole is a very large count, so a small mass contains a fraction of a mole (unless the substance is very light).",
      },
      {
        move: "Uses the coefficients in the equation as a ratio of masses.",
        why:
          "The coefficients count particles, or moles of particles, not grams. Convert the given mass to moles first, apply the coefficient ratio, then convert the product's moles back to grams using its own Mᵣ. A coefficient of 2 means twice as many particles, not twice as many grams.",
      },
      {
        move: "Puts 25 cm³ straight into c = n ÷ V and gets a concentration a thousand times too large.",
        why:
          "Concentration is per cubic decimetre. Convert cm³ to dm³ by dividing by 1000 before substituting: 25 cm³ = 0.025 dm³. The same numerical mistake appears when a volume of gas is given in cm³ but the molar volume is in dm³.",
      },
    ],
    usedFor:
      "Titration, percentage yield, atom economy, gas volumes, electrolysis and every energy-per-mole calculation use the mole as their common currency. A balanced equation is the ratio; the mole is how you count with it.",
    recap: [
      "A mole is 6.02 × 10²³ particles; n = m ÷ Mᵣ converts mass to moles, and m = n × Mᵣ converts back.",
      "Concentration is c = n ÷ V, with V in dm³; 1 dm³ = 1000 cm³.",
      "The balanced equation gives the mole ratio; the limiting reagent is the reactant whose amount divided by its coefficient is smallest.",
    ],
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "chem", variant: "mole" },
      caption:
        "One mole of water contains 6.02 × 10²³ molecules and has a mass of 18 g. The mole is a count of particles, not a mass; molar mass is the bridge between the count and the balance.",
    },
  },
  "energy-changes": {
    conceptId: "energy-changes",
    objective:
      "Classify a reaction as exothermic or endothermic, calculate ΔH from bond energies or calorimetry, and read a reaction profile without confusing Eₐ with ΔH.",
    intuition:
      "A hand warmer gets hot when you open it; a cold pack gets cold. Both are chemical reactions exchanging energy with their surroundings. The hand warmer's products have less enthalpy than its reactants, so the difference leaves as heat. The cold pack absorbs energy, so its products have more enthalpy. The sign of ΔH is simply which way the energy went.",
    idea: ENERGY_SECTIONS.flatMap((section) => section.body),
    sections: ENERGY_SECTIONS,
    terms: [
      { term: "enthalpy change (ΔH)", meaning: "The heat energy exchanged with the surroundings at constant pressure; negative for exothermic, positive for endothermic." },
      { term: "activation energy (Eₐ)", meaning: "The minimum energy colliding particles need to react; the height of the barrier on a reaction profile." },
      { term: "bond enthalpy", meaning: "The average energy needed to break one mole of a particular covalent bond in the gaseous state." },
      { term: "calorimetry", meaning: "An experiment that measures heat exchange from a temperature change, usually using q = m c ΔT." },
      { term: "specific heat capacity", meaning: "The energy needed to raise the temperature of 1 g of a substance by 1 °C; for water it is about 4.18 J g⁻¹ °C⁻¹." },
    ],
    workedExamples: [
      {
        prompt:
          "Calculate ΔH for H₂ + Cl₂ → 2HCl using these average bond enthalpies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol.",
        steps: [
          "Energy absorbed breaking bonds: 436 + 243 = 679 kJ/mol.",
          "Energy released making bonds: two H–Cl bonds, so 2 × 432 = 864 kJ/mol.",
          "ΔH = energy in − energy out = 679 − 864 = −185 kJ/mol.",
          "The negative sign means more energy is released than absorbed, so the reaction is exothermic.",
        ],
        answer: "ΔH = −185 kJ/mol (exothermic)",
      },
      {
        prompt:
          "A reaction raises the temperature of 100 g of water by 6.8 °C. The amount reacting is 0.0500 mol. Calculate ΔH per mole. (c = 4.18 J g⁻¹ °C⁻¹)",
        steps: [
          "Calculate the heat gained by the water: q = m c ΔT = 100 × 4.18 × 6.8 = 2842.4 J.",
          "Convert to kJ: 2842.4 J ÷ 1000 = 2.842 kJ.",
          "Divide by the amount reacting: 2.842 ÷ 0.0500 = 56.8 kJ/mol.",
          "The water warmed, so the reaction released heat: the sign is negative.",
        ],
        answer: "ΔH = −56.8 kJ/mol",
      },
    ],
    traps: [
      {
        move: "Says breaking bonds releases energy because the reaction gives out heat overall.",
        why:
          "Breaking a bond always requires energy; forming a bond always releases it. A reaction is exothermic when the energy released by forming the products' bonds is GREATER than the energy absorbed by breaking the reactants' bonds. The overall sign comes from the difference, not from the direction of either half.",
      },
      {
        move: "Gives an exothermic reaction a positive ΔH because the temperature rose.",
        why:
          "The sign describes the reaction, not the thermometer. In an exothermic reaction the system loses enthalpy to the surroundings, so ΔH is negative while the surroundings' temperature rises. An endothermic reaction has a positive ΔH and the surroundings cool.",
      },
      {
        move: "Calculates q = m c ΔT and reports q as the enthalpy change per mole.",
        why:
          "q is the heat exchanged for the amount actually used, in joules. Enthalpy per mole needs q divided by the number of moles, converted to kJ/mol, with the sign chosen from the temperature change. Reporting q alone gives a total energy, not a molar quantity.",
      },
    ],
    usedFor:
      "Fuels, hand warmers and cold packs, bond-energy calculations, calorimetry practicals and the energy balance of industrial reactions all use ΔH. The same sign convention returns in equilibrium, where heating shifts the position of a reversible reaction.",
    recap: [
      "ΔH is products' enthalpy minus reactants' enthalpy; negative is exothermic, positive is endothermic.",
      "Breaking bonds costs energy; making bonds releases it; ΔH = bonds broken − bonds formed.",
      "On a profile, Eₐ is the barrier from reactants to the peak, while ΔH is the difference between reactant and product levels.",
    ],
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
      caption:
        "Reaction profile for H₂ + Cl₂ → 2HCl, schematic and not to scale. The vertical axis is energy; R marks the reactants and P the products. The peak is the transition state, and Eₐ is the activation energy — the barrier a collision must clear. P is below R, so the products have less enthalpy: ΔH is negative and the reaction is exothermic. The barrier is drawn to show the idea, not as a measured value.",
    },
  },
};

/** Every concept in the genome now has a plan: the pilot-authored lessons above,
 *  the two authored chemistry lessons, plus a supplemental plan built from the
 *  concept's own teaching note and a concept-specific lens. Supplemental plans
 *  are marked unreviewed, so the pilot's review gate still means only the
 *  candidates in the named packs.
 *
 *  The full registry is what `planFor` answers from. `pilotPlanIds()` is the
 *  smaller set the review packs and the browser lesson walk measure. */
// AUTHORED WINS, AND THE ORDER IS THE WHOLE RULE. The supplemental module
// builds a plan for every concept that has a lens, and it is spread LAST in the
// first version of this merge — so an authored plan whose concept also has a
// lens was silently replaced by the generated one. Nothing threw: `planFor`
// answered, the page rendered, the coverage counts looked right, and two new
// lessons would have shipped as supplemental prose while their authors believed
// they were live. Found by reading the registry (`place-value` reported
// `provenance: "supplemental"`) rather than by trusting the file diff. The
// generated plan is the FALLBACK; it is never allowed to shadow taught content.
// ── THE FOUR GAP LESSONS THAT HAD PROSE AND NO PLAN ─────────────────────────
//
// These four were rewritten in plain English first, and they were still not
// finished lessons: the read stage had no objective, no order and no traps. Each
// plan below is written against the same concept the page already draws, so the
// figure does not change — it is supplied by LESSON_FIGURES, and the walk's row
// names it. They are `unreviewed` because no subject teacher has read them.
const MATHS_GAPS_PLANS: Readonly<Record<string, LessonPlan>> = {
  "circle-area-arc": {
    conceptId: "circle-area-arc",
    objective: "Find an arc's length and a sector's area as fractions of the whole circle.",
    intuition:
      "A running track has an inside lane and an outside lane. Around the bends the two lanes are different lengths, and neither is a full circle. A bend is part of a circle, so its length must be part of the circle's circumference. That is the only idea in this lesson: find what fraction of the circle the bend is, then take that fraction of the whole length or the whole area.",
    idea: [
      "A full turn is 360°. A sector is the region between two radii, and its angle at the centre says how much of the circle it is. A 90° sector is a quarter, because 90 out of 360 is one quarter. A 60° sector is one sixth, because 60 out of 360 is one sixth. The fraction is always the sector's angle divided by 360.",
      "Arc length is the distance along the curve. The whole curve is the circumference, 2πr. So the arc is the fraction times 2πr. For radius 6 cm and angle 60°, the fraction is 60/360, which is 1/6. The circumference is 2π × 6, which is 12π. One sixth of 12π is 2π, so the arc is about 6.28 cm.",
      "Sector area uses the same fraction and a different whole. The whole area is πr². So the sector's area is the fraction times πr². With the same radius and angle, πr² is 36π, and one sixth of 36π is 6π, about 18.85 cm². Notice that the fraction is identical in both sums; only the whole changes.",
      "The angle must be the one at the centre, between the two radii. An angle drawn on the rim is not the fraction of the circle. If a diagram gives an angle elsewhere, find the central angle first, or the fraction will be wrong even though the arithmetic looks right.",
      "Work back the other way too, because exams ask it. If an arc of 10 cm sits on a circle of radius 5 cm, the whole circumference is 10π, so the fraction is 10/(10π), and the angle is that fraction times 360. The same move finds a missing radius or a missing angle, and it uses one relationship three ways.",
      "A semicircle is the easy check. Half a turn is 180°, so the fraction is one half. The arc is half the circumference, πr, and the area is half the circle, ½πr². If a method gives a different answer for a semicircle, the method is wrong. Use that check before writing down any sector answer.",
    ],
    traps: [
      {
        move: "\"The arc is θ/360 × πr².\"",
        why: "The arc is a length along the edge, so the whole it comes from is a length: the circumference, 2πr. πr² is an area, and multiplying it by a fraction gives an area. Mixing the two is the commonest slip here. Ask what kind of quantity the answer is before choosing the whole.",
      },
      {
        move: "\"Use the diameter in 2πr, because the diagram gives the diameter.\"",
        why: "Both formulas are written with the radius. A diameter of 12 cm means a radius of 6 cm. Substituting 12 for r doubles the answer. Convert once, at the start, and write r = 6 cm on your working so the mistake cannot survive.",
      },
      {
        move: "\"A 60° sector is a sixth, so multiply by 6.\"",
        why: "The fraction of the circle is 60/360 = 1/6, so the part is SMALLER than the whole. Multiplying by 6 gives something six times the circle. The fraction is always less than 1 for a sector, and that inequality is a free check on every answer.",
      },
    ],
    usedFor:
      "Circle theorems use these fractions. So does the area of a segment, which is a sector minus a triangle. Radians are the same fraction written another way: the angle divided by 2π instead of 360. Engineering and design use sectors for gears, bends and pie charts.",
    review: "unreviewed",
    provenance: "authored",
  },

  bearings: {
    conceptId: "bearings",
    objective: "Read, write and reverse a three-figure bearing, and use one to describe a journey.",
    intuition:
      "You are in a car park and someone asks which way the station is. \"Left a bit\" is useless to a person who is facing a different way. \"North-east\" is better, and still vague. A bearing fixes one starting line, north, and one direction of turning, clockwise. Then a single number names the direction, and it means the same thing to everybody.",
    idea: [
      "A bearing is an angle measured clockwise from north. It is measured at the point you start from, and the north line is always drawn straight up the page. Turn clockwise from that line and stop when you face the way you are going; the size of that turn is the bearing. Nothing else is needed to describe the direction.",
      "Bearings are written with three digits. 45° is written 045°, and 5° is 005°. The leading zeros look fussy and they carry information: three digits mean a bearing rather than an ordinary angle. A examiner marking 45 instead of 045 is marking an angle, and the convention loses that signal.",
      "The return journey has its own bearing, and it is not the same one. If you travel out on 045°, the way home is 225°. The two directions are opposite, so they differ by 180°. Add 180 when the bearing is under 180, and subtract 180 when it is 180 or more. Either way the answer must stay between 000 and 359.",
      "Bearings combine with triangle work. A ship leaves a port on 060° and sails 8 km, then turns and sails 5 km on 150°. Drawing the north line at each point gives the angle inside the triangle, which is usually not the bearing itself. Find the angle between the two legs, then use the cosine rule for the distance and the sine rule for the final bearing.",
      "The diagram carries the work, so draw it before calculating. Mark north at every point, put the start at the bottom, and label each leg with its bearing. A quick sketch shows whether the answer should be bigger or smaller than 180°, and that catches a reversed subtraction before it costs marks.",
      "Direction also has a scale, and the scale is a separate number. A bearing says where, not how far. A journey is described by both: 045° for 8 km. Keep the two apart in your working, because an answer in kilometres to a question about direction is a unit slip, not an arithmetic one.",
    ],
    traps: [
      {
        move: "\"Measure the angle anticlockwise from north, the short way round.\"",
        why: "Bearings turn clockwise, always. An anticlockwise turn of 45° and a clockwise turn of 315° end up facing the same way, so both describe the direction and only one is a bearing. Read the number off the clockwise side, even when the anticlockwise angle is smaller and easier to see.",
      },
      {
        move: "\"The way back is 045° as well, because it is the same road.\"",
        why: "The road is the same and the direction is opposite. Facing 045° means facing up and to the right; the way home faces down and to the left, which is 225°. The two bearings differ by 180°. Write both arrows on your sketch and the difference is visible.",
      },
      {
        move: "\"Write 45° and 225°, because the degrees sign says it is an angle.\"",
        why: "A bearing is written with three figures: 045° and 225°. The degrees sign is still used, and the leading zero is still required. Three figures is the convention that separates a bearing from an angle measured off some other line.",
      },
    ],
    usedFor:
      "Maps and navigation use bearings, and so does any route description. The sine and cosine rules turn a bearing and a distance into a position. Physics uses the same idea for a force at an angle, and computing uses it for the heading of a robot or a character on screen.",
    review: "unreviewed",
    provenance: "authored",
  },

  "proportional-graphs": {
    conceptId: "proportional-graphs",
    objective: "Tell direct from inverse proportion using a graph, a table or a rule.",
    intuition:
      "A taxi charges the same amount for every kilometre. Twice as far costs twice as much, and the graph of cost against distance is a straight line through zero. Now think of a fixed 12 km journey: at 60 km/h it takes 12 minutes, and at 120 km/h it takes 6. Double the speed, and the time halves. Two relationships, two different shapes, and the shape tells you which one you have.",
    idea: [
      "Direct proportion means one quantity is a constant multiple of the other: y = kx. Double x and y doubles; halve x and y halves. The graph is a straight line through the origin, and its gradient is k. A line that is straight but misses the origin is not direct proportion, because zero of one does not give zero of the other.",
      "Inverse proportion means the product is constant: y = k/x. Double x and y halves. The graph is a curve that falls steeply, then flattens, and it never touches either axis. It cannot touch them, because x = 0 would need a division by zero, and y = 0 would need k = 0, which is no relationship at all.",
      "A table is often faster than a graph. For each pair, divide: if y ÷ x is the same every time, the relationship is direct and that number is k. Or multiply: if x × y is the same every time, it is inverse and that product is k. One row that breaks the pattern means neither rule holds for the whole table.",
      "Read k from a single point only after the shape has told you the type. For direct proportion, k is y ÷ x at any point. For inverse, k is x × y. That is why the shape comes first: the same pair of numbers gives two different constants depending on which rule you apply, and only the graph says which rule is right.",
      "Real relationships obey the same test. Cost against quantity is direct while the price per item stays fixed. Speed against time for a fixed distance is inverse, because the distance is speed × time. Pressure and volume of a fixed amount of gas are inverse at constant temperature. Naming the constant, in its own units, is part of the answer.",
      "Do not judge by one point. Two points always fit some rule, and one point fits every rule. The claim needs several points, or the shape, or the constant checked twice. A graph drawn through the points is the quickest check that the relationship is not merely approximate.",
    ],
    traps: [
      {
        move: "\"The graph is a straight line, so it is direct proportion.\"",
        why: "Straight is not enough. Direct proportion must also pass through the origin, because zero of the input must give zero of the output. A taxi with a fixed £3 charge gives y = 3 + 2x: straight, and not proportional. Check where the line crosses the y-axis before naming the relationship.",
      },
      {
        move: "\"The inverse graph is a straight line going down.\"",
        why: "A falling straight line is y = c − mx, which is linear and not inverse. Inverse proportion is a curve, and the test is the product: x × y constant. Two points such as (2, 6) and (4, 3) have the same product, and no straight line through them would keep that product constant.",
      },
      {
        move: "\"Use the first row to find k, then apply it to everything.\"",
        why: "If the first row is a misread, every later answer inherits the error. Check k on two rows, ideally ones far apart, and only then use it. The constant is a claim about the whole table, so it deserves more than one test.",
      },
    ],
    usedFor:
      "Rates, exchange rates and recipe scaling are direct proportion. Speed, time and pressure–volume problems are inverse. Straight-line graphs build on the same gradient, and physics uses both shapes constantly. Recognising the shape is what decides which formula to reach for.",
    review: "unreviewed",
    provenance: "authored",
  },

  "number-bases": {
    conceptId: "number-bases",
    objective: "Read a number in any base and convert between base 2, base 10 and base 16.",
    intuition:
      "You have ten fingers, so ten became the size of a group. Count to nine, then start a new column: 10 means one group of ten. Nothing about the world forced that. A computer has two states, on and off, so its group size is two. Count 0, 1, then a new column: 10 in base two is two, not ten.",
    idea: [
      "A base is the size of the group that moves to the next column. In base 10 the columns are 1, 10, 100: powers of ten. In base 2 they are 1, 2, 4, 8: powers of two. The digit in a column counts how many of that column's value you have, and no digit may reach the base itself.",
      "Reading works the same way in every base: multiply each digit by its column value, then add. So 1101 in base two is 1×8 + 1×4 + 0×2 + 1×1, which is 8 + 4 + 0 + 1 = 13. The same digits in base ten are 1×1000 + 1×100 + 0×10 + 1×1 = 1101. The digits did not change; the columns did.",
      "Converting the other way divides repeatedly and reads the remainders upward. Take 13 and divide by 2: 13 = 6 remainder 1, 6 = 3 remainder 0, 3 = 1 remainder 1, 1 = 0 remainder 1. Stop when the quotient is 0. The remainders, read from the last to the first, are 1101.",
      "Why upward: the first remainder is the ones column, because the division took out groups of two. Each later remainder is a bigger column. Reading them in the order they were written puts the smallest column first, which is back to front. That single ordering rule is where most base conversion marks are lost.",
      "Base 16 uses the digits 0 to 9 and then A to F for ten to fifteen. It is used because one hex digit is exactly four binary digits: 1111 is F, and 1010 is A. So 1101 0110 splits into 1101 and 0110, which are D and 6, giving D6. Converting through hex is quicker than writing sixteen binary digits.",
      "Always check by converting back. Multiply out the answer in its own base and see whether you get the number you started with. If 1101 in base two should be 13, then 8 + 4 + 0 + 1 must come to 13, and it does. The check is short and it catches both a wrong digit and a wrong column.",
    ],
    traps: [
      {
        move: "\"1101 in base two is one thousand one hundred and one.\"",
        why: "The digits only mean thousands and hundreds in base ten. In base two the columns are 8, 4, 2, 1, so 1101 is 13. Read the base before reading the digits. A number's value comes from its columns, not from what the digits look like.",
      },
      {
        move: "\"Divide by the base and write the remainders in the order they come out.\"",
        why: "The first remainder is the ones column, so writing it first puts the number back to front. Read the remainders from the last one to the first. A quick conversion back will show the mistake at once, because the wrong order gives a much larger or smaller value.",
      },
      {
        move: "\"Convert to binary by using place values of ten and two side by side.\"",
        why: "Each base has its own columns: powers of ten for base ten, powers of two for base two. Mixing them produces a number that is in neither base. Work in one base at a time, and check the result by multiplying out in the base you ended in.",
      },
    ],
    usedFor:
      "Computing uses binary for everything a machine stores, and hex to write it compactly: colours, memory addresses and machine code. The same place-value reasoning explains scientific notation and standard form. Adding in another base uses the same carrying rule, with the base as the carry point.",
    review: "unreviewed",
    provenance: "authored",
  },

  ratio: {
    conceptId: "ratio",
    objective: "Compare two amounts with a ratio, share a total, and keep the parts straight.",
    intuition:
      "A squash bottle says one part juice to four parts water. That is five parts in the bottle, not four. Two bottles use two parts juice and eight parts water. The ratio stays the same, so the drink tastes the same.",
    idea: [
      "A ratio compares one part with another part. In 3 : 2 there are three parts of one thing and two of another. The parts must be the same size, or the comparison is not fair.",
      "Add the parts to find the whole. Three parts plus two parts make five parts. The whole is five parts, always the sum of the parts, never one part on its own.",
      "A fraction of the whole uses that total. The first share is 3/5 of the mixture. The second share is 2/5. The two fractions add to one, and that is a free check on your work.",
      "Equivalent ratios come from multiplying or dividing every part. Multiply 3 : 2 by four and you get 12 : 8. The mixture is bigger and the taste is unchanged.",
      "Adding the same number to both parts does not work. From 3 : 2, adding one gives 4 : 3. That is a different mixture, so never add to scale a ratio.",
      "To share an amount, divide by the number of parts. Share £84 in 5 : 2 by dividing by seven. One part is £12, so the shares are £60 and £24.",
    ],
    traps: [
      {
        move: "3 : 2 means the first share is 3/2 of the whole.",
        why: "3/2 compares one part with the other part, not with the whole. The whole is five parts, so the shares are 3/5 and 2/5. A share of a whole can never be more than the whole.",
      },
      {
        move: "1.5 m : 50 cm simplifies to 1.5 : 50.",
        why: "The first number counts metres and the second counts centimetres. Convert first: 1.5 m is 150 cm. Then 150 : 50 simplifies to 3 : 1.",
      },
      {
        move: "Divide £84 by 5, because five is in the ratio.",
        why: "The whole splits into seven parts, not five. Five is one share, not the total. Divide by the sum of the parts, then multiply each part.",
      },
    ],
    usedFor:
      "Recipes, paint mixing, maps and scale drawings all use ratios. Exchange rates and speed compare amounts the same way. Proportion, similar shapes and scale factors build on it.",
    review: "unreviewed",
    provenance: "authored",
  },

  proportion: {
    conceptId: "proportion",
    objective: "Say when two amounts rise together or trade off, and find the constant that links them.",
    intuition:
      "A taxi charges £2 for every kilometre. Twice as far costs twice as much. Now think of a 12 km trip. At 60 km/h it takes 12 minutes. At 120 km/h it takes six. One amount goes up, so the other goes down.",
    idea: [
      "Direct proportion means both amounts grow together. Double the first and the second doubles. The rule is y = kx, where k stays the same.",
      "The graph of direct proportion is a straight line through zero. Zero hours of work costs nothing. A line that starts above zero is not proportional, even when it is straight.",
      "Inverse proportion means one amount falls as the other rises. The rule is y = k/x. Double the speed and the time halves. The product x × y stays the same.",
      "A table gives the answer quickly. Divide y by x for each row. If every row gives the same number, the link is direct and that number is k.",
      "For inverse proportion, multiply instead. If x × y is the same every row, the link is inverse and the product is k. One row that breaks the pattern means neither rule fits.",
      "Name the constant with its units. Cost per kilogram, litres per minute, kilometres per hour. The units say what one step of the comparison means in the real world.",
    ],
    traps: [
      {
        move: "The graph is straight, so it is direct proportion.",
        why: "Straight is not enough. The line must also pass through zero. A taxi with a £3 call-out charge gives a straight line that misses zero, so it is not proportional.",
      },
      {
        move: "The inverse graph is a straight line going down.",
        why: "A falling straight line is not inverse proportion. Inverse is a curve, because the product stays fixed. Check by multiplying a pair of values from the table.",
      },
      {
        move: "One pair of numbers proves the relationship.",
        why: "Two points always fit some rule, and one point fits every rule. Check several rows, or check the shape of the graph, before naming the relationship.",
      },
    ],
    usedFor:
      "Rates, recipes, exchange rates and scale factors are direct. Speed against time and pressure against volume are inverse. Physics and chemistry use both shapes every week.",
    review: "unreviewed",
    provenance: "authored",
  },

  pythagoras: {
    conceptId: "pythagoras",
    objective: "Find a missing side of a right-angled triangle with a² + b² = c².",
    intuition:
      "A ladder leans on a wall. The wall, the ground and the ladder make a right-angled triangle. If you know the wall height and the ground distance, you can find the ladder length without measuring it. One rule does that.",
    idea: [
      "The theorem is a² + b² = c². It holds for every right-angled triangle. The longest side, c, is the hypotenuse, and it is opposite the right angle.",
      "The other two sides are the legs, a and b. The theorem says the square on the hypotenuse equals the two squares on the legs added. The two small areas add up to the large one.",
      "To find the hypotenuse, square the legs, add, then take the square root. Legs 6 and 8 give 36 + 64 = 100. The square root of 100 is 10, so the hypotenuse is 10.",
      "To find a leg, rearrange before you substitute. Subtract the known square from the square of the hypotenuse. A hypotenuse of 10 and a leg of 6 give 100 − 36 = 64, so the leg is 8.",
      "Decide which side you are finding before you start. If the answer is the longest side, you add. If it is shorter than the hypotenuse, you subtract. Reversing these is the commonest error.",
      "Keep units and rounding honest. The square root is often not a whole number. Write the answer to the accuracy the question asks for, and mark it as a length with its unit.",
    ],
    traps: [
      {
        move: "Add the squares and take the root, even when finding a leg.",
        why: "Adding gives the square of the hypotenuse, not the leg. Subtract when the hypotenuse is the known side. The leg must come out shorter than the hypotenuse.",
      },
      {
        move: "The hypotenuse is the side along the bottom.",
        why: "The hypotenuse is opposite the right angle, wherever it sits on the page. Find the right angle first, then take the side across from it.",
      },
      {
        move: "a + b = c, so 6 + 8 = 14.",
        why: "The theorem squares the sides; it does not add the lengths. 14 is longer than the true hypotenuse of 10, and a hypotenuse cannot be longer than that sum of squares allows. Square first, then add.",
      },
    ],
    usedFor:
      "Builders check square corners with a 3, 4, 5 triangle. Navigation and computer graphics use the same rule for distance. Trigonometry and the distance between two points start here.",
    review: "unreviewed",
    provenance: "authored",
  },

  "area-perimeter": {
    conceptId: "area-perimeter",
    objective: "Find the perimeter and the area of a shape, and say which one a question wants.",
    intuition:
      "A gardener fences a flower bed and then fills it with soil. The fence goes around the edge, so its length is the perimeter. The soil covers the inside, so the amount is the area. One shape, two questions, two answers.",
    idea: [
      "Perimeter is the distance around the edge. Add the length of every side. A 5 cm by 3 cm rectangle has a perimeter of 5 + 3 + 5 + 3 = 16 cm.",
      "Area is the amount of flat space inside. For a rectangle, multiply the two lengths. A 5 cm by 3 cm rectangle covers 5 × 3 = 15 square centimetres.",
      "The units differ, and the difference matters. Perimeter is a length in centimetres. Area is a surface in square centimetres, written cm². An area in cm is wrong.",
      "A triangle is half a rectangle. Multiply the base by the height, then halve. A triangle with base 6 cm and height 4 cm has an area of 12 cm².",
      "Perimeter and area do not move together. Two shapes can share a perimeter and have different areas. A 6 × 1 and a 4 × 3 rectangle both have perimeter 14, and their areas are 6 and 12.",
      "Read the question for its unit before you calculate. Metres of fencing means perimeter. Square metres of turf means area. Writing the unit makes the two hard to confuse.",
    ],
    traps: [
      {
        move: "Add the sides to find the area.",
        why: "Adding the sides gives the distance around, which is the perimeter. Area multiplies two lengths. Ask whether the answer is a length or a surface before you start.",
      },
      {
        move: "Write the area as 15 cm.",
        why: "Area counts squares, so the unit is squared: 15 cm². A single centimetre measures a line, not a surface. The unit shows which quantity you found.",
      },
      {
        move: "A bigger perimeter always means a bigger area.",
        why: "Perimeter and area are separate measures. Two shapes with the same perimeter can have different areas. Compare the numbers you know instead of guessing.",
      },
    ],
    usedFor:
      "Fencing, flooring, paint and turf are sold by these two measures. Volume adds a third dimension to the same idea. Compound shapes are split into rectangles and triangles, then added.",
    review: "unreviewed",
    provenance: "authored",
  },

  "angles-lines": {
    conceptId: "angles-lines",
    objective: "Find a missing angle on a straight line, at a point and between parallel lines.",
    intuition:
      "A door swings open. The corner of the room does not move. The open angle and the angle left over add to 90°. Straight lines and points work the same way. Angles fit together like pieces of a pie.",
    idea: [
      "Angles on a straight line add to 180°. A straight line is two right angles laid end to end. So a 120° angle leaves 60° beside it. Add the two and the total is 180°.",
      "Angles around a point add to 360°. A full turn is four right angles. Angles of 100°, 120° and 140° fill it exactly. Change one and the rest must still reach 360°.",
      "Angles in a triangle add to 180°. This is the straight-line fact folded up. The three corners of any triangle fit along a line. So two known angles give the third.",
      "Vertically opposite angles are equal. Two straight lines cross and make four angles. The angles across from each other match. The angles next to each other add to 180°.",
      "Parallel lines make matching angles. A line cutting across two parallel lines makes a Z shape. The inside corners of the Z are equal. These are called alternate angles.",
      "Write the reason beside the answer. Name the rule you used: straight line, around a point, triangle or alternate. A bare number is a guess in an exam.",
    ],
    traps: [
      {
        move: "Angles on a straight line add to 360°.",
        why: "A full turn is 360°. A straight line is half a turn, so angles on it add to 180°. If your answer is bigger than 180°, you used the full-turn rule.",
      },
      {
        move: "The angles in a triangle add to 360°.",
        why: "The three corners of a triangle fit on a straight line, so they add to 180°. A total of 360° would use the full circle instead.",
      },
      {
        move: "Alternate angles add to 180°.",
        why: "Alternate angles are the ones inside the Z. They are equal, not supplementary. The pair that adds to 180° inside parallel lines is the co-interior pair.",
      },
    ],
    usedFor:
      "Builders set corners, surveyors read bearings and designers turn shapes. Parallel-line angles prove a quadrilateral is a parallelogram. Trigonometry begins with a right angle of 90°.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 5, yMin: 0, yMax: 5,
        lines: [
          { from: [0, 2], to: [5, 2], label: "parallel" },
          { from: [0, 4], to: [5, 4] },
          { from: [0.5, 0.5], to: [4.5, 4.5], label: "transversal" },
        ],
        points: [{ at: [2, 2], label: "45°" }, { at: [4, 4], label: "45°" }],
      },
      caption:
        "A line cuts two parallel lines. The two marked angles sit in the same corner at each crossing, so both are 45°. Equal corners like this are the evidence that the lines stay parallel.",
    },
  },

  averages: {
    conceptId: "averages",
    objective: "Find the mean, median, mode and range, and pick the average a question needs.",
    intuition:
      "Five friends count their stickers: 3, 5, 5, 8, 14. The mean shares all the stickers out equally. The median is the middle number once they line up. The mode is the number seen most often. The range says how spread out they are.",
    idea: [
      "The mean shares the total equally. Add the values, then divide by how many there are. For 3, 5, 5, 8 and 14 the total is 35. Divide by five to get a mean of 7.",
      "The median is the middle value. Put the numbers in order first. With five values the third is the middle, which is 5. With an even count, average the two middle values.",
      "The mode is the value that appears most often. In 3, 5, 5, 8 and 14 the mode is 5. A set can have no mode, or several. The mode can be a word, such as a colour.",
      "The range measures spread. Subtract the smallest value from the largest. Here 14 − 3 = 11. The range is one number, not a pair of numbers.",
      "The mean is pulled by an outlier. Change 14 to 100 and the mean rises to 24.2. The median stays at 5. House prices are reported as a median for this reason.",
      "Choose the average the question needs. Use the median for skewed data and the mode for categories. Use the mean when every value should count, and say which you used.",
    ],
    traps: [
      {
        move: "The mean of 3, 5, 5, 8, 14 is 7.5.",
        why: "The total is 35 and there are five values, so the mean is 7. Divide by the number of values, not by the range or the largest value.",
      },
      {
        move: "The median of 3, 5, 14, 5, 8 is 14.",
        why: "The median needs the values sorted first. In order they are 3, 5, 5, 8, 14, so the middle value is 5. Sorting is part of the method.",
      },
      {
        move: "The range is the smallest and largest values.",
        why: "The range is one number: the gap between them. For 3 and 14 the range is 11. Two numbers written side by side are not a range.",
      },
    ],
    usedFor:
      "Averages describe test scores, rainfall, prices and sports results. Income and house prices use the median. The mean and the range together describe a whole data set.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "distribution",
        bins: [
          { label: "4", count: 1 }, { label: "5", count: 2 },
          { label: "6", count: 3 }, { label: "7", count: 1 },
        ],
        markers: [
          { at: 1.85, label: "mean 5.6", tone: "muted" },
          { at: 2, label: "median 6", tone: "accent" },
        ],
        xLabel: "value", yLabel: "frequency",
      },
      caption:
        "Seven values drawn as bars. The median 6 is the middle value. The mean 5.6 sits to its left, because the single 4 pulls the balance point down.",
    },
  },

  "data-charts": {
    conceptId: "data-charts",
    objective: "Read a bar chart, a pictogram and a line graph, and say what a chart hides.",
    intuition:
      "A bar chart of favourite sports shows football tallest. A pictogram uses small pictures instead of bars. A line graph joins points to show change over time. Each one answers a question faster than a table, and each one can mislead.",
    idea: [
      "Read the axes before the bars. One axis names the groups and the other gives the count. Check the scale: does one square mean 1, 2 or 10? A wrong scale changes every answer.",
      "A bar chart compares groups. The bars do not touch, because the groups are separate. The tallest bar is the most common choice. Read its value from the axis, not from the picture.",
      "A pictogram uses symbols and a key. The key says what one symbol is worth. Half a symbol means half that value. Count the symbols, then multiply by the key.",
      "A line graph shows change over time. The points sit on a continuous scale and the line joins them. A steep part means fast change. A flat part means no change.",
      "A broken axis makes small gaps look big. If the vertical axis starts at 90, a two-unit gap looks huge. Read the starting value before you compare two bars.",
      "Say what the chart does not show. A bar chart gives totals, not reasons. A line between two points may hide a fall in between. A good answer names the limit.",
    ],
    traps: [
      {
        move: "The tallest bar is the biggest value, whatever the axis says.",
        why: "The bar height is drawn to the axis scale. When the axis starts at 90, a small gap looks tall. Read the number on the axis, not the picture.",
      },
      {
        move: "Half a symbol in a pictogram means half a group.",
        why: "The key fixes what one symbol is worth. Half a symbol is half that value: with a key of 4 it is 2. Multiply by the key, then add the symbols.",
      },
      {
        move: "A line graph proves the value changed smoothly between the points.",
        why: "The line is a drawing choice; the data exist only at the points. Between them the value may have jumped. More readings would be needed to show that.",
      },
    ],
    usedFor:
      "Charts report attendance, sales, temperature and survey results. Newspapers use them to argue a point, so the scale matters. Statistics and spreadsheets build on these shapes.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "distribution",
        bins: [
          { label: "0–4", count: 2 }, { label: "5–9", count: 5 },
          { label: "10–14", count: 9 }, { label: "15–19", count: 4 },
          { label: "20–24", count: 1 },
        ],
        xLabel: "value", yLabel: "frequency",
      },
      caption:
        "A bar chart of a set of values. The tallest bar is the 10–14 group, with 9 values. The short bars at both ends are the few readings outside that group.",
    },
  },

  inequalities: {
    conceptId: "inequalities",
    objective: "Solve an inequality and show its answer on a number line.",
    intuition:
      "A lift holds at most 8 people. Write that as p ≤ 8. The answer is not one number; it is every number up to 8. An inequality describes a range, and its symbol says which end counts.",
    idea: [
      "An inequality compares two sides with <, >, ≤ or ≥. The open end of the symbol faces the larger side. So 5 < 9 and 9 > 5 say the same thing.",
      "Solve an inequality the way you solve an equation. Add or subtract the same amount on both sides. Multiply or divide by the same positive number. The answer is still a range.",
      "Multiplying or dividing by a negative number flips the symbol. From −2x < 6, divide by −2 to get x > −3. Test a value to check the direction of the arrow.",
      "Draw the answer on a number line. An open circle means the end value is not included. A filled circle means it is included. The arrow shows the side that works.",
      "Write the variable first. x ≥ 4 is easy to read, and 4 ≤ x says the same. Keep the same order in every line of working so a reader can follow.",
      "Check by substituting a value. Put x = 5 into x ≥ 4 and it works. Put x = 3 in and it fails. That test catches a flipped symbol before the exam does.",
    ],
    traps: [
      {
        move: "Divide by −2 and keep the symbol the same.",
        why: "Dividing by a negative number reverses the order. −2x < 6 becomes x > −3. Substitute a value to confirm which side works.",
      },
      {
        move: "x ≥ 4 means only the number 4.",
        why: "The symbol means 4 and every number above it. A single value is an equation's answer. A range is the inequality's answer.",
      },
      {
        move: "A filled circle means the end value is excluded.",
        why: "It is the other way round. A filled circle includes the end value and an open circle excludes it. The symbols ≤ and ≥ go with a filled circle.",
      },
    ],
    usedFor:
      "Budgets, speed limits, tolerances and run times are all ranges. Every condition in a program is an inequality. A graph of two variables uses inequalities to shade a region.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 6, yMin: 0, yMax: 1,
        points: [{ at: [2, 0.5], label: "2", open: true }],
        lines: [{ from: [2, 0.5], to: [6, 0.5], arrow: true, label: "x > 2" }],
        xLabel: "x",
      },
      caption:
        "The arrow marks every value greater than 2. The open circle at 2 shows that 2 itself is not in the set. A filled circle would include it.",
    },
  },

  sequences: {
    conceptId: "sequences",
    objective: "Find the rule for a sequence and use it to get any term.",
    intuition:
      "Odd numbers go 1, 3, 5, 7. Each step adds 2. The rule is 2n − 1, and n is the position. Put n = 10 in and you get 19 without writing ten numbers.",
    idea: [
      "A sequence is a list of numbers in order. Each term has a position: first, second, third. The rule links the position to the value.",
      "An arithmetic sequence adds the same amount each time. That amount is the common difference. In 3, 7, 11, 15 the difference is 4. The difference is the step from one term to the next.",
      "The nth term of an arithmetic sequence is dn + c. Here d is the common difference. The constant c makes the first term come out right. For 3, 7, 11, 15 the rule is 4n − 1.",
      "Check the rule on two terms. Put n = 1: 4 × 1 − 1 = 3. Put n = 4: 4 × 4 − 1 = 15. Two matching terms is good evidence, and a third is safer.",
      "A geometric sequence multiplies by the same amount. 2, 6, 18, 54 multiplies by 3 each time. Its rule uses a power, not a multiple: 2 × 3ⁿ⁻¹.",
      "To test whether a number belongs, solve the rule. Ask whether n comes out a whole number. For 4n − 1 = 99, n = 25, so 99 is in the sequence.",
    ],
    traps: [
      {
        move: "The nth term of 3, 7, 11, 15 is 4n + 3.",
        why: "Put n = 1 into 4n + 3 and you get 7, not 3. The rule must give the first term. 4n − 1 gives 3, so the constant is −1.",
      },
      {
        move: "The nth term of 3, 7, 11, 15 is 4n.",
        why: "4n gives 4, 8, 12, 16. Every answer is one too big. Compare 4n with the terms and subtract the gap of 1.",
      },
      {
        move: "Doubling each term is what makes a sequence geometric.",
        why: "A geometric sequence multiplies by a fixed number at every step. 2, 4, 8 doubles each time, so it is geometric. 2, 4, 6 does not.",
      },
    ],
    usedFor:
      "Sequences describe savings plans, shape patterns and timetables. The same rule idea runs in spreadsheets and in programming loops. Later work on series adds them up.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 5,
        yMin: 0,
        yMax: 16,
        points: [{ at: [1, 3] }, { at: [2, 7] }, { at: [3, 11] }, { at: [4, 15] }],
      },
      caption:
        "The terms 3, 7, 11 and 15 drawn against their position. The points sit on one straight line, because each step adds the same 4. The line rises steadily. A geometric sequence would curve upwards instead of running straight.",
    },
  },

  "standard-form": {
    conceptId: "standard-form",
    objective: "Write very large and very small numbers in standard form, and back again.",
    intuition:
      "The distance to the Sun is about 150,000,000 km. That is long to read and easy to miscount. Standard form writes it as 1.5 × 10⁸. The power counts the places the point moved.",
    idea: [
      "Standard form is a number from 1 up to 10 times a power of ten. 3.2 × 10⁴ is standard form. 32 × 10³ is not, because 32 is above 10.",
      "A positive power means a large number. The power counts the places the point moves right. 3.2 × 10⁴ becomes 32,000, which is four places.",
      "A negative power means a small number. The point moves left instead. 2.5 × 10⁻³ becomes 0.0025, which is three places left of 2.5. Move right for a large number, and left for a small one.",
      "For a large number, put the point after the first digit. 150,000,000 becomes 1.5, with eight places moved. So the answer is 1.5 × 10⁸.",
      "For a small number, put the point after the first non-zero digit. 0.00042 becomes 4.2, with four places moved. So it is 4.2 × 10⁻⁴.",
      "To multiply, multiply the front numbers and add the powers. To divide, divide the fronts and subtract the powers. Adjust the front number if it leaves the range from 1 to 10.",
    ],
    traps: [
      {
        move: "32 × 10³ is standard form.",
        why: "The front number must be at least 1 and below 10. Here 32 is too big. Write it as 3.2 × 10⁴, moving one place into the power.",
      },
      {
        move: "0.00042 is 42 × 10⁻⁵ in standard form.",
        why: "42 is above 10, so this is not standard form. 0.00042 is 4.2 × 10⁻⁴, with the front number between 1 and 10.",
      },
      {
        move: "A negative power makes the number negative.",
        why: "The power says which way the point moves, not the sign of the number. 2.5 × 10⁻³ is 0.0025, which is positive and small.",
      },
    ],
    usedFor:
      "Science uses standard form for atoms, distances and huge counts. Computers store very large and very small values the same way. Exams ask for an answer in standard form to a set accuracy.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "flow",
        nodes: [
          { id: "form", label: "3.2 × 10⁴", kind: "start" },
          { id: "move", label: "move the point 4 places", detail: "the power of ten counts the places" },
          { id: "plain", label: "32,000", kind: "end" },
        ],
        edges: [{ from: "form", to: "move" }, { from: "move", to: "plain" }],
      },
      caption:
        "One number, two ways. The power of ten says how far the point moves. Four positive places turn 3.2 into 32,000. A negative power moves the point left instead, and that makes a small number.",
    },
  },

  simultaneous: {
    conceptId: "simultaneous",
    objective: "Solve two equations at once, and check the pair in both.",
    intuition:
      "Two straight lines cross at one point. That point is the only pair of values that fits both equations. Solving simultaneous equations means finding that crossing point with algebra.",
    idea: [
      "Two equations with two unknowns are solved together. The answer is a pair, written x = 3, y = 2. One value alone is not the answer.",
      "Add the equations when one unknown has opposite signs. x + y = 5 and x − y = 1 add to 2x = 6, so x = 3. The opposite signs cancel when the equations are added.",
      "Subtract when the coefficients of an unknown are the same. Check each sign as you go. Subtracting 2x + 3y from 5x + 3y leaves 3x.",
      "Substitute the value you found into either equation. Put x = 3 into x + y = 5 and you get y = 2. The pair is (3, 2).",
      "Check the pair in the other equation. Put x = 3 and y = 2 into x − y = 1 and the result is 1. Both equations must hold.",
      "On a graph, the answer is where the lines cross. Parallel lines never cross, so those equations have no solution. One line on another gives infinitely many.",
    ],
    traps: [
      {
        move: "Subtracting 2x + 3y from 5x + 3y gives 3x, so the right side is left alone.",
        why: "Check the signs term by term: 5x − 2x = 3x, and 3y − 3y = 0. The right side must be subtracted too, or the equation changes.",
      },
      {
        move: "x = 3 is the answer to x + y = 5 and x − y = 1.",
        why: "The answer needs both values. With x = 3, y = 2. Writing one value leaves the question half answered.",
      },
      {
        move: "The pair fits the first equation, so checking one is enough.",
        why: "A pair can fit one equation and fail the other. Check both, because the solution is the pair that fits them together.",
      },
    ],
    usedFor:
      "Simultaneous equations solve mixture, ticket and speed problems. Two real relationships on a graph cross at the answer. Later work solves three unknowns the same way.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        xLabel: "x",
        yLabel: "y",
        lines: [
          { from: [0, 1], to: [5, 6], label: "y = x + 1" },
          { from: [0, 5], to: [5, 0], label: "y = -x + 5" },
        ],
      },
      caption:
        "Two lines that cross at (2, 3). That point sits on both lines, so x = 2 and y = 3 solve both equations at once. No other point is on both lines. The pair is the only solution.",
    },
  },

  "trig-identity": {
    conceptId: "trig-identity",
    objective: "Use sin²θ + cos²θ = 1 and tanθ = sinθ / cosθ to simplify expressions.",
    intuition:
      "Take a right triangle with hypotenuse 1. The two shorter sides are sinθ and cosθ. Pythagoras says their squares add to 1. That one fact proves the first identity.",
    idea: [
      "The identity sin²θ + cos²θ = 1 holds for every angle. It comes from Pythagoras on a triangle with hypotenuse 1. The square of sin plus the square of cos is always 1.",
      "The identity tanθ = sinθ / cosθ holds as well. Tan is opposite over adjacent. Dividing sin by cos cancels the hypotenuse, which leaves the same ratio.",
      "Use the first identity to find one value from the other. If sinθ = 0.6, then cos²θ = 1 − 0.36 = 0.64. So cosθ = 0.8 in the first quadrant.",
      "Watch the signs in other quadrants. The square of cos is 0.64 either way. The value itself may be 0.8 or −0.8, so the quadrant decides.",
      "Simplify by replacing a whole expression. sin²θ + cos²θ becomes 1, so 3sin²θ + 3cos²θ becomes 3. Look for the pair before you expand anything.",
      "Prove an identity by changing one side only. Start with the messier side and work until it matches the other. Do not move terms across the equals sign.",
    ],
    traps: [
      {
        move: "sin²θ + cos²θ = 1 means sinθ + cosθ = 1.",
        why: "The identity squares each value first. sin 30° + cos 30° is about 1.37, not 1. Squaring changes the answer, so the plain sum is not fixed.",
      },
      {
        move: "sin²θ means sin(θ²).",
        why: "The square belongs to the value of sin, not to the angle. sin²θ means (sinθ)². Write the bracket when you are unsure.",
      },
      {
        move: "Divide both sides by cos²θ to prove the identity.",
        why: "Changing both sides at once can hide a mistake, because a false statement can be made to look true. Work one side into the other.",
      },
    ],
    usedFor:
      "These identities simplify expressions in physics and calculus. They turn sine into cosine in wave problems. Exam proofs ask for one side changed into the other.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 6,
        xLabel: "x",
        yLabel: "y",
        lines: [
          { from: [0, 0], to: [5, 5], label: "y = x" },
          { from: [0, 6], to: [6, 0], label: "y = 6 − x" },
        ],
      },
      caption:
        "Two graphs of the same angle's sine and cosine. They cross where sinθ = cosθ. That happens at 45° in the first quadrant. The crossing is the angle where both values are equal. There is one crossing in each 360° turn.",
    },
  },

  "circle-theorems": {
    conceptId: "circle-theorems",
    objective: "Find angles in a circle from the arc, the centre and the same segment.",
    intuition:
      "Draw a circle and mark two points on it. The angle at the centre is wide. An angle at the edge on the same arc is half as wide. Every angle in the same segment is equal, wherever its point sits on that arc.",
    idea: [
      "An arc is a piece of the circle. A chord joins two points on it. The angle at the centre stands on one arc, and it is twice any angle at the edge on the same arc. A 120° centre angle gives 60° at the edge.",
      "Angles in the same segment are equal. Two points at the edge on the same side of a chord see the same arc. Their angles match, even though the points differ. Drawing both makes the equality visible.",
      "A triangle drawn in a semicircle has a right angle. The diameter is a 180° arc, and the edge angle is half of that, so 90°. This angle-in-a-semicircle rule is a special case of the centre rule.",
      "A cyclic quadrilateral fills all four corners of a circle. Its opposite angles add to 180°. Check one pair with numbers: 80° and 100° are opposite and supplementary. That pair is a quick exam test.",
      "A tangent meets the radius at a right angle. The tangent touches the circle at one point only. The radius drawn to that point is perpendicular to it, so both make 90° and give right triangles.",
      "Two tangents from one outside point are equal in length. They also make equal angles at the centre. That turns a circle problem into two matching right triangles, with the same names for the parts.",
    ],
    traps: [
      {
        move: "The angle at the centre is half the angle at the edge.",
        why: "It is the other way round: the centre angle is twice the edge angle on the same arc. A 120° centre angle gives 60° at the edge, so the centre one is larger.",
      },
      {
        move: "Two angles on the same arc differ when the points are far apart.",
        why: "Angles in the same segment are equal wherever the point sits on the arc. Only the arc decides the size. Slide the point along the arc and the angle does not change.",
      },
      {
        move: "A cyclic quadrilateral has opposite angles adding to 360°.",
        why: "Opposite angles add to 180°, and all four add to 360°. Check one pair: 80° + 100° = 180°. A pair summing to 360° would leave nothing for the other two corners.",
      },
    ],
    usedFor:
      "Circle rules find angles in wheels, arches, gears and camera lenses. Navigation fixes a position from two bearings and a circle. Proof questions in exams chain these rules together.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "circle",
        points: [
          { angle: 0, label: "A" }, { angle: 90, label: "B" },
          { angle: 180, label: "C" },
        ],
        chords: [[0, 1], [1, 2], [0, 2]],
        radii: [0, 1],
        angles: [
          { at: "center", from: 0, to: 1, label: "2θ", radius: 34 },
          { at: 2, from: 0, to: 1, label: "θ", radius: 27 },
        ],
        centerLabel: "O",
      },
      caption:
        "A chord AB with the two radii to A and B. The angle at the centre O is marked 2θ. The angle at C, on the same arc, is marked θ. The centre angle is twice the angle at the edge.",
    },
  },

  "sim-equations-quad": {
    conceptId: "sim-equations-quad",
    objective: "Solve a line and a curve together, and find every point they share.",
    intuition:
      "A straight line can cut a curve twice. Each crossing is a solution, so the answer often has two pairs. Missing the second crossing is the usual error, and a sketch shows where it hides.",
    idea: [
      "A line and a curve can meet at no point, one point or two. A line and a quadratic curve meet twice at most. Each meeting point gives an x and a y that fit both equations.",
      "Substitute the line into the curve to make one equation. If y = x − 1, put x − 1 where y belongs. The result is a quadratic in x alone, and its roots are the x values you need.",
      "Rearrange to zero before you factorise. The quadratic x² − 4x + 3 gives (x − 1)(x − 4). So x = 1 or x = 4, and both values are answers rather than one.",
      "Find the y value for each x. Substitute both values back into the simpler equation, which is the line. x = 1 gives y = 0, and x = 4 gives y = 3, so the pairs are (1, 0) and (4, 3).",
      "A quadratic can have two roots, one repeated root or none. A repeated root means the line touches the curve at a single point. No real roots means the line and the curve never meet.",
      "Sketch the two graphs to check the count. The curve and the line should cross where the algebra says. A crossing missing from the sketch usually means a lost root.",
    ],
    traps: [
      {
        move: "x = 1 is the solution to y = x − 1 and y = x² − 4x + 3.",
        why: "There are two solutions: (1, 0) and (4, 3). A quadratic usually gives two x values, and each needs a y value. One pair answers half the question.",
      },
      {
        move: "Divide the quadratic by x to simplify it.",
        why: "Dividing by x throws away the root x = 0 and changes the equation. Factorise or use the formula instead, so every root the quadratic has is kept.",
      },
      {
        move: "Keep only the positive root of x² − 4x + 3.",
        why: "Both roots here are positive, 1 and 4. A negative root still counts when it appears, because a crossing can sit left of the y-axis.",
      },
    ],
    usedFor:
      "This finds where a thrown ball meets a slope or a fence. Economics uses it where cost and revenue cross twice. Later work solves a line with a circle the same way.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0,
        xMax: 5,
        yMin: -1,
        yMax: 8,
        xLabel: "x",
        yLabel: "y",
        curve: { a: 1, b: -4, c: 3 },
        lines: [{ from: [0, -1], to: [5, 4], label: "y = x - 1" }],
      },
      caption:
        "The curve y = x² − 4x + 3 and the line y = x − 1. They meet at two points, (1, 0) and (4, 3). Both points fit both equations, so the answer is the pair of pairs.",
    },
  },

  volume: {
    conceptId: "volume",
    objective: "Find the volume of a cuboid, a prism and a cylinder, and keep the unit cubed.",
    intuition:
      "A box holds small cubes. Count them and you have the volume. A 4 cm by 2 cm by 3 cm box holds 24 cubes of 1 cm³. Volume is the space inside, so its unit is cubed.",
    idea: [
      "Volume measures the space inside a solid. A cuboid's volume is length × width × height. For 4 cm, 2 cm and 3 cm the answer is 24 cm³.",
      "The unit is cubed, because three lengths were multiplied. 24 cm³ means twenty-four cubes of 1 cm. Writing 24 cm describes a length, not a space.",
      "A prism has the same cross-section all the way through. Its volume is the area of that face times the length. A triangular prism with face area 12 cm² and length 5 cm holds 60 cm³.",
      "A cylinder is a prism with a circular face. The face area is πr², so the volume is πr²h. With r = 3 cm and h = 10 cm the volume is about 283 cm³.",
      "Convert the units before you multiply. 1 m = 100 cm, so 1 m³ = 1,000,000 cm³. A box of 2 m by 50 cm by 40 cm is 0.4 m³, which is 400,000 cm³.",
      "A capacity in litres is a volume in disguise. 1 litre is 1,000 cm³, and 1 m³ is 1,000 litres. Check the unit the question asks for before you finish.",
    ],
    traps: [
      {
        move: "The volume of a 4 cm by 2 cm by 3 cm box is 24 cm.",
        why: "Three lengths were multiplied, so the unit is cubed: 24 cm³. A plain centimetre measures a line, and volume is not a line.",
      },
      {
        move: "A 2 m by 50 cm by 40 cm box has volume 2 × 50 × 40 = 4,000.",
        why: "The lengths use different units, so they cannot be multiplied as they stand. Convert first: 200 × 50 × 40 = 400,000 cm³, which is 0.4 m³.",
      },
      {
        move: "A cylinder's volume is 2πr × h.",
        why: "2πr is the distance round the circle, which is a length. Volume needs the area of the face, πr², multiplied by the height.",
      },
    ],
    usedFor:
      "Packaging, tanks, concrete and medicine doses all use volume. Capacity in litres follows the same arithmetic. Density later divides mass by this volume.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 6, yMin: 0, yMax: 5,
        lines: [
          { from: [0, 0], to: [4, 0], label: "4 cm" },
          { from: [4, 0], to: [4, 3], label: "3 cm" },
          { from: [4, 3], to: [0, 3] },
          { from: [0, 3], to: [0, 0] },
          { from: [1, 1], to: [5, 1], label: "2 cm" },
          { from: [5, 1], to: [5, 4] },
          { from: [5, 4], to: [1, 4] },
          { from: [1, 4], to: [1, 1] },
          { from: [0, 0], to: [1, 1] }, { from: [4, 0], to: [5, 1] },
          { from: [4, 3], to: [5, 4] }, { from: [0, 3], to: [1, 4] },
        ],
      },
      caption:
        "A cuboid with its three edges labelled 4 cm, 2 cm and 3 cm. Multiplying them gives 4 × 2 × 3 = 24 cm³, the number of cubes of 1 cm that fill it. That count is the space inside the box.",
    },
  },

  "trig-ratios": {
    conceptId: "trig-ratios",
    objective: "Choose sine, cosine or tangent from the sides you know in a right triangle.",
    intuition:
      "A ramp rises 3 metres over 4 metres along the ground. Those two lengths fix the angle at the bottom. Trigonometry names the link: tangent of the angle is opposite over adjacent.",
    idea: [
      "A right triangle has three sides and a marked angle. The hypotenuse is opposite the right angle. The opposite side faces the marked angle, and the adjacent side sits beside it.",
      "The three ratios compare those sides. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent, all for the marked angle.",
      "Choose the ratio by the sides you have. Two sides are known and one is wanted, so name them, then pick the ratio holding all three. That choice is the whole method.",
      "The tangent of 36.9° is about 3/4. Inversing the ratio gives the angle back, because tan⁻¹(0.75) is about 36.9°. One calculator key does the inverse step.",
      "Keep the calculator in degrees for angle questions. Radians give a different answer for the same ratio. Check with a known value: sin 30° is 0.5 in degrees.",
      "Label the triangle before calculating. Write H, O and A on the sketch, then write the ratio. That order stops the wrong side being used in the wrong place.",
    ],
    traps: [
      {
        move: "Sine is opposite over adjacent.",
        why: "Sine is opposite over hypotenuse. Opposite over adjacent is tangent. Write SOH CAH TOA once and check the middle letter each time.",
      },
      {
        move: "The hypotenuse is the side next to the marked angle.",
        why: "The hypotenuse is opposite the right angle and is the longest side. The side next to the marked angle is the adjacent one, which is shorter.",
      },
      {
        move: "Leave the calculator in radians because it was already set there.",
        why: "Degrees and radians give different answers for one ratio. An angle in degrees needs degree mode. sin 30° is 0.5, but in radians it is about −0.99.",
      },
    ],
    usedFor:
      "Surveyors, pilots and roofers use these ratios every day. Physics uses them to split a force into parts. The sine and cosine rules extend the same idea past right angles.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "right-triangle", legA: 3, legB: 4, labelA: true, labelB: true, labelC: false },
      caption:
        "A right triangle with legs 3 and 4 and hypotenuse 5. Standing at the marked angle, the opposite side is 3 and the adjacent side is 4. The tangent of that angle is 3/4.",
    },
  },

  functions: {
    conceptId: "functions",
    objective: "Read a function as a rule, a table and a graph, and test whether a graph is a function.",
    intuition:
      "A drinks machine takes a button and gives one drink. Press the same button twice and the same drink comes out. A function keeps that promise: one input, one output.",
    idea: [
      "A function is a rule from an input to exactly one output. Write it f(x) = 2x + 1, so each x has one f(x). Put in 3 and you always get 7.",
      "A table lists the pairs. For f(x) = 2x + 1, x = 0, 1 and 2 give 1, 3 and 5. A graph plots the same pairs as points.",
      "A straight-line function changes by a constant amount. Each step of 1 in x adds 2 in y, because 2 is the multiplier. That constant step keeps the graph straight.",
      "A curve can still be a function. f(x) = x² gives one output for each input, and the graph is a U shape. Every vertical line meets it once.",
      "A graph is a function when no vertical line meets it twice. A circle fails that test, because one x has two y values. The test is quick and decisive.",
      "The domain is the set of allowed inputs, and the range is the set of outputs. For f(x) = √x the domain is x ≥ 0, because a negative number has no real square root.",
    ],
    traps: [
      {
        move: "A circle's graph is a function because the shape is closed.",
        why: "A vertical line through a circle cuts it twice, so one input has two outputs. A function gives exactly one output per input, whatever the shape looks like.",
      },
      {
        move: "f(x) = x² is not a function because its graph curves.",
        why: "Curving does not matter; one output per input does. Every vertical line meets y = x² once, so the graph is a function.",
      },
      {
        move: "The domain of f(x) = √x is every real number.",
        why: "The square root of a negative number is not real. So the domain stops at x ≥ 0, and the range is f(x) ≥ 0.",
      },
    ],
    usedFor:
      "Functions model cost per item, speed against time and temperature by hour. Spreadsheets use them in every formula. Later work composes one function with another and reverses it.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 5, yMin: 0, yMax: 12,
        xLabel: "x", yLabel: "f(x)",
        lines: [{ from: [0, 1], to: [5, 11], label: "f(x) = 2x + 1" }],
      },
      caption:
        "The graph of f(x) = 2x + 1 drawn against x and f(x). At x = 2 the output is 5. Each input has exactly one point on the line, which is what makes the rule a function.",
    },
  },

  "tree-diagrams": {
    conceptId: "tree-diagrams",
    objective: "Use a tree diagram to find the probability of two events, with and without replacement.",
    intuition:
      "Two draws from a bag make four routes. Each route is a pair of branches, and its chance is the product of the two. Add the routes that answer the question.",
    idea: [
      "A tree diagram shows the stages from left to right. Each branch is one outcome, labelled with its probability. The branches leaving one node always add to 1, so the labels can be checked at a glance.",
      "Multiply along a path to get one combined outcome. Red then blue is 3/5 × 2/4 = 3/10 when a red counter has just left the bag.",
      "Add the paths that answer the question. Red then blue plus blue then red gives both orders, so the total is 3/10 + 3/10 = 3/5.",
      "Without replacement the second fraction changes. The bag holds one fewer counter, and the drawn colour holds one fewer too.",
      "With replacement the fractions stay the same. Put the counter back, and the second draw repeats the first probabilities. Red then red is then 3/5 × 3/5 = 9/25, not 3/10.",
      "Check that the whole tree sums to 1. All the paths together use the whole chance, so a total away from 1 signals a slip.",
    ],
    traps: [
      {
        move: "Multiply one path's branches, then add the other paths to get that one path.",
        why: "One path is a product, not a product plus others. Adding paths answers a question about either order, which is a different question.",
      },
      {
        move: "The second draw is still 3/5 without replacement, because the bag has not changed.",
        why: "Without replacement the bag has changed: 4 counters, and 2 red if a red went. The second fraction must use the new counts.",
      },
      {
        move: "Add the probabilities along a single path.",
        why: "Along one path the stages happen together, so multiply. Adding can give a number above 1, and no single route can be more than certain.",
      },
    ],
    usedFor:
      "Tree diagrams answer questions about medical tests and quality checks. Games and insurance use the same products and sums. Sampling without replacement depends on the changed fraction.",
    review: "unreviewed",
    provenance: "authored",
  },

  "scatter-correlation": {
    conceptId: "scatter-correlation",
    objective: "Describe a scatter graph by its correlation, and say what the pattern cannot prove.",
    intuition:
      "Taller people tend to weigh more. Plot height against weight and the dots climb to the right. That pattern is correlation, and it does not prove that one causes the other.",
    idea: [
      "A scatter graph plots one variable against another, one dot per case. Each dot is a person, a town or a day. The pattern of dots is what you read.",
      "Positive correlation means the dots rise to the right. Negative correlation means they fall. No pattern means the two variables do not move together.",
      "The strength is how close the dots sit to a line. A tight line is strong and a loose cloud is weak. An outlier is a single dot far from the rest.",
      "Correlation does not prove cause. Ice cream sales and drownings rise together, but warm weather causes both. A third variable explains the pair.",
      "The line of best fit shows the trend. It passes through the middle of the dots, with about as many above as below, and it is used to predict.",
      "A prediction outside the plotted range is a guess. The pattern may not continue past the data, so extrapolation is weaker than a reading inside it.",
    ],
    traps: [
      {
        move: "A strong correlation proves that one variable causes the other.",
        why: "A pattern shows that the two move together, not why. A third factor such as weather or income can drive both, so a claim about cause needs more evidence.",
      },
      {
        move: "An outlier may be ignored because it spoils the line.",
        why: "An outlier may be a measurement error or a real case. Check it and say why it is left out; deleting it silently changes the story the data tells.",
      },
      {
        move: "The line of best fit must pass through the first and last dots.",
        why: "It follows the whole cloud, with as many dots above as below. Forcing it through the end dots tilts it away from the trend.",
      },
    ],
    usedFor:
      "Scatter graphs test links in science, business and public health. Exam questions ask for a description and a warning about cause. Later work measures the strength with a correlation coefficient.",
    review: "unreviewed",
    provenance: "authored",
  },

  transformations: {
    conceptId: "transformations",
    objective: "Describe a translation, rotation, reflection and enlargement, and scale an area by the factor squared.",
    intuition:
      "Slide a shape across the page and nothing changes size. Double every length and the area goes up four times, not two. Scale factors work on areas squared.",
    idea: [
      "A translation slides a shape without turning it. Every point moves the same distance in the same direction. Lengths, angles and area stay the same.",
      "A reflection flips a shape over a line. Each point and its image sit the same distance from the mirror line. The shape stays congruent.",
      "A rotation turns a shape about a point. State the centre, the angle and the direction. The shape keeps its size and shape.",
      "An enlargement changes size from a centre by a scale factor. A factor of 2 doubles every length. A factor between 0 and 1 shrinks the shape.",
      "Area scales by the square of the factor. Doubling the lengths gives four times the area, and tripling gives nine times. A 2 cm square becomes 4 cm and 16 cm².",
      "A negative scale factor puts the image on the other side of the centre. The shape also turns through 180°, so check the position as well as the size.",
    ],
    traps: [
      {
        move: "Doubling the sides of a shape doubles its area.",
        why: "Each length doubles, so the area grows by 2 × 2 = 4. A 2 cm by 3 cm rectangle of 6 cm² becomes 4 cm by 6 cm, which is 24 cm².",
      },
      {
        move: "A reflection changes the size of the shape.",
        why: "A reflection keeps every length and angle, so the image is congruent. Only the position and the orientation change.",
      },
      {
        move: "A rotation moves a shape to a new place without a centre.",
        why: "A rotation needs a centre, an angle and a direction. Without the centre, the same turn gives a different image.",
      },
    ],
    usedFor:
      "Design software, maps and wallpaper patterns use these moves. Enlargement explains scale models and similar shapes. Area scaling matters for paint, tiles and fabric.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 6, yMin: 0, yMax: 5,
        lines: [
          { from: [0, 0], to: [2, 0] }, { from: [2, 0], to: [0, 2] }, { from: [0, 2], to: [0, 0] },
          { from: [2, 1], to: [4, 1] }, { from: [4, 1], to: [2, 3] }, { from: [2, 3], to: [2, 1] },
          { from: [1, 0.5], to: [3, 1.5], arrow: true, label: "translation" },
        ],
        points: [{ at: [0, 0], label: "A" }, { at: [2, 1], label: "A′" }],
      },
      caption:
        "A triangle with corners at (0, 0), (2, 0) and (0, 2), and its image moved by the arrow. Point A has moved to A′. Every length and angle is unchanged, so the image is congruent.",
    },
  },

  vectors: {
    conceptId: "vectors",
    objective: "Add, subtract and scale vectors, and describe one by its size and direction.",
    intuition:
      "A walk to school can be two moves: 3 east, then 4 north. One arrow from start to finish makes the same journey. A vector holds a size and a direction.",
    idea: [
      "A vector has a size and a direction. Write it as a column, such as 3 above 4, or as an arrow. The arrow shows the direction and its length gives the size.",
      "Adding vectors puts them tip to tail. (3, 4) plus (1, 2) gives (4, 6), because each part adds to its own part. The arrow from start to end is the sum.",
      "Subtracting a vector reverses its arrow. a − b is a plus the reverse of b. In columns, subtract the parts: (3, 4) − (1, 2) = (2, 2).",
      "A scalar multiplies both parts. 2(3, 4) = (6, 8), so the arrow doubles in length and keeps its direction. A negative scalar reverses the arrow.",
      "The size of (3, 4) is 5, because 3² + 4² = 25 and the square root of 25 is 5. That is Pythagoras on the two parts, and it gives the arrow's length.",
      "Equal vectors share a size and a direction, wherever they sit. Position does not decide the vector, so two parallel arrows of equal length are the same one.",
    ],
    traps: [
      {
        move: "The vector (3, 4) has size 7, because 3 + 4 = 7.",
        why: "Size uses the squares: 3² + 4² = 25, so the size is 5. Adding the parts gives a number with no meaning for an arrow.",
      },
      {
        move: "Vector subtraction gives the same answer whichever vector comes first.",
        why: "Order matters. a − b is not b − a, and the two arrows point opposite ways. Keep the first vector first in every part.",
      },
      {
        move: "A vector's position on the page changes which vector it is.",
        why: "A vector is size and direction only. Move the arrow without turning or stretching it and it is the same vector.",
      },
    ],
    usedFor:
      "Vectors describe forces, velocity and displacement in physics. Games use them for movement. Maps and navigation add them to reach a chosen point.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "axes",
        xMin: 0, xMax: 5, yMin: 0, yMax: 5,
        lines: [
          { from: [1, 1], to: [4, 2], arrow: true, label: "a" },
          { from: [1, 1], to: [2, 4], arrow: true, label: "b" },
          { from: [1, 1], to: [5, 5], arrow: true, label: "a + b" },
          { from: [4, 2], to: [5, 5], dashed: true },
          { from: [2, 4], to: [5, 5], dashed: true },
        ],
      },
      caption:
        "A vector carries a length and a direction. Laying a and b head to tail gives a + b. The dashed sides complete the parallelogram, so adding in either order reaches the same point.",
    },
  },

  "probability-basics": {
    conceptId: "probability-basics",
    objective: "Find the chance of one event, and check that the outcomes of that event add to 1.",
    intuition:
      "A bag holds 3 red and 5 blue counters. Pull one out blind and red is less likely than blue. Chance counts the wanted outcomes against all of them.",
    idea: [
      "The chance of an event is the number of wanted outcomes over the number possible. With 3 red and 5 blue counters, P(red) = 3/8.",
      "A chance lies between 0 and 1. Zero means impossible, 1 means certain, and 1/2 means an even split. A number above 1 or below 0 is not a chance at all, so check the range every time.",
      "The outcomes of one event add to 1, because between them they cover every case. P(red) + P(blue) = 3/8 + 5/8 = 1. That total is a free check on every answer you give.",
      "The complement is everything the event is not. P(not red) = 1 − P(red) = 5/8 here. Use it when the opposite is easier to count.",
      "Fractions, decimals and percentages describe the same chance. 3/8 = 0.375 = 37.5%. Give the form the question asks for, and convert back to check that the value stayed the same.",
      "A fair dice has six equally likely outcomes. P(a 4) = 1/6, and P(even) = 3/6 = 1/2, because three faces are even. Count the faces that fit.",
    ],
    traps: [
      {
        move: "The bag has 3 red and 5 blue, so P(blue) = 3/8 too.",
        why: "Blue has 5 counters, not 3, so P(blue) = 5/8. The wrong answer gives 3/8 + 3/8 = 3/4, which leaves 1/4 of the whole chance unaccounted for.",
      },
      {
        move: "A chance of 1.2 is possible when an event nearly always happens.",
        why: "A chance cannot pass 1. The whole set of outcomes is 1, so an answer above 1 means the counts or the total went wrong.",
      },
      {
        move: "P(not red) has no link to P(red).",
        why: "The two are complements, so together they cover every outcome. P(not red) = 1 − P(red), which is 5/8 here.",
      },
    ],
    usedFor:
      "Probability underlies weather forecasts, insurance and medical tests. Games and lotteries use it to price a ticket. Later work combines two events with a tree.",
    review: "unreviewed",
    provenance: "authored",
  },

  "circle-geometry-adv": {
    conceptId: "circle-geometry-adv",
    objective: "Use the alternate segment and intersecting chord rules to find angles and lengths.",
    intuition:
      "A tangent touches a circle at one point. The angle between the tangent and a chord equals the angle in the opposite segment. Two chords crossing inside split lengths by equal products.",
    idea: [
      "The alternate segment rule links a tangent angle to an angle in the circle. The angle between the tangent and a chord equals the angle in the alternate segment.",
      "The tangent–chord angle is taken at the point of contact. The angle in the alternate segment stands on the same chord from the other side of it.",
      "Two chords crossing inside a circle split into parts. The product of the two parts of one chord equals the product of the parts of the other.",
      "Take chords of 4 cm and 6 cm crossing. They multiply to 24, so the other chord's parts multiply to 24 too. A part of 3 cm leaves 8 cm.",
      "A tangent and a secant from one outside point follow the same pattern. The tangent squared equals the whole secant times its outside part.",
      "Take a tangent of 6 cm and a secant of 9 cm with outside part 4 cm. Then 36 = 4 × 9, and the product matches. Check the product before you trust the answer.",
    ],
    traps: [
      {
        move: "The tangent angle equals the angle in the segment on its own side of the chord.",
        why: "The equal angle sits in the alternate segment, on the other side of the chord. Pick the far angle, not the near one.",
      },
      {
        move: "Chords crossing inside a circle add their parts.",
        why: "The rule multiplies the two parts of each chord. Adding gives a length-like number, and that number answers no part of this rule.",
      },
      {
        move: "The tangent–secant rule uses the inside part of the secant.",
        why: "It uses the whole secant and its outside part, so 4 × 9 here and not 4 × 5. Squaring the tangent must match that product.",
      },
    ],
    usedFor:
      "These rules find distances that cannot be measured directly, such as across a pipe or to a mast. Engineering drawings and surveying use them. They complete the circle theorems begun earlier.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "circle",
        points: [
          { angle: 20, label: "A" }, { angle: 110, label: "B" },
          { angle: 200, label: "C" }, { angle: 290, label: "D" },
        ],
        chords: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]],
        centerLabel: "O",
      },
      caption:
        "A cyclic quadrilateral has all four vertices on the circle. Both diagonals are drawn. They show the structure of the proof: opposite angles add to 180°, and the diagonals split the shape into triangles.",
    },
  },

  "loci-constructions": {
    conceptId: "loci-constructions",
    objective: "Draw and describe the locus of points that meet a distance or position rule.",
    intuition:
      "A goat tied to a post walks a circle. The rope sets the distance, so the path is every point at that distance. A locus is the set of all points that fit a rule.",
    idea: [
      "A locus is every point that satisfies one rule. The rule names a distance, a line or a point. The drawing is the whole set, not one example.",
      "A fixed distance from a point gives a circle. The point is the centre and the distance is the radius. A rope on a post draws exactly this.",
      "A fixed distance from a line gives two parallel lines. One sits on each side, because distance ignores direction. A point must be that far from the line, either way.",
      "Points the same distance from two points lie on a perpendicular bisector. Draw the line halfway between them, square to the join. Every point on it is equidistant.",
      "Points the same distance from two lines lie on an angle bisector. The bisector splits the angle in half, and a compass draws it. Distance is measured at right angles to each line.",
      "A region uses an inequality, not an equation. Closer than 3 cm to P is the inside of a circle, and shading shows the answer.",
    ],
    traps: [
      {
        move: "The locus of points 3 cm from a line is one line, 3 cm away.",
        why: "Distance from a line has two sides. The locus is two parallel lines, one on each side, and a single line misses half the points.",
      },
      {
        move: "The locus equidistant from two points is the line joining them.",
        why: "Moving along that join changes the two distances. The locus is the perpendicular bisector, which crosses the join at a right angle.",
      },
      {
        move: "A region and a line are the same kind of locus.",
        why: "A region holds every point that satisfies an inequality, so it needs shading. A line is the exact set for an equality, and it is the boundary of a region.",
      },
    ],
    usedFor:
      "Loci plan gardens, roads and machine parts. Radio masts and sound use distance rules. Design and construction use bisectors to place walls and joints.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {
        kind: "circle",
        points: [{ angle: 25, label: "P" }],
        radii: [0],
        centerLabel: "fixed point",
        radiusLabel: "r",
      },
      caption:
        "A fixed point with a radius r, and point P on the circle. Every point at distance r from the fixed point lies on this circle. The circle is the locus, not one position on it.",
    },
  },

  division: {
    conceptId: "division",
    objective: "Divide a whole number by another, carry a remainder, and check the answer by multiplying.",
    intuition:
      "Twelve sweets are shared between three children. Each child gets four, and nothing is left over. Division shares a whole into equal groups, and it answers how much one group holds.",
    idea: [
      "Division splits a whole into equal groups. 12 ÷ 3 = 4 means three groups of four. It also answers how many groups of 3 fit into 12.",
      "Multiplication undoes division. If 12 ÷ 3 = 4, then 4 × 3 = 12. Use that product as the check on every division answer you write down. It is quick, and it catches a slip in the share.",
      "Division by 1 leaves the number alone. Division by the number itself gives 1, because 7 ÷ 7 = 1. Division by 0 has no answer at all.",
      "A remainder appears when the groups do not fill the whole. 13 ÷ 3 = 4 remainder 1, because 4 × 3 = 12 and one is left over. The remainder is part of the answer, and it is never dropped.",
      "Short division works from left to right. Divide each digit and carry the remainder to the next place. For 84 ÷ 4, 8 ÷ 4 = 2 and 4 ÷ 4 = 1, so 21.",
      "A quotient can be a decimal. 7 ÷ 2 = 3.5, because two 3s make 6 and one half is left. For 13 ÷ 4 the answer is 3.25, because the remainder of 1 is a quarter of the next whole.",
    ],
    traps: [
      {
        move: "13 ÷ 3 = 4, because 4 × 3 = 12 is close.",
        why: "13 − 12 leaves 1, so the answer is 4 remainder 1, or 4⅓. Dropping the remainder changes the value of the answer.",
      },
      {
        move: "Division always makes the answer smaller than the number you started with.",
        why: "Dividing by a number between 0 and 1 makes it larger. 6 ÷ ½ = 12, because twelve halves fit in six. The claim holds only for a divisor above 1.",
      },
      {
        move: "You can divide by 0, and the answer is 0.",
        why: "No number times 0 gives a non-zero amount. 5 ÷ 0 has no answer, so the operation is undefined rather than zero.",
      },
    ],
    usedFor:
      "Division splits a bill, a dose or a length into equal parts. Rates and averages need it. Long division carries on into decimals for money and measurement.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "pie", sectorDegrees: 120, slices: 3, label: "12 ÷ 3 = 4", showDegrees: false },
      caption:
        "The whole circle is 12, cut into three equal slices. One slice is 4, so 12 ÷ 3 = 4. Division asks how much sits in one group when a whole is split equally.",
    },
  },

  addition: {
    conceptId: "addition",
    objective: "Add whole numbers and decimals with a column method, and carry correctly.",
    intuition:
      "Two bags hold 27 and 45 marbles. Tip them together and count. The written method does the same job, and a carried ten keeps the total right.",
    idea: [
      "Addition joins two amounts. 27 + 45 = 72. The order does not matter, because 45 + 27 gives the same total, so the columns may sit either way.",
      "Write the numbers in columns by place value. Ones under ones and tens under tens. A column method keeps each place separate.",
      "Add the ones first. 7 + 5 = 12, which is one ten and 2 ones. Write 2 and carry the ten to the tens column. The carry is small, and it sits above the next column.",
      "Add the tens next, with the carried ten. 2 + 4 + 1 = 7. The answer is 72. The carried ten joins the other tens, so it is never dropped from the sum.",
      "Line up the decimal points for decimals. 3.4 + 1.25 needs 3.40 so both numbers hold two places. Then the columns match. A missing place is filled with a zero, and the value stays the same.",
      "Check by adding in the other order or by estimating. 27 + 45 is about 30 + 45 = 75, and 72 is close. A far answer means a column slip.",
    ],
    traps: [
      {
        move: "27 + 45 = 62, because 7 + 5 = 12 and you write 12 in the ones column.",
        why: "Writing 12 in the ones column breaks the place values. 12 ones are one ten and 2 ones, so write 2 and carry 1.",
      },
      {
        move: "The carried ten is added after the tens column is finished.",
        why: "The carry belongs to the tens column and must be added with them. 2 + 4 + 1 = 7; skipping the carry gives 62, which is 10 too small.",
      },
      {
        move: "3.4 + 1.25 = 1.59, because 34 + 125 = 159.",
        why: "The places were mismatched. 3.4 must be written as 3.40 so tenths sit under tenths. Then 3.40 + 1.25 = 4.65, a total above 3.4.",
      },
    ],
    usedFor:
      "Addition totals bills, distances and times. Spreadsheets add whole columns of figures. The carrying habit returns in decimals, money and algebra.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "number-line", min: 0, max: 15, from: 7, to: 12 },
      caption:
        "Start at 7 and add 5. The arrow moves five places to the right and lands on 12. Addition is a move along the line, and the sign of the number sets the direction.",
    },
  },

  subtraction: {
    conceptId: "subtraction",
    objective: "Subtract whole numbers with borrowing, and check the answer by adding it back.",
    intuition:
      "You have 52 stickers and give away 27. Count what is left. The written method borrows a ten when a column runs short, and gives it back in the next place.",
    idea: [
      "Subtraction takes one amount from another. 52 − 27 = 25. The answer is the difference between the two amounts, and it is the gap between them on a number line.",
      "Order matters here. 52 − 27 is not 27 − 52. The larger number must sit on top in the written method, and the smaller number goes underneath it.",
      "Start at the ones column. 2 − 7 cannot be done, so borrow one ten from the 5. The 2 becomes 12 and the 5 becomes 4. Nothing is lost, because one ten became ten ones.",
      "Finish the columns. 12 − 7 = 5 and 4 − 2 = 2, so the answer is 25. Both digits are now larger than the amounts taken from them, and no digit was swapped.",
      "Check by adding the answer to the number taken away. 25 + 27 = 52, so the subtraction is correct. The check uses addition, so the two operations keep each other honest.",
      "Borrowing works the same with decimals. Line up the points and borrow a tenth where a column is short. 4.2 − 1.7 = 2.5. Here 4.2 is written as 4.20 before the borrowing starts.",
    ],
    traps: [
      {
        move: "In 52 − 27, take the smaller digit from the larger one in each column.",
        why: "That reads 2 − 7 as 7 − 2 = 5, giving 35. A column cannot swap its order, so borrow instead and the answer is 25.",
      },
      {
        move: "Borrow a ten and leave the next column as it was.",
        why: "The borrowed ten comes from the next column, which drops by 1. Leaving the 5 as 5 would add ten to the answer.",
      },
      {
        move: "52 − 27 = 35, because 7 − 2 = 5 and 5 − 2 = 3.",
        why: "The ones column cannot take 7 from 2. Borrowing makes it 12 − 7 = 5, and the tens become 4 − 2 = 2, so the answer is 25.",
      },
    ],
    usedFor:
      "Subtraction finds change, differences and time gaps. Budgets and measurements use it. Borrowing returns with decimals and negative results.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "number-line", min: 0, max: 15, from: 12, to: 7 },
      caption:
        "Start at 12 and subtract 5. The arrow moves five places to the left and lands on 7. Subtracting a positive number is a leftward move, and subtracting a negative number turns it around.",
    },
  },

  rounding: {
    conceptId: "rounding",
    objective: "Round a number to the nearest ten, hundred or whole number, and say when a half rounds up.",
    intuition:
      "A bus holds about 50 people. You do not need the exact count to plan. Rounding keeps the size and drops the detail, and the nearest value is the one to keep.",
    idea: [
      "Rounding replaces a number with a nearby simpler one. 27 to the nearest ten is 30. The value stays close and the digits get simpler.",
      "Look at the digit after the place you keep. For the nearest ten, look at the ones digit. 27 has 7 in the ones place.",
      "A digit of 5 or more rounds up. A digit of 4 or less rounds down. So 27 rounds to 30, and 23 rounds to 20.",
      "A half rounds up by convention. 25 to the nearest ten is 30, not 20. Both ends are five away, so the rule picks the larger one.",
      "Rounding to a hundred follows the same rule. 462 to the nearest hundred is 500, because the tens digit is 6, so 438 rounds to 400.",
      "Say what you rounded to. 500 could come from 462 or from 538. The place matters, so a rounded answer needs its place named.",
    ],
    traps: [
      {
        move: "25 rounds to 20 to the nearest ten, because 2 is even.",
        why: "The convention rounds a half up, so 25 goes to 30. Both 20 and 30 are five away, and the rule picks the larger ten.",
      },
      {
        move: "462 to the nearest hundred is 400, because the 4 in the hundreds stays.",
        why: "The tens digit is 6, so the number rounds up. The hundreds digit becomes 5, the rest become zeros, and 462 rounds to 500.",
      },
      {
        move: "A rounded number is exact.",
        why: "Rounding loses detail on purpose. 27 and 32 both round to 30, so the original cannot be read back. Name the place you rounded to.",
      },
    ],
    usedFor:
      "Rounding estimates a bill before paying and a journey before starting. Science rounds a measurement to its precision. Checking an answer depends on it.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: { kind: "number-line", min: 20, max: 30, from: 27, to: 30 },
      caption:
        "27 sits three places from 30 and seven places from 20, so it rounds to 30. The nearest ten is the closer end of the interval, not simply the next number along.",
    },
  },
  "logic-maths": {
    conceptId: "logic-maths",
    objective: "Combine statements with AND, OR and NOT, build a truth table, and test two statements for equivalence.",
    intuition:
      "A promise says that if it rains, an umbrella comes out. It breaks only when rain arrives and no umbrella does. One failing row is the whole idea.",
    idea: [
      "A statement is either true or false, and nothing else. That rules out a question and a command. 'It is raining' is a statement, while 'Is it raining?' is not.",
      "AND is true only when both parts are true. OR is true when at least one part is true, and that includes the case where both are. NOT flips the value.",
      "A truth table lists every combination of the inputs. Two statements give four rows, and three statements give eight. Each new statement doubles the row count.",
      "An implication P → Q is false in one row only: P true and Q false. Every other row is true, and that includes the rows where P is false.",
      "The converse swaps the premise and the conclusion. 'If it is a square, it is a rectangle' is true, but its converse is false. The contrapositive keeps the truth value.",
      "Two statements are equivalent when their tables match row for row. NOT (P AND Q) equals (NOT P) OR (NOT Q). A single unmatched row disproves the claim.",
    ],
    traps: [
      {
        move: "P → Q is false whenever Q is false.",
        why: "Q false with P false leaves the promise unbroken, so that row is true. Only P true with Q false breaks it, which is one row of four.",
      },
      {
        move: "A statement and its converse say the same thing.",
        why: "The square and rectangle pair settles it. Being a square forces being a rectangle, and the reverse does not follow at all.",
      },
      {
        move: "A truth table needs only the rows you can think of.",
        why: "An equivalence claim covers every combination. A missing row can hide the counterexample, so the table must be complete to be a proof.",
      },
    ],
    usedFor:
      "Chip design tests logic gates with truth tables. A database filter joins conditions with the two connectives AND, OR. Proof writing leans on the contrapositive.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "rectangle", "widthParts": [{"units": 1, "label": "P true"}, {"units": 1, "label": "P false"}], "heightParts": [{"units": 1, "label": "Q true"}, {"units": 1, "label": "Q false"}], "cellLabels": ["T", "T", "F", "T"]},
      caption:
        "A truth table handles every combination of two statements. P → Q is false only when P is true and Q is false. The other three rows are true, which is why the table holds one F and three T rather than a balance.",
    },
  },

  "sets-venn": {
    conceptId: "sets-venn",
    objective: "Fill the four regions of a two-set Venn diagram, apply the addition rule, and read a union or intersection count.",
    intuition:
      "In a class of thirty, some play football and some play tennis. One pupil may play both. Two overlapping circles show that pupil once, in the overlap.",
    idea: [
      "Two sets split the whole group into four regions. The regions are only A, only B, both, and neither. Each region holds one kind of member, and no member sits in two.",
      "The union A ∪ B covers the first three regions. The intersection A ∩ B is the overlap alone. The complement of A is everything outside its circle, including neither.",
      "Adding the two set totals counts the overlap twice. Subtracting the overlap once repairs the count. So n(A ∪ B) = n(A) + n(B) − n(A ∩ B), and this is the addition rule.",
      "Fill the overlap first. Then subtract it from each set total to get the only regions. Last, subtract the three inside regions from the whole group to get neither.",
      "'Football or tennis' usually means the union, and both players belong. 'Only football' leaves the overlap out. Read the exact words before choosing a region.",
      "Probability uses the same regions. Pick a pupil at random and the chance of the union is its count over the total. The chance of neither is one minus the union's chance.",
    ],
    traps: [
      {
        move: "The number in A ∪ B is always n(A) + n(B).",
        why: "The overlap is counted twice in that sum. With A of 5 and B of 4 sharing 2, 5 + 4 gives 9 while the union holds 7.",
      },
      {
        move: "'A or B' means only A or only B, never both.",
        why: "The word or includes both in this work. The union is 13 + 5 + 7 = 25, and the answer 13 + 7 = 20 belongs to a different question.",
      },
      {
        move: "Put each set's full total in its only region.",
        why: "The overlap then sits inside both totals and is counted twice again. Subtract the overlap first, so 18 − 5 = 13 and 12 − 5 = 7.",
      },
    ],
    usedFor:
      "Venn regions count survey answers, shared customers and overlapping skills. Probability questions reuse the same counts.",
    review: "unreviewed",
    provenance: "authored",
  },

  "financial-maths": {
    conceptId: "financial-maths",
    objective: "Compute simple and compound interest, apply a depreciation multiplier, and compare two offers on total cost.",
    intuition:
      "A car loses 15% of its value each year. The second year's loss is smaller, because it is taken from a smaller value. Growth and decay work on the current amount.",
    idea: [
      "Simple interest pays a fixed percentage of the original amount each period. For £500 at 4% over three years, each year pays £20, so the interest is £60.",
      "Compound interest adds the interest to the balance first. The next percentage is then taken from a larger amount. A 4% rate gives a multiplier of 1.04.",
      "After n periods the balance is P(1 + r)ⁿ. For £500 at 4% over three years, 500 × 1.04³ gives £562.43. The extra £2.43 is interest paid on interest.",
      "Depreciation repeats a percentage decrease, so the multiplier sits below 1. A car losing 15% a year keeps 85%, and 12000 × 0.85³ gives about £7,370, not £6,600.",
      "The compounding period must match the rate. A 4% annual rate compounded monthly uses 4% ÷ 12 each month, over thirty-six months for three years.",
      "Compare offers on the total repaid, not the monthly payment. A smaller payment over a longer term can cost more. Fees belong in that total as well.",
    ],
    traps: [
      {
        move: "Compound interest is simple interest plus 4% of the interest.",
        why: "Each year's percentage applies to the whole balance, and that balance already holds earlier interest. The gap grows with every extra period.",
      },
      {
        move: "A 15% annual depreciation means subtracting 15% of the original price every year.",
        why: "The loss is taken from the current value, which falls each year. Subtracting £1,800 every year overstates the value after three years.",
      },
      {
        move: "A longer loan with a lower monthly payment is cheaper.",
        why: "The monthly payment hides the number of payments. Compare the total amount repaid, fees included, over the same period.",
      },
    ],
    usedFor:
      "Savings and loan quotes use these multipliers. Depreciation values a car or a machine. A total-cost comparison protects a borrower.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "start", "label": "£1,000 invested", "kind": "start"}, {"id": "one", "label": "after year 1", "detail": "× 1.05 = £1,050"}, {"id": "two", "label": "after year 2", "detail": "× 1.05 = £1,102.50"}, {"id": "end", "label": "interest earns interest", "kind": "end"}], "edges": [{"from": "start", "to": "one"}, {"from": "one", "to": "two"}, {"from": "two", "to": "end"}]},
      caption:
        "Compound interest multiplies the whole balance each year, so the second year's interest is earned on the first year's interest too. £1,000 at 5% becomes £1,050 and then £1,102.50, which is more than adding £50 twice.",
    },
  },

  "bounds": {
    conceptId: "bounds",
    objective: "Write the error interval of a rounded value, combine bounds through an operation, and report a result with its interval.",
    intuition:
      "A plank is 120 cm to the nearest centimetre. It may be 119.5 cm or 120.4 cm. The reported number stands for a range, and a fit depends on that range.",
    idea: [
      "A rounded value stands for an interval. Rounding to the nearest whole number keeps the true value within 0.5, so 12 means 11.5 ≤ x < 12.5.",
      "The lower bound is included and the upper bound is not. A value of exactly 12.5 rounds up to 13, so it cannot belong to 12. Write the interval with <.",
      "The half-step comes from the rounding place, not from the digit count. To one decimal place the half-step is 0.05, so 3.6 means 3.55 ≤ x < 3.65.",
      "For a sum, add the two upper bounds for the maximum and the two lower bounds for the minimum. Both ends move in the same direction.",
      "For a difference, the maximum takes the upper bound of the first number and the lower bound of the second. The minimum reverses that pair.",
      "For a product or a quotient, choose the values that make the result largest and smallest. A quotient's maximum divides the upper numerator by the lower denominator.",
    ],
    traps: [
      {
        move: "The upper bound of 12 rounded to the nearest whole number is 12.4.",
        why: "The half-step is 0.5, not 0.4. A value of 12.4 rounds to 12, and so does 12.49, so the upper bound is 12.5.",
      },
      {
        move: "To find the maximum of a difference, subtract the upper bound from the upper bound.",
        why: "That subtraction removes the largest amount and gives a small result. For a − b the maximum uses the upper a and the lower b.",
      },
      {
        move: "A calculated value can be reported to many decimal places.",
        why: "The inputs are known only to their rounding place. Extra digits claim an accuracy the data does not hold, so report the interval.",
      },
    ],
    usedFor:
      "Tolerance in engineering uses bounds. A fit decision uses the worst end, not the middle. A science measurement travels with its uncertainty.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": 4, "xMax": 6, "yMin": 0, "yMax": 1, "points": [{"at": [4.5, 0.5], "label": "4.5"}, {"at": [5, 0.5], "label": "5"}, {"at": [5.5, 0.5], "label": "5.5", "open": true}], "lines": [{"from": [4.5, 0.5], "to": [5.5, 0.5]}], "xLabel": "value"},
      caption:
        "A measurement rounded to 5 has a range, not a single true value. The lower bound 4.5 is included, because it rounds up to 5. The upper bound 5.5 is excluded, because it rounds up to 6.",
    },
  },
  "quadratic-graphs": {
    conceptId: "quadratic-graphs",
    objective: "Sketch a quadratic from its equation, find its turning point, and use the discriminant to count its roots.",
    intuition:
      "A ball thrown upward rises, turns and falls. Its path is a parabola. The turning point is the highest moment, and the roots are where it meets the ground.",
    idea: [
      "A quadratic graph is a curve called a parabola. Its equation holds an x² term. The sign of that term decides whether the arms point up or down.",
      "The y-intercept comes from the constant. Put x = 0 and the y value is c, so y = x² − 4x + 3 crosses the y-axis at 3.",
      "The roots are the x values where y is 0. Factorise x² − 4x + 3 as (x − 1)(x − 3), and the roots are 1 and 3.",
      "Complete the square to find the turning point. x² − 4x + 3 is (x − 2)² − 1, so the vertex is (2, −1) and the axis is x = 2.",
      "The discriminant b² − 4ac counts the roots. A positive value gives two, zero gives one, and a negative value gives none.",
      "A graph with no real roots still has a vertex. It sits above the x-axis or below it, and the curve never crosses the axis.",
    ],
    traps: [
      {
        move: "The vertex of y = (x − 2)² − 1 is (−2, −1).",
        why: "The square is zero when x = 2, not −2. The sign inside the bracket flips, so (x − 2)² puts the vertex at 2.",
      },
      {
        move: "A quadratic with no real roots has no vertex.",
        why: "The vertex is the lowest or highest point of the curve. y = x² + 1 has its vertex at (0, 1) and never reaches the x-axis.",
      },
      {
        move: "The discriminant gives you the roots themselves.",
        why: "It counts them only. b² − 4ac = 4 means two roots, and the actual values still need factoring or the formula.",
      },
    ],
    usedFor:
      "Projectile motion and profit curves use parabolas. Optimisation looks for the vertex. The discriminant avoids solving when only the count matters.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": -1, "xMax": 5, "yMin": -2, "yMax": 10, "xLabel": "x", "yLabel": "y", "curve": {"a": 1, "b": -4, "c": 3}},
      caption:
        "The curve y = x² − 4x + 3 crosses the x-axis at 1 and 3, meets the y-axis at 3, and turns at (2, −1). The lowest point sits halfway between the two roots, on the axis of symmetry.",
    },
  },

  "algebraic-fractions": {
    conceptId: "algebraic-fractions",
    objective: "Factorise before cancelling, combine algebraic fractions over a common denominator, and reject extraneous solutions.",
    intuition:
      "A fraction like (x² − 9)/(x + 3) looks stuck. Its top is a difference of squares, so (x + 3) appears top and bottom. Then the whole bracket cancels at once.",
    idea: [
      "Factorise the top and the bottom first. Only a factor that appears in both can cancel. x² − 9 is (x − 3)(x + 3), so the shared bracket is visible.",
      "Cancel the whole factor, and never single terms. (x − 3)(x + 3) over (x + 3) leaves x − 3. A number is not a factor of a sum, so the 9 and the 3 stay.",
      "Record the value the denominator forbids. The original fraction is undefined at x = −3, so state x ≠ −3 beside the simplified line, and keep it there.",
      "To add two fractions, build a common denominator from their factors. For 1/x and 1/(x + 1) it is x(x + 1), and no larger product is needed.",
      "Multiply each numerator by the factor its denominator lacks. Then add the numerators over the one shared denominator, which is written once.",
      "To solve, multiply through by the denominator and check every answer. A value that makes the denominator zero must be rejected.",
    ],
    traps: [
      {
        move: "(x² − 9)/(x + 3) = x − 3, because the 9 and the 3 cancel.",
        why: "Terms do not cancel; factors do. The top factorises to (x − 3)(x + 3), so the whole (x + 3) comes off.",
      },
      {
        move: "Multiplying both sides by a denominator cannot add a solution.",
        why: "It can add one. A value that makes the denominator zero looks valid after multiplying, and it must be rejected.",
      },
      {
        move: "The common denominator is always the product of the two denominators.",
        why: "That works, but it can be clumsy. For 1/x and 1/(x + 1) the product x(x + 1) is already the smallest option.",
      },
    ],
    usedFor:
      "Simplifying a formula before substitution saves work. Rates and proportion use algebraic fractions. Solving them appears in proof and in modelling.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "factor", "label": "factorise top and bottom", "detail": "look for a common factor", "kind": "start"}, {"id": "cancel", "label": "cancel the whole factor", "detail": "never single terms", "kind": "end"}], "edges": [{"from": "factor", "to": "cancel"}]},
      caption:
        "The top and the bottom are factorised first, so the shared brackets are visible. Only a whole factor cancels, and the answer keeps the value the denominator forbids. That restriction survives the cancellation.",
    },
  },

  "iteration": {
    conceptId: "iteration",
    objective: "Use a rearrangement x = g(x) to generate approximations, spot convergence, and reach a stated accuracy.",
    intuition:
      "The equation x = (x + 5)/2 cannot be solved by eye. Start with a guess, feed it back, and watch the numbers settle. Each pass moves closer to 5.",
    idea: [
      "Iteration turns an equation into a recipe. Rearrange it to x = g(x), then feed each answer back in as the next input.",
      "Start with a value x₀. For g(x) = (x + 5)/2 and x₀ = 1, the sequence runs 1, 3, 4, 4.5, 4.75 and so on, and each pass halves the gap to 5.",
      "The values approach 5, where x = (x + 5)/2 holds. That settled value is the fixed point, and it solves the equation exactly.",
      "Convergence means the steps get smaller. If successive values move further apart, the iteration diverges, so try another rearrangement of the same equation.",
      "Stop when two values agree to the accuracy you need. Report the value at that accuracy, and not the whole list.",
      "Check by substitution. Put the answer into the original equation, and the two sides should agree to that accuracy, as a marker would.",
    ],
    traps: [
      {
        move: "Any rearrangement of an equation converges to its root.",
        why: "Divergence happens. x = 2x + 3 pushes values away from −3, so a rearrangement has to be chosen for stability.",
      },
      {
        move: "Two successive values that round the same prove the answer is exact.",
        why: "They prove agreement at that rounding only. The exact root may be irrational, as ∛18 is.",
      },
      {
        move: "The fixed point is just the starting guess.",
        why: "The start only seeds the sequence. The fixed point solves g(x) = x, and 5 answers this example whatever x₀ was.",
      },
    ],
    usedFor:
      "Computers solve equations this way. Numerical methods in science use iteration. A spreadsheet can carry the steps in its own column.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "start", "label": "start with x₀", "detail": "choose a first guess", "kind": "start"}, {"id": "formula", "label": "substitute into xₙ₊₁", "detail": "one pass of the rule"}, {"id": "settle", "label": "values close in", "detail": "stop at the accuracy asked", "kind": "end"}], "edges": [{"from": "start", "to": "formula"}, {"from": "formula", "to": "settle"}]},
      caption:
        "One pass of the rule turns a guess into a better guess, and the next pass feeds that value back in. The values close in on the fixed point, where the input and the output agree. Stopping at the accuracy asked keeps the answer honest.",
    },
  },

  "mixture-problems": {
    conceptId: "mixture-problems",
    objective: "Name the unknown, translate each phrase into an operation, and solve a mixture by tracking one component.",
    intuition:
      "A jug holds 20 litres of 30% juice. You pour in pure concentrate until the mix is 50%. The amount of juice changes, and the water does not.",
    idea: [
      "Name the unknown in words first. 'Let x be the litres of concentrate added' is a sentence, not a symbol.",
      "Translate each phrase into an operation. 'Three more than twice a number' is 2x + 3, and not 2(x + 3), because the word order decides.",
      "Track one component through the change. Before, 6 litres of concentrate sit in 20 litres. After, 6 + x sits in 20 + x, because the volume grows too.",
      "Write the condition as an equation. For a 50% mix, 6 + x = 0.5(20 + x), which gives x = 8 litres, and the usual steps solve it.",
      "Check against the story. 6 + 8 = 14 litres of concentrate in 28 litres is 50%, so the answer fits the words. A failed check means a wrong equation.",
      "Reject a value the story forbids. A negative volume, or a time longer than the whole job, cannot answer the question.",
    ],
    traps: [
      {
        move: "'Three more than twice a number' means 2(x + 3).",
        why: "The doubling comes first. 2x + 3 adds three to the doubled number, so the bracket reads a different phrase.",
      },
      {
        move: "Adding 20 litres of 30% juice to 20 litres of 50% juice gives 80% juice.",
        why: "Percentages do not add like that. The mix holds 6 + 10 = 16 litres of juice in 40 litres, which is 40%.",
      },
      {
        move: "The answer is the value of the expression.",
        why: "The question asks for the unknown. In 2x + 3 = 17 the expression equals 17, and the number is x = 7.",
      },
    ],
    usedFor:
      "Mixing paints, fuels and drinks uses the same equation. Finance blends two rates. Rates of work use it too.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "a", "label": "solution A", "detail": "2 L acid + 8 L water", "kind": "start"}, {"id": "b", "label": "solution B", "detail": "3 L acid + 7 L water"}, {"id": "mix", "label": "the mix", "detail": "acid over total volume", "kind": "end"}], "edges": [{"from": "a", "to": "mix"}, {"from": "b", "to": "mix"}]},
      caption:
        "Each solution brings its own acid and its own water, and the mix holds both. The percentage of the mix is the total acid over the total volume, never the average of the two percentages. That is the quantity the equation tracks.",
    },
  },
  "growth-decay": {
    conceptId: "growth-decay",
    objective: "Write repeated percentage change with a multiplier, use a power for n periods, and read a half-life.",
    intuition:
      "A £500 saving earns 4% a year. The second year's interest comes from a larger balance. Growth repeats on a moving base, and a power counts the periods.",
    idea: [
      "Repeated percentage change is a multiplication, and the multiplier is 1 + r for a rise. A 4% rise leaves 104% of the amount, so the multiplier is 1.04.",
      "The number of periods becomes a power. For three years the factor is 1.04³, and 500 × 1.04³ gives £562.43, to the nearest penny and no further.",
      "The exponent counts the periods, and not the size of the rate. Doubling the rate and doubling the time both matter, and they matter differently.",
      "Decay uses a multiplier below one. A 15% fall leaves 85%, so the factor is 0.85, and 12000 × 0.85³ gives about £7,370 after three whole years.",
      "A half-life halves the amount each time. A 20 g sample with a 5-year half-life keeps 20 × (1/2)³ = 2.5 g after three half-lives, which is 15 years.",
      "Compare the models by drawing both on one pair of axes. Exponential growth bends upward and linear growth stays straight, so the gap widens with each period.",
    ],
    traps: [
      {
        move: "A 5% increase for 10 years is a 50% increase in total.",
        why: "Each year's 5% applies to the new amount. The factor is 1.05¹⁰ ≈ 1.629, so the rise is about 63%, and not 50%.",
      },
      {
        move: "After three half-lives, none of the sample remains.",
        why: "Half of a half of a half is left. That is 1/8 of the start, so 20 g becomes 2.5 g, and the amount never reaches zero.",
      },
      {
        move: "The exponent is the number of years, even when the rate is monthly.",
        why: "The exponent counts the compounding periods. A monthly rate over three years needs 36 as the power, not 3.",
      },
    ],
    usedFor:
      "Population, savings, depreciation and radioactivity use this factor. A half-life dates a sample. The spread of a virus uses growth.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": 0, "xMax": 5, "yMin": 0, "yMax": 8, "xLabel": "years", "yLabel": "amount", "points": [{"at": [0, 1]}, {"at": [1, 1.5]}, {"at": [2, 2.25]}, {"at": [3, 3.375]}, {"at": [4, 5.0625]}, {"at": [5, 7.59375]}]},
      caption:
        "Each period multiplies the whole amount, so the points rise faster as the years pass. A 50% rise each year takes 1 to 1.5 to 2.25, and the curve bends upward because every step starts from a larger base.",
    },
  },



  "polynomials": {
    conceptId: "polynomials",
    objective: "Test a linear factor with the factor theorem, divide a cubic, and use the degree to cap the roots.",
    intuition:
      "A cubic can cross the x-axis three times at most. One root lets you divide, and the division turns the rest into a quadratic you can factorise.",
    idea: [
      "A polynomial is a sum of powers with whole-number exponents. Its degree is the largest power, so a cubic has degree three.",
      "The factor theorem says x − a is a factor when P(a) = 0. Substituting one number is much faster than a long division when you are testing a guess.",
      "For P(x) = x³ − 2x² − 5x + 6, P(1) = 1 − 2 − 5 + 6 = 0, so x − 1 is a genuine factor of the cubic, and 1 is one of its roots.",
      "Long division then reduces the degree by one. Dividing by x − 1 leaves a quadratic, and that quadratic factorises in the usual way.",
      "A zero remainder means the factor is genuine. A remainder means the division is not exact, so the divisor is not a factor.",
      "The degree caps the real roots. A cubic has at most three, so a fourth crossing would contradict the algebra outright.",
    ],
    traps: [
      {
        move: "If P(2) = 0, then x + 2 is a factor.",
        why: "The factor is x − 2, because the sign flips. P(2) = 0 proves that x − 2 divides the polynomial.",
      },
      {
        move: "A cubic must have three real roots, because its degree is three.",
        why: "The degree caps the count and does not guarantee it. x³ − x + 5 has one real root, and two complex roots.",
      },
      {
        move: "A remainder can be absorbed into the constant term of the quotient.",
        why: "The quotient then no longer multiplies back to the original. A remainder proves the divisor is not a factor.",
      },
    ],
    usedFor:
      "Factorising a cubic solves equations and sketches curves. Engineering models use polynomials. Division appears in integration.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": 0, "xMax": 4, "yMin": -1, "yMax": 6, "xLabel": "x", "yLabel": "y", "curve": {"a": 1, "b": -3, "c": 2}},
      caption:
        "The curve y = x² − 3x + 2 crosses the x-axis at 1 and 2, and meets the y-axis at 2. Each crossing is a root, and a root is what the factor theorem finds by substituting a value.",
    },
  },
  "binomial": {
    conceptId: "binomial",
    objective: "Expand (a + b)ⁿ from Pascal's row or the binomial coefficients, and pick one term without expanding.",
    intuition:
      "A square tile of side a + b splits into four pieces, and the same splitting repeats for a cube. Each piece carries a coefficient, and that is what the expansion counts.",
    idea: [
      "An expansion writes a power of a sum as a list of terms. (x + 2)³ gives four terms, and each one pairs a power of x with a power of 2.",
      "The coefficients come from Pascal's triangle. Row three is 1, 3, 3, 1, and those four numbers sit in front of the four terms.",
      "The powers always add to n. In (x + 2)³ every term pairs an x-power with a 2-power, and the two exponents total three.",
      "Use a combination to get one coefficient without writing the whole row. The term in x² from (x + 2)⁵ has coefficient 5C2 × 2³ = 80.",
      "Signs follow the second term. In (2x − 1)³ the odd powers of −1 make alternate terms negative, which gives 8x³ − 12x² + 6x − 1.",
      "A first-order approximation keeps the first two terms only. (1 + x)ⁿ ≈ 1 + nx holds for small x, and the terms left out are the small ones.",
    ],
    traps: [
      {
        move: "(x + 2)³ is x³ + 8, because each part is cubed.",
        why: "The cross terms are missing. The full expansion is x³ + 6x² + 12x + 8, and three of its four terms disappear in that answer.",
      },
      {
        move: "Pascal's row 3 works for (x + 2)⁴, because the first term is x.",
        why: "The row must match the power. A fourth power needs row 4, which is 1, 4, 6, 4, 1, and row 3 gives the wrong coefficients.",
      },
      {
        move: "The coefficient of a term is just the binomial coefficient.",
        why: "The second part of the bracket contributes too. In (x + 2)⁵ the x² term also carries 2³ = 8, so the coefficient is 80.",
      },
    ],
    usedFor:
      "Probability of a run of successes uses the same coefficients. A small change is estimated with a first-order expansion. Engineering tolerance work uses it.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "rectangle", "widthParts": [{"units": 1, "label": "a"}, {"units": 1, "label": "b"}], "heightParts": [{"units": 1, "label": "a"}, {"units": 1, "label": "b"}], "cellLabels": ["a²", "ab", "ab", "b²"]},
      caption:
        "A square of side a + b is cut into four pieces, and the pieces are a², ab, ab and b². Added together they give a² + 2ab + b², and the two ab pieces are the cross terms an expansion must not drop.",
    },
  },

  "trig-rule": {
    conceptId: "trig-rule",
    objective: "Choose the sine rule or the cosine rule, label each side with its opposite angle, and find a side, an angle or an area.",
    intuition:
      "A triangle with no right angle still has rules. The sine rule pairs a side with the angle opposite it, and the cosine rule handles the side between two known sides.",
    idea: [
      "Label the triangle before choosing a rule. Side a sits opposite angle A, side b opposite B and side c opposite C, with capitals for angles.",
      "Use the sine rule when you hold a matching pair. a / sin A = b / sin B finds the missing side, and the inverse finds a missing angle.",
      "Use the cosine rule when three sides meet at one angle. c² = a² + b² − 2ab cos C finds c, and rearranging finds the angle at C.",
      "The cosine rule becomes Pythagoras at 90°. The cosine of 90° is 0, so the last term vanishes and c² = a² + b² remains.",
      "The area is half the product of two sides times the sine of the angle between them. Area = ½ ab sin C uses the angle between a and b.",
      "A rule that fits the data is not always the quickest one. Check which pair you have, then pick the rule that needs no rearrangement of the other.",
    ],
    traps: [
      {
        move: "The sine rule works with any side and any angle in the triangle.",
        why: "The pair must be opposite. Side a goes with angle A, and mixing a side with a neighbouring angle gives a wrong answer.",
      },
      {
        move: "The cosine rule always gives the longest side.",
        why: "It gives the side opposite the angle you used. The angle decides the side, and the largest angle gives the longest side.",
      },
      {
        move: "The area of a triangle is ½ × base × height, so the sine formula is not needed.",
        why: "The height is often unknown. ½ ab sin C works from two sides and the angle between them, which is what a problem usually gives.",
      },
    ],
    usedFor:
      "Surveying a field and navigating a bearing both use these rules. Forces at an angle resolve with them. Engineering measures across an obstacle this way.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": 0, "xMax": 5, "yMin": 0, "yMax": 4, "lines": [{"from": [0, 0], "to": [4, 0], "label": "c", "labelAt": "middle"}, {"from": [4, 0], "to": [1, 3], "label": "a", "labelAt": "middle"}, {"from": [1, 3], "to": [0, 0], "label": "b", "labelAt": "middle"}], "xLabel": "", "yLabel": ""},
      caption:
        "The triangle carries three sides with no right angle, so the sine and cosine rules take over from Pythagoras. Each side is labelled with the angle opposite it, and that pairing is what makes either rule work.",
    },
  },
  "kinematics": {
    conceptId: "kinematics",
    objective: "Pick the constant-acceleration equation that fits, read a velocity-time graph, and check the answer.",
    intuition:
      "A car pulls away from a light and speeds up steadily. Its speed climbs by the same amount each second. Four equations describe that steady change, and the given values pick one.",
    idea: [
      "Constant acceleration means the velocity changes by the same amount every second. The five quantities are u, v, a, t and s, and each equation leaves one of them out.",
      "v = u + at links the two speeds with the time. With u = 10 m/s, a = 4 m/s² and t = 4 s, v = 10 + 16 = 26 m/s.",
      "s = ut + ½at² gives the distance travelled. The same values give 10 × 4 + ½ × 4 × 16 = 40 + 32 = 72 m, and the two parts are the constant-speed part and the extra part.",
      "v² = u² + 2as works without the time. A car braking from 20 m/s at −5 m/s² stops where 0 = 400 − 10s, so s = 40 m.",
      "On a velocity-time graph the gradient is the acceleration, and the area under the line is the displacement. A straight line means constant acceleration.",
      "Signs carry the direction. Take forward as positive, and then a braking acceleration is negative, while a velocity backwards is negative too.",
    ],
    traps: [
      {
        move: "A negative acceleration always means the object is slowing down.",
        why: "Negative means opposite to the chosen positive direction. A car reversing and speeding up has a negative acceleration and a rising speed.",
      },
      {
        move: "The area under a velocity-time graph is the acceleration.",
        why: "The area multiplies velocity by time, so it gives displacement. The gradient of the line is the acceleration.",
      },
      {
        move: "Any equation works once the numbers are known.",
        why: "Each equation leaves one quantity out and needs the other four. One chosen at random asks for a value the question never gave.",
      },
    ],
    usedFor:
      "Stopping distances and lift design use these equations. Physics problems begin here. A velocity-time graph reads a whole journey at a glance.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "axes", "xMin": 0, "xMax": 6, "yMin": 0, "yMax": 12, "xLabel": "time (s)", "yLabel": "velocity (m/s)", "lines": [{"from": [0, 0], "to": [5, 10]}]},
      caption:
        "The straight line climbs from 0 to 10 m/s in 5 seconds, so the gradient is 2 m/s² and that is the acceleration. The area under the line is half of 5 × 10, which is 25 m, and that is the distance travelled.",
    },
  },

  "proof": {
    conceptId: "proof",
    objective: "Write a general statement in algebra, prove it, and disprove a false one with a counterexample.",
    intuition:
      "Checking ten cases says nothing about the eleventh. A proof uses a letter so that one argument covers every case, and one counterexample ends a false claim.",
    idea: [
      "A proof starts from definitions and moves in steps that hold for any value. Examples suggest a pattern, and the algebra then covers every case.",
      "Represent odd and even numbers in general form. An even number is 2n and an odd number is 2n + 1, where n is a whole number, so one letter stands for every case.",
      "To prove a sum is even, add the two odd forms and factor out 2. (2m + 1) + (2n + 1) = 2(m + n + 1), and the bracket is a whole number for any m and n.",
      "To prove a sum is odd, show one more than an even number. n² + (n + 1)² = 2(n² + n) + 1, so the result is odd.",
      "A single counterexample disproves a claim about all values. One case is enough, and the statement then fails for the whole set.",
      "Name the method you used. Direct proof, exhaustion and contradiction are different tools, and a good answer says which one it used.",
    ],
    traps: [
      {
        move: "Checking several examples proves a statement for all integers.",
        why: "Examples test the cases you chose. A proof needs a letter, because a case nobody tried can still break the claim.",
      },
      {
        move: "One counterexample proves the statement is false for every value.",
        why: "It proves the universal claim is false. Other values may still work, and the claim may hold for each of them.",
      },
      {
        move: "A proof can start from the result it is trying to prove.",
        why: "That assumes what must be shown. Work forwards from the definitions, or argue by contradiction, and never use the claim as a step.",
      },
    ],
    usedFor:
      "Proof underpins every theorem later in maths. A clear argument earns marks in an exam. Science and law both test a claim against a counterexample.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "claim", "label": "take consecutive integers", "detail": "n and n + 1", "kind": "start"}, {"id": "sum", "label": "add them", "detail": "2n + 1"}, {"id": "form", "label": "this is odd", "detail": "2n is even, so 2n + 1 is odd"}, {"id": "done", "label": "the claim holds", "kind": "end"}], "edges": [{"from": "claim", "to": "sum"}, {"from": "sum", "to": "form"}, {"from": "form", "to": "done"}]},
      caption:
        "The argument starts with letters, so the two consecutive integers stand for any pair. Their sum is 2n + 1, which is one more than an even number and therefore odd. The picture is the order of a proof, not a single example.",
    },
  },
};

// ── THE COMPUTING PLANS ─────────────────────────────────────────────────────
//
// The computing lessons were authored first and their plans were generated, so
// the page had teaching but a machine-written objective and four idea
// paragraphs. These four records replace that with a plan written against the
// concept the lesson already teaches: variables, lists and arrays, conditionals
// and networks are the four computing concepts most other pages depend on.
//
// Each carries its own flow figure, because a process is what these ideas are:
// a value stored under a name, an item found by index, a branch chosen, a
// packet routed. They are `unreviewed`: no subject teacher has read them.
const COMPUTING_AUTHORED_PLANS: Readonly<Record<string, LessonPlan>> = {

  "variables": {
    conceptId: "variables",
    objective:
      "Predict what a variable holds after each line, name its type, and trace a short program.",
    intuition:
      "A game shows your score in the corner. It starts at zero, rises when you collect a coin, and is still there on the next level. The program gave that number a name and keeps updating it.",
    idea: [
      "A variable is a name for a stored value. The line score = 0 stores 0 under the name score, and reading the name later gives 0 back.",
      "Assignment works from right to left. score = score + 10 reads the old value, adds 10, and stores the result. The name then holds 10.",
      "The type decides what an operator means. 3 + 4 is arithmetic and gives 7, while two quoted strings join at the end instead and give 34.",
      "Input arrives as text. A number typed by a learner is still a string, so int() or float() must convert it before any arithmetic.",
      "Assignment copies the value. After a = 5 and b = a, both names hold 5. Changing a later leaves b at 5, because b took a copy.",
      "A trace is a table with one row per line and one column per name. The first row that differs from your prediction is the line to examine.",
    ],
    traps: [
      {
        move: "x = 5 asks whether x equals 5.",
        why: "One equals sign stores a value. Two equals signs ask a question and give True or False. Python refuses the mixed use, and other languages read it as a silent mistake.",
      },
      {
        move: "\"3\" + \"4\" gives 7.",
        why: "Quotes make text. Adding two strings joins them end to end, so the answer is 34. Only numbers add as arithmetic.",
      },
      {
        move: "Changing a after b = a also changes b.",
        why: "The assignment copied the value at that moment. Numbers and strings in this lesson stay independent, and mutable lists are the later topic.",
      },
    ],
    usedFor:
      "Every program keeps state in variables. A trace is the fastest way to find a wrong value. Type errors are the most common beginner bug.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "init", "label": "score = 0", "detail": "the name now holds 0", "kind": "start"}, {"id": "read", "label": "score + 10", "detail": "read the old value, 0 + 10"}, {"id": "store", "label": "score = 10", "detail": "the name now holds 10"}, {"id": "print", "label": "print score", "detail": "10 appears on screen", "kind": "end"}], "edges": [{"from": "init", "to": "read"}, {"from": "read", "to": "store"}, {"from": "store", "to": "print"}]},
      caption:
        "The picture follows one name through the program. Line one stores 0. Line two reads that 0, adds 10 and stores 10 under the same name. The print line then finds 10, not 0.",
    },
  },

  "lists-arrays": {
    conceptId: "lists-arrays",
    objective:
      "Index a list from zero, add and remove items, and predict what a loop prints.",
    intuition:
      "A shopping list keeps its lines in order. The first line is easy to find because it is first. A program list works the same way, and the position is called the index.",
    idea: [
      "A list holds many values in one name. fruits = [\"apple\", \"pear\", \"fig\"] keeps the three items in the order they were written.",
      "Counting starts at zero. fruits[0] is \"apple\" and fruits[2] is \"fig\", so the last index is one less than the length.",
      "append adds to the end and remove takes out the first match. Both change the length, so len() gives the honest count after either call.",
      "A for loop visits each item once, in order. The loop body reads the item itself, while an index loop reads the position and looks the item up.",
      "An index past the end raises an error instead of returning nothing. Asking for fruits[3] on a three-item list is a bug in the program, not in the list.",
      "One list can hold mixed types, but a list of one type is easier to reason about. Sort expects comparable items, and text and numbers do not compare.",
    ],
    traps: [
      {
        move: "The first item is at index 1.",
        why: "Counting starts at 0, so index 1 is the second item. A loop that starts at 1 silently skips the first item.",
      },
      {
        move: "len(fruits) gives you the last index of the list.",
        why: "len gives the count of items in the list. The last index is len − 1, because the count includes index 0.",
      },
      {
        move: "Removing an item leaves the later indexes alone.",
        why: "Every item after the gap shifts down by one. An index you saved before the removal may now name a different item.",
      },
    ],
    usedFor:
      "Lists hold marks, names and readings. A loop over a list is the usual way to total or search them. Index errors are a common exam trap.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "list", "label": "fruits = [apple, pear, fig]", "detail": "three items, in order", "kind": "start"}, {"id": "first", "label": "fruits[0]", "detail": "the first item is apple"}, {"id": "append", "label": "fruits.append(plum)", "detail": "the list now has four items"}, {"id": "length", "label": "len(fruits)", "detail": "four, so the last index is 3", "kind": "end"}], "edges": [{"from": "list", "to": "first"}, {"from": "first", "to": "append"}, {"from": "append", "to": "length"}]},
      caption:
        "The order is the address. fruits[0] is the first item, because counting starts at zero. Adding a plum makes four items, so the last one sits at index 3 and len returns 4.",
    },
  },

  "conditionals": {
    conceptId: "conditionals",
    objective:
      "Write an if, elif and else that chooses exactly one branch, and trace which branch runs.",
    intuition:
      "A thermostat checks the temperature and chooses one action: heat or stop. It never does both. A conditional is that choice, written so the program can make it.",
    idea: [
      "A condition is a question with a True or False answer. temperature >= 30 compares two values and produces one of those two results.",
      "An if runs its block only when the condition is true. The block is marked by indentation, so the lines that belong to the branch are the ones indented under it.",
      "An elif is tested only when every earlier condition was false. An else runs when none of them matched, so an if, elif and else chain runs at most one block.",
      "The order of the tests is part of the logic. Put the narrower or higher range first, or a broad first test can catch values meant for a later branch.",
      "The boundary operator decides who owns the exact value. With > 30 a temperature of 30 falls to the next branch, and with >= 30 it stays here.",
      "Separate if statements are not a chain. Each one is tested on its own, so two of them can print two labels for one value.",
    ],
    traps: [
      {
        move: "An elif is tested even after the if was true.",
        why: "A true branch skips the rest of the chain. Only a false if lets the next test run.",
      },
      {
        move: "A temperature of exactly 30 counts as hot with > 30.",
        why: "The strict operator excludes its own value. The boundary belongs to the next branch, so use >= when 30 should count.",
      },
      {
        move: "Two separate if statements print one label.",
        why: "Each if is tested on its own. Two true tests print twice, which is why a classification uses elif.",
      },
    ],
    usedFor:
      "Every menu, login check and game rule is a branch. Boundary tests catch most conditional bugs. An order of tests is a design choice, not decoration.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "read", "label": "temperature = 26", "detail": "the value to classify", "kind": "start"}, {"id": "t1", "label": "26 >= 30 ?", "detail": "False"}, {"id": "t2", "label": "26 >= 20 ?", "detail": "True"}, {"id": "out", "label": "print warm", "detail": "later tests are skipped", "kind": "end"}], "edges": [{"from": "read", "to": "t1"}, {"from": "t1", "to": "t2"}, {"from": "t2", "to": "out"}]},
      caption:
        "The first test is false, so the program moves on. The second test is true, so it prints warm and skips the rest. Exactly one branch runs, and the order of the tests decides which.",
    },
  },

  "networks": {
    conceptId: "networks",
    objective:
      "Explain how a message crosses the internet in packets, and say what an address and TCP do.",
    intuition:
      "A long letter is easier to carry in numbered pages. Each page can take a different route, and the numbers put them back in order at the end. The internet sends messages the same way.",
    idea: [
      "A message is split into packets. Each packet carries a piece of the data and a number that records its place in the whole.",
      "Every packet carries a destination address. A router reads that address and forwards the packet along a route it believes is best right now.",
      "Routers work packet by packet, so two packets from one message can take different paths. They can also arrive out of order or not at all.",
      "TCP adds order and reliability. It numbers the packets, acknowledges what arrived, asks again for what did not, and hands the data up in order.",
      "An IP address names a device on a network, and DNS turns a name people type into one of those addresses. Neither one is a physical location.",
      "Bandwidth is how much data fits per second, and latency is how long one round trip takes. A satellite link can have high bandwidth and still feel slow.",
    ],
    traps: [
      {
        move: "A message travels as one piece along one path.",
        why: "Data is split into packets, and each packet is routed on its own. A busy route only slows some packets.",
      },
      {
        move: "Packets always arrive in the order they were sent.",
        why: "Routes differ, so order is not guaranteed. TCP uses the numbers to rebuild the message in the right order.",
      },
      {
        move: "IP delivers every packet, so nothing is lost.",
        why: "IP makes a best effort and drops packets under load. TCP detects the gap and asks for the missing packet again.",
      },
    ],
    usedFor:
      "Streaming, calls and games all depend on these layers. A slow page is a bandwidth or latency question. Exam answers often ask which layer does what.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "msg", "label": "send a photo", "detail": "one message", "kind": "start"}, {"id": "split", "label": "split into packets", "detail": "each one is numbered"}, {"id": "route", "label": "route each packet", "detail": "routers pick a path"}, {"id": "join", "label": "reassemble with TCP", "detail": "lost packets are resent", "kind": "end"}], "edges": [{"from": "msg", "to": "split"}, {"from": "split", "to": "route"}, {"from": "route", "to": "join"}]},
      caption:
        "The message leaves as numbered packets. Each packet finds its own way, so they can arrive out of order. TCP puts them back in order and asks again for any packet that went missing.",
    },
  },

  "what-is-code": {
    conceptId: "what-is-code",
    objective:
      "Read a short program, predict its output, and trace the values that lead to it.",
    intuition:
      "A recipe says chop, then heat, then stir. Change the order and the meal changes. A program is a list of steps a machine follows in order, and the order carries meaning.",
    idea: [
      "A program is a sequence of instructions. The computer runs them one after another, so the order of two lines can change the result.",
      "Each instruction can change stored state. A value stored under a name stays there until a later line replaces it, and that is how a program remembers.",
      "Some lines choose a path. A comparison decides whether a block runs, so only the chosen lines take effect on that run.",
      "Some lines repeat. A loop runs its block many times, which is how a short program can handle a long list of items.",
      "A program that runs without an error can still be wrong. The machine follows exactly what you wrote, not what you meant to write.",
      "A trace records each name's value after each line. The first row that differs from your prediction is the line worth reading twice.",
    ],
    traps: [
      {
        move: "The computer understands what you meant.",
        why: "It follows the characters you wrote. A small slip such as a missing bracket changes the meaning, and the machine has no idea of your intention.",
      },
      {
        move: "A program with no error message is correct.",
        why: "An error message only reports something the machine could not run. A program that runs can still print a wrong answer.",
      },
      {
        move: "total = total + 5 is an equation to solve.",
        why: "It is an instruction. The right side is read first, 5 is added, and the result is stored back under the same name.",
      },
    ],
    usedFor:
      "Every later concept assumes you can read a program in order. A trace is the fastest way to find a fault. Predictions make a run a test.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "step", "label": "read a line", "detail": "the machine takes one instruction", "kind": "start"}, {"id": "store", "label": "store a value", "detail": "the name keeps it for later"}, {"id": "test", "label": "choose a branch", "detail": "a comparison picks the path"}, {"id": "trace", "label": "record the values", "detail": "the trace shows what ran", "kind": "end"}], "edges": [{"from": "step", "to": "store"}, {"from": "store", "to": "test"}, {"from": "test", "to": "trace"}]},
      caption:
        "The picture is the order a machine follows. It takes one line, stores what that line produced, chooses a branch if there is a test, and moves on. The trace at the end shows what actually happened.",
    },
  },

  "loops": {
    conceptId: "loops",
    objective:
      "Choose a for loop or a while loop, trace the loop variable, and state what the loop prints.",
    intuition:
      "Counting a pile of coins one by one is a loop. You do the same move again and again, and stop when the pile is empty. A loop writes that repetition once instead of many times.",
    idea: [
      "A loop repeats a block. The loop variable changes on each pass, and the block runs until the loop's condition or range is finished.",
      "A for loop visits a known set. for mark in marks runs the block once for each item, in order, and the loop ends by itself.",
      "A while loop repeats while a condition is true. The condition is tested before each pass, so the program must change something inside to end.",
      "The accumulator pattern starts a total at 0 and adds to it on each pass. The total must be created before the loop, or each pass would restart it.",
      "range(1, 5) gives 1, 2, 3 and 4. The first number is included and the second is not, which is why a loop to 5 is written range(1, 6).",
      "A loop that never changes its condition runs forever. Printing inside the loop is the usual way to see what each pass did.",
    ],
    traps: [
      {
        move: "range(1, 5) includes 5.",
        why: "The stop value is excluded, so the loop ends at 4. A loop meant to reach 5 needs range(1, 6).",
      },
      {
        move: "A while loop repeats forever by nature.",
        why: "It repeats while its condition stays true. The body must change a value the condition reads, or the loop cannot finish.",
      },
      {
        move: "A for loop adds up the items it visits.",
        why: "It only visits them. A total exists because the body adds each item to a variable you created.",
      },
    ],
    usedFor:
      "Totals, searches and repeats over a list all use loops. An off-by-one error is a common exam mark lost. A trace makes a loop's end visible.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "init", "label": "total = 0", "detail": "made before the loop", "kind": "start"}, {"id": "each", "label": "for mark in marks", "detail": "three marks: 8, 7 and 9"}, {"id": "add", "label": "total = total + mark", "detail": "pass one gives 8"}, {"id": "out", "label": "print total", "detail": "24", "kind": "end"}], "edges": [{"from": "init", "to": "each"}, {"from": "each", "to": "add"}, {"from": "add", "to": "out"}]},
      caption:
        "The total starts at 0 before the loop. Each pass adds one mark, so the passes give 8, then 15, then 24. The last line prints 24, and the loop ends because the list is finished.",
    },
  },

  "functions-code": {
    conceptId: "functions-code",
    objective:
      "Define a function with parameters and a return value, and trace the values bound in a call.",
    intuition:
      "A recipe card for pastry is written once and used many times. A function is that card in code: one name, some inputs, and one result handed back to whoever asked.",
    idea: [
      "A definition describes a job. The def line gives the function a name and lists its parameters, and nothing runs until something calls it.",
      "A call performs the job. area(3, 4) passes two arguments, and Python binds them to the parameters in the order they are written.",
      "The return statement hands a value back to the caller. The call then stands for that value, so it can be stored, added or printed.",
      "Printing is not returning. A printed value appears on screen and the call itself still holds nothing usable for the next line.",
      "A name created inside a call is local. It exists during the call and disappears after it, so the same name outside keeps its own value.",
      "Small functions are easier to test. One job per function gives one thing to check, and a wrong answer points at a short piece of code.",
    ],
    traps: [
      {
        move: "Printing a value inside a function is the same as returning it.",
        why: "A print writes to the screen. A return gives a value to the caller, and only a return lets the next line use it.",
      },
      {
        move: "A function runs as soon as Python reads its def line.",
        why: "The def line only stores the definition. The body runs when a call reaches it, and not before.",
      },
      {
        move: "A name created inside a function can be read anywhere.",
        why: "That name is local to the call. Outside it, the name is either undefined or a different variable with the same spelling.",
      },
    ],
    usedFor:
      "Every large program is built from small functions. Marking schemes award a return where a print would fail. Tests name one function at a time.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "def", "label": "def area(w, h)", "detail": "the job is described", "kind": "start"}, {"id": "call", "label": "area(3, 4)", "detail": "w = 3, h = 4"}, {"id": "ret", "label": "return w * h", "detail": "the value is 12"}, {"id": "use", "label": "use the result", "detail": "12 arrives at the caller", "kind": "end"}], "edges": [{"from": "def", "to": "call"}, {"from": "call", "to": "ret"}, {"from": "ret", "to": "use"}]},
      caption:
        "The picture follows one call. The definition is read first and does nothing yet. The call binds 3 to w and 4 to h, the return sends 12 back, and the caller uses that number on the next line.",
    },
  },

  "dictionaries": {
    conceptId: "dictionaries",
    objective:
      "Look a value up by key, update it safely, and explain what happens when a key is missing.",
    intuition:
      "A phone book is searched by name, not by page number. You know the name and want the number. A dictionary works the same way, and the name is called the key.",
    idea: [
      "A dictionary stores pairs of a key and a value. The key does the finding, and the value is what comes back from the lookup.",
      "A list is read by position, so order carries the meaning. A dictionary is read by key, and the order of its entries is not how you find anything.",
      "Reading a key that is not there raises KeyError. The program stops, which is better than quietly returning a wrong number.",
      "Writing to a key that is not there creates the entry. scores[\"Lin\"] = 7 adds Lin, and writing to an existing key replaces its value.",
      "A get(key, 0) call returns a default instead of raising. That is the usual shape for counting, because the first sight of a word has no count yet.",
      "Iterating a dictionary gives its keys. Ask for .items() when the loop needs the key and the value together on each pass.",
    ],
    traps: [
      {
        move: "A dictionary is read by a number, like a list.",
        why: "A dictionary is read by its key, which may be text. Using an index number on one raises KeyError unless that number is a key.",
      },
      {
        move: "Reading a missing key returns 0 or None.",
        why: "A plain lookup raises KeyError and stops the program. Only get() can return a default, and only because you asked for one.",
      },
      {
        move: "Assigning a value to an existing key adds a second entry.",
        why: "One key holds one value. The new value replaces the old, so the dictionary keeps its size.",
      },
    ],
    usedFor:
      "Counting words, storing scores and caching results all use keys. Exam questions ask for a dictionary over a list. A KeyError names the missing key.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "make", "label": "scores = {Ada: 9}", "detail": "one key, one value", "kind": "start"}, {"id": "read", "label": "scores[Ada]", "detail": "9 comes back"}, {"id": "add", "label": "scores[Lin] = 7", "detail": "a new key is created"}, {"id": "miss", "label": "scores[Sam]", "detail": "KeyError, the key is absent", "kind": "end"}], "edges": [{"from": "make", "to": "read"}, {"from": "read", "to": "add"}, {"from": "add", "to": "miss"}]},
      caption:
        "The picture reads by key, never by position. Ada returns 9 because the key exists. Writing Lin creates a second entry. Asking for Sam stops the program, because no value is stored under that name.",
    },
  },

  "algorithms-search": {
    conceptId: "algorithms-search",
    objective:
      "Choose linear or binary search, trace the bounds, and say what the sorted list buys you.",
    intuition:
      "Finding a word in a dictionary is quick because the words are in order. You open near the middle, then choose one half. A search that uses order is far shorter than one that reads every page.",
    idea: [
      "A search is a loop with a decision. It reads a position, compares the value with the target, and then either stops or moves on.",
      "Linear search reads every item in turn. It works on any list, and on an unsorted list it is the only search that can work at all.",
      "Binary search needs a sorted list. It reads the middle item, then keeps the half that could still hold the target and discards the other half.",
      "Each comparison removes about half the remaining items. A list of 1,000 items takes about 10 comparisons, because 2 to the power 10 is 1,024.",
      "Two bounds, low and high, track the part still in play. The middle is the average of the two, and the loop ends when low passes high.",
      "The bounds are where binary search breaks. A middle that never moves, or a loop that stops one item early, can miss the target or run forever.",
    ],
    traps: [
      {
        move: "Binary search works on any list, and sorting only makes it faster.",
        why: "Binary search depends on order to choose a half. On an unsorted list it can discard the half that held the target.",
      },
      {
        move: "Binary search checks every item, just in a clever order.",
        why: "It checks one item per step and throws the rest away. Ten steps can cover a thousand items.",
      },
      {
        move: "A binary search that works on one example is finished.",
        why: "One example can miss a boundary fault. Test the first item, the last item, a value that is absent and an empty list.",
      },
    ],
    usedFor:
      "Phone books, indexes and database lookups all use ordered search. Exam questions ask for the number of comparisons. A missed boundary is the usual lost mark.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "list", "label": "sorted: 3 7 11 19 23 31", "detail": "the order is what makes it work", "kind": "start"}, {"id": "mid", "label": "middle is 11", "detail": "compare with the target, 23"}, {"id": "half", "label": "keep the right half", "detail": "19, 23 and 31 remain"}, {"id": "found", "label": "middle is 23", "detail": "found in three checks", "kind": "end"}], "edges": [{"from": "list", "to": "mid"}, {"from": "mid", "to": "half"}, {"from": "half", "to": "found"}]},
      caption:
        "The list is sorted first, so the middle tells you which half to keep. The middle 11 is smaller than 23, so the left half goes. The next middle is 23, and three checks have found it.",
    },
  },

  "algorithms-sort": {
    conceptId: "algorithms-sort",
    objective:
      "Trace a bubble sort pass, explain a merge sort, and say what Big-O measures.",
    intuition:
      "Sorting a hand of cards means putting one card in place at a time. A computer sorts by comparing pairs, and the order of those comparisons decides how much work it does.",
    idea: [
      "Sorting puts items into a defined order. The order might be numbers, letters or a key you chose, and the same method works if the comparison is consistent.",
      "Bubble sort compares neighbours and swaps them when they are the wrong way round. One pass moves the largest remaining item to the end of the list.",
      "The passes repeat until a pass makes no swaps. At that point the list is sorted, because no neighbouring pair is out of order.",
      "Merge sort splits the list in half until each piece holds one item. It then merges the pieces back in order, taking the smaller front item each time.",
      "Each merge level reads the whole list once, and there are about log n levels. That is why merge sort grows as n log n rather than n squared.",
      "Big-O describes how the work grows with the input size. It does not predict seconds, and a slower-growing method can still lose on a tiny list.",
    ],
    traps: [
      {
        move: "Merge sort is always faster, so bubble sort is never useful.",
        why: "On a short or nearly sorted list, bubble sort's overhead is tiny. Merge sort pays for splitting and for extra memory.",
      },
      {
        move: "Big-O tells you exactly how many seconds an algorithm takes.",
        why: "It gives growth, not a stopwatch. A machine, a language and constant overheads all move the real time.",
      },
      {
        move: "Bubble sort is finished after one pass.",
        why: "One pass places only the largest item. The list needs repeated passes, and it needs one clean pass to prove it is sorted.",
      },
    ],
    usedFor:
      "Leaderboards, search results and file lists are sorted. Exam questions compare two methods. A stated order of growth is a claim you can check.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "start", "label": "5 2 9 1", "detail": "out of order", "kind": "start"}, {"id": "swap", "label": "swap neighbours", "detail": "5 and 2 become 2 and 5"}, {"id": "pass", "label": "one pass ends", "detail": "the 9 has reached the end"}, {"id": "done", "label": "1 2 5 9", "detail": "a clean pass, so it stops", "kind": "end"}], "edges": [{"from": "start", "to": "swap"}, {"from": "swap", "to": "pass"}, {"from": "pass", "to": "done"}]},
      caption:
        "Each comparison looks at two neighbours and swaps them if they are the wrong way round. One pass walks the list and leaves the largest item at the end. The passes repeat until a pass swaps nothing.",
    },
  },

  "recursion": {
    conceptId: "recursion",
    objective:
      "Write a recursive function with a base case, and trace the stack on the way down and back.",
    intuition:
      "Russian dolls open to a smaller doll inside. Each one is the same shape, and the smallest holds nothing. A recursive function solves a smaller copy of its own problem until the smallest case stops it.",
    idea: [
      "A recursive call is the same job on a smaller input. factorial(4) needs 4 times factorial(3), which needs 3 times factorial(2), and so on.",
      "A base case stops the descent. factorial(1) returns 1 without calling itself, so the chain of calls has somewhere to end.",
      "Each call waits for the one below it. The stack stores the return point and the pending multiplication, which is why the answer is built on the way back up.",
      "A recursive function must move towards its base case. A call that passes the same value, or a larger one, never reaches the stop.",
      "Recursion and iteration both repeat work. Recursion suits a structure that splits, such as a tree, while a loop suits a run of items.",
      "Depth costs memory. Each waiting call holds a frame, so a very deep recursion can run out of stack where a loop would not.",
    ],
    traps: [
      {
        move: "A recursive function is just a function that calls itself.",
        why: "That is the shape, not the method. It needs a smaller input each time and a base case that returns.",
      },
      {
        move: "Recursion is always slower, so it should always be replaced.",
        why: "It costs call overhead, and it can be far clearer on trees and divide-and-conquer. Choose by the shape of the problem.",
      },
      {
        move: "The stack forgets the earlier calls.",
        why: "The stack is exactly what remembers them. Each frame keeps its own values and waits for the call below it.",
      },
    ],
    usedFor:
      "Trees, folders and divide-and-conquer all use recursion. Exam questions ask for the base case and the trace. A missing base case is a crash, not a slow answer.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "call", "label": "factorial(4)", "detail": "needs 4 × factorial(3)", "kind": "start"}, {"id": "down", "label": "call factorial(3)", "detail": "and then 2 and 1"}, {"id": "base", "label": "factorial(1) = 1", "detail": "the base case returns"}, {"id": "back", "label": "1 × 2 × 3 × 4", "detail": "24 comes back up", "kind": "end"}], "edges": [{"from": "call", "to": "down"}, {"from": "down", "to": "base"}, {"from": "base", "to": "back"}]},
      caption:
        "Each call asks for a smaller one, so the work goes down the stack. The base case answers without asking again. The answers then multiply on the way back up, ending with 24.",
    },
  },

  "complexity": {
    conceptId: "complexity",
    objective:
      "Count the work an algorithm does, name its growth class, and choose a method for the input size.",
    intuition:
      "Walking a mile and crossing a country are both walks. The method is the same, and the time is not. Complexity asks how the work grows as the input grows, not how long one run took.",
    idea: [
      "Start by naming the steps the algorithm repeats. The loop that runs most often usually decides the growth, so count it against the input size n.",
      "Drop constant factors and slower-growing terms. 3n + 5 and n grow the same way, and n squared outgrows n once n is large.",
      "Each class has a shape. Constant work O(1), halving work O(log n), one pass O(n), a pass over a halving structure O(n log n) and a nested pair O(n squared).",
      "Reading every item is linear. Binary search is logarithmic because it halves the range, so doubling the list adds one comparison.",
      "A nested loop over the same list multiplies the work. Two loops one after another add, which is why they stay linear.",
      "The input range decides what is acceptable. A method with terrible growth can be right for ten items, and wrong for a million.",
    ],
    traps: [
      {
        move: "O(n squared) means the program performs exactly n squared operations.",
        why: "It gives the growth, not the count. A nested loop with a shortcut can do far fewer than n squared steps.",
      },
      {
        move: "A faster computer makes an exponential algorithm practical.",
        why: "Extra speed multiplies a huge number by a small factor. Exponential growth still outruns hardware at a modest input size.",
      },
      {
        move: "A shorter program is always the faster one.",
        why: "Speed comes from the work done, not the line count. A short nested loop can be slower than a longer single pass.",
      },
    ],
    usedFor:
      "Choosing a method, or explaining a slow page, is a complexity question. Exam answers expect a class and a reason. A measured profile beats a guess.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      /* THE LESSON'S ONE IDEA IS GROWTH, AND THE DRAWING WAS A PROCEDURE.
         Four word boxes — "count the work", "keep the biggest term", "drop the
         constant", "name the class" — in a lesson whose whole point is that a
         straight line and a curve behave differently as the input grows. The
         boxes described the method and showed the idea nowhere. This is the idea
         itself: one pass, and a nested pair, drawn from the same counts the
         lesson asks the learner to work out for 10 items. */
      spec: {
        kind: "axes",
        xMin: 0, xMax: 10, yMin: 0, yMax: 100,
        xLabel: "items in the list, n", yLabel: "steps worked",
        lines: [{ from: [0, 0], to: [10, 10], label: "one pass, n steps" }],
        curve: { a: 1, b: 0, c: 0 },
      },
      caption:
        "The straight line is one pass over the list: 10 items take 10 steps. The curve is the nested pair: 10 items take 100 steps. Double the list and the line doubles, but the curve quadruples. That difference is what a growth class names.",
    },
  },

  "binary-data": {
    conceptId: "binary-data",
    objective:
      "Read a byte, convert between binary and denary, and say why a fixed width can overflow.",
    intuition:
      "A light switch is on or off. Eight switches in a row can describe 256 different states. A computer stores everything with switches like these, and the pattern is what carries the meaning.",
    idea: [
      "A bit holds one of two values, 0 or 1. A byte is eight bits, and the computer works in these patterns rather than in digits people read.",
      "Each position has a place value, which doubles as you move left. The eight weights run 128, 64, 32, 16, 8, 4, 2 and 1, and leading zeros can be ignored.",
      "To read a pattern, add the weights where a 1 sits. 00001011 is 8 + 2 + 1 = 11, so a leading zero changes nothing. The same number is written as 1011.",
      "Adding 1 carries to the left when a column is full. Eight bits hold 0 to 255, so 255 + 1 wraps to 0 and the carry is lost.",
      "Hexadecimal groups four bits into one digit. 1011 0011 is B3, which is shorter to read and easier to check than twelve bits.",
      "Numbers are only one use. Text, images and sound are stored by an agreed code, such as UTF-8 for characters or a fixed grid for pixels.",
    ],
    traps: [
      {
        move: "The binary pattern 10 means ten, because the digits look the same.",
        why: "The place values are 2 and 1, so 10 in binary is 2. Ten in binary is 1010, which is 8 + 2.",
      },
      {
        move: "Hexadecimal is the language the computer uses internally.",
        why: "The machine stores binary. Hexadecimal is shorthand for people, because four bits fit one digit.",
      },
      {
        move: "An eight-bit byte can store 256, because 2 to the power 8 is 256.",
        why: "It can store 256 different values, from 0 to 255. The count of values and the largest value are not the same number.",
      },
    ],
    usedFor:
      "Colours, memory sizes and file formats are counted in bytes. Exam questions convert both ways. An overflow is a real bug, not a rounding error.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      /* THE DRAWING WAS FOUR WORD BOXES UNDER A CAPTION ABOUT WEIGHTS.
         The caption said "each bit sits under a weight, doubling from the right"
         and the picture showed a flow of four sentences — no bits and no weights
         anywhere in it, so the sentence taught a drawing that was not there
         (seen on the live page). A place-value grid draws exactly that claim:
         eight columns, each printing what its place is worth, with the digit
         under it. The caption is rewritten to describe the grid it sits beside. */
      spec: { kind: "grid", digits: [1, 0, 1, 1], base: 2 },
      caption:
        "Four columns, one per bit, each printing what its place is worth: 8, 4, 2 and 1. Only the 1s count, so 1011 is 8 + 2 + 1, which is 11. A full byte adds four more columns to the left, and eight bits reach 255.",
    },
  },

  "cybersecurity": {
    conceptId: "cybersecurity",
    objective:
      "Name the route a threat takes, choose a control for it, and say what a hash and an encryption key each do.",
    intuition:
      "A house is protected by a lock, a light and a neighbour who watches. No single one stops a burglar, and each covers a different way in. A computer system is protected the same way.",
    idea: [
      "A threat needs a route into a system. An attacker uses a message, a login form, a stolen password or an unpatched service, and the route is what a defence must close.",
      "Hashing turns data into a fixed-length fingerprint. It is one way, so the original cannot be read back, and the same input always gives the same hash.",
      "Encryption is reversible with a key. The ciphertext cannot be read without the key, and the key must stay secret while the ciphertext travels.",
      "Input is data until it is proved otherwise. Validate it, reject what does not fit, and use parameters rather than gluing user text into a query.",
      "Least privilege limits what a failure can reach. An account, a service and a script should hold only the access its job needs.",
      "No single control is enough. Updates, filtering, logging and staff training cover each other, and logs are how an incident is noticed at all.",
    ],
    traps: [
      {
        move: "Encryption and hashing are two words for the same thing.",
        why: "A hash cannot be undone. Encryption can be undone with the key, which is why passwords are hashed and messages are encrypted.",
      },
      {
        move: "A firewall is enough to keep a system secure.",
        why: "A firewall filters traffic, and a logged-in user with a weak password passes straight through it. Other controls cover other routes.",
      },
      {
        move: "A strong password protects the account whatever happens.",
        why: "A reused password or a convincing phishing page hands it over. Strength helps, and it is not the only control.",
      },
    ],
    usedFor:
      "Passwords, payments and school accounts all depend on these choices. Exam questions ask which control blocks which threat. A breach report names the missing control.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "threat", "label": "a phishing email", "detail": "the threat", "kind": "start"}, {"id": "route", "label": "a link is clicked", "detail": "the route into the system"}, {"id": "control", "label": "filter and least privilege", "detail": "the control for that route"}, {"id": "log", "label": "log and review", "detail": "the incident is seen", "kind": "end"}], "edges": [{"from": "threat", "to": "route"}, {"from": "route", "to": "control"}, {"from": "control", "to": "log"}]},
      caption:
        "The picture pairs a threat with the route it uses. A phishing email needs a click, so filtering and least privilege limit the damage. Logging makes the attempt visible, which is how a defence gets better.",
    },
  },

  "databases-sql": {
    conceptId: "databases-sql",
    objective:
      "Read a table, write a query, and say what a key, a filter and an index each do.",
    intuition:
      "A school keeps one list of learners and one list of clubs. Writing a name in both lists is how a club knows its members. A database is those lists, with a rule that stops them disagreeing.",
    idea: [
      "A table is a set of rows, and each row has the same fields. One row is one record, and a column is one attribute of every record.",
      "A primary key is unique and identifies a row. A foreign key holds another table's key, and that reference is what joins two tables.",
      "A query is written in one order and run in another. FROM picks the table, WHERE filters rows, and SELECT chooses the columns that come back.",
      "WHERE filters single rows and HAVING filters groups. Using WHERE on a count asks the question at the wrong moment, so the database refuses it.",
      "An index is a sorted lookup that makes a read faster. It costs work on every insert and update, so it is a trade rather than a free gain.",
      "Never glue user text into a query. A parameter keeps the value separate from the command, which is what blocks the classic injection attack.",
    ],
    traps: [
      {
        move: "Selecting every column is always the safest query.",
        why: "It returns data nobody needs and breaks when a column changes. Naming the columns is clearer and safer.",
      },
      {
        move: "A primary key and a foreign key are the same thing.",
        why: "A primary key is the unique identifier in its own table. A foreign key is a reference to another table's key.",
      },
      {
        move: "WHERE can filter the result of a count.",
        why: "WHERE runs before grouping. Filtering a group needs HAVING, which is why the query is rejected as written.",
      },
    ],
    usedFor:
      "School records, shops and bank ledgers all rest on keys. Exam questions ask for a query and its result. One duplicated key can break a report.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "from", "label": "FROM learners", "detail": "pick the table first", "kind": "start"}, {"id": "where", "label": "WHERE year = 10", "detail": "filter the rows"}, {"id": "select", "label": "SELECT name", "detail": "choose the columns"}, {"id": "order", "label": "ORDER BY name", "detail": "sort what comes back", "kind": "end"}], "edges": [{"from": "from", "to": "where"}, {"from": "where", "to": "select"}, {"from": "select", "to": "order"}]},
      caption:
        "A query runs in a different order from the way it is written. The table is chosen first, rows are filtered next, columns are chosen after that, and the result is sorted last. Reading it in that order explains most errors.",
    },
  },

  "web-stack": {
    conceptId: "web-stack",
    objective:
      "Follow a request from the browser to the database and back, naming what each layer decides.",
    intuition:
      "A restaurant has a menu, a kitchen and a waiter. You read the menu, the waiter carries your order, and the kitchen decides what it can cook. A web page works with the same three roles.",
    idea: [
      "HTML gives the page structure, CSS gives it appearance and JavaScript gives it behaviour. One file per job keeps each one changeable.",
      "A request is a message with a method, a path and headers. GET asks for a resource, and POST sends data that changes something on the server.",
      "The server owns the data and the authority. It checks who is asking, reads the database and decides what may be returned.",
      "A response carries a status code and a body. 200 means success, 404 means the resource is not there and 500 means the server failed.",
      "Client-side validation is a convenience, not a control. Anyone can send a request without the page, so the server must check the same rules again.",
      "HTTPS protects the connection with TLS. It stops reading and tampering in transit, and it says nothing about whether the server's data is correct.",
    ],
    traps: [
      {
        move: "HTML, CSS and JavaScript all do the same job, so one file is enough.",
        why: "Structure, appearance and behaviour are different jobs. Mixing them makes a page hard to change and hard to test.",
      },
      {
        move: "Client-side validation is enough, because the user cannot get past it.",
        why: "A request can be sent without the page at all. Only the server's own check protects the data.",
      },
      {
        move: "The page's data is stored in the HTML file on the server disk.",
        why: "The server builds the page when asked. The database holds the data, and the HTML is the answer to one request.",
      },
    ],
    usedFor:
      "Every page you load uses these layers. Errors are read from the status code. Most security bugs sit at a missing server check.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "request", "label": "GET /clubs", "detail": "the browser asks", "kind": "start"}, {"id": "server", "label": "the server checks the session", "detail": "who is asking"}, {"id": "db", "label": "the database is read", "detail": "the data is the authority"}, {"id": "page", "label": "200 with HTML", "detail": "the browser renders it", "kind": "end"}], "edges": [{"from": "request", "to": "server"}, {"from": "server", "to": "db"}, {"from": "db", "to": "page"}]},
      caption:
        "The browser sends a request with a method and a path. The server checks the session, reads the data it is allowed to read, and answers with a status and a page. The browser then draws what came back.",
    },
  },

  "ai-basics": {
    conceptId: "ai-basics",
    objective:
      "Tell a rule-based program from a learned model, and say what the training data decides.",
    intuition:
      "A weather rule says take an umbrella when the sky is dark. A learned model sees thousands of days and finds its own clues. Both predict rain, and only the rule can explain itself.",
    idea: [
      "A rule-based program follows steps a person wrote. It gives the same answer every time, and the reason can be read in the code.",
      "A machine-learning model learns from examples. Training adjusts numbers inside the model until its answers match the labels it was shown.",
      "Training and testing use different data. A score taken on the examples the model learned from reports a skill it has not shown.",
      "The model inherits the priorities in its data. Skewed examples produce skewed answers, with no line of code that made the choice.",
      "An output is a prediction with a confidence. A confident wrong answer is still wrong, and a cautious one may still be useful.",
      "A model needs a check a person can read. Overall accuracy hides which groups it fails, so the failures need naming separately.",
    ],
    traps: [
      {
        move: "A machine-learning model understands the task.",
        why: "It finds statistical patterns in examples. Nothing in it holds the meaning of a cat or a word, so a new setting can defeat it.",
      },
      {
        move: "Collecting more data always makes a model better.",
        why: "More of the same bias repeats the bias with more confidence. Balance and quality decide, and a bigger sample of one group stays one group.",
      },
      {
        move: "An answer is a fact because software produced it.",
        why: "The answer is a prediction from examples. It carries a confidence and a known failure rate, and a person stays responsible for using it.",
      },
    ],
    usedFor:
      "Recommendations, spam filters and marking helpers all use models. Exam questions ask what data a model needs. A failure report names the missing check.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "rules", "label": "a rule a person wrote", "detail": "if sky is dark, take a coat", "kind": "start"}, {"id": "train", "label": "or learn from examples", "detail": "labelled days in, a model out"}, {"id": "test", "label": "test on new data", "detail": "the honest score"}, {"id": "use", "label": "a prediction with a check", "detail": "a person decides", "kind": "end"}], "edges": [{"from": "rules", "to": "train"}, {"from": "train", "to": "test"}, {"from": "test", "to": "use"}]},
      caption:
        "The picture sets two ways to decide side by side. A rule is written by a person and can be read. A model is fitted to examples, scored on new data, and used as a prediction rather than a fact.",
    },
  },

  "statistics-data": {
    conceptId: "statistics-data",
    objective:
      "Choose an average, read the spread, and say what a sample can support.",
    intuition:
      "Two classes both average 60 marks. In one, every mark sits near 60. In the other, half are 90 and half are 30. The mean hides that difference, and the spread shows it.",
    idea: [
      "The mean adds every value and divides by the count. Each value has a share, so one extreme value moves the mean a long way.",
      "The median is the middle value once the data is in order. Half the values sit either side, so an outlier moves it far less.",
      "The range is the largest value minus the smallest. It uses only two values, so one extreme reading can change it completely.",
      "The interquartile range covers the middle half of the data. It ignores the tails, which is why a skewed set is often described with it.",
      "The shape decides the average to quote. A skewed set reads better with a median, and a symmetric set with a mean.",
      "A sample supports a claim only about what it represents. A biased sample gives a precise number for the wrong group.",
    ],
    traps: [
      {
        move: "The mean is always the best average.",
        why: "One very high value drags the mean above most of the data. The median describes that set better, and both should be quoted with the spread.",
      },
      {
        move: "A larger sample is always more trustworthy.",
        why: "Size does not fix bias. A million responses from one group describe that group precisely and the population badly.",
      },
      {
        move: "The range shows the spread of the middle of the data.",
        why: "The range uses the two most extreme values. The interquartile range is the one that describes the middle half.",
      },
    ],
    usedFor:
      "Reports, experiments and school data all use these numbers. A headline can hide a skewed set. One biased sample can mislead a whole decision.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "distribution", "bins": [{"label": "0-15", "count": 1}, {"label": "15-30", "count": 2}, {"label": "30-45", "count": 4}, {"label": "45-60", "count": 7, "highlight": true}, {"label": "60-75", "count": 4}, {"label": "75-90", "count": 2}, {"label": "90-105", "count": 1}], "xLabel": "daily minutes", "yLabel": "learners"},
      caption:
        "The picture is a spread rather than a single number. Most learners sit in the middle, and a few sit far out on each side. The mean and the median agree here, and the range still grows with the two furthest points.",
    },
  },

  "energy-conservation": {
    conceptId: "energy-conservation",
    objective:
      "Track energy between stores, say where it leaves useful use, and calculate an efficiency.",
    intuition:
      "A ball at the top of a ramp holds energy because of its height. At the bottom it moves fast. The total is a little short of the start, because friction and air have warmed the ramp.",
    idea: [
      "Energy is conserved in a closed system. It moves between stores and never disappears, although it can leave the system as heat or sound.",
      "The gravitational store is mass × g × height. A 2 kg ball at 5 m holds 2 × 10 × 5 = 100 J, taking g as 10 N/kg on Earth.",
      "The kinetic store is half × mass × speed squared. The square means a doubled speed stores four times as much energy in the same mass.",
      "A falling ball trades height for speed. At the bottom 100 J of kinetic energy gives half × 2 × v squared = 100, so v = 10 m/s.",
      "Real systems lose energy to friction and air resistance. The energy still exists, and it is no longer useful for lifting the ball again.",
      "Efficiency is useful output divided by total input. An input of 100 J with 40 J of light is 40%, and the rest becomes heat.",
    ],
    traps: [
      {
        move: "Energy is used up when a machine runs.",
        why: "Energy is transferred and dissipated, not destroyed. What runs out is the useful store, which is why the word wasted is used for heat.",
      },
      {
        move: "A heavier ball always falls faster.",
        why: "Without air resistance every mass falls at the same rate. Weight raises the energy and the mass together, so the speed stays the same.",
      },
      {
        move: "An efficiency above 100% would mean a very good machine.",
        why: "Efficiency cannot pass 100% in a closed system. A reading above it means the input or the output was measured wrongly.",
      },
    ],
    usedFor:
      "Motors, lamps and braking all turn on this balance. Exam questions ask for the missing store. A claimed efficiency is a checkable number.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "flow", "nodes": [{"id": "high", "label": "100 J at 5 m", "detail": "gravitational store", "kind": "start"}, {"id": "fall", "label": "the ball falls", "detail": "height becomes speed"}, {"id": "low", "label": "100 J at the bottom", "detail": "kinetic store, 10 m/s"}, {"id": "loss", "label": "a little heat", "detail": "friction and air", "kind": "end"}], "edges": [{"from": "high", "to": "fall"}, {"from": "fall", "to": "low"}, {"from": "low", "to": "loss"}]},
      caption:
        "The picture follows one ball down a ramp. The height store falls to zero as the speed store rises. A small part leaves as heat and sound, which is why a real ball arrives slightly slower than the ideal answer.",
    },
  },

  "waves-basics": {
    conceptId: "waves-basics",
    objective:
      "Read amplitude, wavelength and frequency from a wave, and use speed = frequency × wavelength.",
    intuition:
      "A wave on a rope carries a shape, not the rope itself. The rope moves up and down in place while the shape travels along it.",
    idea: [
      "A wave transfers energy without carrying the material far. A water wave lifts a boat and sets it down near the place it started.",
      "Amplitude is the height from the middle to a crest. It carries the wave's energy, and it does not change the speed at all.",
      "Wavelength is the distance from one crest to the next. Frequency is how many crests pass a point each second.",
      "Speed is frequency multiplied by wavelength. A wave of 2 Hz with a wavelength of 1.5 m travels at 3 m/s from crest to crest.",
      "A transverse wave moves the material across the direction of travel, as light does. A longitudinal wave moves it along the travel, as sound does.",
      "The medium sets the speed. Changing the frequency changes the wavelength, and the product of the two stays at the same speed in that medium.",
    ],
    traps: [
      {
        move: "A wave carries the material along with it.",
        why: "The material oscillates around a rest position. The energy and the shape travel, and the water or rope stays close to where it was.",
      },
      {
        move: "A bigger amplitude means a faster wave.",
        why: "Amplitude raises the energy carried. The speed comes from the medium, so the same rope carries a bigger wave at the same speed.",
      },
      {
        move: "Doubling the frequency doubles the speed.",
        why: "The speed is fixed by the medium, so doubling the frequency halves the wavelength and keeps the product the same.",
      },
    ],
    usedFor:
      "Sound, light and signals all use this relation. Exam questions give two of the three values. A wrong unit here breaks every later wave topic.",
    review: "unreviewed",
    provenance: "authored",
    figure: {
      spec: {"kind": "wave", "cycles": 2.5, "amplitude": 1, "xLabel": "distance", "yLabel": "displacement"},
      caption:
        "The picture shows the three readings at once. The height from the middle line is the amplitude. The distance from one crest to the next is the wavelength, and the number of cycles per second is the frequency.",
    },
  },
};

const BASE_LESSON_PLANS: Record<string, LessonPlan> = {
  ...SUPPLEMENTAL_LESSON_PLANS,
  ...CHEMISTRY_AUTHORED_PLANS,
  ...COMPUTING_AUTHORED_PLANS,
  ...PILOT_LESSON_PLANS,
  ...MATHS_GAPS_PLANS,
};

/** THE FIGURE OVERLAY. A plan owns its prose and its traps; a figure is a
 *  separate representation of the same idea and may be added without rewriting
 *  the lesson it belongs to. A plan that already carries a figure keeps it; one
 *  that does not receives the concept's entry from LESSON_FIGURES. A concept
 *  with no entry stays figure-free, which is the honest answer rather than a
 *  decorative diagram. */
export const LESSON_PLANS: Readonly<Record<string, LessonPlan>> = Object.fromEntries(
  Object.entries(BASE_LESSON_PLANS).map(([id, plan]) => [
    id,
    !plan.figure && LESSON_FIGURES[id] ? { ...plan, figure: LESSON_FIGURES[id] } : plan,
  ]),
);

/** STAGE-SPECIFIC LESSON VARIANTS, keyed `${conceptId}@${instructionalStage}`.
 *
 *  EMPTY ON PURPOSE. No educator has authored or reviewed a stage-specific
 *  version of any lesson, so there is nothing to serve and nothing to count.
 *  The registry exists so an authored variant has ONE place to live and the
 *  lesson page has ONE selector; it is not a template generator and must never
 *  be filled with restatements of the base lesson. A complete variant declares
 *  its own `audience` naming the same stage as its key; `npm run verify`
 *  refuses a mismatch, a key for an unknown stage, or a variant for a concept
 *  that has no base lesson.
 *
 *  Until a variant exists, every learner reads the honest general base lesson
 *  and the page says so. */
export const LESSON_VARIANTS: Readonly<Record<string, LessonPlan>> = {};

/** The plans that belong to the review packs, not the supplemental coverage. */
export function pilotPlanIds(): string[] {
  // THE REVIEW-PACK PLANS, IN ONE PLACE. The four gap lessons are authored plans
  // in the same pack (their anchors were added with them), so the walk and the
  // research queue must see them as pilot plans rather than as supplemental
  // coverage. Two records, one answer.
  return [...Object.keys(PILOT_LESSON_PLANS), ...Object.keys(MATHS_GAPS_PLANS)];
}

/** The plan for a concept, or null when nobody has written one. Null is a real
 *  answer, not an error: the page falls back to the genome's prose, so a concept
 *  without a plan renders what it always did rather than an empty shell.
 *
 *  WITH A LANGUAGE, THE LESSON COMES IN THAT LANGUAGE when a COMPLETE
 *  translation exists (lib/lesson-plans-intl.ts). English is answered without
 *  consulting the record at all, and an absent or PARTIAL translation answers
 *  the authored English — never a half-French lesson, which reads as the
 *  product switching language mid-paragraph. The second argument is optional on
 *  purpose: every existing caller and every assertion that reads a plan is
 *  still asking "is there a lesson here", and that question has nothing to do
 *  with the reader's language. */
export function planFor(conceptId: string, lang?: string): LessonPlan | null {
  const base = LESSON_PLANS[conceptId];
  if (!base) return null;
  if (!lang || lang === "en") return base;
  return translatedPlanFor(conceptId, lang, base) ?? base;
}

/** The audience a plan declares, with the absent field read as `general`. */
export function audienceOf(plan: LessonPlan): LessonAudience {
  return plan.audience ?? "general";
}

/** ONE LESSON, CHOSEN FOR A DECLARED STAGE — WITHOUT INVENTING ONE.
 *
 *  A variant is served only when a complete plan exists under
 *  `${conceptId}@${stage}` AND its own `audience` names that stage. Otherwise
 *  the base lesson is served with its real audience, so the page can tell the
 *  learner whether they are reading the general lesson or a stage-specific
 *  one. There is no fallback that relabels the base as the requested stage.
 *
 *  `stage` being absent is a valid state: the learner has not declared an
 *  instructional stage, so the base lesson is the only honest answer. */
export interface LessonChoice {
  readonly plan: LessonPlan;
  readonly audience: LessonAudience;
  /** True only when the plan's own audience is the learner's declared stage. */
  readonly matched: boolean;
  /** True only for a separately authored variant, never for a relabelled base. */
  readonly variant: boolean;
}

export function lessonVariantFor(
  conceptId: string,
  stage?: InstructionalStageId | null,
  lang?: string,
): LessonChoice | null {
  if (stage) {
    const variant = LESSON_VARIANTS[`${conceptId}@${stage}`];
    if (variant && variant.conceptId === conceptId && audienceOf(variant) === stage) {
      return { plan: variant, audience: stage, matched: true, variant: true };
    }
  }
  const base = planFor(conceptId, lang);
  if (!base) return null;
  const audience = audienceOf(base);
  return { plan: base, audience, matched: stage != null && audience === stage, variant: false };
}

/** THE HONEST LESSON-AUDIENCE LEDGER, in one place so the curriculum gate, the
 *  homepage and the review documents cannot disagree about what exists. */
export interface LessonAudienceCounts {
  /** Every plan object in the registry, including supplemental coverage. */
  readonly planObjects: number;
  /** Distinct concepts with a plan that is NOT supplemental: the authored base
   *  lessons a reviewer could be shown. This is the number `OPENMIND_SCOPE.json`
   *  must not inflate into "136 authored lessons". */
  readonly authoredBaseConcepts: number;
  readonly authoredBasePlans: number;
  readonly supplementalPlans: number;
  readonly generalAudiencePlans: number;
  readonly stageSpecificBasePlans: number;
  readonly stageSpecificVariants: number;
  readonly educatorReviewedPlans: number;
  readonly learnerTestedPlans: number;
  readonly stageSpecificEducatorReviewedVariants: number;
  readonly stageSpecificLearnerTestedVariants: number;
  readonly variantOnlyConcepts: number;
}

export function lessonAudienceCounts(): LessonAudienceCounts {
  const plans = Object.values(LESSON_PLANS);
  const variants = Object.values(LESSON_VARIANTS);
  const authored = plans.filter((p) => p.provenance !== "supplemental");
  const baseConcepts = new Set(authored.map((p) => p.conceptId));
  const variantConcepts = new Set(variants.map((v) => v.conceptId));
  return {
    planObjects: plans.length,
    authoredBaseConcepts: baseConcepts.size,
    authoredBasePlans: authored.length,
    supplementalPlans: plans.length - authored.length,
    generalAudiencePlans: plans.filter((p) => audienceOf(p) === "general").length,
    stageSpecificBasePlans: plans.filter((p) => audienceOf(p) !== "general").length,
    stageSpecificVariants: variants.length,
    educatorReviewedPlans: plans.filter(
      (p) => p.review === "educator_reviewed" || p.review === "subject-reviewed" || p.review === "published",
    ).length,
    learnerTestedPlans: plans.filter((p) => p.review === "learner_tested" || p.review === "published").length,
    stageSpecificEducatorReviewedVariants: variants.filter(
      (v) => v.review === "educator_reviewed" || v.review === "subject-reviewed" || v.review === "published",
    ).length,
    stageSpecificLearnerTestedVariants: variants.filter(
      (v) => v.review === "learner_tested" || v.review === "published",
    ).length,
    variantOnlyConcepts: [...variantConcepts].filter((id) => !baseConcepts.has(id)).length,
  };
}

/** THE SECTIONS EVERY LESSON RENDERS.
 *
 *  Authored plans carry their own sequence (the chemistry lessons have formulas
 *  and tables; the pilot plans teach a deliberate path). For the plans that do
 *  not, the four authored idea paragraphs are still a sequence, and putting them
 *  in one undifferentiated card is the wall this format exists to break. This
 *  groups them into two or three readable sections with honest structural
 *  headings. It does not invent teaching: every body string is already in the
 *  plan, and an authored `sections` field always wins. */
export function sectionsFor(plan: LessonPlan): readonly LessonSection[] {
  if (plan.sections?.length) return plan.sections;
  const ideas = plan.idea.filter((para) => para.trim().length > 0);
  if (!ideas.length) return [];
  const groups: string[][] = [];
  for (let i = 0; i < ideas.length; i += 2) groups.push(ideas.slice(i, i + 2));
  const headings = [
    { key: "lesson.sectionCore", text: "The core idea" },
    { key: "lesson.sectionBuild", text: "Building the idea" },
    { key: "lesson.sectionTogether", text: "Putting it together" },
    { key: "lesson.sectionExtend", text: "Extending the idea" },
  ];
  return groups.map((body, i) => ({
    heading: headings[Math.min(i, headings.length - 1)].text,
    headingKey: headings[Math.min(i, headings.length - 1)].key,
    body,
  }));
}

/** WHICH ROUTE THROUGH THE IDEA THIS LEARNER READS, and its paragraphs.
 *
 *  Thresholds, and why they are where they are:
 *   - fewer than three answers is not evidence of anything, so the default
 *     route is served rather than a route chosen from one lucky guess;
 *   - struggling is accuracy BELOW 0.5 over at least three answers — a learner
 *     getting most items wrong — and never applies to a learner whose mastery
 *     has been established, because mastery outranks a bad early run;
 *   - advanced requires mastery at 0.8 or more AND the three answers, so a
 *     single correct answer does not promote anybody;
 *   - a route that has not been authored falls back to the default, so the
 *     function can only ever return teaching somebody wrote.
 *  The returned `route` is the one ACTUALLY served, so a caller can tell
 *  "default because no evidence" from "default because no alternate exists". */
export function ideaRouteFor(
  plan: LessonPlan,
  evidence?: LessonRouteEvidence | null,
): LessonRouteChoice {
  const attempts = evidence?.attempts ?? 0;
  const correct = evidence?.correct ?? 0;
  const mastery = evidence?.mastery ?? 0;
  const authored = plan.routes ?? [];
  if (attempts >= 3) {
    const accuracy = correct / attempts;
    if (mastery >= 0.8) {
      const advanced = authored.find((r) => r.when === "advanced");
      if (advanced) return { route: "advanced", idea: advanced.idea };
    } else if (accuracy < 0.5) {
      const struggling = authored.find((r) => r.when === "struggling");
      if (struggling) return { route: "struggling", idea: struggling.idea };
    }
  }
  return { route: "default", idea: plan.idea };
}

/** The languages this concept's lesson is COMPLETELY translated into, English
 *  excluded. Empty is the honest answer for almost the whole bank: one plan, one
 *  language is what has been authored, and the page's language note reads this
 *  rather than a hand-maintained list. */
export function teachingLanguages(conceptId: string): string[] {
  return completeLanguages(conceptId, LESSON_PLANS[conceptId] ?? null);
}

/** Words of authored teaching in a plan, for the coverage report and the
 *  assertion that a plan is longer than the paragraph it replaces. Counts the
 *  objective, intuition, idea paragraphs and trap explanations — the teaching —
 *  and not the internal ids. */
export function planWordCount(plan: LessonPlan): number {
  const text = [
    plan.objective,
    plan.intuition,
    ...plan.idea,
    ...plan.traps.flatMap((tr) => [tr.move, tr.why]),
    plan.usedFor,
  ].join(" ");
  return text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
}

/** The FIRST MOVE of a marking explanation, and the rest of the working.
 *
 *  This is what makes the faded "we do" stage possible without authoring a
 *  second item: the bank's explanation already opens with the first thing to do
 *  ("Multiply the numerators: 3 × 2 = 6, then the denominators. The answer is
 *  6/15."), so the opening sentence is the part the learner is shown and the
 *  remainder is the part they have to reach themselves.
 *
 *  THE TWO GUARDS ARE THE WHOLE POINT, and both are measured in `npm run
 *  verify`:
 *   - a full stop only ends a sentence when WHITESPACE follows it, so a decimal
 *     ("13 ÷ 5 = 2.6. The answer is 2.6.") is not cut at "2.";
 *   - the next character must be a capital letter or an opening bracket, so an
 *     abbreviation ("e.g.", "i.e.") does not end the move.
 *  A one-sentence explanation has no rest: the learner then sees the whole
 *  method on the first press, which is still a fade relative to the worked
 *  example above it, because they had to start it.
 */
export function firstMoveOf(explanation: string): { first: string; rest: string } {
  const m = explanation.match(/^(.+?[.!?])\s+([A-Z(].*)$/s);
  if (m) return { first: m[1], rest: m[2] };
  return { first: explanation, rest: "" };
}

/** Which concepts have a plan: every concept in the genome today, including
 *  the supplemental coverage. `pilotPlanIds()` remains the smaller reviewed
 *  candidate set. */
export function plannedConceptIds(): string[] {
  return Object.keys(LESSON_PLANS);
}

/** Concepts a plan names that the genome does not hold. Must be empty — a plan
 *  filed under a typo'd id would render for nobody, silently. Exported so the
 *  suite can assert it rather than trusting the table above. */
export function orphanPlans(): string[] {
  const ids = new Set(CONCEPTS.map((c) => c.id));
  return plannedConceptIds().filter((id) => !ids.has(id));
}
