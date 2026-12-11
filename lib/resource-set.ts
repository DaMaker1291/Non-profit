// ─────────────────────────────────────────────────────────────────────────────
// THE LESSON RESOURCE SET — one teaching context, not a link directory.
//
// OpenMind already had the pieces: an authored lesson for every concept, 147
// verified exact-concept second explanations (`lib/teaching-sources.ts`), 21
// inspected research sources (`lib/learning-research.ts`), two published
// curriculum mappings (`lib/curricula/mappings.ts`), interactive models, a
// printable worksheet/guide/key for every authored lesson, and three original
// assessment blueprints. This module does not re-author any of them. It composes
// the ones that genuinely teach THIS concept into one record a lesson surface can
// render in the right place, in the right role.
//
// Two rules decide what is here:
//
//   1. A resource is a CLAIM about the world, so absent is better than invented.
//      Every record below is built from an existing, inspected module. When a
//      type is missing, the set records the gap rather than filling it with a
//      general link.
//
//   2. Rights are a gate, not a score. External pages are link-only. Research is
//      reference-only. Official curriculum documents are cited, never copied. No
//      record here may embed, redistribute, adapt or translate somebody else's
//      expression, and `rights.may*` says so explicitly.
//
// The learner-facing rule is the same one the lessons already follow: the core
// lesson must be complete with every external link removed. That is why the
// authored lesson, the worked example and the marked practice are in the set
// beside the links, not behind them.
// ─────────────────────────────────────────────────────────────────────────────
import { CONCEPTS, getConcept } from "./genome";
import type { Concept, SubjectId } from "./types";
import { planFor, type LessonPlan } from "./lesson-plans";
import { videoFor, type LessonVideo } from "./lesson-media";
import { modelForConcept } from "./interactive-models";
import { lessonScope } from "./lesson-timing";
import { authoredLessonFor } from "./lessons/authored";
import type { AuthoredLesson } from "./lesson-contract";
import { hasPublicLesson } from "./public-lessons";
import {
  teachingSourcesFor,
  TEACHING_SOURCES_VERIFIED_LABEL,
  type TeachingSource,
} from "./teaching-sources";
import { sourceRecord, decideUse, type RightsBasis } from "./source-registry";
import { linkStatusFor } from "./resource-link-status";
import {
  RESEARCH_SOURCES,
  CONCEPT_DOSSIERS,
  PRODUCT_LICENCE,
  type ResearchSource,
} from "./learning-research";
import { CONCEPT_MAPPINGS, type ConceptMapping } from "./curricula/mappings";
import { PILOT_SEQUENCE } from "./pilot";
import { DIET_DIGESTION_BLUEPRINT } from "./assessment-blueprints/diet-digestion";
import { PHYSICS_ENERGY_BLUEPRINT } from "./assessment-blueprints/physics-energy";
import { MATHS_TABLES_BLUEPRINT } from "./assessment-blueprints/maths-tables";
import type { AssessmentBlueprint } from "./assessment-intelligence";

export const RESOURCE_SET_VERSION = "openmind.resource-set/1.0";

// ── TYPES ────────────────────────────────────────────────────────────────────

export const RESOURCE_TYPES = [
  "core-lesson",
  "lesson",
  "practice",
  "revision-guide",
  "tutorial",
  "video",
  "reading",
  "activity",
  "article",
  "reference",
  "simulation",
  "diagram",
  "worksheet",
  "teacher-guide",
  "answer-key",
  "offline-pack",
  "research-paper",
  "curriculum-source",
  "assessment",
] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_TYPE_LABEL: Readonly<Record<ResourceType, string>> = {
  "core-lesson": "Core lesson",
  lesson: "Lesson",
  practice: "Practice",
  "revision-guide": "Revision guide",
  tutorial: "Tutorial",
  video: "Video",
  reading: "Reading",
  activity: "Activity",
  article: "Article",
  reference: "Reference",
  simulation: "Interactive model",
  diagram: "Diagram",
  worksheet: "Worksheet",
  "teacher-guide": "Teacher guide",
  "answer-key": "Answer key",
  "offline-pack": "Offline pack",
  "research-paper": "Research paper",
  "curriculum-source": "Curriculum source",
  assessment: "Assessment",
};

export const RESOURCE_ROLES = [
  "start",
  "see",
  "work-through",
  "try",
  "examine",
  "explore",
  "go-further",
  "teach",
] as const;
export type ResourceRole = (typeof RESOURCE_ROLES)[number];

export type ResourceOrigin =
  | "openmind-authored"
  | "openmind-generated"
  | "openmind-assessment"
  | "external-teaching"
  | "research-reference"
  | "curriculum-source";

export type ResourceAudience = "learner" | "teacher" | "both";

/** WHAT THE RECORD IS FOR, not what it is. A paper and a worksheet can both be
 *  PDFs; only one is a teaching route. Surfaces filter on this rather than on a
 *  type guess. */
export type ResourcePurpose = "teach" | "practise" | "assess" | "explore" | "cite" | "staff";

/** WHO may act on it. Research is deliberately separate from `learner`: a paper
 *  is optional deeper reading, not a learner teaching resource. */
export type ResourceUse = "learner" | "teacher" | "research" | "provenance";

/** How the resource behaves when the connection or the budget is gone. These
 *  used to be one boolean, which called a saved pack, a printed sheet and a
 *  live external page the same thing. */
export type OfflineClass =
  | "works-offline"
  | "printable"
  | "saved-pack"
  | "needs-connection"
  | "needs-external-site";

/** ONE STEP on the provenance ladder. `not-checked` is not a failure and is not
 *  a pass; it is the honest state of most records in this repository. */
export type VerificationState = "verified" | "not-checked" | "not-applicable" | "blocked";

export interface VerificationStep {
  readonly state: VerificationState;
  readonly at: string | null;
  readonly evidence: string;
}

/** NINE INDEPENDENT STEPS, not one misleading `verified` flag. A record can be
 *  opened, relevant and rights-recorded while nobody has reviewed its teaching
 *  or checked it with assistive technology. */
export interface ResourceVerification {
  readonly discovered: VerificationStep;
  readonly sourceOpened: VerificationStep;
  readonly contentInspected: VerificationStep;
  readonly relevanceEvaluated: VerificationStep;
  readonly technicalAccess: VerificationStep;
  readonly rightsRecorded: VerificationStep;
  /** A rights record exists. This is NOT the same as a licence being known. */
  readonly licenceIdentified: VerificationStep;
  readonly educationalReview: VerificationStep;
  readonly teacherReview: VerificationStep;
  readonly lastCheckedAt: string | null;
}

/** How far a record got on the pipeline. A URL alone is `discovered`. */
export const RESOURCE_STATUSES = [
  "discovered",
  "inspected",
  "rights-verified",
  "curriculum-mapped",
  "pedagogically-assessed",
  "accessibility-checked",
  "subject-reviewed",
  "published",
  "retired",
] as const;
export type ResourceStatus = (typeof RESOURCE_STATUSES)[number];

export type ReviewState = "not-reviewed" | "pending" | "reviewed";

export interface ResourceAccess {
  readonly internetRequired: boolean;
  readonly accountRequired: boolean;
  readonly mobileAccessible: "yes" | "unknown" | "no";
  readonly downloadAvailable: boolean;
  readonly offlineAvailable: boolean;
  readonly note: string;
}

/** HOW FAR THE LICENCE ITSELF GOT. `identified` means a licence or stated basis
 *  is recorded; it does NOT mean the licence text was verified or that reuse is
 *  allowed. `unknown` is a first-class state, not a missing row to be smoothed
 *  away in an aggregate. */
export type LicenceState = "verified" | "identified" | "unknown";

/** WHAT OpenMind MAY DO, kept separate from the licence. A public page with
 *  all rights reserved is still linkable; it is not reusable. */
export type PermissionState =
  | "reuse-permitted"
  | "link-only"
  | "reference-only"
  | "citation-only"
  | "permission-required"
  | "reuse-prohibited";

export interface ResourceRights {
  readonly holder: string;
  /** The licence as recorded at the source, not a guess. */
  readonly licence: string;
  /** Whether that licence is verified, merely identified, or unknown. */
  readonly licenceState: LicenceState;
  /** What OpenMind may actually do: "Link only", "Reference only", etc. */
  readonly permissions: string;
  /** The permission, separate from the licence name. */
  readonly permissionState: PermissionState;
  readonly mayLink: boolean;
  readonly mayEmbed: boolean;
  readonly mayDownload: boolean;
  readonly mayRedistribute: boolean;
  readonly mayAdapt: boolean;
  readonly mayTranslate: boolean;
  readonly evidenceUrl: string | null;
  readonly checkedAt: string | null;
  readonly note: string;
}

export interface ResourceReview {
  readonly status: ResourceStatus;
  readonly subject: ReviewState;
  readonly educator: ReviewState;
  readonly accessibility: "not-assessed" | "checked";
  readonly note: string;
}

export const QUALITY_CRITERIA = [
  "authority",
  "accuracy",
  "curriculumRelevance",
  "conceptRelevance",
  "pedagogicalUsefulness",
  "audienceSuitability",
  "accessibility",
  "language",
  "reliability",
  "rightsClarity",
  "lowBandwidth",
  "offlinePotential",
] as const;
export type QualityCriterion = (typeof QUALITY_CRITERIA)[number];
/** 0–4, or null where nobody has assessed it. Null is not a zero. */
export type QualityScore = 0 | 1 | 2 | 3 | 4 | null;

export type RightsGate = "open" | "link-only" | "reference-only" | "blocked";

export type QualityBand =
  | "blocked"
  | "reference-only"
  | "provisional"
  | "metadata-checked"
  | "subject-reviewed"
  | "published";

export interface ResourceQuality {
  readonly scores: Readonly<Record<QualityCriterion, QualityScore>>;
  readonly rightsGate: RightsGate;
  readonly band: QualityBand;
  /** Metadata-only today: no human has scored these records. */
  readonly assessedBy: "metadata" | "human";
  readonly note: string;
}

