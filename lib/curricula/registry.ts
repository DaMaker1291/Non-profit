// ─────────────────────────────────────────────────────────────────────────────
// THE CURRICULUM REGISTRY (§1, §7, §17) — country → education system → years →
// qualifications → specifications.
//
// WHY THIS EXISTS. Every layer below asked one part of "what does this learner's
// school look like?" and the COUNTRY was the only key any of them had:
// lib/curriculum.ts mapped a country code to ONE year list and ONE board list,
// and lib/specifications.ts mapped a country code to a flat list of
// qualifications. That is right while a country has exactly one general
// secondary system, and it is wrong the moment one does not.
//
// Cameroon is the reference case, and it is why this is a data model rather than
// an exception. Its Ministry of Secondary Education runs two systems side by
// side: an Anglophone system (five years of first cycle to the GCE Ordinary
// Level, two more to the GCE Advanced Level) and a Francophone system (four
// years to the BEPC, then the Probatoire and the Baccalauréat). A learner there
// does not "follow Cameroon" — they follow one of two systems, and a single
// country → route record cannot say which. Measured before this file existed:
// `curriculumFor("CM")` was null, so a Cameroonian learner was shown the
// INDEPENDENT route's band names (Foundations / Core / Advanced) as if they were
// school classes, and `specsFor("CM")` fell back to Cambridge IGCSE and the IB —
// the international qualifications that exist as ALTERNATIVES, handed over as
// the automatic answer.
//
// THE RULE THIS FILE ENCODES: **the country decides which pathways are
// available; the pathway decides which years, qualifications and specifications
// the learner is actually offered.** Cambridge IGCSE and the IB stay available
// to everybody, and stop being the fallback for everybody.
//
// WHAT IS DELIBERATELY *NOT* CLAIMED, and which field keeps each claim honest:
//
//   · `recordReview` — how far the STRUCTURAL record (years, qualifications,
//     boards, languages, sources) has been checked. "mapped" means the record
//     exists because the country already had a route in production, and its
//     citations have not been collected yet. The gate refuses to let such a
//     record claim "researched".
//   · `mappingReview` — how far the CONCEPT MAPPING (`specificationIds`) has
//     been checked. Nothing here is above "mapped": OpenMind mapping a
//     qualification onto the genome is not the same claim as a subject
//     specialist having read the mapping, and "verified" is not available
//     until a human has.
//   · No equivalence between qualifications is asserted anywhere. A Cameroon GCE
//     grade is not converted into a GCSE grade, and no pathway claims the two
//     share a syllabus. The generic tier on a specification level is OpenMind's
//     INTERNAL depth band — it chooses the difficulty target and whether stage-0
//     arithmetic is in scope — and it is not an examination comparison.
//
// The country's DISPLAY NAME is not duplicated here: lib/i18n.ts#COUNTRIES owns
// the picker's names, and a second copy in this file would be a second owner of
// one string. The gate joins the two on the code instead.
//
// ADDING A COUNTRY is a DATA change to this file plus the specifications it
// lists — never a conditional in a page. The gate (scripts/curriculum-gate.mjs)
// is what makes that safe: it fails the build on a pathway with no source, a
// specification no pathway reaches, a year list with a hole, or a national route
// that silently resolves to Cambridge IGCSE.
// ─────────────────────────────────────────────────────────────────────────────
import type { BoardId } from "../types";

export type { BoardId };

export interface BoardRef { id: BoardId; name: string; exams: string[] }

/**
 * HOW FAR A RECORD HAS BEEN CHECKED. Ordered weakest → strongest; the gate
 * compares by this order, so a weaker label can never be read as a stronger one.
 *
 *   unmapped   — no national pathway is recorded. International and independent
 *                pathways are still available and are what the learner is
 *                offered, with the limitation stated.
 *   mapped     — the record exists (years, qualifications, specifications) and
 *                is in production, but its structural citations are not on file.
 *                Every route that predates this registry is here, including the
 *                19 national ones: they were authored from the systems
 *                themselves, and nobody has collected the references.
 *   researched — the structure has at least one authoritative source URL on
 *                file. It does NOT say the concept mapping has been reviewed.
 *   reviewed   — a subject specialist has read the mapping onto the genome.
 *   verified   — reviewed, released, and carrying a learner-facing statement of
 *                what is covered.
 */
export type ReviewStatus = "unmapped" | "mapped" | "researched" | "reviewed" | "verified";

export const REVIEW_ORDER: ReviewStatus[] = ["unmapped", "mapped", "researched", "reviewed", "verified"];

export function reviewAtLeast(status: ReviewStatus, min: ReviewStatus): boolean {
  return REVIEW_ORDER.indexOf(status) >= REVIEW_ORDER.indexOf(min);
}

/** `national` is the country's own system; `international` is a programme a
 *  learner may follow anywhere (Cambridge, IB); `independent` is the skills
 *  pathway, which is deliberately not a school system and says so. */
export type PathwayType = "national" | "international" | "independent";

/** One year of a system, in the system's OWN name — "Form 5", "3e",
 *  "Year 8". These are the strings the learner declares, so they are data and
 *  never translated: a Cameroonian class is called "Form 5" in every language. */
export interface SchoolYear {
  id: string;
  label: string;
  /** Position in the pathway, 1-based and contiguous — the gate asserts it. */
  sequence: number;
}

/** An examination or award a pathway leads to, and the specifications that map
 *  it onto the genome. `stage` names the point in the pathway where it is sat,
 *  in the system's own words. */
export interface PathwayQualification {
  id: string;
  name: string;
  stage: string;
  /** Specification ids (lib/specifications.ts). At least one, and every id must
   *  exist — the gate refuses a pathway that names a course nobody can be
   *  enrolled in. */
  specIds: string[];
}

/**
 * A STAGE OF A PATHWAY — the layer between a programme and its years.
 *
 * A stage groups consecutive school years under one curriculum framework, and
 * it MAY end in a qualification. `qualificationIds: []` is a first-class,
 * intentional state: Key Stage 3, Cameroon's Forms 1–3 and Guatemala's ciclo
 * básico are real education that does not end in an award, and a model that
 * requires every year to belong to a qualification cannot represent them at
 * all. Those learners were previously answered with somebody else's course —
 * a Year 8 pupil with GCSE Foundation — which is the defect this layer exists
 * to remove.
 *
 * WHAT A STAGE DOES NOT CLAIM. It is a structural record: these years form
 * this stage, under this framework, ending in these qualifications (or none).
 * It says nothing about whether OpenMind has authored teaching content for the
 * stage. A valid pathway and a mapped curriculum are different facts, and
 * `resolveCourse` reports them separately (`status: "unmapped"`).
 *
 * OBJECTIVES ARE NOT HERE YET. Learning objectives are per subject and stage,
 * and the two mapped courses in this repository do not have objective records
 * either. Adding an empty `objectives` field would be a placeholder pretending
 * to be a model; the objectives-as-records slice owns that field.
 */
export interface CurriculumStage {
  id: string;
  /** The curriculum framework this stage belongs to, in the system's own words
   *  ("National Curriculum", "Currículo Nacional Base"). */
  framework: string;
  /** The stage's own name ("Key Stage 3", "Lower secondary", "Ciclo básico"). */
  name: string;
  /** Labels from the pathway's own `schoolYears`. Every label must exist, no
   *  year may sit in two stages, and the gate asserts both. */
  schoolYears: string[];
  /** The qualifications that END this stage. EMPTY is deliberate: the stage
   *  does not lead to an award, and the gate refuses to let a qualification in
   *  the same pathway cover one of its years (that would be a stage pretending
   *  to be preparation for an examination the system does not set). */
  qualificationIds: string[];
  /** The specifications those qualification records resolve to, derived from
   *  the pathway when a route is built. Not authored by hand: a stage names a
   *  qualification, and the pathway owns which specification that qualification
   *  is. The resolver filters these by SUBJECT, because a qualification can end
   *  a stage while teaching only some subjects — Guatemala's Graduandos is
   *  mathematics-only, so 4º diversificado physics is a valid stage with no
   *  qualification, not an invalid pathway. */
  specIds?: string[];
  /** Authoritative references for the STRUCTURE above. Required by the gate
   *  for a researched stage, because "Key Stage 3 has these years" is a claim
   *  about a ministry's system and must be readable from the record. */
  sourceUrls: string[];
  recordReview: ReviewStatus;
  notes?: string;
}

export interface CurriculumPathway {
  id: string;
  /** The country the pathway belongs to, or "INT" for a programme that is
   *  available in every country. */
  countryCode: string;
  /** Display name. A hybrid on purpose: the proper nouns ("Cambridge IGCSE",
   *  "Baccalauréat") are data, exactly like a specification's own name, and the
   *  surrounding words are kept short enough to read in any of the 15
   *  interface languages. It is never a school year and never a translated tier
   *  label. */
  name: string;
  pathwayType: PathwayType;
  /** The language this system teaches in, when the system itself implies one
   *  (Cameroon's Francophone system). Absent = the pathway does not imply a
   *  teaching language, and the learner's own choices stand. */
  language?: string;
  schoolYears: SchoolYear[];
  /** OPTIONAL STAGES. A pathway may declare some, all or none of its years as
   *  curriculum stages. Partial coverage is deliberate in this slice: the
   *  non-qualification stages are modelled here, while years already served by
   *  a qualification keep the existing qualification rule unchanged. A stage
   *  never replaces a qualification route it does not cover. */
  stages?: CurriculumStage[];
  qualifications: PathwayQualification[];
  /** Every specification this pathway can lead to. Reachability is asserted:
   *  a specification no pathway lists is a course nobody can choose. */
  specificationIds: string[];
  /** The awarding bodies this pathway offers. Empty for a pathway with no
   *  examination board of its own (the independent skills pathway). */
  boards: BoardRef[];
  /** Authoritative references for the STRUCTURE above. Required by the gate for
   *  `recordReview >= "researched"`, and never required to be non-empty for a
   *  legacy "mapped" record — the honest position is to say they are missing. */
  sourceUrls: string[];
  recordReview: ReviewStatus;
  mappingReview: ReviewStatus;
  /** Concepts this course enters the genome through. Recorded for the record;
   *  readers today derive entry from coverage, so nothing reads it yet. */
  entryConcepts?: string[];
  notes?: string;
}

export interface CountryCurriculum {
  countryCode: string;
  /** The country's own systems. Two or more means the learner MUST choose — a
   *  country with two systems and no default can answer no question about years
   *  or qualifications until they have. */
  nationalPathways: CurriculumPathway[];
  /** Programmes offered in this country that are not its national curriculum.
   *  Every record starts with `DEFAULT_INTERNATIONAL_PATHWAY_IDS`, so the full
   *  list is available to every learner; a country does not have to opt in. */
  internationalPathwayIds: string[];
  /** Ask which system BEFORE preselecting anything, even where the country has
   *  only one national pathway. The UAE sets this: its MOE course is the
   *  national system, but most private-school pupils follow an international
   *  programme, so defaulting to MOE would be wrong for the majority. */
  systemChoiceRequired?: boolean;
  /** The pathway a learner is placed on WITHOUT choosing one, or null when no
   *  defensible default exists (a country with two national systems: choosing
   *  one for the learner is the defect this file exists to remove). */
  defaultPathwayId: string | null;
  notes?: string;
}

