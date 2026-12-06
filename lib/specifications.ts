// ─────────────────────────────────────────────────────────────────────────────
// Curriculum specifications (§1, §2, §4, §9, §11).
//
// The genome (lib/genome.ts) is the universal knowledge graph: 148 concepts
// across five subjects, ordered by a documented stage ladder 0 → 5. A
// specification is the *lens* a student's own education system puts on that
// graph — AQA GCSE Higher, CBSE Class 10, KCSE Form 4, IB, SAT.
//
// Three things this module must never do:
//   1. Promise a concept the platform cannot teach. Coverage is resolved
//      against the genome, so an id that does not exist simply is not covered.
//   2. Pretend a national syllabus is fully encoded here. What is encoded is
//      the *shape* (which subjects, which stage window, which named topics),
//      which is exactly what chooses a path, a difficulty band and a
//      terminology set. Named-topic lists are open data, like lessons.
//   3. Claim a student "covered" material they have not demonstrated. Coverage
//      says what the specification *contains*; mastery is always evidence.
//
// What is real and verifiable here:
//   · coverageOf() returns genome concepts — never invented ids
//   · difficultyFor() drives the practice engine's difficulty target, so
//     Foundation students get easier questions than A-Level students on the
//     same concept
//   · applyTerminology() renders the student's own curriculum vocabulary
//     (slope vs gradient, PEMDAS vs BIDMAS) on served questions
// ─────────────────────────────────────────────────────────────────────────────
import type { BoardId, Concept, StageId, SubjectCourse, SubjectId } from "./types";
import { CONCEPTS, bySubject } from "./genome";
import { SUBJECT_IDS } from "./subjects";
import { INDEPENDENT_ROUTE, curriculumFor, routeForPathwayId, stageForYear } from "./curriculum";
import { nationalRouteCodes, pathwayChoiceRequired, pathwayForCountry, pathwayForSpec, type CurriculumStage } from "./curricula/registry";

/** Generic tier name keys (lvl.*), translated in every dictionary. The
 *  country-specific name ("Form 4", "Class 10") is data, not translation. */
export type TierId = "primary" | "junior" | "foundation" | "higher" | "advanced" | "degree";

export const TIERS: TierId[] = ["primary", "junior", "foundation", "higher", "advanced", "degree"];

/** Stage window as [minStage, maxStage] — inclusive, matching StageId 0…5. */
export type StageWindow = [StageId, StageId];

export interface SpecLevel {
  id: string;
  tier: TierId;
  /** The system's own name for the tier, shown next to the translated tier
   *  (e.g. "Form 4", "Class 10", "Year 11"). Empty for generic tiers. */
  name: string;
  /** Global stage window for this tier, clipped by the specification. */
  stages: StageWindow;
  /** Difficulty band practice targets for this tier, 0–1. Consumed by
   *  generateQuestionAt via difficultyFor(). */
  difficulty: number;
  /** Per-subject narrowing (or widening) where a tier is not uniform. */
  narrow?: Partial<Record<SubjectId, StageWindow>>;
  /** WHICH SCHOOL YEARS SIT THIS TIER — declared, never inferred from a name.
   *
   *  This is the one link between the two things a course has: the YEAR a learner
   *  is in (a label their own system uses: "Form 4", "Class 10", "Year 11") and
   *  the TIER they are examined at (Core/Extended, Foundation/Higher, SL/HL).
   *  Before this field the link was a SUBSTRING MATCH on the level's own name
   *  (`levelForGrade`), so a learner who declared the year "Core" on the skills
   *  pathway was read as sitting Cambridge IGCSE's Core TIER, and KCSE's level
   *  named "Form 4 (KCSE)" was matched by the year "Form 4" — a coincidence of
   *  spelling presented as an answer.
   *
   *  Declared years are also what makes the relationship honest where it is real:
   *  a KCSE Form 4 candidate genuinely does sit the Form 4 examination, and CBSE
   *  Class 10 genuinely sits the Class 10 course. Where two tiers share the same
   *  years (GCSE Foundation and Higher both span Years 10–11) the mapping is
   *  AMBIGUOUS by construction, and `tierForYear` returns null so the tier is
   *  asked for rather than guessed.
   *
   *  Absent means "this qualification's tiers are not tied to school years" — the
   *  learner's year then says nothing about their tier, which is the state most
   *  international qualifications are in. */
  schoolYears?: string[];
  /** Named topics this tier examines beyond its stage window. */
  include?: string[];
  /** Concepts inside the stage window that this tier does not examine. */
  exclude?: string[];
}

export interface Specification {
  id: string;
  /** ISO-3166 alpha-2, or "INT" for international qualifications. */
  country: string;
  /** Exam board / awarding body key (see BoardId). */
  board: BoardId;
  /** The qualification's own name. Data, not translation: these are proper
   *  nouns (GCSE, CBSE, KCSE, ENEM) — a student in any language sits the same
   *  exam under the same name. Only the generic tier names (lvl.*) are
   *  translated in every dictionary. */
  name: string;
  /** The awarding body's subject code where one is published (Cambridge
   *  Chemistry 0620, for example). Data, because a code is an identifier, not a
   *  translation; a subject with no code simply shows the qualification name. */
  subjectCodes?: Partial<Record<SubjectId, string>>;
  /** The syllabus version a subject code is being taught against, e.g.
   *  "2026–2028". Kept per subject because boards revise subjects on different
   *  cycles; claiming one version for a whole qualification would be false. */
  syllabi?: Partial<Record<SubjectId, string>>;
  /** Subject → stage window the qualification covers. Subjects absent here are
   *  not part of this specification, but remain reachable through the genome. */
  coverage: Partial<Record<SubjectId, StageWindow>>;
  levels: SpecLevel[];
  /** WHICH TIERS THIS QUALIFICATION ACTUALLY OFFERS PER SUBJECT.
   *
   *  A tier list belongs to the qualification, but not every subject inside it is
   *  tiered. GCSE Computer Science is a single-tier qualification (grades 9–1)
   *  while GCSE Mathematics runs Foundation and Higher; offering the science
   *  tiers to a computing learner asks a question their exam does not, and
   *  answering it would put a tier on the record that no paper examines.
   *
   *  Absent (the common case) means every level applies to every covered subject.
   *  A listed subject gets exactly the named levels; an EMPTY list means the
   *  subject is untiered — the course needs no tier and the picker shows none,
   *  which is a fact about the qualification rather than a hidden control. */
  subjectTiers?: Partial<Record<SubjectId, string[]>>;
}

// ── The specifications ──────────────────────────────────────────────────────
// One entry per (country/system → qualification). Levels are the tiers a
// student actually chooses between at enrolment.

const UK: Specification = {
  id: "uk-gcse", country: "GB", board: "aqa", name: "GCSE",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    // Higher-only content is removed from the Foundation tier's concept set, not
    // merely given a lower difficulty target. `sim-equations-quad` was measured
    // in Foundation Paper 1 before this list existed, and a Foundation candidate
    // cannot be examined on a line-curve intersection just because it is one
    // stage below the top of the genome.
    { id: "foundation", tier: "foundation", name: "Foundation tier", stages: [0, 3], difficulty: 0.45, schoolYears: ["Year 10", "Year 11"], exclude: ["completing-square", "polynomials", "binomial", "logs", "sim-equations-quad", "surds", "circle-theorems", "trig-rule", "functions", "algebraic-fractions", "bounds"] },
    { id: "higher", tier: "higher", name: "Higher tier", stages: [0, 4], difficulty: 0.65, schoolYears: ["Year 10", "Year 11"], exclude: ["logs", "calculus-diff", "calculus-int", "matrices-intro"] },
  ],
  // GCSE Computer Science is not tiered (J277/8525 are single-tier, grades 9–1).
  subjectTiers: { computing: [] },
};

const UK_ALEVEL: Specification = {
  id: "uk-alevel", country: "GB", board: "aqa", name: "A-Level",
  coverage: { maths: [2, 5], physics: [2, 3], chemistry: [2, 4], biology: [1, 3], computing: [1, 3] },
  levels: [
    { id: "as", tier: "advanced", name: "AS", stages: [2, 4], difficulty: 0.75, schoolYears: ["Year 12"] },
    { id: "a2", tier: "degree", name: "A2", stages: [2, 5], difficulty: 0.9, schoolYears: ["Year 13"] },
  ],
};

const IGCSE: Specification = {
  id: "int-igcse", country: "INT", board: "cambridge", name: "Cambridge IGCSE",
  // Cambridge's own subject codes. The subject page prints the code beside the
  // qualification so a learner can match what OpenMind calls their course to
  // the syllabus they actually sit. The syllabi are recorded only where a
  // version has been checked against the published syllabus, rather than
  // assuming every subject shares one revision cycle.
  subjectCodes: { maths: "0580", physics: "0625", chemistry: "0620", biology: "0610", computing: "0478" },
  syllabi: { chemistry: "2026–2028" },
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "core", tier: "foundation", name: "Core", stages: [0, 2], difficulty: 0.4, schoolYears: ["Year 10", "Year 11"] },
    { id: "extended", tier: "higher", name: "Extended", stages: [0, 4], difficulty: 0.65, schoolYears: ["Year 10", "Year 11"], exclude: ["logs", "calculus-diff", "calculus-int"] },
  ],
};

const IB: Specification = {
  id: "int-ib", country: "INT", board: "ib", name: "International Baccalaureate",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "myp", tier: "junior", name: "MYP", stages: [0, 2], difficulty: 0.45, schoolYears: ["Year 10", "Year 11"] },
    { id: "sl", tier: "advanced", name: "Diploma SL", stages: [0, 4], difficulty: 0.7, schoolYears: ["Year 12", "Year 13"] },
    { id: "hl", tier: "degree", name: "Diploma HL", stages: [0, 5], difficulty: 0.9, schoolYears: ["Year 12", "Year 13"] },
  ],
};

const US_CORE: Specification = {
  id: "us-core", country: "US", board: "commoncore", name: "Common Core (US)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "middle", tier: "junior", name: "Grades 6–8", stages: [0, 2], difficulty: 0.4 },
    { id: "high", tier: "higher", name: "Grades 9–12", stages: [0, 4], difficulty: 0.65 },
  ],
};

const SAT: Specification = {
  id: "us-sat", country: "US", board: "collegeboard", name: "Digital SAT",
  coverage: { maths: [0, 3] },
  levels: [
    // The SAT papers do not examine proof, vectors, matrices or the sine and
    // cosine rules — listing them here would send students to the wrong work.
    { id: "sat", tier: "higher", name: "Digital SAT", stages: [0, 3], difficulty: 0.6, exclude: ["proof", "vectors", "matrices-intro", "trig-rule", "circle-theorems"] },
  ],
};

const US_AP: Specification = {
  id: "us-ap", country: "US", board: "collegeboard", name: "Advanced Placement (AP)",
  coverage: { maths: [2, 5], physics: [2, 3], chemistry: [2, 4], biology: [1, 3], computing: [1, 3] },
  levels: [
    { id: "ap", tier: "advanced", name: "AP", stages: [2, 5], difficulty: 0.85 },
  ],
};

const ZA: Specification = {
  id: "za-nsc", country: "ZA", board: "caps", name: "National Senior Certificate (CAPS)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 2] },
  levels: [
    { id: "senior", tier: "junior", name: "Grades 8–9", stages: [0, 2], difficulty: 0.4 },
    { id: "fet", tier: "higher", name: "Grades 10–12", stages: [0, 4], difficulty: 0.65, exclude: ["matrices-intro"] },
  ],
};

const AU: Specification = {
  id: "au-acara", country: "AU", board: "acara", name: "Australian Curriculum",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "years7-10", tier: "junior", name: "Years 7–10", stages: [0, 3], difficulty: 0.5 },
    { id: "senior", tier: "higher", name: "Senior secondary", stages: [0, 4], difficulty: 0.7 },
  ],
};

const CA: Specification = {
  id: "ca-provincial", country: "CA", board: "canadian", name: "Provincial curriculum (Canada)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "intermediate", tier: "junior", name: "Grades 7–8", stages: [0, 2], difficulty: 0.4 },
    { id: "senior", tier: "higher", name: "Grades 9–12", stages: [0, 4], difficulty: 0.65 },
  ],
};

const IE: Specification = {
  id: "ie-junior", country: "IE", board: "state", name: "Junior / Senior Cycle (Ireland)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "junior", tier: "junior", name: "Junior Cycle", stages: [0, 2], difficulty: 0.45 },
    { id: "senior", tier: "higher", name: "Senior Cycle", stages: [0, 4], difficulty: 0.7 },
  ],
};