export interface LessonResource {
  readonly id: string;
  readonly title: string;
  readonly type: ResourceType;
  readonly role: ResourceRole;
  readonly origin: ResourceOrigin;
  readonly publisher: string;
  readonly authors: readonly string[];
  readonly description: string;
  readonly url: string | null;
  readonly external: boolean;
  readonly language: string;
  readonly audience: ResourceAudience;
  readonly curriculumObjective: string | null;
  readonly concepts: readonly string[];
  readonly durationMinutes: number | null;
  readonly access: ResourceAccess;
  readonly rights: ResourceRights;
  readonly review: ResourceReview;
  readonly quality: ResourceQuality;
  readonly limitations: readonly string[];
  readonly checkedAt: string | null;
  readonly purpose: ResourcePurpose;
  readonly use: ResourceUse;
  readonly offlineClass: OfflineClass;
  readonly verification: ResourceVerification;
  /** The last live check, where it did not return a page. A blocked publisher
   *  and an unreachable host are different facts and are labelled apart. */
  readonly linkStatus?: {
    readonly health: "blocked" | "unreachable";
    readonly checkedAt: string;
    readonly note: string;
  };
  /** What was actually read, and how far. Absent on authored routes, which the
   *  repository contains in full. */
  readonly inspection?: {
    readonly depth: string;
    /** The page itself answered and was opened. This is weaker than reading it:
     *  a portal can be opened while its document stays unread. */
    readonly opened?: boolean;
    readonly contentRead: boolean;
    readonly note: string;
  };
  /* Bibliographic identifiers where the source records one. They are optional
   * because most teaching pages do not have a DOI or ISBN, and an invented
   * identifier is worse than an absent one. The registry never guesses. */
  readonly doi?: string | null;
  readonly isbn?: string | null;
  readonly publishedAt?: string | null;
  readonly updatedAt?: string | null;
  readonly objectiveIds?: readonly string[];
}

/** What every builder produces. The classification and provenance steps are
 *  added once, from the record's own evidence, so no builder can declare its
 *  own `verified` flag. */
type ResourceDraft = Omit<
  LessonResource,
  "purpose" | "use" | "offlineClass" | "verification"
>;

export interface ResearchNote {
  readonly decision: string;
  readonly nextStep: string;
  readonly educatorReview: "pending" | "reviewed";
  readonly note: string;
}

export interface LessonResourceSet {
  readonly version: typeof RESOURCE_SET_VERSION;
  readonly conceptId: string;
  readonly subject: SubjectId;
  readonly title: string;
  readonly lessonUrl: string;
  readonly resources: readonly LessonResource[];
  readonly researchNote: ResearchNote | null;
  /** What is genuinely absent, in words a teacher can act on. */
  readonly gaps: readonly string[];
  readonly counts: {
    readonly total: number;
    readonly external: number;
    readonly internal: number;
    readonly byType: Readonly<Record<string, number>>;
    readonly byRole: Readonly<Record<string, number>>;
  };
}

// ── SMALL HELPERS ────────────────────────────────────────────────────────────

const AUTHORED_AT = "2026-12-09";

const BASIS_LABEL: Readonly<Record<RightsBasis, string>> = {
  "openmind-authored": "OpenMind-authored",
  "public-domain": "Public domain",
  cc0: "CC0",
  "cc-by": "CC BY",
  "cc-by-sa": "CC BY-SA",
  "cc-by-nc": "CC BY-NC",
  "cc-by-nc-sa": "CC BY-NC-SA",
  "cc-by-nd": "CC BY-ND",
  "cc-by-nc-nd": "CC BY-NC-ND",
  "all-rights-reserved": "All rights reserved",
  "official-reference": "Official reference",
  unknown: "Unknown",
};

function bounded(text: string, max = 260): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const at = cut.lastIndexOf(" ");
  return `${cut.slice(0, at > 80 ? at : max).trimEnd()}…`;
}

function minutesFromLength(length: string | undefined): number | null {
  if (!length) return null;
  const parts = length.split(":").map((part) => Number(part));
  if (parts.some((part) => !Number.isFinite(part))) return null;
  if (parts.length === 2) return Math.max(1, Math.ceil(parts[0] + parts[1] / 60));
  if (parts.length === 3) return Math.max(1, Math.ceil(parts[0] * 60 + parts[1] + parts[2] / 60));
  return null;
}

function quality(
  input: Partial<Record<QualityCriterion, QualityScore>> & {
    readonly gate: RightsGate;
    readonly band: QualityBand;
    readonly note: string;
  },
): ResourceQuality {
  const scores = {} as Record<QualityCriterion, QualityScore>;
  for (const criterion of QUALITY_CRITERIA) {
    scores[criterion] = input[criterion] ?? null;
  }
  return {
    scores,
    rightsGate: input.gate,
    band: input.band,
    assessedBy: "metadata",
    note: input.note,
  };
}

function authoredRights(note: string): ResourceRights {
  return {
    holder: "OpenMind contributors",
    licence: PRODUCT_LICENCE,
    licenceState: "verified",
    permissions: `OpenMind-authored; reuse under ${PRODUCT_LICENCE} with attribution`,
    permissionState: "reuse-permitted",
    mayLink: true,
    mayEmbed: true,
    mayDownload: true,
    mayRedistribute: true,
    mayAdapt: true,
    mayTranslate: true,
    evidenceUrl: null,
    checkedAt: null,
    note: `${note} Repository licence file: LICENSE-CONTENT.md.`,
  };
}

function externalRights(
  sourceId: string,
  note: string,
): { readonly publisher: string; readonly rights: ResourceRights } | null {
  const record = sourceRecord(sourceId);
  if (!record) return null;
  const decision = decideUse(record, "link");
  if (decision.status !== "link-only") return null;
  const basis = record.rights.basis;
  const licenceState: LicenceState = basis === "unknown" ? "unknown" : "identified";
  const permissionState: PermissionState =
    basis === "unknown"
      ? "permission-required"
      : basis === "all-rights-reserved" ||
          basis === "cc-by-nc" ||
          basis === "cc-by-nc-sa" ||
          basis === "cc-by-nd" ||
          basis === "cc-by-nc-nd"
        ? "reuse-prohibited"
        : "link-only";
  return {
    publisher: record.publisher,
    rights: {
      holder: record.rights.rightsHolder,
      licence: BASIS_LABEL[basis],
      licenceState,
      permissions: "Link only",
      permissionState,
      mayLink: true,
      mayEmbed: false,
      mayDownload: false,
      mayRedistribute: false,
      mayAdapt: false,
      mayTranslate: false,
      evidenceUrl: record.rights.licenceUri,
      checkedAt: record.retrievedAt,
      note,
    },
  };
}

function isSafeExternalUrl(url: string): boolean {
  if (!url.startsWith("https://")) return false;
  try {
    const parsed = new URL(url);
    if (parsed.searchParams.has("q") || parsed.pathname === "/search") return false;
    if (parsed.pathname === "/" && !parsed.hostname.includes("youtu")) return false;
    return true;
  } catch {
    return false;
  }
}

function videoRightsId(source: string): string | null {
  const s = source.toLowerCase();
  if (s.includes("khan")) return "khan-academy";
  if (s.includes("corbett")) return "corbettmaths";
  if (s.includes("bbc")) return "bbc-bitesize";
  return null;
}

const TEACHING_KIND: Readonly<Record<TeachingSource["kind"], ResourceType>> = {
  lesson: "lesson",
  "revision-guide": "revision-guide",
  tutorial: "tutorial",
  video: "video",
  reading: "reading",
  activity: "activity",
  article: "article",
  reference: "reference",
};

/** A research-register record is not always a paper. The register also inspected
 *  videos, worksheets, slides and simulations; the card says what the source IS
 *  rather than forcing every record into a "research paper" label. */
const RESEARCH_TYPE: Readonly<Record<ResearchSource["format"], ResourceType>> = {
  "interactive-simulation": "simulation",
  video: "video",
  textbook: "reading",
  worksheet: "worksheet",
  quiz: "assessment",
  slides: "reference",
  "research-paper": "research-paper",
  framework: "reference",
  policy: "reference",
  diagram: "diagram",
};

const RESEARCH_AUDIENCE: Readonly<Record<ResearchSource["format"], ResourceAudience>> = {
  "interactive-simulation": "learner",
  video: "learner",
  textbook: "both",
  worksheet: "teacher",
  quiz: "learner",
  slides: "teacher",
  "research-paper": "both",
  framework: "teacher",
  policy: "teacher",
  diagram: "both",
};

/** A neutral label for the card. The register's `findings` are written for the
 *  project, in the project's voice (some even in capitals); pasting them into a
 *  school lesson would be the abstract-dumping Part 3 forbids. The card says
 *  what kind of source this is and sends the reader to the publisher's own
 *  account, while the limitations stay visible. */
const RESEARCH_FORMAT_LABEL: Readonly<Record<ResearchSource["format"], string>> = {
  "interactive-simulation": "interactive simulation",
  video: "video",
  textbook: "textbook section",
  worksheet: "worksheet",
  quiz: "quiz",
  slides: "slide deck",
  "research-paper": "research paper",
  framework: "framework",
  policy: "policy document",
  diagram: "diagram",
};

const PROVIDER_AUTHORITY: Readonly<Record<string, QualityScore>> = {
  "BBC Bitesize": 4,
  OpenStax: 4,
  "The Physics Classroom": 4,
  Chemguide: 4,
  "CS Unplugged": 4,
  "MDN Web Docs": 4,
  "Maths Genie": 3,
  Corbettmaths: 3,
  W3Schools: 2,
};

// ── ONE RESOURCE PER SOURCE ──────────────────────────────────────────────────