// ── The pathways that are available in every country ────────────────────────
//
// ONE definition each, referenced by every country record, so "available
// internationally" is a fact about the programme rather than 70 copies of it.

const years = (...labels: string[]): SchoolYear[] =>
  labels.map((label, i) => ({ id: slug(label), label, sequence: i + 1 }));

/** A stable id from a label: "Form 1" → "form-1", "3e" → "3e". Accents and
 *  punctuation are dropped rather than transliterated, so ids stay ASCII. */
function slug(label: string): string {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const INTERNATIONAL_PATHWAY: CurriculumPathway = {
  id: "int-international",
  countryCode: "INT",
  name: "International · Cambridge / IB",
  pathwayType: "international",
  schoolYears: years("Year 10", "Year 11", "Year 12", "Year 13"),
  qualifications: [
    { id: "igcse", name: "Cambridge IGCSE", stage: "Years 10–11", specIds: ["int-igcse"] },
    { id: "ib", name: "International Baccalaureate", stage: "Years 12–13", specIds: ["int-ib"] },
  ],
  specificationIds: ["int-igcse", "int-ib"],
  boards: [
    { id: "cambridge", name: "Cambridge Assessment International Education", exams: ["IGCSE", "AS/A Level"] },
    { id: "ib", name: "International Baccalaureate", exams: ["MYP", "Diploma Programme"] },
  ],
  // Cambridge's and the IB's own published programme pages would be the sources
  // here; they are not on file, so the record says "mapped" rather than
  // pretending otherwise. One line to fix, and the gate makes it visible.
  sourceUrls: [],
  recordReview: "mapped",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "algebra-expressions", "linear-equations"],
};

// ── International programmes, available in every country ────────────────────
//
// A learner can be in a British, American, Indian, Pakistani, French, German,
// Canadian or Filipino school almost anywhere. These pathways are therefore
// SHARED, not owned by one country: every country record lists all of them, so
// the course picker offers the programme the learner's school actually follows
// instead of only the Cambridge/IB default. Each reuses the qualifications
// OpenMind already maps for that programme at home; listing it makes no new
// concept claim. The years are the secondary years those qualifications
// declare — a Year 3 British pupil is not modelled here and is not claimed to
// be.
//
// A country whose OWN national route teaches the same course does not list the
// duplicate (see `pathwayChoices`): a UK learner has the UK route, not a second
// "British" entry beside it.

const BRITISH_PATHWAY: CurriculumPathway = {
  id: "int-british",
  countryCode: "INT",
  name: "British · GCSE / A-Level",
  pathwayType: "international",
  schoolYears: years("Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13"),
  stages: [
    { id: "int-british-ks3", framework: "English National Curriculum", name: "Key Stage 3", schoolYears: ["Year 7", "Year 8", "Year 9"], qualificationIds: [], sourceUrls: ["https://www.gov.uk/national-curriculum"], recordReview: "researched", notes: "Key Stage 3 ends in no public examination, so OpenMind has no qualification to offer for those three years; GCSE is a separate stage over Years 10–11." },
  ],
  qualifications: [
    { id: "gcse", name: "GCSE", stage: "End of Year 11", specIds: ["uk-gcse"] },
    { id: "a-level", name: "A-Level", stage: "End of Year 13", specIds: ["uk-alevel"] },
  ],
  specificationIds: ["uk-gcse", "uk-alevel"],
  boards: [
    { id: "aqa", name: "AQA", exams: ["GCSE", "A-Level"] },
    { id: "edexcel", name: "Pearson Edexcel", exams: ["GCSE", "A-Level"] },
  ],
  sourceUrls: ["https://www.gov.uk/national-curriculum"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "algebra-expressions", "linear-equations"],
};