const IN_CBSE: Specification = {
  id: "in-cbse", country: "IN", board: "cbse", name: "CBSE",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "class8-9", tier: "junior", name: "Class 8–9", stages: [0, 2], difficulty: 0.4, schoolYears: ["Class 8", "Class 9"] },
    // CBSE Class 10 trigonometry is ratios and identities; the sine and cosine
    // rules arrive at Class 11.
    { id: "class10", tier: "foundation", name: "Class 10", stages: [0, 3], difficulty: 0.55, schoolYears: ["Class 10"], exclude: ["trig-rule"] },
    { id: "class11-12", tier: "advanced", name: "Class 11–12", stages: [0, 5], difficulty: 0.85, schoolYears: ["Class 11", "Class 12"] },
  ],
};

const IN_ICSE: Specification = {
  id: "in-icse", country: "IN", board: "icse", name: "ICSE / ISC",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "class8-9", tier: "junior", name: "Class 8–9", stages: [0, 2], difficulty: 0.42 },
    { id: "class10", tier: "foundation", name: "Class 10", stages: [0, 4], difficulty: 0.6, exclude: ["calculus-diff", "calculus-int"] },
    { id: "isc", tier: "advanced", name: "ISC 11–12", stages: [0, 5], difficulty: 0.85 },
  ],
};

// ── THE UNITED ARAB EMIRATES' NATIONAL CURRICULUM ─────────────────────────
//
// The UAE does not have one school system, and this entry is deliberately only
// the NATIONAL half of it. The Ministry of Education curriculum is taught in
// government schools and in the private schools that adopt it; private schools
// are also licensed to teach British, American, IB, Indian, French, German,
// Canadian, Filipino and other programmes. Those are separate PATHWAYS in
// lib/curricula/registry.ts#AE, each leading to the course that already maps
// it — a British school in Dubai sits IGCSE/A-Level, not this certificate,
// and a pupil at an Indian school sits CBSE or ICSE. Listing this national
// course alone for "United Arab Emirates" would answer a third of the country
// with the curriculum of the other two thirds.
//
// THE STREAMS ARE PART OF THE NATIONAL COURSE. Cycle 3 (Grades 9–12) runs a
// General and an Advanced stream from 2025–2026. Their depth is the difference
// between a broad foundation and the mathematics and sciences a learner needs
// for medicine, engineering or advanced sciences, so they are two tiers with
// the same school years rather than one averaged band. The Elite stream closed
// to new admissions with the 2025–2026 cohort and the Professional/Applied
// stream is being restructured, so neither is offered here as a tier: a picker
// may not present a route the Ministry has stopped admitting learners to.
//
// The coverage windows are OpenMind's mapping onto its own genome, not a
// syllabus transcription, and the mapping is unreviewed. That is the same
// claim every other specification makes; the registry records it.
const AE_MOE: Specification = {
  id: "ae-moe", country: "AE", board: "moe", name: "MOE curriculum (UAE)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "kg", tier: "primary", name: "KG 1–KG 2", stages: [0, 1], difficulty: 0.3, schoolYears: ["KG 1", "KG 2"] },
    { id: "cycle1", tier: "junior", name: "Cycle 1 · Grades 1–4", stages: [0, 1], difficulty: 0.4, schoolYears: ["Grade 1", "Grade 2", "Grade 3", "Grade 4"] },
    { id: "cycle2", tier: "foundation", name: "Cycle 2 · Grades 5–8", stages: [0, 2], difficulty: 0.55, schoolYears: ["Grade 5", "Grade 6", "Grade 7", "Grade 8"] },
    { id: "cycle3-general", tier: "higher", name: "Cycle 3 · General", stages: [0, 3], difficulty: 0.65, schoolYears: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"] },
    { id: "cycle3-advanced", tier: "higher", name: "Cycle 3 · Advanced", stages: [0, 4], difficulty: 0.8, schoolYears: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"] },
  ],
};

const PK: Specification = {
  id: "pk-matric", country: "PK", board: "matric", name: "Matric / Intermediate (Pakistan)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "matric", tier: "foundation", name: "Class 9–10 (Matric)", stages: [0, 3], difficulty: 0.55 },
    { id: "inter", tier: "advanced", name: "Class 11–12 (Inter)", stages: [0, 4], difficulty: 0.75 },
  ],
};

const BD: Specification = {
  id: "bd-ssc", country: "BD", board: "bangladeshi", name: "SSC / HSC (Bangladesh)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "jsc", tier: "junior", name: "Class 6–8", stages: [0, 2], difficulty: 0.4 },
    { id: "ssc", tier: "foundation", name: "Class 9–10 (SSC)", stages: [0, 3], difficulty: 0.55 },
    { id: "hsc", tier: "advanced", name: "Class 11–12 (HSC)", stages: [0, 4], difficulty: 0.78 },
  ],
};

const KE: Specification = {
  id: "ke-kcse", country: "KE", board: "kenyan", name: "KCSE (Kenya)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "junior", tier: "junior", name: "Form 1–2", stages: [0, 2], difficulty: 0.4, schoolYears: ["Form 1", "Form 2"] },
    { id: "form3", tier: "foundation", name: "Form 3", stages: [0, 3], difficulty: 0.55, schoolYears: ["Form 3"] },
    { id: "form4", tier: "higher", name: "Form 4 (KCSE)", stages: [0, 4], difficulty: 0.7, schoolYears: ["Form 4"], include: ["trig-rule", "completing-square", "surds"] },
  ],
};

const TZ: Specification = {
  id: "tz-csee", country: "TZ", board: "kenyan", name: "CSEE (Tanzania)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 2] },
  levels: [
    { id: "form1-2", tier: "junior", name: "Form 1–2", stages: [0, 2], difficulty: 0.4 },
    { id: "form4", tier: "higher", name: "Form 4 (CSEE)", stages: [0, 4], difficulty: 0.65 },
  ],
};

const UG: Specification = {
  id: "ug-uce", country: "UG", board: "kenyan", name: "UCE (Uganda)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 2] },
  levels: [
    { id: "s1-2", tier: "junior", name: "S1–S2", stages: [0, 2], difficulty: 0.4 },
    { id: "s4", tier: "higher", name: "S4 (UCE)", stages: [0, 4], difficulty: 0.65 },
  ],
};

const NG: Specification = {
  id: "ng-waec", country: "NG", board: "nigerian", name: "WAEC / NECO (Nigeria)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "jss", tier: "junior", name: "JSS 1–3 (BECE)", stages: [0, 2], difficulty: 0.42 },
    { id: "sss", tier: "higher", name: "SSS 1–3 (WAEC)", stages: [0, 4], difficulty: 0.7, include: ["trig-rule", "surds", "completing-square"] },
  ],
};

const GH: Specification = {
  id: "gh-wassce", country: "GH", board: "state", name: "WASSCE (Ghana)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "jhs", tier: "junior", name: "JHS 1–3 (BECE)", stages: [0, 2], difficulty: 0.42 },
    { id: "shs", tier: "higher", name: "SHS 1–3 (WASSCE)", stages: [0, 4], difficulty: 0.68 },
  ],
};

const PH: Specification = {
  id: "ph-deped", country: "PH", board: "philippine", name: "DepEd K-12 (Philippines)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "jhs", tier: "junior", name: "Junior High", stages: [0, 2], difficulty: 0.42 },
    { id: "shs", tier: "higher", name: "Senior High", stages: [0, 4], difficulty: 0.68 },
  ],
};

const ID: Specification = {
  id: "id-merdeka", country: "ID", board: "indonesian", name: "Kurikulum Merdeka (Indonesia)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "smp", tier: "junior", name: "SMP 7–9", stages: [0, 2], difficulty: 0.42 },
    { id: "sma", tier: "higher", name: "SMA 10–12", stages: [0, 4], difficulty: 0.68 },
  ],
};

const BR: Specification = {
  id: "br-enem", country: "BR", board: "brazilian", name: "ENEM / BNCC (Brazil)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "fundamental", tier: "junior", name: "Fundamental II", stages: [0, 2], difficulty: 0.42 },
    { id: "medio", tier: "higher", name: "Médio (ENEM)", stages: [0, 4], difficulty: 0.7 },
  ],
};

const MX: Specification = {
  id: "mx-sep", country: "MX", board: "mexican", name: "SEP (Mexico)",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "secundaria", tier: "junior", name: "Secundaria", stages: [0, 2], difficulty: 0.42 },
    { id: "prepa", tier: "higher", name: "Preparatoria", stages: [0, 4], difficulty: 0.7 },
  ],
};

// ── Cameroon (§7): TWO SYSTEMS, TWO SETS OF QUALIFICATIONS ──────────────────
//
// Cameroon's Ministry of Secondary Education runs two general secondary systems
// side by side (see lib/curricula/registry.ts#CM_FRANCOPHONE for the sources),
// so the country needs TWO national course sets and neither may stand in for
// the other: a Cameroonian learner sits GCE O/A Level or the BEPC/Probatoire/
// Baccalauréat, not both, and a picker that offered the wrong one would pitch
// their whole course at the wrong depth.
//
// WHAT THESE ARE AND ARE NOT. They are OpenMind's mapping of each qualification
// onto the genome — the same claim every other specification here makes. They
// are NOT an equivalence: a GCE grade is not converted into a GCSE grade, and
// nothing states that two qualifications share a syllabus or a marking scheme.
// The internal `tier` on each level is OpenMind's DEPTH BAND (it chooses the
// difficulty target and whether stage-0 arithmetic is in scope); the name beside
// it is the system's own year, which is what a learner should read. The mapping
// is marked "mapped" and not "reviewed" in the registry until a subject
// specialist has read it.
const CM_GCE_O: Specification = {
  id: "cm-gce-o", country: "CM", board: "gce", name: "GCE Ordinary Level",
  coverage: { maths: [0, 3], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 2] },
  levels: [
    { id: "form4", tier: "junior", name: "Form 4", stages: [0, 2], difficulty: 0.45, schoolYears: ["Form 4"] },
    { id: "form5", tier: "foundation", name: "Form 5 · GCE O Level", stages: [0, 3], difficulty: 0.6, schoolYears: ["Form 5"] },
  ],
};

const CM_GCE_A: Specification = {
  id: "cm-gce-a", country: "CM", board: "gce", name: "GCE Advanced Level",
  coverage: { maths: [2, 5], physics: [2, 3], chemistry: [2, 4], biology: [1, 3], computing: [1, 3] },
  levels: [
    { id: "lower6", tier: "advanced", name: "Lower Sixth", stages: [2, 4], difficulty: 0.78, schoolYears: ["Lower Sixth"] },
    { id: "upper6", tier: "degree", name: "Upper Sixth · GCE A Level", stages: [2, 5], difficulty: 0.9, schoolYears: ["Upper Sixth"] },
  ],
};

const CM_BEPC: Specification = {
  id: "cm-bepc", country: "CM", board: "minesec", name: "BEPC",
  coverage: { maths: [0, 3], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 2] },
  levels: [
    { id: "cycle1", tier: "junior", name: "Cycle 1 · 6e–5e", stages: [0, 2], difficulty: 0.42 },
    { id: "bepc", tier: "foundation", name: "3e · BEPC", stages: [0, 3], difficulty: 0.55 },
  ],
};

const CM_PROBATOIRE: Specification = {
  id: "cm-probatoire", country: "CM", board: "minesec", name: "Probatoire",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "premiere", tier: "higher", name: "1re · Probatoire", stages: [0, 4], difficulty: 0.68 },
  ],
};

const CM_BAC: Specification = {
  id: "cm-bac", country: "CM", board: "minesec", name: "Baccalauréat",
  coverage: { maths: [0, 4], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "terminale", tier: "advanced", name: "Terminale · Baccalauréat", stages: [0, 4], difficulty: 0.75 },
  ],
};

// ── NATIONAL COURSES FOR EVERY COUNTRY THE PICKER OFFERS ────────────────────
//
// WHY THIS BLOCK EXISTS. Of the 71 choices the original enrolment picker offered, 19
// had a national course and 52 did not. A learner who chose France, Germany,
// Japan, Vietnam, Ethiopia, Egypt or any of the other 46 was answered with
// Cambridge IGCSE or the IB — programmes that exist as ALTERNATIVES, handed over
// as the automatic answer to "what does my school teach?". `specsFor("FR")`
// returned nothing, so every layer below (coverage, difficulty band, paper
// choice, terminology) fell through to the independent pathway, and the
// curriculum page's coverage panel was empty for half the world.
//
// WHAT A ROW CLAIMS, AND WHAT IT DOES NOT. A row records the STRUCTURE of a
// national course: which qualification ends it, which stage window of the
// genome it reaches in each subject, and which tiers a learner picks between.
// The coverage window is OpenMind's mapping onto its own genome, never a
// syllabus transcription. The registry (lib/curricula/registry.ts) records how
// far the structural record has been checked and what it was read from; nothing
// here claims a course covers everything its ministry publishes.
//
// THE TOOLBAR IS INTERNAL. `junior`/`foundation`/`higher`/`advanced` choose a
// difficulty band and whether stage-0 arithmetic is in scope. It is NOT an
// equivalence between qualifications: a Matura is not "our A-Level", it is a
// course whose practice sits in that band, and no grade is converted anywhere.