function coreLesson(concept: Concept, lesson: AuthoredLesson | null, lessonUrl: string): ResourceDraft {
  const minutes = lesson ? lessonScope(lesson).minutes : null;
  return {
    id: `core:${concept.id}`,
    title: `${concept.title} — the full lesson`,
    type: "core-lesson",
    role: "start",
    origin: "openmind-authored",
    publisher: "OpenMind",
    authors: lesson?.authors.map((author) => author.author) ?? ["OpenMind contributors"],
    description: lesson
      ? "The central explanation, worked examples, misconceptions, guided practice and an independent check. Complete without any external link."
      : "The lesson plan and marked practice for this concept. Complete without any external link.",
    url: lessonUrl,
    external: false,
    language: "en",
    audience: "both",
    curriculumObjective: lesson?.curriculum.reference ?? null,
    concepts: [concept.id],
    durationMinutes: minutes,
    access: {
      internetRequired: true,
      accountRequired: !hasPublicLesson(concept.id),
      mobileAccessible: "yes",
      downloadAvailable: true,
      offlineAvailable: false,
      note: hasPublicLesson(concept.id)
        ? "A live page; the printable pack works offline once printed."
        : "Opens the adaptive lesson. A free profile and a connection are needed for this concept.",
    },
    rights: authoredRights("Authors are recorded on the lesson page and in the print pack."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "Machine-checked against the lesson contract. No named subject teacher has reviewed it.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: lesson?.curriculum.reference ? 3 : null,
      conceptRelevance: 4,
      pedagogicalUsefulness: 3,
      audienceSuitability: 3,
      accessibility: 2,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Authored and machine-checked; the accuracy and pedagogy scores are metadata judgements, not a human review.",
    }),
    limitations: [
      "Authored, but not yet reviewed by a named subject teacher or tested with learners.",
      "Accessibility alternatives exist, but no assistive-technology audit is recorded.",
    ],
    checkedAt: AUTHORED_AT,
    doi: null,
    isbn: null,
    publishedAt: null,
    updatedAt: null,
    objectiveIds: lesson?.curriculum.reference ? [lesson.curriculum.reference] : [],
  };
}

function authoredRoute(
  concept: Concept,
  lesson: AuthoredLesson | null,
  lessonUrl: string,
): ResourceDraft | null {
  if (!lesson || lesson.workedExamples.length === 0) return null;
  return {
    id: `worked:${concept.id}`,
    title: "A worked example, step by step",
    type: "lesson",
    role: "work-through",
    origin: "openmind-authored",
    publisher: "OpenMind",
    authors: lesson.authors.map((author) => author.author),
    description:
      "Every move is shown with the reason for it, so the method is visible rather than copied from a finished answer.",
    url: `${lessonUrl}#lesson-examples`,
    external: false,
    language: "en",
    audience: "learner",
    curriculumObjective: lesson.curriculum.reference,
    concepts: [concept.id],
    durationMinutes: Math.max(3, lesson.workedExamples.length * 2),
    access: {
      internetRequired: true,
      accountRequired: !hasPublicLesson(concept.id),
      mobileAccessible: "yes",
      downloadAvailable: true,
      offlineAvailable: false,
      note: "On the live lesson page; the printable pack carries the same steps and works offline once printed.",
    },
    rights: authoredRights("Part of the authored lesson."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "Authored and checked by the lesson gate.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: 3,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 2,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Worked examples are authored; the pedagogical score is a metadata judgement.",
    }),
    limitations: [],
    checkedAt: AUTHORED_AT,
  };
}

function visualResource(
  concept: Concept,
  lesson: AuthoredLesson | null,
  plan: LessonPlan | null,
  lessonUrl: string,
): ResourceDraft | null {
  const representations = lesson?.representations.length ?? 0;
  if (representations > 0) {
    return {
      id: `visual:${concept.id}`,
      title: "The representation the lesson uses",
      type: "diagram",
      role: "see",
      origin: "openmind-authored",
      publisher: "OpenMind",
      authors: lesson?.authors.map((author) => author.author) ?? ["OpenMind contributors"],
      description:
        "The picture, table or number line that makes the relationship visible before the formal notation.",
      url: `${lessonUrl}#lesson-representations`,
      external: false,
      language: "en",
      audience: "learner",
      curriculumObjective: lesson?.curriculum.reference ?? null,
      concepts: [concept.id],
      durationMinutes: 3,
      access: {
        internetRequired: true,
        accountRequired: !hasPublicLesson(concept.id),
        mobileAccessible: "yes",
        downloadAvailable: true,
        offlineAvailable: false,
        note: "Live text and SVG on the lesson page; the printed pack carries the same caption.",
      },
      rights: authoredRights("The figure and its caption are authored in this repository."),
      review: {
        status: "published",
        subject: "not-reviewed",
        educator: "not-reviewed",
        accessibility: "not-assessed",
        note: "The caption carries the teaching; the SVG is aria-hidden.",
      },
      quality: quality({
        authority: 3,
        accuracy: 3,
        curriculumRelevance: 3,
        conceptRelevance: 4,
        pedagogicalUsefulness: 4,
        audienceSuitability: 3,
        accessibility: 3,
        language: 4,
        reliability: 3,
        rightsClarity: 4,
        lowBandwidth: 4,
        offlinePotential: 4,
        gate: "open",
        band: "metadata-checked",
        note: "The representation is authored and caption-backed; no separate visual review is recorded.",
      }),
      limitations: ["The caption, not the drawing, carries the full point for a screen reader."],
      checkedAt: AUTHORED_AT,
    };
  }

  if (plan?.figure) {
    return {
      id: `figure:${concept.id}`,
      title: "The diagram this idea needs",
      type: "diagram",
      role: "see",
      origin: "openmind-authored",
      publisher: "OpenMind",
      authors: ["OpenMind contributors"],
      description: plan.figure.caption,
      url: lessonUrl,
      external: false,
      language: "en",
      audience: "learner",
      curriculumObjective: null,
      concepts: [concept.id],
      durationMinutes: 2,
      access: {
        internetRequired: true,
        accountRequired: !hasPublicLesson(concept.id),
        mobileAccessible: "yes",
        downloadAvailable: true,
        offlineAvailable: false,
        note: "Live with the lesson; the caption is the accessible version and the pack prints it.",
      },
      rights: authoredRights("The figure is authored in `lib/figures.ts`."),
      review: {
        status: "published",
        subject: "not-reviewed",
        educator: "not-reviewed",
        accessibility: "not-assessed",
        note: "Caption-backed diagram; no separate visual review is recorded.",
      },
      quality: quality({
        authority: 3,
        accuracy: 3,
        curriculumRelevance: null,
        conceptRelevance: 4,
        pedagogicalUsefulness: 4,
        audienceSuitability: 3,
        accessibility: 3,
        language: 4,
        reliability: 3,
        rightsClarity: 4,
        lowBandwidth: 4,
        offlinePotential: 4,
        gate: "open",
        band: "metadata-checked",
        note: "The figure's arithmetic is asserted in `npm run verify`; no teacher has reviewed it.",
      }),
      limitations: [],
      checkedAt: AUTHORED_AT,
    };
  }

  return null;
}

function modelResource(concept: Concept, plan: LessonPlan | null): ResourceDraft | null {
  const model = modelForConcept(concept.id, plan?.interactive);
  if (!model) return null;
  return {
    id: `model:${concept.id}`,
    title: `${concept.title} — interactive model`,
    type: "simulation",
    role: "see",
    origin: "openmind-generated",
    publisher: "OpenMind",
    authors: ["OpenMind contributors"],
    description:
      "Change one quantity and watch the relationship respond. The model is checked against its own arithmetic, not drawn to look plausible.",
    url: `/learn/${concept.subject}/${concept.id}`,
    external: false,
    language: "en",
    audience: "learner",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: 5,
    access: {
      internetRequired: true,
      accountRequired: true,
      mobileAccessible: "yes",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "The model is in the adaptive lesson, which asks for a free profile. The public lesson teaches the same idea without it.",
    },
    rights: authoredRights("The model's arithmetic and rendering are authored in this repository."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "Model arithmetic is asserted by the engine suite; the control surface has no assistive-technology audit.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: null,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 2,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 3,
      offlinePotential: 1,
      gate: "open",
      band: "metadata-checked",
      note: "The model's claims are machine-checked; the accessibility score is a metadata judgement.",
    }),
    limitations: [
      "The model is a simplification; its assumptions are recorded in the teacher guide.",
      "Requires a free profile and a connection; no model is needed to complete the lesson.",
    ],
    checkedAt: AUTHORED_AT,
  };
}

// A CANDIDATE VIDEO IS NOT A VERIFIED VIDEO. Five lesson plans name a
// concept-specific video, but nobody in this build has watched one. Until a
// record carries a watched inspection, the video stays in the plan as a
// candidate and is not composed into a learner-facing set. Add the concept id
// here only after the video itself has been watched and its content recorded.
const VERIFIED_VIDEO_CONCEPTS = new Set<string>();

function videoResource(
  concept: Concept,
  video: LessonVideo | null,
): ResourceDraft | null {
  if (!VERIFIED_VIDEO_CONCEPTS.has(concept.id)) return null;
  if (!video || !isSafeExternalUrl(video.url)) return null;
  const rightsId = videoRightsId(video.source);
  if (!rightsId) return null;
  const external = externalRights(
    rightsId,
    "Link only. OpenMind does not host, embed, download or copy this video.",
  );
  if (!external) return null;
  const captions =
    video.captions === "human"
      ? "human captions recorded by the source"
      : video.captions === "auto"
        ? "automatic captions recorded by the source"
        : video.captions === "none"
          ? "no captions recorded"
          : "caption availability not confirmed";
  return {
    id: `video:${concept.id}`,
    title: video.title,
    type: "video",
    role: "explore",
    origin: "external-teaching",
    publisher: video.source,
    authors: [],
    description: video.summary,
    url: video.url,
    external: true,
    language: video.language,
    audience: "learner",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: minutesFromLength(video.length),
    access: {
      internetRequired: true,
      accountRequired: false,
      mobileAccessible: "unknown",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Opens the publisher's player in a new tab. It is not needed to complete the lesson.",
    },
    rights: {
      ...external.rights,
      note: `${external.rights.note} ${captions}.`,
    },
    review: {
      status: "rights-verified",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: `URL and title were confirmed at the source; ${captions}. Not reviewed by a teacher in this build.`,
    },
    quality: quality({
      authority: 4,
      accuracy: null,
      curriculumRelevance: 2,
      conceptRelevance: 3,
      pedagogicalUsefulness: null,
      audienceSuitability: null,
      accessibility: video.captions === "none" ? 1 : video.captions === "unknown" ? null : 3,
      language: video.language === "en" ? 4 : 3,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 1,
      offlinePotential: 0,
      gate: "link-only",
      band: "metadata-checked",
      note: "Metadata and link checked; the teaching quality of the video was not assessed by a reviewer.",
    }),
    limitations: [
      "Link only. The learner leaves OpenMind; a blocked or slow connection may make it unavailable.",
      "The lesson's own explanation and worked example cover the same ground.",
    ],
    checkedAt: AUTHORED_AT,
  };
}

