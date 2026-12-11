// ─────────────────────────────────────────────────────────────────────────────
// OFFICIAL EXAMINATION RESOURCES — where the awarding body itself publishes them.
//
// This is a DIRECTORY OF DOORS, not a paper library. OpenMind does not download,
// rehost, reproduce, translate or redistribute a past paper, mark scheme or
// examiner report. Publicly viewable is not freely reusable, and a link to an
// official page is the only use this project claims.
//
// Every entry was opened on the date below. The fields are deliberately separate:
// a mark scheme being "published with the paper" is not the same as "available to
// every learner", and a board's public finder is not a topic-level mapping to an
// OpenMind concept. No entry here claims that OpenMind covers the qualification.
//
// The four qualifications this directory serves are the ones the product already
// carries in `lib/specifications.ts`: AQA GCSE and A-Level, Cambridge IGCSE and
// CBSE Class X. Pearson and OCR are included because a learner in England may sit
// them, not because OpenMind has added a pathway for them.
// ─────────────────────────────────────────────────────────────────────────────

export const EXAM_RESOURCES_CHECKED_AT = "2026-12-09";

export type ExamMaterialKind =
  | "official-past-papers"
  | "official-mark-schemes"
  | "official-examiner-reports"
  | "official-specimen-papers"
  | "original-openmind";

/** A finder lists material across qualifications; a qualification page belongs
 *  to one specification. The difference is printed, because a finder is not a
 *  topic-level map and neither is evidence that OpenMind covers a paper. */
export type ExamPageKind = "finder" | "qualification-paper-page";

export interface ExamResource {
  readonly id: string;
  readonly awardingBody: string;
  readonly pageKind: ExamPageKind;
  readonly qualification: string;
  readonly subject: string;
  readonly level: string;
  /** The year of the material, where the page names one. Null means the page is a
   *  finder whose contents change, not that no year exists. */
  readonly year: string | null;
  /** The examination session, where the page names one. */
  readonly session: string | null;
  /** A paper number only when a single paper is named. A finder has none. */
  readonly paperNumber: string | null;
  readonly paperType: string;
  /** The official page a learner or teacher opens. This is the resource. */
  readonly sourcePage: string;
  /** A direct PDF only where the awarding body publishes it publicly and the
   *  rights note permits linking. Null on every finder entry. */
  readonly directResource: string | null;
  readonly markSchemes: string;
  readonly examinerReports: string;
  readonly specimenPapers: string;
  readonly lastAccessCheck: string;
  readonly accessRestriction: string;
  readonly rights: {
    readonly holder: string;
    readonly status: string;
    readonly mayLink: true;
    readonly mayDownload: false;
    readonly mayRehost: false;
    readonly mayRedistribute: false;
    readonly mayAdapt: false;
    readonly note: string;
  };
  readonly classification: {
    readonly official: true;
    readonly materialKinds: readonly ExamMaterialKind[];
    readonly originalOpenMind: false;
    readonly topicLevelCoverage: "not-established";
  };
  readonly limitations: readonly string[];
}