/** [tier id, tier kind, the school's own name for it, stage window, difficulty,
 *  declared school years (optional)] */
type NationalLevel = [string, TierId, string, StageWindow, number, string[]?];

interface NationalCourse {
  id: string;
  country: string;
  board: BoardId;
  /** The qualification's own name, in the system's own words. Data, never
   *  translated: an Ethiopian sits the EGSECE in every interface language. */
  name: string;
  coverage: Partial<Record<SubjectId, StageWindow>>;
  levels: NationalLevel[];
}

// Three coverage windows, so a row says which kind of course it is rather than
// restating five subject windows 51 times. Every national course below teaches
// all five subjects in some form — that is why none of them omits a subject, and
// the curriculum gate refuses a pathway whose year has no course for a subject.
const COV_LOWER: Partial<Record<SubjectId, StageWindow>> = {
  maths: [0, 3], physics: [1, 2], chemistry: [0, 2], biology: [0, 2], computing: [0, 2],
};
const COV_SECONDARY: Partial<Record<SubjectId, StageWindow>> = {
  maths: [0, 4], physics: [1, 3], chemistry: [0, 3], biology: [0, 3], computing: [0, 3],
};
const COV_UPPER: Partial<Record<SubjectId, StageWindow>> = {
  maths: [0, 5], physics: [1, 4], chemistry: [0, 4], biology: [0, 4], computing: [0, 4],
};

const junior = (id: string, name: string, difficulty = 0.42): NationalLevel => [id, "junior", name, [0, 2], difficulty];
const middle = (id: string, name: string, stages: StageWindow = [0, 3], difficulty = 0.52): NationalLevel => [id, "foundation", name, stages, difficulty];
const senior = (id: string, name: string, stages: StageWindow = [0, 4], difficulty = 0.66): NationalLevel => [id, "higher", name, stages, difficulty];
const final = (id: string, name: string, stages: StageWindow = [0, 4], difficulty = 0.8): NationalLevel => [id, "advanced", name, stages, difficulty];