function practiceResource(concept: Concept): ResourceDraft {
  return {
    id: `practice:${concept.id}`,
    title: `${concept.title} — practice with marking`,
    type: "practice",
    role: "try",
    origin: "openmind-generated",
    publisher: "OpenMind",
    authors: ["OpenMind contributors"],
    description:
      "A fresh question on this concept, marked on the device with an explanation. No account is needed.",
    url: `/try/${concept.id}`,
    external: false,
    language: "en",
    audience: "learner",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: 5,
    access: {
      internetRequired: true,
      accountRequired: false,
      mobileAccessible: "yes",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Marked on the device, but the first load needs a connection. The saved offline pack is a separate resource.",
    },
    rights: authoredRights("Question generators and marking rules are authored in this repository."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "The question bank and marking rules are asserted by `npm run verify`.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: null,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 3,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Generated from the checked bank; no teacher has reviewed this item.",
    }),
    limitations: ["A generated question, not a reviewed examination item."],
    checkedAt: AUTHORED_AT,
  };
}

function assessmentResource(concept: Concept, lessonUrl: string, publicLesson: boolean): ResourceDraft {
  return {
    id: `check:${concept.id}`,
    title: "The lesson's independent check",
    type: "assessment",
    role: "examine",
    origin: "openmind-authored",
    publisher: "OpenMind",
    authors: ["OpenMind contributors"],
    description:
      "An independent question and a transfer task with a model answer and marking points, so understanding is checked rather than recognised.",
    url: publicLesson ? `${lessonUrl}#lesson-assessment` : lessonUrl,
    external: false,
    language: "en",
    audience: "both",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: 8,
    access: {
      internetRequired: true,
      accountRequired: !publicLesson,
      mobileAccessible: "yes",
      downloadAvailable: true,
      offlineAvailable: false,
      note: "In the live lesson and in the printable answer key, which works offline once printed.",
    },
    rights: authoredRights("Original assessment items, authored for this lesson."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "Items are machine-checked for shape and answerability; no teacher has reviewed them.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: 3,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 3,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Original and answerable; the demand and marking have not been reviewed by a subject teacher.",
    }),
    limitations: ["Not an examination-board question and not a reviewed examination item."],
    checkedAt: AUTHORED_AT,
  };
}

function printResource(
  concept: Concept,
  kind: "worksheet" | "teacher-guide" | "answer-key",
  minutes: number | null,
): ResourceDraft {
  const route =
    kind === "worksheet" ? `/print/${concept.subject}/${concept.id}` : `/print/${concept.subject}/${concept.id}/${kind === "teacher-guide" ? "guide" : "key"}`;
  const title =
    kind === "worksheet"
      ? `${concept.title} — printable worksheet`
      : kind === "teacher-guide"
        ? `${concept.title} — teacher guide`
        : `${concept.title} — answer key`;
  const description =
    kind === "worksheet"
      ? "A low-ink student sheet with instructions and space to work. The answers are not on this sheet."
      : kind === "teacher-guide"
        ? "The run sheet: objectives, prior knowledge, prompts, misconceptions and the resource list."
        : "The model answers and marking points for the worksheet and the lesson's independent check.";
  const teacherOnly = kind !== "worksheet";
  return {
    id: `${kind}:${concept.id}`,
    title,
    type: kind === "worksheet" ? "worksheet" : kind === "teacher-guide" ? "teacher-guide" : "answer-key",
    role: "teach",
    origin: "openmind-authored",
    publisher: "OpenMind",
    authors: ["OpenMind contributors"],
    description,
    url: route,
    external: false,
    language: "en",
    audience: teacherOnly ? "teacher" : "both",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: minutes,
    access: {
      internetRequired: true,
      accountRequired: teacherOnly,
      mobileAccessible: "yes",
      downloadAvailable: true,
      offlineAvailable: true,
      note: teacherOnly
        ? "Printable. The route asks for a teacher profile; the printed sheet needs no connection."
        : "Printable. No account is needed to open the worksheet.",
    },
    rights: authoredRights("Printable material generated from the authored lesson."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "The print gate checks that the student sheet carries no answers; no teacher has reviewed the layout.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: null,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 3,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Generated from the authored lesson and checked by the print gate.",
    }),
    limitations:
      kind === "worksheet"
        ? ["The sheet is practice, not a reviewed assessment."]
        : ["A teacher-facing draft; no named teacher has reviewed the run sheet."],
    checkedAt: AUTHORED_AT,
  };
}

function offlineResource(concept: Concept): ResourceDraft | null {
  if (!PILOT_SEQUENCE.includes(concept.id)) return null;
  return {
    id: `offline:${concept.id}`,
    title: `${concept.title} — offline pack`,
    type: "offline-pack",
    role: "try",
    origin: "openmind-authored",
    publisher: "OpenMind",
    authors: ["OpenMind contributors"],
    description:
      "The lesson, practice and marking saved for use without a signal. The app keeps the work and syncs it when a connection returns.",
    url: `/learn/${concept.subject}/${concept.id}`,
    external: false,
    language: "en",
    audience: "learner",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: null,
    access: {
      internetRequired: false,
      accountRequired: true,
      mobileAccessible: "yes",
      downloadAvailable: true,
      offlineAvailable: true,
      note: "Save the subject before losing the connection. A free profile is needed for the save.",
    },
    rights: authoredRights("The offline pack is a saved view of authored material."),
    review: {
      status: "published",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: "Offline storage is exercised by the suite; the pack has no separate teacher review.",
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: null,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 3,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: "metadata-checked",
      note: "Offline behaviour is tested; the resource itself is the same authored lesson.",
    }),
    limitations: ["The first save needs a connection."],
    checkedAt: AUTHORED_AT,
  };
}

function teachingResource(concept: Concept, source: TeachingSource): ResourceDraft | null {
  if (!isSafeExternalUrl(source.url)) return null;
  const external = externalRights(
    source.rightsId,
    "Link only. OpenMind does not host, embed, copy or adapt this page.",
  );
  if (!external) return null;
  return {
    id: `second:${concept.id}:${source.url}`,
    title: source.pageTitle,
    type: TEACHING_KIND[source.kind],
    role: "explore",
    origin: "external-teaching",
    publisher: source.provider,
    authors: [],
    description: source.teaches,
    url: source.url,
    external: true,
    language: source.language,
    audience: "learner",
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: null,
    access: {
      internetRequired: true,
      accountRequired: false,
      mobileAccessible: "unknown",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Opens the publisher's page in a new tab. The lesson does not depend on it.",
    },
    rights: external.rights,
    review: {
      status: "rights-verified",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: `URL opened and checked on ${TEACHING_SOURCES_VERIFIED_LABEL}. Rights recorded as link-only. No teacher review of this page is recorded.`,
    },
    quality: quality({
      authority: PROVIDER_AUTHORITY[source.provider] ?? 3,
      accuracy: null,
      curriculumRelevance: 2,
      conceptRelevance: 3,
      pedagogicalUsefulness: null,
      audienceSuitability: null,
      accessibility: null,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: null,
      offlinePotential: 0,
      gate: "link-only",
      band: "metadata-checked",
      note: "The exact page was opened and checked; its teaching quality was not scored by a reviewer.",
    }),
    limitations: [
      "Link only: OpenMind does not host, copy or embed the page.",
      `Checked ${TEACHING_SOURCES_VERIFIED_LABEL}; not rechecked in this build.`,
    ],
    inspection: {
      depth: "concept-page",
      opened: true,
      contentRead: true,
      note: `The concept page and its own title and body were opened on ${TEACHING_SOURCES_VERIFIED_LABEL}.`,
    },
    checkedAt: source.verifiedAt,
  };
}

function researchResource(concept: Concept, source: ResearchSource): ResourceDraft | null {
  if (!isSafeExternalUrl(source.url)) return null;
  const format = RESEARCH_FORMAT_LABEL[source.format];
  const article = /^[aeiou]/i.test(format) ? "An" : "A";
  return {
    id: `research:${concept.id}:${source.id}`,
    title: source.title,
    type: RESEARCH_TYPE[source.format],
    role: "go-further",
    origin: "research-reference",
    publisher: source.institution,
    authors: [source.creator],
    description: `${article} ${format}. Why it is here: ${bounded(source.intendedUse, 180)} The publisher's page has the full account; OpenMind links to it and does not reproduce it.`,
    url: source.url,
    external: true,
    language: source.language,
    audience: RESEARCH_AUDIENCE[source.format],
    curriculumObjective: null,
    concepts: [concept.id],
    durationMinutes: null,
    access: {
      internetRequired: true,
      accountRequired: false,
      mobileAccessible: "unknown",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Reference only. Some publishers require institutional access; the link may not open for every learner.",
    },
    rights: {
      holder: source.institution,
      licence: source.licence.name ? `Recorded: ${source.licence.name}` : "Not recorded",
      licenceState: source.licence.name ? "identified" : "unknown",
      permissions: "Reference only",
      permissionState: "reference-only",
      mayLink: true,
      mayEmbed: false,
      mayDownload: false,
      mayRedistribute: false,
      mayAdapt: false,
      mayTranslate: false,
      evidenceUrl: source.licence.url,
      checkedAt: source.accessedOn,
      note: "Cited as a research reference. The licence field is the register's description, not a verified licence identifier; no expression is reproduced.",
    },
    review: {
      status: "inspected",
      subject: "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: `Inspected to the "${source.depth}" rung${source.whatWasInspected ? `: ${bounded(source.whatWasInspected, 160)}` : ""}. Not reviewed by a teacher.`,
    },
    quality: quality({
      authority: 4,
      accuracy: null,
      curriculumRelevance: 2,
      conceptRelevance: 4,
      pedagogicalUsefulness: null,
      audienceSuitability: null,
      accessibility: null,
      language: source.language === "en" ? 4 : 3,
      reliability: 4,
      rightsClarity: 4,
      lowBandwidth: 3,
      offlinePotential: 0,
      gate: "reference-only",
      band: "reference-only",
      note: "A research reference, not a school resource. Accuracy and teaching suitability were not scored.",
    }),
    limitations: [
      bounded(source.limitations, 320),
      "Reference only: linked and cited, not reproduced, embedded or adapted.",
    ],
    inspection: {
      depth: source.depth,
      opened: source.depth !== "discovered",
      contentRead: source.depth !== "discovered" && source.depth !== "metadata",
      note: bounded(source.whatWasInspected ?? "No account of what was read is recorded.", 240),
    },
    checkedAt: source.accessedOn,
    doi: source.doi ?? null,
    isbn: null,
    publishedAt: source.published,
    updatedAt: null,
    objectiveIds: [],
  };
}