export const EXAM_RESOURCES: readonly ExamResource[] = [
  {
    id: "aqa-gcse-mathematics",
    awardingBody: "AQA",
    pageKind: "finder",
    qualification: "GCSE Mathematics",
    subject: "Mathematics",
    level: "GCSE (Foundation and Higher)",
    year: null,
    session: null,
    paperNumber: null,
    paperType: "Official question papers, mark schemes and examiner reports, by subject and series",
    sourcePage: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
    directResource: null,
    markSchemes: "Published with the papers in the same finder.",
    examinerReports: "Listed in the same finder where the board has published one.",
    specimenPapers: "Published by AQA where a specification has no past papers yet.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "Most papers stay public for three years; the most recent series may be held back for mock examinations.",
    rights: {
      holder: "AQA Education",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "AQA's copyright and intellectual-property policy governs reuse. A public paper is not a licence to copy it.",
    },
    classification: {
      official: true,
      materialKinds: ["official-past-papers", "official-mark-schemes", "official-examiner-reports"],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "A finder is not a mapping to OpenMind concepts. It does not establish that this lesson covers the paper's topics.",
      "The available series and papers change. Re-check the page before using it in a scheme of work.",
    ],
  },
  {
    id: "aqa-a-level-mathematics",
    awardingBody: "AQA",
    pageKind: "finder",
    qualification: "A-Level Mathematics",
    subject: "Mathematics",
    level: "A-Level",
    year: null,
    session: null,
    paperNumber: null,
    paperType: "Official question papers, mark schemes and examiner reports, by subject and series",
    sourcePage: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
    directResource: null,
    markSchemes: "Published with the papers in the same finder.",
    examinerReports: "Listed in the same finder where the board has published one.",
    specimenPapers: "Published by AQA for the current specification.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "The most recent series may be held back for mock examinations; older papers remain public for a limited period.",
    rights: {
      holder: "AQA Education",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "AQA's copyright and intellectual-property policy governs reuse. Do not copy a paper into OpenMind.",
    },
    classification: {
      official: true,
      materialKinds: ["official-past-papers", "official-mark-schemes", "official-examiner-reports"],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "A-Level content goes beyond the OpenMind concept mapped to this route; a paper is not evidence of concept-level coverage.",
      "The finder lists available series; it does not promise that every year is public.",
    ],
  },
  {
    id: "pearson-gcse-mathematics",
    awardingBody: "Pearson Edexcel",
    pageKind: "finder",
    qualification: "GCSE Mathematics",
    subject: "Mathematics",
    level: "GCSE (Foundation and Higher)",
    year: null,
    session: null,
    paperNumber: null,
    paperType: "Official past papers and mark schemes, by qualification and series",
    sourcePage: "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
    directResource: null,
    markSchemes: "Published beside the papers; some recent papers are padlocked for students.",
    examinerReports: "Available; the most recent session's reports are for registered centres.",
    specimenPapers: "Published by Pearson for current specifications.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "Papers from the most recent 12 months (the page also says nine months in one place) are for teachers and exams officers of registered centres. Students can use the older public library.",
    rights: {
      holder: "Pearson Education",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "Pearson's terms govern the papers. A padlock is an access control, not a reuse licence.",
    },
    classification: {
      official: true,
      materialKinds: ["official-past-papers", "official-mark-schemes", "official-examiner-reports"],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "Some material is not public. Do not present a locked paper as available to every learner.",
      "OpenMind has no Edexcel-specific specification record; this is a board route for a learner who sits it.",
    ],
  },
  {
    id: "ocr-gcse-mathematics",
    awardingBody: "OCR",
    pageKind: "finder",
    qualification: "GCSE Mathematics",
    subject: "Mathematics",
    level: "GCSE (Foundation and Higher)",
    year: null,
    session: null,
    paperNumber: null,
    paperType: "Official past papers, mark schemes, examiner reports and practice materials",
    sourcePage: "https://www.ocr.org.uk/qualifications/past-paper-finder",
    directResource: null,
    markSchemes: "Published in the same finder.",
    examinerReports: "Published in the same finder.",
    specimenPapers: "Published by OCR for current specifications.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "OCR's past-paper policy controls which sessions are public; the latest series may be withheld for schools to use as unseen material.",
    rights: {
      holder: "Cambridge OCR",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "OCR's terms and past-paper policy apply. OpenMind links only.",
    },
    classification: {
      official: true,
      materialKinds: ["official-past-papers", "official-mark-schemes", "official-examiner-reports"],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "The finder's availability changes with OCR's policy. A link is not a promise that a session is public.",
      "OpenMind has no OCR-specific specification record; this is a board route for a learner who sits it.",
    ],
  },
  {
    id: "cambridge-igcse-mathematics-0580",
    awardingBody: "Cambridge International",
    pageKind: "qualification-paper-page",
    qualification: "Cambridge IGCSE Mathematics (0580)",
    subject: "Mathematics",
    level: "IGCSE (Core and Extended)",
    year: "2024 papers; 2025 specimen papers listed",
    session: "June 2024; 2025 specimen",
    paperNumber: null,
    paperType: "Official question papers, mark schemes, examiner reports and specimen papers",
    sourcePage:
      "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/past-papers/",
    directResource: null,
    markSchemes: "Published beside each listed paper.",
    examinerReports: "Published for the listed session.",
    specimenPapers: "2025 specimen papers and mark schemes are listed.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "A selection is public; registered Cambridge International Schools get a wider range through the School Support Hub.",
    rights: {
      holder: "Cambridge University Press & Assessment",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "Cambridge's terms govern the papers. The public listing is not a reuse permission.",
    },
    classification: {
      official: true,
      materialKinds: [
        "official-past-papers",
        "official-mark-schemes",
        "official-examiner-reports",
        "official-specimen-papers",
      ],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "The page names 2024 papers and 2025 specimens on the check date; it is a selection, not a complete archive.",
      "The IGCSE Core and Extended tiers are not the same demand; do not give an Extended paper to a Core candidate without checking.",
    ],
  },
  {
    id: "cambridge-igcse-computer-science-0478",
    awardingBody: "Cambridge International",
    pageKind: "qualification-paper-page",
    qualification: "Cambridge IGCSE Computer Science (0478)",
    subject: "Computer Science",
    level: "IGCSE",
    year: "2024 papers; 2023 and 2029 specimen papers listed",
    session: "June 2024; 2023 and 2029 specimens",
    paperNumber: null,
    paperType: "Official question papers, mark schemes, examiner reports and specimen papers",
    sourcePage:
      "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/past-papers/",
    directResource: null,
    markSchemes: "Published beside each listed paper.",
    examinerReports: "Published for the listed session.",
    specimenPapers: "2023 and 2029 specimen papers and mark schemes are listed.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction:
      "A selection is public; registered schools get wider access through the School Support Hub.",
    rights: {
      holder: "Cambridge University Press & Assessment",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "Cambridge's terms govern the papers. Link only; do not rehost a paper or a mark scheme.",
    },
    classification: {
      official: true,
      materialKinds: [
        "official-past-papers",
        "official-mark-schemes",
        "official-examiner-reports",
        "official-specimen-papers",
      ],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "The public listing is a selection. It is not the complete set a school can reach.",
      "A past paper is not a curriculum mapping; no OpenMind concept is claimed to cover a whole paper.",
    ],
  },
  {
    id: "cbse-class-x-mathematics-sample-papers",
    awardingBody: "Central Board of Secondary Education (CBSE)",
    pageKind: "finder",
    qualification: "CBSE Class X",
    subject: "Mathematics",
    level: "Class X",
    year: "2025-26; earlier years archived",
    session: null,
    paperNumber: null,
    paperType: "Official sample question papers and marking schemes",
    sourcePage: "https://www.cbse.gov.in/cbsenew/samplepaper.html",
    directResource: null,
    markSchemes: "Marking schemes are published with the sample papers.",
    examinerReports: "Not offered on this page.",
    specimenPapers: "The sample papers are the board's specimen material.",
    lastAccessCheck: EXAM_RESOURCES_CHECKED_AT,
    accessRestriction: "Public PDFs on the CBSE site; no account recorded.",
    rights: {
      holder: "Central Board of Secondary Education",
      status: "Official reference; link only",
      mayLink: true,
      mayDownload: false,
      mayRehost: false,
      mayRedistribute: false,
      mayAdapt: false,
      note: "CBSE's terms apply. A sample paper is not a past board paper and is not licensed for rehosting.",
    },
    classification: {
      official: true,
      materialKinds: ["official-specimen-papers", "official-mark-schemes"],
      originalOpenMind: false,
      topicLevelCoverage: "not-established",
    },
    limitations: [
      "These are SAMPLE question papers, not past board examination papers. Do not call them past papers.",
      "The page offers sample papers by year and class; it does not establish topic-level coverage of an OpenMind lesson.",
    ],
  },
];