const NATIONAL_COURSES: NationalCourse[] = [
  // ── Africa ────────────────────────────────────────────────────────────────
  // `et-esslce` is a LEGACY INTERNAL id, kept so stored mappings and audit
  // floors keep resolving; the official award named by the 2024/25 ESAA is the
  // Ethiopian General Secondary Education Certificate Examination (EGSECE).
  { id: "et-esslce", country: "ET", board: "ethiopian", name: "Ethiopian General Secondary Education Certificate Examination (EGSECE)", coverage: COV_SECONDARY, levels: [middle("grade-10", "Grade 10", [0, 3], 0.48), final("grade-12", "Grade 12", [0, 4], 0.7)] },
  { id: "eg-thanaweya", country: "EG", board: "egyptian", name: "Thanaweya Amma (General Secondary Certificate)", coverage: COV_SECONDARY, levels: [middle("grade-11", "Grade 11", [0, 3], 0.5), final("grade-12", "Grade 12", [0, 3], 0.68)] },
  { id: "ma-college", country: "MA", board: "moroccan", name: "Brevet (3e année collège)", coverage: COV_LOWER, levels: [middle("3ac", "3AC", [0, 2], 0.45)] },
  { id: "ma-bac", country: "MA", board: "moroccan", name: "Baccalauréat marocain", coverage: COV_UPPER, levels: [senior("1bac", "1re année Bac", [0, 4], 0.68), final("2bac", "2e année Bac", [0, 4], 0.8)] },
  { id: "rw-o-level", country: "RW", board: "rwandan", name: "Ordinary Level (REB)", coverage: COV_SECONDARY, levels: [middle("s3", "S3", [0, 3], 0.48)] },
  { id: "rw-a-level", country: "RW", board: "rwandan", name: "Advanced Level (REB)", coverage: COV_UPPER, levels: [senior("s5", "S5", [0, 4], 0.74), final("s6", "S6", [0, 4], 0.84)] },
  { id: "zm-school-certificate", country: "ZM", board: "zambian", name: "School Certificate (ECZ)", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9 (Junior Secondary)", [0, 2], 0.45), senior("grade-12", "Grade 12", [0, 3], 0.62)] },
  { id: "zw-o-level", country: "ZW", board: "zimsec", name: "ZIMSEC Ordinary Level", coverage: COV_SECONDARY, levels: [senior("form-4", "Form 4", [0, 3], 0.58)] },
  { id: "zw-a-level", country: "ZW", board: "zimsec", name: "ZIMSEC Advanced Level", coverage: COV_UPPER, levels: [final("upper-sixth", "Upper Sixth", [0, 4], 0.82)] },
  { id: "mw-msce", country: "MW", board: "malawian", name: "Malawi School Certificate of Education (MSCE)", coverage: COV_SECONDARY, levels: [senior("form-4", "Form 4", [0, 3], 0.58)] },
  { id: "ml-bac", country: "ML", board: "malian", name: "Baccalauréat malien", coverage: COV_SECONDARY, levels: [middle("3e", "3e (DEF)", [0, 2], 0.44), final("terminale", "Terminale", [0, 3], 0.64)] },
  { id: "sn-bac", country: "SN", board: "senegalese", name: "Baccalauréat sénégalais", coverage: COV_SECONDARY, levels: [middle("3e", "3e (BFEM)", [0, 2], 0.44), final("terminale", "Terminale", [0, 3], 0.64)] },
  { id: "ci-bac", country: "CI", board: "ivorian", name: "Baccalauréat ivoirien", coverage: COV_SECONDARY, levels: [middle("3e", "3e (BEPC)", [0, 2], 0.44), final("terminale", "Terminale", [0, 3], 0.64)] },
  { id: "ne-bac", country: "NE", board: "nigerien", name: "Baccalauréat nigérien", coverage: COV_SECONDARY, levels: [middle("3e", "3e (BEPC)", [0, 2], 0.44), final("terminale", "Terminale", [0, 3], 0.62)] },
  { id: "bf-bac", country: "BF", board: "burkinabe", name: "Baccalauréat burkinabè", coverage: COV_SECONDARY, levels: [middle("3e", "3e (BEPC)", [0, 2], 0.44), final("terminale", "Terminale", [0, 3], 0.62)] },
  { id: "so-form-4", country: "SO", board: "somali", name: "Form 4 National Examination", coverage: COV_SECONDARY, levels: [senior("form-4", "Form 4", [0, 3], 0.55)] },
  { id: "sd-school-certificate", country: "SD", board: "sudanese", name: "Sudan School Certificate", coverage: COV_SECONDARY, levels: [senior("secondary-3", "Secondary 3", [0, 3], 0.6)] },

  // ── Asia & the Middle East ────────────────────────────────────────────────
  { id: "vn-thpt", country: "VN", board: "vietnamese", name: "THPT Quốc gia (National High School Examination)", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9", [0, 2], 0.5), final("grade-12", "Grade 12", [0, 4], 0.76)] },
  { id: "tr-yks", country: "TR", board: "turkish", name: "YKS (TYT / AYT)", coverage: COV_SECONDARY, levels: [middle("grade-8", "Grade 8 (LGS)", [0, 2], 0.45), final("grade-12", "Grade 12", [0, 4], 0.72)] },
  { id: "ir-konkur", country: "IR", board: "iranian", name: "Konkur (university entrance)", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9", [0, 2], 0.5), final("grade-12", "Grade 12", [0, 4], 0.74)] },
  { id: "af-baccalaureate", country: "AF", board: "afghan", name: "Baccalaureate (Kankor entry)", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.55)] },
  { id: "cn-gaokao", country: "CN", board: "chinese", name: "Gaokao (National College Entrance Examination)", coverage: COV_UPPER, levels: [middle("grade-9", "Grade 9 (Zhongkao)", [0, 3], 0.6), final("grade-12", "Grade 12 (Gaokao)", [0, 4], 0.86)] },
  { id: "jp-nyushi", country: "JP", board: "japanese", name: "Daigaku Nyushi (university entrance)", coverage: COV_UPPER, levels: [middle("junior-high-3", "Junior High 3", [0, 3], 0.6), final("high-school-3", "High School 3", [0, 4], 0.8)] },
  { id: "kr-csat", country: "KR", board: "korean", name: "Suneung (CSAT)", coverage: COV_UPPER, levels: [middle("middle-3", "Middle 3", [0, 3], 0.62), final("high-3", "High 3", [0, 4], 0.86)] },
  { id: "ye-general-secondary", country: "YE", board: "yemeni", name: "General Secondary Certificate", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.55)] },
  { id: "iq-preparatory", country: "IQ", board: "iraqi", name: "Sixth Preparatory Certificate", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.58)] },
  { id: "sy-baccalaureate", country: "SY", board: "syrian", name: "Al-Shahada Al-Thanawiyya (Baccalaureate)", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.58)] },
  { id: "jo-tawjihi", country: "JO", board: "jordanian", name: "Tawjihi (General Secondary Certificate)", coverage: COV_SECONDARY, levels: [senior("grade-12", "Grade 12", [0, 3], 0.62)] },
  { id: "lb-baccalaureate", country: "LB", board: "lebanese", name: "Lebanese Baccalaureate", coverage: COV_SECONDARY, levels: [senior("grade-12", "Grade 12", [0, 4], 0.68)] },
  { id: "np-see", country: "NP", board: "nepali", name: "Secondary Education Examination (SEE)", coverage: COV_LOWER, levels: [middle("grade-10", "Grade 10", [0, 2], 0.5)] },
  { id: "np-neb", country: "NP", board: "nepali", name: "NEB Grade 12", coverage: COV_SECONDARY, levels: [senior("grade-12", "Grade 12", [0, 3], 0.62)] },
  { id: "lk-o-level", country: "LK", board: "srilankan", name: "GCE Ordinary Level (Sri Lanka)", coverage: COV_LOWER, levels: [middle("grade-11", "Grade 11", [0, 2], 0.5)] },
  { id: "lk-a-level", country: "LK", board: "srilankan", name: "GCE Advanced Level (Sri Lanka)", coverage: COV_SECONDARY, levels: [final("grade-13", "Grade 13", [0, 4], 0.78)] },
  { id: "mm-matriculation", country: "MM", board: "myanmar", name: "Matriculation Examination", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.56)] },
  { id: "kh-baccalaureate", country: "KH", board: "cambodian", name: "Baccalauréat (Cambodia)", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.56)] },
  { id: "la-upper-secondary", country: "LA", board: "lao", name: "Upper Secondary Completion", coverage: COV_LOWER, levels: [senior("grade-12", "Grade 12", [0, 3], 0.55)] },
  { id: "mn-eesh", country: "MN", board: "mongolian", name: "ЭЕШ (University Entrance Examination)", coverage: COV_SECONDARY, levels: [senior("grade-12", "Grade 12", [0, 3], 0.6)] },
  { id: "kz-unt", country: "KZ", board: "kazakh", name: "ҰБТ (Unified National Testing)", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9", [0, 2], 0.5), final("grade-11", "Grade 11", [0, 4], 0.72)] },
  { id: "uz-entrance", country: "UZ", board: "uzbek", name: "University entrance examinations", coverage: COV_SECONDARY, levels: [senior("grade-11", "Grade 11", [0, 3], 0.6)] },

  // ── Europe ────────────────────────────────────────────────────────────────
  { id: "es-eso", country: "ES", board: "spanish", name: "Educación Secundaria Obligatoria (ESO)", coverage: COV_LOWER, levels: [junior("1-eso", "1º ESO", 0.4), middle("4-eso", "4º ESO", [0, 2], 0.5)] },
  { id: "es-bachillerato", country: "ES", board: "spanish", name: "Bachillerato (EBAU)", coverage: COV_UPPER, levels: [senior("1-bachillerato", "1º Bachillerato", [0, 4], 0.7), final("2-bachillerato", "2º Bachillerato", [0, 4], 0.8)] },
  { id: "fr-college", country: "FR", board: "french", name: "Diplôme national du brevet", coverage: COV_LOWER, levels: [middle("3e", "3e", [0, 2], 0.5)] },
  { id: "fr-bac", country: "FR", board: "french", name: "Baccalauréat", coverage: COV_UPPER, levels: [senior("1re", "1re", [0, 4], 0.74), final("terminale", "Terminale", [0, 4], 0.84)] },
  { id: "de-msa", country: "DE", board: "german", name: "Mittlerer Schulabschluss", coverage: COV_LOWER, levels: [middle("klasse-10", "Klasse 10", [0, 2], 0.5)] },
  { id: "de-abi", country: "DE", board: "german", name: "Abitur", coverage: COV_UPPER, levels: [senior("klasse-11", "Klasse 11", [0, 4], 0.72), final("klasse-12", "Klasse 12", [0, 4], 0.86)] },
  { id: "it-media", country: "IT", board: "italian", name: "Licenza media", coverage: COV_LOWER, levels: [middle("3-media", "3ª media", [0, 2], 0.45)] },
  { id: "it-maturita", country: "IT", board: "italian", name: "Esame di Stato (Maturità)", coverage: COV_UPPER, levels: [senior("4-superiore", "4ª superiore", [0, 4], 0.7), final("5-superiore", "5ª superiore", [0, 4], 0.8)] },
  { id: "pl-osmoklasisty", country: "PL", board: "polish", name: "Egzamin ósmoklasisty", coverage: COV_LOWER, levels: [middle("klasa-8", "Klasa 8", [0, 2], 0.5)] },
  { id: "pl-matura", country: "PL", board: "polish", name: "Matura", coverage: COV_UPPER, levels: [senior("liceum-3", "Liceum 3", [0, 4], 0.7), final("liceum-4", "Liceum 4", [0, 4], 0.82)] },
  { id: "ua-nmt", country: "UA", board: "ukrainian", name: "НМТ (National Multi-subject Test)", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9", [0, 2], 0.5), final("grade-12", "Grade 12", [0, 4], 0.75)] },

  // ── The Americas ──────────────────────────────────────────────────────────
  { id: "co-saber-11", country: "CO", board: "colombian", name: "Saber 11", coverage: COV_SECONDARY, levels: [middle("grade-9", "Grade 9", [0, 2], 0.45), final("grade-11", "Grade 11", [0, 3], 0.65)] },
  { id: "ar-secundaria", country: "AR", board: "argentine", name: "Secundaria · Título de Bachiller", coverage: COV_SECONDARY, levels: [senior("6-ano", "6º año", [0, 3], 0.6)] },
  { id: "pe-secundaria", country: "PE", board: "peruvian", name: "Educación Secundaria (EBR)", coverage: COV_SECONDARY, levels: [senior("5-secundaria", "5º secundaria", [0, 3], 0.6)] },
  { id: "ht-bac", country: "HT", board: "haitian", name: "Baccalauréat (Haïti)", coverage: COV_SECONDARY, levels: [middle("3e-af", "3e AF", [0, 2], 0.44), final("philo", "Philo (Terminale)", [0, 3], 0.6)] },
  { id: "bo-bachillerato", country: "BO", board: "bolivian", name: "Bachillerato (Bolivia)", coverage: COV_SECONDARY, levels: [senior("6-secundaria", "6º de secundaria", [0, 3], 0.58)] },
  { id: "ec-bachillerato", country: "EC", board: "ecuadorian", name: "Bachillerato (Ecuador)", coverage: COV_SECONDARY, levels: [middle("10-egb", "10º EGB", [0, 2], 0.45), senior("3-bachillerato", "3º bachillerato", [0, 3], 0.65)] },
  // GUATEMALA IS NOT A FIVE-SUBJECT GCSE. The national exit assessment is two
  // computer-based tests, Lectura and Matemática, so declaring five subjects here
  // simulated an examination that does not exist — a learner was offered physics,
  // chemistry, biology and computing papers for a maths-and-reading test. OpenMind
  // teaches maths and has no reading subject, so this names the test it prepares
  // for and covers the area it can honestly teach. The precedent is the Digital
  // SAT, which is the same situation (two areas) and also declares maths alone.
  // Lectura is NOT faked into a subject: it is simply absent, which is the truth.
  { id: "gt-diversificado", country: "GT", board: "guatemalan", name: "Evaluación Graduandos — Matemática", coverage: { maths: [0, 4] }, levels: [["5-diversificado", "higher", "5º diversificado", [0, 3], 0.56, ["4º diversificado", "5º diversificado"]]] },
  { id: "hn-bachillerato", country: "HN", board: "honduran", name: "Bachillerato (Honduras)", coverage: COV_SECONDARY, levels: [senior("11-grado", "11º grado", [0, 3], 0.56)] },
  { id: "ni-bachillerato", country: "NI", board: "nicaraguan", name: "Bachillerato (Nicaragua)", coverage: COV_SECONDARY, levels: [senior("11-grado", "11º grado", [0, 3], 0.56)] },
  { id: "sv-bachillerato", country: "SV", board: "salvadoran", name: "Bachillerato (El Salvador)", coverage: COV_SECONDARY, levels: [senior("11-grado", "11º grado", [0, 3], 0.56)] },
  { id: "do-bachillerato", country: "DO", board: "dominican", name: "Bachillerato (República Dominicana)", coverage: COV_SECONDARY, levels: [senior("6-secundaria", "6º de secundaria", [0, 3], 0.6)] },
];

const INDEPENDENT: Specification = {
  id: "any-independent", country: "XX", board: "state", name: "Independent · skills pathway",
  coverage: { maths: [0, 5], physics: [1, 3], chemistry: [0, 4], biology: [0, 3], computing: [0, 3] },
  levels: [
    { id: "foundations", tier: "primary", name: "Foundations", stages: [0, 1], difficulty: 0.35, schoolYears: ["Foundations"] },
    { id: "core", tier: "foundation", name: "Core", stages: [0, 3], difficulty: 0.55, schoolYears: ["Core"] },
    { id: "advanced", tier: "advanced", name: "Advanced", stages: [0, 5], difficulty: 0.8, schoolYears: ["Advanced"] },
  ],
};

export const SPECIFICATIONS: Specification[] = [
  UK, UK_ALEVEL, IGCSE, IB, US_CORE, SAT, US_AP, CA, ZA, AU, IE,
  IN_CBSE, IN_ICSE, AE_MOE, PK, BD, KE, TZ, UG, NG, GH, PH, ID, BR, MX, INDEPENDENT,
  // Cameroon's two systems (§7). Both are national courses; neither is a
  // fallback for the other, and the learner's pathway (lib/curricula/registry)
  // is what decides which set their qualification picker offers.
  CM_GCE_O, CM_GCE_A, CM_BEPC, CM_PROBATOIRE, CM_BAC,
  // Every country the picker offers now has a course of its own. Expanded from
  // the compact table above so one row per country stays one row.
  ...NATIONAL_COURSES.map((c): Specification => ({
    id: c.id,
    country: c.country,
    board: c.board,
    name: c.name,
    coverage: c.coverage,
    levels: c.levels.map(([id, tier, name, stages, difficulty, schoolYears]) => ({
      id, tier, name, stages, difficulty,
      ...(schoolYears ? { schoolYears } : {}),
    })),
  })),
];
// ── The two counts, kept apart on purpose ────────────────
//
// `SPECIFICATIONS.length` counts COURSES (92); it is not a country count and
// never was. The curriculum page printed it beside a dictionary string that said
// "courses from 20 countries", so that line was wrong twice over: the sentence
// counted the international (`INT`) and independent (`XX`) pseudo-countries as
// countries, and the number in front of it was a course count. In the languages
// whose sentence takes its number from the prefix, a learner read a country
// count that nothing in the data supports.
//
// The honest pair, for the record: the picker now offers every ISO country and
// territory (plus Kosovo and an "other" choice); 70 have a national route and
// every other choice is explicitly offered the international and independent
// courses. Cameroon still contributes two national courses but ONE national
// route. That is what the wording has to say — and this constant is the ONE
// owner of the number, so no dictionary may re-bake it.
//
// THE OWNER IS NOW THE REGISTRY, not a set built from the specification list.
// Those two numbers used to agree by construction; they stopped being the same
// question the moment a country could have two pathways (Cameroon contributes two
// national courses and ONE national route), so the count is taken from the layer
// that models countries rather than the layer that models courses.
export const NATIONAL_ROUTE_COUNT: number = nationalRouteCodes().length;


/** Teaching-language settings a specification can recommend (§4): the terms a
 *  student's own curriculum uses. Empty means "use the genome's English
 *  vocabulary", which is the honest default. */
const BOARD_TERMS: Partial<Record<BoardId, TermProfile>> = {
  aqa: "uk", edexcel: "uk", ocr: "uk", wjec: "uk",
  // Cameroon (lib/curricula/registry.ts). The Anglophone GCE system teaches in
  // the same maths vocabulary the genome is authored in, so it maps to the `uk`
  // profile — which is EMPTY, and empty is the honest answer: nothing needs
  // substituting. Saying so explicitly matters because the alternative is the
  // accidental default, and the curriculum page promises "questions and
  // explanations use your curriculum's vocabulary, not another country's".
  // The Francophone system is French-medium: this layer substitutes ENGLISH
  // words only (see applyTerminology), so `common` — no substitution — is the
  // truthful profile for it rather than a claim that it has no vocabulary of
  // its own.
  gce: "uk", minesec: "common",
  cambridge: "uk", igcse: "uk", ib: "uk",
  commoncore: "us", collegeboard: "us",
  cbse: "india", icse: "india", matric: "india", "state": "common",
  kenyan: "africa", nigerian: "africa",
  bangladeshi: "india",
  philippine: "us", indonesian: "common", brazilian: "common", mexican: "common",
  caps: "uk", acara: "uk", canadian: "uk",
};

export type TermProfile = "uk" | "us" | "india" | "africa" | "common";

// Canonical (genome English) term → that curriculum's word. Only terms that
// actually occur in the genome or generated questions belong here — a mapping
// that never matches anything would be decoration, so the engine suite asserts
// every key below occurs in real content.
const TERMS: Record<TermProfile, Record<string, string>> = {
  uk: {}, // the genome is authored in UK English — nothing to substitute
  us: {
    "gradient": "slope",
    "simultaneous equations": "system of equations",
    "standard form": "scientific notation",
    "BIDMAS": "PEMDAS",
    "indices": "exponents",
    "index laws": "exponent rules",
    "factorise": "factor",
  },
  india: {
    // "gradient" → "slope" only. Substituting a phrase ("slope of the line")
    // produced "the slope of the line of the line" in real stems, because the
    // source already continues "... of the line". The engine suite now guards
    // against a replacement whose tail word repeats what follows the match.
    "BIDMAS": "BODMAS",
    "gradient": "slope",
  },
  africa: {
    "BIDMAS": "BODMAS",
  },
  common: {},
};

export function termProfileFor(board: BoardId | undefined): TermProfile {
  return (board && BOARD_TERMS[board]) || "common";
}

/** Every canonical → local substitution for a board (used by the UI to show
 *  the student which words their curriculum will use). */
export function termsFor(board: BoardId | undefined): Array<{ from: string; to: string }> {
  const profile = termProfileFor(board);
  return Object.entries(TERMS[profile]).map(([from, to]) => ({ from, to }));
}

/** Render text in the student's curriculum vocabulary. Word-boundary,
 *  case-insensitive on the first letter only, so "Gradient" becomes "Slope"
 *  and "gradient" becomes "slope" without touching identifiers. */
export function applyTerminology(text: string, board: BoardId | undefined): string {
  const profile = termProfileFor(board);
  const terms = TERMS[profile];
  if (!text || Object.keys(terms).length === 0) return text;
  let out = text;
  for (const [from, to] of Object.entries(terms)) {
    if (from === to) continue;
    const re = new RegExp(`\\b${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
    out = out.replace(re, (hit) =>
      hit[0] === hit[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to);
  }
  return out;
}

// ── Lookups ─────────────────────────────────────────────────────────────────

/**
 * THE CONCEPTS A COURSE ACTUALLY CONTAINS — the one owner of that question.
 *
 * A qualification is not a label on a subject: it is a SUBSET of it, spread
 * over its tiers, and two courses in one subject hold different concepts. Both
 * the assignment picker (what a class may be set) and the week's plan (what a
 * class will be taught) ask this, so it is written once here rather than
 * re-derived as a set-union in each caller — the shape that drifts.
 */
export function courseConceptIds(spec: Specification): Set<string> {
  return new Set(spec.levels.flatMap((level) => coverageOf({ spec, level })).map((c) => c.id));
}

/**
 * MAY A CLASS DECLARE THIS COURSE FOR THIS SUBJECT? Null when it may; the
 * refusal name when it may not.
 *
 * The same rule a learner's course follows (app/api/profile#courseEntry): an id
 * that means nothing, or a real qualification the subject is not part of
 * (Biology under a maths-only paper), is REFUSED BY NAME. It is never silently
 * dropped or replaced by a first tier, because a class whose declared course
 * is not the one the teacher chose is wrong about the curriculum it teaches —
 * and every question it is then set is drawn from a course nobody declared.
 */
export function courseRefusal(subject: SubjectId, specId: string): string | null {
  const spec = specById(specId);
  if (!spec) return "unknown_spec";
  return coversSubject(spec, subject) ? null : `spec_does_not_teach_${subject}`;
}

/** A CLASS'S COURSE, RESOLVED WITH ITS TIER — the class-side twin of
 *  `servingCourseFor`, and the one owner of "what curriculum is this class
 *  taught?".
 *
 *  A class used to resolve through `specificationId` alone, so a GCSE class's
 *  work was drawn from the UNION of Foundation and Higher coverage and its week
 *  could teach a Higher-only concept to a Foundation class. The tier is part of
 *  the course (it selects a `coverageOf` window), so it is resolved here with
 *  the same rules the learner's own gate applies:
 *
 *    · no course                  → the whole subject (`conceptIds` null);
 *    · a course with no subject   → refused, never assumed;
 *    · a course that does not teach the subject → refused by name;
 *    · a tier the course does not offer → refused, never clamped;
 *    · a multi-tier course with no tier → `tier_required`, never levels[0].
 *
 *  `conceptIds` is the tier's own coverage. A caller that needs the whole
 *  subject's course (a legacy class with no tier) gets a REFUSAL, not a union:
 *  the union is exactly the silent widening this function exists to stop. */
export type ClassCourse =
  | { ok: true; spec: Specification | null; level: SpecLevel | null; conceptIds: string[] | null }
  | { ok: false; error: string };

export function classCourseFor(
  subject: SubjectId | null | undefined,
  specificationId: string | null | undefined,
  levelId: string | null | undefined,
): ClassCourse {
  if (!specificationId) {
    return levelId
      ? { ok: false, error: "level_without_course" }
      : { ok: true, spec: null, level: null, conceptIds: null };
  }
  if (!subject) return { ok: false, error: "course_without_subject" };
  const refusal = courseRefusal(subject, specificationId);
  if (refusal) return { ok: false, error: refusal };
  const spec = specById(specificationId)!;
  const tiers = tiersForSubject(spec, subject);
  if (levelId) {
    const level = tiers.find((l) => l.id === levelId);
    if (!level) return { ok: false, error: "unknown_tier" };
    return { ok: true, spec, level, conceptIds: coverageOf({ spec, level }).map((c) => c.id) };
  }
  if (tiers.length > 1) return { ok: false, error: "tier_required" };
  const level = tiers[0] ?? null;
  return {
    ok: true,
    spec,
    level,
    conceptIds: level ? coverageOf({ spec, level }).map((c) => c.id) : [...courseConceptIds(spec)],
  };
}

/** The class fields a course declaration is made of. */
export interface ClassCourseFields {
  subject?: SubjectId;
  specificationId?: string | null;
  levelId?: string | null;
  yearGroup?: string;
}

/** Is this school year one the class's course serves? Null when it is, or when
 *  the course declares no years to judge against. */
export function classYearRefusal(
  course: ClassCourse,
  yearGroup: string | null | undefined,
): string | null {
  if (!course.ok || !yearGroup) return null;
  const years = yearOptionsOf(course);
  return years.length > 0 && !years.includes(yearGroup) ? "grade_not_in_course" : null;
}

/** THE YEARS A CLASS'S COURSE ACCEPTS — one owner, so the refusal and the
 *  message that explains it cannot disagree.
 *
 *  BOTH RULES THE SERVING GATE APPLIES: the qualification's pathway must offer
 *  the year (a "Year 13" on a GCSE is outside the system), and the tier's own
 *  declared years must include it where the tier declares any. Where both
 *  declare years the answer is the INTERSECTION; where only one does, that one
 *  is the answer. Checking only the tier would accept a foreign label on an
 *  untiered course, and the learner inheriting it would be refused on their
 *  first practice. */
function yearOptionsOf(course: { spec: Specification | null; level: SpecLevel | null }): string[] {
  const spec = course.spec;
  if (!spec) return [];
  const route = routeForPathwayId(spec.country, pathwayForSpec(spec.country, spec.id)?.id) ??
    curriculumFor(spec.country);
  const routeYears = route?.grades ?? [];
  const tierYears = course.level?.schoolYears ?? [];
  if (routeYears.length > 0 && tierYears.length > 0) {
    return routeYears.filter((y) => tierYears.includes(y));
  }
  return tierYears.length > 0 ? [...tierYears] : [...routeYears];
}

/** The same answer as a public list, for the console's year message. */
export function classYearOptions(
  subject: SubjectId | null | undefined,
  specificationId: string | null | undefined,
  levelId: string | null | undefined,
): string[] {
  const course = classCourseFor(subject, specificationId, levelId);
  return course.ok ? yearOptionsOf(course) : [];
}

/** MAY THIS CLASS MINT LEARNER CREDENTIALS? Null when it may; the refusal name
 *  when it may not.
 *
 *  A SUBJECT-ONLY CLASS IS A REAL CLASS, but it is not a course. Provisioning
 *  it used to succeed and hand out PINs whose every practice request answered
 *  409 `course_incomplete` — credentials that cannot open the product. The
 *  honest answer is to refuse the minting and name the missing declaration,
 *  not to invent a tier band so that "whole subject" can serve: the band would
 *  be a silent default, which is the defect this whole gate exists to remove.
 *
 *  The same function is the server's pre-mint check and the console's reason,
 *  so the two cannot disagree about what is missing. */
export function classProvisionRefusal(
  subject: SubjectId | null | undefined,
  specificationId: string | null | undefined,
  levelId: string | null | undefined,
  yearGroup: string | null | undefined,
): string | null {
  if (!subject || !specificationId) return "course_required";
  const course = classCourseFor(subject, specificationId, levelId);
  if (!course.ok) return course.error;
  if (!yearGroup) return "grade_required";
  return classYearRefusal(course, yearGroup);
}

/** MERGE A CLASS-COURSE WRITE, and make the tier follow the course.
 *
 *  Clearing a course used to leave `levelId` on the record, because only the
 *  fields the request named were written: the class then said "whole subject"
 *  while still carrying Higher, and a later course declaration could inherit a
 *  tier that belonged to a different qualification. The rule is the same one the
 *  learner's record follows: a tier is a fact about ONE course, so a write that
 *  changes or clears `specificationId` without naming a tier CLEARS it, and the
 *  resolver then reports `tier_required` if the new course needs a choice.
 *
 *  `yearGroup` is validated against the resolved course's declared years here,
 *  before it is stored or inherited by a provisioned learner. */
export function applyClassCoursePatch(
  current: ClassCourseFields,
  patch: ClassCourseFields,
): { ok: true; fields: ClassCourseFields } | { ok: false; error: string } {
  const subject = patch.subject !== undefined ? patch.subject : current.subject;
  const currentSpec = current.specificationId ?? null;
  const specificationId = patch.specificationId !== undefined
    ? patch.specificationId
    : currentSpec;
  // A TIER BELONGS TO ONE COURSE, SO IT IS DROPPED WHEN THE COURSE CHANGES —
  // and only then. Re-sending the SAME course without a tier (a partial update
  // from an older client, or a retry) must keep the tier the class already has;
  // treating every write as a change would refuse a valid record.
  const courseChanged = specificationId !== currentSpec;
  const levelId = patch.levelId !== undefined
    ? patch.levelId
    : courseChanged
      ? null
      : (current.levelId ?? null);
  const yearGroup = patch.yearGroup !== undefined
    ? (patch.yearGroup.trim() || undefined)
    : current.yearGroup;
  const course = classCourseFor(subject, specificationId, levelId);
  if (!course.ok) return { ok: false, error: course.error };
  const yearError = classYearRefusal(course, yearGroup);
  if (yearError) return { ok: false, error: yearError };
  return { ok: true, fields: { subject, specificationId, levelId, yearGroup } };
}

export function specById(id: string | undefined): Specification | null {
  if (!id) return null;
  return SPECIFICATIONS.find((s) => s.id === id) ?? null;
}

export function specsFor(country: string | undefined, pathwayId?: string): Specification[] {
  // `country` is optional because a LEARNER MAY HOLD AN INTERNATIONAL PATHWAY
  // WITHOUT HAVING NAMED A COUNTRY: "prefer not to say" plus "I sit Cambridge
  // IGCSE" is a coherent state, and the registry offers the international and
  // independent pathways in every country including that one. An unset country
  // simply matches no national listing, which is exactly what it should do.
  // A CHOSEN PATHWAY SCOPES THE OFFER. This is what makes one country able to
  // run two systems: a Cameroon Anglophone learner is offered the GCE O and A
  // Levels and NOT the BEPC, Probatoire or Baccalauréat, and the reverse. The
  // pathway's own list is the authority — a course no pathway leads to is a
  // course nobody can choose, which the gate asserts.
  const pathway = pathwayForCountry(country, pathwayId);
  if (pathway) {
    // THE PATHWAY'S OWN LIST IS AUTHORITATIVE, INCLUDING WHEN IT IS EMPTY. A
    // pathway whose stages all end without a qualification leads to no
    // specification, and falling through to the country's courses would hand
    // the learner a qualification the system does not offer — the exact
    // substitution this registry exists to prevent. An empty list is answered
    // as empty; `specOptionsFor` then offers the explicit independent course.
    return SPECIFICATIONS.filter((s) => pathway.specificationIds.includes(s.id));
  }
  // "XX" IS NOT A COUNTRY, and it is not treated as one here. The independent
  // specification carries `country: "XX"` so that it has a code, and a learner
  // who declined to say where they study used to match it EXACTLY — so the only
  // course a "prefer not to say" learner was ever offered was the skills
  // pathway, while every unresearched country was offered the international
  // programmes. Declining to name a country is not declining to sit an
  // examination, so XX now falls through to the same list an unresearched
  // country gets: Cambridge IGCSE and the IB, chosen explicitly, with the
  // independent pathway beside them.
  const direct = SPECIFICATIONS.filter((s) => s.country === country && country !== "XX");
  if (direct.length > 0) return direct;
  // No national entry: international qualifications are still available, and
  // the independent pathway always is. Never leave a country with no route.
  return SPECIFICATIONS.filter((s) => s.country === "INT").concat(INDEPENDENT);
}

export function levelOf(spec: Specification, levelId: string | undefined): SpecLevel | null {
  if (!levelId) return null;
  return spec.levels.find((l) => l.id === levelId) ?? null;
}

/** THE TIERS A QUALIFICATION ACTUALLY OFFERS FOR ONE SUBJECT.
 *
 *  `subjectTiers` is a restriction list, not an addition: absent means every
 *  level applies (the common case), a named list narrows it, and an EMPTY list
 *  means the subject is untiered — the course needs no tier because the
 *  qualification has none for it. Deriving the list here rather than at each
 *  call site is what stops a picker from asking a computing learner to choose
 *  between Foundation and Higher on an untiered GCSE. */
export function tiersForSubject(spec: Specification, subject?: SubjectId): SpecLevel[] {
  const allowed = subject ? spec.subjectTiers?.[subject] : undefined;
  if (!allowed) return spec.levels;
  return spec.levels.filter((l) => allowed.includes(l.id));
}

/** WHICH TIER A SCHOOL YEAR SITS — the ONE place the two concepts are joined.
 *
 *  Declared data first (`SpecLevel.schoolYears`): a KCSE Form 4 candidate sits
 *  the Form 4 examination, and CBSE Class 10 sits the Class 10 course, because
 *  the qualification says so. When two tiers declare the same year the answer is
 *  genuinely ambiguous (GCSE Foundation and Higher both span Years 10–11) and
 *  this returns null — the tier is a real choice and must be asked for.
 *
 *  THERE IS NO SECOND BRANCH. The old implementation was
 *  `name.includes(grade) || grade.includes(name)`, a substring test that read the
 *  year "Core" as Cambridge IGCSE's Core tier and "Class 1" as "Class 10": a
 *  coincidence of spelling presented to the learner as their examination tier.
 *  It was replaced for one release by an exact-name match, which fixed the
 *  substring errors but still joined the two concepts by how a level happened to
 *  be spelled; that is gone too. A qualification that has not declared the link
 *  in `schoolYears` has not stated it, so the answer is null and the learner is
 *  asked once. Backward compatibility is not lost: a stored `specLevel` is still
 *  the learner's answer (`resolveCourse` reads it first), and every course whose
 *  data does tie year to tier now says so in data — see the `schoolYears` on
 *  GCSE, A-Level, IGCSE, IB, CBSE, KCSE, the independent bands and the Cameroon
 *  GCE forms. */
export function tierForYear(
  spec: Specification,
  year: string | undefined,
  subject?: SubjectId,
): SpecLevel | null {
  if (!year) return null;
  const tiers = tiersForSubject(spec, subject);
  const declared = tiers.filter((l) => l.schoolYears?.includes(year));
  if (declared.length === 1) return declared[0];
  // More than one tier for this year is a CHOICE, and no tier for it means the
  // qualification does not tie this year to one — both answer null. There is
  // deliberately no name-matching fallback: a qualification that has not declared
  // the relationship has not stated it, and the learner is asked once instead of
  // being placed by a coincidence of spelling.
  return null;
}

/** Match a stored school year to the tier that examines it, if the qualification
 *  declares one. Kept as the public name every existing caller uses; the rule
 *  itself lives in `tierForYear`, which cannot invent a tier from a substring. */
export function levelForGrade(spec: Specification, grade: string | undefined, subject?: SubjectId): SpecLevel | null {
  return tierForYear(spec, grade, subject);
}

export interface ActiveSpec { spec: Specification; level: SpecLevel }

// ── ONE SUBJECT, ONE COURSE ──────────────────────────────────────────────────
//
// A learner does not sit one qualification. GCSE Maths (Foundation) alongside
// A-Level Physics is an ordinary combination, and a profile with a single flat
// course cannot express it — worse, one flat difficulty band pitches one of the
// two subjects at the wrong depth, and one flat board applies the wrong
// vocabulary to the other.
//
// So a course is per subject. These three functions are the only place the
// merge and the completeness rule live, so the enrolment flow, the API that
// backs it, every route that serves a question and every surface that states a
// learner's course answer it identically.

/** The subset of a profile that chooses a course. Anything carrying these
 *  fields — a ProfileState, a plain StudentProfile, a request body — resolves. */
export interface CourseFields {
  country?: string;
  /** The subjects the learner chose to study. Part of the COURSE, because it is
   *  how many of a qualification's subjects they actually sit — see
   *  `chosenSubjects`, which the papers picker reads. */
  subjects?: SubjectId[];
  board?: BoardId;
  exam?: string;
  grade?: string;
  spec?: string;
  specLevel?: string;
  examDate?: string;
  subjectCourses?: Partial<Record<SubjectId, SubjectCourse>>;
  /** The education system the learner follows (lib/curricula/registry.ts), when
   *  their country runs more than one. It scopes which qualifications are
   *  offered and which years they can declare, so it is part of the course
   *  rather than a preference. Absent = the country's own default applies, which
   *  is what every profile enrolled before pathways existed has. */
  pathway?: string;
}

/**
 * The course in force for ONE subject.
 *
 * A per-subject entry wins FIELD BY FIELD, so an entry naming only a tier
 * inherits the country and board rather than losing them; no entry at all means
 * the learner's flat course, which is what every profile enrolled before
 * per-subject courses existed has.
 *
 * Callers with a subject in hand must pass it. `specForProfile(profile)` with no
 * subject is the single-course answer — correct for a reader that genuinely has
 * one course (a countdown, a headline) and wrong for anything pedagogical. */
export function courseForSubject(profile: CourseFields, subject?: SubjectId): CourseFields {
  if (!subject) return profile;
  const per = profile.subjectCourses?.[subject];
  if (per) return { ...profile, ...per };
  // No entry for this subject. The flat fields are this learner's course ONLY
  // when they never configured a per-subject course at all — a profile enrolled
  // before per-subject courses existed. Once one subject has its own course,
  // silence about another subject means NOT CHOSEN, not "the same as the first":
  // falling back there would hand Biology the Maths qualification, which is the
  // one-course-for-everything defect per-subject courses exist to remove. The
  // cleared fields make `courseGaps` name the subject, so a surface can ask
  // rather than plan work against a course nobody picked.
  const perSubject = profile.subjectCourses && Object.keys(profile.subjectCourses).length > 0;
  if (!perSubject) return profile;
  return {
    ...profile,
    spec: undefined,
    specLevel: undefined,
    board: undefined,
    exam: undefined,
    examDate: undefined,
  };
}

/** Does this qualification contain this subject at all?
 *
 *  The one question that stops a single selection from becoming a curriculum
 *  for every subject: the Digital SAT covers mathematics and nothing else, so a
 *  learner who picked it for Maths has not thereby chosen a Biology course.
 *  Everything that offers a choice (onboarding, /curriculum) and everything that
 *  resolves one (specForProfile, courseGaps) reads this. */
export function coversSubject(spec: Specification, subject: SubjectId): boolean {
  return Boolean(spec.coverage[subject]);
}

/** The qualifications a country offers THAT CONTAIN THIS SUBJECT, in the order
 *  the country lists them. Used by every picker, so a surface can never offer a
 *  course it would then have to refuse. The independent pathway covers every
 *  STEM subject, so this is never empty. */
export function specOptionsFor(country: string, subject: SubjectId, pathwayId?: string): Specification[] {
  const eligible = specsFor(country, pathwayId).filter((s) => coversSubject(s, subject));
  return eligible.length > 0 ? eligible : [INDEPENDENT];
}

/** THE SUBJECTS THIS LEARNER ACTUALLY STUDIES under a qualification.
 *
 *  A qualification's COVERAGE is what it can teach; a learner's SUBJECTS are what
 *  they chose. The papers page read the first as if it were the second, so a
 *  learner who picked only Maths was offered physics, chemistry, biology and
 *  computing papers — 28 rows for a course of one subject. Reported exactly as
 *  "why are there bio or physics papers shown when the student only selected
 *  maths?"
 *
 *  Declared choices win, and per-subject courses count as declared (that is what
 *  a course entry IS). A qualification only teaches the subjects in its own
 *  coverage, so an entry for a subject it does not cover is not offered. With
 *  NOTHING declared — an anonymous visitor, or a profile from before subject
 *  choice existed — the whole coverage is the only honest answer, and it is what
 *  makes the picker usable without a profile.
 */
export function chosenSubjects(
  profile: CourseFields | null | undefined,
  spec: Specification,
): SubjectId[] {
  const covered = SUBJECT_IDS.filter((s) => spec.coverage[s]);
  const declared = [
    ...(profile?.subjects ?? []),
    ...Object.keys(profile?.subjectCourses ?? {}),
  ] as SubjectId[];
  const chosen = covered.filter((s) => declared.includes(s));
  return chosen.length > 0 ? chosen : covered;
}

/** The specification a profile is following FOR ONE SUBJECT: an explicit choice
 *  first, then a board + exam + grade match, then the country's first
 *  specification at its lowest tier. Deterministic — same profile and subject
 *  always yield the same path. */
export function specForProfile(profile: CourseFields, subject?: SubjectId): ActiveSpec {
  const p = courseForSubject(profile, subject);
  const candidates = specsFor(p.country ?? "XX", p.pathway);
  const explicit = specById(p.spec);
  // An explicit choice is honoured only for a subject it actually contains. A
  // learner who named a maths-only qualification and also declared Biology has
  // not chosen a Biology course, and believing the maths one here is exactly how
  // one selection quietly becomes a curriculum for every subject — biology work
  // would then be planned against a coverage set with no biology in it.
  if (explicit && (!subject || coversSubject(explicit, subject))) {
    // THE TIER IS READ THROUGH THIS SUBJECT'S TIER LIST. A level the
    // qualification has but does not offer for this subject is not this
    // course's tier, and the year answers it only where the qualification
    // declares that it does (`tierForYear`).
    const offered = tiersForSubject(explicit, subject);
    const lvl =
      offered.find((l) => l.id === p.specLevel) ??
      tierForYear(explicit, p.grade, subject) ??
      offered[0] ??
      explicit.levels[0];
    return { spec: explicit, level: lvl };
  }
  // With a subject in hand, only qualifications that teach it are candidates —
  // otherwise the country's first listing (often a maths paper) becomes the
  // fallback course for every other subject.
  const eligible = subject ? candidates.filter((s) => coversSubject(s, subject)) : candidates;
  // A SUBJECT THE COUNTRY HAS NO QUALIFICATION FOR FALLS TO THE INDEPENDENT
  // PATHWAY — never to the country's first listing. `pool = candidates` was safe
  // only while every national course covered all five subjects, and the moment
  // one did not it handed back a qualification that does not teach the subject:
  // Guatemala's Graduandos can be a maths course only (its assessment is Lectura
  // and Matemática), so a learner asking for physics under it was answered with
  // "gt-diversificado" — a course with no physics in it. `any-independent` reaches
  // every concept, which is the one course that can honestly carry a subject the
  // national assessment does not examine.
  const pool = eligible.length > 0 ? eligible : subject ? [INDEPENDENT] : candidates;
  const byBoard = p.board ? pool.filter((s) => s.board === p.board) : [];
  const byExam = p.exam
    ? pool.filter((s) => s.board === p.board || s.id.includes(p.exam!.toLowerCase()))
    : [];
  const spec = byBoard[0] ?? byExam[0] ?? pool[0] ?? INDEPENDENT;
  const level = tierForYear(spec, p.grade, subject) ?? tiersForSubject(spec, subject)[0] ?? spec.levels[0];
  return { spec, level };
}

/**
 * A LEARNER'S COURSE AS DATA, so every layer can act on the SAME one.
 *
 * The serve, the diagnostic, the papers and the curriculum map each resolve an
 * `ActiveSpec`; the tutor needed the course too (a model that is not told the
 * qualification cannot pitch at the tier or use the board's words) and had no
 * single value to read. This is that value: resolved once from the profile and
 * the subject, so a surface can never disagree with another about which course
 * a learner is on.
 */
export interface CourseSummary {
  specificationId: string;
  country: string;
  board: BoardId;
  /** The qualification's own name (GCSE, KCSE) — data, never translated: a
   *  student in any language sits the same exam under the same name. */
  qualification: string;
  /** The system's own name for the tier ("Higher tier", "Form 4"). Data. */
  tier: string;
  /** The generic tier key (lvl.*), which IS translated. */
  tierKey: TierId;
  levelId: string;
  /** Practice difficulty the tier targets (0–1). */
  difficulty: number;
  /** The school year the learner declared, in their own system's words ("" when
   *  they have not answered it). Separate from `tier` on purpose: a year is not
   *  an examination tier and this value never stands in for one. */
  year: string;
  /** False when `tier` is a serving fallback for an ANSWERED-NOWHERE choice.
   *  A surface that states the learner's course must not present an unconfirmed
   *  tier as theirs. */
  tierConfirmed: boolean;
  /** Canonical → local vocabulary this board substitutes. */
  terms: Array<{ from: string; to: string }>;
  /** True when a qualification curriculum is mapped for this subject and year.
   *  False for a valid non-qualification stage that OpenMind has not authored
   *  yet: the pathway is real, the teaching content is not. */
  mapped: boolean;
  /** The curriculum stage the year sits in, in the system's own words ("" when
   *  the pathway does not model stages). Separate from `tier`: a stage is what
   *  programme the learner follows, a tier is what examination depth they sit. */
  stage: string;
}

export function courseSummaryFor(profile: CourseFields, subject?: SubjectId): CourseSummary {
  const active = specForProfile(profile, subject);
  // ONE RESOLUTION, so the summary cannot state a tier the course gate calls
  // unanswered. `subject` is optional on this function because some readers have
  // exactly one course; the resolution needs one, so the single-course answer is
  // used in that case (the same rule `courseForSubject` applies).
  const resolved = subject ? resolveCourse(profile, subject) : null;
  // A VALID STAGE WITH NO MAPPED CURRICULUM IS NOT A QUALIFICATION. The
  // display resolver below still has a deterministic fallback (it must name
  // SOMETHING for a countdown), but this summary is what a surface states about
  // the learner, so it says stage + no qualification rather than dressing the
  // fallback as a course. `mapped: false` is the field a caller checks.
  const unmappedStage = resolved && !resolved.mapped ? resolved.stage : null;
  return {
    specificationId: unmappedStage ? "" : active.spec.id,
    country: active.spec.country,
    board: active.spec.board,
    qualification: unmappedStage ? "" : active.spec.name,
    tier: unmappedStage ? unmappedStage.name : active.level.name,
    tierKey: active.level.tier,
    levelId: unmappedStage ? "" : active.level.id,
    difficulty: unmappedStage ? 0 : active.level.difficulty,
    year: resolved?.year ?? profile.grade ?? "",
    tierConfirmed: resolved ? resolved.source !== "fallback" : true,
    terms: unmappedStage ? [] : termsFor(active.spec.board),
    mapped: resolved ? resolved.mapped : true,
    stage: resolved?.stage?.name ?? "",
  };
}

/** A course decision the engine genuinely cannot make without. */
export type CourseField = "country" | "pathway" | "grade" | "spec" | "specLevel";

/**
 * What one subject's course still has NOT decided, named field by field.
 *
 * The list is deliberately short, and it is the whole of the requirement: where
 * the learner studies (a mapped country, or the explicit independent route),
 * what year they are in, which qualification and tier they sit (or an explicit
 * independent course). Anything beyond that would be configuration for its own
 * sake.
 *
 * An empty `spec` is only honest where the learner's country offered no
 * qualifications to choose from. Where options existed, silence is not
 * "independent" — it is the silent default `specForProfile` used to fall back
 * to, and refusing it is the point: a recommendation must never rest on a
 * course the learner did not choose.
 */
/** A COURSE, RESOLVED INTO ITS SEPARATE PARTS — the one owner of the question
 *  "what has this learner actually told us about their course?".
 *
 *  The three things a course is made of are modelled separately and can no
 *  longer be mistaken for each other:
 *
 *    YEAR      `year` — the label the learner's own system uses ("Year 11",
 *              "Form 4", "Class 10"). Valid values come from the qualification's
 *              PATHWAY, not from the qualification's tier list.
 *    TIER      `tier` — the examination tier the record ANSWERS (Core/Extended,
 *              Foundation/Higher, SL/HL). Null when nothing answers it.
 *    SERVING   `effective` — the tier practice is pitched at, with `source`
 *              saying why: `chosen` (the record), `year` (the qualification
 *              declares that this year sits that tier), `single` (the
 *              qualification offers one tier for this subject, so there is
 *              nothing to answer), `stage` (a non-qualification stage supplies
 *              no tier at all) or `fallback` (a real choice is unanswered —
 *              which is REPORTED as a gap, never presented as the learner's
 *              course).
 *
 *    STAGE     `stage` — the curriculum stage the declared year sits in, when
 *              the pathway models stages. A stage MAY declare no qualification.
 *
 *    MAPPING   `mapped` — whether OpenMind has a qualification curriculum for
 *              this subject and year. A valid pathway with no authored
 *              curriculum is `complete: true, mapped: false, status:
 *              "unmapped"`: there is nothing more for the learner to answer,
 *              and nothing may be served. That is different from an INVALID
 *              pathway (`complete: false` with a named gap).
 *
 *  `complete` is false while a real choice is unanswered, so an incomplete
 *  selection cannot be read downstream as a confirmed curriculum. `complete`
 *  does not mean `mapped`: the two questions are deliberately separate.
 */
export interface CourseResolution {
  /** The qualification the record names, when it names one that teaches this
   *  subject. Null otherwise — and null is never replaced by a plausible one. */
  spec: Specification | null;
  /** The declared school year, verbatim from the record ("" when unanswered). */
  year: string;
  /** The years this course's system offers. */
  years: string[];
  /** The tiers this qualification offers FOR THIS SUBJECT (empty = untiered). */
  tiers: SpecLevel[];
  /** The tier the record answers, or null. */
  tier: SpecLevel | null;
  /** False when the qualification declares the school years its tiers serve
   *  and the learner's year is in none of them — a Year 9 learner on a GCSE.
   *  Distinct from "no tier chosen": there is nothing to choose, because the
   *  course does not cover the year. */
  yearCovered: boolean;
  /** The tier serving uses, and why — see the doc comment above. Null when no
   *  qualification is resolved (a non-qualification stage, or no course at
   *  all); a caller must not manufacture one. */
  effective: SpecLevel | null;
  source: "chosen" | "year" | "single" | "fallback" | "stage";
  /** The curriculum stage the declared year sits in, or null when the pathway
   *  does not model stages. */
  stage: CurriculumStage | null;
  /** Is a curriculum mapped for this subject and year? False is a statement
   *  about authored content, never about whether the pathway is valid. */
  mapped: boolean;
  /** `unmapped` is a COMPLETE declaration with no authored curriculum. */
  status: "complete" | "incomplete" | "unmapped";
  gaps: CourseField[];
  complete: boolean;
}

/** THE SPECIFICATIONS THAT END THIS STAGE FOR THIS SUBJECT.
 *
 *  Empty is a first-class answer: the stage may end in no award, or its award
 *  may not teach this subject (Guatemala's Graduandos is mathematics-only).
 *  That makes the subject row a VALID PATHWAY WITH NO MAPPED CURRICULUM, not an
 *  incomplete course asking the learner to choose a qualification the system
 *  does not set. The stage's `specIds` are derived from its qualifications by
 *  `routeForPathway`; this function only applies the qualification's own
 *  subject coverage, which is the same data every picker reads. */
export function stageSpecsFor(stage: CurriculumStage, subject: SubjectId): Specification[] {
  return (stage.specIds ?? [])
    .map((id) => specById(id))
    .filter((spec): spec is Specification => Boolean(spec && coversSubject(spec, subject)));
}

export function resolveCourse(profile: CourseFields, subject: SubjectId): CourseResolution {
  const c = courseForSubject(profile, subject);
  // EVERY country that names somewhere has a route, because an unnamed one is
  // not the learner's fault and must not be a wall. This read `?? (c.country
  // === "XX" ? INDEPENDENT_ROUTE : null)` — only the explicit "Prefer not to
  // say" got the independent pathway — while `specsFor`, ten lines below, has
  // always fallen back to the international qualifications for ANY country it
  // has no national entry for, under the comment "Never leave a country with no
  // route." The two disagreed, and the disagreement was a dead end: 53 of the
  // 70 countries the picker then offered (France, Germany, Italy, Spain, Japan,
  // China, Vietnam, Colombia, …) had no national course, so `country` was
  // reported as missing, the qualification step's own gate
  // (`courseGaps.length === 0`) could never be satisfied, and `Next` stayed
  // disabled for ever. Measured live: a learner could create an account and then
  // never leave step 4 of 6 — which reads exactly like "sign-up does not work".
  // Those countries have courses now (see NATIONAL_COURSES, which is why this
  // fallback is reached by an unrecorded country rather than by a wall).
  //
  // The independent pathway IS a course — the rule this function's own doc
  // states — and it carries real grades (Foundations / Core / Advanced) and
  // real tiers, so the learner still has to choose a qualification and a level.
  // Falling back here does not weaken the requirement; it removes a demand the
  // product cannot honour.
  // WHICH SYSTEM'S YEARS THIS COURSE ACTUALLY HAS. The qualification's own
  // pathway answers it, because a qualification is offered by exactly one
  // pathway and that pathway's years are the years its learner declares. Falling
  // back to the country/pathway record is right only while no qualification has
  // been chosen — which is the state the course step starts in.
  //
  // Without this the two halves disagreed: /curriculum offered a qualification's
  // own years (Years 10–13 for Cambridge IGCSE) while this gate measured the
  // year group against the pathway in force (the independent pathway's
  // Foundations / Core / Advanced, for a country with no mapped route), so
  // choosing "Year 10" and pressing Save produced a course this function called
  // incomplete for ever. The screen's own comment forbids exactly that loop.
  const route = c.country
    ? routeForPathwayId(c.country, pathwayForSpec(c.country, c.spec)?.id) ??
      routeForPathwayId(c.country, c.pathway) ??
      curriculumFor(c.country) ?? INDEPENDENT_ROUTE
    : null;
  // ── A CURRICULUM STAGE THAT DOES NOT LEAD TO A QUALIFICATION ─────────
  //
  // Key Stage 3, Cameroon's Forms 1–3 and Guatemala's ciclo básico are real
  // education that ends in no award. When the learner's year sits in such a
  // stage and they have not named a qualification, there is nothing left to
  // choose: the pathway is complete and the curriculum is UNMAPPED. Returning
  // early here is what stops the rest of this function from falling through to
  // a qualification's first tier — a Year 8 pupil is not GCSE Foundation.
  //
  // An EXPLICIT qualification is still honoured, and still checked against its
  // own declared years below: a learner who names a GCSE for Year 8 gets the
  // qualification gap, not a silent stage. The stage only answers the question
  // the learner did not answer.
  const stage = stageForYear(route, c.grade);
  const stageSpecs = stage ? stageSpecsFor(stage, subject) : [];
  if (stage && stageSpecs.length === 0 && !c.spec) {
    return {
      spec: null,
      year: c.grade ?? "",
      years: route?.grades ?? [],
      tiers: [],
      tier: null,
      yearCovered: true,
      effective: null,
      source: "stage",
      stage,
      mapped: false,
      status: "unmapped",
      gaps: [],
      complete: true,
    };
  }
  const out: CourseField[] = [];
  if (!route) out.push("country");
  // WHICH EDUCATION SYSTEM — asked only where the answer is genuinely open.
  //
  // A country with one school system (or none) needs no question: its years and
  // its qualifications are what they are, and asking a UK learner to confirm they
  // follow the UK system would be a step with one real answer. Cameroon has two
  // national systems running side by side, and the UAE runs its MOE curriculum
  // beside the international programmes private schools are licensed to teach
  // (British, American, IB, Indian, Pakistani, French, German, Canadian,
  // Filipino). In both, until the learner says which one they follow, NOTHING
  // downstream is answerable: the years they can declare differ, the
  // qualifications differ and the depth band differs. Guessing one would be the
  // country-as-curriculum defect this registry exists to remove, so the gap is
  // named and the step asks.
  if (pathwayChoiceRequired(c.country) && !pathwayForCountry(c.country, c.pathway)) out.push("pathway");
  if (route && !route.grades.includes(c.grade ?? "")) out.push("grade");
  // A STAGE WITH EXACTLY ONE QUALIFICATION FOR THIS SUBJECT HAS NOTHING TO
  // CHOOSE. It supplies that qualification the same way a one-tier course
  // supplies its tier; the learner still may not be served until the year is
  // covered. A stage with several leaves the choice to the learner, and an
  // explicit record always wins.
  const chosenSpecId = c.spec ??
    (stage && stageSpecs.length === 1 ? stageSpecs[0].id : undefined);
  // A qualification that does not contain the subject is not this subject's
  // course, whatever else it gets right.
  const spec = specById(chosenSpecId) ?? null;
  const covered = spec ? coversSubject(spec, subject) : false;
  if (!covered) out.push("spec");
  // THE TIER LIST COMES FROM THE QUALIFICATION AND THE SUBJECT — not from the
  // country's route, and not from every level the qualification has.
  const tiers = covered && spec ? tiersForSubject(spec, subject) : [];
  // A tier is ANSWERED only when the record names one this subject offers. A
  // stored tier from another course (a GCSE "higher" left on a record now
  // pointing at IGCSE) is not an answer to this course's question.
  const stored = c.specLevel ? tiers.find((l) => l.id === c.specLevel) ?? null : null;
  const byYear = covered && spec ? tierForYear(spec, c.grade, subject) : null;
  const answered = stored ?? byYear;
  // ── DOES THIS QUALIFICATION EVEN COVER THIS YEAR? ─────────────────────
  // A tier's `schoolYears` is the DECLARED link between a school year and the
  // examination tier. Where a qualification declares years and the learner's
  // year is in none of them, the year is not in this course: a Year 9 learner
  // holding a GCSE is not a GCSE Foundation candidate, they are a KS3 learner
  // with no KS3 course in the registry. Reporting that as "choose a tier" would
  // ask them to answer a question their course does not put — and the answer
  // they picked (Foundation) would then be attributed to a curriculum they are
  // not sitting. The gap is therefore the QUALIFICATION, not the tier.
  const declaredYears = [...new Set(tiers.flatMap((l) => l.schoolYears ?? []))];
  const yearCovered = declaredYears.length === 0 || !c.grade || declaredYears.includes(c.grade);
  // A REAL CHOICE THAT HAS NOT BEEN MADE IS A GAP, not a default. One tier means
  // there is nothing to choose; an empty list means the qualification is untiered
  // for this subject and asking would be asking a question the exam does not put.
  if (!yearCovered) out.push("spec");
  else if (tiers.length > 1 && !answered) out.push("specLevel");
  const effective = answered ?? tiers[0] ?? spec?.levels[0] ?? null;
  const source: CourseResolution["source"] = stored
    ? "chosen"
    : byYear ? "year" : "single";
  return {
    spec,
    year: c.grade ?? "",
    years: route?.grades ?? [],
    tiers,
    tier: stored,
    yearCovered,
    // A curriculum is mapped only when a qualification that teaches THIS
    // subject also covers THIS year. A qualification that does not cover the
    // year is not a curriculum for it, and must not be presented as one.
    mapped: Boolean(covered && spec && yearCovered),
    status: out.length > 0 ? "incomplete" : "complete",
    stage,
    effective,
    source: tiers.length > 1 && !answered ? "fallback" : source,
    gaps: out,
    complete: out.length === 0,
  };
}

/** What one subject's course still has NOT decided. Delegates to
 *  `resolveCourse`, so the gate the screens read and the gate the API enforces
 *  cannot drift apart. */
export function courseGaps(profile: CourseFields, subject: SubjectId): CourseField[] {
  return resolveCourse(profile, subject).gaps;
}

/** A course that is safe to SERVE from, or the reason it is not.
 *
 *  `specForProfile` deliberately keeps a deterministic fallback so a countdown
 *  or a paper tag can always name a course. That fallback is not an answer to
 *  "what should this learner be taught?": when a qualification has Foundation
 *  and Higher and the learner has chosen neither, `specForProfile` returns the
 *  first offered tier. For GCSE that is Foundation, and a Year 11 Higher learner
 *  whose record lost its tier would then be assessed one tier down without any
 *  surface saying so.
 *
 *  Pedagogical callers use THIS gate instead. It resolves the same course with
 *  the subject in hand, refuses an incomplete one, and returns the `effective`
 *  tier only after `resolveCourse` has confirmed there is no unanswered choice.
 *  A one-tier qualification is complete with no tier chosen; a multi-tier one is
 *  not. Keeping the distinction here means every caller — the diagnostic today,
 *  any later serving surface — gets the same answer. */
export type ServingCourse =
  | { ok: true; active: ActiveSpec; resolution: CourseResolution }
  | {
      ok: false;
      /** `incomplete` = the learner still has a question to answer;
       *  `curriculum_not_authored` = the pathway is complete, but OpenMind has
       *  no teaching content for it yet. Two different remedies: ask the
       *  learner, or author the curriculum. */
      reason: "incomplete" | "curriculum_not_authored";
      missing: CourseField[];
      resolution: CourseResolution;
    };

/** A COURSE NAMED EXPLICITLY IN A REQUEST, validated rather than trusted.
 *
 *  A `?spec=` parameter is a legitimate request — a teacher opening a paper by
 *  name, a shared link. It is not a reason to skip the rules: the qualification
 *  must exist, must teach this subject, and (where a tier is named) must offer
 *  that tier for this subject. A multi-tier qualification with no tier named is
 *  refused rather than given its first level, for the same reason a learner's
 *  record is: the first level of the GCSE is Foundation.
 *
 *  Unknown ids are REFUSED, never dropped back to the learner's own course. A
 *  caller that asked for a course and silently received a different one has been
 *  lied to about what it is holding. */
export type ExplicitCourse =
  | { ok: true; active: ActiveSpec }
  | { ok: false; error: "unknown_spec" | "course_does_not_teach_subject" | "unknown_tier" | "tier_required" };

export function explicitCourse(
  specId: string | undefined,
  levelId: string | undefined,
  subject: SubjectId,
): ExplicitCourse {
  const spec = specById(specId);
  if (!spec) return { ok: false, error: "unknown_spec" };
  if (!coversSubject(spec, subject)) return { ok: false, error: "course_does_not_teach_subject" };
  const tiers = tiersForSubject(spec, subject);
  if (levelId) {
    const level = tiers.find((l) => l.id === levelId);
    return level ? { ok: true, active: { spec, level } } : { ok: false, error: "unknown_tier" };
  }
  if (tiers.length > 1) return { ok: false, error: "tier_required" };
  return { ok: true, active: { spec, level: tiers[0] ?? spec.levels[0] } };
}

export function servingCourseFor(profile: CourseFields, subject: SubjectId): ServingCourse {
  const resolution = resolveCourse(profile, subject);
  if (!resolution.complete) {
    return {
      ok: false,
      reason: "incomplete",
      // `resolveCourse` names every gap. The fallback is for a caller holding a
      // malformed record the resolver could not classify: silence there would be
      // a silent course again, so it is reported as the missing qualification.
      missing: resolution.gaps.length > 0 ? resolution.gaps : ["spec"],
      resolution,
    };
  }
  // A COMPLETE PATHWAY IS NOT A MAPPED CURRICULUM. A non-qualification stage
  // resolves with no spec and no tier; serving it would either invent a course
  // or pitch at somebody else's. It is refused by a DIFFERENT reason, so the
  // surface can say "we have recorded your stage and not yet authored it"
  // instead of asking the learner to answer a field that no longer exists.
  if (!resolution.mapped || !resolution.spec || !resolution.effective) {
    return { ok: false, reason: "curriculum_not_authored", missing: [], resolution };
  }
  return {
    ok: true,
    active: { spec: resolution.spec, level: resolution.effective },
    resolution,
  };
}

/** Every DECLARED subject whose course is not yet complete, with the fields
 *  still missing. This is the gate enrolment (and the API behind it) uses, so a
 *  learner can never reach personalised work on a course nobody finished
 *  choosing. A learner who declared no subjects has nothing to configure. */
export function incompleteSubjects(
  profile: CourseFields & { subjects?: SubjectId[] },
): Array<{ subject: SubjectId; missing: CourseField[] }> {
  return (profile.subjects ?? [])
    .map((subject) => ({ subject, missing: courseGaps(profile, subject) }))
    .filter((x) => x.missing.length > 0);
}

/** The difficulty band practice should target for a profile (0–1). Consumed by
 *  generateQuestionAt, so a Foundation student and an A-Level student work the
 *  same concept at different depths. */
export function difficultyFor(active: ActiveSpec): number {
  return active.level.difficulty;
}

// ── Coverage ────────────────────────────────────────────────────────────────

/**
 * Stage-0 primary arithmetic: the eight concepts a cohort ABOVE the foundation
 * tier does not examine.
 *
 * WHY THIS LIST EXISTS, and why it is not a difficulty judgement. `npm run
 * content-audit` measures the production serve path — per course and per
 * concept, through `lib/operations.ts#servePractice`, the same function
 * `/api/progress` calls — and found that the ENTIRE advanced-content shortfall
 * is these eight. Each has a generator ceiling of 0.30–0.50; a cohort targeting
 * 0.87–0.90 can therefore never be served at its own target for them. The
 * measurement across all 271 course×subject rows: **0 shortfalls are search, 0
 * are missing content, 412 are generator ceilings** — and 126 of the 135
 * concepts meet their course's target exactly, including every physics,
 * chemistry, biology and computing course at every level.
 *
 * So the fix is NOT a harder question. For a concept named `addition`, "more
 * reasoning, more steps, an unfamiliar representation" is not a harder addition
 * question — it is a different concept. And the engine suite deliberately
 * depends on genuinely low-ceiling concepts existing (`negatives` drives the
 * ceiling-climb test; `place-value` must score below `quadratics`).
 *
 * What was actually wrong was the ASSIGNMENT: these eight sat in 13 advanced
 * maths cohorts — GCSE Higher, IB SL/HL, CBSE 11–12, HSC, KCSE Form 4 and the
 * rest — because those levels declare `stages: [0, 4]`. A level whose tier is
 * above `foundation` should not examine them. Note what is NOT done here: they
 * are not removed from the genome, and every cohort genuinely learning them
 * (foundation and below) still teaches them. A board that really does examine
 * stage-0 arithmetic at an advanced tier can name the concept in `include`,
 * which wins (see the precedence note on `excludedFromLevel`).
 */
const PRIMARY_ARITHMETIC: readonly string[] = [
  "addition",
  "subtraction",
  "place-value",
  "multiplication",
  "division",
  "order-ops",
  "negatives",
  "rounding",
];

/** Specifications whose HIGHER tier still examines basic and additional
 *  Foundation content. AQA GCSE Mathematics 8300 says all content can be
 *  assessed on Higher papers and expects Higher candidates to be confident with
 *  basic Foundation content (specification, subject content). Removing these
 *  concepts from Higher was a CURRICULUM error, not a difficulty decision: the
 *  generator ceilings still mean a Higher learner is not handed a harder
 *  addition item merely because the concept is available. Availability and
 *  question demand are separate facts (see lib/content-ceiling.ts). */
const HIGHER_INCLUDES_PRIMARY = new Set(["uk-gcse"]);

/** Is this tier above the foundation tier? Derived from the TIERS ORDER rather
 *  than a hand-written set of level ids, so a new level cannot be added with
 *  the wrong behaviour by being forgotten from a list. */
function tierTeachesPrimaryArithmetic(tier: TierId): boolean {
  return TIERS.indexOf(tier) <= TIERS.indexOf("foundation");
}

/**
 * THE ONE exclusion rule — read by BOTH `coverageOf` (the concept list) and
 * `inSpecification` (the single-concept question), because a rule with two
 * copies has two answers, and these two must never disagree about whether a
 * concept is in a learner's course.
 *
 * Precedence, strongest first: an explicit `exclude` by name; then an explicit
 * `include` by name; then this rule; then the stage window. So naming a concept
 * in `include` is what a board does when it genuinely examines it, and naming
 * it in `exclude` always wins.
 */
function primaryArithmeticExcluded(spec: Specification, level: SpecLevel, conceptId: string, explicitlyIncluded: boolean): boolean {
  if (explicitlyIncluded) return false;
  // AQA GCSE Higher is the named exception: the board examines this content at
  // both tiers, so excluding it would make the course narrower than the
  // specification. The demand question is answered by the bank's depth, not by
  // hiding a required concept.
  if (level.tier === "higher" && HIGHER_INCLUDES_PRIMARY.has(spec.id)) return false;
  return !tierTeachesPrimaryArithmetic(level.tier) && PRIMARY_ARITHMETIC.includes(conceptId);
}

function windowFor(spec: Specification, level: SpecLevel, subject: SubjectId): StageWindow | null {
  const specWin = spec.coverage[subject];
  if (!specWin) return null;
  const narrowed = level.narrow?.[subject] ?? level.stages;
  const min = Math.max(specWin[0], narrowed[0]) as StageId;
  const max = Math.min(specWin[1], narrowed[1]) as StageId;
  if (max < min) return null; // tier narrows the subject away entirely
  return [min, max];
}

/** Genome concepts this specification contains at this level. Resolution is
 *  against the real genome, so an id that does not exist cannot be claimed. */
/** Where an unplaced learner should BEGIN this course. This is deliberately
 *  not `coverageOf()[0]`: a Higher course may CONTAIN foundational arithmetic
 *  for remediation and still must not OPEN on it. An unplaced Year 10 Higher
 *  learner belongs at fractions; Foundation really does begin at place value.
 *  The course's coverage remains the authority for what is available, and a
 *  Higher course made only of foundational concepts still returns its first
 *  one rather than nothing. */
export function startConceptFor(active: ActiveSpec, subject?: SubjectId): Concept | undefined {
  const covered = coverageOf(active).filter((c) => !subject || c.subject === subject);
  if (active.level.tier !== "higher") return covered[0];
  return covered.find((c) => !PRIMARY_ARITHMETIC.includes(c.id)) ?? covered[0];
}

export function coverageOf(active: ActiveSpec): Concept[] {
  const { spec, level } = active;
  const include = new Set(level.include ?? []);
  const exclude = new Set(level.exclude ?? []);
  const out: Concept[] = [];
  for (const subject of Object.keys(spec.coverage) as SubjectId[]) {
    const win = windowFor(spec, level, subject);
    if (!win) continue;
    for (const c of bySubject(subject)) {
      const inWindow = c.stage >= win[0] && c.stage <= win[1];
      const named = include.has(c.id);
      if (exclude.has(c.id)) continue;
      if (primaryArithmeticExcluded(spec, level, c.id, named)) continue;
      if (inWindow || named) out.push(c);
    }
  }
  // Preserve genome order (subject groups, then stage) rather than lookup order.
  const order = new Map(CONCEPTS.map((c, i) => [c.id, i]));
  return out.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

export interface CoverageReport {
  covered: number;
  genomeTotal: number;
  bySubject: Record<string, number>;
  /** Concepts in the genome that this specification does not contain. Shown to
   *  the student so the platform never implies their course is the whole map. */
  outside: Concept[];
}

export function coverageReport(active: ActiveSpec): CoverageReport {
  const covered = coverageOf(active);
  const ids = new Set(covered.map((c) => c.id));
  const bySubject: Record<string, number> = {};
  for (const c of covered) bySubject[c.subject] = (bySubject[c.subject] ?? 0) + 1;
  return {
    covered: covered.length,
    genomeTotal: CONCEPTS.length,
    bySubject,
    outside: CONCEPTS.filter((c) => !ids.has(c.id)),
  };
}

/** Is this concept part of the student's specification? The next-step engine
 *  prefers in-specification work but never hides out-of-specification evidence
 *  (a misconception found in any concept still gets remediated). */
export function inSpecification(active: ActiveSpec, conceptId: string): boolean {
  const c = CONCEPTS.find((x) => x.id === conceptId);
  if (!c) return false;
  const win = windowFor(active.spec, active.level, c.subject);
  if (!win) return false;
  if (active.level.exclude?.includes(conceptId)) return false;
  // The SAME rule the concept list applies, not a second copy of it: these two
  // must agree, or a course that omits `addition` from its map would still
  // answer "yes, that is in your course" for it.
  const named = active.level.include?.includes(conceptId) ?? false;
  if (primaryArithmeticExcluded(active.spec, active.level, conceptId, named)) return false;
  return (c.stage >= win[0] && c.stage <= win[1]) || named;
}

/** Grade options a student can pick for their country, for the enrolment UI. */
export function levelsOf(spec: Specification): SpecLevel[] {
  return spec.levels;
}