function curriculumResource(concept: Concept, mapping: ConceptMapping, entryIndex: number): ResourceDraft | null {
  const entry = mapping.entries[entryIndex];
  if (!entry || entry.conceptId !== concept.id) return null;
  if (!isSafeExternalUrl(mapping.source.url)) return null;
  return {
    id: `curriculum:${mapping.specId}:${concept.id}:${entryIndex}`,
    title: `${mapping.source.title} — ${entry.ref}`,
    type: "curriculum-source",
    role: "go-further",
    origin: "curriculum-source",
    publisher: mapping.source.publisher,
    authors: [],
    description: entry.statement,
    url: mapping.source.url,
    external: true,
    language: "en",
    audience: "teacher",
    curriculumObjective: entry.ref,
    concepts: [concept.id],
    durationMinutes: null,
    access: {
      internetRequired: true,
      accountRequired: false,
      mobileAccessible: "unknown",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Official publisher page. The document may be a PDF or a portal page.",
    },
    rights: {
      holder: mapping.source.publisher,
      licence: "Official reference",
      licenceState: "identified",
      permissions: "Link and cite only",
      permissionState: "citation-only",
      mayLink: true,
      mayEmbed: false,
      mayDownload: false,
      mayRedistribute: false,
      mayAdapt: false,
      mayTranslate: false,
      evidenceUrl: mapping.source.url,
      checkedAt: null,
      note: "An official curriculum document is cited by heading; its expression is not copied.",
    },
    review: {
      status: "curriculum-mapped",
      subject: mapping.reviewer ? "reviewed" : "not-reviewed",
      educator: "not-reviewed",
      accessibility: "not-assessed",
      note: mapping.reviewer
        ? `Mapping reviewed by ${mapping.reviewer} on ${mapping.reviewedAt ?? "an unrecorded date"}.`
        : "Mapping recorded against the official heading. No specialist reviewer has checked it.",
    },
    quality: quality({
      authority: 4,
      accuracy: null,
      curriculumRelevance: 4,
      conceptRelevance: 3,
      pedagogicalUsefulness: null,
      audienceSuitability: 3,
      accessibility: null,
      language: 4,
      reliability: 4,
      rightsClarity: 4,
      lowBandwidth: 3,
      offlinePotential: 0,
      gate: "reference-only",
      band: "reference-only",
      note: "The document is authoritative; the mapping from its heading to this concept is unreviewed.",
    }),
    limitations: [
      mapping.source.verification === "document"
        ? "The headings were read from the official document, but the mapping to this concept is unreviewed."
        : "The document's URL was confirmed; its text was not machine-read here, so a reviewer must check the heading.",
      "One heading is not evidence that this resource covers a whole qualification.",
    ],
    inspection: {
      depth: mapping.source.verification === "document" ? "document-headings" : "portal-confirmed",
      opened: true,
      contentRead: mapping.source.verification === "document",
      note:
        mapping.source.verification === "document"
          ? `The heading \"${entry.ref}\" was read in the published document.`
          : "The official document's URL was confirmed; the heading itself still needs a reviewer.",
    },
    checkedAt: null,
    doi: null,
    isbn: null,
    publishedAt: mapping.source.published,
    updatedAt: null,
    objectiveIds: [entry.ref],
  };
}

function blueprintResource(concept: Concept, blueprint: AssessmentBlueprint): ResourceDraft | null {
  const items = blueprint.items.filter((item) => item.conceptId === concept.id);
  if (items.length === 0) return null;
  const marks = items.reduce((sum, item) => sum + item.marks, 0);
  const reviewRecord = blueprint.reviews[0] ?? null;
  const reviewed = blueprint.teacherReviewed && reviewRecord !== null;
  return {
    id: `blueprint:${blueprint.id}:${concept.id}`,
    title: `${blueprint.title} — ${items.length} original item${items.length === 1 ? "" : "s"}`,
    type: "assessment",
    role: "examine",
    origin: "openmind-assessment",
    publisher: "OpenMind",
    authors: blueprint.reviews.map((review) => review.reviewer),
    description: `${items.length} independently authored item${items.length === 1 ? "" : "s"} worth ${marks} mark${marks === 1 ? "" : "s"}. ${
      reviewed && reviewRecord
        ? `Reviewed by ${reviewRecord.reviewer} on ${reviewRecord.date}.`
        : "Awaiting subject-teacher review, so it is not served as a live assessment."
    }`,
    url: "/content#assessment-blueprints",
    external: false,
    language: "en",
    audience: "teacher",
    curriculumObjective: blueprint.curriculumContext,
    concepts: [concept.id],
    durationMinutes: null,
    access: {
      internetRequired: true,
      accountRequired: true,
      mobileAccessible: "yes",
      downloadAvailable: false,
      offlineAvailable: false,
      note: "Internal content dashboard. The items themselves are not exposed on a public route.",
    },
    rights: authoredRights("Original assessment items; the blueprint records its own sources."),
    review: {
      status: reviewed ? "subject-reviewed" : "inspected",
      subject: "not-reviewed",
      educator: reviewed ? "reviewed" : "not-reviewed",
      accessibility: "not-assessed",
      note: reviewed && reviewRecord
        ? `Reviewed by ${reviewRecord.reviewer} (${reviewRecord.role}) on ${reviewRecord.date}. Scope: ${reviewRecord.scope}.`
        : `Blueprint review status: ${blueprint.reviewStatus}. ${blueprint.humanReviewCount} human review record(s) recorded.`,
    },
    quality: quality({
      authority: 3,
      accuracy: 3,
      curriculumRelevance: 3,
      conceptRelevance: 4,
      pedagogicalUsefulness: 4,
      audienceSuitability: 3,
      accessibility: 2,
      language: 4,
      reliability: 3,
      rightsClarity: 4,
      lowBandwidth: 4,
      offlinePotential: 4,
      gate: "open",
      band: reviewed ? "subject-reviewed" : "metadata-checked",
      note: "Original items with an answer and marking points. Demand and fairness are not reviewed.",
    }),
    limitations: reviewed
      ? ["An original OpenMind item, not an examination-board question."]
      : ["Not served: the blueprint is awaiting subject-teacher review."],
    checkedAt: AUTHORED_AT,
    doi: null,
    isbn: null,
    publishedAt: null,
    updatedAt: null,
    objectiveIds: [blueprint.curriculumContext],
  };
}

// ── CLASSIFY ONCE, FROM THE RECORD'S OWN EVIDENCE ───────────────────────────
//
// A builder may not declare itself inspected, learner-ready or offline-capable.
// It supplies the facts it has (a checked date, an inspection depth, a rights
// record) and this function derives the nine steps. That is what makes it
// impossible for a discovered URL to be rendered as an inspected resource.

function verificationStep(
  state: VerificationState,
  at: string | null,
  evidence: string,
): VerificationStep {
  return { state, at, evidence };
}

function withProvenance(resource: ResourceDraft): LessonResource {
  const research = resource.origin === "research-reference";
  const curriculum = resource.origin === "curriculum-source";
  const teacherFacing =
    resource.audience === "teacher" ||
    resource.type === "teacher-guide" ||
    resource.type === "answer-key";
  const use: ResourceUse = research
    ? "research"
    : curriculum
      ? "teacher"
      : resource.origin === "openmind-assessment"
        ? "teacher"
        : teacherFacing
          ? "teacher"
          : "learner";
  const purpose: ResourcePurpose = research || curriculum
    ? "cite"
    : resource.type === "teacher-guide" || resource.type === "answer-key"
      ? "staff"
      : resource.origin === "openmind-assessment"
        ? "assess"
        : resource.type === "worksheet" || resource.role === "try"
          ? "practise"
          : resource.role === "examine"
            ? "assess"
            : resource.role === "explore"
              ? "explore"
              : "teach";
  const offlineClass: OfflineClass = resource.external
    ? "needs-external-site"
    : resource.type === "offline-pack"
      ? "saved-pack"
      : resource.type === "worksheet" || resource.type === "teacher-guide" || resource.type === "answer-key"
        ? "printable"
        : resource.access.offlineAvailable
          ? "works-offline"
          : "needs-connection";

  const checkedAt = resource.checkedAt;
  const link = linkStatusFor(resource.url);
  // A CHECK DATE IS NOT AN INSPECTION. The old fallback treated any external
  // record with a `checkedAt` as content-read, which is how five videos nobody
  // watched were counted as inspected. Only the record's own inspection may
  // claim that its content was read.
  const contentRead = resource.external ? resource.inspection?.contentRead === true : true;
  const sourceOpened = resource.external
    ? resource.inspection?.opened === true || resource.inspection?.contentRead === true
    : null;
  // Relevance needs the content, not only the title. A metadata-only research
  // record or a portal-confirmed curriculum entry is a discovered pointer; it
  // may be cited, but its relevance to the objective is not yet evaluated.
  const relevanceChecked = resource.external ? resource.inspection?.contentRead === true : true;
  // A recorded rights status may be "unknown" or "not recorded": that is a
  // fact about the source, not a missing record. What matters is that the
  // permission is explicit and that linking is the only use claimed.
  const rightsKnown = resource.rights.mayLink && resource.rights.permissions.trim().length > 0;
  // TWO REVIEWS, TWO OWNERS. `subject` is a subject-specialist review;
  // `educator` is a classroom-teacher review. Collapsing them let a curriculum
  // reviewer count as a teacher review.
  const educationalReviewed = resource.review.subject === "reviewed";
  const teacherReviewed = resource.review.educator === "reviewed";

  const verification: ResourceVerification = {
    discovered: verificationStep("verified", checkedAt, "The record names its source, type and concept."),
    sourceOpened: resource.external
      ? sourceOpened
        ? verificationStep(
            "verified",
            checkedAt,
            resource.inspection?.contentRead
              ? "The source's own content was read, not only its title."
              : "The source page was opened; its content was not read.",
          )
        : verificationStep("not-checked", null, "The source has not been opened in this repository.")
      : verificationStep("not-applicable", null, "Authored in this repository; there is no third-party source to open."),
    contentInspected: contentRead
      ? verificationStep(
          "verified",
          checkedAt,
          resource.inspection?.note ?? "The page's own content was read, not just its title.",
        )
      : verificationStep(
          "not-checked",
          checkedAt,
          resource.external
            ? "Only discovery or metadata was recorded; the content itself was not read."
            : "No content inspection is recorded.",
        ),
    relevanceEvaluated: relevanceChecked
      ? verificationStep(
          "verified",
          checkedAt,
          research
            ? "The source is tagged to this concept and carries a recorded intended use."
            : curriculum
              ? "The entry quotes the heading it was mapped to and states the requirement."
              : "The record exists because it teaches or supports this concept specifically.",
        )
      : verificationStep(
          "not-checked",
          checkedAt,
          "Only the title or metadata was read; relevance to the objective is not yet evaluated.",
        ),
    technicalAccess: link
      ? verificationStep(
          link.health === "blocked" ? "blocked" : "not-checked",
          link.checkedAt,
          link.note,
        )
      : resource.external
        ? checkedAt
          ? verificationStep("verified", checkedAt, "The source answered when it was checked; no live recheck is recorded here.")
          : verificationStep("not-checked", null, "No successful access is recorded for this source.")
        : verificationStep("not-applicable", null, "An internal route; no third-party request is needed."),
    rightsRecorded: rightsKnown
      ? verificationStep(
          "verified",
          checkedAt,
          `A rights record exists: ${resource.rights.permissions}; licence recorded as ${resource.rights.licence}.`,
        )
      : verificationStep("not-checked", null, "The rights record does not name a licence or basis."),
    licenceIdentified:
      resource.rights.licenceState === "verified"
        ? verificationStep(
            "verified",
            checkedAt,
            `${resource.rights.licence}; the repository's own content licence is recorded in LICENSE-CONTENT.md.`,
          )
        : resource.rights.licenceState === "identified"
          ? verificationStep(
              "verified",
              checkedAt,
              `${resource.rights.licence} is recorded at the source. Identification is not a reuse permission.`,
            )
          : verificationStep(
              "not-checked",
              checkedAt,
              "The licence is unknown or not recorded. The record is still linkable, but no reuse is claimed.",
            ),
    educationalReview: educationalReviewed
      ? verificationStep("verified", checkedAt, resource.review.note)
      : verificationStep("not-checked", null, "No named subject specialist has reviewed this record."),
    teacherReview: teacherReviewed
      ? verificationStep("verified", checkedAt, resource.review.note)
      : verificationStep("not-checked", null, "No named teacher has reviewed this record for classroom use."),
    lastCheckedAt: checkedAt,
  };

  return {
    ...resource,
    purpose,
    use,
    offlineClass,
    verification,
    linkStatus: link
      ? { health: link.health, checkedAt: link.checkedAt, note: link.note }
      : undefined,
    limitations: link ? [...resource.limitations, link.note] : resource.limitations,
  };
}