/** The distinctions a surface must print. One list, used by the page and the gate. */
export const EXAM_MATERIAL_LABELS: Readonly<Record<ExamMaterialKind, string>> = {
  "official-past-papers": "Official past papers",
  "official-mark-schemes": "Official mark schemes",
  "official-examiner-reports": "Official examiner reports",
  "official-specimen-papers": "Official specimen or sample papers",
  "original-openmind": "Original OpenMind material",
};

/** The board that owns each host. A global allowlist still lets a Pearson URL
 *  be labelled AQA; this map makes the pairing explicit and the gate checks it. */
export const EXAM_BOARD_HOST: Readonly<Record<string, string>> = {
  AQA: "www.aqa.org.uk",
  "Pearson Edexcel": "qualifications.pearson.com",
  OCR: "www.ocr.org.uk",
  "Cambridge International": "www.cambridgeinternational.org",
  "Central Board of Secondary Education (CBSE)": "www.cbse.gov.in",
};

export const EXAM_PAGE_KIND_LABEL: Readonly<Record<ExamPageKind, string>> = {
  finder: "General finder — not a qualification-specific map",
  "qualification-paper-page": "Qualification paper page",
};

/** Domains this directory may link to. The gate refuses anything else, so a
 *  third-party paper site cannot slip in as an "official" source. */
export const EXAM_RESOURCE_HOSTS = [
  "www.aqa.org.uk",
  "qualifications.pearson.com",
  "www.ocr.org.uk",
  "www.cambridgeinternational.org",
  "www.cbse.gov.in",
] as const;