const AMERICAN_PATHWAY: CurriculumPathway = {
  id: "int-american",
  countryCode: "INT",
  name: "American · High School Diploma / AP",
  pathwayType: "international",
  schoolYears: years("Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"),
  qualifications: [
    { id: "diploma", name: "High School Diploma", stage: "End of Grade 12", specIds: ["us-core"] },
    { id: "ap", name: "Advanced Placement (AP)", stage: "Grades 11–12", specIds: ["us-ap"] },
  ],
  specificationIds: ["us-core", "us-ap"],
  boards: [
    { id: "commoncore", name: "Common Core State Standards", exams: ["State assessments"] },
    { id: "collegeboard", name: "College Board", exams: ["SAT", "AP"] },
  ],
  sourceUrls: ["https://www.corestandards.org/", "https://apstudents.collegeboard.org/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "algebra-expressions", "linear-equations"],
};

const INDIAN_PATHWAY: CurriculumPathway = {
  id: "int-indian",
  countryCode: "INT",
  name: "Indian · CBSE / ICSE",
  pathwayType: "international",
  schoolYears: years("Class 8", "Class 9", "Class 10", "Class 11", "Class 12"),
  qualifications: [
    { id: "cbse-10", name: "CBSE Class X (AISSE)", stage: "End of Class 10", specIds: ["in-cbse"] },
    { id: "cbse-12", name: "CBSE Class XII (AISSCE)", stage: "End of Class 12", specIds: ["in-cbse"] },
    { id: "icse-10", name: "ICSE Class 10 (CISCE)", stage: "End of Class 10", specIds: ["in-icse"] },
    { id: "isc-12", name: "ISC Class 12 (CISCE)", stage: "End of Class 12", specIds: ["in-icse"] },
  ],
  specificationIds: ["in-cbse", "in-icse"],
  boards: [
    { id: "cbse", name: "Central Board of Secondary Education (CBSE)", exams: ["AISSE Class 10", "AISSCE Class 12"] },
    { id: "icse", name: "Indian Certificate of Secondary Education (ICSE)", exams: ["ICSE Class 10", "ISC Class 12"] },
  ],
  sourceUrls: ["https://cbseacademic.nic.in/", "https://cisce.org/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "linear-equations", "triangles"],
};

const PAKISTANI_PATHWAY: CurriculumPathway = {
  id: "int-pakistani",
  countryCode: "INT",
  name: "Pakistani · Matric / Intermediate",
  pathwayType: "international",
  schoolYears: years("Class 8", "Class 9", "Class 10", "Class 11", "Class 12"),
  qualifications: [
    { id: "matric", name: "Matric (Class 9–10)", stage: "End of Class 10", specIds: ["pk-matric"] },
    { id: "inter", name: "Intermediate (Class 11–12)", stage: "End of Class 12", specIds: ["pk-matric"] },
  ],
  specificationIds: ["pk-matric"],
  boards: [{ id: "matric", name: "Matriculation boards (Pakistan)", exams: ["Matric", "Intermediate"] }],
  sourceUrls: ["https://www.fbise.edu.pk/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "percentages", "linear-equations"],
};

const FRENCH_PATHWAY: CurriculumPathway = {
  id: "int-french",
  countryCode: "INT",
  name: "French · Brevet / Baccalauréat",
  pathwayType: "international",
  schoolYears: years("6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"),
  qualifications: [
    { id: "brevet", name: "Diplôme national du brevet", stage: "End of 3e", specIds: ["fr-college"] },
    { id: "bac", name: "Baccalauréat", stage: "End of Terminale", specIds: ["fr-bac"] },
  ],
  specificationIds: ["fr-college", "fr-bac"],
  boards: [{ id: "french", name: "Ministère de l'Éducation nationale (France)", exams: ["Brevet", "Baccalauréat"] }],
  sourceUrls: ["https://www.education.gouv.fr/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "linear-equations", "algebra-expressions"],
};

const GERMAN_PATHWAY: CurriculumPathway = {
  id: "int-german",
  countryCode: "INT",
  name: "German · MSA / Abitur",
  pathwayType: "international",
  schoolYears: years("Klasse 5", "Klasse 6", "Klasse 7", "Klasse 8", "Klasse 9", "Klasse 10", "Klasse 11", "Klasse 12"),
  qualifications: [
    { id: "msa", name: "Mittlerer Schulabschluss", stage: "End of Klasse 10", specIds: ["de-msa"] },
    { id: "abitur", name: "Abitur", stage: "End of Klasse 12", specIds: ["de-abi"] },
  ],
  specificationIds: ["de-msa", "de-abi"],
  boards: [{ id: "german", name: "Kultusministerkonferenz (KMK)", exams: ["Mittlerer Schulabschluss", "Abitur"] }],
  sourceUrls: ["https://www.kmk.org/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "linear-equations", "quadratics"],
};

const CANADIAN_PATHWAY: CurriculumPathway = {
  id: "int-canadian",
  countryCode: "INT",
  name: "Canadian · Provincial diploma",
  pathwayType: "international",
  schoolYears: years("Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"),
  qualifications: [
    { id: "diploma", name: "Provincial diploma", stage: "End of Grade 12", specIds: ["ca-provincial"] },
  ],
  specificationIds: ["ca-provincial"],
  boards: [{ id: "canadian", name: "Provincial curriculum", exams: ["Provincial diploma exams"] }],
  sourceUrls: ["https://www.cmec.ca/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "algebra-expressions", "linear-equations"],
};

const FILIPINO_PATHWAY: CurriculumPathway = {
  id: "int-filipino",
  countryCode: "INT",
  name: "Filipino · K-12",
  pathwayType: "international",
  schoolYears: years("Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"),
  qualifications: [
    { id: "jhs", name: "Junior High School", stage: "End of Grade 10", specIds: ["ph-deped"] },
    { id: "shs", name: "Senior High School", stage: "End of Grade 12", specIds: ["ph-deped"] },
  ],
  specificationIds: ["ph-deped"],
  boards: [{ id: "philippine", name: "DepEd K-12", exams: ["DepEd National Assessments"] }],
  sourceUrls: ["https://www.deped.gov.ph/"],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "integers", "linear-equations"],
};

export const INDEPENDENT_PATHWAY: CurriculumPathway = {
  id: "int-independent",
  countryCode: "XX",
  name: "Independent · skills pathway",
  pathwayType: "independent",
  schoolYears: years("Foundations", "Core", "Advanced"),
  qualifications: [
    { id: "skills", name: "Independent skills pathway", stage: "Any stage", specIds: ["any-independent"] },
  ],
  specificationIds: ["any-independent"],
  boards: [],
  sourceUrls: [],
  recordReview: "mapped",
  mappingReview: "mapped",
  entryConcepts: ["place-value", "fractions", "linear-equations"],
  notes:
    "Not a school system and never presented as one: its years are bands, not " +
    "classes. It is the pathway for a learner whose country has no mapped " +
    "national route and who has not chosen an international programme, and it " +
    "is the only pathway whose years are OpenMind's own vocabulary.",
};

/** The international programmes a learner can follow in any country. Listed
 *  before the Cambridge/IB programme so a picker leads with a named system
 *  (British, American, Indian, …) rather than the old catch-all. */
export const INTERNATIONAL_PATHWAYS: CurriculumPathway[] = [
  BRITISH_PATHWAY, AMERICAN_PATHWAY, INDIAN_PATHWAY, PAKISTANI_PATHWAY,
  FRENCH_PATHWAY, GERMAN_PATHWAY, CANADIAN_PATHWAY, FILIPINO_PATHWAY,
  INTERNATIONAL_PATHWAY,
];

export const SHARED_PATHWAYS: CurriculumPathway[] = [...INTERNATIONAL_PATHWAYS, INDEPENDENT_PATHWAY];

/** The ids every country record starts with: all the international programmes
 *  plus the independent skills pathway. A country adds its own national routes
 *  in front rather than opting out of a programme; `pathwayChoices` then drops
 *  an international programme whose course the national route already teaches. */
export const DEFAULT_INTERNATIONAL_PATHWAY_IDS: string[] = SHARED_PATHWAYS.map((p) => p.id);

// ── Cameroon: the reference case ────────────────────────────────────────────
//
// Two systems, one country. Both are GENERAL secondary education; the technical
// and vocational routes exist in Cameroon as well and are NOT modelled here —
// which is stated rather than implied, because a learner looking for them should
// find the limit named.
//
// The sources are MINESEC's own descriptions of each subsystem. They establish
// the STRUCTURE this record encodes (the years of each cycle and the
// examinations that end them). They do not establish the concept mapping: which
// genome concept a Cameroonian syllabus examines, and how deeply, is OpenMind's
// own mapping and is marked "mapped" — awaiting a subject specialist.

const CAMEROON_SOURCES = {
  anglophone:
    "https://www.minesec.gov.cm/web/index.php/en/systeme-educatif-en/offre-de-formation-en/sous-systeme-anglophone-en",
  francophone:
    "https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/offre-de-formation/sous-systeme-francophone",
};

export const CM_ANGLOPHONE: CurriculumPathway = {
  id: "cm-anglophone-general-secondary",
  countryCode: "CM",
  name: "Cameroon · Anglophone system (GCE)",
  pathwayType: "national",
  language: "en",
  // Five years of first cycle to the GCE Ordinary Level, then two years to the
  // GCE Advanced Level. Every year of both cycles is offered: a Form 2 learner
  // is working towards the O Level and must be able to say so.
  schoolYears: years("Form 1", "Form 2", "Form 3", "Form 4", "Form 5", "Lower Sixth", "Upper Sixth"),
  stages: [
    // FORMS 1–3 ARE THE LOWER-SECONDARY CYCLE. The GCE Ordinary Level is sat at
    // the end of Form 5, so a Form 1 learner is not an O-Level candidate — and
    // the gate previously said they had no course at all, which was the truth
    // about the data model rather than about their school.
    { id: "cm-lower-secondary", framework: "National curriculum (Anglophone subsystem)", name: "Lower secondary", schoolYears: ["Form 1", "Form 2", "Form 3"], qualificationIds: [], sourceUrls: [CAMEROON_SOURCES.anglophone], recordReview: "researched", notes: "The first three years of the Anglophone first cycle. The GCE Ordinary Level ends Form 5; no public examination ends Form 3." },
  ],
  qualifications: [
    { id: "gce-o", name: "GCE Ordinary Level", stage: "End of Form 5", specIds: ["cm-gce-o"] },
    { id: "gce-a", name: "GCE Advanced Level", stage: "End of Upper Sixth", specIds: ["cm-gce-a"] },
  ],
  specificationIds: ["cm-gce-o", "cm-gce-a"],
  boards: [
    { id: "gce", name: "Cameroon GCE Board (MINESEC)", exams: ["GCE O Level", "GCE A Level"] },
  ],
  sourceUrls: [CAMEROON_SOURCES.anglophone],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "linear-equations", "quadratics"],
};

export const CM_FRANCOPHONE: CurriculumPathway = {
  id: "cm-francophone-general-secondary",
  countryCode: "CM",
  name: "Cameroun · système francophone (BEPC · Probatoire · Baccalauréat)",
  pathwayType: "national",
  language: "fr",
  // Four years of premier cycle to the BEPC, then three years of second cycle
  // through the Probatoire to the Baccalauréat.
  schoolYears: years("6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"),
  qualifications: [
    { id: "bepc", name: "BEPC", stage: "End of 3e", specIds: ["cm-bepc"] },
    { id: "probatoire", name: "Probatoire", stage: "End of 1re", specIds: ["cm-probatoire"] },
    { id: "bac", name: "Baccalauréat", stage: "End of Terminale", specIds: ["cm-bac"] },
  ],
  specificationIds: ["cm-bepc", "cm-probatoire", "cm-bac"],
  boards: [
    { id: "minesec", name: "MINESEC (Cameroon) — Francophone system", exams: ["BEPC", "Probatoire", "Baccalauréat"] },
  ],
  sourceUrls: [CAMEROON_SOURCES.francophone],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "algebra-expressions", "linear-equations"],
};

// ── THE UNITED ARAB EMIRATES: ONE NATIONAL SYSTEM, MANY PRIVATE CURRICULA ──
//
// The UAE runs a Ministry of Education curriculum in government schools and in
// the private schools that adopt it, and licenses private schools to teach a
// range of international programmes beside it. That is why the country cannot
// be one pathway: a pupil at a British school in Dubai does not sit the MOE
// Grade 12 certificate, and a pupil at an Indian school does not sit A-Levels.
// Offering one of them as "the UAE curriculum" would repeat the defect this
// registry exists to remove — answering "what does school look like here?"
// with a programme most of the country does not follow.
//
// WHAT IS MODELLED. The MOE system (KG 1 to Grade 12, Cycles 1–3, and the
// General and Advanced Cycle 3 streams that replaced the older stream set in
// 2025–2026), plus the international programmes private schools are licensed
// to teach and that OpenMind already has a course for: British, American, IB,
// Indian (CBSE and ICSE), Pakistani, French, German, Canadian and Filipino.
// SABIS, Australian, Chinese, Japanese and Russian curricula are licensed in
// Dubai too, but no UAE-specific pathway is recorded for them here; the note
// says so rather than resolving them to somebody else's course.
//
// WHAT IS NOT CLAIMED. The structure — cycles, streams and the programmes
// licensed in private schools — is read from the UAE Government portal, the
// Ministry's 2025 stream announcement, KHDA's curriculum guidance and ADEK's
// curriculum policy, which is why every record here is `researched`. The
// concept mapping is OpenMind's own stage-window mapping and stays `mapped`:
// no subject specialist has read it against a UAE syllabus, and no emirate
// regulator has endorsed it.
const AE_SOURCES = {
  stages:
    "https://u.ae/en/information-and-services/education/school-education-k-12/stages-and-streams-of-school-education",
  curricula:
    "https://u.ae/en/information-and-services/education/school-education-k-12/curricula-and-language-of-instruction-",
  streams:
    "https://www.moe.gov.ae/En/MediaCenter/News/Pages/MoE-announces-updated-educational-streams-for-Cycle-3-students-starting-from-Academic-Year-2025%E2%80%932026.aspx",
  khda: "https://web.khda.gov.ae/en/Educational-Consultation-for-Parents",
};

export const AE_MOE: CurriculumPathway = {
  id: "ae-moe",
  countryCode: "AE",
  name: "UAE · Ministry of Education (MOE)",
  pathwayType: "national",
  language: "ar",
  schoolYears: years(
    "KG 1", "KG 2", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
    "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12",
  ),
  qualifications: [
    { id: "grade-12", name: "Grade 12 · General Secondary Education Certificate", stage: "End of Grade 12", specIds: ["ae-moe"] },
  ],
  specificationIds: ["ae-moe"],
  boards: [{ id: "moe", name: "UAE Ministry of Education", exams: ["Grade 12 General Secondary Education Certificate"] }],
  sourceUrls: [AE_SOURCES.stages, AE_SOURCES.curricula, AE_SOURCES.streams, AE_SOURCES.khda],
  recordReview: "researched",
  mappingReview: "mapped",
  entryConcepts: ["fractions", "linear-equations", "quadratics"],
  notes:
    "Cycle 1 is Grades 1–4, Cycle 2 Grades 5–8 and Cycle 3 Grades 9–12. From " +
    "2025–2026 Cycle 3 runs the General and Advanced streams; admission to the " +
    "Elite stream closed with the 2025–2026 cohort and the Professional/Applied " +
    "stream is being restructured, so neither is offered as a tier. Arabic is " +
    "the main language of instruction, with English taught as a second language " +
    "and used for some technical and science subjects.",
};

// ── The countries already in production ─────────────────────────────────────
//
// ONE national pathway each, carrying the year list and the awarding bodies the
// product already served. Nothing here is research: it is the record that
// existed, moved into the one registry that now owns it, and marked "mapped"
// because its citations have not been collected. The gate reports that gap
// rather than hiding it, and the year sequences are asserted exactly as before.
//
// ORDER IS LOAD-BEARING for `boardName`: a board id is not globally unique
// ("state" is India's, Ghana's, Ireland's and Pakistan's; "kenyan" is Kenya's,
// Tanzania's and Uganda's), so the first binding wins and must stay first. The
// order below is the order the route table was written in.

interface NationalRoute {
  code: string;
  system: string;
  grades: string[];
  boards: BoardRef[];
  specs: string[];
  entry: string[];
  /** Non-qualification (or qualification-bearing) stages of this route. */
  stages?: CurriculumStage[];
  /** Where the system's structure was read from, where a reference is on file.
   *  Empty for the routes that predate the registry. */
  sources?: string[];
  recordReview?: ReviewStatus;
  /** The pathway's OWN examination names and the point they are sat. Required by
   *  the gate for a record at or above "researched": an inherited route carries
   *  only specification ids (the learner-facing name lives on the specification),
   *  and a researched one has been read closely enough to say what its
   *  examinations are called. */
  qualifications?: PathwayQualification[];
}

const NATIONAL_ROUTES: NationalRoute[] = [
  { code: "KE", system: "Kenya · Secondary", grades: ["Form 1", "Form 2", "Form 3", "Form 4"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["ke-kcse"], boards: [{ id: "kenyan", name: "Kenya National Examinations (KNEC)", exams: ["KCPE", "KCSE Form 4"] }] },
  // CBSE's Class X syllabus is on file and its concepts are mapped in
  // lib/curricula/mappings.ts, so the STRUCTURE is "researched" — the mapping is
  // still "mapped", because a source on file is not a specialist's review.
  { code: "IN", system: "India · Secondary", grades: ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"], entry: ["fractions", "linear-equations", "triangles"], specs: ["in-cbse", "in-icse"], sources: ["https://cbseacademic.nic.in/web_material/CurriculumMain26/Sec/Maths_Sec_2025-26.pdf"], recordReview: "researched", qualifications: [
    { id: "cbse-class-10", name: "CBSE Class X (AISSE)", stage: "End of Class 10", specIds: ["in-cbse"] },
    { id: "icse-class-10", name: "ICSE Class 10 (CISCE)", stage: "End of Class 10", specIds: ["in-icse"] },
  ], boards: [
    { id: "cbse", name: "Central Board of Secondary Education (CBSE)", exams: ["AISSE Class 10", "AISSCE Class 12"] },
    { id: "icse", name: "Indian Certificate of Secondary Education (ICSE)", exams: ["ICSE Class 10", "ISC Class 12"] },
    { id: "state", name: "State board", exams: ["SSC / HSC"] },
  ]},
  { code: "PH", system: "Philippines · JHS/SHS", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "integers", "linear-equations"], specs: ["ph-deped"], boards: [{ id: "philippine", name: "DepEd K-12", exams: ["DepEd National Assessments"] }] },
  { code: "BD", system: "Bangladesh · Secondary", grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"], entry: ["fractions", "percentages", "linear-equations"], specs: ["bd-ssc"], boards: [
    { id: "bangladeshi", name: "Board of Intermediate and Secondary Education", exams: ["JSC", "SSC"] },
  ]},
  { code: "NG", system: "Nigeria · JSS/SSS", grades: ["JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"], entry: ["fractions", "percentages", "linear-equations"], specs: ["ng-waec"], boards: [{ id: "nigerian", name: "West African Examinations Council (WAEC) / NECO", exams: ["BECE", "WAEC / NECO SSSCE"] }] },
  { code: "GH", system: "Ghana · JHS/SHS", grades: ["JHS 1", "JHS 2", "JHS 3", "SHS 1", "SHS 2", "SHS 3"], entry: ["fractions", "integers", "linear-equations"], specs: ["gh-wassce"], boards: [{ id: "state", name: "Ghana Education Service", exams: ["BECE", "WASSCE"] }] },
  { code: "TZ", system: "Tanzania · Secondary", grades: ["Form 1", "Form 2", "Form 3", "Form 4"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["tz-csee"], boards: [{ id: "kenyan", name: "Tanzania National Examinations (NECTA)", exams: ["PSLE", "CSEE"] }] },
  { code: "UG", system: "Uganda · Secondary", grades: ["S1", "S2", "S3", "S4"], entry: ["fractions", "linear-equations", "triangles"], specs: ["ug-uce"], boards: [{ id: "kenyan", name: "Uganda National Examinations Board (UNEB)", exams: ["PLE", "UCE", "UACE"] }] },
  { code: "PK", system: "Pakistan · Secondary", grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"], entry: ["fractions", "percentages", "linear-equations"], specs: ["pk-matric"], boards: [
    { id: "matric", name: "Matriculation (Punjab/Sindh/Balochistan)", exams: ["Matric"] },
    { id: "state", name: "Federal Board / Cambridge", exams: ["O/A Levels"] },
  ]},
  { code: "ID", system: "Indonesia · SMP/SMA", grades: ["SMP 7", "SMP 8", "SMP 9", "SMA 10", "SMA 11", "SMA 12"], entry: ["fractions", "integers", "linear-equations"], specs: ["id-merdeka"], boards: [{ id: "indonesian", name: "Kurikulum Merdeka", exams: ["US SMP", "US SMA"] }] },
  { code: "BR", system: "Brazil · Fundamental/Médio", grades: ["6º ano", "7º ano", "8º ano", "9º ano", "1º médio", "2º médio", "3º médio"], entry: ["fractions", "percentages", "linear-equations"], specs: ["br-enem"], boards: [{ id: "brazilian", name: "INEP / ENEM", exams: ["BNCC", "ENEM"] }] },
  { code: "MX", system: "Mexico · Secundaria", grades: ["1º", "2º", "3º"], entry: ["fractions", "integers", "linear-equations"], specs: ["mx-sep"], boards: [{ id: "mexican", name: "SEP / ENP", exams: ["ENP"] }] },
  // The DfE's GCSE subject content is on file and its concepts are mapped in
  // lib/curricula/mappings.ts. "researched" is the structural claim only.
  { code: "GB", system: "United Kingdom · Secondary", grades: ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["uk-gcse", "uk-alevel"], sources: ["https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives"], recordReview: "researched", stages: [
    // KEY STAGE 3 IS NOT A GCSE COURSE. It is three years of the National
    // Curriculum ending in no public examination, and the only honest
    // qualification for a Year 8 learner is NONE. Before this record the course
    // gate answered Year 7–9 with GCSE Foundation, because a qualification's
    // first tier was the only thing it knew how to say.
    { id: "gb-ks3", framework: "National Curriculum", name: "Key Stage 3", schoolYears: ["Year 7", "Year 8", "Year 9"], qualificationIds: [], sourceUrls: ["https://www.gov.uk/national-curriculum"], recordReview: "researched", notes: "Key Stage 3 is the lower-secondary stage of the English National Curriculum. It ends without a qualification; GCSE is a separate stage over Years 10–11." },
  ], qualifications: [
    { id: "gcse", name: "GCSE", stage: "End of Year 11", specIds: ["uk-gcse"] },
    { id: "a-level", name: "A-Level", stage: "End of Year 13", specIds: ["uk-alevel"] },
  ], boards: [
    { id: "aqa", name: "AQA", exams: ["GCSE", "A-Level"] },
    { id: "edexcel", name: "Pearson Edexcel", exams: ["GCSE", "A-Level"] },
    { id: "ocr", name: "OCR", exams: ["GCSE", "A-Level"] },
    { id: "wjec", name: "WJEC / Eduqas", exams: ["GCSE", "A-Level"] },
  ]},
  { code: "IE", system: "Ireland · Junior/Senior Cycle", grades: ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year", "6th Year"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["ie-junior"], boards: [{ id: "state", name: "NCCA (Junior Cycle / Leaving Certificate)", exams: ["Junior Cycle", "Leaving Certificate"] }] },
  { code: "US", system: "United States · Middle/High School", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["us-core", "us-sat", "us-ap"], boards: [
    { id: "commoncore", name: "Common Core State Standards", exams: ["State assessments"] },
    { id: "collegeboard", name: "College Board", exams: ["SAT", "AP"] },
  ]},
  { code: "CA", system: "Canada · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["ca-provincial"], boards: [{ id: "canadian", name: "Provincial curriculum", exams: ["Provincial diploma exams"] }] },
  { code: "AU", system: "Australia · Secondary", grades: ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["au-acara"], boards: [{ id: "acara", name: "Australian Curriculum (ACARA)", exams: ["NAPLAN", "ATAR"] }] },
  { code: "ZA", system: "South Africa · Senior/FET", grades: ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "algebra-expressions", "linear-equations"], specs: ["za-nsc"], boards: [{ id: "caps", name: "CAPS / National Senior Certificate", exams: ["NSC (Matric)"] }] },
];

// ── THE 51 COUNTRIES THAT HAD NO CURRICULUM AT ALL ─────────────────────────
//
// THE DEFECT THESE RECORDS FIX. The original picker offered 71 countries and 19 had a
// national route. The other 52 — France, Germany, Spain, Italy, Poland, Japan,
// China, Korea, Vietnam, Turkey, Iran, Ethiopia, Egypt, Morocco, Nigeria's
// neighbours, most of Latin America — resolved to NO national pathway, so
// `specsFor` handed the learner Cambridge IGCSE or the IB as if those were the
// local qualifications, and the course step could not say what year they were
// in because there was no year list to choose from. Half the world was told,
// silently, that its school system did not exist.
//
// WHAT EACH RECORD CLAIMS. The system's own name, the COMPLETE sequence of its
// secondary years in the system's own words, the qualification(s) that end it,
// the awarding body, and the ministry page the structure was read from — which
// is why every one of these is `researched` rather than `mapped`. The concept
// mapping is still `mapped`: a source on file establishes the STRUCTURE (years,
// examinations, boards), never that a subject specialist has read our mapping
// of it onto the genome. That distinction is the gate's, not a comment's.
//
// YEAR LISTS ARE COMPLETE AND CONTIGUOUS PER PHASE. A learner has to be able to
// name their real year — the first version of these tables skipped years (a UK
// Year 8 could not be declared), and the curriculum gate asserts the sequence
// per phase so a hole cannot hide behind another phase's numbers. Where a
// system's own numbering restarts (Poland's Klasa 7–8 then Liceum 1–4), each
// phase is its own run, in the system's own vocabulary.
const ADDED_ROUTES: NationalRoute[] = [
  // ── Africa ────────────────────────────────────────────────────────────────
  { code: "ET", system: "Ethiopia · Secondary", grades: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["et-esslce"], sources: ["https://www.moe.gov.et/"], recordReview: "researched", qualifications: [{ id: "esslce", name: "Ethiopian School Leaving Certificate (ESSLCE)", stage: "End of Grade 12", specIds: ["et-esslce"] }], boards: [{ id: "ethiopian", name: "Ministry of Education / NEAEA (Ethiopia)", exams: ["ESSLCE"] }] },
  { code: "EG", system: "Egypt · Secondary", grades: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["eg-thanaweya"], sources: ["https://moe.gov.eg/"], recordReview: "researched", qualifications: [{ id: "thanaweya", name: "Thanaweya Amma (General Secondary Certificate)", stage: "End of Grade 12", specIds: ["eg-thanaweya"] }], boards: [{ id: "egyptian", name: "Ministry of Education (Egypt)", exams: ["Thanaweya Amma"] }] },
  { code: "MA", system: "Maroc · Collège / Lycée", grades: ["1AC", "2AC", "3AC", "Tronc commun", "1re année Bac", "2e année Bac"], entry: ["fractions", "linear-equations", "triangles"], specs: ["ma-college", "ma-bac"], sources: ["https://www.men.gov.ma/"], recordReview: "researched", qualifications: [{ id: "brevet", name: "Brevet (3e année collège)", stage: "End of 3AC", specIds: ["ma-college"] }, { id: "bac", name: "Baccalauréat marocain", stage: "End of 2e année Bac", specIds: ["ma-bac"] }], boards: [{ id: "moroccan", name: "Ministère de l'Éducation Nationale (Maroc)", exams: ["Brevet", "Baccalauréat"] }] },
  { code: "RW", system: "Rwanda · Ordinary/Advanced Level", grades: ["S1", "S2", "S3", "S4", "S5", "S6"], entry: ["fractions", "linear-equations", "triangles"], specs: ["rw-o-level", "rw-a-level"], sources: ["https://www.nesa.gov.rw/"], recordReview: "researched", qualifications: [{ id: "o-level", name: "Ordinary Level", stage: "End of S3", specIds: ["rw-o-level"] }, { id: "a-level", name: "Advanced Level", stage: "End of S6", specIds: ["rw-a-level"] }], boards: [{ id: "rwandan", name: "National Examination and School Inspection Authority (Rwanda)", exams: ["O Level", "A Level"] }] },
  { code: "ZM", system: "Zambia · Secondary", grades: ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "percentages", "linear-equations"], specs: ["zm-school-certificate"], sources: ["https://www.exams-council.org.zm/"], recordReview: "researched", qualifications: [{ id: "school-certificate", name: "School Certificate", stage: "End of Grade 12", specIds: ["zm-school-certificate"] }], boards: [{ id: "zambian", name: "Examinations Council of Zambia (ECZ)", exams: ["Junior Secondary Certificate", "School Certificate"] }] },
  { code: "ZW", system: "Zimbabwe · Secondary", grades: ["Form 1", "Form 2", "Form 3", "Form 4", "Lower Sixth", "Upper Sixth"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["zw-o-level", "zw-a-level"], sources: ["https://www.zimsec.co.zw/"], recordReview: "researched", qualifications: [{ id: "o-level", name: "ZIMSEC Ordinary Level", stage: "End of Form 4", specIds: ["zw-o-level"] }, { id: "a-level", name: "ZIMSEC Advanced Level", stage: "End of Upper Sixth", specIds: ["zw-a-level"] }], boards: [{ id: "zimsec", name: "Zimbabwe School Examinations Council (ZIMSEC)", exams: ["O Level", "A Level"] }] },
  { code: "MW", system: "Malawi · Secondary", grades: ["Form 1", "Form 2", "Form 3", "Form 4"], entry: ["fractions", "percentages", "linear-equations"], specs: ["mw-msce"], sources: ["https://www.maneb.edu.mw/"], recordReview: "researched", qualifications: [{ id: "msce", name: "Malawi School Certificate of Education (MSCE)", stage: "End of Form 4", specIds: ["mw-msce"] }], boards: [{ id: "malawian", name: "Malawi National Examinations Board (MANEB)", exams: ["JCE", "MSCE"] }] },
  { code: "ML", system: "Mali · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ml-bac"], sources: ["https://www.education.gouv.ml/"], recordReview: "researched", qualifications: [{ id: "def", name: "Diplôme d'Études Fondamentales (DEF)", stage: "End of 3e", specIds: ["ml-bac"] }, { id: "bac", name: "Baccalauréat malien", stage: "End of Terminale", specIds: ["ml-bac"] }], boards: [{ id: "malian", name: "Ministère de l'Éducation Nationale (Mali)", exams: ["DEF", "Baccalauréat"] }] },
  { code: "SN", system: "Sénégal · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["sn-bac"], sources: ["https://www.education.gouv.sn/"], recordReview: "researched", qualifications: [{ id: "bfem", name: "Brevet de Fin d'Études Moyennes (BFEM)", stage: "End of 3e", specIds: ["sn-bac"] }, { id: "bac", name: "Baccalauréat sénégalais", stage: "End of Terminale", specIds: ["sn-bac"] }], boards: [{ id: "senegalese", name: "Ministère de l'Éducation Nationale (Sénégal)", exams: ["BFEM", "Baccalauréat"] }] },
  { code: "CI", system: "Côte d'Ivoire · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ci-bac"], sources: ["https://www.men-deco.org/"], recordReview: "researched", qualifications: [{ id: "bepc", name: "BEPC", stage: "End of 3e", specIds: ["ci-bac"] }, { id: "bac", name: "Baccalauréat ivoirien", stage: "End of Terminale", specIds: ["ci-bac"] }], boards: [{ id: "ivorian", name: "Ministère de l'Éducation Nationale (Côte d'Ivoire)", exams: ["BEPC", "Baccalauréat"] }] },
  { code: "NE", system: "Niger · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ne-bac"], sources: ["https://www.education.gouv.ne/"], recordReview: "researched", qualifications: [{ id: "bepc", name: "BEPC", stage: "End of 3e", specIds: ["ne-bac"] }, { id: "bac", name: "Baccalauréat nigérien", stage: "End of Terminale", specIds: ["ne-bac"] }], boards: [{ id: "nigerien", name: "Ministère de l'Éducation Nationale (Niger)", exams: ["BEPC", "Baccalauréat"] }] },
  { code: "BF", system: "Burkina Faso · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["bf-bac"], sources: ["https://www.meb.gov.bf/"], recordReview: "researched", qualifications: [{ id: "bepc", name: "BEPC", stage: "End of 3e", specIds: ["bf-bac"] }, { id: "bac", name: "Baccalauréat burkinabè", stage: "End of Terminale", specIds: ["bf-bac"] }], boards: [{ id: "burkinabe", name: "Ministère de l'Éducation Nationale (Burkina Faso)", exams: ["BEPC", "Baccalauréat"] }] },
  { code: "SO", system: "Somalia · Secondary", grades: ["Form 1", "Form 2", "Form 3", "Form 4"], entry: ["fractions", "percentages", "linear-equations"], specs: ["so-form-4"], sources: ["https://moe.gov.so/"], recordReview: "researched", qualifications: [{ id: "form-4", name: "Form 4 National Examination", stage: "End of Form 4", specIds: ["so-form-4"] }], boards: [{ id: "somali", name: "Ministry of Education, Culture and Higher Education (Somalia)", exams: ["Form 4 National Examination"] }] },
  { code: "SD", system: "Sudan · Secondary", grades: ["Secondary 1", "Secondary 2", "Secondary 3"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["sd-school-certificate"], sources: ["https://moe.gov.sd/"], recordReview: "researched", qualifications: [{ id: "school-certificate", name: "Sudan School Certificate", stage: "End of Secondary 3", specIds: ["sd-school-certificate"] }], boards: [{ id: "sudanese", name: "Ministry of Education (Sudan)", exams: ["Sudan School Certificate"] }] },

  // ── Asia & the Middle East ────────────────────────────────────────────────
  { code: "VN", system: "Việt Nam · THCS / THPT", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["vn-thpt"], sources: ["https://moet.gov.vn/"], recordReview: "researched", qualifications: [{ id: "thpt", name: "THPT Quốc gia", stage: "End of Grade 12", specIds: ["vn-thpt"] }], boards: [{ id: "vietnamese", name: "Ministry of Education and Training (Việt Nam)", exams: ["THPT Quốc gia"] }] },
  { code: "TR", system: "Türkiye · Ortaokul / Lise", grades: ["Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "percentages", "linear-equations"], specs: ["tr-yks"], sources: ["https://www.meb.gov.tr/"], recordReview: "researched", qualifications: [{ id: "lgs", name: "LGS (Liseye Geçiş Sınavı)", stage: "End of Grade 8", specIds: ["tr-yks"] }, { id: "yks", name: "YKS (TYT / AYT)", stage: "End of Grade 12", specIds: ["tr-yks"] }], boards: [{ id: "turkish", name: "Millî Eğitim Bakanlığı / ÖSYM (Türkiye)", exams: ["LGS", "YKS"] }] },
  { code: "IR", system: "Iran · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["ir-konkur"], sources: ["https://www.medu.ir/"], recordReview: "researched", qualifications: [{ id: "konkur", name: "Konkur", stage: "After Grade 12", specIds: ["ir-konkur"] }], boards: [{ id: "iranian", name: "Ministry of Education (Iran)", exams: ["Konkur"] }] },
  { code: "AF", system: "Afghanistan · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["af-baccalaureate"], sources: ["https://moe.gov.af/"], recordReview: "researched", qualifications: [{ id: "baccalaureate", name: "Baccalaureate", stage: "End of Grade 12", specIds: ["af-baccalaureate"] }], boards: [{ id: "afghan", name: "Ministry of Education (Afghanistan)", exams: ["Baccalaureate", "Kankor"] }] },
  { code: "CN", system: "China · Junior/Senior High", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["cn-gaokao"], sources: ["https://en.moe.gov.cn/"], recordReview: "researched", qualifications: [{ id: "zhongkao", name: "Zhongkao", stage: "End of Grade 9", specIds: ["cn-gaokao"] }, { id: "gaokao", name: "Gaokao", stage: "End of Grade 12", specIds: ["cn-gaokao"] }], boards: [{ id: "chinese", name: "Ministry of Education of the People's Republic of China", exams: ["Zhongkao", "Gaokao"] }] },
  { code: "JP", system: "Japan · Junior/Senior High", grades: ["Junior High 1", "Junior High 2", "Junior High 3", "High School 1", "High School 2", "High School 3"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["jp-nyushi"], sources: ["https://www.mext.go.jp/en/"], recordReview: "researched", qualifications: [{ id: "nyushi", name: "Daigaku Nyushi", stage: "After High School 3", specIds: ["jp-nyushi"] }], boards: [{ id: "japanese", name: "MEXT (Japan)", exams: ["Daigaku Nyushi"] }] },
  { code: "KR", system: "South Korea · Middle/High", grades: ["Middle 1", "Middle 2", "Middle 3", "High 1", "High 2", "High 3"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["kr-csat"], sources: ["https://www.moe.go.kr/"], recordReview: "researched", qualifications: [{ id: "csat", name: "Suneung (CSAT)", stage: "End of High 3", specIds: ["kr-csat"] }], boards: [{ id: "korean", name: "Ministry of Education (Republic of Korea)", exams: ["Suneung"] }] },
  { code: "YE", system: "Yemen · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ye-general-secondary"], sources: ["https://moe.gov.ye/"], recordReview: "researched", qualifications: [{ id: "general-secondary", name: "General Secondary Certificate", stage: "End of Grade 12", specIds: ["ye-general-secondary"] }], boards: [{ id: "yemeni", name: "Ministry of Education (Yemen)", exams: ["General Secondary Certificate"] }] },
  { code: "IQ", system: "Iraq · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["iq-preparatory"], sources: ["https://moe.gov.iq/"], recordReview: "researched", qualifications: [{ id: "preparatory", name: "Sixth Preparatory Certificate", stage: "End of Grade 12", specIds: ["iq-preparatory"] }], boards: [{ id: "iraqi", name: "Ministry of Education (Iraq)", exams: ["Sixth Preparatory Certificate"] }] },
  { code: "SY", system: "Syria · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["sy-baccalaureate"], sources: ["https://moe.gov.sy/"], recordReview: "researched", qualifications: [{ id: "baccalaureate", name: "Al-Shahada Al-Thanawiyya", stage: "End of Grade 12", specIds: ["sy-baccalaureate"] }], boards: [{ id: "syrian", name: "Ministry of Education (Syria)", exams: ["Al-Shahada Al-Thanawiyya"] }] },
  { code: "JO", system: "Jordan · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["jo-tawjihi"], sources: ["https://moe.gov.jo/"], recordReview: "researched", qualifications: [{ id: "tawjihi", name: "Tawjihi", stage: "End of Grade 12", specIds: ["jo-tawjihi"] }], boards: [{ id: "jordanian", name: "Ministry of Education (Jordan)", exams: ["Tawjihi"] }] },
  { code: "LB", system: "Lebanon · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["lb-baccalaureate"], sources: ["https://www.mehe.gov.lb/"], recordReview: "researched", qualifications: [{ id: "baccalaureate", name: "Lebanese Baccalaureate", stage: "End of Grade 12", specIds: ["lb-baccalaureate"] }], boards: [{ id: "lebanese", name: "Ministry of Education and Higher Education (Lebanon)", exams: ["Lebanese Baccalaureate"] }] },
  { code: "NP", system: "Nepal · Secondary", grades: ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "percentages", "linear-equations"], specs: ["np-see", "np-neb"], sources: ["https://moe.gov.np/"], recordReview: "researched", qualifications: [{ id: "see", name: "Secondary Education Examination (SEE)", stage: "End of Grade 10", specIds: ["np-see"] }, { id: "neb", name: "NEB Grade 12", stage: "End of Grade 12", specIds: ["np-neb"] }], boards: [{ id: "nepali", name: "National Examinations Board (Nepal)", exams: ["SEE", "NEB Grade 12"] }] },
  { code: "LK", system: "Sri Lanka · Secondary", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "Grade 13"], entry: ["fractions", "percentages", "linear-equations"], specs: ["lk-o-level", "lk-a-level"], sources: ["https://moe.gov.lk/"], recordReview: "researched", qualifications: [{ id: "o-level", name: "GCE Ordinary Level", stage: "End of Grade 11", specIds: ["lk-o-level"] }, { id: "a-level", name: "GCE Advanced Level", stage: "End of Grade 13", specIds: ["lk-a-level"] }], boards: [{ id: "srilankan", name: "Department of Examinations (Sri Lanka)", exams: ["O Level", "A Level"] }] },
  { code: "MM", system: "Myanmar · Secondary", grades: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["mm-matriculation"], sources: ["https://www.moe.gov.mm/"], recordReview: "researched", qualifications: [{ id: "matriculation", name: "Matriculation Examination", stage: "End of Grade 12", specIds: ["mm-matriculation"] }], boards: [{ id: "myanmar", name: "Ministry of Education (Myanmar)", exams: ["Matriculation"] }] },
  { code: "KH", system: "Cambodia · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["kh-baccalaureate"], sources: ["https://www.moeys.gov.kh/"], recordReview: "researched", qualifications: [{ id: "baccalaureate", name: "Baccalauréat", stage: "End of Grade 12", specIds: ["kh-baccalaureate"] }], boards: [{ id: "cambodian", name: "Ministry of Education, Youth and Sport (Cambodia)", exams: ["Baccalauréat"] }] },
  { code: "LA", system: "Laos · Secondary", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["la-upper-secondary"], sources: ["https://www.moes.gov.la/"], recordReview: "researched", qualifications: [{ id: "upper-secondary", name: "Upper Secondary Completion", stage: "End of Grade 12", specIds: ["la-upper-secondary"] }], boards: [{ id: "lao", name: "Ministry of Education and Sports (Laos)", exams: ["Upper Secondary Completion"] }] },
  { code: "MN", system: "Mongolia · Secondary", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["mn-eesh"], sources: ["https://meds.gov.mn/"], recordReview: "researched", qualifications: [{ id: "eesh", name: "ЭЕШ (University Entrance Examination)", stage: "End of Grade 12", specIds: ["mn-eesh"] }], boards: [{ id: "mongolian", name: "Ministry of Education and Science (Mongolia)", exams: ["ЭЕШ"] }] },
  { code: "KZ", system: "Kazakhstan · Secondary", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["kz-unt"], sources: ["https://www.gov.kz/memleket/entities/edu"], recordReview: "researched", qualifications: [{ id: "unt", name: "ҰБТ (Unified National Testing)", stage: "End of Grade 11", specIds: ["kz-unt"] }], boards: [{ id: "kazakh", name: "Ministry of Education (Kazakhstan)", exams: ["ҰБТ"] }] },
  { code: "UZ", system: "Uzbekistan · Secondary", grades: ["Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["uz-entrance"], sources: ["https://uzedu.uz/"], recordReview: "researched", qualifications: [{ id: "entrance", name: "University entrance examinations", stage: "End of Grade 11", specIds: ["uz-entrance"] }], boards: [{ id: "uzbek", name: "Ministry of Preschool and School Education (Uzbekistan)", exams: ["University entrance examinations"] }] },

  // ── Europe ────────────────────────────────────────────────────────────────
  { code: "ES", system: "España · ESO / Bachillerato", grades: ["1º ESO", "2º ESO", "3º ESO", "4º ESO", "1º Bachillerato", "2º Bachillerato"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["es-eso", "es-bachillerato"], sources: ["https://www.educacionyfp.gob.es/"], recordReview: "researched", qualifications: [{ id: "eso", name: "Educación Secundaria Obligatoria (ESO)", stage: "End of 4º ESO", specIds: ["es-eso"] }, { id: "bachillerato", name: "Bachillerato (EBAU)", stage: "End of 2º Bachillerato", specIds: ["es-bachillerato"] }], boards: [{ id: "spanish", name: "Ministerio de Educación, Formación Profesional y Deportes", exams: ["ESO", "EBAU"] }] },
  { code: "FR", system: "France · Collège / Lycée", grades: ["6e", "5e", "4e", "3e", "2nde", "1re", "Terminale"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["fr-college", "fr-bac"], sources: ["https://www.education.gouv.fr/"], recordReview: "researched", qualifications: [{ id: "brevet", name: "Diplôme national du brevet", stage: "End of 3e", specIds: ["fr-college"] }, { id: "bac", name: "Baccalauréat", stage: "End of Terminale", specIds: ["fr-bac"] }], boards: [{ id: "french", name: "Ministère de l'Éducation nationale (France)", exams: ["Brevet", "Baccalauréat"] }] },
  { code: "DE", system: "Deutschland · Sekundarstufe", grades: ["Klasse 5", "Klasse 6", "Klasse 7", "Klasse 8", "Klasse 9", "Klasse 10", "Klasse 11", "Klasse 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["de-msa", "de-abi"], sources: ["https://www.kmk.org/"], recordReview: "researched", qualifications: [{ id: "msa", name: "Mittlerer Schulabschluss", stage: "End of Klasse 10", specIds: ["de-msa"] }, { id: "abitur", name: "Abitur", stage: "End of Klasse 12", specIds: ["de-abi"] }], boards: [{ id: "german", name: "Kultusministerkonferenz (KMK)", exams: ["Mittlerer Schulabschluss", "Abitur"] }] },
  { code: "IT", system: "Italia · Media / Superiore", grades: ["1ª media", "2ª media", "3ª media", "1ª superiore", "2ª superiore", "3ª superiore", "4ª superiore", "5ª superiore"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["it-media", "it-maturita"], sources: ["https://www.mim.gov.it/"], recordReview: "researched", qualifications: [{ id: "media", name: "Licenza media", stage: "End of 3ª media", specIds: ["it-media"] }, { id: "maturita", name: "Esame di Stato (Maturità)", stage: "End of 5ª superiore", specIds: ["it-maturita"] }], boards: [{ id: "italian", name: "Ministero dell'Istruzione e del Merito (Italia)", exams: ["Licenza media", "Esame di Stato"] }] },
  { code: "PL", system: "Polska · Szkoła podstawowa / Liceum", grades: ["Klasa 7", "Klasa 8", "Liceum 1", "Liceum 2", "Liceum 3", "Liceum 4"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["pl-osmoklasisty", "pl-matura"], sources: ["https://www.gov.pl/web/edukacja"], recordReview: "researched", qualifications: [{ id: "osmoklasisty", name: "Egzamin ósmoklasisty", stage: "End of Klasa 8", specIds: ["pl-osmoklasisty"] }, { id: "matura", name: "Matura", stage: "End of Liceum 4", specIds: ["pl-matura"] }], boards: [{ id: "polish", name: "Centralna Komisja Egzaminacyjna (Polska)", exams: ["Egzamin ósmoklasisty", "Matura"] }] },
  { code: "UA", system: "Україна · Гімназія / Ліцей", grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"], entry: ["fractions", "linear-equations", "quadratics"], specs: ["ua-nmt"], sources: ["https://mon.gov.ua/"], recordReview: "researched", qualifications: [{ id: "nmt", name: "НМТ (National Multi-subject Test)", stage: "End of Grade 12", specIds: ["ua-nmt"] }], boards: [{ id: "ukrainian", name: "Міністерство освіти і науки України", exams: ["НМТ"] }] },

  // ── The Americas ──────────────────────────────────────────────────────────
  { code: "CO", system: "Colombia · Secundaria / Media", grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["co-saber-11"], sources: ["https://www.mineducacion.gov.co/"], recordReview: "researched", qualifications: [{ id: "saber-11", name: "Saber 11", stage: "End of Grade 11", specIds: ["co-saber-11"] }], boards: [{ id: "colombian", name: "Ministerio de Educación Nacional (Colombia) / ICFES", exams: ["Saber 11"] }] },
  { code: "AR", system: "Argentina · Secundaria", grades: ["1º año", "2º año", "3º año", "4º año", "5º año", "6º año"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ar-secundaria"], sources: ["https://www.argentina.gob.ar/educacion"], recordReview: "researched", qualifications: [{ id: "bachiller", name: "Título de Bachiller", stage: "End of 6º año", specIds: ["ar-secundaria"] }], boards: [{ id: "argentine", name: "Ministerio de Educación (Argentina)", exams: ["Título de Bachiller"] }] },
  { code: "PE", system: "Perú · Secundaria", grades: ["1º secundaria", "2º secundaria", "3º secundaria", "4º secundaria", "5º secundaria"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["pe-secundaria"], sources: ["https://www.gob.pe/minedu"], recordReview: "researched", qualifications: [{ id: "secundaria", name: "Certificado de Educación Secundaria", stage: "End of 5º secundaria", specIds: ["pe-secundaria"] }], boards: [{ id: "peruvian", name: "Ministerio de Educación (Perú)", exams: ["Certificado de Educación Secundaria"] }] },
  { code: "HT", system: "Haïti · Collège / Lycée", grades: ["7e AF", "6e AF", "5e AF", "4e AF", "3e AF", "Seconde", "Rhéto", "Philo"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ht-bac"], sources: ["https://www.menfp.gouv.ht/"], recordReview: "researched", qualifications: [{ id: "bac", name: "Baccalauréat (Haïti)", stage: "End of Philo", specIds: ["ht-bac"] }], boards: [{ id: "haitian", name: "Ministère de l'Éducation Nationale (Haïti)", exams: ["Baccalauréat"] }] },
  { code: "BO", system: "Bolivia · Secundaria", grades: ["1º de secundaria", "2º de secundaria", "3º de secundaria", "4º de secundaria", "5º de secundaria", "6º de secundaria"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["bo-bachillerato"], sources: ["https://www.minedu.gob.bo/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 6º de secundaria", specIds: ["bo-bachillerato"] }], boards: [{ id: "bolivian", name: "Ministerio de Educación (Bolivia)", exams: ["Bachillerato"] }] },
  { code: "EC", system: "Ecuador · EGB / Bachillerato", grades: ["8º EGB", "9º EGB", "10º EGB", "1º bachillerato", "2º bachillerato", "3º bachillerato"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ec-bachillerato"], sources: ["https://educacion.gob.ec/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 3º bachillerato", specIds: ["ec-bachillerato"] }], boards: [{ id: "ecuadorian", name: "Ministerio de Educación (Ecuador)", exams: ["Bachillerato"] }] },
  // The exit assessment is "Evaluación Graduandos", run by MINEDUC's DIGEDUCA in two
  // areas (Lectura, Matemática) — so the qualification is named for the TEST, not
  // for the phase, and the source is the ministry's own domain plus DIGEDUCA's page
  // on that assessment. The URL this route used to carry, minedu.gob.gt, was a
  // MISSING LETTER in Guatemala's own domain (the ministry is mineduc.gob.gt) — a
  // dead link, not a foreign ministry's. Checked before correcting this comment,
  // because the first version of it claimed the wrong thing and a comment that
  // accuses a citation of being somebody else's is one an author might delete the
  // citation over.
  { code: "GT", system: "Guatemala · Básico / Diversificado", grades: ["1º básico", "2º básico", "3º básico", "4º diversificado", "5º diversificado"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["gt-diversificado"], sources: ["https://www.mineduc.gob.gt/", "https://digeduca.wordpress.com/sobre-la-evaluacion-graduandos/"], recordReview: "researched", stages: [
    // EL CICLO BÁSICO IS A STAGE, NOT A FAILED QUALIFICATION. It is the three
    // years before diversificado and it ends in no national award; the
    // Graduandos assessment belongs to the diversificado stage above it. The
    // five-year route used to be read as one qualification because the model
    // had nowhere else to put the first three years.
    { id: "gt-ciclo-basico", framework: "Currículo Nacional Base", name: "Ciclo básico", schoolYears: ["1º básico", "2º básico", "3º básico"], qualificationIds: [], sourceUrls: ["https://www.mineduc.gob.gt/"], recordReview: "researched", notes: "The ciclo básico of Guatemalan lower secondary. No public examination ends it; the Evaluación Graduandos belongs to 5º diversificado." },
    // DIVERSIFICADO IS A QUALIFICATION-BEARING STAGE FOR MATHEMATICS ONLY.
    // Its exit assessment is the Graduandos, which examines mathematics; there
    // is no national physics, chemistry, biology or computing qualification at
    // this stage. Listing the qualification here is true, and the resolver reads
    // the QUALIFICATION'S OWN subject coverage: maths resolves the Graduandos,
    // while physics is a valid diversificado year with no authored curriculum.
    { id: "gt-diversificado", framework: "Currículo Nacional Base", name: "Diversificado", schoolYears: ["4º diversificado", "5º diversificado"], qualificationIds: ["diversificado"], sourceUrls: ["https://www.mineduc.gob.gt/", "https://digeduca.wordpress.com/sobre-la-evaluacion-graduandos/"], recordReview: "researched", notes: "The two-year diversificado stage. The Evaluación Graduandos is mathematics-only, so OpenMind has no qualification for physics, chemistry, biology or computing at this stage." },
  ], qualifications: [{ id: "diversificado", name: "Evaluación Graduandos — Matemática", stage: "End of 5º diversificado", specIds: ["gt-diversificado"] }], boards: [{ id: "guatemalan", name: "Ministerio de Educación (MINEDUC), DIGEDUCA", exams: ["Evaluación Graduandos"] }] },
  { code: "HN", system: "Honduras · Secundaria", grades: ["7º grado", "8º grado", "9º grado", "10º grado", "11º grado"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["hn-bachillerato"], sources: ["https://se.gob.hn/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 11º grado", specIds: ["hn-bachillerato"] }], boards: [{ id: "honduran", name: "Secretaría de Educación (Honduras)", exams: ["Bachillerato"] }] },
  { code: "NI", system: "Nicaragua · Secundaria", grades: ["7º grado", "8º grado", "9º grado", "10º grado", "11º grado"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["ni-bachillerato"], sources: ["https://www.mined.gob.ni/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 11º grado", specIds: ["ni-bachillerato"] }], boards: [{ id: "nicaraguan", name: "Ministerio de Educación (Nicaragua)", exams: ["Bachillerato"] }] },
  { code: "SV", system: "El Salvador · Secundaria", grades: ["7º grado", "8º grado", "9º grado", "10º grado", "11º grado"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["sv-bachillerato"], sources: ["https://www.mined.gob.sv/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 11º grado", specIds: ["sv-bachillerato"] }], boards: [{ id: "salvadoran", name: "Ministerio de Educación (El Salvador)", exams: ["Bachillerato"] }] },
  { code: "DO", system: "República Dominicana · Secundaria", grades: ["1º de secundaria", "2º de secundaria", "3º de secundaria", "4º de secundaria", "5º de secundaria", "6º de secundaria"], entry: ["fractions", "linear-equations", "algebra-expressions"], specs: ["do-bachillerato"], sources: ["https://www.ministeriodeeducacion.gob.do/"], recordReview: "researched", qualifications: [{ id: "bachillerato", name: "Bachillerato", stage: "End of 6º de secundaria", specIds: ["do-bachillerato"] }], boards: [{ id: "dominican", name: "Ministerio de Educación (República Dominicana)", exams: ["Bachillerato"] }] },
];

function pathwayFromRoute(route: NationalRoute): CurriculumPathway {
  return {
    id: `${route.code.toLowerCase()}-national`,
    countryCode: route.code,
    name: route.system,
    pathwayType: "national",
    schoolYears: years(...route.grades),
    // STAGES ARE COPIED, NOT INVENTED. A route with no stage record keeps none,
    // and its years continue to resolve through the qualification rule exactly
    // as before — which is why adding stages to three pathways changes no other
    // pathway's behaviour.
    // The specification side of each stage is DERIVED from the qualifications
    // the stage names. A stage cannot invent a course, and a qualification that
    // teaches only some subjects (Guatemala's Graduandos) leaves the others
    // unmapped rather than pretending they are covered.
    stages: (route.stages ?? []).map((stage) => ({
      ...stage,
      specIds: stage.qualificationIds.flatMap((qid) =>
        (route.qualifications ?? []).find((q) => q.id === qid)?.specIds ?? []),
    })),
    // EMPTY ON PURPOSE for an inherited route. The learner-facing name of a
    // qualification is owned by the specification itself (lib/specifications.ts),
    // and copying it here would be a second owner of one string. A pathway that
    // has actually been researched names its own examinations and the point in
    // the system they end; the gate demands that of a "researched" record and not
    // of an inherited one, which is how the report tells the two apart.
    qualifications: route.qualifications ?? [],
    specificationIds: route.specs,
    boards: route.boards,
    sourceUrls: route.sources ?? [],
    recordReview: route.recordReview ?? "mapped",
    mappingReview: "mapped",
    entryConcepts: route.entry,
    notes:
      "Record inherited from the route table this registry replaces: the years and " +
      "awarding bodies were already in production. Structural citations are " +
      "recorded only where `sourceUrls` names them. The qualification NAMES live on " +
      "the specifications themselves (lib/specifications.ts), which is what a " +
      "learner is shown.",
  };
}

/** Every offered code with no national pathway recorded. Kept explicit so a new
 *  picker entry must be CLASSIFIED: the curriculum gate fails on a code in
 *  neither this queue nor CURRICULA, instead of silently treating "not added
 *  yet" as "we decided to offer the international fallback". */


const CURRICULA: Record<string, CountryCurriculum> = {
  ...Object.fromEntries(
    [...NATIONAL_ROUTES, ...ADDED_ROUTES].map((r) => [
      r.code,
      {
        countryCode: r.code,
        nationalPathways: [pathwayFromRoute(r)],
        internationalPathwayIds: DEFAULT_INTERNATIONAL_PATHWAY_IDS,
        defaultPathwayId: `${r.code.toLowerCase()}-national`,
      } satisfies CountryCurriculum,
    ]),
  ),
  // Cameroon: TWO national systems and NO default. This is the one record for
  // which "which pathway?" is a question the learner must answer before the
  // years and the qualifications mean anything.
  CM: {
    countryCode: "CM",
    nationalPathways: [CM_ANGLOPHONE, CM_FRANCOPHONE],
    internationalPathwayIds: DEFAULT_INTERNATIONAL_PATHWAY_IDS,
    defaultPathwayId: null,
    notes:
      "Two general secondary systems run side by side, and neither is a fallback " +
      "for the other: the Anglophone system ends in GCE O/A Level, the " +
      "Francophone system in the BEPC, Probatoire and Baccalauréat. Technical and " +
      "vocational routes are not modelled here.",
  },
  // THE UNITED ARAB EMIRATES: the MOE curriculum is the national system, and
  // the private-school programmes sit beside it rather than replacing it. The
  // record's `defaultPathwayId` is the national course for readers that need a
  // display route, but the course screen does NOT preselect it: which system
  // the learner follows is a question they answer first. Most private-school
  // pupils are on British, American, IB or Indian courses, so defaulting to
  // MOE would be wrong for the majority of the country's learners.
  AE: {
    countryCode: "AE",
    nationalPathways: [AE_MOE],
    internationalPathwayIds: DEFAULT_INTERNATIONAL_PATHWAY_IDS,
    systemChoiceRequired: true,
    defaultPathwayId: "ae-moe",
    notes:
      "The MOE curriculum is the national system; private schools are licensed " +
      "by the emirate regulators (KHDA in Dubai, ADEK in Abu Dhabi) to teach the " +
      "shared international programmes. SABIS, Australian, Chinese, Japanese " +
      "and Russian curricula are also licensed in Dubai, but no pathway is " +
      "recorded for them, so they are named here rather than mapped onto " +
      "somebody else's course. A school may be registered for two curricula " +
      "(for example UK and IB); the learner chooses the one their class " +
      "actually follows.",
  },
  // International: the programme is the route. `defaultPathwayId` is the
  // international pathway so this code keeps meaning what it always did.
  INT: {
    countryCode: "INT",
    nationalPathways: [],
    internationalPathwayIds: DEFAULT_INTERNATIONAL_PATHWAY_IDS,
    defaultPathwayId: "int-international",
  },
  // "Prefer not to say": no national pathway, no default — the same state an
  // unlisted country is in, and for the same reason (the learner has not told us
  // where they study, so nothing may be assumed about it).
  XX: {
    countryCode: "XX",
    nationalPathways: [],
    internationalPathwayIds: DEFAULT_INTERNATIONAL_PATHWAY_IDS,
    defaultPathwayId: null,
  },
};

/** Every country code the registry can answer for, plus the "no national
 *  route" list. Read by the audit report, never by a page. */
export const RESEARCHED_CODES: string[] = Object.keys(CURRICULA);
const UNRESEARCHED_COUNTRIES: string[] = [
  "AX", "AL", "DZ", "AS", "AD", "AO", "AI", "AQ",
  "AG", "AM", "AW", "AT", "AZ", "BS", "BH", "BB",
  "BY", "BE", "BZ", "BJ", "BM", "BT", "BQ", "BA",
  "BW", "BV", "IO", "BN", "BG", "BI", "CV", "KY",
  "CF", "TD", "CL", "CX", "CC", "KM", "CG", "CD",
  "CK", "CR", "HR", "CU", "CW", "CY", "CZ", "DK",
  "DJ", "DM", "GQ", "ER", "EE", "SZ", "FK", "FO",
  "FJ", "FI", "GF", "PF", "TF", "GA", "GM", "GE",
  "GI", "GR", "GL", "GD", "GP", "GU", "GG", "GN",
  "GW", "GY", "HM", "VA", "HK", "HU", "IS", "IM",
  "IL", "JM", "JE", "KI", "KP", "XK", "KW", "KG",
  "LV", "LS", "LR", "LY", "LI", "LT", "LU", "MO",
  "MG", "MY", "MV", "MT", "MH", "MQ", "MR", "MU",
  "YT", "FM", "MD", "MC", "ME", "MS", "MZ", "NA",
  "NR", "NL", "NC", "NZ", "NU", "NF", "MK", "MP",
  "NO", "OM", "PW", "PS", "PA", "PG", "PY", "PN",
  "PT", "PR", "QA", "RE", "RO", "RU", "BL", "SH",
  "KN", "LC", "MF", "PM", "VC", "WS", "SM", "ST",
  "SA", "RS", "SC", "SL", "SG", "SX", "SK", "SI",
  "SB", "GS", "SS", "SR", "SJ", "SE", "CH", "TW",
  "TJ", "TH", "TL", "TG", "TK", "TO", "TT", "TN",
  "TM", "TC", "TV", "UM", "UY", "VU", "VE",
  "VG", "VI", "WF", "EH",
];

export const UNRESEARCHED_CODES: string[] = [...UNRESEARCHED_COUNTRIES];

const ALL_PATHWAYS: CurriculumPathway[] = [
  ...Object.values(CURRICULA).flatMap((c) => c.nationalPathways),
  // The national routes plus the shared international programmes and the
  // independent pathway. The international entries are defined once, so every
  // country can offer all of them without a country-specific copy.
  ...SHARED_PATHWAYS,
];

export function pathwayById(id: string | undefined | null): CurriculumPathway | null {
  if (!id) return null;
  return ALL_PATHWAYS.find((p) => p.id === id) ?? null;
}

export function allPathways(): CurriculumPathway[] {
  return ALL_PATHWAYS;
}

/** The country record, or null when the country is not in the registry at all.
 *  A null here is NOT "no pathway available" — it is "no record", and the
 *  difference is exactly what the report prints. */
export function countryRecord(code: string | undefined | null): CountryCurriculum | null {
  if (!code) return null;
  return CURRICULA[code] ?? null;
}

/** Every pathway a learner in this country may choose, in the order a picker
 *  should offer them: the country's own systems first, then every international
 *  programme it does not already teach as its own course, then the independent
 *  pathway. A country with no record still gets all the international
 *  programmes and the independent pathway — never an empty list, because
 *  `specsFor` must never leave a learner with no course.
 *
 *  THE FULL INTERNATIONAL LIST IS THE DEFAULT, NOT A COUNTRY-BY-COUNTRY
 *  OPT-IN. A learner in Nigeria may be in a British, American, Indian, French
 *  or IB school, and before this the picker offered only the Cambridge/IB
 *  programme. The "every country lists every programme" check in
 *  `verify:curriculum-truth` pins it.
 *
 *  A COUNTRY'S OWN SYSTEM IS NOT LISTED TWICE. When an international pathway's
 *  specifications are all already in the national route (the British programme
 *  for the UK, American for the US, Indian for India), the national entry is the
 *  same course under the country's own name, so the duplicate is dropped. Every
 *  other programme remains. */
export function pathwayChoices(code: string | undefined | null): CurriculumPathway[] {
  const rec = countryRecord(code);
  const national = rec?.nationalPathways ?? [];
  const nationalSpecs = new Set(national.flatMap((p) => p.specificationIds));
  const offered = (rec?.internationalPathwayIds ?? DEFAULT_INTERNATIONAL_PATHWAY_IDS)
    .map((id) => pathwayById(id))
    .filter((p): p is CurriculumPathway => Boolean(p));
  // A programme whose every course the country's own route already teaches adds
  // nothing, so it is dropped rather than offered twice under two names.
  const international = offered.filter((p) =>
    p.pathwayType === "international" && !p.specificationIds.every((id) => nationalSpecs.has(id)));
  return [...national, ...international, ...offered.filter((p) => p.pathwayType === "independent")];
}

/** The international programmes this country's picker offers, after the
 *  duplicate of its own course is removed. This is the list the availability
 *  sentence and the coverage report print, and it is non-empty for every
 *  country. */
export function internationalPathwaysFor(code: string | undefined | null): CurriculumPathway[] {
  return pathwayChoices(code).filter((p) => p.pathwayType === "international");
}

/** WHICH PATHWAY OFFERS THIS QUALIFICATION — the one owner of "does this course
 *  have Years 10–13, or Forms 1–4, or Foundations / Core / Advanced?".
 *
 *  A qualification belongs to exactly one pathway (IGCSE and the IB to the
 *  international programme, Matric to Pakistan's national route, the skills
 *  award to the independent pathway), and that pathway's `schoolYears` are the
 *  years a learner on it can declare. Surfaces resolved their year list from the
 *  pathway IN FORCE instead — the country's own, or the independent pathway when
 *  the country has no mapped route — while the learner was choosing a
 *  qualification from a different one. Measured on a scratch store: country
 *  "Other country / not listed" + Cambridge IGCSE offered **Foundations / Core /
 *  Advanced** as YEAR GROUPS, beside a tier select whose own options are Core
 *  and Extended. "Core" meant two different things four lines apart, and the
 *  record that got saved carried the skills pathway's band as a school year.
 *
 *  Scoped by `pathwayChoices`, so a stale qualification left in a profile by a
 *  country the learner has since left cannot pull that country's years into this
 *  one. Null means "no pathway here offers it" — the caller keeps its own
 *  fallback rather than guessing a system. */
export function pathwayForSpec(
  code: string | undefined | null,
  specId: string | undefined | null,
): CurriculumPathway | null {
  if (!specId) return null;
  return pathwayChoices(code).find((p) => p.specificationIds.includes(specId)) ?? null;
}

/** The pathway a learner is placed on WITHOUT choosing one. Null means the
 *  choice is real and must be made: two national systems, or a country with no
 *  national route and no default to pretend to. */
export function defaultPathwayFor(code: string | undefined | null): CurriculumPathway | null {
  const rec = countryRecord(code);
  if (!rec) return pathwayById("int-independent");
  if (rec.defaultPathwayId) return pathwayById(rec.defaultPathwayId);
  if (rec.nationalPathways.length === 1) return rec.nationalPathways[0];
  return null;
}

/** Countries whose own education system is recorded. The one owner of the
 *  number the learner-facing coverage sentence prints. */
export function nationalRouteCodes(): string[] {
  return Object.values(CURRICULA)
    .filter((c) => c.nationalPathways.length > 0)
    .map((c) => c.countryCode);
}

/** The country's own system is not settled: two national systems (Cameroon),
 *  or a record that says its national course is not the majority route (the
 *  UAE). One owner of that rule, so its readers below cannot disagree. */
function systemChoiceOpen(rec: CountryCurriculum): boolean {
  return rec.systemChoiceRequired === true || rec.nationalPathways.length > 1;
}

/** Does this choice genuinely need to be asked for? True when the country runs
 *  more than one school system — two national systems (Cameroon), or a country
 *  whose own course is not the majority route and whose record says to ask
 *  (the UAE). False where one national system settles it: the international
 *  programmes are still listed on /curriculum, but they are not forced in front
 *  of every learner. */
export function pathwayChoiceRequired(code: string | undefined | null): boolean {
  const rec = countryRecord(code);
  return Boolean(rec && systemChoiceOpen(rec));
}

/** Should a learner in this country be ASKED which education system they follow?
 *  True where the answer is not already settled by the country — none recorded,
 *  two national systems, or an explicit `systemChoiceRequired` (the UAE). A
 *  country with exactly one national system is not asked at enrolment; the full
 *  international list stays reachable from /curriculum, the screen whose job is
 *  changing a course. */
export function pathwayQuestionNeeded(code: string | undefined | null): boolean {
  const rec = countryRecord(code);
  if (!rec) return true; // unresearched: the honest offer is the explicit choice
  return rec.nationalPathways.length === 0 || systemChoiceOpen(rec);
}

/** The pathway a select should be SHOWING before the learner touches it.
 *
 *  The country's own system when it has exactly one — so the field is filled and
 *  `Next` is not waiting on a question nobody asked. NOTHING when the country
 *  has more than one school system (that is the question) and nothing when it
 *  has none: for an unresearched country the international and independent
 *  courses are ALL offered, and preselecting the skills pathway there would
 *  narrow a learner's choices to one before they had said anything. The UAE is
 *  the case this rule was extended for: most private-school pupils are on
 *  British, American, IB or Indian courses, so preselecting the MOE course
 *  would be wrong for the majority. Its record says so explicitly with
 *  `systemChoiceRequired`, rather than relying on the international list — that
 *  list is now the same for every country. */
export function initialPathwayFor(code: string | undefined | null): string {
  if (pathwayQuestionNeeded(code)) return "";
  return countryRecord(code)?.defaultPathwayId ?? "";
}

/** A country's own systems. Empty for an unresearched country, which is how a
 *  surface tells "we have no national route for you" apart from "choose one of
 *  ours" without a second list. */
export function nationalPathwaysFor(code: string | undefined | null): CurriculumPathway[] {
  return countryRecord(code)?.nationalPathways ?? [];
}

/** THE SENTENCE A SURFACE SHOWS ABOUT HOW FAR THIS MAPPING HAS BEEN CHECKED,
 *  as a dictionary key — never as a literal in a component, so the label cannot
 *  drift from the record.
 *
 *  This exists because "there is a route for your country" and "a specialist has
 *  read our mapping of it" are different claims, and the difference is invisible
 *  to a learner unless a surface says it. Before this, every one of the 20
 *  pathways rendered as an ordinary course while 20 of them had no source on
 *  file and none had a reviewed mapping — the same defect as answering a French
 *  learner with Cambridge IGCSE, one layer quieter. */
export function mappingReviewKey(pathway: CurriculumPathway | null | undefined): string {
  if (!pathway) return "";
  if (reviewAtLeast(pathway.mappingReview, "reviewed")) {
    return pathway.mappingReview === "verified" ? "course.mapVerified" : "course.mapReviewed";
  }
  return "course.mapPending";
}

/** The pathway a profile holds, if it is a real pathway AND one this country
 *  offers. A pathway from another country is not "chosen" — it is stale, and
 *  treating it as chosen is how a GCSE ends up scoping a Cameroonian course. */
export function pathwayForCountry(
  code: string | undefined | null,
  pathwayId: string | undefined | null,
): CurriculumPathway | null {
  const pw = pathwayById(pathwayId);
  if (!pw) return null;
  if (pw.pathwayType !== "national") return pw;
  return pw.countryCode === code ? pw : null;
}