// ── THE SET ──────────────────────────────────────────────────────────────────

const BLUEPRINTS: readonly AssessmentBlueprint[] = [
  DIET_DIGESTION_BLUEPRINT,
  PHYSICS_ENERGY_BLUEPRINT,
  MATHS_TABLES_BLUEPRINT,
];

function lessonUrlFor(concept: Concept): string {
  return hasPublicLesson(concept.id)
    ? `/concepts/${concept.id}`
    : `/learn/${concept.subject}/${concept.id}`;
}

function buildSet(concept: Concept): LessonResourceSet {
  const lesson = authoredLessonFor(concept.id);
  const plan = planFor(concept.id);
  const publicLesson = hasPublicLesson(concept.id);
  const lessonUrl = lessonUrlFor(concept);
  const resources: ResourceDraft[] = [];
  const gaps: string[] = [];

  resources.push(coreLesson(concept, lesson, lessonUrl));

  const worked = authoredRoute(concept, lesson, lessonUrl);
  if (worked) resources.push(worked);
  else gaps.push("No authored worked example is recorded for this concept.");

  const visual = visualResource(concept, lesson, plan, lessonUrl);
  if (visual) resources.push(visual);
  else gaps.push("No authored diagram or figure is recorded for this concept.");

  const model = modelResource(concept, plan);
  if (model) resources.push(model);
  else gaps.push("No interactive model is recorded for this concept.");

  const video = videoResource(concept, plan ? videoFor(plan) : null);
  if (video) resources.push(video);
  else gaps.push("No verified video is recorded for this concept.");

  resources.push(practiceResource(concept));
  resources.push(printResource(concept, "worksheet", lesson ? lessonScope(lesson).minutes : null));
  resources.push(assessmentResource(concept, lessonUrl, publicLesson));

  const offline = offlineResource(concept);
  if (offline) resources.push(offline);

  const printMinutes = lesson ? lessonScope(lesson).minutes : null;
  resources.push(printResource(concept, "teacher-guide", printMinutes));
  resources.push(printResource(concept, "answer-key", printMinutes));

  for (const source of teachingSourcesFor(concept.id)) {
    const resource = teachingResource(concept, source);
    if (resource) resources.push(resource);
  }
  if (!resources.some(isSecondExplanation)) {
    gaps.push("No verified second explanation is recorded for this concept.");
  }

  const research = RESEARCH_SOURCES.filter(
    (source) => source.concepts.includes(concept.id) && source.inspection === "inspected",
  );
  const dossier = CONCEPT_DOSSIERS.find((entry) => entry.conceptId === concept.id) ?? null;
  if (!research.some((source) => source.format === "research-paper" || source.format === "textbook")) {
    gaps.push("No inspected research paper or reference text is recorded for this concept.");
  }
  if (research.length > 0) {
    for (const source of research) {
      const resource = researchResource(concept, source);
      if (resource) resources.push(resource);
    }
  }

  let curriculumCount = 0;
  for (const mapping of CONCEPT_MAPPINGS) {
    mapping.entries.forEach((entry, index) => {
      if (entry.conceptId !== concept.id) return;
      const resource = curriculumResource(concept, mapping, index);
      if (resource) {
        resources.push(resource);
        curriculumCount += 1;
      }
    });
  }
  if (curriculumCount === 0) {
    gaps.push("No published curriculum mapping names this concept yet.");
  }

  for (const blueprint of BLUEPRINTS) {
    const resource = blueprintResource(concept, blueprint);
    if (resource) resources.push(resource);
  }

  // The classification and provenance steps are added here, once, from the
  // record's own evidence. No builder can declare itself verified.
  const classified = resources.map(withProvenance);

  const byType: Record<string, number> = {};
  const byRole: Record<string, number> = {};
  for (const resource of classified) {
    byType[resource.type] = (byType[resource.type] ?? 0) + 1;
    byRole[resource.role] = (byRole[resource.role] ?? 0) + 1;
  }

  const researchNote: ResearchNote | null = dossier
    ? {
        decision: dossier.designDecision,
        nextStep: dossier.nextStep,
        educatorReview: dossier.educatorReview,
        note:
          dossier.educatorReview === "reviewed"
            ? "Recorded as educator-reviewed in the research dossier."
            : "Recorded from inspected research; no educator review is recorded for this note.",
      }
    : null;

  return {
    version: RESOURCE_SET_VERSION,
    conceptId: concept.id,
    subject: concept.subject,
    title: concept.title,
    lessonUrl,
    resources: classified,
    researchNote,
    gaps: [...new Set(gaps)],
    counts: {
      total: classified.length,
      external: classified.filter((resource) => resource.external).length,
      internal: classified.filter((resource) => !resource.external).length,
      byType,
      byRole,
    },
  };
}

const CACHE = new Map<string, LessonResourceSet>();

/** The resource set for one concept. Null is an honest answer for an unknown id. */
export function lessonResourceSet(conceptId: string): LessonResourceSet | null {
  const cached = CACHE.get(conceptId);
  if (cached) return cached;
  const concept = getConcept(conceptId);
  if (!concept) return null;
  const built = buildSet(concept);
  CACHE.set(conceptId, built);
  return built;
}

let allCache: readonly LessonResourceSet[] | null = null;

/** Every set, in genome order. Cached because the dashboard and the gate both read it. */
export function allLessonResourceSets(): readonly LessonResourceSet[] {
  if (allCache) return allCache;
  allCache = CONCEPTS.map((concept) => lessonResourceSet(concept.id)).filter(
    (set): set is LessonResourceSet => set !== null,
  );
  return allCache;
}

export type VerificationKey =
  | "discovered"
  | "sourceOpened"
  | "contentInspected"
  | "relevanceEvaluated"
  | "technicalAccess"
  | "rightsRecorded"
  | "licenceIdentified"
  | "educationalReview"
  | "teacherReview";

export const VERIFICATION_KEYS: readonly VerificationKey[] = [
  "discovered",
  "sourceOpened",
  "contentInspected",
  "relevanceEvaluated",
  "technicalAccess",
  "rightsRecorded",
  "licenceIdentified",
  "educationalReview",
  "teacherReview",
];

export interface VerificationSummary {
  readonly verified: number;
  readonly notChecked: number;
  readonly notApplicable: number;
  readonly blocked: number;
}

/** Every resource a lesson could offer, per concept. This is the coverage the
 *  dashboard and the report read. It counts LEARNING routes, not records: a
 *  curriculum citation is not a teaching resource. */
export interface ConceptResourceRow {
  readonly conceptId: string;
  readonly subject: SubjectId;
  readonly title: string;
  readonly lesson: boolean;
  readonly secondExplanation: number;
  readonly workedExample: boolean;
  readonly diagram: boolean;
  readonly model: boolean;
  readonly video: boolean;
  readonly researchReads: number;
  readonly curriculumHeadings: number;
  readonly curriculumReviewed: boolean;
  readonly practice: boolean;
  readonly worksheet: boolean;
  readonly offline: boolean;
  readonly teacherGuide: boolean;
  readonly printable: boolean;
  readonly externalPrerequisite: boolean;
  readonly uninspectedExternal: number;
  readonly reviewedRecords: number;
  /** External records whose licence is unknown. A link can still be useful;
   *  an unknown licence is never evidence of a reuse permission. */
  readonly unknownLicence: number;
  /** No learner trial or outcome study is recorded for any concept. Kept as a
   *  column so the matrix cannot look like evidence of learning. */
  readonly learnerTested: false;
  readonly oldestExternalCheck: string | null;
}

export interface ResearchMetadataAudit {
  readonly papers: number;
  readonly fullTextRead: number;
  readonly abstractOrSectionRead: number;
  readonly doiRecorded: number;
  readonly methodRecorded: number;
  readonly populationRecorded: number;
  readonly peerReviewRecorded: number;
}

export interface ResourceSetCoverage {
  readonly concepts: number;
  readonly totalResources: number;
  readonly external: number;
  readonly internal: number;
  readonly referenceOnly: number;
  readonly reviewedRecords: number;
  readonly learnerFacing: number;
  readonly citationRecords: number;
  readonly externalTeaching: number;
  readonly verifiedExternal: number;
  readonly uninspectedExternal: number;
  /** External records whose licence field says Unknown or Not recorded. They
   *  are still link-only; this count stops the aggregate hiding the gap. */
  readonly externalWithUnknownLicence: number;
  /** The licence and permission distributions, counted separately. */
  readonly licenceStates: Readonly<Record<LicenceState, number>>;
  readonly permissionStates: Readonly<Record<PermissionState, number>>;
  readonly recordsWithEducationalReview: number;
  readonly recordsWithTeacherReview: number;
  readonly printableRecords: number;
  readonly savedOfflinePacks: number;
  readonly coreWithoutExternal: number;
  readonly curriculumEntries: number;
  readonly curriculumSources: number;
  readonly reviewedCurriculumEntries: number;
  readonly mappedConcepts: number;
  readonly unmappedConcepts: number;
  readonly researchPaperRecords: number;
  readonly researchReadRecords: number;
  /** The non-overlapping split by `use`. It is the only owner of the
   *  learner/teacher/research totals; curated views must derive from it. */
  readonly byUse: Readonly<Record<ResourceUse, number>>;
  readonly byPurpose: Readonly<Record<string, number>>;
  readonly verification: Readonly<Record<VerificationKey, VerificationSummary>>;
  readonly withWorkedExample: number;
  readonly withVisual: number;
  readonly withModel: number;
  readonly withVideo: number;
  readonly withSecondExplanation: number;
  readonly withResearch: number;
  readonly withCurriculum: number;
  readonly withTeacherGuide: number;
  readonly withAnswerKey: number;
  readonly withWorksheet: number;
  readonly withOffline: number;
  readonly withAssessmentBlueprint: number;
  readonly bySubject: Readonly<
    Record<
      string,
      {
        readonly concepts: number;
        readonly resources: number;
        readonly withResearch: number;
        readonly withCurriculum: number;
        readonly withModel: number;
        readonly withVideo: number;
      }
    >
  >;
  readonly byType: Readonly<Record<string, number>>;
  readonly byRole: Readonly<Record<string, number>>;
  readonly gaps: readonly { readonly id: string; readonly gap: string }[];
}

function hasType(set: LessonResourceSet, type: ResourceType): boolean {
  return set.resources.some((resource) => resource.type === type);
}

/** A second explanation is a publisher's page. Its id starts `second:`; a
 *  concept video starts `video:`. The distinction survives a publisher that
 *  teaches through video, which is still a second explanation. */
function isSecondExplanation(resource: { readonly origin: ResourceOrigin; readonly id: string }): boolean {
  return resource.origin === "external-teaching" && resource.id.startsWith("second:");
}

export function resourceSetCoverage(): ResourceSetCoverage {
  const sets = allLessonResourceSets();
  const bySubject: Record<string, { concepts: number; resources: number; withResearch: number; withCurriculum: number; withModel: number; withVideo: number }> = {};
  const byType: Record<string, number> = {};
  const byRole: Record<string, number> = {};
  const byUse: Record<ResourceUse, number> = { learner: 0, teacher: 0, research: 0, provenance: 0 };
  const byPurpose: Record<string, number> = {};
  const gaps: { id: string; gap: string }[] = [];
  const verification: Record<
    VerificationKey,
    { verified: number; notChecked: number; notApplicable: number; blocked: number }
  > = {
    discovered: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    sourceOpened: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    contentInspected: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    relevanceEvaluated: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    technicalAccess: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    rightsRecorded: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    licenceIdentified: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    educationalReview: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
    teacherReview: { verified: 0, notChecked: 0, notApplicable: 0, blocked: 0 },
  };

  let external = 0;
  let internal = 0;
  let referenceOnly = 0;
  let reviewedRecords = 0;
  let learnerFacing = 0;
  let citationRecords = 0;
  let externalTeaching = 0;
  let verifiedExternal = 0;
  let uninspectedExternal = 0;
  let externalWithUnknownLicence = 0;
  const licenceStates: Record<LicenceState, number> = { verified: 0, identified: 0, unknown: 0 };
  const permissionStates: Record<PermissionState, number> = {
    "reuse-permitted": 0,
    "link-only": 0,
    "reference-only": 0,
    "citation-only": 0,
    "permission-required": 0,
    "reuse-prohibited": 0,
  };
  let recordsWithEducationalReview = 0;
  let recordsWithTeacherReview = 0;
  let printableRecords = 0;
  let savedOfflinePacks = 0;
  let coreWithoutExternal = 0;
  let curriculumEntries = 0;
  let reviewedCurriculumEntries = 0;
  let researchPaperRecords = 0;
  let researchReadRecords = 0;
  let withWorkedExample = 0;
  let withVisual = 0;
  let withModel = 0;
  let withVideo = 0;
  let withSecondExplanation = 0;
  let withResearch = 0;
  let withCurriculum = 0;
  let withTeacherGuide = 0;
  let withAnswerKey = 0;
  let withWorksheet = 0;
  let withOffline = 0;
  let withAssessmentBlueprint = 0;

  for (const set of sets) {
    external += set.counts.external;
    internal += set.counts.internal;
    const subject = (bySubject[set.subject] ??= {
      concepts: 0,
      resources: 0,
      withResearch: 0,
      withCurriculum: 0,
      withModel: 0,
      withVideo: 0,
    });
    subject.concepts += 1;
    subject.resources += set.counts.total;

    if (set.resources.some((resource) => resource.role === "work-through")) withWorkedExample += 1;
    if (hasType(set, "diagram")) withVisual += 1;
    if (hasType(set, "simulation")) {
      withModel += 1;
      subject.withModel += 1;
    }
    if (set.resources.some((resource) => resource.id.startsWith("video:"))) {
      withVideo += 1;
      subject.withVideo += 1;
    }
    if (set.resources.some(isSecondExplanation)) {
      withSecondExplanation += 1;
    }
    if (
      set.resources.some(
        (resource) =>
          resource.origin === "research-reference" &&
          (resource.type === "research-paper" || resource.type === "reading"),
      )
    ) {
      withResearch += 1;
      subject.withResearch += 1;
    }
    if (set.resources.some((resource) => resource.origin === "curriculum-source")) {
      withCurriculum += 1;
      subject.withCurriculum += 1;
    }
    if (hasType(set, "teacher-guide")) withTeacherGuide += 1;
    if (hasType(set, "answer-key")) withAnswerKey += 1;
    if (hasType(set, "worksheet")) withWorksheet += 1;
    if (hasType(set, "offline-pack")) withOffline += 1;
    if (set.resources.some((resource) => resource.origin === "openmind-assessment")) {
      withAssessmentBlueprint += 1;
    }
    if (
      set.resources.some((resource) => resource.type === "core-lesson") &&
      set.resources.every((resource) => !resource.external || resource.type !== "core-lesson")
    ) {
      coreWithoutExternal += 1;
    }

    for (const resource of set.resources) {
      byType[resource.type] = (byType[resource.type] ?? 0) + 1;
      byRole[resource.role] = (byRole[resource.role] ?? 0) + 1;
      byUse[resource.use] += 1;
      byPurpose[resource.purpose] = (byPurpose[resource.purpose] ?? 0) + 1;
      if (resource.use === "learner") learnerFacing += 1;
      if (resource.purpose === "cite") citationRecords += 1;
      if (resource.external && (resource.purpose === "teach" || resource.purpose === "explore")) {
        externalTeaching += 1;
      }
      if (resource.external) {
        const inspected =
          resource.verification.sourceOpened.state === "verified" &&
          resource.verification.contentInspected.state === "verified" &&
          resource.verification.rightsRecorded.state === "verified";
        if (inspected) verifiedExternal += 1;
        else uninspectedExternal += 1;
        if (/unknown|not recorded/i.test(resource.rights.licence)) externalWithUnknownLicence += 1;
      }
      licenceStates[resource.rights.licenceState] += 1;
      permissionStates[resource.rights.permissionState] += 1;
      if (resource.origin === "curriculum-source") {
        curriculumEntries += 1;
        if (resource.review.subject === "reviewed" || resource.review.educator === "reviewed") {
          reviewedCurriculumEntries += 1;
        }
      }
      if (resource.type === "research-paper") researchPaperRecords += 1;
      if (resource.origin === "research-reference" && (resource.type === "research-paper" || resource.type === "reading")) {
        researchReadRecords += 1;
      }
      if (resource.offlineClass === "printable") printableRecords += 1;
      if (resource.offlineClass === "saved-pack") savedOfflinePacks += 1;
      if (resource.quality.rightsGate === "reference-only") referenceOnly += 1;
      if (resource.review.subject === "reviewed") recordsWithEducationalReview += 1;
      if (resource.review.educator === "reviewed") recordsWithTeacherReview += 1;
      if (resource.review.subject === "reviewed" || resource.review.educator === "reviewed") {
        reviewedRecords += 1;
      }
      for (const key of VERIFICATION_KEYS) {
        const state = resource.verification[key].state;
        if (state === "verified") verification[key].verified += 1;
        else if (state === "not-checked") verification[key].notChecked += 1;
        else if (state === "not-applicable") verification[key].notApplicable += 1;
        else verification[key].blocked += 1;
      }
    }
    for (const gap of set.gaps) gaps.push({ id: set.conceptId, gap });
  }

  return {
    concepts: sets.length,
    totalResources: sets.reduce((sum, set) => sum + set.counts.total, 0),
    external,
    internal,
    referenceOnly,
    reviewedRecords,
    learnerFacing,
    citationRecords,
    externalTeaching,
    verifiedExternal,
    uninspectedExternal,
    externalWithUnknownLicence,
    licenceStates,
    permissionStates,
    recordsWithEducationalReview,
    recordsWithTeacherReview,
    printableRecords,
    savedOfflinePacks,
    coreWithoutExternal,
    curriculumEntries,
    curriculumSources: CONCEPT_MAPPINGS.length,
    reviewedCurriculumEntries,
    mappedConcepts: withCurriculum,
    unmappedConcepts: sets.length - withCurriculum,
    researchPaperRecords,
    researchReadRecords,
    byUse,
    byPurpose,
    verification,
    withWorkedExample,
    withVisual,
    withModel,
    withVideo,
    withSecondExplanation,
    withResearch,
    withCurriculum,
    withTeacherGuide,
    withAnswerKey,
    withWorksheet,
    withOffline,
    withAssessmentBlueprint,
    bySubject,
    byType,
    byRole,
    gaps,
  };
}

/** The per-concept matrix the report and the coverage screen read. A citation is
 *  counted as a citation, never as a teaching route. */
export function conceptResourceMatrix(): readonly ConceptResourceRow[] {
  return allLessonResourceSets().map((set) => {
    const second = set.resources.filter(isSecondExplanation);
    const research = set.resources.filter(
      (resource) =>
        resource.origin === "research-reference" &&
        (resource.type === "research-paper" || resource.type === "reading"),
    );
    const curriculum = set.resources.filter((resource) => resource.origin === "curriculum-source");
    const externalChecked = set.resources
      .filter((resource) => resource.external)
      .map((resource) => resource.verification.lastCheckedAt)
      .filter((date): date is string => Boolean(date))
      .sort();
    return {
      conceptId: set.conceptId,
      subject: set.subject,
      title: set.title,
      lesson: set.resources.some((resource) => resource.type === "core-lesson"),
      secondExplanation: second.length,
      workedExample: set.resources.some((resource) => resource.role === "work-through"),
      diagram: set.resources.some((resource) => resource.type === "diagram"),
      model: set.resources.some((resource) => resource.type === "simulation"),
      video: set.resources.some((resource) => resource.id.startsWith("video:")),
      researchReads: research.length,
      curriculumHeadings: curriculum.length,
      curriculumReviewed: curriculum.some(
        (resource) => resource.review.subject === "reviewed" || resource.review.educator === "reviewed",
      ),
      practice: set.resources.some((resource) => resource.purpose === "practise"),
      worksheet: set.resources.some((resource) => resource.type === "worksheet"),
      offline: set.resources.some((resource) => resource.type === "offline-pack"),
      teacherGuide: set.resources.some((resource) => resource.type === "teacher-guide"),
      printable: set.resources.some((resource) => resource.offlineClass === "printable"),
      externalPrerequisite: !set.resources.some(
        (resource) => resource.type === "core-lesson" && !resource.external,
      ),
      uninspectedExternal: set.resources.filter(
        (resource) =>
          resource.external &&
          resource.use === "learner" &&
          resource.verification.contentInspected.state !== "verified",
      ).length,
      reviewedRecords: set.resources.filter(
        (resource) => resource.review.subject === "reviewed" || resource.review.educator === "reviewed",
      ).length,
      unknownLicence: set.resources.filter(
        (resource) => resource.external && resource.rights.licenceState === "unknown",
      ).length,
      learnerTested: false,
      oldestExternalCheck: externalChecked[0] ?? null,
    };
  });
}

/** What the research register can and cannot support. Absent metadata is
 *  reported, not guessed. */
export function researchMetadataAudit(): ResearchMetadataAudit {
  const papers = RESEARCH_SOURCES.filter((source) => source.format === "research-paper");
  return {
    papers: papers.length,
    fullTextRead: papers.filter((source) => source.depth === "full-text").length,
    abstractOrSectionRead: papers.filter(
      (source) => source.depth === "abstract" || source.depth === "section",
    ).length,
    doiRecorded: papers.filter((source) => Boolean(source.doi)).length,
    methodRecorded: papers.filter((source) => Boolean(source.method)).length,
    populationRecorded: papers.filter((source) => Boolean(source.ageRange)).length,
    peerReviewRecorded: papers.filter((source) => source.peerReview === "peer-reviewed").length,
  };
}

// ── VALIDATION ───────────────────────────────────────────────────────────────

export interface ResourceSetIssue {
  readonly conceptId: string;
  readonly resourceId: string | null;
  readonly problem: string;
}

/**
 * The machine-checkable half of the resource contract. A human reviewer still
 * owns accuracy and teaching quality; this refuses the claims a URL cannot make
 * for itself.
 */
export function validateResourceSets(): readonly ResourceSetIssue[] {
  const issues: ResourceSetIssue[] = [];
  const sets = allLessonResourceSets();

  if (sets.length !== CONCEPTS.length) {
    issues.push({
      conceptId: "*",
      resourceId: null,
      problem: `Expected ${CONCEPTS.length} resource sets, built ${sets.length}.`,
    });
  }

  const seen = new Set<string>();
  for (const set of sets) {
    const local = new Set<string>();
    for (const resource of set.resources) {
      if (local.has(resource.id)) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Duplicate resource id in one set." });
      }
      local.add(resource.id);
      if (seen.has(resource.id)) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Resource id is not stable across sets." });
      }
      seen.add(resource.id);

      if (resource.url === null) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Resource has no URL." });
      } else if (resource.external) {
        if (!isSafeExternalUrl(resource.url)) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: `External URL is not a direct https page: ${resource.url}` });
        }
        if (resource.rights.mayEmbed || resource.rights.mayRedistribute || resource.rights.mayAdapt || resource.rights.mayTranslate) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External resource claims a reuse permission it cannot have." });
        }
        if (!resource.rights.mayLink) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External resource is not linkable." });
        }
      } else if (!resource.url.startsWith("/")) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: `Internal URL is not a path: ${resource.url}` });
      }

      if (!resource.rights.mayLink) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Resource is in the set but is not linkable." });
      }
      if (resource.origin === "research-reference" && resource.rights.permissions !== "Reference only") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Research resource is not reference-only." });
      }
      if (resource.origin === "curriculum-source" && resource.rights.permissions !== "Link and cite only") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Curriculum resource claims more than citation." });
      }
      if (resource.origin === "external-teaching" && resource.rights.permissions !== "Link only") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External teaching resource is not link-only." });
      }
      if (resource.quality.rightsGate === "blocked") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Blocked resource appears in a public set." });
      }
      if (
        (resource.review.subject === "reviewed" || resource.review.educator === "reviewed") &&
        resource.review.status !== "subject-reviewed" &&
        !(resource.origin === "curriculum-source" && resource.review.status === "curriculum-mapped")
      ) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "A review is claimed without a reviewed status." });
      }
      if (resource.type === "teacher-guide" || resource.type === "answer-key") {
        if (!resource.access.accountRequired) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Teacher-only print route does not require a teacher profile." });
        }
        if (resource.audience !== "teacher") {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Teacher-only resource is not marked for teachers." });
        }
      }

      // ── THE PROVENANCE LADDER, ENFORCED ───────────────────────────────────
      // A URL alone is not an inspected resource. Every learner-facing external
      // record must have been opened, read and rights-recorded before it may
      // appear in a set; otherwise it is a discovered link and belongs nowhere.
      for (const key of VERIFICATION_KEYS) {
        const step = resource.verification[key];
        if (!step || !step.evidence) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: `Verification step ${key} is missing or has no evidence.` });
        }
      }
      if (resource.external) {
        if (resource.verification.rightsRecorded.state !== "verified") {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External record has no recorded rights basis." });
        }
        if (
          resource.rights.licenceState === "unknown" &&
          resource.verification.licenceIdentified.state === "verified"
        ) {
          issues.push({
            conceptId: set.conceptId,
            resourceId: resource.id,
            problem: "A record with an unknown licence claims the licence was identified.",
          });
        }
        // A learner-facing page and a research read must have been opened. A
        // curriculum citation may honestly be `not-checked`: it is a pointer to
        // an official document, and the record says so rather than pretending.
        if (
          (resource.use === "learner" || resource.use === "research") &&
          resource.verification.sourceOpened.state !== "verified"
        ) {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External record has not been opened." });
        }
        if (resource.use === "learner" && resource.verification.contentInspected.state !== "verified") {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "An uninspected external record is offered to a learner." });
        }
        if (resource.offlineClass !== "needs-external-site") {
          issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "External record claims an offline class it cannot have." });
        }
      }
      if (resource.linkStatus && !resource.external) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "An internal record carries an external link status." });
      }
      if (resource.offlineClass === "saved-pack" && resource.type !== "offline-pack") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Saved-pack class is not an offline pack." });
      }
      if (resource.offlineClass === "printable" && !["worksheet", "teacher-guide", "answer-key"].includes(resource.type)) {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "Printable class is not a printable type." });
      }
      if (resource.review.educator === "reviewed" && resource.verification.educationalReview.state !== "verified") {
        issues.push({ conceptId: set.conceptId, resourceId: resource.id, problem: "A review is claimed but the educational-review step says it did not happen." });
      }
    }

    if (!set.resources.some((resource) => resource.type === "core-lesson")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No core lesson." });
    }
    if (!set.resources.some((resource) => resource.role === "try")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No practice resource." });
    }
    if (!set.resources.some((resource) => resource.role === "examine")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No assessment resource." });
    }
    if (!set.resources.some((resource) => resource.type === "teacher-guide")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No teacher guide." });
    }
    if (!set.resources.some((resource) => resource.type === "answer-key")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No answer key." });
    }
    if (!set.resources.some((resource) => resource.type === "worksheet" && resource.offlineClass === "printable")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No printable route that works without a connection." });
    }
    const core = set.resources.find((resource) => resource.type === "core-lesson");
    if (!core || core.external) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "The core lesson depends on an external record." });
    }
    if (set.resources.some((resource) => resource.external && resource.role === "start")) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "An external record is the starting point of the lesson." });
    }
    if (!set.resources.some(isSecondExplanation)) {
      issues.push({ conceptId: set.conceptId, resourceId: null, problem: "No verified second explanation." });
    }
  }

  return issues;
}

